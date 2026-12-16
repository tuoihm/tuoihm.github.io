---
layout: report
title: "I1. Image Classification"
subtitle: "From-scratch PyTorch implementation and controlled comparison of Softmax linear, MLP, CNN, and Vision Transformer classifiers."
description: "Results page for Individual Assignment I1 (Image Classification) — Computer Vision & Perceptive AI, VGU."
course_slug: "cv-perceptive-ai"
assignment_id: "i1"
permalink: /courses/cv-perceptive-ai/i1/
---

## 1. Overview & Objectives

This assignment implements and systematically compares four foundational image classification paradigms in **PyTorch from scratch**—including both network architectures and training loops—on a single shared dataset split:

- **Softmax Linear Classifier** (linear baseline)
- **Multi-Layer Perceptron (MLP)**
- **Convolutional Neural Network (CNN)**
- **Vision Transformer (ViT)**
- *(Optional)* Recurrent Neural Network (RNN) and/or Mamba-based classifier

All models are trained and evaluated on the **exact same training, validation, and test partitions** so differences in accuracy, calibration, error modes, and efficiency reflect architectural inductive bias rather than data leakage or inconsistent preprocessing.

---

## 2. Dataset & Preprocessing

### 2.1 Dataset Selection

- **Selected Dataset:** *[Choose one: MNIST / Fashion-MNIST / CIFAR-10 / comparable-scale dataset — pending selection]*
- **Justification (if substituted):** *[If replacing a named dataset, state which dataset is used and explain why its scale, resolution, and class count are comparable.]*
- **Input Resolution & Channels:** *[e.g., 28×28×1 grayscale or 32×32×3 RGB — TBD]*
- **Number of Classes:** *[TBD]*

### 2.2 Preprocessing & Split Protocol

Describe normalization statistics (computed strictly on the training split), tensor scaling, random seed, stratification, and any data augmentation applied consistently across models.

| Split | Sample Count | Proportion | Role | Notes |
| :--- | :---: | :---: | :--- | :--- |
| Training | TBD | TBD | Parameter optimization | Normalization stats fit here only |
| Validation | TBD | TBD | Model selection & early stopping | Stratified split, fixed random seed |
| Test | TBD | TBD | Final held-out evaluation | Evaluated once on identical split across all models |
| **Total** | **TBD** | **100%** | — | — |

<div class="figure-grid">
  <figure class="figure-placeholder">
    <div class="figure-placeholder-box">
      <strong>Figure 1 (Pending)</strong><br>
      Class distribution &amp; representative preprocessed samples.<br>
      Save image to <code>assets/images/cv-perceptive-ai/i1/dataset_samples.png</code>
    </div>
    <figcaption><strong>Figure 1.</strong> Representative samples per class and split balance after preprocessing.</figcaption>
  </figure>
  <figure class="figure-placeholder">
    <div class="figure-placeholder-box">
      <strong>Figure 2 (Pending)</strong><br>
      Training &amp; validation loss/accuracy curves across models.<br>
      Save image to <code>assets/images/cv-perceptive-ai/i1/training_curves.png</code>
    </div>
    <figcaption><strong>Figure 2.</strong> Convergence behavior of Softmax, MLP, CNN, and ViT under the shared training loop.</figcaption>
  </figure>
</div>

---

## 3. Models & Training Loop (PyTorch from Scratch)

Every model below—along with its training, validation, checkpointing, and evaluation loop—is implemented directly in PyTorch without high-level trainer wrappers or pretrained weights.

### 3.1 Softmax Linear Classifier
- **Architecture:** Flatten input $$\mathbf{x} \in \mathbb{R}^{D}$$ and compute linear logits $$\mathbf{z} = W\mathbf{x} + \mathbf{b}$$ trained with cross-entropy loss:
$$
\mathcal{L}_{\text{CE}} = -\frac{1}{N} \sum_{i=1}^{N} \log \frac{\exp(z_{i, y_i})}{\sum_{c=1}^{C} \exp(z_{i, c})}
$$
- **Design Notes:** *[Pending implementation details — input dimension, regularization / weight decay.]*

### 3.2 MLP Classifier
- **Architecture:** *[Pending — hidden layer dimensions, activation functions, normalization, dropout.]*

### 3.3 Convolutional Neural Network (CNN)
- **Architecture:** *[Pending — convolutional blocks, kernel sizes, pooling/striding, batch normalization, classifier head.]*

### 3.4 Vision Transformer (ViT)
- **Architecture:** *[Pending — patch size, embedding dimension, number of heads, encoder depth, positional embeddings, `[CLS]` token vs. global average pooling.]*

### 3.5 Optional Models (RNN / Mamba)
- **Status:** *[Optional — document here if an RNN or Mamba vision model is included.]*

### 3.6 Shared Training Configuration

| Hyperparameter | Softmax Linear | MLP | CNN | ViT |
| :--- | :---: | :---: | :---: | :---: |
| Optimizer | TBD | TBD | TBD | TBD |
| Learning Rate &amp; Schedule | TBD | TBD | TBD | TBD |
| Batch Size | TBD | TBD | TBD | TBD |
| Epochs (Best Checkpoint) | TBD | TBD | TBD | TBD |
| Weight Decay / Regularization | TBD | TBD | TBD | TBD |
| Trainable Parameters | TBD | TBD | TBD | TBD |
| Hardware / Seed | TBD | TBD | TBD | TBD |

---

## 4. Quantitative Evaluation & Comparison

All metrics below are computed on the **exact same held-out test split** using identical evaluation code.

### 4.1 Classification Metrics Summary

| Model | Accuracy (%) | Precision (Macro) | Recall (Macro) | F1-Score (Macro) | Parameters | Training Time |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| Softmax Linear | TBD | TBD | TBD | TBD | TBD | TBD |
| MLP Classifier | TBD | TBD | TBD | TBD | TBD | TBD |
| CNN | TBD | TBD | TBD | TBD | TBD | TBD |
| Vision Transformer (ViT) | TBD | TBD | TBD | TBD | TBD | TBD |
| *Optional: RNN / Mamba* | *TBD* | *TBD* | *TBD* | *TBD* | *TBD* | *TBD* |

### 4.2 Confusion Matrices

<div class="figure-grid">
  <figure class="figure-placeholder">
    <div class="figure-placeholder-box">
      <strong>Confusion Matrix — Softmax Linear (Pending)</strong><br>
      <code>assets/images/cv-perceptive-ai/i1/cm_softmax.png</code>
    </div>
    <figcaption><strong>Figure 3a.</strong> Test-set confusion matrix for the Softmax linear classifier.</figcaption>
  </figure>
  <figure class="figure-placeholder">
    <div class="figure-placeholder-box">
      <strong>Confusion Matrix — MLP (Pending)</strong><br>
      <code>assets/images/cv-perceptive-ai/i1/cm_mlp.png</code>
    </div>
    <figcaption><strong>Figure 3b.</strong> Test-set confusion matrix for the MLP classifier.</figcaption>
  </figure>
  <figure class="figure-placeholder">
    <div class="figure-placeholder-box">
      <strong>Confusion Matrix — CNN (Pending)</strong><br>
      <code>assets/images/cv-perceptive-ai/i1/cm_cnn.png</code>
    </div>
    <figcaption><strong>Figure 3c.</strong> Test-set confusion matrix for the Convolutional Neural Network.</figcaption>
  </figure>
  <figure class="figure-placeholder">
    <div class="figure-placeholder-box">
      <strong>Confusion Matrix — Vision Transformer (Pending)</strong><br>
      <code>assets/images/cv-perceptive-ai/i1/cm_vit.png</code>
    </div>
    <figcaption><strong>Figure 3d.</strong> Test-set confusion matrix for the Vision Transformer (ViT).</figcaption>
  </figure>
</div>

---

## 5. Analysis: What the Comparison Shows

*Pending verified experimental runs. Once experiments complete, discuss:*

- **Softmax Linear:** Linear decision boundaries in pixel space; sensitivity to spatial shift and nonlinear intra-class variation.
- **MLP:** Capacity gain from nonlinear hidden layers versus lack of translation equivariance and parameter growth.
- **CNN:** Impact of local receptive fields, weight sharing, and hierarchical spatial features on accuracy and data efficiency.
- **Vision Transformer (ViT):** Global self-attention behavior, sensitivity to dataset scale/patch size/regularization, and trade-offs compared with CNNs on small-scale benchmarks.
- **Per-Class Error Patterns:** Confused class pairs revealed by the confusion matrices and qualitative misclassified examples.

---

## 6. Reproducibility

```bash
# Replace <repo-url> once the I1 GitHub repository is published
git clone <repo-url>
cd <repo-dir>
pip install -r requirements.txt
python train.py --config configs/default.yaml
python evaluate.py --checkpoint-dir checkpoints/
```

---

## 7. AI Disclosure Statement

{% include ai-disclosure.html scope="individual" assignment_code="CV-PAI · I1 Image Classification" %}
