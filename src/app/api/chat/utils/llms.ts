import { categories } from '@/lib/constants'
import { source } from '@/lib/source'

// Cache the generated LLMs text to prevent rebuilding it on every chat API request.
// Since `source.getPages()` iterates over 191+ pages and the documentation is static
// during runtime, generating this string once saves significant CPU cycles and memory allocations.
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
