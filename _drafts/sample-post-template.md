---
layout: post
title: "Writing Template Preview — Embedded Safety & Technical Notes"
date: 2026-12-24
summary: "Local draft preview demonstrating headings, tables, Rouge syntax highlighting, blockquotes, and KaTeX equations."
category: "Template"
tags:
  - "ISO 26262"
  - "Embedded Software"
  - "Template"
math: true
---

## Purpose of This Draft

This file lives in `_drafts/` so it is **never published** to live GitHub Pages. Preview it locally with:

```bash
bundle3.3 exec jekyll serve --drafts --livereload --host 127.0.0.1 --port 4000
```

> **Note:** To publish a real post, copy `_templates/post-template.md` into `_posts/YYYY-MM-DD-your-slug.md`.

## Formatting Checks

### Table

| Metric | Target | Standard |
| :--- | :--- | :--- |
| SPFM | >= 99% (ASIL D) | ISO 26262-5 |
| LFM | >= 90% (ASIL D) | ISO 26262-5 |

### Code Block

```c
#include <stdint.h>

static uint8_t check_range(uint16_t raw, uint16_t lo, uint16_t hi) {
    return (uint8_t)((raw >= lo) && (raw <= hi));
}
```

### KaTeX Equation

Inline math \( \lambda_{\mathrm{SPF}} + \lambda_{\mathrm{RF}} \) and display math:

$$
\mathrm{SPFM} = 1 - \frac{\sum (\lambda_{\mathrm{SPF}} + \lambda_{\mathrm{RF}})}{\sum \lambda}
$$
