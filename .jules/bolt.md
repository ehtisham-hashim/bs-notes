## 2024-11-20 - Expensive synchronous operations in API routes

**Learning:** `source.getPages()` in Fumadocs is an expensive synchronous operation that parses static markdown files. Calling it on every serverless API request (e.g., in a chat API route where it constructs an LLM system prompt) causes memory and CPU bottlenecks under load.

**Action:** Memoize the result of such operations at the module level in API routes, so the operation only runs once per container lifecycle instead of once per request.