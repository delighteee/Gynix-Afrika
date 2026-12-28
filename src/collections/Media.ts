import path from 'node:path'
import type { CollectionConfig } from 'payload'
import { ValidationError } from 'payload'
import sharp from 'sharp'
import { isAdmin, isStaff } from './Users'

const allowedFormats = new Map([
  ['image/jpeg', 'jpeg'],
  ['image/png', 'png'],
  ['image/webp', 'webp'],
  ['image/avif', 'heif'],
])

export const Media: CollectionConfig = {
  slug: 'media',
  access: { read: () => true, create: isStaff, update: isStaff, delete: isAdmin },
  upload: {
    staticDir: path.resolve('.data/media'),
    mimeTypes: Array.from(allowedFormats.keys()),
    crop: false,
  },
  hooks: {
    beforeOperation: [async ({ req, operation, args }) => {
      if ((operation !== 'create' && operation !== 'update') || !req.file) return args
      const file = req.file
      const expected = allowedFormats.get(file.mimetype)
      const metadata = expected && file.size <= 8 * 1024 * 1024
        ? await sharp(file.data).metadata().catch(() => null)
        : null
      if (!metadata || metadata.format !== expected || (expected === 'heif' && metadata.compression !== 'av1')) {
        throw new ValidationError({ errors: [{ path: 'file', message: 'Choose a JPEG, PNG, WebP, or AVIF image up to 8 MiB.' }] })
      }
      return args
    }],
  },
  fields: [{
    name: 'alt',
    type: 'text',
    required: true,
    validate: (value: unknown) => typeof value === 'string' && value.trim().length > 0
      ? true
      : 'Describe what the image shows.',
  }],
}
