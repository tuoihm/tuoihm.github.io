# tuoihm.github.io — Academic Coursework Portfolio

Personal GitHub Pages portfolio for **Hoang Minh Tuoi** (Student ID: `21026023`, Vietnamese-German University — VGU), built with **GitHub Pages–native Jekyll + Markdown** in English and architected to support **multiple courses**.

- **Live Site:** https://tuoihm.github.io/
- **Active Featured Course:** Computer Vision & Perceptive AI (Dec 2026 – Mar 2027, Lecturer: Thanh-Sach Le)

---

## Site Architecture & Directory Map

```text
tuoihm.github.io/
├── _config.yml                            # GitHub Pages safe-mode Jekyll config
├── _data/
│   ├── profile.yml                        # Student info (Hoang Minh Tuoi, ID 21026023, VGU)
│   ├── courses.yml                        # Multi-course registry (displayed on landing page & navbar)
│   └── course_items/
│       └── cv-perceptive-ai.yml           # Single source of truth for I1–I4 & Group Project links
├── _layouts/
│   ├── default.html                       # Base shell (Light/Dark theme, KaTeX, optional Three.js)
│   ├── home.html                          # Multi-course landing page (Hero, Filter Bar, Course Sections)
│   ├── course.html                        # Standalone Course Hub layout (/courses/<slug>/)
│   ├── report.html                        # Results page layout (4-link bar, Sticky Auto-TOC, Prose)
│   └── pdf-report.html                    # A4 print-to-PDF layout for short VGU reports
├── _includes/
│   ├── head.html                          # SEO meta, fonts, KaTeX, conditional Three.js import map
│   ├── header.html                        # Sticky navbar with dynamic Courses dropdown & theme toggle
│   ├── footer.html                        # Footer & academic integrity notice
│   ├── assignment-card.html               # 4-link submission card (Results, PDF, Code, Video)
│   ├── submission-bar.html                # Top 4-link status bar on every Results page
│   ├── status-banner.html                 # Transparent "Pending experiment" banner
│   ├── ai-disclosure.html                 # Reusable mandatory AI Disclosure Statement
│   └── pointcloud-viewer.html             # Embedded Three.js 3D point cloud viewer for I4
├── assets/
│   ├── css/
│   │   ├── main.css                       # Clean Academic Research theme (Light + Dark)
│   │   └── print-report.css               # A4 print layout for short VGU PDF reports
│   ├── js/
│   │   ├── main.js                        # Theme toggle, course filter, dropdowns, Sticky TOC scroll-spy
│   │   └── pointcloud-viewer.js           # Three.js PLYLoader + OrbitControls viewer
│   ├── images/cv-perceptive-ai/{i1..i4,group}/
│   └── pointclouds/cv-perceptive-ai/      # Exported .ply clouds for interactive I4 viewer
├── courses/
│   └── cv-perceptive-ai/
│       ├── index.md                       # /courses/cv-perceptive-ai/ (Course Hub)
│       ├── i1-image-classification.md     # /courses/cv-perceptive-ai/i1/
│       ├── i2-detection-segmentation.md   # /courses/cv-perceptive-ai/i2/
│       ├── i3-action-recognition.md       # /courses/cv-perceptive-ai/i3/
│       ├── i4-stereo-3d.md                # /courses/cv-perceptive-ai/i4/
│       └── group-project.md               # /courses/cv-perceptive-ai/group-project/
├── reports/
│   ├── cv-perceptive-ai/                  # Target folder for final exported short VGU PDFs
│   ├── template.md                        # /reports/template/ (Print-to-PDF template)
│   └── README.md                          # PDF export instructions
└── index.md                               # Root landing page (layout: home)
```

---

## Updating an Assignment Before Submission

Every assignment's metadata and **4 official submission links** (**Results**, **PDF Report**, **Code**, **Video**) are managed in a single file:

1. Edit `_data/course_items/cv-perceptive-ai.yml`:
   - Set `status: "in-progress"` or `"submitted"`.
   - Upload the final PDF to `reports/cv-perceptive-ai/<id>-report.pdf` and flip `pdf_ready: true`.
   - Paste the assignment's GitHub repository URL into `code:` and YouTube presentation URL into `video:`.
2. Fill in the verified data, metrics, figures, and analysis in `courses/cv-perceptive-ai/<assignment>.md`.
3. Update the **AI Disclosure Statement** (and **Individual Contribution Statement** for the Group Project) on both the Results page and the short PDF report.
4. Commit and push to `main` — GitHub Pages rebuilds automatically.

---

## Adding a New Course

This site is built to host multiple VGU courses cleanly without filename or URL collisions:

1. **Register the course** in `_data/courses.yml` with a unique `slug` (e.g., `deep-learning`), `show_on_home: true`, and `hub_url: "/courses/deep-learning/"`.
2. **Create its submissions file** at `_data/course_items/<slug>.yml` following the schema in `_data/course_items/cv-perceptive-ai.yml`.
3. **Add its pages** under `courses/<slug>/`:
   - `courses/<slug>/index.md` with `layout: course`, `course_slug: "<slug>"`, `permalink: /courses/<slug>/`.
   - One Markdown Results page per assignment with `layout: report`, `course_slug: "<slug>"`, `assignment_id: "<id>"`.
4. **Store assets under course namespaces:** `assets/images/<slug>/` and `reports/<slug>/`.

The Landing Page filter tabs, Course Directory cards, and top navbar `Courses` dropdown automatically include the new course.

---

## Authoring Tips (Markdown, Math & 3D Viewer)

- **LaTeX Math (GitHub Pages Kramdown + KaTeX):**
  - Use `$$ ... $$` inline within a paragraph (e.g., `$$Z = \frac{f B}{d}$$`) and `$$ ... $$` on its own blank-line-separated block for display equations. Kramdown preserves math safely as `<script type="math/tex">` tags, which KaTeX renders automatically.
- **Figures:** Save PNG/SVG plots inside `assets/images/cv-perceptive-ai/<assignment>/` and replace `.figure-placeholder` blocks with standard Markdown or HTML `<figure>` tags using `{{ '/assets/images/...' | relative_url }}`.
- **I4 3D Point Clouds:** Export `.ply` files (with RGB vertex colors) to both the dedicated I4 code repository and `assets/pointclouds/cv-perceptive-ai/`, then update `<select id="pc-scene-select">` in `_includes/pointcloud-viewer.html` to match your filenames.

---

## Optional Local Preview

GitHub Pages builds this site natively with zero GitHub Actions configuration. If you install Ruby locally, you can also preview changes before pushing:

```bash
bundle install
bundle exec jekyll serve --livereload
```
