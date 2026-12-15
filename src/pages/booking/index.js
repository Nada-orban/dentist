import React, { useEffect, useMemo, useRef, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { Formik, Form, useFormikContext } from "formik";
import * as Yup from "yup";
import axios from "axios";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FaCheck, FaRegCalendarAlt, FaRegClock, FaUserMd } from "react-icons/fa";
import API_URL from "../api/config";
import { todayISO, slotTimes, VISIT_TYPES, PATIENT_STATUS } from "../../utils/dashboard";
import { useClinicSettings } from "../../utils/clinicSettings";
import { useT } from "../../i18n";
import ArrowIcon from "../../components/ArrowIcon";
import {
  SectionTitle,
  TextField,
  SelectField,
  TextAreaField,
  ChipGroup,
  Shell,
  inputClass,
  apiErrorText,
} from "../../components/FormKit";

const domain = `${API_URL}`;
const createUrl = `${domain}/api/reservation/appointments/book/`;
const getDoctorsUrl = `${domain}/api/doctors/`;
const bookedSlotsUrl = (doctorId, date) => `${domain}/api/reservation/booked_slots/${doctorId}/${date}/`;

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// Arabic and Persian digits (٠١٢٣) typed on a phone keyboard become normal digits (0123).
const normalizeDigits = (text) =>
  `${text}`
    .replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
    .replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));

// "09:00", "10:00"... on the slot length set by the clinic, between the doctor's start and end time.
const makeSlots = (start, end, step) => slotTimes(start, end, step);

const nowHHMM = () => {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
};

// The next 4 weeks of days this doctor works on (todayISO is a "YYYY-MM-DD" string).
const availableDates = (doctor, count = 28) => {
  if (!doctor || !doctor.available_days || doctor.available_days.length === 0) return [];
  const days = [];
  const start = new Date(`${todayISO()}T00:00:00`);
  for (let i = 0; i < count; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    if (doctor.available_days.includes(WEEKDAYS[d.getDay()])) days.push(d);
  }
  return days;
};
const isoOf = (d) => d.toLocaleDateString("en-CA");

// Same date box as before, but the days the doctor doesn't work are greyed out and can't be picked.
const DayPicker = ({ doctors, maxDaysAhead }) => {
  const { t } = useT();
  const { values, setFieldValue } = useFormikContext();
  const doctor = doctors.find((d) => String(d.id) === String(values.doctor));
  const pickerRef = useRef(null);
  const worksOn = (d) => !!doctor?.available_days?.includes(WEEKDAYS[d.getDay()]);

  return (
    <Shell name="appointment_date" label={t("booking.date")} required>
      <div className="relative">
      <DatePicker
        ref={pickerRef}
        id="appointment_date"
        selected={values.appointment_date ? new Date(`${values.appointment_date}T00:00:00`) : null}
        onChange={(d) => {
          setFieldValue("appointment_date", d ? isoOf(d) : "");
          setFieldValue("appointment_time", "");
        }}
        filterDate={worksOn}
        minDate={new Date()}
        maxDate={(() => { const d = new Date(); d.setDate(d.getDate() + (maxDaysAhead || 60)); return d; })()}
        disabled={!doctor}
        placeholderText={doctor ? t("booking.date") : t("booking.pickDoctorFirst")}
        dateFormat="yyyy-MM-dd"
        autoComplete="off"
        wrapperClassName="block w-full"
        className={`${inputClass} pe-10`}
      />
      <button
        type="button"
        aria-label={t("booking.date")}
        disabled={!doctor}
        onClick={() => pickerRef.current?.setOpen(true)}
        className={`absolute end-3 top-1/2 -translate-y-1/2 p-1 text-main-color/50 transition-colors ${
          doctor ? "cursor-pointer hover:text-primary-color" : "cursor-not-allowed"
        }`}
      >
        <FaRegCalendarAlt size={15} />
      </button>
      </div>
    </Shell>
  );
};

// Free-time picker: needs the chosen doctor and date.
const TimeSlots = ({ doctors, refreshKey, slotMinutes }) => {
  const { t, formatTime } = useT();
  const { values, setFieldValue } = useFormikContext();
  const [booked, setBooked] = useState([]);
  const doctor = doctors.find((d) => String(d.id) === String(values.doctor));
  const ready = doctor && values.appointment_date;

  useEffect(() => {
    if (!ready) return;
    let cancelled = false;
    axios
      .get(bookedSlotsUrl(doctor.id, values.appointment_date))
      .then((res) => !cancelled && setBooked((res.data || []).map((x) => `${x}`.slice(0, 5))))
      .catch(() => !cancelled && setBooked([]));
    return () => {
      cancelled = true;
    };
  }, [ready, doctor?.id, values.appointment_date, refreshKey]);

  // If the chosen time got taken in the meantime, clear it.
  useEffect(() => {
    if (values.appointment_time && booked.includes(values.appointment_time)) {
      setFieldValue("appointment_time", "");
    }
  }, [booked]);

  const weekday = values.appointment_date
    ? WEEKDAYS[new Date(`${values.appointment_date}T00:00:00`).getDay()]
    : "";
  const offDay = doctor && weekday && doctor.available_days && !doctor.available_days.includes(weekday);

  let slots = ready ? makeSlots(doctor.start_time, doctor.end_time, slotMinutes) : [];
  // Today: hide the times that have already passed.
  if (ready && values.appointment_date === todayISO()) slots = slots.filter((s) => s > nowHHMM());
  const allTaken = ready && slots.length > 0 && slots.every((s) => booked.includes(s));

  return (
    <Shell name="appointment_time" label={t("booking.time")} required full>
      {!ready ? (
        <p className="mb-0 rounded-xl bg-cream px-4 py-3 text-sm text-main-color/60">{t("booking.pickDoctorDate")}</p>
      ) : (
        <>
          {offDay && (
            <p className="mb-3 rounded-xl border border-primary-color/30 bg-primary-color/10 px-4 py-2.5 text-sm text-dark-primary-color">
              {t("booking.offDay", {
                name: (doctor.full_name || "").replace(/^dr\.?\s+/i, ""),
                day: t(`days.${weekday}`),
              })}
            </p>
          )}
          {slots.length === 0 || allTaken ? (
            <p className="mb-0 rounded-xl bg-cream px-4 py-3 text-sm text-main-color/60">{t("booking.noSlots")}</p>
          ) : (
            <>
              <ChipGroup
                options={slots.map((s) => ({ key: s, label: formatTime(`${s}:00`) }))}
                value={values.appointment_time}
                onToggle={(s) => setFieldValue("appointment_time", s)}
                isDisabled={(s) => booked.includes(s)}
              />
              {booked.length > 0 && <p className="mb-0 mt-2 text-xs text-main-color/50">{t("booking.bookedHint")}</p>}
            </>
          )}
        </>
      )}
    </Shell>
  );
};

export default function BookingPage() {
  const { t, isArabic, formatDate, formatTime, specialization } = useT();
  const [doctors, setDoctors] = useState([]);
  const { settings: clinic, loaded: clinicLoaded } = useClinicSettings();
  const [error, setError] = useState("");
  const [done, setDone] = useState(null); // the booking, once saved
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    // Public page: no login token is sent (an old token would make the server refuse the request).
    axios
      .get(getDoctorsUrl)
      .then((res) => setDoctors(res.data.filter((d) => d.is_active !== false)))
      .catch((err) => console.error("Error fetching doctors:", err.response ? err.response.data : err.message));
  }, []);

  const initialValues = useMemo(
    () => ({
      full_name: "",
      phone: "",
      age: "",
      email: "",
      doctor: "",
      appointment_date: "",
      appointment_time: "",
      patient_status: "",
      visit_type: "",
      message: "",
    }),
    []
  );

  const validationSchema = useMemo(
    () =>
      Yup.object({
        full_name: Yup.string().trim().min(3, t("booking.errName")).required(t("booking.errNameReq")),
        phone: Yup.string()
          .matches(/^[0-9]{11}$/, t("booking.errPhone"))
          .required(t("booking.errPhoneReq")),
        age: Yup.number()
          .typeError(t("booking.errAge"))
          .min(1, t("booking.errAge"))
          .max(120, t("booking.errAge"))
          .required(t("booking.errAgeReq")),
        email: Yup.string().email(t("booking.errEmail")),
        doctor: Yup.string().required(t("booking.errDoctor")),
        appointment_date: Yup.string().required(t("booking.errDate")),
        appointment_time: Yup.string().required(t("booking.errTime")),
        patient_status: Yup.string().required(t("booking.errPatientStatus")),
        visit_type: Yup.string().required(t("booking.errVisitType")),
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [isArabic]
  );

  const handleSubmit = async (values, { setSubmitting }) => {
    setError("");
    try {
      const payload = {
        full_name: values.full_name.trim(),
        phone: values.phone,
        age: Number(values.age),
        doctor: values.doctor,
        appointment_date: values.appointment_date,
        appointment_time: values.appointment_time,
        patient_status: values.patient_status,
        visit_type: values.visit_type,
      };
      if (values.email.trim()) payload.email = values.email.trim();
      if (values.message.trim()) payload.message = values.message.trim();

      await axios.post(createUrl, payload);
      setDone({ ...values, doctorRecord: doctors.find((d) => String(d.id) === String(values.doctor)) });
    } catch (err) {
      const text = JSON.stringify(err.response?.data || "");
      if (err.response?.status === 429) setError(t("booking.tooMany"));
      else if (/already taken/i.test(text)) {
        setError(t("booking.slotTaken"));
        setRefreshKey((k) => k + 1); // reload the free times
      } else if (/phone/i.test(text) && /already exists/i.test(text)) setError(t("booking.phoneUsed"));
      else if (!err.response) setError(apiErrorText(err, t("auth.serverDown")));
      else setError(t("booking.failed"));
    } finally {
      setSubmitting(false);
    }
  };

  const doctorName = (d) => t("doctors.namePrefix", { name: (d.full_name || "").replace(/^dr\.?\s+/i, "") });

  return (
    <>
      <Head>
        <title>{`${t("booking.pageTitle")} | ${t("brand")}`}</title>
      </Head>

      <section className="border-b border-main-color/10 bg-white pb-12 pt-32">
        <div className="container mx-auto">
          <p className="eyebrow mb-4">{t("booking.eyebrow")}</p>
          <h1 className="max-w-2xl text-4xl text-main-color md:text-5xl">{t("booking.title")}</h1>
          <p className="mt-5 max-w-xl leading-relaxed text-main-color/70">{t("booking.text")}</p>
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="container mx-auto">
          <div className="mx-auto max-w-3xl rounded-3xl bg-white p-6 shadow-sm sm:p-10">
            {clinicLoaded && !clinic.booking_enabled ? (
              <div className="py-6 text-center">
                <h2 className="mb-3 text-3xl text-main-color">{t("booking.closedTitle")}</h2>
                <p className="mx-auto mb-6 max-w-md text-main-color/70">{t("booking.closedText")}</p>
                {clinic.clinic_phone && (
                  <a href={`tel:${clinic.clinic_phone}`} className="font-display text-2xl text-main-color no-underline hover:text-primary-color">
                    <span className="ltr-text">{clinic.clinic_phone}</span>
                  </a>
                )}
              </div>
            ) : done ? (
              <div className="text-center">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-primary-color/15 text-primary-color">
                  <FaCheck size={24} />
                </div>
                <h2 className="mb-2 text-3xl text-main-color">{t("booking.doneTitle")}</h2>
                <p className="mb-6 text-main-color/70">{t("booking.doneText", { name: done.full_name })}</p>
                <ul className="mx-auto mb-6 max-w-sm list-none space-y-3 rounded-2xl bg-cream p-5 text-start text-main-color">
                  {done.doctorRecord && (
                    <li className="flex items-center gap-3">
                      <FaUserMd className="shrink-0 text-primary-color" />
                      {doctorName(done.doctorRecord)}
                      <span className="text-sm text-main-color/60">
                        {specialization(done.doctorRecord.specialization)}
                      </span>
                    </li>
                  )}
                  <li className="flex items-center gap-3">
                    <FaRegCalendarAlt className="shrink-0 text-primary-color" />
                    {formatDate(done.appointment_date)}
                  </li>
                  <li className="flex items-center gap-3">
                    <FaRegClock className="shrink-0 text-primary-color" />
                    {formatTime(`${done.appointment_time}:00`)}
                  </li>
                  {done.visit_type && (
                    <li className="flex items-center gap-3">
                      <FaCheck className="shrink-0 text-primary-color" />
                      {t(`booking.vt_${done.visit_type}`)}
                    </li>
                  )}
                </ul>
                <p className="mb-8 text-sm text-main-color/50">{t("booking.doneHint")}</p>
                <div className="flex flex-wrap justify-center gap-3">
                  <Link
                    href="/"
                    className="group inline-flex items-center gap-2 rounded-full bg-primary-color px-7 py-3 text-sm font-medium text-white no-underline transition-colors hover:bg-dark-primary-color"
                  >
                    {t("common.backToHome")} <ArrowIcon size={11} />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setDone(null)}
                    className="rounded-full border border-main-color/20 px-6 py-3 text-sm text-main-color transition-colors hover:bg-cream"
                  >
                    {t("booking.another")}
                  </button>
                </div>
              </div>
            ) : (
              <>
                <p className="mb-6 text-sm text-main-color/60">{t("booking.required")}</p>
                <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
                  {({ isSubmitting, setFieldValue, values }) => (
                    <Form noValidate>
                      <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
                        <SectionTitle>{t("booking.patient")}</SectionTitle>
                        <TextField name="full_name" label={t("booking.fullName")} required full autoComplete="name" />
                        <TextField
                          name="phone"
                          label={t("booking.phone")}
                          type="tel"
                          inputMode="numeric"
                          maxLength={11}
                          required
                          hint={t("booking.phoneHint")}
                          autoComplete="tel"
                          dir="ltr"
                          onChange={(e) => setFieldValue("phone", normalizeDigits(e.target.value))}
                        />
                        <TextField
                          name="age"
                          label={t("booking.age")}
                          type="text"
                          inputMode="numeric"
                          maxLength={3}
                          required
                          dir="ltr"
                          onChange={(e) => setFieldValue("age", normalizeDigits(e.target.value))}
                        />
                        <TextField
                          name="email"
                          label={t("booking.email")}
                          type="email"
                          hint={t("booking.optional")}
                          autoComplete="email"
                          dir="ltr"
                          full
                        />

                        <SectionTitle>{t("booking.visit")}</SectionTitle>
                        <SelectField
                          name="doctor"
                          label={t("booking.doctor")}
                          required
                          onChange={(e) => {
                            setFieldValue("doctor", e.target.value);
                            setFieldValue("appointment_time", "");
                            // Start on the first day this doctor works.
                            const first = availableDates(doctors.find((d) => String(d.id) === e.target.value))[0];
                            setFieldValue("appointment_date", first ? isoOf(first) : "");
                          }}
                        >
                          <option value="">{t("booking.selectDoctor")}</option>
                          {doctors.map((doc) => (
                            <option key={doc.id} value={doc.id}>
                              {doctorName(doc)} – {specialization(doc.specialization)}
                            </option>
                          ))}
                        </SelectField>
                        <DayPicker doctors={doctors} maxDaysAhead={clinic.max_days_ahead} />
                        <TimeSlots doctors={doctors} refreshKey={refreshKey} slotMinutes={clinic.slot_minutes} />
                        <Shell name="patient_status" label={t("booking.patientStatus")} required full>
                          <ChipGroup
                            options={PATIENT_STATUS.map((v) => ({ key: v.key, label: t(`booking.ps_${v.key}`) }))}
                            value={values.patient_status}
                            onToggle={(key) => setFieldValue("patient_status", key)}
                          />
                        </Shell>
                        <Shell name="visit_type" label={t("booking.visitType")} required hint={t("booking.visitTypeHint")} full>
                          <ChipGroup
                            options={VISIT_TYPES.map((v) => ({ key: v.key, label: t(`booking.vt_${v.key}`) }))}
                            value={values.visit_type}
                            onToggle={(key) => setFieldValue("visit_type", key)}
                          />
                        </Shell>
                        <TextAreaField
                          name="message"
                          label={t("booking.reason")}
                          hint={t("booking.optional")}
                        />
                      </div>

                      {error && (
                        <p className="mb-0 mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700">
                          {error}
                        </p>
                      )}
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-primary-color py-3.5 text-sm font-medium text-white transition-colors hover:bg-dark-primary-color disabled:opacity-60 sm:w-auto sm:px-10"
                      >
                        {isSubmitting ? t("booking.busy") : t("booking.submit")}
                        {!isSubmitting && <ArrowIcon size={11} />}
                      </button>
                    </Form>
                  )}
                </Formik>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
