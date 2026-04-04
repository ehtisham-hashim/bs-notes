## 2024-06-25 - [Cached expensive document parsing]
**Learning:** `source.getPages()` from Fumadocs is a synchronous operation that parses all markdown files in `content/docs/`. Calling it on every API route invocation creates a severe CPU and memory bottleneck as the documentation size grows.
**Action:** When using `source.getPages()` or similar Fumadocs APIs in serverless routes (like the chat API), cache the result at the module level.
