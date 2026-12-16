# Short VGU PDF Reports (`reports/`)

Every graded assignment in **Computer Vision & Perceptive AI** requires a **short PDF report for the VGU record** that:

1. Summarizes the GitHub Pages **Results** page (full details stay on the Results page).
2. Contains **clickable links** to the **Results page**, **GitHub Code repository**, and **YouTube Video (~10 min)**.
3. Includes an **AI Disclosure Statement** (and an **Individual Contribution Statement** for the Group Research Project).

## Target File Naming Convention

Store final exported PDFs inside their course subfolder:

```text
reports/
└── cv-perceptive-ai/
    ├── i1-report.pdf
    ├── i2-report.pdf
    ├── i3-report.pdf
    ├── i4-report.pdf
    └── group-report.pdf
```

## Two Ways to Generate Each Short PDF

### Option A — Print Directly from the Built-in HTML/CSS Template (Recommended)

1. Duplicate `reports/template.md` (or edit a temporary draft page locally, e.g., `reports/i1-draft.md`) and update its YAML front matter (`report_title`, `assignment_code`, `submission_date`, `results_url`, `code_url`, `video_url`) and concise summary tables.
2. Open the rendered page in Chrome or Edge (`/reports/template/` on GitHub Pages or local Jekyll preview).
3. Click **Print / Save as PDF** with:
   - **Destination:** Save as PDF
   - **Paper size:** A4, Portrait
   - **Margins:** Default (controlled via `@page`)
   - **Options:** Enable **Background graphics** (headers/footers off)
4. Verify in a PDF reader that all three links (**Results Page**, **Code Repository**, **YouTube Video**) are clickable.
5. Save the PDF to `reports/cv-perceptive-ai/<id>-report.pdf` and set `pdf_ready: true` in `_data/course_items/cv-perceptive-ai.yml`.

### Option B — Author in LaTeX / Overleaf

1. Compile a 1–3 page summary PDF using `\usepackage[hidelinks]{hyperref}` so all URLs remain clickable.
2. Place the compiled PDF into `reports/cv-perceptive-ai/<id>-report.pdf`.
3. Set `pdf_ready: true` in `_data/course_items/cv-perceptive-ai.yml`.
