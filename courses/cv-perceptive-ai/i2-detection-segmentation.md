---
layout: report
title: "I2. Object Detection and Segmentation"
subtitle: "Synthetic multi-object occlusion benchmark comparing recent YOLO versions and RF-DETR for detection against custom PyTorch U-Net and UNETR++ models for segmentation."
description: "Results page for Individual Assignment I2 (Object Detection and Segmentation) — Computer Vision & Perceptive AI, VGU."
course_slug: "cv-perceptive-ai"
assignment_id: "i2"
permalink: /courses/cv-perceptive-ai/i2/
---

## 1. Overview & Objectives

This assignment builds a controlled synthetic multi-object benchmark with variable overlap and occlusion, then evaluates two core dense-prediction tasks:

1. **Object Detection:** Train or fine-tune the **three most recent YOLO versions** and **RF-DETR** (published models and libraries permitted).
2. **Segmentation:** Implement both a **U-Net-type** architecture and a **UNETR++-type** architecture—including their training loops—**from scratch in PyTorch**.

Models are compared within each task and explicitly analyzed across **different levels of object occlusion**.

---

## 2. Synthetic Dataset Construction

### 2.1 Generation Pipeline

- **Source Object Dataset:** *[Same kind as I1, e.g., MNIST / Fashion-MNIST — TBD]*
- **Canvas Size:** *[160 × 160 or 240 × 240 pixels — TBD]*
- **Objects per Image:** *[Min–Max object count per canvas — TBD]*
- **Geometric Variations:** Scaling range, rotation angle range, and random translation constraints.
- **Overlap & Occlusion Regimes:** Explicit stratification into occlusion tiers (e.g., *No/Low*, *Moderate*, *Heavy* pairwise IoU/area occlusion) so test-time occlusion robustness can be measured quantitatively.

### 2.2 Labels & Directory Layout

Labels are generated simultaneously as each synthetic image is composited:
- **Class label** for each placed object.
- **Bounding boxes** stored in standard **YOLO directory layout** (`images/{train,val,test}`, `labels/{train,val,test}` with normalized `class x_center y_center width height`, plus `data.yaml`).
- **Segmentation masks** stored as pixel-aligned class-index / instance masks ready for PyTorch segmentation training.

### 2.3 Dataset Splits & Occlusion Distribution

| Split | Images | Total Object Instances | Low Occlusion | Medium Occlusion | High Occlusion |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Training | TBD | TBD | TBD | TBD | TBD |
| Validation | TBD | TBD | TBD | TBD | TBD |
| Test | TBD | TBD | TBD | TBD | TBD |
| **Total** | **TBD** | **TBD** | **TBD** | **TBD** | **TBD** |

<div class="figure-grid figure-grid-3">
  <figure class="figure-placeholder">
    <div class="figure-placeholder-box">
      <strong>Synthetic Composite (Pending)</strong><br>
      <code>assets/images/cv-perceptive-ai/i2/sample_image.png</code>
    </div>
    <figcaption><strong>Figure 1a.</strong> Synthetic multi-object input image (160×160 or 240×240).</figcaption>
  </figure>
  <figure class="figure-placeholder">
    <div class="figure-placeholder-box">
      <strong>YOLO Ground-Truth Boxes (Pending)</strong><br>
      <code>assets/images/cv-perceptive-ai/i2/sample_bboxes.png</code>
    </div>
    <figcaption><strong>Figure 1b.</strong> Generated class labels and bounding boxes in YOLO layout.</figcaption>
  </figure>
  <figure class="figure-placeholder">
    <div class="figure-placeholder-box">
      <strong>Segmentation Mask (Pending)</strong><br>
      <code>assets/images/cv-perceptive-ai/i2/sample_mask.png</code>
    </div>
    <figcaption><strong>Figure 1c.</strong> Aligned pixel-level segmentation mask generated during composition.</figcaption>
  </figure>
</div>

---

## 3. Object Detection (YOLO Family & RF-DETR)

### 3.1 Models & Training Setup

State the exact library versions, model scales, initialization (pretrained vs. from scratch), input resolution, epochs, and evaluation settings for:
- **YOLO (3rd Most Recent Version):** *[Specify exact version & scale — TBD]*
- **YOLO (2nd Most Recent Version):** *[Specify exact version & scale — TBD]*
- **YOLO (Most Recent Version):** *[Specify exact version & scale — TBD]*
- **RF-DETR:** *[Specify exact variant & configuration — TBD]*

### 3.2 Detection Results (Test Split)

| Model | Precision | Recall | mAP@0.50 | mAP@0.50:0.95 | Params (M) | Inference (ms/img) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| YOLO Version 1 (TBD) | TBD | TBD | TBD | TBD | TBD | TBD |
| YOLO Version 2 (TBD) | TBD | TBD | TBD | TBD | TBD | TBD |
| YOLO Version 3 (TBD) | TBD | TBD | TBD | TBD | TBD | TBD |
| RF-DETR | TBD | TBD | TBD | TBD | TBD | TBD |

<div class="figure-grid">
  <figure class="figure-placeholder">
    <div class="figure-placeholder-box">
      <strong>PR Curves / Detection Comparison (Pending)</strong><br>
      <code>assets/images/cv-perceptive-ai/i2/detection_pr_curves.png</code>
    </div>
    <figcaption><strong>Figure 2a.</strong> Precision–Recall and mAP comparison across the three YOLO versions and RF-DETR.</figcaption>
  </figure>
  <figure class="figure-placeholder">
    <div class="figure-placeholder-box">
      <strong>Qualitative Detection Predictions (Pending)</strong><br>
      <code>assets/images/cv-perceptive-ai/i2/detection_qualitative.png</code>
    </div>
    <figcaption><strong>Figure 2b.</strong> Side-by-side predicted bounding boxes on low- and high-occlusion test scenes.</figcaption>
  </figure>
</div>

---

## 4. Segmentation (PyTorch from Scratch: U-Net & UNETR++)

Both segmentation architectures and their complete training/evaluation loops are implemented from scratch in PyTorch.

### 4.1 U-Net-Type Architecture
- **Design Details:** *[Pending — encoder/decoder channel stages, skip connections, upsampling method, loss function (e.g., Cross-Entropy + Dice loss).]*

### 4.2 UNETR++-Type Architecture
- **Design Details:** *[Pending — hierarchical patch/encoder stages, Paired Attention (EPA: spatial + channel attention), decoder fusion blocks, and adaptation to 2D canvas resolution.]*

### 4.3 Evaluation Metrics Definition

$$
\text{IoU}_c = \frac{\text{TP}_c}{\text{TP}_c + \text{FP}_c + \text{FN}_c}, \qquad
\text{mIoU} = \frac{1}{C}\sum_{c=1}^{C} \text{IoU}_c, \qquad
\text{Dice}_c = \frac{2\,\text{TP}_c}{2\,\text{TP}_c + \text{FP}_c + \text{FN}_c}
$$

### 4.4 Segmentation Results (Test Split)

| Model | Background IoU | Foreground Class IoU (Range / Summary) | mIoU | Dice Similarity Coefficient (DSC) | Params (M) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| U-Net (PyTorch from scratch) | TBD | TBD | TBD | TBD | TBD |
| UNETR++ (PyTorch from scratch) | TBD | TBD | TBD | TBD | TBD |

<div class="figure-grid">
  <figure class="figure-placeholder">
    <div class="figure-placeholder-box">
      <strong>Per-Class IoU &amp; Dice Chart (Pending)</strong><br>
      <code>assets/images/cv-perceptive-ai/i2/seg_per_class_metrics.png</code>
    </div>
    <figcaption><strong>Figure 3a.</strong> Per-class IoU and Dice comparison between U-Net and UNETR++.</figcaption>
  </figure>
  <figure class="figure-placeholder">
    <div class="figure-placeholder-box">
      <strong>Qualitative Segmentation Masks (Pending)</strong><br>
      <code>assets/images/cv-perceptive-ai/i2/seg_qualitative.png</code>
    </div>
    <figcaption><strong>Figure 3b.</strong> Input, Ground-Truth Mask, U-Net Prediction, and UNETR++ Prediction.</figcaption>
  </figure>
</div>

---

## 5. Occlusion Analysis & Model Comparison

### 5.1 Performance Under Varying Amounts of Occlusion

| Occlusion Level | Best YOLO (mAP@0.50:0.95) | RF-DETR (mAP@0.50:0.95) | U-Net (mIoU / Dice) | UNETR++ (mIoU / Dice) |
| :--- | :---: | :---: | :---: | :---: |
| Low / No Occlusion | TBD | TBD | TBD / TBD | TBD / TBD |
| Moderate Occlusion | TBD | TBD | TBD / TBD | TBD / TBD |
| Heavy Occlusion | TBD | TBD | TBD / TBD | TBD / TBD |

### 5.2 Strengths & Limitations

*Pending verified experimental runs. Summarize:*
- **Detection (YOLO versions vs. RF-DETR):** NMS vs. end-to-end set prediction under overlapping boxes, small/rotated object localization (`mAP@0.50:0.95`), convergence speed, and compute trade-offs.
- **Segmentation (U-Net vs. UNETR++):** Boundary sharpness on fine strokes, global context reasoning under heavy occlusion, parameter efficiency, and failure cases where occluded object boundaries merge.

---

## 6. Reproducibility

```bash
# Replace <repo-url> once the I2 GitHub repository is published
git clone <repo-url>
cd <repo-dir>
pip install -r requirements.txt
python generate_dataset.py --config configs/dataset.yaml
python train_detection.py
python train_segmentation.py
```

---

## 7. AI Disclosure Statement

{% include ai-disclosure.html scope="individual" assignment_code="CV-PAI · I2 Detection & Segmentation" %}
