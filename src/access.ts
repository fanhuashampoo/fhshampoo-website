import type { Access, FieldAccess } from 'payload'

export const authenticated: Access = ({ req }) => Boolean(req.user)
export const adminOnly: Access = ({ req }) => req.user?.role === 'admin'
export const editorOrAdmin: Access = ({ req }) => Boolean(req.user)

export const publishedOrAuthenticated: Access = ({ req }) => {
  if (req.user) return true
  return { _status: { equals: 'published' } }
}

export const verifiedPublishedOrAuthenticated: Access = ({ req }) => {
  if (req.user) return true
  return {
    _status: { equals: 'published' },
    verified: { equals: true },
  }
}

export const adminFieldOnly: FieldAccess = ({ req }) => req.user?.role === 'admin'
