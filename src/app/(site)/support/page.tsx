import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { InquiryForm } from '@/components/inquiry-form'
import { Action, PageIntro } from '@/components/site-ui'
import legacy from '@/lib/legacy-site-content.json'
import { approvedLink } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Support',
  description: 'Find out how to donate, volunteer or send a general inquiry to Gynix Afrika.',
  openGraph: { images: [legacy.branding.social.support] },
  alternates: { canonical: '/support' },
}

export default async function Support({ searchParams }: {
  searchParams: Promise<{ topic?: string | string[] }>
}) {
  const { donation } = legacy.support
  const checkout = approvedLink(process.env.DONATION_URL) ?? donation.checkoutUrl
  const volunteer = approvedLink(process.env.VOLUNTEER_URL)
  const inquiryEnabled = Boolean(process.env.INQUIRY_FROM && process.env.INQUIRY_TO && process.env.RESEND_API_KEY)
  const initialTopic = (await searchParams).topic === 'volunteering' ? 'Volunteering' : undefined
  const volunteerEmail = `mailto:${legacy.footer.email}?subject=Volunteering%20with%20Gynix%20Afrika`

  return (
    <>
      <PageIntro title={legacy.support.title} description={legacy.support.description} compactTitle />

      <section className="shell section" id="donate" tabIndex={-1} aria-labelledby="donation-title">
        <h2 id="donation-title">Donate</h2>
        <div className="detail-grid donation-methods">
          <section className="detail donation-method" aria-labelledby="local-donation-title">
            <Image className="donation-logo" src="/images/legacy/fcmb.png" alt="First City Monument Bank" width={72} height={72} />
            <h3 id="local-donation-title">{donation.bankName} Local Bank Details</h3>
            <p>{donation.currency}</p>
            <dl className="donation-account">
              <div><dt>Account number</dt><dd>{donation.accountNumber}</dd></div>
              <div><dt>Account name</dt><dd>{donation.accountName}</dd></div>
            </dl>
          </section>
          <section className="detail donation-method" aria-labelledby="international-donation-title">
            {new URL(checkout).hostname === 'pay.squadco.com' && (
              <Image className="donation-logo" src="/images/legacy/squad.jpg" alt="Squad" width={72} height={72} />
            )}
            <h3 id="international-donation-title">International Transfers</h3>
            <p>{donation.currency}</p>
            <Action href={checkout}>Donate online</Action>
          </section>
        </div>
      </section>

      <section className="section shell" id="volunteer" tabIndex={-1} aria-labelledby="volunteer-title">
        <div className="support-band">
          <div>
            <h2 id="volunteer-title">Volunteer</h2>
            <p>{legacy.home.support}</p>
          </div>
          {volunteer ? <Action href={volunteer}>Apply to volunteer</Action> : inquiryEnabled ? (
            <Action href="/support?topic=volunteering#contact">Ask about volunteering</Action>
          ) : (
            <a className="pill action action-solid" href={volunteerEmail}>
              Email us about volunteering <ArrowUpRight size={17} aria-hidden />
            </a>
          )}
        </div>
      </section>

      <section className="section shell detail inquiry" id="contact" tabIndex={-1}>
        <h2>Contact us</h2>
        <address>{legacy.footer.address}<br /><a className="text-link" href={`mailto:${legacy.footer.email}`}>{legacy.footer.email}</a><br /><a className="text-link" href="tel:+2348033517346">{legacy.footer.telephone}</a></address>
        <p id="inquiry-purpose">{inquiryEnabled ? legacy.support.contactIntro + ' Please leave out medical records and other sensitive details.' : 'Contact our team about donations, programs and outreach using the email or phone number above.'}</p>
        {(inquiryEnabled || process.env.NODE_ENV === 'development') && <InquiryForm key={initialTopic ?? 'general'} initialTopic={initialTopic} />}
      </section>
    </>
  )
}
