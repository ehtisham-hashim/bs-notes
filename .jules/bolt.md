## 2024-03-22 - Module-level caching for source.getPages()
**Learning:** `source.getPages()` in Fumadocs is an expensive, synchronous, and blocking operation that parses all static markdown files.
**Action:** When `source.getPages()` results are needed in frequently-hit endpoints (like API routes or the chat API), cache the output at the module level to avoid re-parsing on every request per cold-start.
