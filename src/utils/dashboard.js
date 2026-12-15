// Small helpers shared by the dashboard pages.

// Today as YYYY-MM-DD in the user's own time zone.
export const todayISO = () => new Date().toLocaleDateString("en-CA");

// "10:00:00" -> "10:00 AM"
export const fmtTime = (t) => {
  if (!t) return "";
  const [h, m] = t.split(":");
  const hour = Number(h);
  const suffix = hour >= 12 ? "PM" : "AM";
  return `${hour % 12 || 12}:${m} ${suffix}`;
};

// "2026-10-26" -> { day: "26", month: "Oct", weekday: "Mon" }
export const dateParts = (iso) => {
  if (!iso) return { day: "–", month: "", weekday: "" };
  const d = new Date(`${iso}T00:00:00`);
  return {
    day: String(d.getDate()),
    month: d.toLocaleDateString("en-US", { month: "short" }),
    weekday: d.toLocaleDateString("en-US", { weekday: "short" }),
  };
};

// "today" | "upcoming" | "past"
export const dayStatus = (iso) => {
  const today = todayISO();
  if (iso === today) return "today";
  return iso > today ? "upcoming" : "past";
};

export const STATUS_STYLE = {
  today: "bg-primary-color/15 text-dark-primary-color",
  upcoming: "bg-main-color/10 text-main-color",
  past: "bg-gray-200 text-gray-500",
};
export const STATUS_LABEL = { today: "Today", upcoming: "Upcoming", past: "Past" };

// Sort by date, then time.
export const byDateTime = (a, b) =>
  `${a.appointment_date} ${a.appointment_time}`.localeCompare(
    `${b.appointment_date} ${b.appointment_time}`
  );

// Mon..Sun chips (full name is what the API stores).
export const DAYS_SHORT = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
].map((key) => ({ key, label: key.slice(0, 3) }));

// What the patient is coming for. The keys are what the server stores.
export const VISIT_TYPES = [
  { key: "wisdom_teeth", label: "Consultation for wisdom teeth" },
  { key: "annual_checkup", label: "Check Up and Cleaning" },
  { key: "orthodontics", label: "Consultation for Orthodontics (Invisalign)" },
  { key: "new_patient_exam", label: "New Patient Exam, X-rays and Cleaning" },
  { key: "emergency", label: "Emergency Limited Exam" },
  { key: "follow_up", label: "Return Visit" },
];
export const PATIENT_STATUS = [
  { key: "new", label: "New patient" },
  { key: "existing", label: "Existing patient" },
];
// No longer offered, but appointments booked with these before still show their name.
export const OLD_VISIT_TYPES = [
  { key: "cavity", label: "Cavity" },
  { key: "pain", label: "Pain" },
  { key: "other", label: "Other" },
];
export const visitLabel = (key) => [...VISIT_TYPES, ...OLD_VISIT_TYPES].find((v) => v.key === key)?.label || "";
export const patientLabel = (key) => PATIENT_STATUS.find((v) => v.key === key)?.label || "";

// Whole hours a doctor can be booked: 13:30-20:30 gives 14, 15, ... 19 (each slot starts on the hour and fits before the end).
export const hourRange = (start, end, defStart = "09:00", defEnd = "17:00") => {
  const toMin = (t) => {
    const [h, m] = (t || "").split(":");
    return Number(h) * 60 + Number(m || 0);
  };
  const from = Math.ceil(toMin(start || defStart) / 60);
  const to = Math.floor(toMin(end || defEnd) / 60);
  const hours = [];
  for (let h = from; h + 1 <= to; h++) hours.push(h);
  return hours;
};

// Warns staff when the patient's answer and the patient list disagree (needs the server's in_patient_records flag).
export const patientWarning = (a) => {
  if (!a || typeof a.in_patient_records !== "boolean") return "";
  if (a.patient_status === "existing" && !a.in_patient_records)
    return "Chose “Existing patient”, but this phone number is not in your patient records. Please check.";
  if (a.patient_status === "new" && a.in_patient_records)
    return "Chose “New patient”, but this phone number is already in your patient records. Please check.";
  return "";
};
