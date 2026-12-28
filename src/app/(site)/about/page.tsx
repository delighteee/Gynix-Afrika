import { LegacyPhoto } from '@/components/legacy-photo'
import type { Metadata } from 'next'
import legacy from '@/lib/legacy-site-content.json'
import { PageIntro, SupportFeature } from '@/components/site-ui'

export const metadata: Metadata = {
  title: 'About',
  description: 'Meet Gynix Afrika and learn about our mission for women’s health and access to care.',
  openGraph: { images: [legacy.branding.social.about] },
  alternates: { canonical: '/about' },
}

export default function About() {
  const { about, home } = legacy
  const impactFigures = [0, 2, 4].map(index => ({ value: about.impact[index], label: about.impact[index + 1] }))

  return (
    <>
      <PageIntro title={about.intro[0]} description={about.intro[1]} />
      <section className="shell section detail-grid" aria-label="Mission and vision">
        <div className="detail"><h2>{home.mission[2]}</h2><p>{home.mission[3]}</p></div>
        <div className="detail"><h2>{home.mission[4]}</h2><p>{home.mission[5]}</p></div>
        <div className="detail">
          <h2>{about.burden.copy[0]}</h2>
          <LegacyPhoto className="legacy-detail-photo" src={about.burden.image} alt="" />
          <p className="section-label">From the original Gynix Afrika site</p>
          <p>{about.burden.copy[1]}</p>
        </div>
        <div className="detail">
          <h2>{about.founder.title}</h2>
          <LegacyPhoto className="legacy-detail-photo founder-photo" src={about.founder.image} alt="Dr Godwin Oyewumi" />
          <blockquote>{about.founder.quote}</blockquote>
          <p>{about.founder.attribution}</p>
        </div>
      </section>
      <section className="section shell" aria-labelledby="impact-title">
        <h2 id="impact-title">Our impact</h2>
        <p className="section-label">Figures from the original Gynix Afrika site</p>
        <dl className="detail-grid legacy-impact">
          {impactFigures.map(({ label, value }) => (
            <div className="detail" key={label}><dt>{label}</dt><dd className="impact-value">{value}</dd></div>
          ))}
        </dl>
        <div className="legacy-photo-grid">
          {about.impactImages.map(src => <LegacyPhoto key={src} src={src} alt="" />)}
        </div>
      </section>
      <div className="section shell"><SupportFeature /></div>
    </>
  )
}
