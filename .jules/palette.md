## 2024-03-20 - Missing ARIA Labels on Custom AI Search Action Buttons
**Learning:** In custom interactive components like the AI Search panel, auxiliary icon-only buttons (like clear, stop generation, send message) are frequently overlooked for ARIA labels because they are viewed as secondary functionality or self-explanatory visually. However, for screen reader users, the absence of these labels creates silent, untraversable traps that hinder usage of critical interactive features.
**Action:** When auditing custom or rich interactive components (especially ones dynamically adding chat/search actions), explicitly verify that every icon-only button provides a descriptive `aria-label` detailing its function.
## 2024-05-14 - Icon-only buttons lacking ARIA labels
**Learning:** Found multiple instances where icon-only buttons (e.g., "Copy Markdown") lacked `aria-label` attributes.
**Action:** Always ensure icon-only buttons have descriptive `aria-label`s for screen reader accessibility. Check `src/components` for similar occurrences.
