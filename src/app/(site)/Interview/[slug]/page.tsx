import { notFound, permanentRedirect } from 'next/navigation'
import { getPostByLegacyPath } from '@/lib/posts'

export const dynamic = 'force-dynamic'

export default async function LegacyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPostByLegacyPath(`/Interview/${slug}`)
  if (!post) notFound()
  permanentRedirect(`/blog/${post.slug}`)
}
