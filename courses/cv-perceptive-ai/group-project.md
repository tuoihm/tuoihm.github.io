---
layout: report
title: "Group Research Project — Perception for Autonomous Systems"
subtitle: "Progressive 10-section research report (Milestones G1–G6) covering literature survey, published result reproduction, controlled experimentation, and analysis."
description: "Results page for the Group Research Project — Computer Vision & Perceptive AI, VGU."
course_slug: "cv-perceptive-ai"
assignment_id: "group-project"
permalink: /courses/cv-perceptive-ai/group-project/
---

## Project Metadata & Milestone Tracker (G1–G6)

This page carries the full Group Research Project report (target length: equivalent to a **10-to-15-page paper** in English). Milestones **G1 through G4** are published as progressive updates to this same page, culminating in the **G5 final submission (2 March 2027)** and **G6 presentation & individual defence (3–4 March 2027)**.

### Team Composition (3–4 Members)

| Member # | Full Name | Student ID | Primary Responsibilities |
| :---: | :--- | :---: | :--- |
| 1 | Hoang Minh Tuoi | 21026023 | *TBD (Updated at G1 Proposal)* |
| 2 | *Team Member 2 (TBD)* | *TBD* | *TBD* |
| 3 | *Team Member 3 (TBD)* | *TBD* | *TBD* |
| 4 | *Optional: Team Member 4* | *TBD* | *TBD* |

### Milestone Progress

| Code | Deadline (23:59 ICT) | Milestone Deliverable | Status |
| :---: | :--- | :--- | :---: |
| **G1** | 24 December 2026 | Group members, approved topic, problem significance, 3–5 initial papers, expected datasets/benchmarks, initial task division | Planned |
| **G2** | 14 January 2027 | Survey of 8–12 papers, close reading of ≥ 3 papers (≥ 2 within last 3 years), comparison & open gaps | Planned |
| **G3** | 21 January 2027 | Research questions & hypotheses, methodology, datasets, metrics, baselines, reproduction & new experiment plan | Planned |
| **G4** | 17 February 2027 | Runnable shared repository, baseline reproduction, preliminary quantitative & qualitative results, open issues plan | Planned |
| **G5** | 2 March 2027 | Finished results page, short VGU PDF, final repository, ~10-min YouTube video, presentation slides, contributions & AI disclosure | Planned |
| **G6** | 3–4 March 2027 | 15-minute team presentation and individual defence in class | Planned |

---

## 1. Title and Abstract

- **Approved Research Topic Title:** *[Insert lecturer-approved project title connected to an autonomous system, robot, or its perception pipeline — TBD at G1]*
- **Abstract:** *[Concise 150–250 word summary covering the perception problem, research gap, research question/hypothesis, reproduced and compared methods, key quantitative findings, and conclusions — finalized at G5.]*

---

## 2. Introduction

*Introduce the perception problem in the context of an autonomous system or robot:*
- Practical motivation and real-world stakes of the chosen perception task.
- Why current methods face challenges (e.g., occlusion, sensor noise, domain shift, real-time compute constraints).
- Summary of this project's scope, reproduction target, research questions, and main contributions.

---

## 3. Related Work and State-of-the-Art Analysis

### 3.1 Broad Literature Survey (8–12 Papers)

*Target for G1: 3–5 initial papers. Expanded at G2 to 8–12 research papers.*

| # | Citation / Paper | Year | Task / Modality | Core Idea | Dataset(s) | Key Metric / Result | Close Read? |
| :---: | :--- | :---: | :--- | :--- | :--- | :--- | :---: |
| 1 | *[Paper 1 — TBD]* | TBD | TBD | TBD | TBD | TBD | Yes / No |
| 2 | *[Paper 2 — TBD]* | TBD | TBD | TBD | TBD | TBD | Yes / No |
| 3 | *[Paper 3 — TBD]* | TBD | TBD | TBD | TBD | TBD | Yes / No |
| 4–12 | *[Add remaining surveyed papers at G2]* | — | — | — | — | — | — |

### 3.2 Close Reading of Core Papers (At Least 3 Papers; ≥ 2 Published Within Last 3 Years)

#### Paper A: *[Title, Authors, Venue, Year — TBD]*
1. **Problem Definition:** *TBD*
2. **Motivation and Research Gap:** *TBD*
3. **Main Idea and Scientific Contribution:** *TBD*
4. **Model Architecture and Mathematical Formulation:** *TBD (use `$$...$$` for equations)*
5. **Training Strategy and Loss Function:** *TBD*
6. **Datasets and Evaluation Protocol:** *TBD*
7. **Experimental Results and Ablations:** *TBD*
8. **Strengths and Limitations:** *TBD*

#### Paper B: *[Title, Authors, Venue, Year — TBD]*
*(Cover the exact same 8 required aspects above.)*

#### Paper C: *[Title, Authors, Venue, Year — TBD]*
*(Cover the exact same 8 required aspects above.)*

### 3.3 Cross-Method Comparison & Open Research Gaps

*Compare the surveyed methods directly, highlight which architectural or training differences actually matter, and clearly identify the open questions that motivate Section 4.*

---

## 4. Research Questions and Hypotheses

- **Research Question (RQ1):** *[State a focused, testable research question emerging directly from the literature gaps identified in Section 3.]*
- **Hypothesis (H1):** *[State the falsifiable hypothesis that the controlled experiment can support or weaken.]*
- **Scope & Verification Criteria:** *[Define exact experimental scope, control variables, and what quantitative/qualitative outcome will support vs. refute H1.]*

---

## 5. Methodology and Experimental Design

### 5.1 Published Result Reproduction Plan
- **Target Paper & Reported Result:** *[Specify the exact published method, official repo/implementation, checkpoint/training regime, and benchmark subset being reproduced.]*

### 5.2 Compared Methods (At Least Two Methods)
- **Method 1 (Baseline / Reproduced Method):** *TBD*
- **Method 2 (Comparator / Improved Variant):** *TBD*
- *(Optional)* Method 3 / Ablation variants (architecture, loss, or training strategy study).

### 5.3 Probing Experiments (Property, Limitation, or Generalization)
- *Describe targeted experiments that stress-test a specific property, failure mode, robustness under corruption/occlusion, or cross-domain generalization.*

### 5.4 Datasets, Evaluation Protocol & Fairness Controls
- Datasets and splits, exact task-appropriate metrics, computational cost / parameter count / inference time profiling protocol, random seeds, and reproducibility checklist from the shared team GitHub repository.

---

## 6. Experimental Results

### 6.1 Baseline Reproduction Verification

| Method / Benchmark | Reported Metric (Paper) | Our Reproduced Metric | Deviation &amp; Explanation |
| :--- | :---: | :---: | :--- |
| *[Target Paper Method — TBD]* | TBD | TBD | TBD |

### 6.2 Main Quantitative & Efficiency Comparison

| Method | Primary Metric 1 | Primary Metric 2 | # Parameters (M) | Compute (GFLOPs / VRAM) | Inference Time (ms) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Method 1 (TBD) | TBD | TBD | TBD | TBD | TBD |
| Method 2 (TBD) | TBD | TBD | TBD | TBD | TBD |

### 6.3 Probing / Ablation Studies & Qualitative Failure Cases

<div class="figure-grid">
  <figure class="figure-placeholder">
    <div class="figure-placeholder-box">
      <strong>Quantitative / Probing Comparison Plot (Pending)</strong><br>
      <code>assets/images/cv-perceptive-ai/group/main_comparison.png</code>
    </div>
    <figcaption><strong>Figure 1.</strong> Quantitative comparison and robustness/probing experiment curves.</figcaption>
  </figure>
  <figure class="figure-placeholder">
    <div class="figure-placeholder-box">
      <strong>Qualitative Predictions &amp; Failure Cases (Pending)</strong><br>
      <code>assets/images/cv-perceptive-ai/group/failure_cases.png</code>
    </div>
    <figcaption><strong>Figure 2.</strong> Qualitative comparisons highlighting representative success and failure cases.</figcaption>
  </figure>
</div>

---

## 7. Analysis and Discussion

- **Hypothesis Verdict:** State explicitly whether the measured evidence supports, partially supports, or weakens the hypothesis from Section 4, and why.
- **Key Insights:** Interpret quantitative differences alongside qualitative failure cases and compute/latency trade-offs.
- **Response to Earlier Milestone Feedback:** Document how lecturer comments from G1–G4 were addressed in subsequent iterations.

---

## 8. Limitations and Ethical Considerations

- **Study Limitations:** Scope constraints, hardware/compute limits, dataset scale, and threats to validity.
- **Ethics, Privacy & Dataset Bias:** Safety risks in autonomous/robotic deployment, demographic/environmental dataset biases, privacy considerations for sensor/camera capture, and responsible deployment safeguards.

---

## 9. Conclusion and Future Work

- Concise synthesis of key experimental findings and scientific takeaways.
- Concrete, credible next steps for extending this study beyond the course term.

---

## 10. References

*Include complete, verified bibliographic entries (only papers actually read and cited above — no fabricated citations).*

1. *[Reference 1 — TBD]*
2. *[Reference 2 — TBD]*

---

## Individual Contribution Statement

*Required on both the Results page and the short VGU PDF report (Group Project Brief, Sections 8 & 11.5).*

| Member | Student ID | Concrete Contributions (Literature, Code, Experiments, Report, Video/Slides) | Share / Role |
| :--- | :---: | :--- | :---: |
| Hoang Minh Tuoi | 21026023 | *TBD — state exact verified ownership before G5* | TBD |
| *Team Member 2* | *TBD* | *TBD* | TBD |
| *Team Member 3* | *TBD* | *TBD* | TBD |
| *Team Member 4 (if applicable)* | *TBD* | *TBD* | TBD |

---

## AI Disclosure Statement

{% include ai-disclosure.html scope="group" assignment_code="CV-PAI · Group Research Project" %}
