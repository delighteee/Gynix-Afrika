import { LegacyPhoto } from '@/components/legacy-photo'
import type { Metadata } from 'next'
import Image from 'next/image'
import { HeroCarousel, type HeroSlide } from '@/components/hero-carousel'
import legacy from '@/lib/legacy-site-content.json'
import Link from 'next/link'
import { ArrowDown, ArrowUpRight, BookOpen, HandHeart, HeartPulse } from 'lucide-react'
import { Faq } from '@/components/faq'
import { LandingCards } from '@/components/landing-cards'
import { Action, SupportFeature, Testimonials, WundiaFeature } from '@/components/site-ui'
import { landingFieldPhotos, landingHeroVideos, landingImpact, landingProgrammes, landingProjects, landingStories } from '@/lib/landing-content'

export const metadata: Metadata = { alternates: { canonical: '/' }, openGraph: { images: [legacy.branding.social.home] } }

const pillars = [
  { icon: BookOpen, href: '/programs#health-education' },
  { icon: HeartPulse, href: '/programs#womens-health' },
  { icon: HandHeart, href: '/programs#maternal-health' },
]
const { home } = legacy
const heroSlides = home.hero.images.flatMap<HeroSlide>((src, index) => {
  const photo: HeroSlide = { kind: 'photo', src, alt: 'Women and girls featured by Gynix Afrika' }
  const video = landingHeroVideos[index]
  return video ? [video, photo] : [photo]
})

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="hero-kicker"><span /> {home.hero.kicker}</p>
          <h1 id="home-title">{home.hero.title}</h1>
          <p className="hero-description">{home.hero.description}</p>
          <div className="actions">
            <Action href="/programs" variant="light">Explore our programs</Action>
            <Action href="/support" variant="outline">Support us</Action>
          </div>
          <a className="hero-work-link" href="#our-work">
            <span className="hero-work-photos" aria-hidden="true">
              {landingFieldPhotos.slice(0, 3).map(({ src }) => (
                <LegacyPhoto key={src} src={src} sizes="56px" />
              ))}
            </span>
            <span>Discover our work <ArrowDown size={17} aria-hidden /></span>
          </a>
        </div>
        <HeroCarousel slides={heroSlides} />
      </section>

      <section className="section shell" aria-labelledby="landing-impact-title">
        <h2 id="landing-impact-title">Our impact</h2>
        <p className="landing-section-note">Figures from the original Gynix Afrika site.</p>
        <dl className="landing-impact">
          {landingImpact.map(({ label, value }) => (
            <div key={label}><dt>{label}</dt><dd className="impact-value">{value}</dd></div>
          ))}
        </dl>
      </section>

      <section className="section shell landing-burden" id="our-work" tabIndex={-1} aria-labelledby="burden-title">
        <div>
          <p className="section-label">{home.burden.copy[0]}</p>
          <h2 id="burden-title">Challenging the status quo</h2>
          <p>Barriers to health information, screening and timely care affect women and girls at every age. Gynix Afrika works with communities and healthcare partners to bring those services closer.</p>
          <Link className="text-link" href="/about">Read more about us <ArrowUpRight size={16} aria-hidden /></Link>
        </div>
        <LegacyPhoto src={home.burden.image} sizes="(max-width: 760px) 100vw, 45vw" />
      </section>

      <section className="purpose shell" aria-labelledby="work-title">
        <p className="section-label">{home.mission[0]}</p>
        <div>
          <h2 id="work-title">{home.mission[1]}</h2>
          <div className="detail-grid landing-mission">
            <div><h3>{home.mission[2]}</h3><p>{home.mission[3]}</p></div>
            <div><h3>{home.mission[4]}</h3><p>{home.mission[5]}</p></div>
          </div>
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

      <section className="section shell" aria-labelledby="landing-programmes-title">
        <div className="landing-section-heading">
          <h2 id="landing-programmes-title">Our programmes</h2>
          <Action href="/programs" variant="outline">All programmes</Action>
        </div>
        <LandingCards cards={landingProgrammes} columns={2} />
      </section>

      <div className="shell"><WundiaFeature /></div>

      <section className="section shell fellowship-feature" id="whale-fellowship" aria-labelledby="fellowship-title">
        <div className="fellowship-copy">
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

      <section className="section shell" aria-labelledby="landing-projects-title">
        <h2 id="landing-projects-title" className="landing-section-heading">Our projects</h2>
        <LandingCards cards={landingProjects} />
      </section>

      <section className="section shell" aria-labelledby="landing-field-title">
        <div className="landing-section-heading">
          <h2 id="landing-field-title">From the field</h2>
          <Action href="/gallery" variant="outline">View more photos</Action>
        </div>
        <div className="landing-field-photos">
          {landingFieldPhotos.map(({ src, alt }) => (
            <LegacyPhoto key={src} src={src} alt={alt} sizes="(max-width: 760px) 50vw, 25vw" />
          ))}
        </div>
      </section>

      <section className="section shell" aria-labelledby="landing-stories-title">
        <div className="landing-section-heading">
          <h2 id="landing-stories-title">Read our stories</h2>
          <Action href="/blog" variant="outline">Visit the blog</Action>
        </div>
        <LandingCards cards={landingStories} />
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
