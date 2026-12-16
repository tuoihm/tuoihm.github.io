# tuoihm.github.io

Minimalist GitHub Pages portfolio for **Hoang Minh Tuoi** (Master Computer Science, VGU), built with native Jekyll Markdown and KaTeX math support.

- **Live Site:** https://tuoihm.github.io/

## Structure

```text
tuoihm.github.io/
├── _config.yml                  # GitHub Pages Jekyll config (GFM Markdown + KaTeX)
├── _layouts/default.html        # Single minimal page layout
├── assets/css/style.css         # Minimalist typography & Markdown styles
├── index.md                     # Landing page (Personal Information + Courses)
└── courses/
    └── cv-perceptive-ai/        # Computer Vision & Perceptive AI pages
        ├── index.md
        ├── i1.md
        ├── i2.md
        ├── i3.md
        ├── i4.md
        └── group-project.md
```

## Editing Content

- **Landing page:** Edit `index.md` directly in Markdown to update personal info or add/edit course links.
- **Add a new course:**
  1. Add a link under `## Courses` in `index.md`, e.g. `- [Course Name](/courses/course-slug/)`.
  2. Create `courses/course-slug/index.md` with `permalink: /courses/course-slug/`.
- **LaTeX math:** Use `$$ ... $$` inline or as a display block on its own lines (rendered automatically with KaTeX).

## Local Preview (Optional)

```bash
bundle install
bundle exec jekyll serve --livereload
```
