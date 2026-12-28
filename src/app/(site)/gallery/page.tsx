import type { Metadata } from 'next'
import { PhotoGallery } from '@/components/photo-gallery'
import { Action, PageIntro } from '@/components/site-ui'
import photos from '@/lib/gallery-photos.json'
import legacy from '@/lib/legacy-site-content.json'

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Photos from Gynix Afrika’s boot camps, outreach programmes and community sessions.',
  alternates: { canonical: '/gallery' },
  openGraph: { images: [photos[0].src] },
}

export default function Gallery() {
  const socials = legacy.footer.social.filter(({ label }) => label === 'Instagram' || label === 'LinkedIn')

  return (
    <>
      <PageIntro title="From the field" description="Photos from Gynix Afrika’s boot camps, outreach programmes and community sessions." />
      <section className="section shell" aria-label="Photo gallery">
        <PhotoGallery photos={photos} />
      </section>
      <section className="section shell" aria-labelledby="gallery-follow-title">
        <div className="support-band">
          <h2 id="gallery-follow-title">Follow Gynix Afrika</h2>
          <div className="actions">
            {socials.map(({ href, label }) => <Action key={label} href={href} variant="outline">{label}</Action>)}
          </div>
        </div>
      </section>
    </>
  )
}
