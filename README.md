# tuoihm.github.io

Academic coursework portfolio for **Hoang Minh Tuoi** (Master Computer Science, VGU), built with native GitHub Pages Jekyll, YAML-driven content, one hand-written stylesheet (**Ink & Iris** dark default + **Bone & Rust** light toggle), and KaTeX math support.

- **Live Site:** https://tuoihm.github.io/

## Structure

```text
tuoihm.github.io/
├── _config.yml                  # GitHub Pages Jekyll config (GFM Markdown + Rouge + SEO)
├── _data/
│   ├── profile.yml              # Hero copy, facts strip, social & contact links
│   ├── courses.yml              # Section 02 — Courses & deliverable shortcuts
│   ├── projects.yml             # Section 03 — Filter categories & project cards
│   ├── experience.yml           # Section 04 — Experience timeline
│   ├── writing.yml              # Section 05 — Technical reports & notes
│   └── education.yml            # Section 06 — Degrees & 3-column summary grid
├── _includes/
│   ├── brand-mark.html          # Inline geometric SVG mark
│   ├── head.html                # Meta tags, Space Grotesk font, theme init, conditional KaTeX
│   └── sidebar.html             # Sticky numbered sidebar (01–07) + mobile drawer + theme toggle
├── _layouts/
│   ├── home.html                # Single-page portfolio landing layout
│   └── default.html             # Unified v2 Markdown + KaTeX layout for course subpages
├── assets/
│   ├── favicon.svg              # Matching SVG favicon
│   ├── css/style.css            # Dual-theme design system & Markdown prose styles
│   └── js/main.js               # Theme toggle, mobile nav, scroll-spy, project filters
├── index.md                     # Landing page entry point (layout: home)
└── courses/
    └── cv-perceptive-ai/        # Computer Vision & Perceptive AI pages (pure Markdown)
        ├── index.md
        ├── i1.md
        ├── i2.md
        ├── i3.md
        ├── i4.md
        └── group-project.md
```

## Editing Content

- **Profile, Hero, Facts & Contact:** Edit `_data/profile.yml`.
- **Add or update Courses:** Edit `_data/courses.yml` and create `courses/<slug>/index.md` with `permalink: /courses/<slug>/`.
- **Add or filter Projects:** Edit `_data/projects.yml` (set `category` to match one of `filters[*].id`).
- **Update Experience, Writing, or Education:** Edit `_data/experience.yml`, `_data/writing.yml`, or `_data/education.yml`.
- **LaTeX math on course pages:** Use `$$ ... $$` (display) or `\( ... \)` (inline) in Markdown; KaTeX auto-renders automatically on every non-home page (or add `math: true` in front matter).

## Local Preview

### 1. One-Time Setup (Ubuntu / Debian)

```bash
sudo apt-get update && sudo apt-get install -y ruby-dev build-essential
bundle3.3 config set --local path 'vendor/bundle'
bundle3.3 install
```

### 2. Start Local Server

```bash
bundle3.3 exec jekyll serve --livereload --host 127.0.0.1 --port 4000
```

Then open **http://127.0.0.1:4000/** in your browser (changes to `_data/*.yml`, CSS, or Markdown rebuild and reload automatically).

*(Use `bundle` instead of `bundle3.3` if your system provides `bundle` directly on `PATH`.)*
