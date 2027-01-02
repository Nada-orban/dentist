import React, { useMemo, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { FaPhoneAlt, FaMapMarkerAlt, FaRegCalendarAlt, FaRegClock, FaEnvelope, FaCheck } from "react-icons/fa";
import API_URL from "../api/config";
import { PHONE, ADDRESS, ADDRESS_AR, MAPS_LINK } from "../../data/clinic";
import { useClinicSettings } from "../../utils/clinicSettings";
import { TextField, TextAreaField, apiErrorText } from "../../components/FormKit";
import ArrowIcon from "../../components/ArrowIcon";
import { EditClinicInfo } from "../../components/Editable";
import { useT } from "../../i18n";
import PhoneChoice from "../../components/PhoneChoice";

const contactUrl = `${API_URL}/api/contact/`;

const initialValues = { full_name: "", email: "", phone: "", message: "", website: "" };

const InfoCard = ({ icon: Icon, title, children }) => (
  <div className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm">
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-color/10 text-primary-color">
      <Icon size={18} />
    </div>
    <div className="min-w-0">
      <p className="eyebrow mb-1">{title}</p>
      {children}
    </div>
  </div>
);

export default function ContactPage() {
  const { t, isArabic } = useT();
  const { settings: clinic } = useClinicSettings();
  const phone = clinic.clinic_phone || PHONE;
  const address = clinic.clinic_address || (isArabic ? ADDRESS_AR : ADDRESS);
  const mapsLink = clinic.clinic_address
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinic.clinic_address)}`
    : MAPS_LINK;
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  // The error messages depend on the language, so the rules are built here, not at the top of the file.
  const validationSchema = useMemo(
    () =>
      Yup.object({
        full_name: Yup.string().trim().min(2, t("contact.errName")).required(t("contact.errNameReq")),
        email: Yup.string().email(t("contact.errEmail")),
        phone: Yup.string(),
        message: Yup.string().trim().min(10, t("contact.errMsgShort")).required(t("contact.errMsgReq")),
      }).test("contact-way", "", function (values) {
        // Need at least one way to reply.
        if (values.email || values.phone) return true;
        return this.createError({ path: "email", message: t("contact.errReply") });
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [isArabic]
  );

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    setError("");
    try {
      await axios.post(contactUrl, {
        full_name: values.full_name.trim(),
        email: values.email.trim() || null,
        phone: values.phone.trim(),
        message: values.message.trim(),
        website: values.website, // hidden spam-trap box, always empty for real people
      });
      resetForm();
      setSent(true);
    } catch (err) {
      setError(err.response?.status === 429 ? t("contact.tooMany") : apiErrorText(err, t("auth.serverDown")));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Head>
        <title>{`${t("contact.pageTitle")} | ${t("brand")}`}</title>
      </Head>

      <section className="border-b border-main-color/10 bg-white pb-12 pt-32">
        <div className="container mx-auto">
          <p className="eyebrow mb-4">{t("contact.eyebrow")}</p>
          <h1 className="max-w-2xl text-4xl text-main-color md:text-5xl">
            {t("contact.titleA")}
            <span className="serif-em">{t("contact.titleB")}</span>
          </h1>
          <p className="mt-5 max-w-xl leading-relaxed text-main-color/80">{t("contact.text")}</p>
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="container mx-auto grid grid-cols-1 gap-10 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-2">
            <InfoCard icon={FaPhoneAlt} title={t("contact.callUs")}>
              <PhoneChoice phone={phone} className="font-display text-2xl text-main-color no-underline hover:text-primary-color">
                <span className="ltr-text">{phone}</span>
              </PhoneChoice>
            </InfoCard>

            <InfoCard icon={FaMapMarkerAlt} title={t("contact.visitUs")}>
              <EditClinicInfo settings={clinic} className="mb-2" />
              <p className="mb-2 leading-relaxed text-main-color/80">{address}</p>
              <a
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-sm text-primary-color no-underline hover:underline"
              >
                {t("contact.directions")} <ArrowIcon size={10} />
              </a>
            </InfoCard>

            {clinic.clinic_email && (
              <InfoCard icon={FaEnvelope} title={isArabic ? "البريد الإلكتروني" : "Email"}>
                <a href={`mailto:${clinic.clinic_email}`} className="break-all text-main-color no-underline hover:text-primary-color">
                  {clinic.clinic_email}
                </a>
              </InfoCard>
            )}

            {clinic.opening_hours && (
              <InfoCard icon={FaRegClock} title={isArabic ? "ساعات العمل" : "Opening hours"}>
                <p className="mb-0 whitespace-pre-line leading-relaxed text-main-color/80">{clinic.opening_hours}</p>
              </InfoCard>
            )}

            <InfoCard icon={FaRegCalendarAlt} title={t("contact.readyTitle")}>
              <p className="mb-3 text-main-color/80">{t("contact.readyText")}</p>
              <Link
                href="/booking"
                className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-main-color px-5 py-2 text-sm font-medium text-white no-underline transition-colors hover:bg-dark-primary-color"
              >
                {t("contact.bookOnline")} <ArrowIcon size={10} />
              </Link>
            </InfoCard>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm sm:p-8 lg:col-span-3">
            {sent ? (
              <div className="flex min-h-[22rem] flex-col items-center justify-center text-center">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-primary-color/15 text-primary-color">
                  <FaCheck size={24} />
                </div>
                <h2 className="mb-2 text-3xl text-main-color">{t("contact.sentTitle")}</h2>
                <p className="mb-6 max-w-sm text-main-color/80">{t("contact.sentText")}</p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="rounded-full border border-main-color/20 px-6 py-2.5 text-sm text-main-color transition-colors hover:bg-cream"
                >
                  {t("contact.sendAnother")}
                </button>
              </div>
            ) : (
              <>
                <h2 className="mb-1 text-3xl text-main-color">{t("contact.formTitle")}</h2>
                <p className="mb-6 text-sm text-main-color/75">{t("contact.required")}</p>
                <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
                  {({ isSubmitting }) => (
                    <Form noValidate>
                      <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
                        <TextField name="full_name" label={t("contact.name")} required full autoComplete="name" />
                        <TextField name="email" label={t("contact.email")} type="email" autoComplete="email" dir="ltr" />
                        <TextField name="phone" label={t("contact.phone")} type="tel" autoComplete="tel" dir="ltr" />
                        <TextAreaField name="message" label={t("contact.message")} required rows={5} />
                        {/* Spam trap: hidden from people, bots fill it in. */}
                        <div className="hidden" aria-hidden="true">
                          <TextField name="website" label="Website" tabIndex={-1} autoComplete="off" />
                        </div>
                      </div>
                      <p className="mb-0 mt-3 text-xs text-main-color/75">{t("contact.replyHint")}</p>
                      {error && (
                        <p className="mb-0 mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700">
                          {error}
                        </p>
                      )}
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group mt-6 inline-flex items-center gap-3 rounded-full bg-primary-color px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-dark-primary-color disabled:opacity-60"
                      >
                        {isSubmitting ? t("contact.sending") : t("contact.send")}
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
