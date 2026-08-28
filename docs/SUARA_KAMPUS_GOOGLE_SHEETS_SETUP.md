# Suara Kampus Digital 2026 - Google Sheets Setup

Dokumen ini menjelaskan penyimpanan respons survei dari website ke Google Sheets melalui Google Apps Script. Browser tidak pernah mengakses Apps Script secara langsung. Alurnya adalah:

`Browser -> POST /api/suara-kampus -> Google Apps Script -> Google Sheet`

## 1. Buat Google Sheet khusus

1. Buat spreadsheet baru dengan nama `Suara Kampus Digital 2026 - Responses`.
2. Ubah nama sheet pertama menjadi `Responses`.
3. Pada baris pertama, tambahkan header berikut, satu kolom per nilai:

```text
response_id
submitted_at
institution_name
role
role_other
institution_type
institution_status
province
active_student_band
systems_used
systems_other
integration_level
vendor_platform
application_count
single_login_current
pain_points
pain_point_other
manual_task_to_automate
satisfaction_score
satisfaction_reason
priority_areas
priority_area_other
sso_importance
single_source_importance
missing_capability
developer_advice
interview_interest
early_access_interest
report_interest
respondent_name
email
whatsapp
preferred_contact
research_consent
followup_consent
utm_source
utm_medium
utm_campaign
utm_content
referrer
landing_path
```

Jangan menambahkan kolom password, NIK, student ID, credential institusi, data kesehatan, atau dokumen rahasia.

## 2. Tambahkan Apps Script

Di spreadsheet, buka **Extensions > Apps Script** lalu ganti isi `Code.gs` dengan kode berikut:

```javascript
const SHEET_NAME = "Responses";
const HEADERS = [
  "response_id",
  "submitted_at",
  "institution_name",
  "role",
  "role_other",
  "institution_type",
  "institution_status",
  "province",
  "active_student_band",
  "systems_used",
  "systems_other",
  "integration_level",
  "vendor_platform",
  "application_count",
  "single_login_current",
  "pain_points",
  "pain_point_other",
  "manual_task_to_automate",
  "satisfaction_score",
  "satisfaction_reason",
  "priority_areas",
  "priority_area_other",
  "sso_importance",
  "single_source_importance",
  "missing_capability",
  "developer_advice",
  "interview_interest",
  "early_access_interest",
  "report_interest",
  "respondent_name",
  "email",
  "whatsapp",
  "preferred_contact",
  "research_consent",
  "followup_consent",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "referrer",
  "landing_path",
];

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(event) {
  try {
    const expectedSecret = PropertiesService.getScriptProperties().getProperty("WEBHOOK_SECRET");
    const payload = JSON.parse(event.postData.contents || "{}");

    if (!expectedSecret || payload.secret !== expectedSecret) {
      return jsonResponse({ ok: false, error: "unauthorized" });
    }

    const response = payload.response;
    if (!response || !response.response_id) {
      return jsonResponse({ ok: false, error: "invalid_payload" });
    }

    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = spreadsheet.getSheetByName(SHEET_NAME);
    if (!sheet) {
      return jsonResponse({ ok: false, error: "sheet_not_found" });
    }

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const row = HEADERS.map((header) => {
        const value = response[header];
        return Array.isArray(value) ? value.join(" | ") : (value ?? "");
      });
      sheet.appendRow(row);
    } finally {
      lock.releaseLock();
    }

    return jsonResponse({ ok: true });
  } catch (error) {
    return jsonResponse({ ok: false, error: "server_error" });
  }
}
```

## 3. Simpan shared secret

1. Di Apps Script, buka **Project Settings**.
2. Pada **Script Properties**, tambahkan:
   - Property: `WEBHOOK_SECRET`
   - Value: buat string acak minimal 32 karakter.
3. Jangan menyimpan secret di source code, Google Sheet, atau variabel `NEXT_PUBLIC_*`.

## 4. Deploy sebagai Web App

1. Klik **Deploy > New deployment**.
2. Pilih type **Web app**.
3. Execute as: **Me**.
4. Who has access: pilih opsi yang memungkinkan server website mengirim POST tanpa login Google.
5. Deploy dan salin URL `/exec` yang diberikan.

URL tersebut tetap dilindungi shared secret dan hanya dipanggil dari API server DigitalTech.

## 5. Atur environment production

Pada pengaturan environment aplikasi Node.js di Hostinger, tambahkan:

```text
SUARA_KAMPUS_WEBHOOK_URL=https://script.google.com/macros/s/DEPLOYMENT_ID/exec
SUARA_KAMPUS_WEBHOOK_SECRET=SECRET_YANG_SAMA_DENGAN_SCRIPT_PROPERTY
```

Jika suatu saat aplikasi dipindahkan ke Vercel, tambahkan dua nama environment yang sama pada Project Settings, tanpa prefix `NEXT_PUBLIC_`.

Restart/redeploy aplikasi setelah environment ditambahkan. Jangan memasukkan nilai sebenarnya ke Git.

## 6. Uji end-to-end

1. Buka `https://digitaltechsolusi.com/suara-kampus`.
2. Isi satu respons pengujian yang jelas ditandai sebagai data test.
3. Submit dan pastikan halaman terima kasih tampil dengan response ID `SKD26-...`.
4. Periksa bahwa tepat satu row baru masuk ke sheet `Responses`.
5. Pastikan kolom UTM terisi dengan menguji URL berikut:

```text
https://digitaltechsolusi.com/suara-kampus?utm_source=owner_test&utm_medium=manual&utm_campaign=suara_kampus_2026
```

6. Ulangi dengan follow-up `Tidak` semua, lalu dengan Early Access `Ya` dan email valid.
7. Hapus baris test setelah hasil diverifikasi.

## 7. Troubleshooting aman

- Jika form menampilkan bahwa layanan sedang disiapkan, periksa `SUARA_KAMPUS_WEBHOOK_URL`.
- Jika webhook gagal, pastikan deployment Apps Script menggunakan URL `/exec`, secret sama, dan deployment masih aktif.
- Jangan menambahkan logging payload survei ke console server atau Apps Script.
- Setelah mengubah Apps Script, buat deployment version baru bila perubahan belum muncul di URL produksi.

## 8. Rotasi secret

1. Buat secret acak baru.
2. Ganti `WEBHOOK_SECRET` pada Script Properties.
3. Ganti `SUARA_KAMPUS_WEBHOOK_SECRET` pada environment Hostinger.
4. Restart aplikasi.
5. Uji satu respons baru.
6. Jangan menggunakan kembali secret lama.
