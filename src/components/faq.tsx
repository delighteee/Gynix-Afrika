'use client'

import { Accordion } from 'radix-ui'
import { Plus } from 'lucide-react'
import Link from 'next/link'
import { questions } from '@/lib/site'

export function Faq() {
  return (
    <Accordion.Root type="single" collapsible className="faq">
      {questions.map((item) => (
        <Accordion.Item key={item.question} value={item.question} className="faq-item">
          <Accordion.Header>
            <Accordion.Trigger className="faq-trigger">{item.question}<Plus aria-hidden size={20} /></Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="faq-content">
            <div>
              <p>{item.answer}</p>
              {'link' in item && <Link href={item.link}>Visit Support</Link>}
            </div>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  )
}
