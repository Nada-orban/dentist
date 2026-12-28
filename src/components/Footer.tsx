'use client'
import React from 'react'
import Link from 'next/link'
import { FaMapMarkerAlt, FaPhoneAlt, FaRegClock } from 'react-icons/fa'
import { useServices } from '../utils/siteContent'
import { E, EditClinicInfo } from './Editable'
import { PHONE, ADDRESS, ADDRESS_AR, MAPS_LINK } from '../data/clinic'
import { useT } from '../i18n'
import { useClinicSettings } from '../utils/clinicSettings'
import ArrowIcon from './ArrowIcon'

const heading =
  'text-sm uppercase tracking-[0.2em] text-gold-light font-medium mb-5'
const linkClass =
  'text-white/80 hover:text-white no-underline text-sm transition-colors'

export default function Footer() {
  const { t, locale, isArabic } = useT()
  const { settings: clinic } = useClinicSettings()
  const phone = clinic.clinic_phone || PHONE
  const address = clinic.clinic_address || (isArabic ? ADDRESS_AR : ADDRESS)
  const services = useServices()

  const quickLinks = [
    { name: t('footer.home'), href: '/' },
    { name: t('footer.ourServices'), href: '/services' },
    { name: t('footer.ourDoctors'), href: '/doctors' },
    { name: t('footer.contactUs'), href: '/contact' },
    { name: t('common.bookAppointment'), href: '/booking' },
  ]

  return (
    <footer className="overflow-hidden">
      {/* Call to action */}
      <div className="bg-primary-color">
        <div className="container mx-auto px-6 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-start">
          <div>
            <h2 className="text-white text-3xl md:text-4xl mb-1">{t('footer.ctaTitle')}</h2>
            <p className="text-white mb-0">{t('footer.ctaText')}</p>
          </div>
          <Link
            href="/booking"
            className="group inline-flex items-center gap-3 bg-white text-main-color no-underline rounded-full px-8 py-3 text-sm font-medium shadow-sm hover:shadow-lg transition-shadow shrink-0"
          >
            {t('common.bookAppointment')}
            <ArrowIcon className="text-primary-color" />
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="bg-main-color text-white">
        <div className="container mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <Link href="/" className="inline-block mb-5">
              <img src="/logo-light.png" alt={t('brand')} className="h-24 w-auto" />
            </Link>
            <p className="text-white/80 text-sm leading-relaxed mb-0 max-w-xs"><E k="footer.about" /></p>
          </div>

          <div>
            <h6 className={heading}>{t('footer.quickLinks')}</h6>
            <ul className="list-none p-0 m-0 space-y-3">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h6 className={heading}>{t('footer.services')}</h6>
            <ul className="list-none p-0 m-0 space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className={linkClass}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h6 className={heading}>
              {t('footer.visitUs')} <EditClinicInfo settings={clinic} />
            </h6>
            <ul className="list-none p-0 m-0 space-y-4">
              <li className="flex gap-3 text-sm text-white/80 leading-relaxed">
                <FaMapMarkerAlt className="text-gold-light mt-1 shrink-0" />
                <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {address}
                </a>
              </li>
              <li className="flex gap-3 items-center">
                <FaPhoneAlt className="text-gold-light shrink-0" />
                <a href={`tel:${phone}`} className={linkClass}>
                  <span className="ltr-text">{phone}</span>
                </a>
              </li>
              {clinic.opening_hours && (
                <li className="flex gap-3 text-sm text-white/80 leading-relaxed">
                  <FaRegClock className="text-gold-light mt-1 shrink-0" />
                  <div className="flex flex-col gap-1">
                    <span className="text-white font-medium">{t('footer.hours')}</span>
                    {clinic.opening_hours.split(/\r?\n/).filter((l: string) => l.trim()).map((line: string, i: number) => (
                      <span key={i}>{line}</span>
                    ))}
                  </div>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="container mx-auto px-6 py-6 flex flex-col sm:flex-row justify-between gap-2 text-sm text-white/80">
            <span>{t('footer.rights', { year: new Date().getFullYear() })}</span>
            <span>
              {t('footer.websiteBy')}{' '}
              <a
                className="text-gold-light no-underline hover:underline"
                href="https://nadasamir.vercel.app/"
              >
                Nada Orban
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
