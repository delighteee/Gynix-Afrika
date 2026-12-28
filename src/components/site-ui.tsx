import { LegacyPhoto } from '@/components/legacy-photo'
import { ArrowDown, ArrowUpRight, Radio } from 'lucide-react'
import Link from 'next/link'
import legacy from '@/lib/legacy-site-content.json'
import type { ReactNode } from 'react'
import { testimonials } from '@/lib/approved-content'

export function Action({ href, children, variant = 'solid' }: {
  href: string
  children: ReactNode
  variant?: 'solid' | 'outline' | 'light'
}) {
  const className = `pill action action-${variant}`
  return href.startsWith('https://')
    ? <a href={href} className={className}>{children}<ArrowUpRight size={17} aria-hidden /></a>
    : <Link href={href} className={className}>{children}<ArrowUpRight size={17} aria-hidden /></Link>
}

export function PageIntro({ title, description, children }: { title: string; description?: string; children?: ReactNode }) {
  return (
    <header className="page-intro">
      <div className="shell">
        <h1>{title}</h1>
        {description && <p>{description}</p>}
        {children}
      </div>
    </header>
  )
}

export function WundiaFeature() {
  return (
    <section className="wundia-feature" aria-labelledby="wundia-title">
      <div className="wundia-copy">
        <p className="section-label"><Radio aria-hidden size={18} /> {legacy.home.wundia.copy[3]}</p>
        <h2 id="wundia-title">Wundia</h2>
        <p>{legacy.home.wundia.copy[4]}</p>
        <Action href="/wundia" variant="light">Explore Wundia</Action>
      </div>
      <LegacyPhoto className="wundia-feature-image" src={legacy.home.wundia.image} alt="Wundia radio show" />
    </section>
  )
}

export function SupportFeature() {
  return (
    <section className="support-band" aria-labelledby="support-title">
      <div>
        <h2 id="support-title">{legacy.home.support}</h2>
      </div>
      <div className="actions">
        <Action href="/support">Support our work</Action>
        <Action href="/support#volunteer" variant="outline">Volunteer</Action>
      </div>
    </section>
  )
}

export function ScrollLink() {
  return <a className="scroll-link" href="#our-work"><span><ArrowDown aria-hidden size={17} /></span> Discover our work</a>
}

export function Testimonials() {
  if (!testimonials.length) return null
  return (
    <section className="section shell" aria-labelledby="testimonials-title">
      <h2 id="testimonials-title">Don’t take our word for it.</h2>
      <div className="detail-grid">
        {testimonials.map(({ quote, attribution }) => (
          <figure className="detail" key={quote}>
            <blockquote>“{quote}”</blockquote>
            <figcaption>{attribution} <span>Beneficiary</span></figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
