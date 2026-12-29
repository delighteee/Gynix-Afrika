import { RichText } from '@payloadcms/richtext-lexical/react'
import Link from 'next/link'
import type { Post } from '@/payload-types'
import { lookUpMedia, postTypes } from '@/lib/posts'

const dateFormat = new Intl.DateTimeFormat('en-NG', { dateStyle: 'long', timeZone: 'UTC' })

export function PostArticle({ post, preview = false }: { post: Post; preview?: boolean }) {
  const cover = lookUpMedia(post.cover)
  const date = post.publishedAt ? dateFormat.format(new Date(post.publishedAt)) : null

  return (
    <article>
      {preview && <p className="preview-notice"><span className="shell block">Draft preview · Staff only</span></p>}
      <header className="page-intro article-head">
        <div className="shell">
          <Link href={preview ? `/admin/collections/posts/${post.id}` : '/blog'} className="text-link">{preview ? 'Back to editor' : 'Back to blog'}</Link>
          <h1>{post.title || 'Untitled post'}</h1>
          <p>{post.excerpt}</p>
          <p className="post-meta">
            {post.type && postTypes[post.type]}
            {post.byline && <> · {post.byline}</>}
            {date && post.publishedAt && <> · <time dateTime={post.publishedAt}>{date}</time></>}
          </p>
        </div>
      </header>
      {cover?.url && <img className="article-cover" src={cover.url} alt={cover.alt} width={cover.width ?? undefined} height={cover.height ?? undefined} />}
      <div className="prose shell section">
        {post.body ? <RichText data={post.body} /> : <p>This draft has no body text yet.</p>}
      </div>
    </article>
  )
}
