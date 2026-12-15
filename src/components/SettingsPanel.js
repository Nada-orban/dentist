// The full Settings page (clinic details, booking rules, WhatsApp alerts). Not shown yet:
// to turn it on, make pages/dashboard/settings.js render <SettingsPanel /> again.
import React, { useEffect, useState } from "react";
import axios from "axios";
import DashboardLayout, { PageHeader } from "./DashboardLayout";
import { inputClass, apiErrorText } from "./FormKit";
import API_URL from "../pages/api/config";

const settingsUrl = `${API_URL}/api/reservation/settings/manage/`;
const auth = () => ({ headers: { Authorization: localStorage.getItem("Token1") } });

const Card = ({ title, text, children }) => (
  <section className="rounded-2xl border border-main-color/10 bg-white p-5 shadow-sm sm:p-6">
    <h2 className="mb-1 font-display text-2xl text-main-color">{title}</h2>
    {text && <p className="mb-5 text-sm text-main-color/60">{text}</p>}
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">{children}</div>
  </section>
);

const Field = ({ label, hint, full, children }) => (
  <label className={`block text-sm text-main-color ${full ? "sm:col-span-2" : ""}`}>
    <span className="mb-1.5 block font-medium">{label}</span>
    {children}
    {hint && <span className="mt-1 block text-xs text-main-color/50">{hint}</span>}
  </label>
);

const Toggle = ({ label, hint, checked, onChange }) => (
  <label className="flex cursor-pointer items-start gap-3 text-sm text-main-color sm:col-span-2">
    <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-1 h-4 w-4" />
    <span>
      <span className="block font-medium">{label}</span>
      {hint && <span className="block text-xs text-main-color/50">{hint}</span>}
    </span>
  </label>
);

function SettingsPanel() {
  const [form, setForm] = useState(null);
  const [state, setState] = useState("loading"); // loading | ready | denied | failed
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState({ type: "", text: "" });

  useEffect(() => {
    axios
      .get(settingsUrl, auth())
      .then((res) => {
        setForm(res.data);
        setState("ready");
      })
      .catch((err) => setState(err.response?.status === 403 ? "denied" : "failed"));
  }, []);

  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));
  const text = (key) => ({
    className: inputClass,
    value: form?.[key] ?? "",
    onChange: (e) => set(key)(e.target.value),
  });

  const save = async (e) => {
    e.preventDefault();
    setNotice({ type: "", text: "" });
    setSaving(true);
    try {
      const res = await axios.patch(
        settingsUrl,
        { ...form, slot_minutes: Number(form.slot_minutes), max_days_ahead: Number(form.max_days_ahead) },
        auth()
      );
      setForm(res.data);
      setNotice({ type: "ok", text: "Settings saved." });
    } catch (err) {
      setNotice({ type: "error", text: apiErrorText(err) });
    } finally {
      setSaving(false);
    }
  };

  return (
    <DashboardLayout>
      <PageHeader eyebrow="Clinic" title="Settings" subtitle="Clinic details, booking rules and WhatsApp alerts" />

      {state === "loading" && <p className="py-12 text-center text-main-color/60">Loading settings…</p>}
      {state === "denied" && (
        <p className="rounded-2xl bg-white py-12 text-center text-main-color/60 shadow-sm">
          Only clinic staff can change the settings.
        </p>
      )}
      {state === "failed" && (
        <p className="rounded-2xl bg-white py-12 text-center text-main-color/60 shadow-sm">
          We couldn't load the settings. Please refresh the page.
        </p>
      )}

      {state === "ready" && form && (
        <form onSubmit={save} className="mx-auto flex max-w-4xl flex-col gap-6">
          <Card title="Clinic details" text="Shown on the website (footer, contact page) and in WhatsApp messages. Leave a box empty to keep the website's built-in value.">
            <Field label="Clinic name">
              <input {...text("clinic_name")} />
            </Field>
            <Field label="Phone">
              <input type="tel" {...text("clinic_phone")} />
            </Field>
            <Field label="Email">
              <input type="email" {...text("clinic_email")} />
            </Field>
            <Field label="Address" hint="Replaces the address on both the English and the Arabic site.">
              <input {...text("clinic_address")} />
            </Field>
            <Field label="Opening hours" hint="For example: Sat–Thu 9:00 AM – 6:00 PM. Shown on the contact page." full>
              <textarea rows={3} {...text("opening_hours")} />
            </Field>
          </Card>

          <Card title="Booking rules" text="How patients can book online.">
            <Toggle
              label="Accept online bookings"
              hint="Turn this off to close the booking form. Patients will see a message to call the clinic."
              checked={Boolean(form.booking_enabled)}
              onChange={set("booking_enabled")}
            />
            <Field label="Appointment length" hint="Time slots are this long, starting on the hour (or half hour).">
              <select className={inputClass} value={form.slot_minutes} onChange={(e) => set("slot_minutes")(Number(e.target.value))}>
                <option value={60}>1 hour</option>
                <option value={30}>30 minutes</option>
              </select>
            </Field>
            <Field label="Book up to how many days ahead?" hint="Between 1 and 365 days.">
              <input type="number" min="1" max="365" {...text("max_days_ahead")} />
            </Field>
          </Card>

          <Card title="WhatsApp alerts" text="Messages sent to the doctor and reception when someone books.">
            <Toggle
              label="Send WhatsApp alerts for new bookings"
              checked={Boolean(form.whatsapp_alerts_enabled)}
              onChange={set("whatsapp_alerts_enabled")}
            />
            <Toggle
              label="Send the morning schedule"
              hint="Each doctor gets their day, and reception gets the full list."
              checked={Boolean(form.daily_digest_enabled)}
              onChange={set("daily_digest_enabled")}
            />
            <Field label="Reception numbers" hint="One per line or separated by commas, with the country code, for example +201001234567. They get every booking." full>
              <textarea rows={3} {...text("reception_whatsapp_numbers")} />
            </Field>
          </Card>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-primary-color px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-dark-primary-color disabled:opacity-60"
            >
              {saving ? "Saving…" : "Save settings"}
            </button>
            {notice.text && (
              <p className={`mb-0 rounded-xl border px-4 py-2.5 text-sm ${notice.type === "ok" ? "border-green-200 bg-green-50 text-green-700" : "border-red-200 bg-red-50 text-red-700"}`}>
                {notice.text}
              </p>
            )}
          </div>
        </form>
      )}
    </DashboardLayout>
  );
}

export default SettingsPanel;
