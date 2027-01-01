import * as THREE from "https://unpkg.com/three@0.170.0/build/three.module.js";

function initHero3D() {
  const container = document.getElementById("hero3dCanvas");
  if (!container) return;

  const scene = new THREE.Scene();
  const width = container.clientWidth || 520;
  const height = container.clientHeight || 480;

  const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
  camera.position.set(0, 0.05, 7.6);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  container.appendChild(renderer.domElement);

  // Clean architectural studio lighting for light-mode titanium sculpture
  scene.add(new THREE.AmbientLight(0xffffff, 1.35));

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
  keyLight.position.set(5, 7, 8);
  scene.add(keyLight);

  const coolRim = new THREE.DirectionalLight(0x2563eb, 1.8);
  coolRim.position.set(-6, -3, 4);
  scene.add(coolRim);

  const fillLight = new THREE.PointLight(0x0ea5e9, 2.2, 18);
  fillLight.position.set(3.5, -2.5, 5);
  scene.add(fillLight);

  const logoGroup = new THREE.Group();
  scene.add(logoGroup);

  // Exact Official SolGivers Hexagon Mark in 3D Architectural Titanium
  const R = 2.05;
  const dx = R * Math.cos(Math.PI / 6);
  const dy = R * Math.sin(Math.PI / 6);
  const gap = 0.24;

  const topV = new THREE.Vector3(0, R, 0);
  const botV = new THREE.Vector3(0, -R, 0);
  const ltV = new THREE.Vector3(-dx, dy, 0);
  const rtV = new THREE.Vector3(dx, dy, 0);
  const lbV = new THREE.Vector3(-dx, -dy, 0);
  const rbV = new THREE.Vector3(dx, -dy, 0);

  const obsidianSteel = new THREE.MeshStandardMaterial({
    color: 0x111827,
    metalness: 0.82,
    roughness: 0.24,
  });

  const cobaltAccent = new THREE.MeshStandardMaterial({
    color: 0x2563eb,
    metalness: 0.55,
    roughness: 0.18,
    emissive: 0x1d4ed8,
    emissiveIntensity: 0.22,
  });

  const silverWire = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    metalness: 0.7,
    roughness: 0.3,
    transparent: true,
    opacity: 0.45,
  });

  function addTube(p1, p2, radius, mat, zOffset = 0) {
    const a = p1.clone();
    const b = p2.clone();
    a.z += zOffset;
    b.z += zOffset;
    const curve = new THREE.LineCurve3(a, b);
    const geo = new THREE.TubeGeometry(curve, 1, radius, 18, false);
    logoGroup.add(new THREE.Mesh(geo, mat));

    const capGeo = new THREE.SphereGeometry(radius, 12, 12);
    const c1 = new THREE.Mesh(capGeo, mat);
    c1.position.copy(a);
    const c2 = new THREE.Mesh(capGeo, mat);
    c2.position.copy(b);
    logoGroup.add(c1, c2);
  }

  const rMain = 0.056;
  // Front official hexagon strokes (exact gaps on left & right verticals)
  addTube(ltV, topV, rMain, obsidianSteel, 0.32);
  addTube(topV, rtV, rMain, obsidianSteel, 0.32);
  addTube(lbV, botV, rMain, obsidianSteel, 0.32);
  addTube(botV, rbV, rMain, obsidianSteel, 0.32);
  addTube(new THREE.Vector3(-dx, dy - gap, 0), new THREE.Vector3(-dx, -dy + gap, 0), rMain, obsidianSteel, 0.32);
  addTube(new THREE.Vector3(dx, dy - gap, 0), new THREE.Vector3(dx, -dy + gap, 0), rMain, obsidianSteel, 0.32);
  addTube(topV, botV, rMain, obsidianSteel, 0.32);
  addTube(ltV, rbV, rMain * 1.12, cobaltAccent, 0.32);

  // Back architectural depth plane
  addTube(ltV, topV, 0.02, silverWire, -0.36);
  addTube(topV, rtV, 0.02, silverWire, -0.36);
  addTube(lbV, botV, 0.02, silverWire, -0.36);
  addTube(botV, rbV, 0.02, silverWire, -0.36);
  addTube(topV, botV, 0.02, silverWire, -0.36);
  addTube(ltV, rbV, 0.02, silverWire, -0.36);

  // Connecting depth struts
  [topV, botV, ltV, rbV, rtV, lbV].forEach((v) => {
    const f = v.clone();
    f.z = 0.32;
    const b = v.clone();
    b.z = -0.36;
    const geo = new THREE.TubeGeometry(new THREE.LineCurve3(f, b), 1, 0.014, 8, false);
    logoGroup.add(new THREE.Mesh(geo, silverWire));
  });

  // Frosted glass inner prism
  const prismGeo = new THREE.CylinderGeometry(R * 0.68, R * 0.68, 0.56, 6);
  prismGeo.rotateX(Math.PI / 2);
  prismGeo.rotateZ(Math.PI / 6);
  const prismMat = new THREE.MeshPhysicalMaterial({
    color: 0xeff6ff,
    roughness: 0.14,
    metalness: 0.08,
    transparent: true,
    opacity: 0.55,
    clearcoat: 1.0,
  });
  const prism = new THREE.Mesh(prismGeo, prismMat);
  prism.position.z = -0.02;
  logoGroup.add(prism);

  // Crisp precision measurement ring (Palantir / Stripe technical dial feel)
  const ring1 = new THREE.Mesh(
    new THREE.TorusGeometry(2.58, 0.008, 12, 160),
    new THREE.MeshBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.45 })
  );
  ring1.rotation.set(Math.PI / 2.4, 0.25, 0);
  scene.add(ring1);

  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(2.85, 0.006, 12, 160),
    new THREE.MeshBasicMaterial({ color: 0x2563eb, transparent: true, opacity: 0.25 })
  );
  ring2.rotation.set(-Math.PI / 3.0, -0.35, 0.2);
  scene.add(ring2);

  // Subtle floating architectural nodes
  const pCount = 72;
  const pos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    const rad = 2.4 + Math.random() * 1.8;
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    pos[i * 3] = rad * Math.sin(ph) * Math.cos(th);
    pos[i * 3 + 1] = rad * Math.sin(ph) * Math.sin(th);
    pos[i * 3 + 2] = rad * Math.cos(ph);
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pointsMat = new THREE.PointsMaterial({ color: 0x2563eb, size: 0.055, transparent: true, opacity: 0.45 });
  const points = new THREE.Points(pGeo, pointsMat);
  scene.add(points);

  // Finalized Deep Indigo accent for Anthropic x Apple Warm Ivory theme
  obsidianSteel.color.setHex(0x1c1917);
  cobaltAccent.color.setHex(0x4338ca);
  cobaltAccent.emissive.setHex(0x3730a3);
  cobaltAccent.emissiveIntensity = 0.22;
  prismMat.color.setHex(0xf5efe6);
  prismMat.opacity = 0.58;
  ring1.material.color.setHex(0xa8a29e);
  ring2.material.color.setHex(0x6366f1);
  pointsMat.color.setHex(0x4338ca);
  coolRim.color.setHex(0x6366f1);

  let mx = 0;
  let my = 0;
  window.addEventListener("pointermove", (e) => {
    mx = (e.clientX / window.innerWidth - 0.5) * 0.6;
    my = (e.clientY / window.innerHeight - 0.5) * 0.4;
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

    logoGroup.rotation.y = Math.sin(t * 0.42) * 0.36 + mx * 0.65;
    logoGroup.rotation.x = Math.cos(t * 0.3) * 0.12 + my * 0.45;
    logoGroup.position.y = Math.sin(t * 0.85) * 0.09;

    ring1.rotation.z = t * 0.12;
    ring2.rotation.z = -t * 0.09;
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
