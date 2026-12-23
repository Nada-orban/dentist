// A doctor card for visitors (no staff buttons). Used on the home page and /doctors.
import React from "react";
import Link from "next/link";
import { FaRegClock } from "react-icons/fa";
import { DAYS_SHORT } from "../utils/dashboard";
import { useT } from "../i18n";
import ArrowIcon from "./ArrowIcon";

const DoctorPublicCard = ({ doctor, compact = false, small = false }) => {
  const { t, formatTime, experience, specialization } = useT();
  const days = DAYS_SHORT.filter((d) => (doctor.available_days || []).includes(d.key));
  const name = (doctor.full_name || "").replace(/^dr\.?\s+/i, "");
  const fullName = t("doctors.namePrefix", { name });

  const dayChips = days.length > 0 && (
    <div className="flex flex-wrap gap-1.5" aria-label={t("doctors.workingDays")}>
      {days.map(({ key }) => (
        <span key={key} className="rounded-full bg-main-color px-3 py-1 text-xs text-white">
          {t(`daysShort.${key}`)}
        </span>
      ))}
    </div>
  );

  // Small: photo beside the text, used for the rest of the team under the featured doctor.
  if (small) {
    return (
      <article className="group flex h-full overflow-hidden rounded-3xl bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg">
        <div className="relative w-28 shrink-0 overflow-hidden bg-cream sm:w-32">
          {doctor.profile_image ? (
            <img src={doctor.profile_image} alt={fullName} className="absolute inset-0 h-full w-full object-cover object-top" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center font-display text-5xl text-primary-color">
              {name.charAt(0)}
            </div>
          )}
        </div>
        <div className="flex min-w-0 flex-1 flex-col justify-center p-4 sm:p-5">
          <p className="eyebrow mb-1 capitalize !text-[11px]">{specialization(doctor.specialization)}</p>
          <h3 className="mb-0 font-display text-xl leading-snug text-main-color">{fullName}</h3>
          {doctor.experience_years > 0 && (
            <p className="mb-0 mt-1 text-sm text-main-color/75">{experience(doctor.experience_years)}</p>
          )}
          {dayChips && <div className="mt-2">{dayChips}</div>}
          <Link
            href="/booking"
            className="group/btn mt-3 inline-flex w-fit items-center gap-2 text-sm font-medium text-primary-color no-underline hover:text-dark-primary-color"
          >
            {t("doctors.book")}
            <ArrowIcon size={11} slide="group-hover/btn:translate-x-1 rtl:group-hover/btn:-translate-x-1" />
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl">
      <div className="relative aspect-[4/5] overflow-hidden bg-cream">
        {doctor.profile_image ? (
          <img
            src={doctor.profile_image}
            alt={fullName}
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center font-display text-8xl text-primary-color">
            {name.charAt(0)}
          </div>
        )}
        {doctor.experience_years > 0 && (
          <span className="absolute start-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-main-color shadow-sm backdrop-blur-sm">
            {experience(doctor.experience_years)}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="eyebrow mb-1 capitalize">{specialization(doctor.specialization)}</p>
        <h3 className="mb-0 font-display text-2xl text-main-color">{fullName}</h3>

        {!compact && doctor.bio && (
          <p className="mb-0 mt-3 line-clamp-3 text-sm leading-relaxed text-main-color/80">{doctor.bio}</p>
        )}

        {compact && dayChips && <div className="mt-4">{dayChips}</div>}

        {!compact && (
          <div className="mt-4 space-y-3">
            {dayChips}
            {doctor.start_time && doctor.end_time && (
              <p className="mb-0 flex items-center gap-2 text-sm text-main-color/80">
                <FaRegClock className="text-primary-color" size={12} />
                <span>
                  {formatTime(doctor.start_time)} – {formatTime(doctor.end_time)}
                </span>
              </p>
            )}
          </div>
        )}

        <Link
          href="/booking"
          className="group/btn mt-6 inline-flex w-fit items-center gap-2 text-sm font-medium text-primary-color no-underline hover:text-dark-primary-color"
        >
          {t("doctors.book")}
          <ArrowIcon size={11} slide="group-hover/btn:translate-x-1 rtl:group-hover/btn:-translate-x-1" />
        </Link>
      </div>
    </article>
  );
};

export default DoctorPublicCard;
