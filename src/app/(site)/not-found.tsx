import { Action, PageIntro } from '@/components/site-ui'

export default function NotFound() {
  return (
    <PageIntro title="Page not found" description="This page may have moved or the link may be out of date.">
      <div className="actions"><Action href="/">Go to homepage</Action><Action href="/blog" variant="outline">Browse the blog</Action></div>
    </PageIntro>
  )
}
