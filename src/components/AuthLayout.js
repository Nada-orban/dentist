// Shared frame for the sign in and sign up pages: photo on one side, form on the other.
import React from "react";
import Link from "next/link";
import { FaArrowLeft, FaCheck } from "react-icons/fa";
import { useT } from "../i18n";
import LanguageSwitcher from "./LanguageSwitcher";

export default function AuthLayout({ children, wide = false }) {
  const { t } = useT();
  const perks = t("auth.perks");

  return (
    <div className="min-h-screen bg-cream lg:grid lg:grid-cols-2">
      <aside className="relative hidden overflow-hidden bg-main-color text-white lg:flex lg:flex-col lg:justify-between lg:p-12">
        <img
          src="/images/hero-chair.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-[70%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-main-color via-main-color/80 to-main-color/50" />

        <Link href="/" className="relative z-10 inline-block">
          <img src="/logo-light.png" alt={t("brand")} className="h-24 w-auto" />
        </Link>

        <div className="relative z-10 max-w-md">
          <p className="mb-4 text-[11px] uppercase tracking-[0.3em] text-white/70">{t("brand")}</p>
          <h2 className="mb-6 text-4xl leading-tight text-white">
            {t("hero.titleA")}
            <span className="serif-em">{t("hero.titleB")}</span>
          </h2>
          <ul className="m-0 list-none space-y-3 p-0">
            {perks.map((perk) => (
              <li key={perk} className="flex items-center gap-3 text-sm text-white/85">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-color text-[10px] text-white">
                  <FaCheck />
                </span>
                {perk}
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <main className="flex min-h-screen flex-col">
        <div className="flex items-center justify-between gap-4 px-6 py-4 sm:px-10">
          <Link href="/" className="lg:hidden">
            <img src="/logo-dark-text.png" alt={t("brand")} className="h-8 w-auto" />
          </Link>
          <div className="ms-auto flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-main-color/70 no-underline transition-colors hover:text-primary-color"
            >
              <FaArrowLeft size={11} className="rtl:rotate-180" /> {t("auth.backToWebsite")}
            </Link>
            <LanguageSwitcher tone="light" />
          </div>
        </div>
        <div className="flex flex-1 items-center justify-center px-6 pb-8 pt-0 sm:px-10">
          <div className={`w-full ${wide ? "max-w-xl" : "max-w-md"}`}>{children}</div>
        </div>
      </main>
    </div>
  );
}
