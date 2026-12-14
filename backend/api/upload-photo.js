import { put, del } from '@vercel/blob'
import { db, cors, json, userKey } from './_db.js'

export const config = { api: { bodyParser: { sizeLimit: '5mb' } } }

export default async function handler(req, res) {
  cors(res)
  if (req.method === 'OPTIONS') return res.status(204).end()
  if (!['POST', 'DELETE'].includes(req.method)) return json(res, 405, { error: 'Method not allowed' })
  try {
    const key = userKey(req)
    if (!key) return json(res, 400, { error: 'Missing x-user-key' })
    const sql = db()
    const users = await sql`SELECT id FROM users WHERE identifier = ${key}`
    if (!users.length) return json(res, 404, { error: 'User not found' })
    if (req.method === 'DELETE') {
      const { url } = req.body || {}
      if (!url) return json(res, 400, { error: 'Missing image URL' })
      const parsed = new URL(url)
      const decodedPath = decodeURIComponent(parsed.pathname)
      if (!decodedPath.startsWith('/beerbook/' + key + '/') || !parsed.hostname.endsWith('.public.blob.vercel-storage.com')) return json(res, 403, { error: 'Image does not belong to this user' })
      await del(url)
      return json(res, 200, { ok: true })
    }
    const { data, contentType, fileName } = req.body || {}
    if (!data || !contentType || !String(contentType).startsWith('image/')) return json(res, 400, { error: 'Invalid image' })
    const buffer = Buffer.from(String(data), 'base64')
    if (!buffer.length || buffer.length > 3 * 1024 * 1024) return json(res, 413, { error: 'Image must be smaller than 3 MB' })
    const ext = contentType === 'image/png' ? 'png' : contentType === 'image/webp' ? 'webp' : 'jpg'
    const safeName = String(fileName || 'beer').replace(/[^a-z0-9_-]/gi, '-').slice(0, 40)
    const blob = await put(`beerbook/${key}/${Date.now()}-${safeName}.${ext}`, buffer, {
      access: 'public',
      contentType,
      addRandomSuffix: true
    })
    return json(res, 200, { url: blob.url })
  } catch (error) {
    return json(res, 500, { error: error.message || 'Image upload failed' })
  }
}
