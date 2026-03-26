## 2024-05-24 - Module Level Caching for source.getPages()
**Learning:** `source.getPages()` in Fumadocs is an expensive synchronous operation that parses all static markdown files. Calling it synchronously on every request (like in `getLLMsTxt()`) can block the Node.js event loop and lead to high API latency.
**Action:** Always memoize or cache the results of `source.getPages()` at the module level in serverless API routes to avoid this performance bottleneck on frequent requests.
