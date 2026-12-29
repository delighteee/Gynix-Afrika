import { mkdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { Media } from './collections/Media'
import { Posts } from './collections/Posts'
import { Users } from './collections/Users'

const baseDir = path.dirname(fileURLToPath(import.meta.url))
const databaseUrl = process.env.DATABASE_URL
const bucket = process.env.S3_BUCKET
const region = process.env.S3_REGION
const blobToken = process.env.BLOB_READ_WRITE_TOKEN
const siteUrl = process.env.SITE_URL

if (!databaseUrl) mkdirSync('.data', { recursive: true })
if (Boolean(bucket) !== Boolean(region)) throw new Error('Set both S3_BUCKET and S3_REGION.')

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET ?? '',
  serverURL: siteUrl || '',
  csrf: siteUrl ? [siteUrl] : [],
  routes: { admin: '/admin' },
  admin: {
    user: Users.slug,
    importMap: { baseDir },
    meta: { titleSuffix: ' | Gynix Afrika CMS' },
  },
  collections: [Users, Posts, Media],
  editor: lexicalEditor(),
  sharp,
  upload: { limits: { fileSize: 8 * 1024 * 1024 }, abortOnLimit: true },
  graphQL: { disable: true },
  db: databaseUrl
    ? postgresAdapter({ pool: { connectionString: databaseUrl }, push: false, migrationDir: path.resolve('src/migrations/postgres') })
    : sqliteAdapter({ client: { url: 'file:.data/gynix.sqlite' }, push: false, migrationDir: path.resolve('src/migrations/sqlite') }),
  plugins: bucket && region
    ? [s3Storage({ collections: { media: true }, bucket, config: { region } })]
    : [vercelBlobStorage({ collections: { media: { disablePayloadAccessControl: true } }, token: blobToken })],
  typescript: { outputFile: path.resolve(baseDir, 'payload-types.ts') },
})
