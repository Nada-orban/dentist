// The main doctor: a green panel with the profile, and the photo beside it (above it on small screens). Used on the home page and /doctors.
import React from "react";
import Link from "next/link";
import { FaRegClock } from "react-icons/fa";
import { DAYS_SHORT } from "../utils/dashboard";
import { useT } from "../i18n";
import ArrowIcon from "./ArrowIcon";
import { GOOGLE_REVIEWS, PHONE } from "../data/clinic";
import PhoneChoice from "./PhoneChoice";

// The clinic week starts on Saturday.
const WEEK = [...DAYS_SHORT.slice(5), ...DAYS_SHORT.slice(0, 5)];

const FeaturedDoctor = ({ doctor, founder = false, eyebrow, clampBio = true }) => {
  const { t, formatTime, specialization } = useT();
  const name = (doctor.full_name || "").replace(/^dr\.?\s+/i, "");
  const fullName = t("doctors.namePrefix", { name });
  const days = WEEK.filter(({ key }) => (doctor.available_days || []).includes(key));
  const hours = doctor.start_time && doctor.end_time ? `${formatTime(doctor.start_time)} – ${formatTime(doctor.end_time)}` : "";
  const years = doctor.experience_years > 0 ? doctor.experience_years : null;
  const subtitle = [specialization(doctor.specialization), founder && t("doctors.founder")].filter(Boolean).join(" · ");
  const { rating, count } = GOOGLE_REVIEWS;
  const big = "m-0 font-display text-2xl font-normal leading-tight text-white";
  const small = "m-0 mt-1 text-xs text-white/75";

  return (
    <article className="grid overflow-hidden rounded-2xl bg-main-color text-white lg:grid-cols-2">
      <div className="relative min-h-[24rem] bg-[#E6E3DD] lg:order-last lg:min-h-[38rem]">
        {doctor.profile_image ? (
          <img src={doctor.profile_image} alt={fullName} className="absolute inset-0 h-full w-full object-cover object-top" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center font-display text-9xl text-primary-color">
            {name.charAt(0)}
          </div>
        )}
      </div>

      <div className="flex flex-col justify-center p-7 sm:p-12">
        {eyebrow && <p className="eyebrow mb-3 !text-gold-light">{eyebrow}</p>}
        <h3 className="mb-4 font-display text-4xl font-normal leading-tight text-white sm:text-5xl">{fullName}</h3>
        <p className="mb-0 text-sm font-bold capitalize text-white">{subtitle}</p>

        {doctor.bio && (
          <p className={`mb-0 mt-5 max-w-xl leading-relaxed text-white/85 ${clampBio ? "line-clamp-4" : ""}`}>{doctor.bio}</p>
        )}
        {clampBio && doctor.bio && doctor.bio.length > 200 && (
          <Link href="/doctors" className="mt-2 inline-flex w-fit text-sm font-medium text-gold-light no-underline hover:underline">
            {t("doctors.readFull")}
          </Link>
        )}

        <dl className="m-0 mt-7 flex flex-wrap gap-x-10 gap-y-5 border-t border-white/20 pt-6">
          {rating && (
            <div>
              <dt className={big}>{rating} ★</dt>
              <dd className={small}>{count ? t("stories.reviewCount", { n: count }) : ""}</dd>
            </div>
          )}
          {years && (
            <div>
              <dt className={big}>{years}+</dt>
              <dd className={small}>{t("doctors.yearsLabel")}</dd>
            </div>
          )}
          {(days.length > 0 || hours) && (
            <div>
              <dt className="m-0 text-base font-semibold leading-8">{days.map(({ key }) => t(`daysShort.${key}`)).join(" · ")}</dt>
              <dd className={small}>{[t("doctors.clinicDays"), hours].filter(Boolean).join(" · ")}</dd>
            </div>
          )}
        </dl>

        <Link
          href="/booking"
          className="group mt-8 inline-flex w-fit items-center gap-4 rounded-full border border-solid border-gold-light py-1.5 pe-1.5 ps-6 text-xs font-bold uppercase tracking-wide text-white no-underline transition-colors hover:bg-white/10 hover:text-white"
        >
          {t("doctors.bookWith", { name: fullName })}
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold-light text-main-color">
            <ArrowIcon size={13} />
          </span>
        </Link>
        <p className="mb-0 mt-3 text-sm text-white/85">
          {t("doctors.orCall")}{" "}
          <PhoneChoice phone={PHONE} className="text-white underline-offset-4 hover:text-gold-light">
            <span className="ltr-text">{PHONE}</span>
          </PhoneChoice>
        </p>
      </div>
    </article>
  );
};

export default FeaturedDoctor;
