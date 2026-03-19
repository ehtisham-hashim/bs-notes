
## 2024-03-18 - [Page Tree Flattening Overhead]
**Learning:** The Next.js layout was calling `findPage` which dynamically flattened the Fumadocs page tree recursively on every single route change/navigation.
**Action:** Use a `WeakMap<Root, Map<string, Item>>` to cache the flattened URL-to-item mappings for page trees to turn an O(N) flattening and search into an O(1) Map lookup.
