import Link from "next/link";
import Head from "next/head";
import { serviceImages } from "../../data/services";
import { useServices } from "../../utils/siteContent";
import { E, EditService } from "../../components/Editable";
import { useT } from "../../i18n";
import ArrowIcon from "../../components/ArrowIcon";

export default function ServicesPage() {
  const { t } = useT();
  const services = useServices();

  return (
    <>
      <Head>
        <title>{`${t("servicesPage.title")} | ${t("brand")}`}</title>
      </Head>
      <section className="bg-white pt-32 pb-12 border-b border-main-color/10">
        <div className="container mx-auto px-6">
          <p className="eyebrow mb-4"><E k="servicesSection.eyebrow" /></p>
          <h1 className="text-4xl md:text-5xl max-w-2xl text-main-color">
            <E k="servicesSection.titleA" />
            <span className="serif-em"><E k="servicesSection.titleB" /></span>
          </h1>
        </div>
      </section>
      <section className="bg-cream py-16">
        <div className="container mx-auto px-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div key={s.slug} className="relative">
            <EditService service={s} images={serviceImages} className="absolute end-3 top-3 z-10" />
            <Link
              href={`/services/${s.slug}`}
              className="group block h-full bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow no-underline text-main-color"
            >
              <div className="h-52 overflow-hidden">
                <img
                  src={encodeURI(s.image)}
                  alt={s.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h2 className="text-2xl mb-2">{s.title}</h2>
                <p className="text-main-color/80 text-sm leading-relaxed">{s.summary}</p>
                <span className="inline-flex items-center gap-2 text-sm text-primary-color">
                  {t("servicesPage.learnMore")} <ArrowIcon size={11} />
                </span>
              </div>
            </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
