// The owner doctor, shown big at the top of the home page section and the doctors page.
// tone="dark": dark card (home page). tone="light": white card with the bio and the working days (doctors page).
import React from "react";
import Link from "next/link";
import { FaRegClock } from "react-icons/fa";
import { DAYS_SHORT } from "../utils/dashboard";
import { useT } from "../i18n";
import ArrowIcon from "./ArrowIcon";

const FeaturedDoctor = ({ doctor, tone = "dark", showDays = false, clampBio = true }) => {
  const { t, formatTime, specialization } = useT();
  const dark = tone === "dark";
  const name = (doctor.full_name || "").replace(/^dr\.?\s+/i, "");
  const fullName = t("doctors.namePrefix", { name });
  const days = DAYS_SHORT.filter((d) => (doctor.available_days || []).includes(d.key));
  const hours = doctor.start_time && doctor.end_time ? `${formatTime(doctor.start_time)} – ${formatTime(doctor.end_time)}` : "";
  const years = doctor.experience_years > 0 ? doctor.experience_years : null;

  return (
    <article
      className={`grid overflow-hidden rounded-[1.75rem] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] ${
        dark ? "bg-main-color text-white" : "bg-white text-main-color shadow-sm"
      }`}
    >
      <div className="relative min-h-[20rem] bg-[#E9E3D3] lg:min-h-[30rem]">
        {doctor.profile_image ? (
          <img
            src={doctor.profile_image}
            alt={fullName}
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center font-display text-9xl text-primary-color">
            {name.charAt(0)}
          </div>
        )}
        <span className="absolute bottom-5 start-5 rounded-full bg-gold-light px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-main-color">
          {t("doctors.founder")}
        </span>
      </div>

      <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
        <p className={`eyebrow mb-3 ${dark ? "!text-gold-light" : ""}`}>{specialization(doctor.specialization)}</p>
        <h3 className={`mb-1 font-display text-4xl leading-tight sm:text-5xl ${dark ? "text-white" : "text-main-color"}`}>
          {fullName}
        </h3>

        {doctor.bio && (
          <p className={`mb-0 mt-5 max-w-xl leading-relaxed ${dark ? "text-white/85" : "text-main-color/80"} ${clampBio ? "line-clamp-4" : ""}`}>
            {doctor.bio}
          </p>
        )}
        {clampBio && doctor.bio && doctor.bio.length > 200 && (
          <Link
            href="/doctors"
            className="mt-2 inline-flex w-fit text-sm font-medium text-gold-light no-underline hover:underline"
          >
            {t("doctors.readFull")}
          </Link>
        )}

        {years && (
          <dl className={`m-0 mt-7 border-t pt-6 ${dark ? "border-white/15" : "border-main-color/10"}`}>
            <dt className={`font-display text-4xl font-normal leading-none ${dark ? "text-white" : "text-main-color"}`}>{years}+</dt>
            <dd className={`m-0 mt-1 text-sm ${dark ? "text-white/80" : "text-main-color/75"}`}>{t("doctors.yearsLabel")}</dd>
          </dl>
        )}

        {/* Days and hours share one pill style, so the font and size match. */}
        {showDays && days.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2" aria-label={t("doctors.workingDays")}>
            {days.map(({ key }) => (
              <span key={key} className={`min-w-[3.5rem] rounded-full px-4 py-1.5 text-center text-sm font-medium ${dark ? "bg-white/10 text-white" : "bg-main-color text-white"}`}>
                {t(`daysShort.${key}`)}
              </span>
            ))}
          </div>
        )}

        {hours && (
          <p className="mb-0 mt-2 flex" aria-label={t("doctors.workingHours")}>
            <span className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium ${dark ? "bg-white/10 text-white" : "bg-main-color text-white"}`}>
              <FaRegClock className="text-gold-light" size={13} />
              {hours}
            </span>
          </p>
        )}

        <Link
          href="/booking"
          className="group mt-8 inline-flex w-fit items-center gap-3 rounded-full bg-primary-color px-7 py-3 text-sm font-medium text-white no-underline transition-colors hover:bg-dark-primary-color"
        >
          {t("doctors.bookWith", { name: fullName })}
          <ArrowIcon />
        </Link>
      </div>
    </article>
  );
};

export default FeaturedDoctor;
