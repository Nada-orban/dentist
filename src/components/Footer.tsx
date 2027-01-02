'use client'
import React from 'react'
import Link from 'next/link'
import { FaFacebookF, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa'
import { EditClinicInfo } from './Editable'
import { PHONE, ADDRESS, ADDRESS_AR, MAPS_LINK, FACEBOOK_URL } from '../data/clinic'
import { useT } from '../i18n'
import { useClinicSettings } from '../utils/clinicSettings'
import ArrowIcon from './ArrowIcon'
import PhoneChoice from './PhoneChoice'
import { whatsappNumber } from './WhatsAppButton'

const heading =
  'text-sm uppercase tracking-[0.2em] text-gold-light font-medium mb-5'
const linkClass =
  'text-white/80 hover:text-white no-underline text-sm transition-colors'
const valueClass = 'text-white hover:text-gold-light no-underline text-lg leading-relaxed'
const iconClass = 'text-gold-light hover:text-white text-2xl transition-colors'

export default function Footer() {
  const { t, locale, isArabic } = useT()
  const { settings: clinic } = useClinicSettings()
  const phone = clinic.clinic_phone || PHONE
  const address = clinic.clinic_address || (isArabic ? ADDRESS_AR : ADDRESS)
  const hours: string[] = (clinic.opening_hours || '').split(/\r?\n/).filter((l: string) => l.trim())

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
      <div className="bg-main-color text-white grid grid-cols-1 lg:grid-cols-3 text-start">
        <div className="flex items-center justify-center px-6 py-14 max-lg:[border-bottom:1px_solid_rgba(255,255,255,0.15)] lg:[border-inline-end:1px_solid_rgba(255,255,255,0.15)]">
          <Link href="/" className="inline-block">
            <img src="/logo-light.png" alt={t('brand')} className="h-48 w-auto" />
          </Link>
        </div>

        <div className="flex flex-col max-lg:[border-bottom:1px_solid_rgba(255,255,255,0.15)] lg:[border-inline-end:1px_solid_rgba(255,255,255,0.15)]">
          <div className="grow px-8 py-12">
            <h6 className={heading}>
              {t('footer.address')} <EditClinicInfo settings={clinic} />
            </h6>
            <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className={valueClass}>
              {address}
            </a>
            <h6 className={`${heading} mt-10`}>{t('footer.phone')}</h6>
            <PhoneChoice phone={phone} className={valueClass}>
              <span className="ltr-text">{phone}</span>
            </PhoneChoice>
          </div>
          <div className="flex justify-center gap-8 py-8 [border-top:1px_solid_rgba(255,255,255,0.15)]">
            <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className={iconClass}>
              <FaFacebookF />
            </a>
            <a href={`https://wa.me/${whatsappNumber(phone)}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className={iconClass}>
              <FaWhatsapp />
            </a>
            <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" aria-label={t('footer.address')} className={iconClass}>
              <FaMapMarkerAlt />
            </a>
          </div>
        </div>

        <div className="flex flex-col">
          <div className="grow px-8 py-12">
            {hours.length > 0 && (
              <>
                <h6 className={heading}>{t('footer.hours')}</h6>
                <ul className="list-none p-0 m-0 space-y-2">
                  {hours.map((line: string, i: number) => {
                    // "Saturday: 12pm - 9pm" splits into two columns; any other line stays whole.
                    const parts = line.match(/^(.*?[^0-9\s])\s*[:：]\s+(.+)$/)
                    return (
                      <li key={i} className="flex justify-between gap-4 text-lg">
                        <span>{parts ? `${parts[1]}:` : line}</span>
                        {parts && <span className="text-end">{parts[2]}</span>}
                      </li>
                    )
                  })}
                </ul>
              </>
            )}
          </div>
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-3 px-6 py-6 [border-top:1px_solid_rgba(255,255,255,0.15)]">
            {quickLinks.map((l) => (
              <Link key={l.href} href={l.href} className={`${linkClass} uppercase tracking-wider`}>
                {l.name}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col items-center gap-1 px-6 py-4 text-xs text-white/70 text-center [border-top:1px_solid_rgba(255,255,255,0.15)]">
            <span>{t('footer.rights', { year: new Date().getFullYear() })}</span>
            <span>
              {t('footer.websiteBy')}{' '}
              <a className="text-gold-light no-underline hover:underline" href="https://nadasamir.vercel.app/">
                Nada Orban
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
