import type { MetadataRoute } from 'next'
import { getCms } from '@/lib/posts'
import { outreach } from '@/lib/site'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const url = process.env.SITE_URL
  if (!url || process.env.ALLOW_INDEXING !== 'true') return []
  const cms = await getCms()
  const { docs } = await cms.find({
    collection: 'posts',
    draft: false,
    overrideAccess: false,
    select: { slug: true, updatedAt: true, legacyPath: true },
    pagination: false,
    depth: 0,
    where: { _status: { equals: 'published' } },
  })
  const pages = ['/', '/about', '/programs', '/wundia', '/blog', '/gallery', '/support']
  if (!docs.some(({ legacyPath }) => legacyPath === outreach.href)) pages.push(outreach.href)
  return [
    ...pages.map((path) => ({
      url: new URL(path, url).href,
    })),
    ...docs.map((post) => ({ url: new URL(`/blog/${post.slug}`, url).href, lastModified: post.updatedAt })),
  ]
}
