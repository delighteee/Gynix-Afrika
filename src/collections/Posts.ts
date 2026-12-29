import type { CollectionConfig } from 'payload'
import { isAdmin, isStaff } from './Users'

export const Posts: CollectionConfig = {
  slug: 'posts',
  admin: {
    useAsTitle: 'title',
    listSearchableFields: ['title', 'slug'],
    defaultColumns: ['title', 'type', '_status', 'publishedAt'],
    preview: (post) => post?.id ? `/preview/${post.id}` : null,
  },
  access: {
    create: isStaff,
    update: isStaff,
    delete: isAdmin,
    readVersions: isStaff,
    read: ({ req }) => req.user ? true : { _status: { equals: 'published' } },
  },
  versions: { drafts: true, maxPerDoc: 30 },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: { description: 'Use lowercase words separated by hyphens. Coordinate redirects before changing a published URL.' },
      validate: (value: unknown) => typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)
        ? true
        : 'Use lowercase letters and numbers separated by hyphens.',
    },
    {
      name: 'type',
      type: 'select',
      required: true,
      defaultValue: 'article',
      options: [{ label: 'Article', value: 'article' }, { label: 'Story', value: 'story' }, { label: 'Interview', value: 'interview' }],
    },
    { name: 'excerpt', type: 'textarea', required: true, maxLength: 350 },
    { name: 'body', type: 'richText', required: true },
    { name: 'cover', type: 'upload', relationTo: 'media' },
    {
      name: 'thumbnail',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Optional image for the blog listing. Defaults to the cover.' },
    },
    {
      name: 'legacyPath',
      type: 'text',
      unique: true,
      admin: { position: 'sidebar', readOnly: true, description: 'Original case-sensitive path from the Gynix Afrika archive.' },
    },
    {
      name: 'sourceCategory',
      type: 'text',
      admin: { position: 'sidebar', description: 'Category assigned in the original Dorik archive.' },
    },
    { name: 'byline', type: 'text' },
    { name: 'publishedAt', type: 'date', admin: { description: 'Display date. Set publication status to publish immediately.' } },
    { name: 'seoTitle', type: 'text' },
    { name: 'seoDescription', type: 'textarea' },
  ],
}
