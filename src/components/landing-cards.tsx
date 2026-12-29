import Link from 'next/link'
import { LegacyPhoto } from './legacy-photo'

type LandingCard = {
  title: string
  href: string
  image: string
  summary?: string
  date?: { iso: string; label: string }
}

export function LandingCards({ cards, columns = 3 }: { cards: readonly LandingCard[]; columns?: 2 | 3 }) {
  return (
    <div className={`article-grid landing-cards${columns === 2 ? ' landing-cards-paired' : ''}`}>
      {cards.map(({ title, href, image, summary, date }) => (
        <article className="post-card landing-card" key={href}>
          <Link href={href}>
            <LegacyPhoto src={image} sizes={columns === 2 ? '(max-width: 760px) 100vw, 50vw' : '(max-width: 760px) 100vw, 33vw'} />
            <div>
              {date && <time className="section-label" dateTime={date.iso}>{date.label}</time>}
              <h3>{title}</h3>
              {summary && <p>{summary}</p>}
            </div>
          </Link>
        </article>
      ))}
    </div>
  )
}
