## 2024-05-24 - Module Level Caching for Expensive Synchronous Operations in Serverless APIs
**Learning:** `source.getPages()` in Fumadocs is an expensive synchronous operation that parses all static markdown files. Calling this on every chat request (`POST` to `/api/chat`) causes memory and CPU bottlenecks.
**Action:** Always memoize or cache the results of expensive synchronous operations like `source.getPages()` at the module level in serverless API routes to avoid redundant processing on every request.
