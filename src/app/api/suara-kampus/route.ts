import { createHash, randomBytes } from "node:crypto";
import { validateSurveyPayload, type SurveyData } from "@/lib/suara-kampus";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 64 * 1024;
const MIN_COMPLETION_MS = 8_000;
const WEBHOOK_TIMEOUT_MS = 8_000;
const DUPLICATE_WINDOW_MS = 5 * 60 * 1000;
const recentSubmissions = new Map<string, number>();

function json(body: object, status: number) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

function responseId() {
  return `SKD26-${randomBytes(4).toString("hex").toUpperCase()}`;
}

function duplicateKey(data: {
  institutionName: string;
  email: string;
  whatsapp: string;
  manualTaskToAutomate: string;
}) {
  return createHash("sha256")
    .update(
      [data.institutionName, data.email, data.whatsapp, data.manualTaskToAutomate]
        .map((value) => value.trim().toLowerCase())
        .join("|")
    )
    .digest("hex");
}

function pruneDuplicateCache(now: number) {
  for (const [key, timestamp] of recentSubmissions) {
    if (now - timestamp > DUPLICATE_WINDOW_MS) recentSubmissions.delete(key);
  }
}

function toSheetResponse(data: SurveyData, id: string) {
  return {
    response_id: id,
    submitted_at: new Date().toISOString(),
    institution_name: data.institutionName,
    role: data.role,
    role_other: data.roleOther,
    institution_type: data.institutionType,
    institution_status: data.institutionStatus,
    province: data.province,
    active_student_band: data.activeStudentBand,
    systems_used: data.systemsUsed,
    systems_other: data.systemsOther,
    integration_level: data.integrationLevel,
    vendor_platform: data.vendorPlatform,
    application_count: data.applicationCount,
    single_login_current: data.singleLoginCurrent,
    pain_points: data.painPoints,
    pain_point_other: data.painPointOther,
    manual_task_to_automate: data.manualTaskToAutomate,
    satisfaction_score: data.satisfactionScore,
    satisfaction_reason: data.satisfactionReason,
    priority_areas: data.priorityAreas,
    priority_area_other: data.priorityAreaOther,
    sso_importance: data.ssoImportance,
    single_source_importance: data.singleSourceImportance,
    missing_capability: data.missingCapability,
    developer_advice: data.developerAdvice,
    interview_interest: data.interviewInterest,
    early_access_interest: data.earlyAccessInterest,
    report_interest: data.reportInterest,
    respondent_name: data.respondentName,
    email: data.email,
    whatsapp: data.whatsapp,
    preferred_contact: data.preferredContact,
    research_consent: data.researchConsent,
    followup_consent: data.followupConsent,
    utm_source: data.utmSource,
    utm_medium: data.utmMedium,
    utm_campaign: data.utmCampaign,
    utm_content: data.utmContent,
    referrer: data.referrer,
    landing_path: data.landingPath,
  };
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().startsWith("application/json")) {
    return json({ ok: false, message: "Format permintaan tidak didukung." }, 415);
  }

  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (declaredLength > MAX_BODY_BYTES) {
    return json({ ok: false, message: "Ukuran jawaban terlalu besar." }, 413);
  }

  let rawBody = "";
  let payload: unknown;

  try {
    rawBody = await request.text();
    if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
      return json({ ok: false, message: "Ukuran jawaban terlalu besar." }, 413);
    }
    payload = JSON.parse(rawBody);
  } catch {
    return json({ ok: false, message: "Jawaban tidak dapat dibaca." }, 400);
  }

  if (typeof payload === "object" && payload !== null && "website" in payload && payload.website) {
    return json({ ok: false, message: "Jawaban tidak dapat diproses." }, 400);
  }

  const validation = validateSurveyPayload(payload);
  if (!validation.success) {
    return json(
      {
        ok: false,
        message: "Mohon periksa kembali jawaban yang wajib diisi.",
        errors: validation.errors,
      },
      422
    );
  }

  const now = Date.now();
  if (validation.data.startedAt <= 0 || now - validation.data.startedAt < MIN_COMPLETION_MS) {
    return json({ ok: false, message: "Jawaban dikirim terlalu cepat. Silakan periksa kembali sebelum mengirim." }, 429);
  }

  const webhookUrl = process.env.SUARA_KAMPUS_WEBHOOK_URL;
  const webhookSecret = process.env.SUARA_KAMPUS_WEBHOOK_SECRET;
  if (!webhookUrl) {
    return json(
      {
        ok: false,
        message: "Layanan survei sedang disiapkan. Jawaban belum tersimpan, silakan coba kembali nanti.",
      },
      503
    );
  }

  pruneDuplicateCache(now);
  const fingerprint = duplicateKey(validation.data);
  if (recentSubmissions.has(fingerprint)) {
    return json({ ok: false, message: "Jawaban yang sama baru saja diterima. Tidak perlu mengirim ulang." }, 409);
  }

  const id = responseId();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), WEBHOOK_TIMEOUT_MS);

  try {
    const webhookResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        secret: webhookSecret ?? "",
        response: toSheetResponse(validation.data, id),
      }),
      cache: "no-store",
      signal: controller.signal,
    });

    const webhookPayload = (await webhookResponse.json().catch(() => null)) as { ok?: boolean } | null;

    if (!webhookResponse.ok || webhookPayload?.ok !== true) {
      return json(
        { ok: false, message: "Jawaban Anda belum berhasil dikirim. Silakan periksa koneksi dan coba kembali." },
        502
      );
    }

    recentSubmissions.set(fingerprint, now);
    return json({ ok: true, responseId: id }, 201);
  } catch {
    return json(
      { ok: false, message: "Jawaban Anda belum berhasil dikirim. Silakan periksa koneksi dan coba kembali." },
      502
    );
  } finally {
    clearTimeout(timeout);
  }
}
