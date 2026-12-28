import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import '@fontsource-variable/dm-sans'
import '@fontsource/dm-serif-display/400.css'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import legacy from '@/lib/legacy-site-content.json'
import { siteDescription, siteName } from '@/lib/site'
import './site.css'

export const metadata: Metadata = {
  metadataBase: process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined,
  title: { default: siteName, template: `%s | ${siteName}` },
  description: siteDescription,
  icons: { icon: legacy.branding.icon },
  robots: process.env.ALLOW_INDEXING === 'true' ? undefined : { index: false, follow: false },
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteHeader />
        <main id="main" tabIndex={-1}>{children}</main>
        <SiteFooter />
      </body>
    </html>
  )
}
