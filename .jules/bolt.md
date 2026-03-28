## 2024-05-14 - Cache expensive `source.getPages()` in API routes
**Learning:** `source.getPages()` is an expensive synchronous operation that parses all static markdown files. Running this on every API request causes unnecessary memory and CPU overhead.
**Action:** When using `source.getPages()` (or similar Fumadocs APIs) in serverless environments, always cache the result at the module level to avoid re-computing it on every request.
