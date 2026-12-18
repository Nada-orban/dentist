import React, { useEffect, useState } from "react";
import Head from "next/head";
import axios from "axios";
import API_URL from "../api/config";
import DoctorPublicCard from "../../components/DoctorPublicCard";
import FeaturedDoctor from "../../components/FeaturedDoctor";
import { splitDoctors } from "../../data/clinic";
import { useT } from "../../i18n";

const getDoctorsUrl = `${API_URL}/api/doctors/`;

// Public page for visitors. Staff manage doctors from the dashboard (Dashboard > Doctors).
export default function DoctorsPage() {
  const { t } = useT();
  const [doctors, setDoctors] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error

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

  return (
    <>
      <Head>
        <title>{`${t("nav.ourDoctors")} | ${t("brand")}`}</title>
      </Head>

      <section className="border-b border-main-color/10 bg-white pb-12 pt-32">
        <div className="container mx-auto">
          <p className="eyebrow mb-4">{t("doctors.eyebrow")}</p>
          <h1 className="max-w-2xl text-4xl text-main-color md:text-5xl">
            {t("doctors.titleA")}
            <span className="serif-em">{t("doctors.titleB")}</span>
          </h1>
          <p className="mt-5 max-w-xl leading-relaxed text-main-color/80">{t("doctors.intro")}</p>
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="container mx-auto">
          {status === "loading" && <p className="py-16 text-center text-main-color/75">{t("doctors.loading")}</p>}
          {status === "error" && <p className="py-16 text-center text-main-color/75">{t("doctors.error")}</p>}
          {status === "ready" && doctors.length === 0 && (
            <p className="py-16 text-center text-main-color/75">{t("doctors.empty")}</p>
          )}
          {status === "ready" && doctors.length > 0 && (
            <>
              {featured && (
                <div className="mb-12">
                  <FeaturedDoctor doctor={featured} tone="dark" showDays clampBio={false} />
                </div>
              )}
              {featured && others.length > 0 && (
                <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-main-color/75">{t("doctors.restOfTeam")}</p>
              )}
              <div className="flex flex-wrap justify-center gap-6">
              {others.map((doctor) => (
                <div key={doctor.id} className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
                  <DoctorPublicCard doctor={doctor} small={!!featured} />
                </div>
              ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
