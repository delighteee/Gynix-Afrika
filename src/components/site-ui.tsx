import { LegacyPhoto } from '@/components/legacy-photo'
import { ArrowUpRight, Radio } from 'lucide-react'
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

export function PageIntro({ title, description, children, compactTitle }: {
  title: string
  description?: string
  children?: ReactNode
  compactTitle?: boolean
}) {
  return (
    <header className="page-intro" data-compact-title={compactTitle ? '' : undefined}>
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

export function Testimonials() {
  if (!testimonials.length) return null
  return (
    <section className="section testimonials" aria-labelledby="testimonials-title">
      <div className="shell">
        <h2 id="testimonials-title">Don’t take our word for it.</h2>
        <ul className="testimonials-grid" role="list">
          {testimonials.map(({ quote, attribution }) => (
            <li key={attribution}>
              <h3>{attribution}</h3>
              <p className="testimonial-role">Beneficiary</p>
              <blockquote>“{quote}”</blockquote>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
