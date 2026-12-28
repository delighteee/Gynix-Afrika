import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import legacy from '@/lib/legacy-site-content.json'
import { navigation } from '@/lib/site'
import { Brand } from './site-header'

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-grid">
          <div>
            <Brand footer />
            <p>{legacy.footer.description}</p>
            <nav className="footer-social" aria-label="Follow us">
              {legacy.footer.social.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
            </nav>
          </div>
          <nav aria-label="Footer navigation">
            {navigation.map(({ href, label }) => <Link href={href} key={href}>{label}</Link>)}
          </nav>
          <nav aria-label="Get involved">
            <Link href="/wundia">Wundia <ArrowUpRight aria-hidden size={15} /></Link>
            <Link href="/support#volunteer">Volunteer <ArrowUpRight aria-hidden size={15} /></Link>
            <Link href="/support#contact">Contact <ArrowUpRight aria-hidden size={15} /></Link>
            <address>{legacy.footer.address}<br /><a href="tel:+2348033517346">{legacy.footer.telephone}</a><br /><a href={`mailto:${legacy.footer.email}`}>{legacy.footer.email}</a></address>
          </nav>
        </div>
        <p className="footer-legal">© {new Date().getFullYear()} Gynix Afrika</p>
      </div>
    </footer>
  )
}
