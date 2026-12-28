// The Settings page (clinic details, booking rules, alerts).
// It shows the saved values; the "Edit" button opens a pop-up, like the other dashboard pages.
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Dialog } from "@headlessui/react";
import { FaPen } from "react-icons/fa";
import DashboardLayout, { PageHeader } from "./DashboardLayout";
import { inputClass, apiErrorText, FormModal } from "./FormKit";
import API_URL from "../pages/api/config";

const settingsUrl = `${API_URL}/api/reservation/settings/manage/`;
const auth = () => ({ headers: { Authorization: localStorage.getItem("Token1") } });

// ---------- read-only view ----------
const Card = ({ title, text, children }) => (
  <section className="rounded-2xl border border-main-color/10 bg-white p-5 shadow-sm sm:p-6">
    <h2 className="mb-1 font-display text-2xl text-main-color">{title}</h2>
    {text && <p className="mb-5 text-sm text-main-color/75">{text}</p>}
    <dl className="mb-0 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">{children}</dl>
  </section>
);

const Item = ({ label, value, full }) => (
  <div className={full ? "sm:col-span-2" : ""}>
    <dt className="mb-0.5 text-xs font-medium uppercase tracking-wide text-primary-color">{label}</dt>
    <dd className="mb-0 whitespace-pre-line text-main-color">
      {value ? value : <span className="text-main-color/50">Not set</span>}
    </dd>
  </div>
);

const Status = ({ on }) => (
  <span
    className={`inline-block rounded-full px-3 py-0.5 text-xs font-medium ${
      on ? "bg-green-50 text-green-700" : "bg-main-color/10 text-main-color/75"
    }`}
  >
    {on ? "On" : "Off"}
  </span>
);

const StatusItem = ({ label, on, full }) => (
  <div className={full ? "sm:col-span-2" : ""}>
    <dt className="mb-0.5 text-xs font-medium uppercase tracking-wide text-primary-color">{label}</dt>
    <dd className="mb-0">
      <Status on={on} />
    </dd>
  </div>
);

// ---------- edit form (inside the pop-up) ----------
const Field = ({ label, hint, full, children }) => (
  <label className={`block text-sm text-main-color ${full ? "sm:col-span-2" : ""}`}>
    <span className="mb-1.5 block font-medium">{label}</span>
    {children}
    {hint && <span className="mt-1 block text-xs text-main-color/75">{hint}</span>}
  </label>
);

const Toggle = ({ label, hint, checked, onChange }) => (
  <label className="flex cursor-pointer items-start gap-3 text-sm text-main-color sm:col-span-2">
    <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-1 h-4 w-4" />
    <span>
      <span className="block font-medium">{label}</span>
      {hint && <span className="block text-xs text-main-color/75">{hint}</span>}
    </span>
  </label>
);

const Group = ({ title, children }) => (
  <div>
    <h3 className="mb-3 font-display text-xl text-main-color">{title}</h3>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">{children}</div>
  </div>
);

function EditSettings({ settings, onClose, onSaved }) {
  const [form, setForm] = useState(settings);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));
  const text = (key) => ({
    className: inputClass,
    value: form?.[key] ?? "",
    onChange: (e) => set(key)(e.target.value),
  });

  const save = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const res = await axios.patch(
        settingsUrl,
        { ...form, slot_minutes: Number(form.slot_minutes), max_days_ahead: Number(form.max_days_ahead) },
        auth()
      );
      onSaved(res.data);
    } catch (err) {
      setError(apiErrorText(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <FormModal eyebrow="Clinic" title="Edit settings" onClose={onClose}>
      <form onSubmit={save} className="flex min-h-0 flex-1 flex-col">
        <div className="min-h-0 flex-1 space-y-8 overflow-y-auto px-6 py-6 sm:px-8">
          <Group title="Clinic details">
            <Field label="Clinic name" hint="Leave empty to use the website's built-in name.">
              <input {...text("clinic_name")} />
            </Field>
            <Field label="Phone" hint="With the country code, for example +20 100 000 0000.">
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
          </Group>

          <Group title="Booking rules">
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
          </Group>

          <Group title="Alerts">
            <Toggle
              label="Send alerts for new bookings"
              hint="Switches all booking alerts on or off."
              checked={Boolean(form.whatsapp_alerts_enabled)}
              onChange={set("whatsapp_alerts_enabled")}
            />
            <Toggle
              label="Send the morning schedule"
              hint="Each doctor gets their day, and reception gets the full list."
              checked={Boolean(form.daily_digest_enabled)}
              onChange={set("daily_digest_enabled")}
            />
            <Field label="Reception WhatsApp numbers" hint="One per line or separated by commas, with the country code, for example +201001234567. They get every booking." full>
              <textarea rows={3} {...text("reception_whatsapp_numbers")} />
            </Field>
          </Group>
        </div>

        <div className="border-t border-main-color/10 px-6 py-4 sm:px-8">
          {error && (
            <p className="mb-3 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700">{error}</p>
          )}
          <div className="flex justify-end gap-3">
            <button type="button" onClick={onClose} className="rounded-full border border-main-color/20 px-6 py-2.5 text-sm text-main-color hover:bg-cream">
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-primary-color px-8 py-2.5 text-sm font-medium text-white hover:bg-dark-primary-color disabled:opacity-60"
            >
              {saving ? "Saving…" : "Save"}
            </button>
          </div>
        </div>
      </form>
    </FormModal>
  );
}

// ---------- the page ----------
function SettingsPanel() {
  const [settings, setSettings] = useState(null);
  const [state, setState] = useState("loading"); // loading | ready | denied | failed
  const [editOpen, setEditOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    axios
      .get(settingsUrl, auth())
      .then((res) => {
        setSettings(res.data);
        setState("ready");
      })
      .catch((err) => setState(err.response?.status === 403 ? "denied" : "failed"));
  }, []);

  const s = settings || {};

  return (
    <DashboardLayout>
      <PageHeader eyebrow="Clinic" title="Settings" subtitle="Clinic details, booking rules and alerts">
        {state === "ready" && (
          <button
            type="button"
            onClick={() => {
              setSaved(false);
              setEditOpen(true);
            }}
            className="inline-flex items-center gap-2 rounded-full bg-primary-color px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-dark-primary-color"
          >
            <FaPen size={11} /> Edit
          </button>
        )}
      </PageHeader>

      {state === "loading" && <p className="py-12 text-center text-main-color/75">Loading settings…</p>}
      {state === "denied" && (
        <p className="rounded-2xl bg-white py-12 text-center text-main-color/75 shadow-sm">
          Only clinic staff can change the settings.
        </p>
      )}
      {state === "failed" && (
        <p className="rounded-2xl bg-white py-12 text-center text-main-color/75 shadow-sm">
          We couldn't load the settings. Please refresh the page.
        </p>
      )}

      {state === "ready" && settings && (
        <div className="mx-auto flex max-w-4xl flex-col gap-6">
          {saved && (
            <p className="mb-0 rounded-xl border border-green-200 bg-green-50 px-4 py-2.5 text-sm text-green-700">
              Settings saved.
            </p>
          )}

          <Card title="Clinic details" text="Shown on the website (footer, contact page), in messages and in the emails patients receive.">
            <Item label="Clinic name" value={s.clinic_name} />
            <Item label="Phone" value={s.clinic_phone} />
            <Item label="Email" value={s.clinic_email} />
            <Item label="Address" value={s.clinic_address} />
            <Item label="Opening hours" value={s.opening_hours} full />
          </Card>

          <Card title="Booking rules" text="How patients can book online.">
            <StatusItem label="Accept online bookings" on={Boolean(s.booking_enabled)} full />
            <Item label="Appointment length" value={Number(s.slot_minutes) === 30 ? "30 minutes" : "1 hour"} />
            <Item label="Book up to" value={s.max_days_ahead ? `${s.max_days_ahead} days ahead` : ""} />
          </Card>

          <Card title="Alerts" text="Messages sent to the doctor and reception when someone books.">
            <StatusItem label="Alerts for new bookings" on={Boolean(s.whatsapp_alerts_enabled)} />
            <StatusItem label="Morning schedule" on={Boolean(s.daily_digest_enabled)} />
            <Item label="Reception WhatsApp numbers" value={s.reception_whatsapp_numbers} full />
          </Card>
        </div>
      )}

      <Dialog open={editOpen} onClose={() => setEditOpen(false)} className="relative z-50">
        {settings && (
          <EditSettings
            settings={settings}
            onClose={() => setEditOpen(false)}
            onSaved={(updated) => {
              setSettings(updated);
              setSaved(true);
              setEditOpen(false);
            }}
          />
        )}
      </Dialog>
    </DashboardLayout>
  );
}

export default SettingsPanel;
