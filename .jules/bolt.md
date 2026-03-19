
## 2025-02-17 - Caching Static String Outputs in Vercel AI SDK Server Routes
**Learning:** Found that generating large static strings using heavy operations like `source.getPages()` in API route calls across Next.js API routes blocks event loops unnecessarily. Specifically, the Chat API (`src/app/api/chat/route.ts`) constructed the entire `getLLMsTxt()` prompt text representing the entire documentation site map on *every single request*.
**Action:** When a computed resource doesn't change during the lifetime of a lambda or Node server (e.g. mapping site contents into LLM prompts), memoize it at the module scope using a singleton variable so subsequent requests don't repeatedly traverse the file tree or re-concatenate large maps.
