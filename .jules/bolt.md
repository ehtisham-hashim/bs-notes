
## 2025-02-17 - [Fumadocs `source.getPages` Optimization]
**Learning:** `source.getPages()` from Fumadocs requires iterating over all static pages and parsing their frontmatter/content references. Calling this synchronously on every incoming API request (e.g., in a chat API handler to build a context string) is a significant CPU and memory bottleneck, especially as documentation grows. Note: `initAdvancedSearch` from `fumadocs-core` internally caches its `indexes` callback, so calling `source.getPages()` there is fine.
**Action:** Always memoize or cache the results of `source.getPages()` at the module level in serverless API routes that run on every request.
