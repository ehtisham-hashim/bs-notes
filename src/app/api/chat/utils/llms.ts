import { categories } from '@/lib/constants'
import { source } from '@/lib/source'

// ⚡ Bolt: Cache the generated LLMs context text to prevent synchronous, blocking
// calls to `source.getPages()` on every single chat API request. This saves CPU
// cycles and prevents redundant memory allocations during active chat streams.
let cachedLLMsTxt: string | null = null

export function getLLMsTxt() {
  if (cachedLLMsTxt) {
    return cachedLLMsTxt
  }
  const scanned: string[] = []
  scanned.push('# Docs')

  const map = new Map<string, string[]>()

  for (const page of source.getPages()) {
    const dir = page.path.split('/')[0]
    const list = map.get(dir) ?? []
    list.push(`- [${page.data.title}](${page.url}): ${page.data.description}`)
    map.set(dir, list)
  }

  for (const [key, value] of map) {
    scanned.push(`## ${categories[key]}`)
    scanned.push(value.join('\n'))
  }

  cachedLLMsTxt = scanned.join('\n\n')
  return cachedLLMsTxt
}
