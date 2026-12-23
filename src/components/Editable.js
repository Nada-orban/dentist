// Staff can edit the website text from the website itself.
//   <E k="hero.titleA" />        a line of text; staff in edit mode get a small pencil beside it
//   <EditToggle />               the floating "Edit site" switch (staff only)
//   <ServiceEditor ... />        edit one service page
//   <ClinicInfoEditor ... />     phone, e-mail, address and opening hours
import React, { useState } from "react";
import { Dialog } from "@headlessui/react";
import axios from "axios";
import { FaPen } from "react-icons/fa";
import API_URL from "../pages/api/config";
import { useT, translate } from "../i18n";
import { useSiteContent, serviceKey, textKey } from "../utils/siteContent";
import { FormModal, FormBody, FormFooter, inputClass } from "./FormKit";

const labelClass = "mb-1.5 block text-sm font-medium text-main-color";
const smallBtn =
  "rounded-full border border-main-color/20 px-3 py-1 text-xs text-main-color transition-colors hover:bg-cream";

const errorText = (err) =>
  err?.response?.status === 403 || err?.response?.status === 401
    ? "Only clinic staff can edit the website. Please log in again."
    : "We couldn't save. Please try again.";

// The little round pencil.
export const PencilButton = ({ onClick, label = "Edit", className = "" }) => (
  <button
    type="button"
    aria-label={label}
    title={label}
    onClick={(e) => {
      e.preventDefault();
      e.stopPropagation();
      onClick();
    }}
    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold-light align-middle text-main-color shadow-sm transition-transform hover:scale-110 ${className}`}
  >
    <FaPen size={11} />
  </button>
);

// ------------------------------------------------------------------ a line of text
function TextEditor({ k, onClose }) {
  const { t, locale } = useT();
  const { content, saveKey, resetKey } = useSiteContent();
  const key = textKey(locale, k);
  const original = translate(locale, k);
  const [value, setValue] = useState(t(k));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const edited = typeof content[key] === "string";
  const dir = locale === "ar" ? "rtl" : "ltr";

  const run = async (fn) => {
    setBusy(true);
    setError("");
    try {
      await fn();
      onClose();
    } catch (err) {
      setError(errorText(err));
      setBusy(false);
    }
  };

  return (
    <FormModal
      eyebrow={locale === "ar" ? "Editing the Arabic text" : "Editing the English text"}
      title="Edit text"
      subtitle="Changes show on the website straight away."
      onClose={onClose}
    >
      <form
        className="flex min-h-0 flex-1 flex-col"
        onSubmit={(e) => {
          e.preventDefault();
          if (!value.trim()) return setError("The text can't be empty.");
          // Keep the original's outer spaces: headings are two texts side by side ("for a " + "Healthier You").
          const [, before, after] = original.match(/^(\s*)[\s\S]*?(\s*)$/);
          run(() => saveKey(key, before + value.trim() + after));
        }}
      >
        <FormBody>
          <div className="sm:col-span-2">
            <label htmlFor="edit-text" className={labelClass}>Text</label>
            <textarea
              id="edit-text"
              dir={dir}
              rows={value.length > 90 ? 5 : 2}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className={inputClass}
              autoFocus
            />
            {edited && (
              <button type="button" disabled={busy} onClick={() => run(() => resetKey(key))} className={`${smallBtn} mt-3`}>
                Go back to the original text
              </button>
            )}
            {edited && <p className="mb-0 mt-2 text-xs text-main-color/70">Original: {original}</p>}
          </div>
        </FormBody>
        <FormFooter onCancel={onClose} submitting={busy} submitLabel="Save" error={error} />
      </form>
    </FormModal>
  );
}

// A line of text. Visitors just see the text; staff in edit mode also get the pencil.
export function E({ k, vars = null }) {
  const { t } = useT();
  const { editMode } = useSiteContent();
  const [open, setOpen] = useState(false);
  return (
    <>
      {t(k, vars)}
      {editMode && (
        <>
          {" "}
          <PencilButton onClick={() => setOpen(true)} label="Edit this text" />
          <Dialog open={open} onClose={() => setOpen(false)} className="relative z-[60]">
            {open && <TextEditor k={k} onClose={() => setOpen(false)} />}
          </Dialog>
        </>
      )}
    </>
  );
}

// ------------------------------------------------------------------ the floating switch
export function EditToggle() {
  const { isStaff, editMode, setEditMode } = useSiteContent();
  if (!isStaff) return null;
  return (
    <button
      type="button"
      aria-pressed={editMode}
      onClick={() => setEditMode(!editMode)}
      aria-label={editMode ? "Editing is on. Click to turn off" : "Edit site"}
      className={`fixed bottom-4 end-4 z-40 inline-flex h-9 items-center gap-2 rounded-full py-0 pe-3.5 ps-1.5 text-xs font-semibold shadow-md ring-1 backdrop-blur transition-colors ${
        editMode
          ? "bg-main-color text-white ring-gold-light/60 hover:bg-main-color/90"
          : "bg-white/90 text-main-color ring-main-color/15 hover:bg-white hover:ring-primary-color/50"
      }`}
    >
      <span
        className={`flex h-6 w-6 items-center justify-center rounded-full ${
          editMode ? "bg-gold-light text-main-color" : "bg-primary-color text-white"
        }`}
        aria-hidden="true"
      >
        <FaPen size={10} />
      </span>
      {editMode ? "Editing" : "Edit"}
    </button>
  );
}

// ------------------------------------------------------------------ a service page
const lines = (arr) => (arr || []).join("\n");
const toLines = (text) => text.split("\n").map((l) => l.trim()).filter(Boolean);

export function ServiceEditor({ service, onClose, images }) {
  const { locale } = useT();
  const { content, saveKey, resetKey } = useSiteContent();
  const key = serviceKey(service.slug, locale);
  const edited = Boolean(content[key]);
  const dir = locale === "ar" ? "rtl" : "ltr";
  const [f, setF] = useState({
    title: service.title || "",
    summary: service.summary || "",
    overview: service.overview || "",
    goodFor: lines(service.goodFor),
    benefits: lines(service.benefits),
    image: service.image || "",
    steps: (service.steps || []).map((s) => ({ ...s })),
    faqs: (service.faqs || []).map((q) => ({ ...q })),
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const set = (name) => (e) => setF((s) => ({ ...s, [name]: e.target.value }));
  const setItem = (name, i, field) => (e) =>
    setF((s) => ({ ...s, [name]: s[name].map((it, j) => (j === i ? { ...it, [field]: e.target.value } : it)) }));
  const addItem = (name, blank) => setF((s) => ({ ...s, [name]: [...s[name], blank] }));
  const removeItem = (name, i) => setF((s) => ({ ...s, [name]: s[name].filter((_, j) => j !== i) }));

  const submit = async (e) => {
    e.preventDefault();
    if (!f.title.trim()) return setError("The service needs a title.");
    setBusy(true);
    setError("");
    try {
      await saveKey(key, {
        title: f.title.trim(),
        summary: f.summary.trim(),
        overview: f.overview.trim(),
        goodFor: toLines(f.goodFor),
        benefits: toLines(f.benefits),
        image: f.image.trim() || service.image,
        steps: f.steps.filter((s) => s.title.trim() || s.text.trim()),
        faqs: f.faqs.filter((q) => q.q.trim() || q.a.trim()),
      });
      onClose();
    } catch (err) {
      setError(errorText(err));
      setBusy(false);
    }
  };

  const reset = async () => {
    setBusy(true);
    try {
      await resetKey(key);
      onClose();
    } catch (err) {
      setError(errorText(err));
      setBusy(false);
    }
  };

  const field = (id, label, node) => (
    <div className="sm:col-span-2">
      <label htmlFor={id} className={labelClass}>{label}</label>
      {node}
    </div>
  );

  return (
    <FormModal
      eyebrow={locale === "ar" ? "Editing the Arabic page" : "Editing the English page"}
      title="Edit service"
      subtitle="Switch the site language to edit the other language."
      onClose={onClose}
    >
      <form className="flex min-h-0 flex-1 flex-col" onSubmit={submit}>
        <FormBody>
          {field("sv-title", "Title", <input id="sv-title" dir={dir} className={inputClass} value={f.title} onChange={set("title")} />)}
          {field("sv-summary", "Short summary", <textarea id="sv-summary" dir={dir} rows={2} className={inputClass} value={f.summary} onChange={set("summary")} />)}
          {field("sv-overview", "What is it? (overview)", <textarea id="sv-overview" dir={dir} rows={5} className={inputClass} value={f.overview} onChange={set("overview")} />)}
          {field("sv-good", "Who is it for? (one per line)", <textarea id="sv-good" dir={dir} rows={4} className={inputClass} value={f.goodFor} onChange={set("goodFor")} />)}
          {field("sv-ben", "Benefits (one per line)", <textarea id="sv-ben" dir={dir} rows={5} className={inputClass} value={f.benefits} onChange={set("benefits")} />)}

          <div className="sm:col-span-2">
            <p className={labelClass}>What to expect (steps)</p>
            <div className="space-y-3">
              {f.steps.map((s, i) => (
                <div key={i} className="rounded-xl border border-main-color/10 p-3">
                  <input aria-label={`Step ${i + 1} title`} dir={dir} className={`${inputClass} mb-2`} placeholder={`Step ${i + 1} title`} value={s.title} onChange={setItem("steps", i, "title")} />
                  <textarea aria-label={`Step ${i + 1} text`} dir={dir} rows={2} className={inputClass} placeholder="What happens" value={s.text} onChange={setItem("steps", i, "text")} />
                  <button type="button" onClick={() => removeItem("steps", i)} className={`${smallBtn} mt-2`}>Remove step</button>
                </div>
              ))}
            </div>
            <button type="button" onClick={() => addItem("steps", { title: "", text: "" })} className={`${smallBtn} mt-3`}>+ Add step</button>
          </div>

          <div className="sm:col-span-2">
            <p className={labelClass}>Common questions</p>
            <div className="space-y-3">
              {f.faqs.map((q, i) => (
                <div key={i} className="rounded-xl border border-main-color/10 p-3">
                  <input aria-label={`Question ${i + 1}`} dir={dir} className={`${inputClass} mb-2`} placeholder="Question" value={q.q} onChange={setItem("faqs", i, "q")} />
                  <textarea aria-label={`Answer ${i + 1}`} dir={dir} rows={3} className={inputClass} placeholder="Answer" value={q.a} onChange={setItem("faqs", i, "a")} />
                  <button type="button" onClick={() => removeItem("faqs", i)} className={`${smallBtn} mt-2`}>Remove question</button>
                </div>
              ))}
            </div>
            <button type="button" onClick={() => addItem("faqs", { q: "", a: "" })} className={`${smallBtn} mt-3`}>+ Add question</button>
          </div>

          {field(
            "sv-img",
            "Picture",
            <>
              <select id="sv-img" className={inputClass} value={images.includes(f.image) ? f.image : ""} onChange={(e) => e.target.value && setF((s) => ({ ...s, image: e.target.value }))}>
                <option value="">Other (type the address below)</option>
                {images.map((src) => (
                  <option key={src} value={src}>{decodeURI(src.split("/").pop())}</option>
                ))}
              </select>
              <input aria-label="Picture address" dir="ltr" className={`${inputClass} mt-2`} value={f.image} onChange={set("image")} />
              <img src={encodeURI(f.image)} alt="" className="mt-3 h-28 w-48 rounded-xl object-cover" />
            </>
          )}

          {edited && (
            <div className="sm:col-span-2">
              <button type="button" disabled={busy} onClick={reset} className={smallBtn}>
                Go back to the original page text
              </button>
            </div>
          )}
        </FormBody>
        <FormFooter onCancel={onClose} submitting={busy} submitLabel="Save service" error={error} />
      </form>
    </FormModal>
  );
}

// Pencil + editor in one piece: <EditService service={...} images={[...]} />
export function EditService({ service, images, className = "" }) {
  const { editMode } = useSiteContent();
  const [open, setOpen] = useState(false);
  if (!editMode) return null;
  return (
    <>
      <PencilButton onClick={() => setOpen(true)} label={`Edit ${service.title}`} className={className} />
      <Dialog open={open} onClose={() => setOpen(false)} className="relative z-[60]">
        {open && <ServiceEditor service={service} images={images} onClose={() => setOpen(false)} />}
      </Dialog>
    </>
  );
}

// ------------------------------------------------------------------ clinic details
const settingsUrl = `${API_URL}/api/reservation/settings/manage/`;

export function ClinicInfoEditor({ settings, onClose }) {
  const [f, setF] = useState({
    clinic_phone: settings.clinic_phone || "",
    clinic_email: settings.clinic_email || "",
    clinic_address: settings.clinic_address || "",
    opening_hours: settings.opening_hours || "",
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const set = (name) => (e) => setF((s) => ({ ...s, [name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await axios.patch(settingsUrl, f, { headers: { Authorization: localStorage.getItem("Token1") || "" } });
      window.dispatchEvent(new Event("clinic-settings-changed"));
      onClose();
    } catch (err) {
      const data = err.response?.data;
      setError(
        err.response?.status === 400 && data
          ? Object.values(data).flat().join(" ")
          : errorText(err)
      );
      setBusy(false);
    }
  };

  return (
    <FormModal eyebrow="Footer and contact page" title="Edit clinic details" onClose={onClose}>
      <form className="flex min-h-0 flex-1 flex-col" onSubmit={submit}>
        <FormBody>
          <div>
            <label htmlFor="ci-phone" className={labelClass}>Phone</label>
            <input id="ci-phone" dir="ltr" className={inputClass} value={f.clinic_phone} onChange={set("clinic_phone")} />
          </div>
          <div>
            <label htmlFor="ci-mail" className={labelClass}>Email</label>
            <input id="ci-mail" dir="ltr" type="email" className={inputClass} value={f.clinic_email} onChange={set("clinic_email")} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="ci-addr" className={labelClass}>Address</label>
            <input id="ci-addr" className={inputClass} value={f.clinic_address} onChange={set("clinic_address")} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="ci-hours" className={labelClass}>Opening hours</label>
            <textarea id="ci-hours" rows={3} className={inputClass} value={f.opening_hours} onChange={set("opening_hours")} />
            <p className="mb-0 mt-1 text-xs text-main-color/70">For example: Sat–Thu 10am–8pm. The same text shows in English and Arabic.</p>
          </div>
        </FormBody>
        <FormFooter onCancel={onClose} submitting={busy} submitLabel="Save" error={error} />
      </form>
    </FormModal>
  );
}

export function EditClinicInfo({ settings, className = "" }) {
  const { editMode } = useSiteContent();
  const [open, setOpen] = useState(false);
  if (!editMode) return null;
  return (
    <>
      <PencilButton onClick={() => setOpen(true)} label="Edit clinic details" className={className} />
      <Dialog open={open} onClose={() => setOpen(false)} className="relative z-[60]">
        {open && <ClinicInfoEditor settings={settings} onClose={() => setOpen(false)} />}
      </Dialog>
    </>
  );
}
