import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaPhoneAlt, FaEnvelope, FaRegClock, FaEye, FaEyeSlash } from "react-icons/fa";
import DashboardLayout, { PageHeader } from "../../components/DashboardLayout";
import { inputClass, apiErrorText } from "../../components/FormKit";
import { fmtTime, DAYS_SHORT } from "../../utils/dashboard";
import API_URL from "../api/config";

const auth = () => ({ headers: { Authorization: localStorage.getItem("Token1") } });

const PasswordInput = ({ label, value, onChange, autoComplete }) => {
  const [show, setShow] = useState(false);
  return (
    <label className="block text-sm text-main-color">
      <span className="mb-1.5 block font-medium">{label}</span>
      <span className="relative block">
        <input
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          className={`${inputClass} pr-11`}
          required
        />
        <button
          type="button"
          aria-label={show ? "Hide password" : "Show password"}
          onClick={() => setShow((v) => !v)}
          className="absolute inset-y-0 right-3 text-main-color/50 hover:text-main-color"
        >
          {show ? <FaEyeSlash /> : <FaEye />}
        </button>
      </span>
    </label>
  );
};

function Profile() {
  const [me, setMe] = useState(null);
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);

  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState({ type: "", text: "" });

  useEffect(() => {
    (async () => {
      try {
        const meRes = await axios.get(`${API_URL}/api/register/me/`, auth());
        setMe(meRes.data);
        try {
          // Doctor accounts: load the doctor details (the public endpoint gives a full photo address).
          const mine = await axios.get(`${API_URL}/api/dashboard/doctor/`, auth());
          const full = await axios.get(`${API_URL}/api/doctors/${mine.data.doctor.id}/`);
          setDoctor(full.data);
        } catch (e) {
          /* not a doctor: only account details */
        }
      } catch (e) {
        console.error("Error loading profile:", e.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const changePassword = async (e) => {
    e.preventDefault();
    setNotice({ type: "", text: "" });
    if (next !== confirm) {
      setNotice({ type: "error", text: "The new passwords don't match." });
      return;
    }
    setSaving(true);
    try {
      await axios.post(
        `${API_URL}/api/register/change-password/`,
        { current_password: current, new_password: next },
        auth()
      );
      setCurrent("");
      setNext("");
      setConfirm("");
      setNotice({ type: "ok", text: "Your password was changed." });
    } catch (err) {
      setNotice({ type: "error", text: apiErrorText(err) });
    } finally {
      setSaving(false);
    }
  };

  const days = doctor?.available_days || [];
  const roleLabel = me?.is_staff ? (doctor ? "Clinic staff · Doctor" : "Clinic staff") : doctor ? "Doctor" : "";

  return (
    <DashboardLayout>
      <PageHeader eyebrow="Account" title="My Profile" subtitle="Your details and sign-in password" />

      {loading ? (
        <p className="py-12 text-center text-main-color/60">Loading profile…</p>
      ) : !me ? (
        <p className="rounded-2xl bg-white py-12 text-center text-main-color/60 shadow-sm">
          We couldn't load your profile. Please refresh the page.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <section className="rounded-3xl bg-cream p-5 shadow-sm sm:p-6 xl:col-span-2">
            <div className="flex flex-col gap-6 sm:flex-row">
              {doctor?.profile_image ? (
                <img
                  src={doctor.profile_image}
                  alt={doctor.full_name}
                  className="h-72 w-full shrink-0 rounded-2xl bg-white object-cover object-top sm:w-56"
                />
              ) : (
                <div className="flex h-72 w-full shrink-0 items-center justify-center rounded-2xl bg-white font-display text-7xl text-primary-color sm:w-56">
                  {(doctor?.full_name || me.username).charAt(0).toUpperCase()}
                </div>
              )}
              <div className="min-w-0 flex-1">
                {doctor?.specialization && <p className="eyebrow mb-1">{doctor.specialization}</p>}
                <h2 className="mb-1 truncate font-display text-3xl text-main-color">
                  {doctor ? `Dr. ${doctor.full_name.replace(/^dr\.?\s+/i, "")}` : me.username}
                </h2>
                {roleLabel && (
                  <span className="mb-3 inline-block rounded-full bg-primary-color/15 px-3 py-0.5 text-xs font-medium text-dark-primary-color">
                    {roleLabel}
                  </span>
                )}
                {doctor?.bio && <p className="mb-4 text-sm italic leading-relaxed text-main-color/70">{doctor.bio}</p>}

                <ul className="m-0 grid list-none grid-cols-1 gap-x-6 gap-y-2 p-0 text-sm text-main-color/80 sm:grid-cols-2">
                  <li className="sm:col-span-2">
                    <span className="text-main-color/50">Username: </span>
                    <strong>{me.username}</strong>
                  </li>
                  {(doctor?.email || me.email) && (
                    <li className="flex items-center gap-2 sm:col-span-2">
                      <FaEnvelope className="shrink-0 text-primary-color" size={12} />
                      <span className="truncate">{doctor?.email || me.email}</span>
                    </li>
                  )}
                  {doctor?.phone && (
                    <li className="flex items-center gap-2">
                      <FaPhoneAlt className="shrink-0 text-primary-color" size={11} />
                      {doctor.phone}
                    </li>
                  )}
                  {doctor?.start_time && doctor?.end_time && (
                    <li className="flex items-center gap-2">
                      <FaRegClock className="shrink-0 text-primary-color" size={12} />
                      {`${fmtTime(doctor.start_time)} – ${fmtTime(doctor.end_time)}`}
                    </li>
                  )}
                  {doctor && (
                    <li className="text-main-color/60 sm:col-span-2">
                      {doctor.gender}
                      {doctor.experience_years ? ` · ${doctor.experience_years} years of experience` : ""}
                    </li>
                  )}
                </ul>

                {doctor && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {DAYS_SHORT.map(({ key, label }) => (
                      <span
                        key={key}
                        className={`rounded-full px-3 py-1 text-xs ${
                          days.includes(key) ? "bg-main-color text-white" : "bg-white text-main-color/35"
                        }`}
                      >
                        {label}
                      </span>
                    ))}
                  </div>
                )}
                {doctor && (
                  <p className="mb-0 mt-4 text-xs text-main-color/50">
                    To change these details, ask clinic staff to edit them on the Doctors page.
                  </p>
                )}
              </div>
            </div>
          </section>

          <section className="rounded-3xl bg-white p-5 shadow-sm sm:p-6">
            <h3 className="mb-1 font-display text-2xl text-main-color">Change password</h3>
            <p className="mb-5 text-sm text-main-color/60">Use at least 8 characters that aren't easy to guess.</p>
            <form onSubmit={changePassword} className="flex flex-col gap-4">
              <PasswordInput label="Current password" value={current} onChange={setCurrent} autoComplete="current-password" />
              <PasswordInput label="New password" value={next} onChange={setNext} autoComplete="new-password" />
              <PasswordInput label="Repeat new password" value={confirm} onChange={setConfirm} autoComplete="new-password" />
              {notice.text && (
                <p
                  className={`mb-0 rounded-xl border px-4 py-3 text-sm ${
                    notice.type === "ok"
                      ? "border-green-200 bg-green-50 text-green-700"
                      : "border-red-200 bg-red-50 text-red-700"
                  }`}
                >
                  {notice.text}
                </p>
              )}
              <button
                type="submit"
                disabled={saving}
                className="rounded-full bg-primary-color px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-dark-primary-color disabled:opacity-60"
              >
                {saving ? "Saving…" : "Change password"}
              </button>
            </form>
          </section>
        </div>
      )}
    </DashboardLayout>
  );
}

export default Profile;
