'use client'

import { useRef, useState, type FormEvent } from 'react'
import { Send } from 'lucide-react'
import { inquiryTopics, type InquiryTopic } from '@/lib/inquiry'

export function InquiryForm({ initialTopic }: { initialTopic?: InquiryTopic }) {
  const submission = useRef<{ content: string; id: string } | null>(null)
  const inFlight = useRef(false)
  const [busy, setBusy] = useState(false)
  const [feedback, setFeedback] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (inFlight.current) return
    const form = event.currentTarget
    const fields = Object.fromEntries(new FormData(form))
    const content = JSON.stringify(fields)
    if (submission.current?.content !== content) {
      submission.current = { content, id: crypto.randomUUID() }
    }

    inFlight.current = true
    setBusy(true)
    setFeedback('')
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, submissionId: submission.current.id }),
      })
      const result: { message: string } = await response.json()
      setFeedback(result.message)
      if (response.ok) {
        submission.current = null
        form.reset()
      }
    } catch {
      setFeedback('We couldn’t send your message. Please try again.')
    } finally {
      inFlight.current = false
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} action="/api/inquiries" method="post" aria-describedby="inquiry-purpose" aria-busy={busy}>
      <label>Your name<input name="name" autoComplete="name" required maxLength={100} disabled={busy} /></label>
      <label>Reply email<input name="email" type="email" autoComplete="email" required maxLength={254} disabled={busy} /></label>
      <label>Topic<select name="topic" defaultValue={initialTopic ?? ''} required disabled={busy}>
        <option value="" disabled>Choose a topic</option>
        {inquiryTopics.map((topic) => <option value={topic} key={topic}>{topic}</option>)}
      </select></label>
      <label>Message<textarea name="message" rows={5} minLength={5} maxLength={2000} required disabled={busy} /></label>
      <button className="pill action action-solid" type="submit" disabled={busy}>{busy ? 'Sending…' : 'Send inquiry'}<Send size={16} aria-hidden /></button>
      <p className="form-feedback" role="status">{feedback}</p>
    </form>
  )
}
