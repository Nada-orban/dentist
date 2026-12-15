import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/router";
import axios from "axios";
import { Dialog } from "@headlessui/react";
import {
  FaArrowLeft,
  FaPen,
  FaPhoneAlt,
  FaCommentDots,
  FaEnvelope,
  FaRegClock,
  FaCheck,
  FaStar,
  FaMapMarkerAlt,
  FaUserShield,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import DashboardLayout from "../../components/DashboardLayout";
import { FormModal, ChipGroup, inputClass, apiErrorText } from "../../components/FormKit";
import { fmtTime, DAYS_SHORT, byDateTime, visitLabel } from "../../utils/dashboard";
import API_URL from "../api/config";

const auth = () => ({ headers: { Authorization: localStorage.getItem("Token1") } });

// ---- calendar helpers (weeks start on Monday) ----
const iso = (d) => d.toLocaleDateString("en-CA");
const addDays = (d, n) => {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
};
const mondayOf = (d) => addDays(d, -((d.getDay() + 6) % 7));
const WEEKDAY_NAMES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const hourLabel = (h) => `${String(h % 12 || 12).padStart(2, "0")}:00 ${h >= 12 ? "PM" : "AM"}`;

const Field = ({ label, children }) => (
  <label className="block text-sm text-main-color">
    <span className="mb-1.5 block font-medium">{label}</span>
    {children}
  </label>
);

// The small edit pop-up: contact details, bio, photo, and (tucked away) the password.
function EditProfile({ me, doctor, onClose, onSaved }) {
  const [phone, setPhone] = useState(doctor?.phone || "");
  const [email, setEmail] = useState(doctor?.email || me.email || "");
  const [bio, setBio] = useState(doctor?.bio || "");
  const [editDays, setEditDays] = useState(doctor?.available_days || []);
  const [startTime, setStartTime] = useState((doctor?.start_time || "").slice(0, 5));
  const [endTime, setEndTime] = useState((doctor?.end_time || "").slice(0, 5));
  const [active, setActive] = useState(doctor ? doctor.is_active !== false : true);
  const [photo, setPhoto] = useState(null);
  const [showPw, setShowPw] = useState(false);
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const fileRef = useRef(null);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (showPw && (current || next || confirm) && next !== confirm) {
      setError("The new passwords don't match.");
      return;
    }
    if (doctor && startTime && endTime && startTime >= endTime) {
      setError("The end time must be after the start time.");
      return;
    }
    if (doctor && editDays.length === 0) {
      setError("Choose at least one working day.");
      return;
    }
    setSaving(true);
    try {
      let updated = null;
      if (doctor) {
        const form = new FormData();
        form.append("phone", phone);
        form.append("email", email);
        form.append("bio", bio);
        editDays.forEach((day) => form.append("available_days", day));
        if (startTime) form.append("start_time", startTime);
        if (endTime) form.append("end_time", endTime);
        form.append("is_active", active ? "true" : "false");
        if (photo) form.append("profile_image", photo);
        const res = await axios.patch(`${API_URL}/api/doctors/me/`, form, auth());
        updated = res.data;
      }
      if (showPw && (current || next)) {
        await axios.post(
          `${API_URL}/api/register/change-password/`,
          { current_password: current, new_password: next },
          auth()
        );
      }
      onSaved(updated);
    } catch (err) {
      setError(apiErrorText(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <FormModal eyebrow="My profile" title="Edit profile" onClose={onClose}>
      <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-6 py-6 sm:px-8">
          {doctor && (
            <>
              <Field label="Photo">
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => setPhoto(e.target.files?.[0] || null)}
                  className="block w-full text-sm text-main-color file:mr-3 file:rounded-full file:border-0 file:bg-cream file:px-4 file:py-2 file:text-sm file:text-main-color"
                />
              </Field>
              <Field label="Phone">
                <input className={inputClass} value={phone} onChange={(e) => setPhone(e.target.value)} />
              </Field>
              <Field label="Email">
                <input type="email" className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} />
              </Field>
              <Field label="About me">
                <textarea rows={4} className={inputClass} value={bio} onChange={(e) => setBio(e.target.value)} />
              </Field>
              <Field label="Working days">
                <ChipGroup
                  options={WEEKDAY_NAMES.map((d) => ({ key: d, label: d.slice(0, 3) }))}
                  value={editDays}
                  onToggle={(day) => setEditDays((cur) => (cur.includes(day) ? cur.filter((d) => d !== day) : [...cur, day]))}
                />
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Start time">
                  <input type="time" className={inputClass} value={startTime} onChange={(e) => setStartTime(e.target.value)} />
                </Field>
                <Field label="End time">
                  <input type="time" className={inputClass} value={endTime} onChange={(e) => setEndTime(e.target.value)} />
                </Field>
              </div>
              <label className="flex items-center gap-2 text-sm text-main-color">
                <input type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} />
                Available for bookings
              </label>
              <p className="mb-0 text-xs text-main-color/50">
                Name and specialization are changed by clinic staff.
              </p>
            </>
          )}

          <div className="border-t border-main-color/10 pt-3">
            <button
              type="button"
              onClick={() => setShowPw((v) => !v)}
              className="text-sm font-medium text-primary-color hover:text-dark-primary-color"
            >
              {showPw ? "Hide password change" : "Change password"}
            </button>
            {showPw && (
              <div className="mt-3 flex flex-col gap-3">
                <Field label="Current password">
                  <input type="password" autoComplete="current-password" className={inputClass} value={current} onChange={(e) => setCurrent(e.target.value)} />
                </Field>
                <Field label="New password">
                  <input type="password" autoComplete="new-password" className={inputClass} value={next} onChange={(e) => setNext(e.target.value)} />
                </Field>
                <Field label="Repeat new password">
                  <input type="password" autoComplete="new-password" className={inputClass} value={confirm} onChange={(e) => setConfirm(e.target.value)} />
                </Field>
              </div>
            )}
          </div>
        </div>
        <div className="border-t border-main-color/10 px-6 py-4 sm:px-8">
          {error && (
            <p className="mb-3 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700">{error}</p>
          )}
          <div className="flex justify-end gap-3">
            <button type="button" onClick={onClose} className="rounded-full border border-main-color/20 px-6 py-2.5 text-sm text-main-color hover:bg-cream">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="rounded-full bg-primary-color px-8 py-2.5 text-sm font-medium text-white hover:bg-dark-primary-color disabled:opacity-60">
              {saving ? "Saving…" : "Save"}
            </button>
          </div>
        </div>
      </form>
    </FormModal>
  );
}

function Profile() {
  const router = useRouter();
  const [me, setMe] = useState(null);
  const [doctor, setDoctor] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [weekStart, setWeekStart] = useState(() => mondayOf(new Date()));
  const [selected, setSelected] = useState(() => iso(new Date()));
  const [editOpen, setEditOpen] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const meRes = await axios.get(`${API_URL}/api/register/me/`, auth());
        setMe(meRes.data);

        // Doctor details (a doctor account only). Works on the old and the new server.
        let doc = null;
        try {
          const dash = await axios.get(`${API_URL}/api/dashboard/doctor/`, auth());
          const id = dash.data.doctor.id;
          const full = await axios.get(`${API_URL}/api/doctors/${id}/`);
          doc = full.data;
          setDoctor(doc);
        } catch (e) {
          /* not a doctor */
        }

        // Appointments: a doctor gets their own, clinic staff get everyone's.
        try {
          const list = await axios.get(`${API_URL}/api/reservation/appointments/`, auth());
          const all = Array.isArray(list.data) ? list.data : list.data.results || [];
          const mine = doc ? all.filter((a) => a.doctor === doc.id || a.doctor?.id === doc.id) : all;
          setAppointments(mine.slice().sort(byDateTime));
        } catch (e) {
          console.error("Error loading appointments:", e.message);
        }
      } catch (e) {
        console.error("Error loading profile:", e.message);
        setFailed(true);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const days = doctor ? doctor.available_days || [] : WEEKDAY_NAMES; // staff calendar shows every day

  // Hourly slots between the doctor's start and end time (9–5 for the clinic calendar).
  const startH = doctor?.start_time ? Number(doctor.start_time.split(":")[0]) : 9;
  const endH = doctor?.end_time ? Number(doctor.end_time.split(":")[0]) : 17;
  const hours = [];
  for (let h = startH; h < Math.max(endH, startH + 1); h++) hours.push(h);

  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  const bookingsAt = (dateIso, h) =>
    appointments.filter(
      (a) => a.appointment_date === dateIso && a.appointment_time && Number(a.appointment_time.split(":")[0]) === h
    );
  const works = (d) => days.includes(WEEKDAY_NAMES[(d.getDay() + 6) % 7]);
  const selectedDate = new Date(`${selected}T00:00:00`);
  const dayAppointments = appointments.filter((a) => a.appointment_date === selected);
  const monthLabel = weekDays[3].toLocaleDateString("en-US", { month: "long", year: "numeric" });
  const displayName = doctor ? `Dr. ${doctor.full_name.replace(/^dr\.?\s+/i, "")}` : me?.username;
  const email = doctor?.email || me?.email;
  const card = "rounded-2xl border border-main-color/10 bg-white p-5 shadow-sm sm:p-6";

  return (
    <DashboardLayout>
      {loading ? (
        <p className="py-12 text-center text-main-color/60">Loading profile…</p>
      ) : failed || !me ? (
        <p className="rounded-2xl bg-white py-12 text-center text-main-color/60 shadow-sm">
          We couldn't load your profile. Please refresh the page.
        </p>
      ) : (
        <div className="flex flex-col gap-6">
          {/* Hero: photo, name, call / text / email, edit */}
          <section className="relative overflow-hidden rounded-3xl bg-main-color px-6 py-8 text-white sm:px-10 sm:py-10">
            <button
              type="button"
              onClick={() => router.push("/dashboard")}
              aria-label="Back"
              className="absolute left-4 top-4 rounded-full p-2.5 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              <FaArrowLeft size={15} />
            </button>
            <button
              type="button"
              onClick={() => setEditOpen(true)}
              aria-label="Edit profile"
              title="Edit profile"
              className="absolute right-4 top-4 flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/20"
            >
              <FaPen size={11} /> Edit
            </button>

            <div className="mt-10 flex flex-col items-start gap-5 text-left sm:mt-6 sm:flex-row sm:items-center sm:gap-8">
              {doctor?.profile_image ? (
                <img
                  src={doctor.profile_image}
                  alt={doctor.full_name}
                  className="h-32 w-32 shrink-0 rounded-full border-4 border-white/20 bg-cream object-cover object-top sm:h-44 sm:w-44"
                />
              ) : (
                <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-full border-4 border-white/20 bg-cream font-display text-6xl text-primary-color sm:h-44 sm:w-44">
                  {(doctor?.full_name || me.username).charAt(0).toUpperCase()}
                </div>
              )}

              <div className="min-w-0 flex-1">
                <h1 className="mb-1 font-display text-3xl text-white sm:text-4xl">{displayName}</h1>
                <p className="mb-4 flex items-center gap-2 text-white/70">
                  {doctor ? <FaMapMarkerAlt size={12} /> : <FaUserShield size={13} />}
                  {doctor?.specialization || "Clinic staff"}
                  {doctor && me.is_staff ? " · Clinic staff" : ""}
                </p>

                <div className="mb-4 flex flex-wrap items-center gap-2">
                  {me.is_staff && (
                    <span title="Clinic staff" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white">
                      <FaCheck size={13} />
                    </span>
                  )}
                  {doctor?.experience_years > 0 && (
                    <span title={`${doctor.experience_years} years of experience`} className="flex h-9 items-center gap-1.5 rounded-full bg-primary-color px-3 text-xs text-white">
                      <FaStar size={11} /> {doctor.experience_years} yrs
                    </span>
                  )}
                  {doctor && (
                    <span className={`flex h-9 items-center gap-1.5 rounded-full px-3 text-xs text-white ${doctor.is_active ? "bg-white/15" : "bg-gray-500"}`}>
                      <FaRegClock size={11} /> {doctor.is_active ? "Taking bookings" : "Not taking bookings"}
                    </span>
                  )}
                </div>

                <ul className="m-0 mb-5 flex list-none flex-wrap gap-x-6 gap-y-1.5 p-0 text-sm text-white/80">
                  {doctor?.phone && (
                    <li className="flex items-center gap-2"><FaPhoneAlt size={11} className="text-primary-color" />{doctor.phone}</li>
                  )}
                  {email && (
                    <li className="flex min-w-0 items-center gap-2"><FaEnvelope size={11} className="shrink-0 text-primary-color" /><span className="truncate">{email}</span></li>
                  )}
                  {doctor?.start_time && doctor?.end_time && (
                    <li className="flex items-center gap-2"><FaRegClock size={11} className="text-primary-color" />{`${fmtTime(doctor.start_time)} – ${fmtTime(doctor.end_time)}`}</li>
                  )}
                  {doctor && (
                    <li className="text-white/60">
                      {doctor.gender}
                      {doctor.experience_years ? ` · ${doctor.experience_years} years of experience` : ""}
                    </li>
                  )}
                </ul>

                <div className="flex flex-wrap items-center gap-3">
                  {doctor?.phone && (
                    <>
                      <a href={`tel:${doctor.phone}`} className="inline-flex items-center gap-2 rounded-full bg-primary-color px-5 py-2.5 text-sm font-medium text-white no-underline transition-colors hover:bg-dark-primary-color">
                        <FaPhoneAlt size={13} /> Call
                      </a>
                      <a href={`sms:${doctor.phone}`} className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2.5 text-sm font-medium text-white no-underline transition-colors hover:bg-white/25">
                        <FaCommentDots size={14} /> Text
                      </a>
                    </>
                  )}
                  {email && (
                    <a href={`mailto:${email}`} className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2.5 text-sm font-medium text-white no-underline transition-colors hover:bg-white/25">
                      <FaEnvelope size={13} /> Email
                    </a>
                  )}
                </div>
              </div>
            </div>
          </section>

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            {/* Calendar */}
            <section className={`${card} xl:col-span-2`}>
              <div className="mb-4 flex items-center justify-between border-b border-main-color/10 pb-4">
                <button type="button" aria-label="Previous week" onClick={() => setWeekStart(addDays(weekStart, -7))} className="rounded-full p-2.5 text-main-color/50 hover:bg-cream hover:text-main-color">
                  <FaChevronLeft size={12} />
                </button>
                <div className="text-center">
                  <p className="eyebrow mb-0.5">{doctor ? "My calendar" : "Clinic calendar"}</p>
                  <p className="mb-0 font-display text-2xl text-main-color">{monthLabel}</p>
                </div>
                <button type="button" aria-label="Next week" onClick={() => setWeekStart(addDays(weekStart, 7))} className="rounded-full p-2.5 text-main-color/50 hover:bg-cream hover:text-main-color">
                  <FaChevronRight size={12} />
                </button>
              </div>

              <div className="mb-5 grid grid-cols-7 gap-1.5 sm:gap-2">
                {weekDays.map((d) => {
                  const key = iso(d);
                  const active = key === selected;
                  const count = appointments.filter((a) => a.appointment_date === key).length;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSelected(key)}
                      className={`relative flex flex-col items-center rounded-xl py-3.5 transition-colors ${
                        active ? "bg-main-color text-white" : works(d) ? "bg-cream/60 text-main-color hover:bg-cream" : "text-main-color/30 hover:bg-cream"
                      }`}
                    >
                      <span className="text-lg font-semibold">{d.getDate()}</span>
                      <span className="text-[11px]">{d.toLocaleDateString("en-US", { weekday: "short" })}</span>
                      {count > 0 && (
                        <span className={`mt-1 h-1.5 w-1.5 rounded-full ${active ? "bg-primary-color" : "bg-primary-color"}`} title={`${count} appointment${count > 1 ? "s" : ""}`} />
                      )}
                    </button>
                  );
                })}
              </div>

              <p className="mb-3 text-sm font-medium text-main-color">
                {selectedDate.toLocaleDateString("en-US", { weekday: "long", day: "numeric", month: "long" })}
              </p>
              {works(selectedDate) ? (
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
                  {hours.map((h) => {
                    const booked = bookingsAt(selected, h);
                    return (
                      <div
                        key={h}
                        className={`rounded-xl px-3 py-2.5 text-center text-sm ${booked.length ? "bg-main-color text-white" : "bg-cream text-main-color/70"}`}
                      >
                        <div>{hourLabel(h)}</div>
                        {booked.map((b) => (
                          <div key={b.id} className="mt-1 text-left">
                            <div className="truncate text-xs font-medium">{b.full_name}</div>
                            {(b.visit_type || b.message) && (
                              <div className="text-[11px] leading-snug text-white/80">
                                {[visitLabel(b.visit_type), b.message].filter(Boolean).join(" · ")}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="mb-0 rounded-xl bg-cream py-5 text-center text-sm text-main-color/60">Not working on this day.</p>
              )}

              {dayAppointments.length === 0 && works(selectedDate) && (
                <p className="mb-0 mt-4 text-sm text-main-color/50">No appointments on this day.</p>
              )}
            </section>

            {/* About */}
            <section className={card}>
              <h2 className="mb-4 font-display text-2xl text-main-color">About</h2>
              {doctor?.bio && <p className="mb-4 text-sm italic leading-relaxed text-main-color/70">{doctor.bio}</p>}
              <ul className="m-0 flex list-none flex-col gap-3 p-0 text-sm text-main-color/80">
                <li>
                  <span className="text-main-color/50">Username: </span>
                  <strong>{me.username}</strong>
                </li>
                {email && (
                  <li className="flex items-center gap-2">
                    <FaEnvelope className="shrink-0 text-primary-color" size={12} />
                    <span className="truncate">{email}</span>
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
                  <li className="text-main-color/60">
                    {doctor.gender}
                    {doctor.experience_years ? ` · ${doctor.experience_years} years of experience` : ""}
                  </li>
                )}
              </ul>
              {doctor && (
                <>
                  <p className="mb-2 mt-5 text-xs uppercase tracking-widest text-main-color/50">Working days</p>
                  <div className="flex flex-wrap gap-1.5">
                    {DAYS_SHORT.map(({ key, label }) => (
                      <span key={key} className={`rounded-full px-3 py-1 text-xs ${days.includes(key) ? "bg-main-color text-white" : "bg-cream text-main-color/35"}`}>
                        {label}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </section>
          </div>

          {/* Weekly schedule, full width */}
          <section className={card}>
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
              <h2 className="mb-0 font-display text-2xl text-main-color">Weekly Schedule</h2>
              <p className="mb-0 text-xs text-main-color/50">
                <span className="text-main-color">•</span> free · <span className="text-primary-color">✕</span> booked · blank = day off
              </p>
            </div>
            <div className="overflow-x-auto">
              <div className="flex min-w-[460px] gap-3">
                <div className="flex w-28 shrink-0 flex-col rounded-lg bg-main-color text-center text-white">
                  <div className="flex h-11 items-center justify-center"><FaRegClock size={15} /></div>
                  {hours.map((h) => (
                    <div key={h} className="flex h-11 items-center justify-center text-xs font-medium">{hourLabel(h)}</div>
                  ))}
                </div>
                <div className="grid min-w-0 flex-1 grid-cols-7 text-center">
                  {weekDays.map((d) => (
                    <div key={iso(d)} className="flex h-11 flex-col items-center justify-center text-[11px] leading-tight text-main-color/50">
                      <span>{d.toLocaleDateString("en-US", { weekday: "short" })}</span>
                      <span className="font-medium text-main-color/70">{d.getDate()}</span>
                    </div>
                  ))}
                  {hours.map((h) =>
                    weekDays.map((d) => {
                      const key = iso(d);
                      const b = bookingsAt(key, h);
                      if (!works(d)) return <div key={`${h}${key}`} className="h-11" />;
                      return b.length ? (
                        <div key={`${h}${key}`} className="flex h-11 items-center justify-center text-base text-primary-color" title={b.map((x) => x.full_name).join(", ")}>✕</div>
                      ) : (
                        <div key={`${h}${key}`} className="flex h-11 items-center justify-center text-main-color">•</div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>

          </section>
        </div>
      )}

      <Dialog open={editOpen} onClose={() => setEditOpen(false)} className="relative z-50">
        {me && (
          <EditProfile
            me={me}
            doctor={doctor}
            onClose={() => setEditOpen(false)}
            onSaved={(updated) => {
              if (updated) setDoctor(updated);
              setEditOpen(false);
            }}
          />
        )}
      </Dialog>
    </DashboardLayout>
  );
}

export default Profile;
