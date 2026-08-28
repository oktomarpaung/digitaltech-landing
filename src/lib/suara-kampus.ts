export const roles = [
  "Pimpinan Perguruan Tinggi",
  "Dekan",
  "Ketua Program Studi",
  "BAAK / Administrasi Akademik",
  "Unit Teknologi Informasi",
  "LPM / Penjaminan Mutu",
  "PMB",
  "Keuangan",
  "Dosen",
  "Tenaga Kependidikan",
  "Mahasiswa",
  "Yayasan",
  "Lainnya",
] as const;

export const institutionTypes = [
  "Universitas",
  "Institut",
  "Sekolah Tinggi",
  "Politeknik",
  "Akademi",
  "Lainnya",
] as const;

export const institutionStatuses = [
  "Swasta",
  "Negeri",
  "Kedinasan / lainnya",
  "Tidak ingin menjawab",
] as const;

export const provinces = [
  "Aceh",
  "Sumatera Utara",
  "Sumatera Barat",
  "Riau",
  "Kepulauan Riau",
  "Jambi",
  "Sumatera Selatan",
  "Kepulauan Bangka Belitung",
  "Bengkulu",
  "Lampung",
  "DKI Jakarta",
  "Banten",
  "Jawa Barat",
  "Jawa Tengah",
  "DI Yogyakarta",
  "Jawa Timur",
  "Bali",
  "Nusa Tenggara Barat",
  "Nusa Tenggara Timur",
  "Kalimantan Barat",
  "Kalimantan Tengah",
  "Kalimantan Selatan",
  "Kalimantan Timur",
  "Kalimantan Utara",
  "Sulawesi Utara",
  "Gorontalo",
  "Sulawesi Tengah",
  "Sulawesi Barat",
  "Sulawesi Selatan",
  "Sulawesi Tenggara",
  "Maluku",
  "Maluku Utara",
  "Papua",
  "Papua Barat",
  "Papua Selatan",
  "Papua Tengah",
  "Papua Pegunungan",
  "Papua Barat Daya",
] as const;

export const activeStudentBands = [
  "<500",
  "500-1.000",
  "1.001-2.000",
  "2.001-4.000",
  "4.001-7.000",
  "7.001-12.000",
  "> 12.000",
  "Tidak tahu",
] as const;

export const systems = [
  "SIAKAD",
  "LMS",
  "CBT / Assessment",
  "PMB",
  "E-Office",
  "Finance / Pembayaran",
  "SPMI / Quality Assurance",
  "HR / Kepegawaian",
  "Library",
  "PDDIKTI / Feeder integration",
  "Mobile application",
  "Lainnya",
] as const;

export const integrationLevels = [
  "Ya, sebagian besar terintegrasi",
  "Sebagian terintegrasi",
  "Tidak, berasal dari beberapa sistem/vendor",
  "Tidak tahu",
] as const;

export const applicationCounts = ["1", "2-3", "4-5", "> 5", "Tidak tahu"] as const;
export const currentSingleLoginOptions = ["Ya", "Sebagian", "Tidak", "Tidak tahu"] as const;

export const painPointOptions = [
  "Data mahasiswa/dosen harus diinput ulang",
  "Banyak akun/login",
  "Sistem lambat/tidak stabil",
  "Integrasi antar sistem buruk",
  "Reporting sulit",
  "Sinkronisasi PDDIKTI",
  "Pengelolaan KRS/KHS",
  "Pengelolaan nilai",
  "Jadwal/perkuliahan",
  "LMS tidak terhubung dengan SIAKAD",
  "Assessment tidak terhubung dengan nilai",
  "Surat/administrasi masih manual",
  "Proses approval terlalu panjang",
  "Finance tidak terintegrasi",
  "Data SPMI/akreditasi tersebar",
  "User interface sulit digunakan",
  "Mobile experience buruk",
  "Vendor support lambat",
  "Biaya terlalu mahal",
  "Kustomisasi sulit",
  "Migrasi data sulit",
  "Lainnya",
] as const;

export const priorityAreaOptions = [
  "SIAKAD",
  "LMS",
  "Assessment",
  "PMB",
  "E-Office",
  "Finance",
  "Quality / SPMI",
  "PDDIKTI",
  "Mobile App",
  "Dashboard pimpinan",
  "Single Sign-On",
  "Reporting / Analytics",
  "Workflow approval",
  "Document management",
  "AI assistance",
  "Lainnya",
] as const;

export const followupOptions = ["Ya", "Mungkin", "Tidak"] as const;
export const reportOptions = ["Ya", "Tidak"] as const;
export const contactPreferences = ["Email", "WhatsApp"] as const;

export type SurveyData = {
  institutionName: string;
  role: string;
  roleOther: string;
  institutionType: string;
  institutionStatus: string;
  province: string;
  activeStudentBand: string;
  systemsUsed: string[];
  systemsOther: string;
  integrationLevel: string;
  vendorPlatform: string;
  applicationCount: string;
  singleLoginCurrent: string;
  painPoints: string[];
  painPointOther: string;
  manualTaskToAutomate: string;
  satisfactionScore: number;
  satisfactionReason: string;
  priorityAreas: string[];
  priorityAreaOther: string;
  ssoImportance: number;
  singleSourceImportance: number;
  missingCapability: string;
  developerAdvice: string;
  interviewInterest: string;
  earlyAccessInterest: string;
  reportInterest: string;
  respondentName: string;
  email: string;
  whatsapp: string;
  preferredContact: string;
  researchConsent: boolean;
  followupConsent: boolean;
  website: string;
  startedAt: number;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmContent: string;
  referrer: string;
  landingPath: string;
};

export type SurveyValidationResult =
  | { success: true; data: SurveyData }
  | { success: false; errors: Record<string, string> };

export const initialSurveyData: SurveyData = {
  institutionName: "",
  role: "",
  roleOther: "",
  institutionType: "",
  institutionStatus: "",
  province: "",
  activeStudentBand: "",
  systemsUsed: [],
  systemsOther: "",
  integrationLevel: "",
  vendorPlatform: "",
  applicationCount: "",
  singleLoginCurrent: "",
  painPoints: [],
  painPointOther: "",
  manualTaskToAutomate: "",
  satisfactionScore: 0,
  satisfactionReason: "",
  priorityAreas: [],
  priorityAreaOther: "",
  ssoImportance: 0,
  singleSourceImportance: 0,
  missingCapability: "",
  developerAdvice: "",
  interviewInterest: "Tidak",
  earlyAccessInterest: "Tidak",
  reportInterest: "Tidak",
  respondentName: "",
  email: "",
  whatsapp: "",
  preferredContact: "",
  researchConsent: false,
  followupConsent: false,
  website: "",
  startedAt: 0,
  utmSource: "",
  utmMedium: "",
  utmCampaign: "",
  utmContent: "",
  referrer: "",
  landingPath: "/suara-kampus",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+\d][\d\s().-]{6,24}$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function text(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function numberValue(value: unknown) {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

function booleanValue(value: unknown) {
  return value === true;
}

function stringList(value: unknown, maxItems: number, maxLength = 120) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((item): item is string => typeof item === "string").map((item) => item.trim().slice(0, maxLength)))]
    .filter(Boolean)
    .slice(0, maxItems + 1);
}

function inOptions(value: string, options: readonly string[]) {
  return options.includes(value);
}

function hasFollowup(data: SurveyData) {
  return (
    data.interviewInterest !== "Tidak" ||
    data.earlyAccessInterest !== "Tidak" ||
    data.reportInterest === "Ya"
  );
}

export function validateSurveyPayload(input: unknown): SurveyValidationResult {
  if (!isRecord(input)) {
    return { success: false, errors: { form: "Format jawaban tidak valid." } };
  }

  const data: SurveyData = {
    institutionName: text(input.institutionName, 180),
    role: text(input.role, 80),
    roleOther: text(input.roleOther, 100),
    institutionType: text(input.institutionType, 60),
    institutionStatus: text(input.institutionStatus, 60),
    province: text(input.province, 80),
    activeStudentBand: text(input.activeStudentBand, 40),
    systemsUsed: stringList(input.systemsUsed, systems.length),
    systemsOther: text(input.systemsOther, 140),
    integrationLevel: text(input.integrationLevel, 100),
    vendorPlatform: text(input.vendorPlatform, 240),
    applicationCount: text(input.applicationCount, 30),
    singleLoginCurrent: text(input.singleLoginCurrent, 30),
    painPoints: stringList(input.painPoints, 5),
    painPointOther: text(input.painPointOther, 180),
    manualTaskToAutomate: text(input.manualTaskToAutomate, 1500),
    satisfactionScore: numberValue(input.satisfactionScore),
    satisfactionReason: text(input.satisfactionReason, 1000),
    priorityAreas: stringList(input.priorityAreas, 5),
    priorityAreaOther: text(input.priorityAreaOther, 180),
    ssoImportance: numberValue(input.ssoImportance),
    singleSourceImportance: numberValue(input.singleSourceImportance),
    missingCapability: text(input.missingCapability, 1200),
    developerAdvice: text(input.developerAdvice, 1200),
    interviewInterest: text(input.interviewInterest, 20),
    earlyAccessInterest: text(input.earlyAccessInterest, 20),
    reportInterest: text(input.reportInterest, 20),
    respondentName: text(input.respondentName, 140),
    email: text(input.email, 180).toLowerCase(),
    whatsapp: text(input.whatsapp, 30),
    preferredContact: text(input.preferredContact, 20),
    researchConsent: booleanValue(input.researchConsent),
    followupConsent: booleanValue(input.followupConsent),
    website: text(input.website, 200),
    startedAt: numberValue(input.startedAt),
    utmSource: text(input.utmSource, 120),
    utmMedium: text(input.utmMedium, 120),
    utmCampaign: text(input.utmCampaign, 160),
    utmContent: text(input.utmContent, 160),
    referrer: text(input.referrer, 500),
    landingPath: text(input.landingPath, 200) || "/suara-kampus",
  };

  const errors: Record<string, string> = {};

  if (data.institutionName.length < 2) errors.institutionName = "Nama institusi wajib diisi.";
  if (!inOptions(data.role, roles)) errors.role = "Pilih peran Anda.";
  if (data.role === "Lainnya" && data.roleOther.length < 2) errors.roleOther = "Tuliskan peran Anda.";
  if (!inOptions(data.institutionType, institutionTypes)) errors.institutionType = "Pilih jenis perguruan tinggi.";
  if (!inOptions(data.institutionStatus, institutionStatuses)) errors.institutionStatus = "Pilih status institusi.";
  if (!inOptions(data.province, provinces)) errors.province = "Pilih provinsi.";
  if (!inOptions(data.activeStudentBand, activeStudentBands)) errors.activeStudentBand = "Pilih perkiraan mahasiswa aktif.";

  if (data.systemsUsed.length === 0 || data.systemsUsed.some((item) => !inOptions(item, systems))) {
    errors.systemsUsed = "Pilih minimal satu sistem yang digunakan.";
  }
  if (data.systemsUsed.includes("Lainnya") && data.systemsOther.length < 2) errors.systemsOther = "Tuliskan sistem lainnya.";
  if (!inOptions(data.integrationLevel, integrationLevels)) errors.integrationLevel = "Pilih tingkat integrasi sistem.";
  if (!inOptions(data.applicationCount, applicationCounts)) errors.applicationCount = "Pilih jumlah aplikasi.";
  if (!inOptions(data.singleLoginCurrent, currentSingleLoginOptions)) errors.singleLoginCurrent = "Pilih kondisi akun saat ini.";

  if (data.painPoints.length === 0) errors.painPoints = "Pilih minimal satu masalah.";
  if (data.painPoints.length > 5 || data.painPoints.some((item) => !inOptions(item, painPointOptions))) {
    errors.painPoints = "Pilih maksimal lima masalah dari pilihan yang tersedia.";
  }
  if (data.painPoints.includes("Lainnya") && data.painPointOther.length < 2) errors.painPointOther = "Tuliskan masalah lainnya.";
  if (data.manualTaskToAutomate.length < 10) errors.manualTaskToAutomate = "Ceritakan pekerjaan manual yang ingin diotomatisasi.";
  if (![1, 2, 3, 4, 5].includes(data.satisfactionScore)) errors.satisfactionScore = "Pilih tingkat kepuasan.";

  if (data.priorityAreas.length === 0) errors.priorityAreas = "Pilih minimal satu area prioritas.";
  if (data.priorityAreas.length > 5 || data.priorityAreas.some((item) => !inOptions(item, priorityAreaOptions))) {
    errors.priorityAreas = "Pilih maksimal lima area dari pilihan yang tersedia.";
  }
  if (data.priorityAreas.includes("Lainnya") && data.priorityAreaOther.length < 2) errors.priorityAreaOther = "Tuliskan area lainnya.";
  if (![1, 2, 3, 4, 5].includes(data.ssoImportance)) errors.ssoImportance = "Pilih tingkat kepentingan satu login.";
  if (![1, 2, 3, 4, 5].includes(data.singleSourceImportance)) errors.singleSourceImportance = "Pilih tingkat kepentingan satu sumber data.";

  if (!inOptions(data.interviewInterest, followupOptions)) errors.interviewInterest = "Pilih minat interview.";
  if (!inOptions(data.earlyAccessInterest, followupOptions)) errors.earlyAccessInterest = "Pilih minat Early Access.";
  if (!inOptions(data.reportInterest, reportOptions)) errors.reportInterest = "Pilih minat laporan.";

  if (!data.researchConsent) errors.researchConsent = "Persetujuan riset wajib diberikan sebelum mengirim jawaban.";

  if (hasFollowup(data)) {
    if (data.respondentName.length < 2) errors.respondentName = "Nama wajib diisi untuk partisipasi lanjutan.";
    if (!data.email && !data.whatsapp) errors.contact = "Isi email atau nomor WhatsApp.";
    if (data.email && !emailPattern.test(data.email)) errors.email = "Format email belum valid.";
    if (data.whatsapp && !phonePattern.test(data.whatsapp)) errors.whatsapp = "Format nomor WhatsApp belum valid.";
    if (!inOptions(data.preferredContact, contactPreferences)) errors.preferredContact = "Pilih cara kontak yang diutamakan.";
    if (data.preferredContact === "Email" && !data.email) errors.email = "Email diperlukan karena dipilih sebagai kontak utama.";
    if (data.preferredContact === "WhatsApp" && !data.whatsapp) errors.whatsapp = "Nomor WhatsApp diperlukan karena dipilih sebagai kontak utama.";
    if (!data.followupConsent) errors.followupConsent = "Persetujuan untuk dihubungi diperlukan.";
  } else {
    if (data.email && !emailPattern.test(data.email)) errors.email = "Format email belum valid.";
    if (data.whatsapp && !phonePattern.test(data.whatsapp)) errors.whatsapp = "Format nomor WhatsApp belum valid.";
  }

  return Object.keys(errors).length > 0 ? { success: false, errors } : { success: true, data };
}

export function surveyNeedsContact(data: Pick<SurveyData, "interviewInterest" | "earlyAccessInterest" | "reportInterest">) {
  return data.interviewInterest !== "Tidak" || data.earlyAccessInterest !== "Tidak" || data.reportInterest === "Ya";
}
