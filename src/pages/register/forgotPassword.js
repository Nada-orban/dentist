import React, { useMemo, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { FaArrowLeft, FaEnvelopeOpenText } from "react-icons/fa";
import API_URL from "../api/config";
import AuthLayout from "../../components/AuthLayout";
import ArrowIcon from "../../components/ArrowIcon";
import { TextField, apiErrorText } from "../../components/FormKit";
import { useT } from "../../i18n";

const forgotUrl = `${API_URL}/api/register/forgot-password/`;

function ForgotPassword() {
  const { t, isArabic } = useT();
  const [sentTo, setSentTo] = useState("");
  const [error, setError] = useState("");

  const validationSchema = useMemo(
    () =>
      Yup.object({
        email: Yup.string()
          .trim()
          .email(t("auth.forgot.errEmail"))
          .required(t("auth.forgot.errEmailReq")),
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [isArabic]
  );

  const handleSubmit = async (values, { setSubmitting }) => {
    setError("");
    try {
      await axios.post(forgotUrl, { email: values.email.trim() });
      setSentTo(values.email.trim());
    } catch (err) {
      setError(
        err.response?.status === 429 ? t("auth.forgot.tooMany") : apiErrorText(err, t("auth.serverDown"))
      );
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout>
      <Head>
        <title>{`${t("auth.forgot.pageTitle")} | ${t("brand")}`}</title>
      </Head>

      {sentTo ? (
        <div className="rounded-3xl bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-primary-color/15 text-primary-color">
            <FaEnvelopeOpenText size={24} />
          </div>
          <h1 className="mb-2 text-3xl text-main-color">{t("auth.forgot.sentTitle")}</h1>
          <p className="mb-2 text-main-color/70">
            {t("auth.forgot.sentText", { email: "⁦" + sentTo + "⁩" })}
          </p>
          <p className="mb-6 text-sm text-main-color/50">{t("auth.forgot.sentHint")}</p>
          <Link
            href="/register/signIn"
            className="group inline-flex items-center gap-2 rounded-full bg-primary-color px-7 py-3 text-sm font-medium text-white no-underline transition-colors hover:bg-dark-primary-color"
          >
            {t("auth.forgot.back")} <ArrowIcon size={11} />
          </Link>
        </div>
      ) : (
        <>
          <p className="eyebrow mb-3">{t("auth.forgot.eyebrow")}</p>
          <h1 className="mb-2 text-4xl text-main-color">{t("auth.forgot.title")}</h1>
          <p className="mb-8 text-main-color/60">{t("auth.forgot.text")}</p>

          <div className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
            <Formik initialValues={{ email: "" }} validationSchema={validationSchema} onSubmit={handleSubmit}>
              {({ isSubmitting }) => (
                <Form noValidate className="space-y-5">
                  <TextField name="email" label={t("auth.forgot.email")} type="email" autoComplete="email" autoFocus dir="ltr" />
                  {error && (
                    <p className="mb-0 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700">{error}</p>
                  )}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group flex w-full items-center justify-center gap-3 rounded-full bg-primary-color py-3 text-sm font-medium text-white transition-colors hover:bg-dark-primary-color disabled:opacity-60"
                  >
                    {isSubmitting ? t("auth.forgot.busy") : t("auth.forgot.button")}
                    {!isSubmitting && <ArrowIcon size={11} />}
                  </button>
                </Form>
              )}
            </Formik>
          </div>

          <p className="mt-6 text-center text-sm">
            <Link
              href="/register/signIn"
              className="inline-flex items-center gap-2 text-main-color/70 no-underline hover:text-primary-color"
            >
              <FaArrowLeft size={10} className="rtl:rotate-180" /> {t("auth.forgot.back")}
            </Link>
          </p>
        </>
      )}
    </AuthLayout>
  );
}

export default ForgotPassword;
