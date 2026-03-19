import type { Item, Root } from 'fumadocs-core/page-tree'
import { flattenTree, getPageTreeRoots } from 'fumadocs-core/page-tree'

export { flattenTree, getPageTreeRoots } from 'fumadocs-core/page-tree'

/**
 * normalize url
 * adapted from: https://github.com/fuma-nama/fumadocs/blob/dev/packages/ui/src/utils/is-active.ts
 */
export function normalize(url: string) {
  if (url.length > 1 && url.endsWith('/')) {
    return url.slice(0, -1)
  }
  return url
}

const treeCache = new WeakMap<Root, { true?: Map<string, Item>; false?: Map<string, Item> }>()

export function findPage(
  tree: Root,
  url: string,
  options?: {
    separateRoot?: boolean
  }
): Item | undefined {
  const { separateRoot = true } = options ?? {}

  let treeMaps = treeCache.get(tree)
  if (!treeMaps) {
    treeMaps = {}
    treeCache.set(tree, treeMaps)
  }

  const key = separateRoot ? 'true' : 'false'
  let pageMap = treeMaps[key]

  if (!pageMap) {
    pageMap = new Map<string, Item>()
    const roots = separateRoot ? getPageTreeRoots(tree) : [tree]
    if (tree.fallback) {
      roots.push(tree.fallback)
    }

    for (const root of roots) {
      const list = flattenTree(root.children)
      for (const item of list) {
        if (item.url) {
          const normalized = normalize(item.url)
          // Pre-compute normalized URL for faster lookups, but only keep the first match
          // to match the previous list.find() behavior exactly.
          if (!pageMap.has(normalized)) {
            pageMap.set(normalized, item)
          }
        }
      }
    }

    treeMaps[key] = pageMap
  }

  return pageMap.get(normalize(url))
}
