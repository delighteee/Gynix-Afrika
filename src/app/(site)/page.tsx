import { LegacyPhoto } from '@/components/legacy-photo'
import type { Metadata } from 'next'
import Image from 'next/image'
import { HeroPhotos } from '@/components/legacy-photos'
import legacy from '@/lib/legacy-site-content.json'
import Link from 'next/link'
import { ArrowUpRight, BookOpen, HandHeart, HeartPulse } from 'lucide-react'
import { Faq } from '@/components/faq'
import { Action, ScrollLink, SupportFeature, Testimonials, WundiaFeature } from '@/components/site-ui'
import { outreach } from '@/lib/site'

export const metadata: Metadata = { alternates: { canonical: '/' }, openGraph: { images: [legacy.branding.social.home] } }

const pillars = [
  { icon: BookOpen, href: '/programs#health-education' },
  { icon: HeartPulse, href: '/programs#womens-health' },
  { icon: HandHeart, href: '/programs#maternal-health' },
]
const { home } = legacy

export default function Home() {
  return (
    <>
      <section className="hero shell" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="hero-kicker"><span /> {home.hero.kicker}</p>
          <h1 id="home-title">{home.hero.title}</h1>
          <p className="hero-description">{home.hero.description}</p>
          <div className="actions">
            <Action href="/programs">Explore our programs</Action>
            <Action href="/support" variant="outline">Support us</Action>
          </div>
        </div>
        <HeroPhotos photos={home.hero.images} />
        <ScrollLink />
      </section>

      <section className="purpose shell" id="our-work" tabIndex={-1} aria-labelledby="work-title">
        <div className="purpose-visual"><p className="section-label">{home.mission[0]}</p><LegacyPhoto src={home.burden.image} alt="" /></div>
        <div>
          <h2 id="work-title">{home.mission[1]}</h2>
          <p>{home.mission[3]}</p>
          <Link className="text-link" href="/about">About Gynix Afrika <ArrowUpRight size={16} aria-hidden /></Link>
        </div>
      </section>

      <section className="pillars shell" aria-labelledby="pillars-title">
        <h2 id="pillars-title">{home.pillars[0]}</h2>
        <p className="pillar-intro">{home.pillars[1]}</p>
        <div className="pillar-grid">
          {pillars.map(({ href, icon: Icon }, index) => (
            <Link href={href} key={href} className="pillar">
              <span className="pillar-icon"><Icon aria-hidden size={25} strokeWidth={1.6} /></span>
              <ArrowUpRight className="pillar-arrow" aria-hidden size={20} />
              <h3>{home.pillars[2 + index * 2]}</h3>
              <p>{home.pillars[3 + index * 2]}</p>
            </Link>
          ))}
        </div>
      </section>

      <div className="shell"><WundiaFeature /></div>

      <section className="section shell fellowship-feature" id="whale-fellowship" aria-labelledby="fellowship-title">
        <div className="fellowship-copy">
          <p className="section-label">A Gynix Afrika programme</p>
          <h2 id="fellowship-title">WHALE Fellowship</h2>
          <p>A six-month programme for people who want to advance women’s health through applied research, advocacy and community fieldwork.</p>
          <div className="actions">
            <Action href="https://whalefellowship.com/">Explore the fellowship</Action>
            <Action href="https://whalefellowship.com/waitlist/" variant="outline">Join the waitlist</Action>
          </div>
        </div>
        <Image
          className="fellowship-photo"
          src="/images/whale/fellows-at-work.jpg"
          alt="WHALE fellows reviewing work together"
          width={1024}
          height={683}
          sizes="(max-width: 760px) 100vw, 45vw"
        />
      </section>

      <section className="section shell story-feature" aria-labelledby="story-title">
        <div>
          <p className="section-label">Our Projects</p>
          <h2 id="story-title">Adolescent Girls Outreach in Ijebu Ijesa Land</h2>
          <p>{outreach.description}</p>
          <Link className="text-link" href="/Project/International-Day-of-the-Girl-Child-Obokun-Girls-Boot-camp">Obokun Girls’ Boot Camp <ArrowUpRight size={17} aria-hidden /></Link>
          <Link className="text-link" href={outreach.href}>Read the outreach story <ArrowUpRight aria-hidden size={17} /></Link>
        </div>
        <Action href="/blog" variant="outline">Read our stories</Action>
      </section>

      <Testimonials />

      <section className="section shell faq-section" aria-labelledby="faq-title">
        <h2 id="faq-title">Have questions? We’ve got answers</h2>
        <Faq />
      </section>
      <div className="shell section"><SupportFeature /></div>
    </>
  )
}
