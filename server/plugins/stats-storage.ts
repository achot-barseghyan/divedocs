// On Vercel the disk is not persistent, so the "fs" storage of nuxt.config.ts
// loses every stat. When Upstash Redis credentials are present (Vercel
// Marketplace → Upstash, or a manual Upstash database), store the stats there.
// Without them (local dev), the "fs" storage in .data/stats is kept.

import upstashDriver from 'unstorage/drivers/upstash'

export default defineNitroPlugin(async () => {
  const env = process.env
  const url = env.KV_REST_API_URL || env.UPSTASH_REDIS_REST_URL
  const token = env.KV_REST_API_TOKEN || env.UPSTASH_REDIS_REST_TOKEN
  if (!url || !token) {
    if (env.VERCEL)
      console.warn(
        '[stats] No Upstash credentials (KV_REST_API_URL / KV_REST_API_TOKEN): stats will not persist'
      )
    return
  }

  const storage = useStorage()
  await storage.unmount('stats', false)
  storage.mount('stats', upstashDriver({ url, token, base: 'divedocs:stats' }))
})
