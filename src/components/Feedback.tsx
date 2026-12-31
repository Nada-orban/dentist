import React from 'react'
import Link from 'next/link'
import { FaFacebookF, FaPlay } from 'react-icons/fa'
import { useT } from '../i18n'
import ArrowIcon from './ArrowIcon'
import { E } from './Editable'
import ReviewSlider from './ReviewSlider'
import { GOOGLE_REVIEWS, PATIENT_REVIEWS } from '../data/clinic'

// Patient videos. To add one:
//  - a file: put the .mp4 (and optional poster) in public/videos, add a { kind: 'file', ... } line
//  - a Facebook reel/video: add a { kind: 'facebook', url: '<link>' } line (it must be public)
// label: a key in i18n/en.js and i18n/ar.js
type PatientVideo =
  | { kind: 'file'; src: string; poster?: string; label: string }
  | { kind: 'facebook'; url: string; label: string }

const videos: PatientVideo[] = [
  {
    kind: 'file',
    src: '/videos/345926857_111083635306534_5529420903827255617_n.mp4',
    poster: '/videos/346106057_1277919939489108_402350355798767432_n.jpg',
    label: 'stories.patientStory',
  },
  {
    kind: 'facebook',
    url: 'https://www.facebook.com/reel/252492680701376',
    label: 'stories.fromFacebook',
  },
]

// Both videos use this exact frame: a square, so they always match.
const frame = 'rounded-2xl overflow-hidden bg-black shadow-sm w-full aspect-square'
const card = 'm-0 w-full max-w-[280px] min-w-0'

function Label({ children, icon }: { children: React.ReactNode; icon: React.ReactNode }) {
  return (
    <figcaption className="mt-4 flex items-center gap-2 text-sm text-main-color/80">
      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary-color text-white text-xs">
        {icon}
      </span>
      {children}
    </figcaption>
  )
}

const pill = 'inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium no-underline transition-colors'
const solid = `${pill} bg-primary-color text-white hover:bg-dark-primary-color hover:text-white`
const outline = `${pill} border border-primary-color text-primary-color hover:bg-primary-color hover:text-white`

const Stars = ({ n }: { n: number }) => (
  <span dir="ltr" className="tracking-[0.2em] text-[#B8860B]" aria-label={`${n}/5`}>
    {'★'.repeat(Math.round(n))}
  </span>
)

// Hidden for now at the owner's request. Set to true to bring them back.
const SHOW_VIDEOS: boolean = false
const SHOW_BOOK_BUTTON: boolean = false

function Feedback() {
  const { t } = useT()
  const { url, writeUrl, rating, count } = GOOGLE_REVIEWS
  const external = { target: '_blank', rel: 'noopener noreferrer' }
  return (
    <section className="bg-cream py-20 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <p className="eyebrow mb-3"><E k="stories.eyebrow" /></p>
          <h2 className="mb-0 text-4xl">
            <E k="stories.titleA" /><span className="serif-em"><E k="stories.titleB" /></span>
          </h2>
          <p className="mb-0 mt-4 max-w-xl leading-relaxed text-main-color/80"><E k="stories.text" /></p>
          <div className="mt-4 empty:hidden">
            {SHOW_BOOK_BUTTON && (
              <Link href="/booking" className={`group ${solid}`}>
                {t('common.bookAppointment')}
                <ArrowIcon />
              </Link>
            )}
          </div>
        </div>

        {(url || writeUrl) && (
          <div className="mb-6 flex flex-wrap items-center gap-5 rounded-3xl bg-white p-6 shadow-sm">
            {rating && (
              <>
                <span className="font-display text-5xl">{rating}</span>
                <span>
                  <Stars n={rating} />
                  {count && <span className="block text-sm text-main-color/75">{t('stories.reviewCount', { n: count })}</span>}
                </span>
              </>
            )}
            <span className="flex flex-wrap gap-3 md:ms-auto">
              {url && <a href={url} {...external} className={solid}>{t('stories.readReviews')}</a>}
              {writeUrl && <a href={writeUrl} {...external} className={outline}>{t('stories.writeReview')}</a>}
            </span>
          </div>
        )}

        {PATIENT_REVIEWS.length > 0 && (
          <ReviewSlider reviews={PATIENT_REVIEWS} />
        )}

        {SHOW_VIDEOS && (
          <div className="mt-8 flex flex-col items-center justify-center gap-6 sm:flex-row sm:items-start">
              {videos.map((v) =>
                v.kind === 'file' ? (
                  <figure key={v.src} className={card}>
                    <div className={frame}>
                      <video
                        className="w-full h-full object-contain"
                        controls
                        playsInline
                        preload="metadata"
                        poster={v.poster}
                      >
                        <source src={v.src} type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                    </div>
                    <Label icon={<FaPlay />}>{t(v.label)}</Label>
                  </figure>
                ) : (
                  <figure key={v.url} className={card}>
                    <div className={frame}>
                      <iframe
                        src={`https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
                          v.url
                        )}&show_text=false&width=280&height=280&t=0`}
                        className="w-full h-full"
                        style={{ border: 'none', overflow: 'hidden' }}
                        scrolling="no"
                        allowFullScreen
                        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                        title={t(v.label)}
                      />
                    </div>
                    <Label icon={<FaFacebookF />}>
                      <a
                        href={v.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-main-color/80 hover:text-main-color no-underline"
                      >
                        {t(v.label)}
                      </a>
                    </Label>
                  </figure>
                )
              )}
          </div>
        )}
      </div>
    </section>
  )
}

export default Feedback
