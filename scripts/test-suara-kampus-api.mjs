import assert from "node:assert/strict";

const apiUrl = process.env.SUARA_KAMPUS_TEST_URL || "http://127.0.0.1:3000/api/suara-kampus/";

function basePayload(label) {
  return {
    institutionName: label,
    role: "Dosen",
    roleOther: "",
    institutionType: "Universitas",
    institutionStatus: "Swasta",
    province: "DKI Jakarta",
    activeStudentBand: "1.001-2.000",
    systemsUsed: ["SIAKAD", "LMS"],
    systemsOther: "",
    integrationLevel: "Sebagian terintegrasi",
    vendorPlatform: "",
    applicationCount: "2-3",
    singleLoginCurrent: "Sebagian",
    painPoints: ["Data mahasiswa/dosen harus diinput ulang", "Banyak akun/login"],
    painPointOther: "",
    manualTaskToAutomate: `Otomatisasi rekap akademik untuk pengujian ${label}.`,
    satisfactionScore: 3,
    satisfactionReason: "Masih ada proses manual.",
    priorityAreas: ["SIAKAD", "Single Sign-On"],
    priorityAreaOther: "",
    ssoImportance: 5,
    singleSourceImportance: 5,
    missingCapability: "Dashboard lintas unit.",
    developerAdvice: "Prioritaskan kemudahan penggunaan.",
    interviewInterest: "Tidak",
    earlyAccessInterest: "Tidak",
    reportInterest: "Tidak",
    respondentName: "",
    email: "",
    whatsapp: "",
    preferredContact: "",
    researchConsent: true,
    followupConsent: false,
    website: "",
    startedAt: Date.now() - 60_000,
    utmSource: "test",
    utmMedium: "automated",
    utmCampaign: "suara_kampus_2026",
    utmContent: "api_test",
    referrer: "",
    landingPath: "/suara-kampus?utm_source=test",
  };
}

async function post(payload, expectedStatus, label) {
  const response = await fetch(apiUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const result = await response.json();
  assert.equal(response.status, expectedStatus, `${label}: ${JSON.stringify(result)}`);
  console.log(`PASS ${label} (${response.status})`);
  return result;
}

async function run() {
  if (process.env.EXPECT_STORAGE_MISSING === "1") {
    await post(basePayload("Storage Configuration Test"), 503, "missing storage configuration fails safely");
    return;
  }

  const anonymous = await post(basePayload("Anonymous Happy Path"), 201, "anonymous/no follow-up");
  assert.match(anonymous.responseId, /^SKD26-[A-F0-9]{8}$/);

  await post(
    {
      ...basePayload("Interview WhatsApp Happy Path"),
      interviewInterest: "Ya",
      respondentName: "Responden Test",
      whatsapp: "0813-0000-0000",
      preferredContact: "WhatsApp",
      followupConsent: true,
    },
    201,
    "interview + WhatsApp"
  );

  await post(
    {
      ...basePayload("Early Access Email Happy Path"),
      earlyAccessInterest: "Ya",
      respondentName: "Responden Test",
      email: "early@example.com",
      preferredContact: "Email",
      followupConsent: true,
    },
    201,
    "Early Access + email"
  );

  await post(
    {
      ...basePayload("Report Happy Path"),
      reportInterest: "Ya",
      respondentName: "Responden Test",
      email: "report@example.com",
      preferredContact: "Email",
      followupConsent: true,
    },
    201,
    "report request"
  );

  await post({ ...basePayload("Missing Required"), institutionName: "" }, 422, "missing required field");
  await post(
    { ...basePayload("Too Many Selections"), painPoints: ["Banyak akun/login", "Reporting sulit", "Sinkronisasi PDDIKTI", "Pengelolaan nilai", "Jadwal/perkuliahan", "Biaya terlalu mahal"] },
    422,
    "more than five selections"
  );
  await post({ ...basePayload("No Consent"), researchConsent: false }, 422, "missing consent");
  await post(
    {
      ...basePayload("Invalid Contact"),
      earlyAccessInterest: "Ya",
      respondentName: "Responden Test",
      email: "bukan-email",
      preferredContact: "Email",
      followupConsent: true,
    },
    422,
    "invalid contact"
  );
  await post(
    {
      ...basePayload("Missing Followup Contact"),
      interviewInterest: "Mungkin",
      respondentName: "Responden Test",
      preferredContact: "Email",
      followupConsent: true,
    },
    422,
    "missing conditional contact"
  );
  await post({ ...basePayload("Honeypot"), website: "https://spam.invalid" }, 400, "honeypot");
  await post({ ...basePayload("Too Fast"), startedAt: Date.now() - 1_000 }, 429, "minimum completion time");

  const duplicate = basePayload("Duplicate Test");
  await post(duplicate, 201, "first duplicate candidate");
  await post(duplicate, 409, "duplicate blocked");

  await post(basePayload("Webhook Failure Test"), 502, "webhook negative response");
  await post(basePayload("Webhook Timeout Test"), 502, "webhook timeout");

  const invalidJson = await fetch(apiUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{invalid",
  });
  assert.equal(invalidJson.status, 400);
  console.log("PASS invalid JSON (400)");

  const invalidContentType = await fetch(apiUrl, {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: "not-json",
  });
  assert.equal(invalidContentType.status, 415);
  console.log("PASS invalid content type (415)");

  await post({}, 422, "malformed payload");
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
