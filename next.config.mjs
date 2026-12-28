import { withPayload } from '@payloadcms/next/withPayload'

// Short post slugs used by the previous React site.
const legacyBlogSlugs = {
  'obokun-girls-boot-camp': 'international-day-of-the-girl-child-obokun-girls-boot-camp',
  'ijebu-ijesa-outreach': 'adolescent-girls-outreach-in-ijebu-ijesa-land',
  'antenatal-care-gap-oyo': 'gynix-afrika-bridges-antenatal-care-gap-in-oyo',
  'transforming-maternal-health': 'gynix-afrika-transforming-maternal-health-in-nigeria',
  'hypertension-silent-killer': 'hypertension-the-silent-killer-of-the-young-and-old',
  'cryptic-pregnancies': 'cryptic-pregnancies-a-myth-or-truth',
  'leave-your-vagina-alone': 'dear-ladies-leave-your-vagina-alone',
  'world-immunization-week': 'world-immunization-week-a-simple-act-a-lifetime-of-protection-for-women',
  'world-malaria-day-2025': 'world-malaria-day-2025-reinvest-reimagine-and-reignite',
  'illegal-egg-donation': 'fast-cash-costly-consequences-the-dark-side-of-egg-donation-in-nigeria',
  'safe-motherhood': 'it-takes-a-village-community-action-for-safe-motherhood-in-nigeria',
  'unspoken-burdens': 'the-unspoken-burdens-of-an-effective-woman-and-the-mental-health-saga-in-between',
  'world-health-day-2025': 'world-health-day-2025-healthy-beginnings-hopeful-futures',
  'cervical-cancer-interview': 'empowering-women-a-deep-dive-into-cervical-cancer',
  'gbv-conversation': 'breaking-silence-building-strength-a-candid-conversation-on-gender-based-violence-in-nigeria',
}

export default withPayload({
  agentRules: false,
  poweredByHeader: false,
  async redirects() {
    return [
      { source: '/contact', destination: '/support#contact', permanent: true },
      { source: '/dhs6oC', destination: '/gallery', permanent: true },
      { source: '/donate', destination: '/support#donate', permanent: true },
      { source: '/volunteer', destination: '/support#volunteer', permanent: true },
      { source: '/category/Blog', destination: '/blog?category=Blog', permanent: true },
      { source: '/category/Programs', destination: '/blog?category=Programs', permanent: true },
      ...Object.entries(legacyBlogSlugs).map(([source, destination]) => ({
        source: `/blog/${source}`,
        destination: `/blog/${destination}`,
        permanent: true,
      })),
    ]
  },
  async headers() {
    return [
      ...['/admin/:path*', '/preview/:path*', '/api/:path*'].map((source) => ({
        source,
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      })),
    ]
  },
})
