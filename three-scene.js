import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

function initHero3D() {
  const container = document.getElementById("hero3dCanvas");
  if (!container) return;

  const scene = new THREE.Scene();
  const width = container.clientWidth || 520;
  const height = container.clientHeight || 460;

  const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
  camera.position.set(0, 0.05, 7.8);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  container.appendChild(renderer.domElement);

  // Studio HDRI Reflection Environment (makes Blender PBR titanium & sapphire glass shine!)
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  // Key + Rim Studio Lights
  scene.add(new THREE.AmbientLight(0xffffff, 0.55));

  const keyLight = new THREE.DirectionalLight(0xfffbeb, 2.2);
  keyLight.position.set(5, 7, 8);
  scene.add(keyLight);

  const indigoRim = new THREE.DirectionalLight(0x6366f1, 2.0);
  indigoRim.position.set(-6, -3, 5);
  scene.add(indigoRim);

  const fillLight = new THREE.PointLight(0xe0e7ff, 1.6, 16);
  fillLight.position.set(3.5, -2.5, 5);
  scene.add(fillLight);

  const pivot = new THREE.Group();
  scene.add(pivot);

  let orbitalRing = null;

  // Load real Blender-crafted .glb model
  const loader = new GLTFLoader();
  loader.load(
    "./assets/solgivers-logo.glb?v=11",
    (gltf) => {
      const model = gltf.scene;
      // Rotate +90 deg on X so Blender XY plane stands upright facing camera
      model.rotation.x = Math.PI / 2;
      // Normalize bounding center and scale neatly
      const box = new THREE.Box3().setFromObject(model);
      const center = box.getCenter(new THREE.Vector3());
      model.position.sub(center);

      model.traverse((child) => {
        if (child.isMesh) {
          if (child.name === "PrecisionOrbitalRing") {
            orbitalRing = child;
          }
          if (child.material) {
            child.material.envMapIntensity = 1.35;
          }
        }
      });

      pivot.add(model);
    },
    undefined,
    (err) => {
      console.error("GLB load error:", err);
    }
  );

  // Subtle floating accent particles around the sculpture
  const pCount = 56;
  const pos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    const rad = 2.65 + Math.random() * 1.45;
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    pos[i * 3] = rad * Math.sin(ph) * Math.cos(th);
    pos[i * 3 + 1] = rad * Math.sin(ph) * Math.sin(th);
    pos[i * 3 + 2] = rad * Math.cos(ph);
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const points = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({ color: 0x4338ca, size: 0.045, transparent: true, opacity: 0.42 })
  );
  scene.add(points);

  // Mouse Parallax + Drag-to-Rotate 360° Interaction
  let mx = 0;
  let my = 0;
  let isDragging = false;
  let prevX = 0;
  let prevY = 0;
  let dragRotY = 0;
  let dragRotX = 0;

  window.addEventListener("pointermove", (e) => {
    mx = (e.clientX / window.innerWidth - 0.5) * 0.55;
    my = (e.clientY / window.innerHeight - 0.5) * 0.35;
    if (isDragging) {
      dragRotY += (e.clientX - prevX) * 0.009;
      dragRotX += (e.clientY - prevY) * 0.007;
      dragRotX = Math.max(-1.1, Math.min(1.1, dragRotX));
      prevX = e.clientX;
      prevY = e.clientY;
    }
  });

  container.addEventListener("pointerdown", (e) => {
    isDragging = true;
    prevX = e.clientX;
    prevY = e.clientY;
    container.style.cursor = "grabbing";
  });

  window.addEventListener("pointerup", () => {
    isDragging = false;
    container.style.cursor = "grab";
  });

  window.addEventListener("resize", () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    const targetY = Math.sin(t * 0.45) * 0.36 + mx * 0.65 + dragRotY;
    const targetX = Math.cos(t * 0.32) * 0.12 + my * 0.45 + dragRotX;

    pivot.rotation.y += (targetY - pivot.rotation.y) * 0.08;
    pivot.rotation.x += (targetX - pivot.rotation.x) * 0.08;
    pivot.position.y = Math.sin(t * 0.85) * 0.08;

    if (orbitalRing) {
      orbitalRing.rotation.z = t * 0.2;
    }
    points.rotation.y = t * 0.05;

    renderer.render(scene, camera);
  }
  animate();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initHero3D);
} else {
  initHero3D();
}
