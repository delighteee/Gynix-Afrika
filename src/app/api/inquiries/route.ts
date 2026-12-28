import { createHash } from 'node:crypto'
import { z } from 'zod'
import { inquiryTopics } from '@/lib/inquiry'

const inquirySchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().max(254).pipe(z.email()),
  topic: z.enum(inquiryTopics),
  message: z.string().trim().min(5).max(2000),
  submissionId: z.uuid(),
})

const bodyLimit = 16_384
const windowMs = 15 * 60 * 1000
const attempts = new Map<string, { count: number; expiresAt: number }>()

function rateLimit(email: string) {
  const now = Date.now()
  for (const [key, entry] of attempts) {
    if (entry.expiresAt <= now) attempts.delete(key)
  }

  // Bound keys and quota per instance. Use a shared ingress limit for hosted traffic.
  const key = createHash('sha256').update(email.toLowerCase()).digest('hex')
  const perEmail = attempts.get(key)
  const total = attempts.get('total')
  if ((perEmail?.count ?? 0) >= 5 || (total?.count ?? 0) >= 100) return false
  for (const [id, entry] of [[key, perEmail], ['total', total]] as const) {
    attempts.set(id, { count: (entry?.count ?? 0) + 1, expiresAt: entry?.expiresAt ?? now + windowMs })
  }
  return true
}

async function readBody(request: Request): Promise<unknown> {
  const reader = request.body?.getReader()
  if (!reader) return null
  const decoder = new TextDecoder()
  let length = 0
  let text = ''
  try {
    while (true) {
      const { value, done } = await reader.read()
      if (done) return JSON.parse(text + decoder.decode())
      length += value.byteLength
      if (length > bodyLimit) {
        await reader.cancel()
        return null
      }
      text += decoder.decode(value, { stream: true })
    }
  } catch {
    return null
  } finally {
    reader.releaseLock()
  }
}

function fail(message: string, status: number) {
  return Response.json({ message }, {
    status,
    headers: { 'Cache-Control': 'no-store', ...(status === 429 ? { 'Retry-After': '900' } : {}) },
  })
}

export async function POST(request: Request) {
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') {
    return fail('Use the general inquiry form to send a message.', 415)
  }
  const from = process.env.INQUIRY_FROM
  const to = process.env.INQUIRY_TO
  const key = process.env.RESEND_API_KEY
  if (!from || !to || !key) return fail('The inquiry form is unavailable right now. Please try again later.', 503)

  const result = inquirySchema.safeParse(await readBody(request))
  if (!result.success) return fail('Enter your name, a valid email, a topic and a message of 5 to 2,000 characters.', 400)

  const { name, email, topic, message, submissionId } = result.data
  if (!rateLimit(email)) return fail('Too many messages right now. Please try again in 15 minutes.', 429)

  try {
    const provider = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `gynix-inquiry/${submissionId}`,
      },
      body: JSON.stringify({
        from, to, reply_to: email,
        subject: `Website inquiry: ${topic}`,
        text: `From: ${name} <${email}>\n\n${message}`,
      }),
      signal: AbortSignal.timeout(8_000),
    })
    if (!provider.ok) return fail('We couldn’t send your message. Please try again.', 502)
    return Response.json({ message: 'Your message was sent.' }, { headers: { 'Cache-Control': 'no-store' } })
  } catch {
    return fail('We couldn’t send your message. Please try again.', 502)
  }
}
