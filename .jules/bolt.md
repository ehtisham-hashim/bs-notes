## 2024-03-17 - [SVG Virtual DOM Reconciliation Bypass]
**Learning:** Massive pure SVGs (like `DocsBackground` with 100+ paths) will undergo extremely expensive Virtual DOM reconciliation on every parent component re-render unless explicitly memoized.
**Action:** Always wrap large, static presentation components (especially SVGs) with `React.memo()` if they are rendered inside stateful/interactive client components.
