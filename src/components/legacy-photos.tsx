'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export function HeroPhotos({ photos }: { photos: readonly string[] }) {
  const [index, setIndex] = useState(0)

  return (
    <div className="hero-media" role="group" aria-label="Gynix Afrika photographs">
      <div className="hero-image">
        <Image src={photos[index]} alt="Women and girls featured by Gynix Afrika" fill preload={index === 0} sizes="(max-width: 760px) 100vw, 56vw" />
      </div>
      <div className="portrait-arc" aria-hidden="true" />
      <div className="hero-photos-controls">
        <button type="button" aria-label="Previous photograph" onClick={() => setIndex((index + photos.length - 1) % photos.length)}>
          <ChevronLeft size={20} aria-hidden />
        </button>
        <span aria-live="polite">{index + 1} / {photos.length}</span>
        <button type="button" aria-label="Next photograph" onClick={() => setIndex((index + 1) % photos.length)}>
          <ChevronRight size={20} aria-hidden />
        </button>
      </div>
    </div>
  )
}
