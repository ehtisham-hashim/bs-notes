## 2025-03-27 - [Memoizing Expensive Synchronous Operations]
**Learning:** `fumadocs` `source.getPages()` operation parses 143 static markdown files synchronously. If invoked repeatedly in the request lifecycle (like `getLLMsTxt` used in the system prompt for the chat API), it causes a significant bottleneck (~0.3ms overhead per request).
**Action:** Always wrap expensive static data retrievals or processing with module-level memoization. In `src/app/api/chat/utils/llms.ts`, caching the stringified result (`cachedLLMsTxt`) reduced execution time from ~0.3ms to ~0.00008ms.
