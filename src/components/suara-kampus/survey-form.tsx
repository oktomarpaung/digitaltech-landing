"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, LoaderCircle, ShieldCheck } from "lucide-react";
import {
  activeStudentBands,
  applicationCounts,
  contactPreferences,
  currentSingleLoginOptions,
  followupOptions,
  initialSurveyData,
  institutionStatuses,
  institutionTypes,
  integrationLevels,
  painPointOptions,
  priorityAreaOptions,
  provinces,
  reportOptions,
  roles,
  surveyNeedsContact,
  systems,
  type SurveyData,
} from "@/lib/suara-kampus";

type FieldErrors = Record<string, string>;
type StringField = { [Key in keyof SurveyData]: SurveyData[Key] extends string ? Key : never }[keyof SurveyData];
type NumberField = { [Key in keyof SurveyData]: SurveyData[Key] extends number ? Key : never }[keyof SurveyData];
type ArrayField = { [Key in keyof SurveyData]: SurveyData[Key] extends string[] ? Key : never }[keyof SurveyData];

const steps = [
  ["01", "Profil Kampus"],
  ["02", "Sistem Saat Ini"],
  ["03", "Masalah Kampus"],
  ["04", "Platform Ideal"],
  ["05", "Partisipasi Lanjutan"],
] as const;

const inputClass =
  "mt-2 h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100";
const textareaClass =
  "mt-2 min-h-32 w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-sm font-semibold text-rose-600">
      {message}
    </p>
  );
}

function FieldLabel({ children, required = false }: { children: React.ReactNode; required?: boolean }) {
  return (
    <span className="text-sm font-bold text-slate-800">
      {children} {required ? <span className="text-rose-500">*</span> : null}
    </span>
  );
}

function TextField({
  label,
  name,
  value,
  onChange,
  error,
  placeholder,
  required = false,
  type = "text",
  autoComplete,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  required?: boolean;
  type?: "text" | "email" | "tel";
  autoComplete?: string;
}) {
  const errorId = `${name}-error`;
  return (
    <label className="block">
      <FieldLabel required={required}>{label}</FieldLabel>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={inputClass}
      />
      <FieldError id={errorId} message={error} />
    </label>
  );
}

function SelectField({
  label,
  name,
  value,
  options,
  placeholder,
  onChange,
  error,
  required = false,
}: {
  label: string;
  name: string;
  value: string;
  options: readonly string[];
  placeholder: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
}) {
  const errorId = `${name}-error`;
  return (
    <label className="block">
      <FieldLabel required={required}>{label}</FieldLabel>
      <select
        id={name}
        name={name}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`${inputClass} font-semibold`}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <FieldError id={errorId} message={error} />
    </label>
  );
}

function SingleChoice({
  legend,
  name,
  options,
  value,
  onChange,
  error,
  required = false,
}: {
  legend: string;
  name: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
}) {
  const errorId = `${name}-error`;
  return (
    <fieldset aria-describedby={error ? errorId : undefined} aria-required={required}>
      <legend>
        <FieldLabel required={required}>{legend}</FieldLabel>
      </legend>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {options.map((option) => {
          const selected = value === option;
          return (
            <label
              key={option}
              className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm font-semibold transition focus-within:ring-4 focus-within:ring-cyan-100 ${
                selected
                  ? "border-cyan-400 bg-cyan-50 text-cyan-900 shadow-sm"
                  : "border-slate-200 bg-white text-slate-700 hover:border-cyan-200 hover:bg-cyan-50/50"
              }`}
            >
              <input
                type="radio"
                name={name}
                value={option}
                checked={selected}
                onChange={() => onChange(option)}
                className="h-4 w-4 accent-cyan-600"
              />
              {option}
            </label>
          );
        })}
      </div>
      <FieldError id={errorId} message={error} />
    </fieldset>
  );
}

function MultiSelect({
  legend,
  name,
  options,
  selected,
  onChange,
  error,
  maximum,
}: {
  legend: string;
  name: string;
  options: readonly string[];
  selected: string[];
  onChange: (values: string[]) => void;
  error?: string;
  maximum?: number;
}) {
  const errorId = `${name}-error`;
  const toggle = (option: string) => {
    if (selected.includes(option)) {
      onChange(selected.filter((item) => item !== option));
      return;
    }
    if (!maximum || selected.length < maximum) onChange([...selected, option]);
  };

  return (
    <fieldset aria-describedby={error ? errorId : undefined} aria-required="true">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <legend className="text-base font-black text-slate-950">{legend}</legend>
        {maximum ? (
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
            {selected.length}/{maximum} dipilih
          </span>
        ) : null}
      </div>
      <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {options.map((option) => {
          const checked = selected.includes(option);
          const disabled = Boolean(maximum && selected.length >= maximum && !checked);
          return (
            <label
              key={option}
              className={`flex min-h-14 items-center gap-3 rounded-xl border px-4 py-3 text-sm font-semibold transition focus-within:ring-4 focus-within:ring-cyan-100 ${
                checked
                  ? "cursor-pointer border-cyan-400 bg-gradient-to-br from-cyan-50 to-blue-50 text-cyan-950 shadow-sm"
                  : disabled
                    ? "cursor-not-allowed border-slate-100 bg-slate-50 text-slate-400"
                    : "cursor-pointer border-slate-200 bg-white text-slate-700 hover:border-cyan-200 hover:bg-cyan-50/40"
              }`}
            >
              <input
                type="checkbox"
                name={name}
                value={option}
                checked={checked}
                disabled={disabled}
                onChange={() => toggle(option)}
                className="h-4 w-4 flex-none rounded accent-cyan-600"
              />
              <span>{option}</span>
            </label>
          );
        })}
      </div>
      <FieldError id={errorId} message={error} />
    </fieldset>
  );
}

function ScaleField({
  legend,
  name,
  value,
  onChange,
  lowLabel,
  highLabel,
  error,
}: {
  legend: string;
  name: string;
  value: number;
  onChange: (value: number) => void;
  lowLabel: string;
  highLabel: string;
  error?: string;
}) {
  const errorId = `${name}-error`;
  return (
    <fieldset aria-describedby={error ? errorId : undefined} aria-required="true">
      <legend className="text-sm font-bold text-slate-800">{legend} <span className="text-rose-500">*</span></legend>
      <div className="mt-3 grid grid-cols-5 gap-2">
        {[1, 2, 3, 4, 5].map((score) => (
          <label
            key={score}
            className={`flex h-12 cursor-pointer items-center justify-center rounded-xl border text-sm font-black transition focus-within:ring-4 focus-within:ring-cyan-100 ${
              value === score
                ? "border-cyan-500 bg-cyan-600 text-white shadow-md shadow-cyan-100"
                : "border-slate-200 bg-white text-slate-700 hover:border-cyan-300"
            }`}
          >
            <input
              className="sr-only"
              type="radio"
              name={name}
              value={score}
              checked={value === score}
              onChange={() => onChange(score)}
            />
            {score}
          </label>
        ))}
      </div>
      <div className="mt-2 flex justify-between gap-4 text-xs font-semibold text-slate-500">
        <span>{lowLabel}</span>
        <span className="text-right">{highLabel}</span>
      </div>
      <FieldError id={errorId} message={error} />
    </fieldset>
  );
}

function validateStep(step: number, data: SurveyData): FieldErrors {
  const errors: FieldErrors = {};
  if (step === 1) {
    if (data.institutionName.trim().length < 2) errors.institutionName = "Nama institusi wajib diisi.";
    if (!data.role) errors.role = "Pilih peran Anda.";
    if (data.role === "Lainnya" && data.roleOther.trim().length < 2) errors.roleOther = "Tuliskan peran Anda.";
    if (!data.institutionType) errors.institutionType = "Pilih jenis perguruan tinggi.";
    if (!data.institutionStatus) errors.institutionStatus = "Pilih status institusi.";
    if (!data.province) errors.province = "Pilih provinsi.";
    if (!data.activeStudentBand) errors.activeStudentBand = "Pilih perkiraan mahasiswa aktif.";
  }
  if (step === 2) {
    if (data.systemsUsed.length === 0) errors.systemsUsed = "Pilih minimal satu sistem.";
    if (data.systemsUsed.includes("Lainnya") && data.systemsOther.trim().length < 2) errors.systemsOther = "Tuliskan sistem lainnya.";
    if (!data.integrationLevel) errors.integrationLevel = "Pilih tingkat integrasi sistem.";
    if (!data.applicationCount) errors.applicationCount = "Pilih jumlah aplikasi.";
    if (!data.singleLoginCurrent) errors.singleLoginCurrent = "Pilih kondisi akun saat ini.";
  }
  if (step === 3) {
    if (data.painPoints.length === 0) errors.painPoints = "Pilih minimal satu masalah.";
    if (data.painPoints.length > 5) errors.painPoints = "Pilih maksimal lima masalah.";
    if (data.painPoints.includes("Lainnya") && data.painPointOther.trim().length < 2) errors.painPointOther = "Tuliskan masalah lainnya.";
    if (data.manualTaskToAutomate.trim().length < 10) errors.manualTaskToAutomate = "Ceritakan pekerjaan manual yang ingin diotomatisasi.";
    if (!data.satisfactionScore) errors.satisfactionScore = "Pilih tingkat kepuasan.";
  }
  if (step === 4) {
    if (data.priorityAreas.length === 0) errors.priorityAreas = "Pilih minimal satu area prioritas.";
    if (data.priorityAreas.length > 5) errors.priorityAreas = "Pilih maksimal lima area.";
    if (data.priorityAreas.includes("Lainnya") && data.priorityAreaOther.trim().length < 2) errors.priorityAreaOther = "Tuliskan area lainnya.";
    if (!data.ssoImportance) errors.ssoImportance = "Pilih tingkat kepentingan satu login.";
    if (!data.singleSourceImportance) errors.singleSourceImportance = "Pilih tingkat kepentingan satu sumber data.";
  }
  if (step === 5) {
    if (!data.researchConsent) errors.researchConsent = "Persetujuan riset wajib diberikan.";
    if (surveyNeedsContact(data)) {
      if (data.respondentName.trim().length < 2) errors.respondentName = "Nama wajib diisi untuk partisipasi lanjutan.";
      if (!data.email.trim() && !data.whatsapp.trim()) errors.contact = "Isi email atau nomor WhatsApp.";
      if (!data.preferredContact) errors.preferredContact = "Pilih cara kontak yang diutamakan.";
      if (data.preferredContact === "Email" && !data.email.trim()) errors.email = "Isi email sebagai kontak utama.";
      if (data.preferredContact === "WhatsApp" && !data.whatsapp.trim()) errors.whatsapp = "Isi WhatsApp sebagai kontak utama.";
      if (!data.followupConsent) errors.followupConsent = "Persetujuan untuk dihubungi diperlukan.";
    }
  }
  return errors;
}

function stepForError(field: string) {
  if (["institutionName", "role", "roleOther", "institutionType", "institutionStatus", "province", "activeStudentBand"].includes(field)) return 1;
  if (["systemsUsed", "systemsOther", "integrationLevel", "applicationCount", "singleLoginCurrent"].includes(field)) return 2;
  if (["painPoints", "painPointOther", "manualTaskToAutomate", "satisfactionScore"].includes(field)) return 3;
  if (["priorityAreas", "priorityAreaOther", "ssoImportance", "singleSourceImportance"].includes(field)) return 4;
  return 5;
}

export function SurveyForm({ storageReady }: { storageReady: boolean }) {
  const router = useRouter();
  const surveyTop = useRef<HTMLDivElement>(null);
  const startedAt = useRef(0);
  const attribution = useRef({
    utmSource: "",
    utmMedium: "",
    utmCampaign: "",
    utmContent: "",
    referrer: "",
    landingPath: "/suara-kampus",
  });
  const [step, setStep] = useState(1);
  const [data, setData] = useState<SurveyData>(initialSurveyData);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formMessage, setFormMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    startedAt.current = Date.now();
    attribution.current = {
      utmSource: params.get("utm_source") ?? "",
      utmMedium: params.get("utm_medium") ?? "",
      utmCampaign: params.get("utm_campaign") ?? "",
      utmContent: params.get("utm_content") ?? "",
      referrer: document.referrer,
      landingPath: `${window.location.pathname}${window.location.search}`.slice(0, 200),
    };
  }, []);

  const needsContact = surveyNeedsContact(data);
  const progress = (step / steps.length) * 100;

  const updateString = (field: StringField, value: string) => {
    setData((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "", contact: "" }));
    setFormMessage("");
  };

  const updateNumber = (field: NumberField, value: number) => {
    setData((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  };

  const updateArray = (field: ArrayField, value: string[]) => {
    setData((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  };

  const moveToStep = (nextStep: number) => {
    setStep(nextStep);
    setErrors({});
    setFormMessage("");
    requestAnimationFrame(() => surveyTop.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const goNext = () => {
    const stepErrors = validateStep(step, data);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      setFormMessage("Masih ada jawaban yang perlu dilengkapi pada langkah ini.");
      return;
    }
    moveToStep(Math.min(step + 1, steps.length));
  };

  const submitSurvey = async () => {
    if (!storageReady) {
      setFormMessage("Penyimpanan survei belum aktif. Jawaban belum dapat dikirim saat ini.");
      return;
    }

    for (let currentStep = 1; currentStep <= steps.length; currentStep += 1) {
      const stepErrors = validateStep(currentStep, data);
      if (Object.keys(stepErrors).length > 0) {
        setStep(currentStep);
        setErrors(stepErrors);
        setFormMessage("Mohon lengkapi jawaban yang ditandai sebelum mengirim survei.");
        requestAnimationFrame(() => surveyTop.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
        return;
      }
    }

    setIsSubmitting(true);
    setFormMessage("");
    try {
      const response = await fetch("/api/suara-kampus/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          ...attribution.current,
          startedAt: startedAt.current || Date.now(),
        }),
      });
      const result = (await response.json()) as {
        ok?: boolean;
        responseId?: string;
        message?: string;
        errors?: FieldErrors;
      };

      if (!response.ok || !result.ok || !result.responseId) {
        if (result.errors && Object.keys(result.errors).length > 0) {
          const firstField = Object.keys(result.errors)[0];
          setStep(stepForError(firstField));
          setErrors(result.errors);
        }
        setFormMessage(
          result.message || "Jawaban Anda belum berhasil dikirim. Silakan periksa koneksi dan coba kembali."
        );
        return;
      }

      const thankYouParams = new URLSearchParams({ id: result.responseId });
      if (data.earlyAccessInterest !== "Tidak") thankYouParams.set("early", "1");
      if (data.interviewInterest !== "Tidak") thankYouParams.set("interview", "1");
      if (data.reportInterest === "Ya") thankYouParams.set("report", "1");
      router.push(`/suara-kampus/terima-kasih?${thankYouParams.toString()}`);
    } catch {
      setFormMessage("Jawaban Anda belum berhasil dikirim. Silakan periksa koneksi dan coba kembali.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div ref={surveyTop} id="survey" className="scroll-mt-28">
      <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl shadow-cyan-100/60">
        <div className="border-b border-slate-200 bg-gradient-to-r from-slate-950 via-blue-950 to-cyan-950 px-5 py-6 text-white sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">Survei Suara Kampus Digital 2026</p>
              <h2 className="mt-2 text-2xl font-black sm:text-3xl">{steps[step - 1][1]}</h2>
            </div>
            <div className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-bold">
              {step} dari {steps.length}
            </div>
          </div>
          <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/15" aria-hidden="true">
            <div className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-emerald-300 transition-[width] duration-300" style={{ width: `${progress}%` }} />
          </div>
          <p className="sr-only" aria-live="polite">Langkah {step} dari {steps.length}: {steps[step - 1][1]}</p>
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            void submitSurvey();
          }}
          className="p-5 sm:p-8"
        >
          <div className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input
              id="website"
              name="website"
              type="text"
              value={data.website}
              onChange={(event) => updateString("website", event.target.value)}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          {!storageReady ? (
            <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900" role="status">
              <p className="font-black">Penyimpanan survei sedang disiapkan</p>
              <p className="mt-1">Form dapat dipreview, tetapi jawaban belum dapat dikirim sampai integrasi penyimpanan diaktifkan.</p>
            </div>
          ) : null}

          {step === 1 ? (
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <TextField label="Nama Institusi" name="institutionName" value={data.institutionName} onChange={(value) => updateString("institutionName", value)} error={errors.institutionName} placeholder="Contoh: Universitas ABC" required autoComplete="organization" />
              </div>
              <SelectField label="Peran Anda" name="role" value={data.role} options={roles} placeholder="Pilih peran" onChange={(value) => updateString("role", value)} error={errors.role} required />
              {data.role === "Lainnya" ? (
                <TextField label="Peran lainnya" name="roleOther" value={data.roleOther} onChange={(value) => updateString("roleOther", value)} error={errors.roleOther} placeholder="Tuliskan peran Anda" required />
              ) : (
                <SelectField label="Jenis Perguruan Tinggi" name="institutionType" value={data.institutionType} options={institutionTypes} placeholder="Pilih jenis institusi" onChange={(value) => updateString("institutionType", value)} error={errors.institutionType} required />
              )}
              {data.role === "Lainnya" ? (
                <SelectField label="Jenis Perguruan Tinggi" name="institutionType" value={data.institutionType} options={institutionTypes} placeholder="Pilih jenis institusi" onChange={(value) => updateString("institutionType", value)} error={errors.institutionType} required />
              ) : null}
              <SelectField label="Status" name="institutionStatus" value={data.institutionStatus} options={institutionStatuses} placeholder="Pilih status institusi" onChange={(value) => updateString("institutionStatus", value)} error={errors.institutionStatus} required />
              <SelectField label="Provinsi" name="province" value={data.province} options={provinces} placeholder="Pilih provinsi" onChange={(value) => updateString("province", value)} error={errors.province} required />
              <SelectField label="Perkiraan Mahasiswa Aktif" name="activeStudentBand" value={data.activeStudentBand} options={activeStudentBands} placeholder="Pilih rentang" onChange={(value) => updateString("activeStudentBand", value)} error={errors.activeStudentBand} required />
              <p className="sm:col-span-2 rounded-xl border border-cyan-100 bg-cyan-50 px-4 py-3 text-sm leading-6 text-cyan-900">
                Survei ini tidak meminta data mahasiswa individu, credential, atau dokumen rahasia institusi.
              </p>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="space-y-7">
              <MultiSelect legend="Sistem apa saja yang digunakan institusi Anda saat ini?" name="systemsUsed" options={systems} selected={data.systemsUsed} onChange={(value) => updateArray("systemsUsed", value)} error={errors.systemsUsed} />
              {data.systemsUsed.includes("Lainnya") ? <TextField label="Sistem lainnya" name="systemsOther" value={data.systemsOther} onChange={(value) => updateString("systemsOther", value)} error={errors.systemsOther} placeholder="Tuliskan sistem lainnya" required /> : null}
              <SingleChoice legend="Apakah sistem tersebut berasal dari satu vendor/platform?" name="integrationLevel" options={integrationLevels} value={data.integrationLevel} onChange={(value) => updateString("integrationLevel", value)} error={errors.integrationLevel} required />
              <TextField label="Jika bersedia, sebutkan platform/vendor utama yang digunakan" name="vendorPlatform" value={data.vendorPlatform} onChange={(value) => updateString("vendorPlatform", value)} placeholder="Opsional" />
              <SingleChoice legend="Berapa banyak aplikasi berbeda yang kira-kira harus digunakan mahasiswa/dosen?" name="applicationCount" options={applicationCounts} value={data.applicationCount} onChange={(value) => updateString("applicationCount", value)} error={errors.applicationCount} required />
              <SingleChoice legend="Apakah mahasiswa/dosen menggunakan satu akun untuk seluruh platform?" name="singleLoginCurrent" options={currentSingleLoginOptions} value={data.singleLoginCurrent} onChange={(value) => updateString("singleLoginCurrent", value)} error={errors.singleLoginCurrent} required />
            </div>
          ) : null}

          {step === 3 ? (
            <div className="space-y-7">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-700">Apa yang paling menyulitkan?</p>
                <MultiSelect legend="Pilih maksimal 5 masalah yang paling sering Anda temui." name="painPoints" options={painPointOptions} selected={data.painPoints} onChange={(value) => updateArray("painPoints", value)} error={errors.painPoints} maximum={5} />
              </div>
              {data.painPoints.includes("Lainnya") ? <TextField label="Masalah lainnya" name="painPointOther" value={data.painPointOther} onChange={(value) => updateString("painPointOther", value)} error={errors.painPointOther} placeholder="Tuliskan masalah lainnya" required /> : null}
              <label className="block rounded-2xl border border-cyan-200 bg-gradient-to-br from-cyan-50 to-blue-50 p-5">
                <FieldLabel required>Jika Anda dapat menghilangkan SATU pekerjaan manual dari kampus Anda hari ini, pekerjaan apa yang paling ingin Anda otomatisasi?</FieldLabel>
                <textarea id="manualTaskToAutomate" value={data.manualTaskToAutomate} onChange={(event) => updateString("manualTaskToAutomate", event.target.value)} className={textareaClass} placeholder="Ceritakan prosesnya secara singkat. Tidak perlu menggunakan istilah teknis." aria-invalid={Boolean(errors.manualTaskToAutomate)} aria-describedby={errors.manualTaskToAutomate ? "manualTaskToAutomate-error" : "manualTaskToAutomate-helper"} />
                <p id="manualTaskToAutomate-helper" className="mt-2 text-xs leading-5 text-slate-600">Tidak perlu menggunakan istilah teknis. Fokus pada pekerjaan yang menyita waktu atau sering berulang.</p>
                <FieldError id="manualTaskToAutomate-error" message={errors.manualTaskToAutomate} />
              </label>
              <ScaleField legend="Seberapa puas Anda dengan sistem digital kampus yang digunakan sekarang?" name="satisfactionScore" value={data.satisfactionScore} onChange={(value) => updateNumber("satisfactionScore", value)} lowLabel="Sangat tidak puas" highLabel="Sangat puas" error={errors.satisfactionScore} />
              <label className="block">
                <FieldLabel>Apa penyebab utama nilai tersebut?</FieldLabel>
                <textarea value={data.satisfactionReason} onChange={(event) => updateString("satisfactionReason", event.target.value)} className={textareaClass} placeholder="Opsional" />
              </label>
            </div>
          ) : null}

          {step === 4 ? (
            <div className="space-y-7">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-700">Jika Anda bisa mendesain platform kampus ideal...</p>
                <MultiSelect legend="Pilih maksimal 5 area yang paling penting untuk diperbaiki." name="priorityAreas" options={priorityAreaOptions} selected={data.priorityAreas} onChange={(value) => updateArray("priorityAreas", value)} error={errors.priorityAreas} maximum={5} />
              </div>
              {data.priorityAreas.includes("Lainnya") ? <TextField label="Area lainnya" name="priorityAreaOther" value={data.priorityAreaOther} onChange={(value) => updateString("priorityAreaOther", value)} error={errors.priorityAreaOther} placeholder="Tuliskan area lainnya" required /> : null}
              <div className="grid gap-7 lg:grid-cols-2">
                <ScaleField legend="Seberapa penting satu login untuk seluruh layanan kampus?" name="ssoImportance" value={data.ssoImportance} onChange={(value) => updateNumber("ssoImportance", value)} lowLabel="Tidak penting" highLabel="Sangat penting" error={errors.ssoImportance} />
                <ScaleField legend="Seberapa penting data mahasiswa/dosen memiliki satu sumber data utama?" name="singleSourceImportance" value={data.singleSourceImportance} onChange={(value) => updateNumber("singleSourceImportance", value)} lowLabel="Tidak penting" highLabel="Sangat penting" error={errors.singleSourceImportance} />
              </div>
              <label className="block">
                <FieldLabel>Fitur atau kemampuan apa yang menurut Anda belum tersedia dengan baik?</FieldLabel>
                <textarea value={data.missingCapability} onChange={(event) => updateString("missingCapability", event.target.value)} className={textareaClass} placeholder="Opsional" />
              </label>
              <label className="block">
                <FieldLabel>Jika Anda dapat memberikan satu saran kepada pengembang platform kampus, apa saran tersebut?</FieldLabel>
                <textarea value={data.developerAdvice} onChange={(event) => updateString("developerAdvice", event.target.value)} className={textareaClass} placeholder="Saran Anda" />
              </label>
            </div>
          ) : null}

          {step === 5 ? (
            <div className="space-y-7">
              <SingleChoice legend="Bersedia mengikuti diskusi/interview sekitar 20-30 menit?" name="interviewInterest" options={followupOptions} value={data.interviewInterest} onChange={(value) => updateString("interviewInterest", value)} />
              <SingleChoice legend="Tertarik melihat Early Access Campus Core?" name="earlyAccessInterest" options={followupOptions} value={data.earlyAccessInterest} onChange={(value) => updateString("earlyAccessInterest", value)} />
              <SingleChoice legend="Ingin menerima Campus Digital Readiness Report 2026?" name="reportInterest" options={reportOptions} value={data.reportInterest} onChange={(value) => updateString("reportInterest", value)} />

              {needsContact ? (
                <div className="rounded-2xl border border-cyan-200 bg-cyan-50/70 p-5 sm:p-6">
                  <h3 className="text-lg font-black text-slate-950">Detail kontak untuk partisipasi lanjutan</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">Isi email atau WhatsApp. Data kontak hanya digunakan sesuai pilihan partisipasi Anda.</p>
                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2"><TextField label="Nama" name="respondentName" value={data.respondentName} onChange={(value) => updateString("respondentName", value)} error={errors.respondentName} placeholder="Nama lengkap" required autoComplete="name" /></div>
                    <TextField label="Email" name="email" type="email" value={data.email} onChange={(value) => updateString("email", value)} error={errors.email || errors.contact} placeholder="nama@institusi.ac.id" autoComplete="email" />
                    <TextField label="Nomor WhatsApp" name="whatsapp" type="tel" value={data.whatsapp} onChange={(value) => updateString("whatsapp", value)} error={errors.whatsapp || (!data.email ? errors.contact : undefined)} placeholder="0813-9788-650" autoComplete="tel" />
                    <div className="sm:col-span-2">
                      <SingleChoice legend="Cara kontak yang diutamakan" name="preferredContact" options={contactPreferences} value={data.preferredContact} onChange={(value) => updateString("preferredContact", value)} error={errors.preferredContact} required />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm leading-6 text-slate-600">
                  Anda memilih tidak mengikuti partisipasi lanjutan, sehingga nama dan kontak tidak wajib diisi.
                </div>
              )}

              <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-slate-700">
                  <input type="checkbox" required checked={data.researchConsent} aria-invalid={Boolean(errors.researchConsent)} aria-describedby={errors.researchConsent ? "researchConsent-error" : undefined} onChange={(event) => { setData((current) => ({ ...current, researchConsent: event.target.checked })); setErrors((current) => ({ ...current, researchConsent: "" })); }} className="mt-1 h-4 w-4 flex-none rounded accent-cyan-600" />
                  <span>Saya memahami bahwa jawaban survei akan digunakan oleh PT DigitalTech Solusi Nusantara untuk riset kebutuhan, pengembangan produk, dan analisis Campus Digital Readiness 2026. Hasil publik akan disajikan secara agregat dan tidak menampilkan identitas pribadi tanpa persetujuan.</span>
                </label>
                <FieldError id="researchConsent-error" message={errors.researchConsent} />
                {needsContact ? (
                  <>
                    <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-slate-700">
                      <input type="checkbox" required checked={data.followupConsent} aria-invalid={Boolean(errors.followupConsent)} aria-describedby={errors.followupConsent ? "followupConsent-error" : undefined} onChange={(event) => { setData((current) => ({ ...current, followupConsent: event.target.checked })); setErrors((current) => ({ ...current, followupConsent: "" })); }} className="mt-1 h-4 w-4 flex-none rounded accent-cyan-600" />
                      <span>Saya bersedia dihubungi oleh DigitalTech terkait pilihan partisipasi yang saya pilih di atas.</span>
                    </label>
                    <FieldError id="followupConsent-error" message={errors.followupConsent} />
                  </>
                ) : null}
                <a href="/privacy" className="inline-flex text-sm font-bold text-cyan-700 underline decoration-cyan-300 underline-offset-4 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100">Baca Privacy Notice</a>
              </div>
            </div>
          ) : null}

          <div aria-live="polite" className="mt-6">
            {formMessage ? (
              <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{formMessage}</p>
            ) : null}
          </div>

          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
            {step > 1 ? (
              <button type="button" onClick={() => moveToStep(step - 1)} className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm font-bold text-slate-700 transition hover:border-cyan-300 hover:bg-cyan-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100">
                <ArrowLeft className="h-4 w-4" /> Kembali
              </button>
            ) : <span />}

            {step < steps.length ? (
              <button type="button" onClick={goNext} className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 text-sm font-bold text-white shadow-lg shadow-slate-200 transition hover:bg-cyan-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100">
                Lanjut ke langkah {step + 1} <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button type="submit" disabled={isSubmitting || !storageReady} className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-700 px-6 text-sm font-bold text-white shadow-lg shadow-cyan-200 transition hover:from-cyan-700 hover:to-blue-800 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100 disabled:cursor-not-allowed disabled:opacity-60">
                {isSubmitting ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                {isSubmitting ? "Mengirim..." : storageReady ? "Kirim Jawaban Survei" : "Penyimpanan Belum Aktif"}
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-4 text-sm leading-6 text-emerald-950">
        <ShieldCheck className="mt-0.5 h-5 w-5 flex-none text-emerald-600" />
        <p>Jawaban publik akan disajikan secara agregat. Kontak hanya digunakan bila Anda memilih partisipasi lanjutan dan memberikan persetujuan.</p>
      </div>
    </div>
  );
}
