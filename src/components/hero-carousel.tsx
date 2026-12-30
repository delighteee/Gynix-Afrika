'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'

type VideoSlide = { kind: 'video'; src: string; poster: string; alt: string }
export type HeroSlide = { kind: 'photo'; src: string; alt: string } | VideoSlide

function HeroVideo({ clip, visible, playing, next }: {
  clip: VideoSlide
  visible: boolean
  playing: boolean
  next: boolean
}) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (!visible && video.hasAttribute('src')) {
      video.removeAttribute('src')
      video.load()
    }
    if (!playing) {
      video.pause()
      return
    }

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncPlayback = () => {
      if (motion.matches || document.hidden) {
        video.pause()
        return
      }
      if (!video.hasAttribute('src')) video.src = clip.src
      void video.play().catch(() => {
        // The poster still renders when the browser declines autoplay.
      })
    }

    syncPlayback()
    motion.addEventListener('change', syncPlayback)
    document.addEventListener('visibilitychange', syncPlayback)
    return () => {
      motion.removeEventListener('change', syncPlayback)
      document.removeEventListener('visibilitychange', syncPlayback)
      video.pause()
    }
  }, [clip.src, playing, visible])

  return (
    <video
      ref={videoRef}
      poster={visible || next ? clip.poster : undefined}
      muted
      playsInline
      preload="none"
      role="img"
      aria-label={clip.alt}
    />
  )
}

export function HeroCarousel({ slides }: { slides: readonly HeroSlide[] }) {
  const [slide, setSlide] = useState({ index: 0, previous: -1, direction: 1 })
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const { index, previous, direction } = slide
  const count = slides.length
  const rotating = count > 1 && !paused && !hovered && !focused
  const slideInterval = slides[index]?.kind === 'video' ? 6000 : 2000
  const nextIndex = count > 1 ? (index + 1) % count : -1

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
  }, [index, move, rotating, slideInterval])

  if (!count) return null

  return (
    <div
      className="hero-media"
      data-direction={direction === -1 ? 'backward' : 'forward'}
      role="group"
      aria-roledescription="carousel"
      aria-label="Gynix Afrika outreach"
      onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHovered(true) }}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false) }}
    >
      {slides.map((media, position) => (
        <div
          key={media.src}
          className="hero-image"
          data-slide={position === index ? 'current' : position === previous ? 'outgoing' : undefined}
          data-animated={previous !== -1 ? '' : undefined}
          aria-hidden={position !== index}
        >
          {media.kind === 'video' ? (
            <HeroVideo
              clip={media}
              visible={position === index || position === previous}
              playing={position === index && !paused}
              next={position === nextIndex}
            />
          ) : (
            <Image
              src={media.src}
              alt={media.alt}
              fill
              preload={position === 0}
              loading={position === 0 ? undefined : position === index || position === nextIndex ? 'eager' : 'lazy'}
              sizes="(max-width: 760px) 100vw, 50vw"
            />
          )}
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
          <button type="button" aria-label="Previous slide" onClick={() => move(-1)}>
            <ChevronLeft size={20} aria-hidden />
          </button>
          <span aria-live={rotating ? 'off' : 'polite'} aria-atomic="true">{index + 1} / {count}</span>
          <button type="button" aria-label="Next slide" onClick={() => move(1)}>
            <ChevronRight size={20} aria-hidden />
          </button>
        </div>
      )}
    </div>
  )
}
