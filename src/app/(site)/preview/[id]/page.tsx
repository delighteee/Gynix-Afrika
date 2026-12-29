import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { PostArticle } from '@/components/post-article'
import { getCms } from '@/lib/posts'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Draft preview', robots: { index: false, follow: false } }

export default async function Preview({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!/^\d+$/.test(id)) notFound()
  const cms = await getCms()
  const { user } = await cms.auth({ headers: await headers() })
  if (!user) notFound()
  const post = await cms.findByID({ collection: 'posts', id, user, draft: true, overrideAccess: false, disableErrors: true })
  if (!post) notFound()
  return <PostArticle post={post} preview />
}
