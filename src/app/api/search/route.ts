import { createSearchAPI } from 'fumadocs-core/search/server'
import { source } from '@/lib/source'

// Cache the search indexes at the module level.
// This prevents concurrent requests from all trying to synchronously parse
// markdown files via source.getPages().
let cachedIndexesPromise: Promise<any[]> | null = null

export const { GET } = createSearchAPI('advanced', {
  language: 'english',
  indexes: async () => {
    if (cachedIndexesPromise) {
      return cachedIndexesPromise
    }

    cachedIndexesPromise = (async () => {
      const pages = source.getPages()

      return Promise.all(
        pages.map(async (page) => {
          const { structuredData } = await page.data.load()

          return {
            title: page.data.title,
            description: page.data.description,
            url: page.url,
            id: page.url,
            structuredData: structuredData ?? undefined,
            tag: page.path.split('/')[0],
          }
        })
      )
    })()

    return cachedIndexesPromise
  },
})
