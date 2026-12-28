import 'server-only'
import { cache } from 'react'
import config from '@payload-config'
import { getPayload, type Where } from 'payload'

export const postTypes = {
  article: 'Article',
  story: 'Story',
  interview: 'Interview',
} as const
export type PostType = keyof typeof postTypes

export function getCms() {
  return getPayload({ config })
}

async function findPublicPost(where: Where) {
  const cms = await getCms()
  const { docs } = await cms.find({
    collection: 'posts',
    draft: false,
    overrideAccess: false,
    limit: 1,
    pagination: false,
    where: { and: [where, { _status: { equals: 'published' } }] },
  })
  return docs[0] ?? null
}

export const getPublicPost = cache((slug: string) => findPublicPost({ slug: { equals: slug } }))
export const getPostByLegacyPath = cache((path: string) => findPublicPost({ legacyPath: { equals: path } }))

export function lookUpMedia(cover: import('@/payload-types').Post['cover']) {
  return typeof cover === 'object' && cover?.url ? cover : null
}
