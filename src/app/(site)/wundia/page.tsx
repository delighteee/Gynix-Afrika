import { LegacyPhoto } from '@/components/legacy-photo'
import type { Metadata } from 'next'
import { Action, PageIntro, Testimonials } from '@/components/site-ui'
import legacy from '@/lib/legacy-site-content.json'
import { approvedLink } from '@/lib/site'
import { wundiaEpisodes } from '@/lib/approved-content'

export const metadata: Metadata = {
  title: 'Wundia',
  description: 'Wundia is Gynix Afrika’s Yoruba-language radio programme about women’s health.',
  openGraph: { images: [legacy.branding.social.wundia] },
  alternates: { canonical: '/wundia' },
}

export default function Wundia() {
  const listeningUrl = approvedLink(process.env.WUNDIA_LISTEN_URL)
  const schedule = process.env.WUNDIA_SCHEDULE?.trim()
  const { wundia } = legacy
  const episodes = wundiaEpisodes.flatMap(({ title, url }) => {
    const link = approvedLink(url)
    return link ? [{ title, link }] : []
  })

  return (
    <>
      <PageIntro title={wundia.intro[1]} description={wundia.intro[2]} />
      <section className="shell section detail-grid" aria-label="About the show">
        <div className="detail">
          <h2>{wundia.story[1]}</h2>
          <LegacyPhoto className="legacy-detail-photo" src={wundia.image} alt="Wundia radio show" />
          <p>{wundia.story[0]}</p>
          <p>{wundia.story[2]}</p>
        </div>
        <div className="detail" id="listen">
          <h2>How to listen</h2>
          {schedule ? <p>{schedule}</p> : <p>Schedule listed on the original site: Tuesdays at 5:00 p.m. WAT.</p>}
          <LegacyPhoto className="legacy-station" src={wundia.station} alt="Radio station logo from the original Wundia page" />
          <p>{wundia.schedule[1]}</p>
          {listeningUrl ? <Action href={listeningUrl}>Listen to Wundia</Action> : <p>Check back for broadcast times and listening links.</p>}
        </div>
      </section>
      <section className="shell section" aria-label="Wundia’s impact">
        <div className="detail-grid">
          {[0, 2, 4].map(index => (
            <section className="detail" key={wundia.impact[index]}><h2>{wundia.impact[index]}</h2><p>{wundia.impact[index + 1]}</p></section>
          ))}
        </div>
        <div className="legacy-photo-grid">
          {wundia.gallery.map(src => <LegacyPhoto key={src} src={src} alt="" />)}
        </div>
      </section>
      {episodes.length > 0 && (
        <section className="shell section detail" aria-labelledby="episodes-title">
          <h2 id="episodes-title">Episodes</h2>
          <ul>
            {episodes.map(({ title, link }) => <li key={link}><a className="text-link" href={link}>{title}</a></li>)}
          </ul>
        </section>
      )}
      <Testimonials />
    </>
  )
}
