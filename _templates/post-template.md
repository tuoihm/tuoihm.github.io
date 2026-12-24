---
# How to publish a new post:
#   1. Copy this file to `_posts/YYYY-MM-DD-your-post-slug.md`
#      (or `_drafts/your-post-slug.md` to preview locally with `--drafts`).
#   2. Update `title`, `date`, `summary`, `category`, and `tags` below.
#   3. Write in standard GitHub-Flavored Markdown; KaTeX math works automatically.
layout: post
title: "Your Post Title"
date: 2026-12-24
summary: "One or two sentences summarizing the key takeaway of this technical note."
category: "Embedded Systems"
tags:
  - "ISO 26262"
  - "AUTOSAR"
math: true
---

## Overview

Start with a concise problem statement and context for the reader.

> **Key Takeaway:** Use blockquotes for design principles, safety notes, or quick summaries.

## Architecture / Technical Notes

Explain the core idea using subsections, bullet points, or tables.

| Component | Standard / Interface | Notes |
| :--- | :--- | :--- |
| ECU BSW | AUTOSAR Classic | Basic Software configuration |
| Safety Case | ISO 26262 Part 2 | Argument and work product links |

### Code Example

```c
/* Minimal MISRA-C friendly helper example */
#include <stdint.h>

uint32_t clamp_u32(uint32_t value, uint32_t min_val, uint32_t max_val) {
    if (value < min_val) {
        return min_val;
    }
    if (value > max_val) {
        return max_val;
    }
    return value;
}
```

### Math Formula (KaTeX)

Inline math uses `\( ... \)`, e.g., diagnostic coverage \( \mathrm{DC} = \frac{\lambda_{\mathrm{DD}}}{\lambda_{\mathrm{D}}} \).

Display equations use `$$ ... $$`:

$$
\mathrm{SPFM} = 1 - \frac{\sum \lambda_{\mathrm{SPF}} + \sum \lambda_{\mathrm{RF}}}{\sum \lambda}
$$

### Images

Place post images under `assets/img/writing/<post-slug>/` and link with a root-relative path:

```markdown
![Architecture diagram](/assets/img/writing/your-post-slug/diagram.png)
```

## References

1. Author / Standard, *Title*, Year.
