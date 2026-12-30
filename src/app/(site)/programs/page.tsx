import { LegacyPhoto } from '@/components/legacy-photo'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { PageIntro, WundiaFeature } from '@/components/site-ui'
import legacy from '@/lib/legacy-site-content.json'
import { programs } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Programs',
  description: 'See our programs for adolescent girls, maternal health, women’s health and health education.',
  openGraph: { images: [legacy.branding.social.programs] },
  alternates: { canonical: '/programs' },
}

export default function Programs() {
  return (
    <>
      <PageIntro title="Our programs" description="We work across different stages of life, from health education for adolescent girls to screening and support for women in their communities." compactTitle />
      <section className="shell section section-stack" aria-label="Program families">
        <nav className="program-jumps" aria-label="Jump to a program">
          {programs.map(({ id, title }) => <a href={`#${id}`} key={id}>{title}</a>)}
        </nav>
        <div className="detail-grid">
          {programs.map(({ id, title, description, projects, link, image }) => (
            <article className="detail" id={id} key={id} tabIndex={-1}>
              <h2>{title}</h2><LegacyPhoto className="legacy-detail-photo" src={image} alt="" /><p>{description}</p>
              <ul>{projects.map((project) => <li key={project}>{project}</li>)}</ul>
              {link && <Link className="text-link" href={link.href}>{link.label}<ArrowUpRight aria-hidden size={17} /></Link>}
            </article>
          ))}
        </div>
      </section>
      <div className="section shell"><WundiaFeature /></div>
    </>
  )
}
