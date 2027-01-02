"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import API_URL from "../pages/api/config";
import DoctorPublicCard from "./DoctorPublicCard";
import FeaturedDoctor from "./FeaturedDoctor";
import { E } from "./Editable";
import { splitDoctors } from "../data/clinic";
import { useT } from "../i18n";
import ArrowIcon from "./ArrowIcon";

const getDoctorsUrl = `${API_URL}/api/doctors/`;

// "Meet Our Doctors" section on the home page.
function Doctors() {
  const { t } = useT();
  const [doctors, setDoctors] = useState([]);
  // "loading" -> "ready" or "error": the section never silently disappears when the server is down.
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    axios
      .get(getDoctorsUrl)
      .then((res) => {
        setDoctors(res.data.filter((d) => d.is_active !== false));
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, []);

  const { featured, others } = splitDoctors(doctors);

  // One doctor in the clinic: show their profile alone, under a one-doctor heading.
  const solo = doctors.length === 1 ? doctors[0] : null;
  const lead = solo || featured;

  // Loaded fine but the clinic has not listed anyone yet: no empty section.
  if (status === "ready" && !doctors.length) return null;

  return (
    <section className="bg-white py-20">
      <div className="container mx-auto">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-3"><E k={solo ? "doctors.oneEyebrow" : "doctors.eyebrow"} /></p>
            <h2 className="mb-0 text-4xl">
              <E k={solo ? "doctors.oneTitleA" : "doctors.titleA"} />
              <span className="serif-em"><E k={solo ? "doctors.oneTitleB" : "doctors.titleB"} /></span>
            </h2>
          </div>
          {!solo && (
            <Link
              href="/doctors"
              className="group inline-flex items-center gap-2 text-sm font-medium text-primary-color no-underline hover:text-dark-primary-color"
            >
              {t("doctors.viewAll")}
              <ArrowIcon size={11} />
            </Link>
          )}
        </div>

        {status === "loading" && (
          <p role="status" className="py-12 text-center text-main-color/75">{t("doctors.loading")}</p>
        )}
        {status === "error" && (
          <p role="alert" className="py-12 text-center text-main-color/75">{t("doctors.error")}</p>
        )}
        {lead && (
          <div className={solo ? "" : "mb-10"}>
            <FeaturedDoctor doctor={lead} founder={!!featured} />
          </div>
        )}
        {!solo && featured && others.length > 0 && (
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-main-color/75">{t("doctors.alsoInClinic")}</p>
        )}
        <div className="flex flex-wrap justify-center gap-6">
          {(solo ? [] : others.slice(0, 3)).map((doctor) => (
            <div key={doctor.id} className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
              <DoctorPublicCard doctor={doctor} compact small={!!featured} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Doctors;
