'use client'

import { X } from 'lucide-react'
import { Dialog } from 'radix-ui'
import { LegacyPhoto } from './legacy-photo'

type Photo = { src: string; alt: string; caption: string }

export function PhotoGallery({ photos }: { photos: readonly Photo[] }) {
  return (
    <ul className="photo-gallery" aria-label="Gallery photographs">
      {photos.map(({ src, alt, caption }) => (
        <li key={src}>
          <Dialog.Root>
            <Dialog.Trigger className="photo-gallery-trigger" aria-label={`Enlarge photo: ${caption}`}>
              <LegacyPhoto src={src} alt={alt} sizes="(max-width: 760px) 100vw, 33vw" />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="photo-gallery-overlay" />
              <Dialog.Content className="photo-gallery-dialog" aria-describedby={undefined}>
                <header>
                  <Dialog.Title>{caption}</Dialog.Title>
                  <Dialog.Close className="photo-gallery-close" aria-label="Close photo"><X aria-hidden size={22} /></Dialog.Close>
                </header>
                <LegacyPhoto src={src} alt={alt} sizes="(max-width: 760px) 95vw, 1100px" />
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
          <p>{caption}</p>
        </li>
      ))}
    </ul>
  )
}
