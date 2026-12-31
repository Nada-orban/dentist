import React, { useEffect, useRef, useState } from 'react'
import { useT } from '../i18n'

export type Review = { name: string; text: string; stars: number }

// One review highlighted in the middle, the previous and next ones faded at the sides.
// Phones show the middle one only.
export default function ReviewSlider({ reviews }: { reviews: Review[] }) {
  const { t } = useT()
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const count = reviews.length
  const text = useRef<HTMLQuoteElement>(null)
  const [cut, setCut] = useState(false)

  // "Read more" only when the middle review does not fit; measured again if the screen width changes.
  useEffect(() => {
    const el = text.current
    if (!el || open) return
    const measure = () => setCut(el.scrollHeight > el.clientHeight + 1)
    measure()
    const watch = new ResizeObserver(measure)
    watch.observe(el)
    return () => watch.disconnect()
  }, [index, open])

  const go = (step: number) => {
    setIndex((i) => (i + step + count) % count)
    setOpen(false)
  }

  // Previous, current, next (the list loops).
  const slots = count < 3 ? [0] : [-1, 0, 1]
  const arrow = 'flex h-11 w-11 items-center justify-center rounded-full border-0 bg-white text-xl text-main-color hover:bg-gold-light'

  return (
    <div className="rounded-[2rem] bg-main-color px-4 py-12 sm:px-8">
      <div className="grid items-start gap-6 md:grid-cols-3" aria-live="polite">
        {slots.map((offset) => {
          const r = reviews[(index + offset + count) % count]
          const main = offset === 0
          return (
            <figure key={r.name} className={`m-0 ${main ? '' : 'hidden opacity-40 md:block'} ${main && count < 3 ? 'md:col-start-2' : ''}`}>
              <div className={`relative rounded-2xl p-7 text-white ${main ? 'bg-primary-color shadow-xl' : ''}`}>
                <span aria-hidden className="block h-8 font-display text-6xl leading-none text-white/40">“</span>
                <blockquote ref={main ? text : undefined} dir="auto" className={`m-0 h-[14.625rem] whitespace-pre-line leading-[1.625rem] ${main && open ? 'overflow-y-scroll pe-3 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-white/20 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white' : 'line-clamp-[9]'}`}>
                  {r.text}
                </blockquote>
                {/* The row is always there, so every card has the same height. */}
                <div className="mt-2 h-6">
                  {main && (cut || open) && (
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpen(!open)}
                      className="border-0 bg-transparent p-0 text-sm font-semibold text-white underline"
                    >
                      {t(open ? 'stories.readLess' : 'stories.readMore')}
                    </button>
                  )}
                </div>
                <p dir="ltr" className="mb-0 mt-4 tracking-[0.2em]" aria-label={`${r.stars}/5`}>{'★'.repeat(r.stars)}</p>
                {main && <span aria-hidden className="absolute -bottom-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 bg-primary-color" />}
              </div>
              <figcaption className="mt-5 text-center text-white">
                <span dir="auto" className="block truncate text-sm font-semibold">{r.name}</span>
                <span className="block text-xs text-white/70">{t('stories.googleReview')}</span>
              </figcaption>
            </figure>
          )
        })}
      </div>
      {count > 1 && (
        <div className="mt-8 flex justify-center gap-4">
          <button type="button" className={arrow} onClick={() => go(-1)} aria-label={t('stories.prevReview')}>
            <span aria-hidden className="inline-block rtl:-scale-x-100">←</span>
          </button>
          <button type="button" className={arrow} onClick={() => go(1)} aria-label={t('stories.nextReview')}>
            <span aria-hidden className="inline-block rtl:-scale-x-100">→</span>
          </button>
        </div>
      )}
    </div>
  )
}
