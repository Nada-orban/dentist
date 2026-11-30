import React, { useMemo, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { FaCheck, FaExclamationTriangle } from "react-icons/fa";
import API_URL from "../api/config";
import AuthLayout from "../../components/AuthLayout";
import ArrowIcon from "../../components/ArrowIcon";
import { PasswordField, apiErrorText } from "../../components/FormKit";
import { useT } from "../../i18n";

const resetUrl = `${API_URL}/api/register/reset-password/`;

const Panel = ({ icon: Icon, tone, title, children }) => (
  <div className="rounded-3xl bg-white p-8 text-center shadow-sm">
    <div
      className={`mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full ${
        tone === "good" ? "bg-primary-color/15 text-primary-color" : "bg-red-50 text-red-500"
      }`}
    >
      <Icon size={24} />
    </div>
    <h1 className="mb-2 text-3xl text-main-color">{title}</h1>
    {children}
  </div>
);

function ResetPassword() {
  const router = useRouter();
  const { t, isArabic } = useT();
  const { uid, token } = router.query;
  const [done, setDone] = useState(false);
  const [linkBroken, setLinkBroken] = useState(false);
  const [error, setError] = useState("");

  const validationSchema = useMemo(
    () =>
      Yup.object({
        password: Yup.string().min(8, t("auth.reset.errMin")).required(t("auth.reset.errReq")),
        confirm_password: Yup.string()
          .oneOf([Yup.ref("password")], t("auth.reset.errMatch"))
          .required(t("auth.reset.errRepeat")),
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [isArabic]
  );

  const handleSubmit = async (values, { setSubmitting, setErrors }) => {
    setError("");
    try {
      await axios.post(resetUrl, { uid, token, password: values.password });
      setDone(true);
    } catch (err) {
      const data = err.response?.data;
      if (err.response?.status === 400 && data?.password) {
        setErrors({ password: data.password.join(" ") });
      } else if (err.response?.status === 400 && data?.error) {
        setLinkBroken(true);
      } else {
        setError(apiErrorText(err, t("auth.serverDown")));
      }
      setSubmitting(false);
    }
  };

  const gold =
    "group inline-flex items-center gap-2 rounded-full bg-primary-color px-7 py-3 text-sm font-medium text-white no-underline transition-colors hover:bg-dark-primary-color";

  let content;
  if (done) {
    content = (
      <Panel icon={FaCheck} tone="good" title={t("auth.reset.doneTitle")}>
        <p className="mb-6 text-main-color/70">{t("auth.reset.doneText")}</p>
        <Link href="/register/signIn" className={gold}>
          {t("auth.reset.signIn")} <ArrowIcon size={11} />
        </Link>
      </Panel>
    );
  } else if (router.isReady && (!uid || !token || linkBroken)) {
    content = (
      <Panel icon={FaExclamationTriangle} tone="bad" title={t("auth.reset.brokenTitle")}>
        <p className="mb-6 text-main-color/70">{t("auth.reset.brokenText")}</p>
        <Link href="/register/forgotPassword" className={gold}>
          {t("auth.reset.newLink")} <ArrowIcon size={11} />
        </Link>
      </Panel>
    );
  } else {
    content = (
      <>
        <p className="eyebrow mb-3">{t("auth.reset.eyebrow")}</p>
        <h1 className="mb-2 text-4xl text-main-color">{t("auth.reset.title")}</h1>
        <p className="mb-8 text-main-color/60">{t("auth.reset.text")}</p>
        <div className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
          <Formik
            initialValues={{ password: "", confirm_password: "" }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting }) => (
              <Form noValidate className="space-y-5">
                <PasswordField
                  name="password"
                  label={t("auth.reset.newPassword")}
                  autoComplete="new-password"
                  hint={t("auth.reset.hint")}
                />
                <PasswordField name="confirm_password" label={t("auth.reset.repeat")} autoComplete="new-password" />
                {error && (
                  <p className="mb-0 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700">{error}</p>
                )}
                <button
                  type="submit"
                  disabled={isSubmitting || !router.isReady}
                  className="group flex w-full items-center justify-center gap-3 rounded-full bg-primary-color py-3 text-sm font-medium text-white transition-colors hover:bg-dark-primary-color disabled:opacity-60"
                >
                  {isSubmitting ? t("auth.reset.busy") : t("auth.reset.button")}
                  {!isSubmitting && <ArrowIcon size={11} />}
                </button>
              </Form>
            )}
          </Formik>
        </div>
      </>
    );
  }

  return (
    <AuthLayout>
      <Head>
        <title>{`${t("auth.reset.pageTitle")} | ${t("brand")}`}</title>
      </Head>
      {content}
    </AuthLayout>
  );
}

export default ResetPassword;
