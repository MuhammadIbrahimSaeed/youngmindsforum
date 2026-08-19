---
name: Skip link focus behavior
description: Preserve keyboard focus when navigating from a skip link to the main content landmark.
---

For the site skip link, prevent the browser's default anchor navigation, focus the main landmark programmatically, then update the URL hash and scroll the landmark into view without forced motion.

**Why:** Default hash navigation can move the viewport while leaving focus on the document body, which defeats the purpose of a skip link for keyboard and screen-reader users.

**How to apply:** When editing shared navigation or page layouts, keep the main landmark addressable and verify that activating the skip link leaves `document.activeElement` on that landmark. Do not force smooth scrolling in this flow so reduced-motion preferences remain respected.