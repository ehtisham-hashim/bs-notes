import { categories } from '@/lib/constants'
import { source } from '@/lib/source'

let cachedLLMsTxt: string | null = null;

export function getLLMsTxt() {
  if (cachedLLMsTxt !== null) {
    return cachedLLMsTxt;
  }

  const scanned: string[] = []
  scanned.push('# Docs')

  const map = new Map<string, string[]>()

  // source.getPages() is an expensive synchronous operation
  // Cache the generated string at the module level to prevent
  // blocking FumaDocs parsing on every chat API request.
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

  cachedLLMsTxt = scanned.join('\n\n');
  return cachedLLMsTxt;
}
