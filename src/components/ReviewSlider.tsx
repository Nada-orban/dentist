import React, { useEffect, useRef, useState } from 'react'
import { useT } from '../i18n'

export type Review = { name: string; text: string; stars: number }

// place: 0 = front of the circle, -1 / 1 = its sides, anything else = hidden at the back.
// onPick is set on the side cards: choosing one brings it to the front.
function ReviewCard({ review, place, onPick }: { review: Review; place: number; onPick?: () => void }) {
  const { t } = useT()
  const [open, setOpen] = useState(false)
  const [cut, setCut] = useState(false)
  const text = useRef<HTMLQuoteElement>(null)

  const front = place === 0
  const side = Math.abs(place) === 1
  const edge = Math.abs(place) === 2 // half shows at each end
  const shown = front || side || edge
  // A card that leaves the front closes again.
  useEffect(() => {
    if (!front) setOpen(false)
  }, [front])

  // "Read more" only when the review does not fit; measured again if the card width changes.
  useEffect(() => {
    const el = text.current
    if (!el || open) return
    const measure = () => setCut(el.scrollHeight > el.clientHeight + 1)
    measure()
    const watch = new ResizeObserver(measure)
    watch.observe(el)
    return () => watch.disconnect()
  }, [open])

  return (
    <figure
      onClick={onPick}
      onKeyDown={(e) => {
        if (onPick && e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault()
          onPick()
        }
      }}
      tabIndex={onPick ? 0 : undefined}
      aria-hidden={!shown}
      style={{
        transform: front
          ? 'translate(0, 0) scale(1.08)'
          : side
            ? `translate(${place * 104}%, 0) scale(0.92)`
            : edge
              ? `translate(${place * 100}%, 0) scale(0.82)`
              : 'translate(0, 0) scale(0.6)',
        opacity: front || side ? 1 : edge ? 0.6 : 0,
        zIndex: front ? 4 : side ? 3 : edge ? 2 : 1,
      }}
      className={`col-start-1 row-start-1 m-0 w-[74%] md:w-[31%] lg:w-[25%] justify-self-center rounded-2xl border border-solid bg-white p-7 text-center text-main-color transition-all duration-700 ease-in-out motion-reduce:transition-none ${front ? 'border-primary-color/40 shadow-2xl' : 'border-[#eee8da] shadow-md'} ${onPick ? 'cursor-pointer' : ''} ${!shown ? 'invisible' : ''}`}
    >
      <p dir="ltr" className="mb-4 text-lg tracking-[0.2em] text-primary-color" aria-label={`${review.stars}/5`}>{'★'.repeat(review.stars)}</p>
      <blockquote ref={text} dir="auto" className={`m-0 h-[13rem] whitespace-pre-line leading-[1.625rem] ${open ? 'overflow-y-scroll pe-3' : 'line-clamp-[8]'}`}>
        {review.text}
      </blockquote>
      {/* The row is always there, so every card has the same height. */}
      <div className="mt-2 h-6">
        {front && (cut || open) && (
          <button
            type="button"
            aria-expanded={open}
            onClick={(e) => {
              e.stopPropagation()
              setOpen(!open)
            }}
            className="border-0 bg-transparent p-0 text-sm font-semibold text-primary-color underline"
          >
            {t(open ? 'stories.readLess' : 'stories.readMore')}
          </button>
        )}
      </div>
      <figcaption className="mt-4">
        <span dir="auto" className="block truncate text-sm font-semibold">{review.name}</span>
        <span className="block text-xs text-main-color/70">{t('stories.googleReview')}</span>
      </figcaption>
    </figure>
  )
}

// The reviews turn like a circle: one in front, one on each side, half of one at each end, the rest waiting at the back.
export default function ReviewSlider({ reviews }: { reviews: Review[] }) {
  const { t } = useT()
  const [index, setIndex] = useState(0)
  const count = reviews.length
  const back = Math.floor(count / 2)
  const go = (step: number) => setIndex((i) => (i + step + count) % count)
  const arrow = 'flex h-11 w-11 items-center justify-center rounded-full border border-solid border-[#eee8da] bg-white text-xl text-main-color hover:bg-gold-light'

  return (
    <div className="py-4">
      <div className="grid overflow-hidden pb-16 pt-14">
        {reviews.map((r, i) => {
          const place = ((i - index + back + count) % count) - back
          return <ReviewCard key={r.name} review={r} place={place} onPick={place !== 0 && Math.abs(place) <= 2 ? () => go(place) : undefined} />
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
