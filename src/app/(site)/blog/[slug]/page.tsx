import type { Metadata } from 'next'
import { notFound, permanentRedirect } from 'next/navigation'
import { PostArticle } from '@/components/post-article'
import { getPostByLegacyPath, getPublicPost, lookUpMedia } from '@/lib/posts'

export const dynamic = 'force-dynamic'
type Props = { params: Promise<{ slug: string }> }

async function getPost(slug: string) {
  return (await getPublicPost(slug)) ?? getPostByLegacyPath(`/blog/${slug}`)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug)
  if (!post) notFound()
  const cover = lookUpMedia(post.cover)
  const title = post.seoTitle || post.title
  const description = post.seoDescription || post.excerpt

  return {
    title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: 'article',
      title,
      description,
      publishedTime: post.publishedAt ?? undefined,
      images: cover?.url ? [{ url: cover.url, alt: cover.alt }] : undefined,
    },
  }
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()
  if (post.slug !== slug) permanentRedirect(`/blog/${post.slug}`)
  return <PostArticle post={post} />
}
