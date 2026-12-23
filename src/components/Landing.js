"use client";
import React from "react";
import Link from "next/link";
import { FaPhoneAlt, FaTooth, FaUserMd, FaRegHeart, FaRegSmile, FaRegClock } from "react-icons/fa";
import { useT } from "../i18n";
import { PHONE } from "../data/clinic";
import { useClinicSettings } from "../utils/clinicSettings";
import ArrowIcon from "./ArrowIcon";
import { E } from "./Editable";

const features = [
  { icon: FaTooth, key: "tech" },
  { icon: FaUserMd, key: "team" },
  { icon: FaRegHeart, key: "personal" },
  { icon: FaRegSmile, key: "comfort" },
];

function Landing() {
  const { t } = useT();
  const { settings: clinic } = useClinicSettings();
  const phone = clinic.clinic_phone || PHONE;
  const hours = clinic.opening_hours;
  return (
    <>
      <section className="relative min-h-[100vh] flex items-center overflow-hidden bg-main-color ">
        {/* the photo is mirrored for Arabic, so the chair stays on the side away from the text */}
        <img
          src="/images/hero-chair.jpg"
          alt={t("hero.imageAlt")}
          className="absolute inset-0 w-full h-full object-cover object-[70%_center] rtl:-scale-x-100"
        />
        <div className="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-main-color/90 via-main-color/60 to-transparent" />

        <div className="relative z-10 container mx-auto px-6 pt-40 pb-20">
          <p className="eyebrow mb-6 !text-gold-light"><E k="hero.eyebrow" /></p>
          <h1 className="text-white text-4xl md:text-6xl leading-tight max-w-2xl">
            <E k="hero.titleA" />
            <span className="serif-em"><E k="hero.titleB" /></span>
          </h1>
          <p className="text-white mt-6 max-w-md leading-relaxed"><E k="hero.text" /></p>
          <div className="flex flex-wrap items-center gap-4 mt-10">
            <Link
              href="/booking"
              className="group inline-flex items-center gap-3 bg-primary-color hover:bg-dark-primary-color text-white no-underline rounded-full px-7 py-3 text-sm font-medium transition-colors"
            >
              {t("common.bookAppointment")}
              <ArrowIcon />
            </Link>
            <a
              href={`tel:${phone}`}
              className="inline-flex items-center gap-3 text-white no-underline border border-white/50 hover:bg-white/10 rounded-full px-6 py-3 text-sm transition-colors"
            >
              <FaPhoneAlt className="text-xs" /> <span className="ltr-text">{phone}</span>
            </a>
          </div>
          <ul className="m-0 mt-10 flex list-none flex-col gap-2 p-0 text-sm text-white/90">
            {hours && (
              <li className="flex items-center gap-3">
                <FaRegClock className="shrink-0 text-gold-light" /> {hours}
              </li>
            )}
          </ul>
        </div>
      </section>

      <section className="bg-cream border-b border-main-color/10">
        <div className="container mx-auto px-6 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(({ icon: Icon, key }) => (
            <div key={key} className="flex items-start gap-3">
              <Icon className="text-primary-color text-2xl mt-1 shrink-0" />
              <div>
                <p className="font-semibold text-sm mb-0"><E k={`features.${key}.title`} /></p>
                <p className="text-sm text-main-color/75 mb-0"><E k={`features.${key}.text`} /></p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Landing;
