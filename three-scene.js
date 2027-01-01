import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

function createStudioRenderer(container) {
  const width = container.clientWidth || 400;
  const height = container.clientHeight || 300;
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  container.appendChild(renderer.domElement);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  return { renderer, envTex, width, height };
}

function trackVisibility(el) {
  const state = { visible: true };
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => { state.visible = entries[0]?.isIntersecting ?? true; },
      { rootMargin: "120px" }
    );
    io.observe(el);
  }
  return state;
}

/* =========================================================
   1) HERO: Official SOLGIVERS Blender 3D Logo (.glb)
   ========================================================= */
function initHero3D() {
  const container = document.getElementById("hero3dCanvas");
  if (!container) return;

  const scene = new THREE.Scene();
  const { renderer, envTex, width, height } = createStudioRenderer(container);
  scene.environment = envTex;

  const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
  camera.position.set(0, 0.05, 7.8);

  scene.add(new THREE.AmbientLight(0xffffff, 0.55));
  const keyLight = new THREE.DirectionalLight(0xfffbeb, 2.2);
  keyLight.position.set(5, 7, 8);
  scene.add(keyLight);

  const indigoRim = new THREE.DirectionalLight(0x6366f1, 2.0);
  indigoRim.position.set(-6, -3, 5);
  scene.add(indigoRim);

  const pivot = new THREE.Group();
  scene.add(pivot);
  let orbitalRing = null;

  new GLTFLoader().load("./assets/solgivers-logo.glb?v=13", (gltf) => {
    const model = gltf.scene;
    model.rotation.x = Math.PI / 2;
    const box = new THREE.Box3().setFromObject(model);
    model.position.sub(box.getCenter(new THREE.Vector3()));
    model.traverse((c) => {
      if (c.isMesh) {
        if (c.name === "PrecisionOrbitalRing") orbitalRing = c;
        if (c.material) c.material.envMapIntensity = 1.35;
      }
    });
    pivot.add(model);
  });

  // Subtle floating particles
  const pCount = 52;
  const pos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    const rad = 2.65 + Math.random() * 1.4;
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

  let mx = 0, my = 0, isDragging = false, prevX = 0, prevY = 0, dragY = 0, dragX = 0;
  window.addEventListener("pointermove", (e) => {
    mx = (e.clientX / window.innerWidth - 0.5) * 0.55;
    my = (e.clientY / window.innerHeight - 0.5) * 0.35;
    if (isDragging) {
      dragY += (e.clientX - prevX) * 0.009;
      dragX = Math.max(-1.1, Math.min(1.1, dragX + (e.clientY - prevY) * 0.007));
      prevX = e.clientX;
      prevY = e.clientY;
    }
  });
  container.addEventListener("pointerdown", (e) => {
    isDragging = true; prevX = e.clientX; prevY = e.clientY;
    container.style.cursor = "grabbing";
  });
  window.addEventListener("pointerup", () => {
    isDragging = false; container.style.cursor = "grab";
  });
  window.addEventListener("resize", () => {
    const w = container.clientWidth, h = container.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h);
  });

  const vis = trackVisibility(container);
  const clock = new THREE.Clock();
  (function animate() {
    requestAnimationFrame(animate);
    if (!vis.visible) return;
    const t = clock.getElapsedTime();
    pivot.rotation.y += (Math.sin(t * 0.45) * 0.36 + mx * 0.65 + dragY - pivot.rotation.y) * 0.08;
    pivot.rotation.x += (Math.cos(t * 0.32) * 0.12 + my * 0.45 + dragX - pivot.rotation.x) * 0.08;
    pivot.position.y = Math.sin(t * 0.85) * 0.08;
    if (orbitalRing) orbitalRing.rotation.z = t * 0.2;
    points.rotation.y = t * 0.05;
    renderer.render(scene, camera);
  })();
}

/* =========================================================
   2) DARK SOLUTIONS SECTION: Switchable 3D Models (.glb)
   ========================================================= */
function initSolutions3D() {
  const container = document.getElementById("solutions3dCanvas");
  if (!container) return;

  const scene = new THREE.Scene();
  const { renderer, envTex, width, height } = createStudioRenderer(container);
  scene.environment = envTex;

  const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
  camera.position.set(0, 0.35, 5.4);
  camera.lookAt(0, 0, 0);

  scene.add(new THREE.AmbientLight(0xffffff, 0.5));
  const key = new THREE.DirectionalLight(0xe0e7ff, 2.4);
  key.position.set(4, 6, 6);
  scene.add(key);
  const rim = new THREE.PointLight(0x818cf8, 4.5, 16);
  rim.position.set(-4, -2, 4);
  scene.add(rim);

  const pivot = new THREE.Group();
  scene.add(pivot);

  const models = {};
  let activeName = "Model_AI";

  new GLTFLoader().load("./assets/solgivers-solutions.glb?v=13", (gltf) => {
    const root = gltf.scene;
    ["Model_AI", "Model_DB", "Model_Key"].forEach((name) => {
      const obj = root.getObjectByName(name);
      if (obj) {
        obj.traverse((c) => {
          if (c.isMesh && c.material) c.material.envMapIntensity = 1.6;
        });
        obj.visible = name === activeName;
        obj.scale.setScalar(name === activeName ? 1 : 0.001);
        models[name] = obj;
      }
    });
    pivot.add(root);
  });

  function selectModel(name) {
    activeName = name;
    document.querySelectorAll(".sol-tab-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-sol-model") === name);
    });
    Object.entries(models).forEach(([k, obj]) => {
      obj.visible = k === name;
    });
  }

  document.querySelectorAll(".sol-tab-btn").forEach((btn) => {
    const name = btn.getAttribute("data-sol-model");
    btn.addEventListener("click", () => selectModel(name));
    btn.addEventListener("pointerenter", () => selectModel(name));
  });

  // Drag rotate on dark viewer
  let isDrag = false, px = 0, py = 0, dy = 0, dx = 0;
  container.addEventListener("pointerdown", (e) => {
    isDrag = true; px = e.clientX; py = e.clientY; container.style.cursor = "grabbing";
  });
  window.addEventListener("pointermove", (e) => {
    if (!isDrag) return;
    dy += (e.clientX - px) * 0.01;
    dx = Math.max(-0.9, Math.min(0.9, dx + (e.clientY - py) * 0.008));
    px = e.clientX; py = e.clientY;
  });
  window.addEventListener("pointerup", () => { isDrag = false; container.style.cursor = "grab"; });
  window.addEventListener("resize", () => {
    const w = container.clientWidth, h = container.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h);
  });

  const vis = trackVisibility(container);
  const clock = new THREE.Clock();
  (function animate() {
    requestAnimationFrame(animate);
    if (!vis.visible) return;
    const t = clock.getElapsedTime();
    pivot.rotation.y += (t * 0.55 + dy - pivot.rotation.y) * 0.08;
    pivot.rotation.x += (0.28 + Math.sin(t * 0.7) * 0.1 + dx - pivot.rotation.x) * 0.08;
    Object.entries(models).forEach(([k, obj]) => {
      const target = k === activeName ? 1.0 : 0.001;
      const s = obj.scale.x + (target - obj.scale.x) * 0.12;
      obj.scale.setScalar(s);
    });
    renderer.render(scene, camera);
  })();
}

/* =========================================================
   3) CONTACT SECTION: Mini Blender 3D Connect Sculpture (.glb)
   ========================================================= */
function initContact3D() {
  const container = document.getElementById("contact3dCanvas");
  if (!container) return;

  const scene = new THREE.Scene();
  const { renderer, envTex, width, height } = createStudioRenderer(container);
  scene.environment = envTex;

  const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 50);
  camera.position.set(0, 0.1, 4.9);

  scene.add(new THREE.AmbientLight(0xffffff, 0.7));
  const key = new THREE.DirectionalLight(0xffffff, 2.0);
  key.position.set(3, 5, 6);
  scene.add(key);

  const pivot = new THREE.Group();
  scene.add(pivot);

  new GLTFLoader().load("./assets/solgivers-connect.glb?v=13", (gltf) => {
    const model = gltf.scene;
    const box = new THREE.Box3().setFromObject(model);
    model.position.sub(box.getCenter(new THREE.Vector3()));
    model.traverse((c) => {
      if (c.isMesh && c.material) c.material.envMapIntensity = 1.4;
    });
    pivot.add(model);
  });

  const vis = trackVisibility(container);
  const clock = new THREE.Clock();
  (function animate() {
    requestAnimationFrame(animate);
    if (!vis.visible) return;
    const t = clock.getElapsedTime();
    pivot.rotation.y = t * 0.65;
    pivot.rotation.x = Math.sin(t * 0.8) * 0.25;
    renderer.render(scene, camera);
  })();
}

/* =========================================================
   4) CORE BUSINESS: 4 Live Rotating 3D Icons (Single Shared WebGL)
   ========================================================= */
function initBusinessIcons3D() {
  const canvases = Array.from(document.querySelectorAll("canvas.cap-3d-icon[data-icon-model]"));
  if (!canvases.length) return;

  const size = 136;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setSize(size, size);
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const scene = new THREE.Scene();
  scene.environment = envTex;
  scene.add(new THREE.AmbientLight(0xffffff, 0.7));
  const key = new THREE.DirectionalLight(0xfffbeb, 2.2);
  key.position.set(4, 6, 7);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x6366f1, 1.8);
  rim.position.set(-5, -3, 4);
  scene.add(rim);

  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 50);
  camera.position.set(0, 0.35, 5.1);
  camera.lookAt(0, 0, 0);

  const pivot = new THREE.Group();
  scene.add(pivot);

  const slots = canvases.map((canvas, idx) => {
    const row = canvas.closest(".cap-row");
    const slot = {
      canvas,
      ctx: canvas.getContext("2d"),
      name: canvas.getAttribute("data-icon-model"),
      obj: null,
      hovered: false,
      angle: idx * 0.9,
      speed: 0.75,
    };
    if (row) {
      row.addEventListener("pointerenter", () => { slot.hovered = true; });
      row.addEventListener("pointerleave", () => { slot.hovered = false; });
    }
    return slot;
  });

  new GLTFLoader().load("./assets/solgivers-icons.glb?v=14", (gltf) => {
    const root = gltf.scene;
    slots.forEach((slot) => {
      const obj = root.getObjectByName(slot.name);
      if (obj) {
        obj.traverse((c) => {
          if (c.isMesh && c.material) c.material.envMapIntensity = 1.4;
        });
        obj.visible = false;
        slot.obj = obj;
      }
    });
    pivot.add(root);
  });

  const section = document.getElementById("business") || canvases[0];
  const vis = trackVisibility(section);
  const clock = new THREE.Clock();

  (function animate() {
    requestAnimationFrame(animate);
    if (!vis.visible) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;

    for (const slot of slots) {
      if (!slot.obj || !slot.ctx) continue;
      const targetSpeed = slot.hovered ? 2.4 : 0.75;
      slot.speed += (targetSpeed - slot.speed) * 0.1;
      slot.angle += dt * slot.speed;

      slot.obj.visible = true;
      pivot.rotation.y = slot.angle;
      pivot.rotation.x = 0.25 + Math.sin(t * 1.1 + slot.angle * 0.2) * 0.14;

      renderer.render(scene, camera);
      slot.ctx.clearRect(0, 0, size, size);
      slot.ctx.drawImage(renderer.domElement, 0, 0);
      slot.obj.visible = false;
    }
  })();
}

function bootAll() {
  initHero3D();
  initBusinessIcons3D();
  initSolutions3D();
  initContact3D();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootAll);
} else {
  bootAll();
}
