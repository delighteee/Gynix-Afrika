'use client'

import { Dialog } from 'radix-ui'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import legacy from '@/lib/legacy-site-content.json'
import { navigation } from '@/lib/site'

export function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Link className="brand" href="/" aria-label="Gynix Afrika home">
      <img src={footer ? legacy.branding.footerLogo : legacy.branding.headerLogo} alt="" />
    </Link>
  )
}

export function SiteHeader() {
  const pathname = usePathname()
  return (
    <header className="header">
      <div className="shell header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(({ href, label }) => (
            <Link href={href} key={href} aria-current={pathname === href || pathname.startsWith(`${href}/`) ? 'page' : undefined}>{label}</Link>
          ))}
        </nav>
        <Link className="pill header-donate" href="/support#donate">Donate <ArrowUpRight aria-hidden size={16} /></Link>
        <Dialog.Root>
          <Dialog.Trigger className="menu-trigger" aria-label="Open navigation"><Menu size={24} /></Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="menu-overlay" />
            <Dialog.Content className="menu-sheet" aria-describedby={undefined}>
              <div className="menu-heading">
                <Dialog.Title>Explore Gynix Afrika</Dialog.Title>
                <Dialog.Close className="menu-trigger" aria-label="Close navigation"><X size={24} /></Dialog.Close>
              </div>
              <nav aria-label="Mobile navigation">
                {navigation.map(({ href, label }) => (
                  <Dialog.Close asChild key={href}>
                    <Link href={href} aria-current={pathname === href || pathname.startsWith(`${href}/`) ? 'page' : undefined}>{label}<ArrowUpRight aria-hidden size={20} /></Link>
                  </Dialog.Close>
                ))}
                <Dialog.Close asChild><Link href="/support#donate">Donate <ArrowUpRight aria-hidden size={20} /></Link></Dialog.Close>
              </nav>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  )
}
