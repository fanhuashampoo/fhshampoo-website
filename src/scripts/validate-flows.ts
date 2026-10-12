import 'dotenv/config'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { getPayload } from 'payload'
import config from '@/payload.config'

const stamp = Date.now()
const slug = `validation-product-${stamp}`
const email = `validation-${stamp}@example.invalid`
let userID: number | string | undefined
let productID: number | string | undefined
let mediaID: number | string | undefined

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message)
}

const payload = await getPayload({ config })

try {
  const user = await payload.create({
    collection: 'users',
    overrideAccess: true,
    data: { name: 'Temporary Validation Admin', email, password: `Local-${stamp}-Only!`, role: 'admin' },
  })
  userID = user.id
  const login = await payload.login({ collection: 'users', data: { email, password: `Local-${stamp}-Only!` } })
  assert(login.token, 'Temporary admin could not authenticate')

  const category = await payload.find({ collection: 'categories', where: { slug: { equals: 'shampoo' } }, limit: 1, overrideAccess: true })
  assert(category.docs[0], 'Seeded shampoo category is missing')

  const draft = await payload.create({
    collection: 'products', draft: true, overrideAccess: true,
    data: { name: 'Validation Product', slug, category: category.docs[0].id, summary: 'Isolated local validation fixture.', isPlaceholder: false, contentVerified: true, procurement: { readyStockMOQ: 100, customMOQ: 2000, unit: 'bottles' }, _status: 'draft' },
  })
  productID = draft.id
  const hidden = await payload.find({ collection: 'products', where: { slug: { equals: slug } }, overrideAccess: false })
  assert(hidden.totalDocs === 0, 'Draft product was visible anonymously')

  await payload.update({ collection: 'products', id: draft.id, draft: false, overrideAccess: true, data: { _status: 'published' } })
  const published = await payload.find({ collection: 'products', where: { slug: { equals: slug } }, overrideAccess: false })
  assert(published.totalDocs === 1, 'Published verified product was not visible anonymously')

  await payload.update({ collection: 'products', id: draft.id, draft: false, overrideAccess: true, data: { procurement: { readyStockMOQ: 150, customMOQ: 2000, unit: 'bottles' } } })
  const updated = await payload.find({ collection: 'products', where: { slug: { equals: slug } }, overrideAccess: false })
  assert(updated.docs[0]?.procurement?.readyStockMOQ === 150, 'Published MOQ change was not readable')

  await payload.update({ collection: 'products', id: draft.id, draft: false, overrideAccess: true, data: { _status: 'draft' } })
  const unpublished = await payload.find({ collection: 'products', where: { slug: { equals: slug } }, overrideAccess: false })
  assert(unpublished.totalDocs === 0, 'Unpublished product remained visible anonymously')

  const fixture = path.resolve('tests/fixtures/validation.svg')
  const media = await payload.create({ collection: 'media', overrideAccess: true, filePath: fixture, data: { alt: 'Validation media', usage: 'internal', sourceType: 'internal', isPublic: false } })
  mediaID = media.id
  assert(media.filename && existsSync(path.resolve('media', media.filename)), 'Uploaded media was not persisted to the local media directory')

  let privateUsersBlocked = false
  try {
    const users = await payload.find({ collection: 'users', overrideAccess: false })
    privateUsersBlocked = users.totalDocs === 0
  } catch {
    privateUsersBlocked = true
  }
  assert(privateUsersBlocked, 'Anonymous user listing was not blocked')

  payload.logger.info('Validation passed: auth, draft isolation, publish, MOQ update, unpublish, private access and media persistence.')
} finally {
  if (mediaID) await payload.delete({ collection: 'media', id: mediaID, overrideAccess: true })
  if (productID) await payload.delete({ collection: 'products', id: productID, overrideAccess: true })
  if (userID) await payload.delete({ collection: 'users', id: userID, overrideAccess: true })
  process.exit(0)
}
