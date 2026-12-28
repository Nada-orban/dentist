import React, { useMemo, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import axios from "axios";
import API_URL from "../api/config";
import AuthLayout from "../../components/AuthLayout";
import GoogleSignIn from "../../components/GoogleSignIn";
import ArrowIcon from "../../components/ArrowIcon";
import { TextField, PasswordField, apiErrorText } from "../../components/FormKit";
import { useT } from "../../i18n";

const signinUrl = `${API_URL}/api/register/signin/`;
const googleUrl = `${API_URL}/api/register/google/`;

function SignIn() {
  const router = useRouter();
  const { t, isArabic } = useT();
  const [error, setError] = useState("");

  const validationSchema = useMemo(
    () =>
      Yup.object({
        username: Yup.string().trim().required(t("auth.signIn.errUsername")),
        password: Yup.string().required(t("auth.signIn.errPassword")),
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [isArabic]
  );

  const signedIn = (data) => {
    localStorage.setItem("Token1", `Token ${data.token}`);
    localStorage.setItem("UserRole", data.role);
    localStorage.setItem("UserName", data.username);
    // Doctors and admins go to the dashboard, everyone else to the website.
    const staff = data.role === "admin" || data.role === "doctor";
    // The staff dashboard is English only, so staff always land on its English address.
    if (staff) router.push("/dashboard", undefined, { locale: "en" });
    else router.push("/");
  };

  const handleGoogle = async (credential) => {
    setError("");
    try {
      const res = await axios.post(googleUrl, { credential });
      signedIn(res.data);
    } catch (err) {
      const code = err.response?.data?.code;
      setError(
        code === "google_use_password"
          ? t("auth.signIn.googleUsePassword")
          : code
            ? t("auth.signIn.googleFailed")
            : apiErrorText(err, t("auth.serverDown"))
      );
    }
  };

  const handleSubmit = async (values, { setSubmitting }) => {
    setError("");
    try {
      const res = await axios.post(signinUrl, {
        username: values.username.trim(),
        password: values.password,
      });
      signedIn(res.data);
    } catch (err) {
      setError(
        err.response?.status === 400 ? t("auth.signIn.wrong") : apiErrorText(err, t("auth.serverDown"))
      );
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout>
      <Head>
        <title>{`${t("auth.signIn.pageTitle")} | ${t("brand")}`}</title>
      </Head>
      <p className="eyebrow mb-3">{t("auth.signIn.eyebrow")}</p>
      <h1 className="mb-2 text-4xl text-main-color">{t("auth.signIn.title")}</h1>
      <p className="mb-8 text-main-color/75">{t("auth.signIn.text")}</p>

      <div className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
        <Formik initialValues={{ username: "", password: "" }} validationSchema={validationSchema} onSubmit={handleSubmit}>
          {({ isSubmitting }) => (
            <Form noValidate className="space-y-5">
              <TextField name="username" label={t("auth.username")} autoComplete="username" autoFocus dir="ltr" />
              <PasswordField name="password" label={t("auth.password")} autoComplete="current-password" />
              <div className="-mt-3 text-end">
                <Link
                  href="/register/forgotPassword"
                  className="text-sm text-main-color/75 no-underline hover:text-primary-color"
                >
                  {t("auth.signIn.forgot")}
                </Link>
              </div>
              {error && (
                <p className="mb-0 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700">{error}</p>
              )}
              <button
                type="submit"
                disabled={isSubmitting}
                className="group flex w-full items-center justify-center gap-3 rounded-full bg-primary-color py-3 text-sm font-medium text-white transition-colors hover:bg-dark-primary-color disabled:opacity-60"
              >
                {isSubmitting ? t("auth.signIn.busy") : t("auth.signIn.button")}
                {!isSubmitting && <ArrowIcon size={11} />}
              </button>
            </Form>
          )}
        </Formik>
        <GoogleSignIn onCredential={handleGoogle} />
      </div>

      <p className="mt-6 text-center text-sm text-main-color/80">
        {t("auth.signIn.noAccount")}{" "}
        <Link href="/register/signUp" className="font-medium text-primary-color no-underline hover:underline">
          {t("auth.signIn.createOne")}
        </Link>
      </p>
    </AuthLayout>
  );
}

export default SignIn;
