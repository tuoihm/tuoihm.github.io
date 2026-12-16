---
layout: report
title: "I4. Stereo Vision and 3D Reconstruction"
subtitle: "Rectified stereo disparity estimation (Block Matching vs. Semi-Global Block Matching), metric depth conversion, colored 3D point cloud export (PLY/PCD), and interactive multi-angle 3D visualization."
description: "Results page for Individual Assignment I4 (Stereo Vision and 3D Reconstruction) — Computer Vision & Perceptive AI, VGU."
course_slug: "cv-perceptive-ai"
assignment_id: "i4"
permalink: /courses/cv-perceptive-ai/i4/
enable_3d_viewer: true
---

## 1. Overview & Objectives

This assignment reconstructs metric 3D structure from **3 to 5 rectified stereo pairs** with known camera calibration parameters and ground-truth disparity/depth:

1. Estimate dense disparity maps using **Block Matching (BM)** and **Semi-Global Block Matching (SGBM)**.
2. Convert each disparity map to a metric **depth map** using camera intrinsic and extrinsic parameters.
3. Back-project valid pixels into a **colored 3D point cloud**, discarding invalid/occluded points, and export the cloud in a standard format (**PLY** or **PCD** — kept in the I4 GitHub repository).
4. Evaluate **disparity Mean Absolute Error (MAE)** on valid ground-truth pixels and runtime, analyze failure cases, and inspect the reconstructed point clouds interactively across multiple viewpoints.

---

## 2. Stereo Dataset & Camera Parameters

- **Selected Public Dataset:** *[e.g., Middlebury Stereo Evaluation (2014 / 2021) or KITTI Stereo — TBD]*
- **Number of Rectified Stereo Pairs:** *[3 to 5 scenes — TBD]*

| Pair # | Scene Name | Resolution (W × H) | Focal Length $$f$$ (px) | Baseline $$B$$ (mm / m) | $$d_{\text{min}}$$ – $$d_{\text{max}}$$ (px) | Ground-Truth Format |
| :---: | :--- | :---: | :---: | :---: | :---: | :--- |
| 1 | TBD (Scene 1) | TBD | TBD | TBD | TBD | TBD (e.g., `.pfm` / 16-bit PNG) |
| 2 | TBD (Scene 2) | TBD | TBD | TBD | TBD | TBD |
| 3 | TBD (Scene 3) | TBD | TBD | TBD | TBD | TBD |
| 4 | *Optional: Scene 4* | *TBD* | *TBD* | *TBD* | *TBD* | *TBD* |
| 5 | *Optional: Scene 5* | *TBD* | *TBD* | *TBD* | *TBD* | *TBD* |

---

## 3. Stereo Matching & 3D Reconstruction Method

### 3.1 Disparity Estimation: BM vs. SGBM

Implemented using OpenCV, NumPy, and Open3D (or equivalent libraries):

- **Block Matching (`StereoBM`):** Local fixed-window SAD matching on grayscale rectified images. Document `numDisparities`, `blockSize`, pre-filter, uniqueness ratio, and speckle filtering parameters.
- **Semi-Global Block Matching (`StereoSGBM`):** Multi-directional path cost aggregation with smoothness penalties $$P_1, P_2$$. Document `minDisparity`, `numDisparities`, `blockSize`, `P1`, `P2`, `disp12MaxDiff`, `uniquenessRatio`, and `mode`.

### 3.2 Disparity-to-Depth Conversion & 3D Back-Projection

For rectified stereo cameras with focal length $$f$$, baseline $$B$$, principal point $$(c_x, c_y)$$, and optional principal-point offset $$\text{doffs} = c_{x,\text{right}} - c_{x,\text{left}}$$ (as in Middlebury calibration):

$$
Z(u, v) = \frac{f \cdot B}{d(u, v) + \text{doffs}}, \qquad
X(u, v) = \frac{(u - c_x) \cdot Z(u, v)}{f}, \qquad
Y(u, v) = \frac{(v - c_y) \cdot Z(u, v)}{f}
$$

Each valid 3D point $$(X, Y, Z)$$ is assigned its corresponding RGB color from the rectified left image.

### 3.3 Invalid Point Filtering

Specify the exact filtering criteria applied before exporting the colored point cloud:
- Non-positive or invalid disparities ($$d \le 0$$ or OpenCV invalid sentinel)
- Depth clipping outside plausible physical bounds ($$Z_{\min} \le Z \le Z_{\max}$$)
- Optional statistical/radius outlier removal in Open3D

---

## 4. Quantitative Evaluation & Comparison

Disparity Mean Absolute Error (MAE) is computed strictly over pixels with valid ground-truth disparity $$\Omega_{\text{GT}}$$:

$$
\text{MAE} = \frac{1}{|\Omega_{\text{GT}}|} \sum_{(u,v) \in \Omega_{\text{GT}}} \left| \hat{d}(u, v) - d_{\text{GT}}(u, v) \right|
$$

### 4.1 Disparity MAE & Runtime Comparison

| Scene | BM Disparity MAE (px) | SGBM Disparity MAE (px) | BM Valid Coverage (%) | SGBM Valid Coverage (%) | BM Runtime (ms) | SGBM Runtime (ms) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| Scene 1 (TBD) | TBD | TBD | TBD | TBD | TBD | TBD |
| Scene 2 (TBD) | TBD | TBD | TBD | TBD | TBD | TBD |
| Scene 3 (TBD) | TBD | TBD | TBD | TBD | TBD | TBD |
| **Mean across Scenes** | **TBD** | **TBD** | **TBD** | **TBD** | **TBD** | **TBD** |

### 4.2 Comparative Discussion & Failure Cases

*Pending verified experimental runs. Analyze:*
- **Accuracy vs. Speed:** Why BM runs significantly faster while producing noisier/streaked estimates vs. SGBM's global smoothness regularization.
- **Failure Cases:** Textureless walls/surfaces, repetitive patterns, half-occluded regions along left object boundaries, specular/reflective surfaces, and depth discontinuities (fattening effects).

---

## 5. Visualisation & Interactive 3D Point Cloud

### 5.1 Multi-Stage Visual Results (Left, Right, Disparity, Depth & Colored Point Cloud)

<div class="figure-grid figure-grid-3">
  <figure class="figure-placeholder">
    <div class="figure-placeholder-box">
      <strong>Rectified Left &amp; Right Pair (Pending)</strong><br>
      <code>assets/images/cv-perceptive-ai/i4/scene1_stereo_pair.png</code>
    </div>
    <figcaption><strong>Figure 1a.</strong> Rectified left and right stereo input images.</figcaption>
  </figure>
  <figure class="figure-placeholder">
    <div class="figure-placeholder-box">
      <strong>Disparity Maps: BM vs. SGBM vs. GT (Pending)</strong><br>
      <code>assets/images/cv-perceptive-ai/i4/scene1_disparity.png</code>
    </div>
    <figcaption><strong>Figure 1b.</strong> Color-mapped disparity maps comparing BM, SGBM, and ground truth.</figcaption>
  </figure>
  <figure class="figure-placeholder">
    <div class="figure-placeholder-box">
      <strong>Depth Map &amp; Multi-Angle 3D Cloud (Pending)</strong><br>
      <code>assets/images/cv-perceptive-ai/i4/scene1_depth_cloud.png</code>
    </div>
    <figcaption><strong>Figure 1c.</strong> Metric depth map and rendered multi-angle colored point cloud views.</figcaption>
  </figure>
</div>

### 5.2 Interactive Three.js 3D Point Cloud Viewer

This embedded viewer uses **Three.js** (`OrbitControls` + `PLYLoader`) to **rotate, zoom, pan**, and inspect exported colored `.ply` point clouds from multiple preset camera directions (*Isometric, Front, Side, Top*). Exported `.ply`/`.pcd` files are also archived directly inside the linked I4 GitHub repository as required by the submission brief.

{% include pointcloud-viewer.html %}

---

## 6. Optional Extensions

*If implemented, document optional extensions here:*
- Custom from-scratch Block Matching implementation (NumPy / vectorized)
- Pretrained deep stereo matcher comparison (e.g., RAFT-Stereo / CREStereo / FoundationStereo)
- Two-view Structure from Motion (SfM) reconstruction
- Triangle mesh surface reconstruction from the point cloud (Poisson / Ball Pivoting)
- Unified stereo-pair-to-3D interactive desktop/web application

---

## 7. Reproducibility & Exported Point Clouds

```bash
# Replace <repo-url> once the I4 GitHub repository is published
git clone <repo-url>
cd <repo-dir>
pip install -r requirements.txt
python run_stereo.py --dataset data/middlebury --output outputs/
# Exported .ply / .pcd clouds are stored in outputs/pointclouds/ in the repository
python view_cloud.py --ply outputs/pointclouds/scene1_sgbm.ply
```

---

## 8. AI Disclosure Statement

{% include ai-disclosure.html scope="individual" assignment_code="CV-PAI · I4 Stereo Vision & 3D Reconstruction" %}
