
## 2025-04-01 - [Cache expensive source.getPages() call in chat API]
**Learning:** `source.getPages()` in `fumadocs` is a synchronous operation that parses all static markdown files. Calling it repeatedly on every request (e.g., inside `getLLMsTxt` used by the chat API) leads to significant memory and CPU bottlenecks.
**Action:** Always memoize or cache the results of expensive operations like `source.getPages()` at the module level in serverless API routes to prevent unnecessary re-execution.
