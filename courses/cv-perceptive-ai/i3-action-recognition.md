---
layout: report
title: "I3. Human Action Recognition"
subtitle: "Skeleton-sequence action recognition comparing custom PyTorch MLP, TCN (1D CNN), LSTM/GRU, and Transformer Encoder models with a real-time sliding-window streaming application."
description: "Results page for Individual Assignment I3 (Human Action Recognition) — Computer Vision & Perceptive AI, VGU."
course_slug: "cv-perceptive-ai"
assignment_id: "i3"
permalink: /courses/cv-perceptive-ai/i3/
---

## 1. Overview & Objectives

This assignment builds an end-to-end **skeleton-based human action recognition** pipeline over at least **five distinct human actions**:

1. Extract 2D/3D body joints frame-by-frame using a **pretrained pose estimator** (the only component where a pretrained model is permitted).
2. Assemble fixed-length normalized skeleton sequences with a **leak-free** train/validation/test split.
3. Implement and compare four temporal classification architectures—and their training loops—**from scratch in PyTorch**: **MLP baseline**, **Temporal Convolutional Network (1D CNN)**, **LSTM or GRU**, and **Transformer Encoder** *(optional: ST-GCN, Mamba)*.
4. Deploy a **real-time webcam / video stream application** using a sliding window with live overlays for skeleton, predicted action, confidence, and FPS.

---

## 2. Dataset & Skeleton Extraction Pipeline

### 2.1 Video Collection & Action Classes

- **Data Source:** *[Self-collected videos or named public video dataset — TBD]*
- **Pose Estimator (Pretrained Only Here):** *[e.g., MediaPipe Pose / YOLO-Pose — specify exact checkpoint & keypoint count $$J$$ — TBD]*
- **Fixed Sequence Length ($$T$$):** *[e.g., 30 or 60 frames per window — TBD]*

| Action ID | Action Label | Raw Videos / Clips | Extracted Sequences | Notes |
| :---: | :--- | :---: | :---: | :--- |
| 0 | TBD (Action 1) | TBD | TBD | — |
| 1 | TBD (Action 2) | TBD | TBD | — |
| 2 | TBD (Action 3) | TBD | TBD | — |
| 3 | TBD (Action 4) | TBD | TBD | — |
| 4 | TBD (Action 5) | TBD | TBD | — |
| **Total** | **≥ 5 Actions** | **TBD** | **TBD** | — |

### 2.2 Joint Preprocessing & Normalization

Document keypoint filtering/interpolation for missing frames, root-joint centering (e.g., hip midpoint subtraction), scale normalization (e.g., torso length), and optional velocity features.

### 2.3 Leak-Free Split Protocol

<div class="callout callout-info">
  <div class="callout-title">Leak-Free Splitting Guarantee</div>
  <p>Splits are performed strictly at the <strong>video / recording session / subject level</strong> <em>before</em> sliding-window slicing so overlapping windows from the same clip never appear across training, validation, and test sets.</p>
</div>

| Split | Videos / Subjects | Sequences | Proportion | Leakage Check |
| :--- | :---: | :---: | :---: | :--- |
| Training | TBD | TBD | TBD | Disjoint source clips/subjects |
| Validation | TBD | TBD | TBD | Disjoint source clips/subjects |
| Test | TBD | TBD | TBD | Disjoint source clips/subjects |

---

## 3. Action Recognition Models (PyTorch from Scratch)

All action recognition models and training loops are implemented from scratch in PyTorch (pretrained weights are strictly excluded from all classifiers).

### 3.1 MLP Classifier (Baseline)
- **Design:** *[Pending — flattens $$(T \times J \times C)$$ sequence or temporal summary statistics into fully connected layers.]*

### 3.2 Temporal Convolutional Network (1D CNN)
- **Design:** *[Pending — temporal convolutions along axis $$T$$, dilation factors, residual blocks, global temporal pooling.]*

### 3.3 Recurrent Network (LSTM or GRU)
- **Design:** *[Pending — choice of LSTM vs. GRU, hidden size, number of layers, unidirectional vs. bidirectional, final-state vs. mean pooling.]*

### 3.4 Transformer Encoder
- **Design:** *[Pending — linear frame projection, sinusoidal/learnable temporal positional encoding, multi-head self-attention layers, feedforward dim.]*

### 3.5 Optional Architectures (ST-GCN / Mamba)
- **Status:** *[Optional — document here if ST-GCN or Mamba is evaluated.]*

---

## 4. Quantitative Evaluation, Efficiency & Model Comparison

### 4.1 Accuracy, Parameter Count & Inference Latency

| Model | Accuracy (%) | Precision (Macro) | Recall (Macro) | F1-Score (Macro) | # Parameters | Inference Time (ms / seq) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| MLP Classifier (Baseline) | TBD | TBD | TBD | TBD | TBD | TBD |
| TCN (1D CNN) | TBD | TBD | TBD | TBD | TBD | TBD |
| LSTM / GRU | TBD | TBD | TBD | TBD | TBD | TBD |
| Transformer Encoder | TBD | TBD | TBD | TBD | TBD | TBD |
| *Optional: ST-GCN / Mamba* | *TBD* | *TBD* | *TBD* | *TBD* | *TBD* | *TBD* |

*Report exact measurement hardware (CPU/GPU), batch size = 1 for streaming latency, and warmup/averaging protocol.*

### 4.2 Confusion Matrices

<div class="figure-grid">
  <figure class="figure-placeholder">
    <div class="figure-placeholder-box">
      <strong>Confusion Matrix — MLP (Pending)</strong><br>
      <code>assets/images/cv-perceptive-ai/i3/cm_mlp.png</code>
    </div>
    <figcaption><strong>Figure 1a.</strong> Test confusion matrix — MLP baseline.</figcaption>
  </figure>
  <figure class="figure-placeholder">
    <div class="figure-placeholder-box">
      <strong>Confusion Matrix — TCN (Pending)</strong><br>
      <code>assets/images/cv-perceptive-ai/i3/cm_tcn.png</code>
    </div>
    <figcaption><strong>Figure 1b.</strong> Test confusion matrix — Temporal Convolutional Network (1D CNN).</figcaption>
  </figure>
  <figure class="figure-placeholder">
    <div class="figure-placeholder-box">
      <strong>Confusion Matrix — LSTM / GRU (Pending)</strong><br>
      <code>assets/images/cv-perceptive-ai/i3/cm_rnn.png</code>
    </div>
    <figcaption><strong>Figure 1c.</strong> Test confusion matrix — LSTM / GRU model.</figcaption>
  </figure>
  <figure class="figure-placeholder">
    <div class="figure-placeholder-box">
      <strong>Confusion Matrix — Transformer Encoder (Pending)</strong><br>
      <code>assets/images/cv-perceptive-ai/i3/cm_transformer.png</code>
    </div>
    <figcaption><strong>Figure 1d.</strong> Test confusion matrix — Transformer Encoder.</figcaption>
  </figure>
</div>

### 4.3 Comparative Analysis: Strengths & Failure Modes

*Pending verified experimental runs. Discuss:*
- Temporal order sensitivity (why MLP struggles with phase/speed variation vs. TCN, LSTM/GRU, and Transformer).
- Latency-versus-accuracy trade-offs relevant to live streaming deployment.
- Specific failure modes (pose estimator jitter, self-occlusion, visually similar upper-body gestures, transition frames between actions).

---

## 5. Real-Time Recognition Application

### 5.1 Sliding-Window Streaming Architecture

Describe the webcam / video-stream ring buffer (window length $$T$$, prediction stride, confidence smoothing/EMA) and rendering loop overlaying:
1. Detected body **skeleton**
2. **Predicted action** label
3. Prediction **confidence** score
4. End-to-end processing rate in **FPS**

<div class="figure-grid">
  <figure class="figure-placeholder">
    <div class="figure-placeholder-box">
      <strong>Live App Screenshot 1 (Pending)</strong><br>
      <code>assets/images/cv-perceptive-ai/i3/app_demo_1.png</code>
    </div>
    <figcaption><strong>Figure 2a.</strong> Real-time video stream showing skeleton overlay, predicted action, confidence, and FPS.</figcaption>
  </figure>
  <figure class="figure-placeholder">
    <div class="figure-placeholder-box">
      <strong>Live App Screenshot 2 (Pending)</strong><br>
      <code>assets/images/cv-perceptive-ai/i3/app_demo_2.png</code>
    </div>
    <figcaption><strong>Figure 2b.</strong> Additional live action transition and sliding-window response.</figcaption>
  </figure>
</div>

---

## 6. Optional Extensions

*If implemented, document any of the optional extensions here:*
- Multi-person simultaneous action recognition
- Pose estimation integrated with multi-object tracking (persistent IDs)
- Predefined event/behavior detection and logging

---

## 7. Reproducibility

```bash
# Replace <repo-url> once the I3 GitHub repository is published
git clone <repo-url>
cd <repo-dir>
pip install -r requirements.txt
python extract_skeletons.py --input data/raw_videos --output data/skeletons
python train_all.py --config configs/action.yaml
python app_live.py --source 0 --model checkpoints/best_model.pt
```

---

## 8. AI Disclosure Statement

{% include ai-disclosure.html scope="individual" assignment_code="CV-PAI · I3 Human Action Recognition" %}
