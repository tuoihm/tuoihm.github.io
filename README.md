# tuoihm.github.io

Personal portfolio and technical writing site for **Hoang Minh Tuoi** (Software Engineer experienced in automotive embedded software, functional safety, cybersecurity, and Linux), built with native GitHub Pages Jekyll, YAML-driven content, one hand-written stylesheet (**Ink & Iris** dark default + **Bone & Rust** light toggle), and KaTeX math support.

- **Live Site:** https://tuoihm.github.io/

## Structure

```text
tuoihm.github.io/
├── _config.yml                  # GitHub Pages Jekyll config (GFM Markdown, Rouge, SEO, /writing/ permalinks)
├── _data/
│   ├── profile.yml              # Section 01 & 07 — Hero copy, facts strip, social & contact links
│   ├── experience.yml           # Section 02 — Minimal project-based work history
│   ├── projects.yml             # Section 03 — Filter categories & project cards
│   ├── certifications.yml       # Section 04 — International certifications
│   ├── writing.yml              # Section 05 — Writing intro & optional external links
│   ├── education.yml            # Section 06 — Degree summaries (Master & Bachelor)
│   └── master_program.yml       # Master program student info & extensible course roadmap
├── _includes/
│   ├── brand-mark.html          # Inline geometric SVG mark
│   ├── head.html                # Meta tags, Space Grotesk font, theme init, conditional KaTeX
│   └── sidebar.html             # Sticky numbered sidebar (01–07) + mobile drawer + theme toggle
├── _layouts/
│   ├── home.html                # Single-page portfolio landing layout
│   ├── default.html             # Prose + KaTeX layout for subpages & archive pages
│   └── post.html                # Writing article layout (date, reading time, tags, prev/next nav)
├── _posts/                      # Published Writing articles (`YYYY-MM-DD-your-slug.md`)
├── _drafts/                     # Unpublished local drafts (preview with `--drafts`)
├── _templates/
│   ├── post-template.md         # Copy-ready Markdown post starter (excluded from production build)
│   └── course-template.md       # Copy-ready Master course page starter (excluded from production build)
├── education/
│   └── master-cs/index.md       # Dedicated Master program & Course Roadmap page (`/education/master-cs/`)
├── writing/
│   └── index.md                 # Writing archive page (`/writing/`)
├── courses/
│   └── cv-perceptive-ai/        # Master coursework pages (`/courses/cv-perceptive-ai/`)
├── assets/
│   ├── favicon.svg              # Matching SVG favicon
│   ├── css/style.css            # Dual-theme design system & Markdown prose styles
│   └── js/main.js               # Theme toggle, mobile nav, scroll-spy, project filters
└── index.md                     # Landing page entry point (layout: home)
```

## Editing Portfolio Content

- **Profile, Hero, Facts & Contact:** Edit `_data/profile.yml`.
- **Experience:** Edit `_data/experience.yml` (Duration, Project Name, Role, Tech Stack).
- **Projects:** Edit `_data/projects.yml` (set `category` to match `filters[*].id` if filters are enabled).
- **International Certifications:** Edit `_data/certifications.yml` (add optional `url` or `year` per card).
- **Education & Master Course Roadmap:** Edit `_data/education.yml` for landing-page degree summaries and `_data/master_program.yml` to add semesters or courses to `/education/master-cs/`. To create a new course page, copy `_templates/course-template.md` to `courses/<course-slug>/index.md`.

## Publishing a New Writing Post

1. **Copy the starter template** into `_posts/` using Jekyll's date-prefixed filename format:
   ```bash
   cp _templates/post-template.md _posts/2026-12-24-my-first-post.md
   ```
   *(Or copy into `_drafts/my-first-post.md` while drafting; drafts are hidden from GitHub Pages until moved to `_posts/`.)*
2. **Edit the front matter** (`title`, `date`, `summary`, `category`, `tags`) and write your content in GitHub-Flavored Markdown.
   - KaTeX math works automatically on every post: inline `\( ... \)` and display `$$ ... $$`.
   - Syntax highlighting uses Rouge (` ```c `, ` ```python `, ` ```bash `, etc.).
   - Place post images in `assets/img/writing/<post-slug>/` and reference as `/assets/img/writing/<post-slug>/image.png`.
3. **Preview locally** and push to `main` — your post automatically appears in **Section 05 Writing** on the home page, on `/writing/`, and at `/writing/YYYY/MM/<slug>/`.

*(To list an external article hosted elsewhere, append an entry with `external: true` to `_data/writing.yml`.)*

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

To include unpublished drafts from `_drafts/` (including `_drafts/sample-post-template.md`):

```bash
bundle3.3 exec jekyll serve --drafts --livereload --host 127.0.0.1 --port 4000
```

Then open **http://127.0.0.1:4000/** in your browser.
