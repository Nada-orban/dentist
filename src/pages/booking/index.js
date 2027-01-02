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
import PhoneChoice from "../../components/PhoneChoice";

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

// Day buttons for the next days this doctor works, plus the date box for any other day.
const DayPicker = ({ doctors, maxDaysAhead }) => {
  const { t, formatDate } = useT();
  const { values, setFieldValue } = useFormikContext();
  const doctor = doctors.find((d) => String(d.id) === String(values.doctor));
  const pickerRef = useRef(null);
  const worksOn = (d) => !!doctor?.available_days?.includes(WEEKDAYS[d.getDay()]);
  const days = availableDates(doctor, Math.min(maxDaysAhead || 60, 60)).slice(0, 10);
  const choose = (iso) => {
    setFieldValue("appointment_date", iso);
    setFieldValue("appointment_time", "");
  };

  return (
    <Shell name="appointment_date" label={t("booking.pickDay")} required full>
      {!doctor ? (
        <p className="mb-0 rounded-xl bg-cream px-4 py-3 text-sm text-main-color/75">{t("booking.pickDoctorFirst")}</p>
      ) : days.length === 0 ? (
        <p className="mb-0 rounded-xl bg-cream px-4 py-3 text-sm text-main-color/75">{t("booking.noDays")}</p>
      ) : (
        <>
          <div className="-mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-2 sm:mx-0 sm:grid sm:grid-cols-5 sm:overflow-visible sm:px-0 sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="group" aria-label={t("booking.pickDay")}>
            {days.map((d) => {
              const iso = isoOf(d);
              const selected = values.appointment_date === iso;
              return (
                <button
                  key={iso}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => choose(iso)}
                  className={`min-h-[56px] w-[76px] shrink-0 snap-start rounded-[10px] border-[1.5px] px-2 py-2 text-center sm:w-auto text-sm font-semibold transition-colors ${
                    selected
                      ? "border-main-color bg-main-color text-white"
                      : "border-main-color/15 bg-white text-main-color hover:border-primary-color"
                  }`}
                >
                  <span className="block">{formatDate(iso, { weekday: "short" })}</span>
                  <span className={`block text-xs font-medium ${selected ? "text-white/75" : "text-main-color/70"}`}>
                    {formatDate(iso, { day: "numeric", month: "short" })}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="relative mt-3 max-w-[14rem]">
            <DatePicker
              ref={pickerRef}
              id="appointment_date"
              selected={values.appointment_date ? new Date(`${values.appointment_date}T00:00:00`) : null}
              onChange={(d) => choose(d ? isoOf(d) : "")}
              filterDate={worksOn}
              minDate={new Date()}
              maxDate={(() => { const d = new Date(); d.setDate(d.getDate() + (maxDaysAhead || 60)); return d; })()}
              placeholderText={t("booking.otherDate")}
              dateFormat="yyyy-MM-dd"
              autoComplete="off"
              wrapperClassName="block w-full"
              className={`${inputClass} pe-10`}
            />
            <button
              type="button"
              aria-label={t("booking.otherDate")}
              onClick={() => pickerRef.current?.setOpen(true)}
              className="absolute end-3 top-1/2 -translate-y-1/2 cursor-pointer p-1 text-main-color/75 transition-colors hover:text-primary-color"
            >
              <FaRegCalendarAlt size={15} />
            </button>
          </div>
        </>
      )}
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
        <p className="mb-0 rounded-xl bg-cream px-4 py-3 text-sm text-main-color/75">{t("booking.pickDoctorDate")}</p>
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
            <p className="mb-0 rounded-xl bg-cream px-4 py-3 text-sm text-main-color/75">{t("booking.noSlots")}</p>
          ) : (
            <>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4" role="group" aria-label={t("booking.time")}>
                {slots.map((slot) => {
                  const taken = booked.includes(slot);
                  const selected = values.appointment_time === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={taken}
                      aria-pressed={selected}
                      onClick={() => setFieldValue("appointment_time", slot)}
                      className={`min-h-[44px] whitespace-nowrap rounded-[10px] border-[1.5px] px-1 text-sm font-semibold transition-colors sm:px-2 ${
                        selected
                          ? "border-main-color bg-main-color text-white"
                          : taken
                            ? "cursor-not-allowed border-main-color/10 bg-main-color/10 text-main-color/60 line-through"
                            : "border-main-color/15 bg-white text-main-color hover:border-primary-color"
                      }`}
                    >
                      {formatTime(`${slot}:00`)}
                    </button>
                  );
                })}
              </div>
              {booked.length > 0 && <p className="mb-0 mt-2 text-xs text-main-color/75">{t("booking.bookedHint")}</p>}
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
        message: Yup.string().when("visit_type", {
          is: "other",
          then: (schema) => schema.trim().required(t("booking.errOtherNote")),
        }),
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
      } else if (/already passed|not available/i.test(text)) {
        setError(t("booking.timeUnavailable"));
        setRefreshKey((k) => k + 1);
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

      <section className="border-b border-main-color/10 bg-white pb-10 pt-32">
        <div className="container mx-auto">
          <p className="eyebrow mb-4">{t("booking.eyebrow")}</p>
          <h1 className="max-w-2xl text-4xl text-main-color md:text-5xl">{t("booking.title")}</h1>
          <p className="mt-5 max-w-xl leading-relaxed text-main-color/80">{t("booking.text")}</p>
        </div>
      </section>

      <section className="bg-cream py-8 sm:py-16">
        <div className="container mx-auto">
          <div
            className={`mx-auto rounded-3xl bg-white shadow-sm ${
              clinicLoaded && !clinic.booking_enabled || done
                ? "max-w-3xl p-6 sm:p-10"
                : "max-w-5xl overflow-hidden"
            }`}
          >
            {clinicLoaded && !clinic.booking_enabled ? (
              <div className="py-6 text-center">
                <h2 className="mb-3 text-3xl text-main-color">{t("booking.closedTitle")}</h2>
                <p className="mx-auto mb-6 max-w-md text-main-color/80">{t("booking.closedText")}</p>
                {clinic.clinic_phone && (
                  <PhoneChoice phone={clinic.clinic_phone} className="font-display text-2xl text-main-color no-underline hover:text-primary-color">
                    <span className="ltr-text">{clinic.clinic_phone}</span>
                  </PhoneChoice>
                )}
              </div>
            ) : done ? (
              <div className="text-center">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-primary-color/15 text-primary-color">
                  <FaCheck size={24} />
                </div>
                <h2 className="mb-2 text-3xl text-main-color">{t("booking.doneTitle")}</h2>
                <p className="mb-6 text-main-color/80">{t("booking.doneText", { name: done.full_name })}</p>
                <ul className="mx-auto mb-6 max-w-sm list-none space-y-3 rounded-2xl bg-cream p-5 text-start text-main-color">
                  {done.doctorRecord && (
                    <li className="flex items-center gap-3">
                      <FaUserMd className="shrink-0 text-primary-color" />
                      {doctorName(done.doctorRecord)}
                      <span className="text-sm text-main-color/75">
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
                <p className="mb-8 text-sm text-main-color/75">{t("booking.doneHint")}</p>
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
              <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
                {({ isSubmitting, setFieldValue, values }) => {
                  const doc = doctors.find((d) => String(d.id) === String(values.doctor));
                  const steps = [
                    { label: t("booking.step1"), done: !!values.doctor },
                    { label: t("booking.step2"), done: !!values.appointment_date && !!values.appointment_time },
                    { label: t("booking.step3"), done: !!values.full_name.trim() && values.phone.length === 11 },
                  ];
                  const current = steps.findIndex((st) => !st.done);
                  return (
                    <Form noValidate className="lg:grid lg:grid-cols-[1fr_360px]">
                      <div className="p-5 sm:p-10">
                        <ol style={{ marginBottom: 32 }} className="m-0 flex list-none items-center gap-2 p-0 text-sm font-semibold" aria-label={t("booking.title")}>
                          {steps.map((st, i) => (
                            <li key={st.label} className="flex flex-1 items-center gap-2 last:flex-none" aria-current={i === current ? "step" : undefined}>
                              <span
                                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-[1.5px] text-xs ${
                                  st.done
                                    ? "border-main-color bg-main-color text-white"
                                    : i === current
                                      ? "border-primary-color text-primary-color ring-[3px] ring-primary-color/15"
                                      : "border-main-color/20 text-main-color/70"
                                }`}
                              >
                                {st.done ? <FaCheck size={10} /> : i + 1}
                              </span>
                              <span className={`${i === current || st.done ? "text-main-color" : "text-main-color/70"} ${i === current || (current === -1 && i === steps.length - 1) ? "" : "hidden sm:inline"} whitespace-nowrap`}>{st.label}</span>
                              {i < steps.length - 1 && <span className="h-px flex-1 bg-main-color/15" aria-hidden="true" />}
                            </li>
                          ))}
                        </ol>

                        <p className="mb-6 text-sm text-main-color/75">{t("booking.required")}</p>
                        <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
                          <SectionTitle>{t("booking.visit")}</SectionTitle>
                          <SelectField
                            name="doctor"
                            label={t("booking.doctor")}
                            required
                            full
                            onChange={(e) => {
                              setFieldValue("doctor", e.target.value);
                              setFieldValue("appointment_time", "");
                              // Start on the first day this doctor works.
                              const first = availableDates(doctors.find((d) => String(d.id) === e.target.value))[0];
                              setFieldValue("appointment_date", first ? isoOf(first) : "");
                            }}
                          >
                            <option value="">{t("booking.selectDoctor")}</option>
                            {doctors.map((d) => (
                              <option key={d.id} value={d.id}>
                                {doctorName(d)} – {specialization(d.specialization)}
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
                              stack
                              onToggle={(key) => setFieldValue("visit_type", key)}
                            />
                          </Shell>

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
                          <TextAreaField name="message" label={t("booking.reason")} hint={values.visit_type === "other" ? t("booking.otherHint") : t("booking.optional")} />
                        </div>

                        {error && (
                          <p className="mb-0 mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700">
                            {error}
                          </p>
                        )}
                        {doc && (
                          <p className="mb-0 mt-6 rounded-xl bg-main-color px-4 py-3 text-sm leading-relaxed text-white lg:hidden" aria-live="polite">
                            <span className="font-semibold">{doctorName(doc)}</span>
                            {values.appointment_date && (
                              <>
                                {" · "}
                                {formatDate(values.appointment_date, { weekday: "short", day: "numeric", month: "short" })}
                                {values.appointment_time && ` · ${formatTime(`${values.appointment_time}:00`)}`}
                              </>
                            )}
                          </p>
                        )}
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="group mt-4 flex w-full items-center justify-center gap-3 rounded-[10px] bg-main-color px-8 lg:mt-6 text-sm font-semibold text-white transition-colors hover:bg-black disabled:opacity-60 sm:w-auto"
                          style={{ minHeight: 48 }}
                        >
                          {isSubmitting ? t("booking.busy") : t("booking.submit")}
                          {!isSubmitting && <ArrowIcon size={11} />}
                        </button>
                      </div>

                      {/* Summary of the visit, filled in as the patient chooses */}
                      <aside className="hidden bg-main-color p-6 text-white sm:p-10 lg:block" aria-live="polite">
                        <div className="lg:sticky lg:top-28">
                        <h2 className="mb-6 text-2xl text-white">{t("booking.summary")}</h2>
                        {!doc ? (
                          <p className="mb-0 text-sm text-white/75">{t("booking.summaryEmpty")}</p>
                        ) : (
                          <div className="flex flex-col gap-6">
                            <div className="flex items-center gap-4 rounded-xl bg-white/10 p-4">
                              {doc.profile_image ? (
                                <img src={doc.profile_image} alt="" className="h-14 w-14 rounded-full object-cover object-top" />
                              ) : (
                                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold-light font-display text-xl text-main-color">
                                  {(doc.full_name || "?").replace(/^dr\.?\s+/i, "").charAt(0).toUpperCase()}
                                </span>
                              )}
                              <div className="min-w-0">
                                <p className="mb-0 truncate font-display text-lg">{doctorName(doc)}</p>
                                <p className="mb-0 truncate text-sm text-white/75">{specialization(doc.specialization)}</p>
                              </div>
                            </div>
                            <dl className="m-0 grid gap-5">
                              <div>
                                <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-white/75">{t("booking.when")}</dt>
                                <dd className="m-0 mt-1 font-display text-lg">
                                  {values.appointment_date
                                    ? `${formatDate(values.appointment_date, { weekday: "short", day: "numeric", month: "long" })}${
                                        values.appointment_time ? ` · ${formatTime(`${values.appointment_time}:00`)}` : ""
                                      }`
                                    : "—"}
                                </dd>
                              </div>
                              {values.visit_type && (
                                <div>
                                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-white/75">{t("booking.forLabel")}</dt>
                                  <dd className="m-0 mt-1 font-display text-lg">{t(`booking.vt_${values.visit_type}`)}</dd>
                                </div>
                              )}
                              {clinic.slot_minutes && (
                                <div>
                                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-white/75">{t("booking.time")}</dt>
                                  <dd className="m-0 mt-1 font-display text-lg">{t("booking.minutes", { n: clinic.slot_minutes })}</dd>
                                </div>
                              )}
                            </dl>
                          </div>
                        )}
                        <p className="mb-0 mt-8 text-sm text-white/75">{t("booking.summaryFine")}</p>
                        </div>
                      </aside>
                    </Form>
                  );
                }}
              </Formik>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
