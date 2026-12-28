import { withPayload } from '@payloadcms/next/withPayload'

export default withPayload({
  agentRules: false,
  poweredByHeader: false,
  async redirects() {
    return [
      { source: '/donate', destination: '/support#donate', permanent: true },
      { source: '/volunteer', destination: '/support#volunteer', permanent: true },
      { source: '/category/Blog', destination: '/blog?category=Blog', permanent: true },
      { source: '/category/Programs', destination: '/blog?category=Programs', permanent: true },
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
