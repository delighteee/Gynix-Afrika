'use client'

import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'

const slideInterval = 5000

export function HeroPhotos({ photos }: { photos: readonly string[] }) {
  const [slide, setSlide] = useState({ index: 0, previous: -1, direction: 1 })
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const { index, previous, direction } = slide
  const count = photos.length
  const rotating = count > 1 && !paused && !hovered && !focused

  const move = useCallback((step: number) => {
    setSlide(({ index }) => ({
      index: (index + step + count) % count,
      previous: index,
      direction: step,
    }))
  }, [count])

  useEffect(() => {
    if (!rotating) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const timer = window.setInterval(() => {
      if (!motion.matches && !document.hidden) move(1)
    }, slideInterval)

    return () => window.clearInterval(timer)
  }, [move, rotating])

  if (!count) return null

  return (
    <div
      className="hero-media"
      data-direction={direction === -1 ? 'backward' : 'forward'}
      role="group"
      aria-roledescription="carousel"
      aria-label="Gynix Afrika photographs"
      onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHovered(true) }}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false) }}
    >
      {photos.map((photo, position) => (
        <div
          key={photo}
          className="hero-image"
          data-slide={position === index ? 'current' : position === previous ? 'outgoing' : undefined}
          data-animated={previous !== -1 ? '' : undefined}
          aria-hidden={position !== index}
        >
          <Image
            src={photo}
            alt="Women and girls featured by Gynix Afrika"
            fill
            preload={position === 0}
            loading={position === 0 ? undefined : position === (index + 1) % count ? 'eager' : 'lazy'}
            sizes="(max-width: 760px) 100vw, 56vw"
          />
        </div>
      ))}
      {count > 1 && (
        <div className="hero-photos-controls">
          <button
            className="hero-photos-toggle"
            type="button"
            aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
          </button>
          <button type="button" aria-label="Previous photograph" onClick={() => move(-1)}>
            <ChevronLeft size={20} aria-hidden />
          </button>
          <span aria-live={rotating ? 'off' : 'polite'} aria-atomic="true">{index + 1} / {count}</span>
          <button type="button" aria-label="Next photograph" onClick={() => move(1)}>
            <ChevronRight size={20} aria-hidden />
          </button>
        </div>
      )}
    </div>
  )
}
