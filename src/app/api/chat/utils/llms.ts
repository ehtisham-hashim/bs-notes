import { categories } from '@/lib/constants'
import { source } from '@/lib/source'

// ⚡ Bolt Optimization:
// Cache the LLMs.txt generation to prevent expensive synchronous file parsing (`source.getPages()`) on every chat request.
// Impact: Reduces CPU blocking from parsing all MDX files to O(1) cache lookup after the first call per cold start.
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
