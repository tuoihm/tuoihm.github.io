import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { PLYLoader } from "three/addons/loaders/PLYLoader.js";

function initPointCloudViewer() {
  const root = document.getElementById("pc-viewer-root");
  const canvas = document.getElementById("pc-canvas");
  if (!root || !canvas) return;

  const statusEl = document.getElementById("pc-status");
  const sceneSelect = document.getElementById("pc-scene-select");
  const localFileInput = document.getElementById("pc-local-file");
  const pointSizeInput = document.getElementById("pc-point-size");
  const bgToggleBtn = document.getElementById("pc-bg-toggle");
  const viewButtons = root.querySelectorAll("[data-pc-view]");
  const baseUrl = root.getAttribute("data-base-url") || "/assets/pointclouds/cv-perceptive-ai/";

  let isDarkCanvas = true;
  let currentPoints = null;
  let cloudRadius = 2.5;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0f172a);

  const camera = new THREE.PerspectiveCamera(
    50,
    canvas.clientWidth / Math.max(canvas.clientHeight, 1),
    0.01,
    1000
  );
  camera.position.set(2.4, 1.8, 3.2);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.enablePan = true;
  controls.enableZoom = true;
  controls.enableRotate = true;

  // Reference axes & ground grid so the user can verify orientation & camera controls
  const gridHelper = new THREE.GridHelper(6, 12, 0x3b82f6, 0x334155);
  const axesHelper = new THREE.AxesHelper(1.5);
  scene.add(gridHelper);
  scene.add(axesHelper);

  const loader = new PLYLoader();

  function setStatus(htmlMessage) {
    if (statusEl) statusEl.innerHTML = htmlMessage;
  }

  function applyCameraPreset(preset) {
    const dist = Math.max(cloudRadius * 2.2, 2.2);
    controls.target.set(0, 0, 0);
    if (preset === "front") {
      camera.position.set(0, 0, dist);
    } else if (preset === "side") {
      camera.position.set(dist, 0.25 * dist, 0);
    } else if (preset === "top") {
      camera.position.set(0, dist, 0.001);
    } else {
      // isometric / reset
      camera.position.set(0.75 * dist, 0.55 * dist, 0.9 * dist);
    }
    camera.lookAt(controls.target);
    controls.update();
  }

  function displayGeometry(geometry, label) {
    if (currentPoints) {
      scene.remove(currentPoints);
      currentPoints.geometry.dispose();
      currentPoints.material.dispose();
      currentPoints = null;
    }

    geometry.computeBoundingBox();
    const box = geometry.boundingBox;
    const center = new THREE.Vector3();
    const size = new THREE.Vector3();
    box.getCenter(center);
    box.getSize(size);

    // Center cloud at origin and normalize scale for consistent camera presets
    const maxDim = Math.max(size.x, size.y, size.z, 1e-5);
    const scale = 3.0 / maxDim;
    geometry.translate(-center.x, -center.y, -center.z);
    geometry.scale(scale, scale, scale);
    geometry.computeBoundingSphere();
    cloudRadius = geometry.boundingSphere ? geometry.boundingSphere.radius : 2.0;

    const hasColors = Boolean(geometry.attributes.color);
    const material = new THREE.PointsMaterial({
      size: parseFloat(pointSizeInput ? pointSizeInput.value : "2.0") * 0.015,
      vertexColors: hasColors,
      color: hasColors ? 0xffffff : 0x60a5fa
    });

    currentPoints = new THREE.Points(geometry, material);
    scene.add(currentPoints);
    applyCameraPreset("iso");

    const count = geometry.attributes.position ? geometry.attributes.position.count : 0;
    setStatus(
      "Loaded <strong>" +
        label +
        "</strong> (" +
        count.toLocaleString() +
        " points" +
        (hasColors ? ", RGB color" : ", uniform color") +
        "). Use mouse controls or preset buttons to inspect from multiple directions."
    );
  }

  function loadRemotePly(filename) {
    if (!filename) return;
    const url = baseUrl + filename;
    setStatus("Loading <code>" + filename + "</code>...");
    loader.load(
      url,
      (geometry) => displayGeometry(geometry, filename),
      undefined,
      () => {
        setStatus(
          "File <code>" +
            url +
            "</code> is not uploaded yet. Export the colored point cloud as <code>.ply</code> in your I4 pipeline and place it in <code>assets/pointclouds/cv-perceptive-ai/</code>, or click <strong>Load Local .PLY</strong>."
        );
      }
    );
  }

  if (sceneSelect) {
    sceneSelect.addEventListener("change", (event) => {
      loadRemotePly(event.target.value);
    });
  }

  if (localFileInput) {
    localFileInput.addEventListener("change", (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (loadEvt) => {
        try {
          const geometry = loader.parse(loadEvt.target.result);
          displayGeometry(geometry, file.name);
        } catch (err) {
          setStatus("Could not parse <code>" + file.name + "</code> as a valid PLY point cloud.");
        }
      };
      reader.readAsArrayBuffer(file);
    });
  }

  if (pointSizeInput) {
    pointSizeInput.addEventListener("input", () => {
      if (currentPoints && currentPoints.material) {
        currentPoints.material.size = parseFloat(pointSizeInput.value) * 0.015;
      }
    });
  }

  if (bgToggleBtn) {
    bgToggleBtn.addEventListener("click", () => {
      isDarkCanvas = !isDarkCanvas;
      scene.background = new THREE.Color(isDarkCanvas ? 0x0f172a : 0xf8fafc);
      bgToggleBtn.textContent = isDarkCanvas ? "Canvas: Dark" : "Canvas: Light";
    });
  }

  viewButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyCameraPreset(btn.getAttribute("data-pc-view"));
    });
  });

  function onResize() {
    const width = canvas.clientWidth;
    const height = Math.max(canvas.clientHeight, 1);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  }

  window.addEventListener("resize", onResize);

  function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
  }

  applyCameraPreset("iso");
  animate();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPointCloudViewer);
} else {
  initPointCloudViewer();
}
