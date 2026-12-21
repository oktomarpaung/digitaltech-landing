// Scenario-only marketing content. This is not Campus Core product truth or release evidence.
// Remove the scenario marker and replace statuses with Owner-verified release evidence
// before considering any production publication.
export const campusCoreScenarioNotice =
  "Preview skenario: empat modul diasumsikan selesai. Bukan pengumuman go-live atau konfirmasi kesiapan produksi.";

export const campusCoreScenarioModules = [
  {
    key: "quality",
    name: "Campus Quality",
    label: "SPMI / Quality",
    detail: "Pengelolaan penjaminan mutu internal, data mutu, dan eviden institusi.",
    ready: true,
  },
  {
    key: "siakad",
    name: "Campus SIAKAD",
    label: "SIAKAD",
    detail: "Data akademik, kurikulum, KRS, kelas, nilai, dan riwayat studi.",
    ready: true,
  },
  {
    key: "office",
    name: "Campus Office",
    label: "E-Office",
    detail: "Pengajuan layanan, persuratan, disposisi, verifikasi, dan persetujuan.",
    ready: true,
  },
  {
    key: "assess",
    name: "Campus Assess",
    label: "Assessment",
    detail: "Pengelolaan asesmen akademik, peserta, kelas, dan hasil belajar.",
    ready: true,
  },
  {
    key: "lms",
    name: "Campus LMS",
    label: "LMS",
    detail: "Aktivitas pembelajaran, materi, tugas, dan interaksi kelas digital.",
    ready: false,
  },
  {
    key: "finance",
    name: "Campus Finance",
    label: "Finance",
    detail: "Fondasi proses tagihan dan pembayaran yang terhubung dengan layanan akademik.",
    ready: false,
  },
  {
    key: "admission",
    name: "Campus Admission",
    label: "PMB",
    detail: "Alur penerimaan mahasiswa baru menuju student master yang konsisten.",
    ready: false,
  },
  {
    key: "student",
    name: "Student & Lecturer Platform",
    label: "Student & Lecturer Platform",
    detail: "Ruang layanan terpadu untuk mahasiswa dan dosen sesuai perannya.",
    ready: false,
  },
] as const;

export const readyCampusModules = campusCoreScenarioModules.filter((module) => module.ready);
export const roadmapCampusModules = campusCoreScenarioModules.filter((module) => !module.ready);
