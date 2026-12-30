import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import { useClinicSettings } from "../utils/clinicSettings";
import { dayStatus, fmtTime } from "../utils/dashboard";

const EGYPT = "20";

// wa.me needs the full international number, digits only. Local numbers are taken as Egyptian.
export const whatsappNumber = (raw) => {
  const text = String(raw || "")
    .replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 0x0660) // Arabic digits
    .replace(/[^\d+]/g, "");
  let n = text.replace(/\+/g, "");
  if (!text.startsWith("+")) {
    if (n.startsWith("00")) n = n.slice(2);
    else if (!(n.startsWith(EGYPT) && n.length === 12)) n = EGYPT + n.replace(/^0+/, "");
  }
  return n.length >= 10 ? n : "";
};

// Arabic first, then English: we don't know which language the patient reads.
export const reminderMessage = (appointment, doctorName, clinic) => {
  const date = new Date(`${appointment.appointment_date}T00:00:00`);
  const day = (locale) => date.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long" });
  const time = fmtTime(appointment.appointment_time);
  const arTime = time.replace("AM", "ص").replace("PM", "م");
  const name = appointment.full_name || "";
  const clinicName = clinic.clinic_name || "Luxury Dental Care";
  const phone = clinic.clinic_phone;
  const doctor = (doctorName || "").replace(/^dr\.?\s+/i, "");

  const ar = `مرحباً ${name}، معك ${clinicName}. موعدك يوم ${day("ar-EG")}${time ? ` الساعة ${arTime}` : ""}. للتغيير أو الإلغاء برجاء الاتصال بنا${phone ? `: ${phone}` : "."}`;
  const en = `Hello ${name}, this is ${clinicName}. Your appointment is on ${day("en-GB")}${time ? ` at ${time}` : ""}${doctor ? ` with Dr. ${doctor}` : ""}. To change or cancel, please call us${phone ? ` on ${phone}` : ""}.`;
  return `${ar}\n\n${en}`;
};

// Opens WhatsApp with the message written; the person at the desk presses send.
function WhatsAppButton({ appointment, doctorName, label, className }) {
  const { settings, loaded } = useClinicSettings();
  const number = whatsappNumber(appointment.phone);
  if (!loaded || !number || !appointment.appointment_date || dayStatus(appointment.appointment_date) === "past") return null;
  const href = `https://wa.me/${number}?text=${encodeURIComponent(reminderMessage(appointment, doctorName, settings))}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`Send WhatsApp reminder to ${appointment.full_name}`}
      title="Send WhatsApp reminder"
      className={className}
    >
      <FaWhatsapp size={17} />
      {label}
    </a>
  );
}

export default WhatsAppButton;
