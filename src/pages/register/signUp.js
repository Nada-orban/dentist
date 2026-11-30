import React, { useMemo, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import axios from "axios";
import API_URL from "../api/config";
import AuthLayout from "../../components/AuthLayout";
import ArrowIcon from "../../components/ArrowIcon";
import { TextField, PasswordField, apiErrorText } from "../../components/FormKit";
import { useT } from "../../i18n";

const signupUrl = `${API_URL}/api/register/signup/`;

const initialValues = {
  first_name: "",
  last_name: "",
  username: "",
  email: "",
  password: "",
  confirm_password: "",
};

const FIELD_NAMES = Object.keys(initialValues);

function SignUp() {
  const router = useRouter();
  const { t, isArabic } = useT();
  const [error, setError] = useState("");

  const validationSchema = useMemo(
    () =>
      Yup.object({
        first_name: Yup.string().trim().required(t("auth.signUp.errFirst")),
        last_name: Yup.string().trim().required(t("auth.signUp.errLast")),
        username: Yup.string()
          .trim()
          .min(3, t("auth.signUp.errUserMin"))
          .matches(/^[\w.@+-]+$/, t("auth.signUp.errUserChars"))
          .required(t("auth.signUp.errUserReq")),
        email: Yup.string().email(t("auth.signUp.errEmail")),
        password: Yup.string().min(8, t("auth.signUp.errPassMin")).required(t("auth.signUp.errPassReq")),
        confirm_password: Yup.string()
          .oneOf([Yup.ref("password")], t("auth.signUp.errMatch"))
          .required(t("auth.signUp.errRepeat")),
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [isArabic]
  );

  const handleSubmit = async (values, { setSubmitting, setErrors }) => {
    setError("");
    try {
      const res = await axios.post(signupUrl, {
        first_name: values.first_name.trim(),
        last_name: values.last_name.trim(),
        username: values.username.trim(),
        email: values.email.trim(),
        password: values.password,
      });
      // The new account is signed in straight away.
      localStorage.setItem("Token1", `Token ${res.data.token}`);
      localStorage.setItem("UserRole", res.data.role);
      localStorage.setItem("UserName", res.data.username);
      router.push("/");
    } catch (err) {
      const data = err.response?.data;
      if (err.response?.status === 400 && data && typeof data === "object" && !Array.isArray(data)) {
        // Show server messages next to the right box (e.g. "username already exists").
        const fieldErrors = {};
        Object.entries(data).forEach(([key, val]) => {
          if (FIELD_NAMES.includes(key)) fieldErrors[key] = Array.isArray(val) ? val.join(" ") : `${val}`;
        });
        if (Object.keys(fieldErrors).length) setErrors(fieldErrors);
        else setError(apiErrorText(err, t("auth.serverDown")));
      } else {
        setError(apiErrorText(err, t("auth.serverDown")));
      }
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout wide>
      <Head>
        <title>{`${t("auth.signUp.pageTitle")} | ${t("brand")}`}</title>
      </Head>
      <p className="eyebrow mb-2">{t("auth.signUp.eyebrow")}</p>
      <h1 className="mb-1 text-3xl text-main-color sm:text-4xl">{t("auth.signUp.title")}</h1>
      <p className="mb-5 text-sm text-main-color/60">{t("auth.signUp.text")}</p>

      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
          {({ isSubmitting }) => (
            <Form noValidate>
              <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                <TextField name="first_name" label={t("auth.signUp.firstName")} required autoComplete="given-name" />
                <TextField name="last_name" label={t("auth.signUp.lastName")} required autoComplete="family-name" />
                <TextField name="username" label={t("auth.username")} required autoComplete="username" dir="ltr" />
                <TextField
                  name="email"
                  label={t("auth.signUp.email")}
                  type="email"
                  autoComplete="email"
                  dir="ltr"
                />
                <PasswordField
                  name="password"
                  label={t("auth.password")}
                  required
                  autoComplete="new-password"
                  placeholder={t("auth.signUp.passwordHint")}
                />
                <PasswordField
                  name="confirm_password"
                  label={t("auth.signUp.repeat")}
                  required
                  autoComplete="new-password"
                />
              </div>
              {error && (
                <p className="mb-0 mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={isSubmitting}
                className="group mt-5 flex w-full items-center justify-center gap-3 rounded-full bg-primary-color py-3 text-sm font-medium text-white transition-colors hover:bg-dark-primary-color disabled:opacity-60"
              >
                {isSubmitting ? t("auth.signUp.busy") : t("auth.signUp.button")}
                {!isSubmitting && <ArrowIcon size={11} />}
              </button>
            </Form>
          )}
        </Formik>
      </div>

      <p className="mb-0 mt-4 text-center text-sm text-main-color/70">
        {t("auth.signUp.haveAccount")}{" "}
        <Link href="/register/signIn" className="font-medium text-primary-color no-underline hover:underline">
          {t("auth.signUp.signIn")}
        </Link>
      </p>
    </AuthLayout>
  );
}

export default SignUp;
