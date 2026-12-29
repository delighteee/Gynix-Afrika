import type { Access, CollectionConfig, PayloadRequest } from 'payload'

export const isAdmin: Access = ({ req }) => req.user?.role === 'admin'
export const isStaff = ({ req }: { req: PayloadRequest }) => Boolean(req.user)
const readAccount: Access = ({ req }) => {
  if (!req.user) return false
  if (req.user.role === 'admin') return true
  return { id: { equals: req.user.id } }
}

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: { useAsTitle: 'email', hidden: ({ user }) => user?.role !== 'admin' },
  access: {
    admin: isStaff,
    read: readAccount,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  fields: [
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      options: [{ label: 'Administrator', value: 'admin' }, { label: 'Editor', value: 'editor' }],
      hooks: {
        beforeValidate: [({ operation, req, value }) =>
          operation === 'create' && !req.user ? 'admin' : value],
      },
    },
  ],
}
