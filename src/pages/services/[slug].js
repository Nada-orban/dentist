import Link from "next/link";
import Head from "next/head";
import { FaCheck, FaPhoneAlt } from "react-icons/fa";
import { services, getService, serviceImages } from "../../data/services";
import { useServices } from "../../utils/siteContent";
import { EditService } from "../../components/Editable";
import { PHONE } from "../../data/clinic";
import { useClinicSettings } from "../../utils/clinicSettings";
import { useT } from "../../i18n";
import ArrowIcon from "../../components/ArrowIcon";
import PhoneChoice from "../../components/PhoneChoice";

// One page per service, in every language.
export async function getStaticPaths({ locales }) {
  return {
    paths: services.flatMap((s) => locales.map((locale) => ({ params: { slug: s.slug }, locale }))),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  return { props: { slug: params.slug } };
}

export default function ServicePage({ slug }) {
  const { t, locale } = useT();
  const { settings: clinic } = useClinicSettings();
  const phone = clinic.clinic_phone || PHONE;
  const all = useServices();
  const service = all.find((s) => s.slug === slug);
  const others = all.filter((s) => s.slug !== slug);

  return (
    <>
      <Head>
        <title>{`${service.title} | ${t("brand")}`}</title>
        <meta name="description" content={service.summary} />
      </Head>

      <section className="bg-white pt-32 pb-14 border-b border-main-color/10">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="eyebrow mb-4">
              <Link href="/services" className="text-primary-color no-underline hover:underline">
                {t("servicePage.services")}
              </Link>{" "}
              · {service.title}
            </p>
            <h1 className="text-4xl md:text-5xl text-main-color">
              {service.title} <EditService service={service} images={serviceImages} />
            </h1>
            <p className="text-main-color/80 mt-5 max-w-xl leading-relaxed">{service.summary}</p>
            <Link
              href="/booking"
              className="group inline-flex items-center gap-3 mt-8 bg-primary-color hover:bg-dark-primary-color text-white no-underline rounded-full px-7 py-3 text-sm font-medium transition-colors"
            >
              {t("common.bookAppointment")}
              <ArrowIcon />
            </Link>
          </div>
          <img
            src={encodeURI(service.image)}
            alt={service.title}
            className="w-full h-64 md:h-80 object-cover rounded-2xl shadow-lg"
          />
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-14">
            <div>
              <p className="eyebrow mb-3">{t("servicePage.overview")}</p>
              <h2 className="text-3xl mb-4">{t("servicePage.whatIsIt")}</h2>
              <p className="text-main-color/80 leading-relaxed">{service.overview}</p>
            </div>

            <div>
              <p className="eyebrow mb-3">{t("servicePage.isItForYou")}</p>
              <h2 className="text-3xl mb-4">{t("servicePage.whoFor")}</h2>
              <ul className="list-none p-0 space-y-3">
                {service.goodFor.map((item) => (
                  <li key={item} className="flex gap-3 text-main-color/80">
                    <FaCheck className="text-primary-color mt-1 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="eyebrow mb-3">{t("servicePage.benefits")}</p>
              <h2 className="text-3xl mb-4">{t("servicePage.whyChoose")}</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {service.benefits.map((item) => (
                  <div key={item} className="bg-white rounded-2xl p-5 shadow-sm text-main-color/80">
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="eyebrow mb-3">{t("servicePage.process")}</p>
              <h2 className="text-3xl mb-6">{t("servicePage.whatToExpect")}</h2>
              <ol className="list-none p-0 space-y-6">
                {service.steps.map((step, i) => (
                  <li key={step.title} className="flex gap-x-5">
                    <span className="shrink-0 w-10 h-10 rounded-full bg-main-color text-white flex items-center justify-center font-display">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold mb-1">{step.title}</h3>
                      <p className="text-main-color/80 mb-0 leading-relaxed">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <p className="eyebrow mb-3">{t("servicePage.questions")}</p>
              <h2 className="text-3xl mb-6">{t("servicePage.faq")}</h2>
              <div className="space-y-3">
                {service.faqs.map((f) => (
                  <details key={f.q} className="group bg-white rounded-2xl px-6 py-4 shadow-sm">
                    <summary className="cursor-pointer font-medium list-none flex justify-between items-center">
                      {f.q}
                      <span className="text-primary-color text-xl transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-3 mb-0 text-main-color/80 leading-relaxed">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 self-start">
            <div className="bg-main-color text-white rounded-2xl p-7">
              <h3 className="font-display text-2xl text-white mb-3">{t("servicePage.bookVisit")}</h3>
              <p className="text-white/80 text-sm leading-relaxed">{t("servicePage.bookVisitText")}</p>
              <Link
                href="/booking"
                className="block text-center bg-primary-color hover:bg-dark-primary-color text-white no-underline rounded-full px-6 py-3 text-sm font-medium transition-colors"
              >
                {t("nav.bookAppointment")}
              </Link>
              <PhoneChoice
                phone={phone}
                className="mt-4 flex items-center justify-center gap-2 text-white no-underline text-sm"
              >
                <FaPhoneAlt className="text-xs" /> <span className="ltr-text">{phone}</span>
              </PhoneChoice>
            </div>

            <div className="bg-white rounded-2xl p-7 shadow-sm">
              <h3 className="font-display text-xl mb-4">{t("servicePage.otherServices")}</h3>
              <ul className="list-none p-0 space-y-3 mb-0">
                {others.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="group flex items-center justify-between text-main-color no-underline hover:text-primary-color"
                    >
                      {s.title}
                      <ArrowIcon size={11} className="text-primary-color" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
