import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import API_URL from "../pages/api/config";
import { fmtTime, visitLabel } from "../utils/dashboard";

// Staff only: every doctor's day at a glance. Rows are hours, columns are doctors.
const iso = (d) => d.toLocaleDateString("en-CA");
const addDays = (d, n) => {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
};
const mondayOf = (d) => addDays(d, -((d.getDay() + 6) % 7));
const WEEKDAY_NAMES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const hourLabel = (h) => `${String(h % 12 || 12).padStart(2, "0")}:00 ${h >= 12 ? "PM" : "AM"}`;
const hourOf = (t) => Number((t || "").split(":")[0]);

export default function ClinicCalendar() {
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [weekStart, setWeekStart] = useState(() => mondayOf(new Date()));
  const [selected, setSelected] = useState(() => iso(new Date()));

  useEffect(() => {
    const headers = { Authorization: localStorage.getItem("Token1") };
    Promise.all([
      axios.get(`${API_URL}/api/doctors/`, { headers }),
      axios.get(`${API_URL}/api/reservation/appointments/`, { headers }),
    ])
      .then(([d, a]) => {
        setDoctors((d.data || []).filter((x) => x.is_active !== false));
        setAppointments(Array.isArray(a.data) ? a.data : a.data.results || []);
      })
      .catch(() => setError("We couldn't load the clinic calendar. Please refresh the page."))
      .finally(() => setLoading(false));
  }, []);

  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  const selectedDate = new Date(`${selected}T00:00:00`);
  const dayName = WEEKDAY_NAMES[(selectedDate.getDay() + 6) % 7];
  const monthLabel = weekDays[3].toLocaleDateString("en-US", { month: "long", year: "numeric" });

  // Hours shown: from the earliest doctor start to the latest doctor end.
  const starts = doctors.map((d) => hourOf(d.start_time)).filter((h) => !Number.isNaN(h));
  const ends = doctors.map((d) => hourOf(d.end_time)).filter((h) => !Number.isNaN(h));
  const startH = starts.length ? Math.min(...starts) : 9;
  const endH = ends.length ? Math.max(...ends) : 17;
  const hours = [];
  for (let h = startH; h < Math.max(endH, startH + 1); h++) hours.push(h);

  const dayAppointments = appointments.filter((a) => a.appointment_date === selected);
  const countOn = (key) => appointments.filter((a) => a.appointment_date === key).length;
  const cellFor = (doc, h) => {
    const works = (doc.available_days || []).includes(dayName);
    const from = hourOf(doc.start_time);
    const to = hourOf(doc.end_time);
    const inHours = works && (Number.isNaN(from) || h >= from) && (Number.isNaN(to) || h < to);
    const booked = dayAppointments.filter((a) => a.doctor === doc.id && hourOf(a.appointment_time) === h);
    return { inHours, booked };
  };

  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-4 flex flex-col gap-1 border-b border-main-color/10 pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow mb-1">Clinic calendar</p>
          <h2 className="mb-0 text-2xl text-main-color">All doctors, all appointments</h2>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" aria-label="Previous week" onClick={() => setWeekStart(addDays(weekStart, -7))} className="rounded-full p-2.5 text-main-color/50 hover:bg-cream hover:text-main-color">
            <FaChevronLeft size={12} />
          </button>
          <span className="min-w-[8.5rem] text-center font-medium text-main-color">{monthLabel}</span>
          <button type="button" aria-label="Next week" onClick={() => setWeekStart(addDays(weekStart, 7))} className="rounded-full p-2.5 text-main-color/50 hover:bg-cream hover:text-main-color">
            <FaChevronRight size={12} />
          </button>
        </div>
      </div>

      {loading ? (
        <p className="py-8 text-center text-main-color/60">Loading calendar…</p>
      ) : error ? (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
      ) : doctors.length === 0 ? (
        <p className="py-8 text-center text-main-color/60">No doctors yet.</p>
      ) : (
        <>
          <div className="mb-5 grid grid-cols-7 gap-1.5 sm:gap-2">
            {weekDays.map((d) => {
              const key = iso(d);
              const active = key === selected;
              const count = countOn(key);
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelected(key)}
                  className={`flex flex-col items-center rounded-xl py-3 transition-colors ${active ? "bg-main-color text-white" : "bg-cream/60 text-main-color hover:bg-cream"}`}
                >
                  <span className="text-lg font-semibold">{d.getDate()}</span>
                  <span className="text-[11px]">{d.toLocaleDateString("en-US", { weekday: "short" })}</span>
                  <span className={`mt-1 text-[10px] ${count ? "text-primary-color" : "opacity-0"}`}>{count || 0} appt{count === 1 ? "" : "s"}</span>
                </button>
              );
            })}
          </div>

          <p className="mb-3 text-sm font-medium text-main-color">
            {selectedDate.toLocaleDateString("en-US", { weekday: "long", day: "numeric", month: "long" })}
            <span className="ml-2 font-normal text-main-color/50">· {dayAppointments.length} appointment{dayAppointments.length === 1 ? "" : "s"}</span>
          </p>

          <div className="overflow-x-auto">
            <div className="grid min-w-[520px] gap-1.5" style={{ gridTemplateColumns: `88px repeat(${doctors.length}, minmax(130px, 1fr))` }}>
              <div />
              {doctors.map((doc) => (
                <div key={doc.id} className="flex items-center gap-2 rounded-lg bg-cream px-2.5 py-2">
                  {doc.profile_image ? (
                    <img src={doc.profile_image} alt="" className="h-8 w-8 shrink-0 rounded-full object-cover object-top" />
                  ) : (
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-sm text-primary-color">{doc.full_name?.charAt(0)}</span>
                  )}
                  <span className="truncate text-xs font-medium text-main-color">Dr. {doc.full_name.replace(/^dr\.?\s+/i, "")}</span>
                </div>
              ))}

              {hours.map((h) => (
                <React.Fragment key={h}>
                  <div className="flex items-center justify-center rounded-lg bg-main-color px-1 py-2 text-xs font-medium text-white">{hourLabel(h)}</div>
                  {doctors.map((doc) => {
                    const { inHours, booked } = cellFor(doc, h);
                    if (!inHours) return <div key={doc.id} className="min-h-[44px] rounded-lg bg-main-color/5" title="Not working" />;
                    if (!booked.length)
                      return (
                        <div key={doc.id} className="flex min-h-[44px] items-center justify-center rounded-lg border border-dashed border-main-color/15 text-xs text-main-color/40">Free</div>
                      );
                    return (
                      <div key={doc.id} className="flex min-h-[44px] flex-col justify-center rounded-lg bg-primary-color px-2.5 py-1.5 text-white">
                        {booked.map((b) => (
                          <span key={b.id} className="block text-xs font-medium" title={`${b.full_name} · ${fmtTime(b.appointment_time)}${b.visit_type ? ` · ${visitLabel(b.visit_type)}` : ""}${b.message ? ` · ${b.message}` : ""}`}>
                            {b.full_name}
                            <span className="ml-1 font-normal text-white/70">{fmtTime(b.appointment_time)}</span>
                            {(b.visit_type || b.message) && (
                              <span className="block whitespace-normal text-[10px] font-normal leading-snug text-white/85">
                                {[visitLabel(b.visit_type), b.message].filter(Boolean).join(" · ")}
                              </span>
                            )}
                          </span>
                        ))}
                      </div>
                    );
                  })}
                </React.Fragment>
              ))}
            </div>
          </div>
          <p className="mb-0 mt-3 text-xs text-main-color/50">Gold = booked · dashed = free · grey = not working</p>
        </>
      )}
    </section>
  );
}
