import type { Metadata } from 'next'
import Link from 'next/link'
import legacy from '@/lib/legacy-site-content.json'
import { PageIntro } from '@/components/site-ui'
import { getCms, lookUpMedia, postTypes, type PostType } from '@/lib/posts'

export const dynamic = 'force-dynamic'
const filters = [
  ['all', 'All posts'],
  ['article', 'Articles'],
  ['story', 'Stories'],
  ['interview', 'Interviews'],
] as const

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> }

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const query = await searchParams
  const type = filters.find(([key]) => key === query.type)?.[0] ?? 'all'
  const page = readPage(query.page)
  const category = readCategory(query.category)
  return {
    title: 'Blog',
    description: 'Articles, stories and interviews from Gynix Afrika.',
    openGraph: { images: [legacy.branding.social.blog] },
    alternates: { canonical: blogHref(type, page, category) },
  }
}

function readPage(value: string | string[] | undefined) {
  return typeof value === 'string' && /^[1-9]\d{0,3}$/.test(value) ? Number(value) : 1
}

function readCategory(value: string | string[] | undefined) {
  return value === 'Blog' || value === 'Programs' ? value : undefined
}

function blogHref(type: 'all' | PostType, page = 1, category?: string) {
  const query = new URLSearchParams()
  if (type !== 'all') query.set('type', type)
  if (page > 1) query.set('page', String(page))
  if (category) query.set('category', category)
  return query.size ? `/blog?${query}` : '/blog'
}

export default async function Blog({ searchParams }: Props) {
  const query = await searchParams
  const type = filters.find(([key]) => key === query.type)?.[0] ?? 'all'
  const page = readPage(query.page)
  const category = readCategory(query.category)
  const cms = await getCms()
  const posts = await cms.find({
    collection: 'posts',
    overrideAccess: false,
    draft: false,
    limit: 9,
    page,
    sort: ['-publishedAt', '-createdAt'],
    where: {
      _status: { equals: 'published' },
      ...(type === 'all' ? {} : { type: { equals: type } }),
      ...(category ? { sourceCategory: { equals: category } } : {}),
    },
  })

  return (
    <>
      <PageIntro title={category ? `${category} archive` : 'Gynix Afrika Blog'} compactTitle />
      <section className="section shell section-stack" aria-label="Posts">
        {category && <Link className="text-link" href="/blog">View the full blog</Link>}
        <nav className="filters" aria-label="Filter posts">
          {filters.map(([key, label]) => <Link key={key} href={blogHref(key, 1, category)} aria-current={key === type ? 'page' : undefined}>{label}</Link>)}
        </nav>
        {posts.docs.length ? (
          <div className="article-grid">
            {posts.docs.map((post) => {
              const cover = lookUpMedia(post.thumbnail) ?? lookUpMedia(post.cover)
              return (
                <article key={post.id} className="post-card">
                  <Link href={`/blog/${post.slug}`}>
                    {cover?.url && <img src={cover.url} alt={cover.alt} width={cover.width ?? undefined} height={cover.height ?? undefined} loading="lazy" />}
                    <div>
                      <p className="section-label">{postTypes[post.type]}</p>
                      <h2>{post.title}</h2>
                      <p>{post.excerpt}</p>
                    </div>
                  </Link>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="empty"><p>{page > 1 ? 'There are no posts on this page.' : 'There are no published posts in this view yet.'}</p>{(type !== 'all' || page > 1) && <Link className="text-link" href="/blog">View all posts</Link>}</div>
        )}
        {posts.totalPages > 1 && posts.docs.length > 0 && (
          <nav className="pagination" aria-label="Blog pages">
            {posts.hasPrevPage && <Link href={blogHref(type, page - 1, category)}>Previous page</Link>}
            <span>Page {page} of {posts.totalPages}</span>
            {posts.hasNextPage && <Link href={blogHref(type, page + 1, category)}>Next page</Link>}
          </nav>
        )}
      </section>
    </>
  )
}
