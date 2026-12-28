import type { Metadata } from 'next'
import Link from 'next/link'
import { permanentRedirect } from 'next/navigation'
import { getPostByLegacyPath } from '@/lib/posts'
import { PageIntro } from '@/components/site-ui'
import { outreach } from '@/lib/site'

export const metadata: Metadata = {
  title: outreach.title,
  description: outreach.description,
  alternates: { canonical: outreach.href },
}

export const dynamic = 'force-dynamic'

export default async function Outreach() {
  const post = await getPostByLegacyPath(outreach.href)
  if (post) permanentRedirect(`/blog/${post.slug}`)
  return (
    <>
      <PageIntro title={outreach.title} description={outreach.description} />
      <article className="prose shell section">
        <p><time dateTime={outreach.date}>25 October 2023</time></p>
        <p>Gynix Afrika brought its adolescent health outreach to Ijebu-Ijesa, in the Oriade Local Government Area. Participants took part in discussions on menstrual health, physical and mental well-being, and setting goals for the future.</p>
        <p>In a panel on career and personal development, women from fields including healthcare, engineering and design shared lessons from their own paths and answered questions from the girls.</p>
        <Link href="/programs#adolescent-health">Explore our adolescent health programs</Link>
      </article>
    </>
  )
}
