import { notFound, permanentRedirect } from 'next/navigation'
import { getPostByLegacyPath, getPublicPost } from '@/lib/posts'

export const dynamic = 'force-dynamic'

export default async function LegacyInterview() {
  const path = '/Interview/Empowering-Women-A-deep-dive-into-Cervical-Cancer'
  const post = (await getPostByLegacyPath(path)) ?? await getPublicPost('empowering-women-a-deep-dive-into-cervical-cancer')
  if (!post || post.type !== 'interview') notFound()
  permanentRedirect(`/blog/${post.slug}`)
}
