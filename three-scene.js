import * as THREE from "https://unpkg.com/three@0.170.0/build/three.module.js";

function initHero3D() {
  const container = document.getElementById("hero3dBg");
  if (!container) return;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x05070c, 0.065);

  const width = container.clientWidth || window.innerWidth;
  const height = container.clientHeight || window.innerHeight;

  const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
  camera.position.set(0, 0.1, 9.2);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.setClearColor(0x000000, 0);
  container.appendChild(renderer.domElement);

  // Studio-grade subtle lighting
  scene.add(new THREE.AmbientLight(0xcbd5e1, 0.65));

  const keyLight = new THREE.DirectionalLight(0xe0f2fe, 2.2);
  keyLight.position.set(5, 6, 7);
  scene.add(keyLight);

  const iceLight = new THREE.PointLight(0x38bdf8, 5.5, 24);
  iceLight.position.set(4.5, 2.2, 4.5);
  scene.add(iceLight);

  const indigoLight = new THREE.PointLight(0x6366f1, 4.0, 22);
  indigoLight.position.set(-5.0, -2.5, 3.0);
  scene.add(indigoLight);

  // Main 3D sculpture positioned to the right on desktop, centered subtly on mobile
  const stage = new THREE.Group();
  scene.add(stage);

  function updateStagePosition() {
    const isDesktop = window.innerWidth >= 980;
    stage.position.set(isDesktop ? 2.55 : 0, isDesktop ? 0.05 : -0.35, 0);
    const s = isDesktop ? 1.08 : 0.82;
    stage.scale.set(s, s, s);
  }
  updateStagePosition();

  // 1) Official SolGivers Geometric Hexagon Sculpture (exact stroke geometry in 3D!)
  const logoGroup = new THREE.Group();
  stage.add(logoGroup);

  const R = 2.05;
  const dx = R * Math.cos(Math.PI / 6); // ~1.775
  const dy = R * Math.sin(Math.PI / 6); // ~1.025
  const gap = 0.24;

  const topV = new THREE.Vector3(0, R, 0);
  const botV = new THREE.Vector3(0, -R, 0);
  const ltV = new THREE.Vector3(-dx, dy, 0);
  const rtV = new THREE.Vector3(dx, dy, 0);
  const lbV = new THREE.Vector3(-dx, -dy, 0);
  const rbV = new THREE.Vector3(dx, -dy, 0);

  const metalMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    metalness: 0.88,
    roughness: 0.18,
    emissive: 0x0f172a,
    emissiveIntensity: 0.25,
  });

  const accentMat = new THREE.MeshStandardMaterial({
    color: 0x7dd3fc,
    metalness: 0.72,
    roughness: 0.15,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.85,
  });

  function addTube(p1, p2, radius, mat, zOffset = 0) {
    const a = p1.clone();
    const b = p2.clone();
    a.z += zOffset;
    b.z += zOffset;
    const curve = new THREE.LineCurve3(a, b);
    const geo = new THREE.TubeGeometry(curve, 1, radius, 16, false);
    const mesh = new THREE.Mesh(geo, mat);
    logoGroup.add(mesh);

    // Rounded end caps
    const capGeo = new THREE.SphereGeometry(radius, 12, 12);
    const c1 = new THREE.Mesh(capGeo, mat);
    c1.position.copy(a);
    const c2 = new THREE.Mesh(capGeo, mat);
    c2.position.copy(b);
    logoGroup.add(c1, c2);
  }

  const rMain = 0.052;
  // Front plane of the official SolGivers hexagon mark
  addTube(ltV, topV, rMain, metalMat, 0.28);
  addTube(topV, rtV, rMain, metalMat, 0.28);
  addTube(lbV, botV, rMain, metalMat, 0.28);
  addTube(botV, rbV, rMain, metalMat, 0.28);
  // Detached left & right vertical strokes
  addTube(new THREE.Vector3(-dx, dy - gap, 0), new THREE.Vector3(-dx, -dy + gap, 0), rMain, metalMat, 0.28);
  addTube(new THREE.Vector3(dx, dy - gap, 0), new THREE.Vector3(dx, -dy + gap, 0), rMain, metalMat, 0.28);
  // Center vertical & diagonal signature bars
  addTube(topV, botV, rMain, metalMat, 0.28);
  addTube(ltV, rbV, rMain * 1.15, accentMat, 0.28);

  // Subtle depth echo (back wireframe layer for architectural 3D feel)
  const ghostMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    metalness: 0.6,
    roughness: 0.3,
    transparent: true,
    opacity: 0.28,
  });
  addTube(ltV, topV, 0.022, ghostMat, -0.38);
  addTube(topV, rtV, 0.022, ghostMat, -0.38);
  addTube(lbV, botV, 0.022, ghostMat, -0.38);
  addTube(botV, rbV, 0.022, ghostMat, -0.38);
  addTube(topV, botV, 0.022, ghostMat, -0.38);
  addTube(ltV, rbV, 0.022, ghostMat, -0.38);

  // Connecting depth struts at key vertices
  [topV, botV, ltV, rbV].forEach((v) => {
    const f = v.clone();
    f.z = 0.28;
    const b = v.clone();
    b.z = -0.38;
    const geo = new THREE.TubeGeometry(new THREE.LineCurve3(f, b), 1, 0.015, 8, false);
    logoGroup.add(new THREE.Mesh(geo, ghostMat));
  });

  // Translucent dark-glass hexagonal prism core inside
  const prismGeo = new THREE.CylinderGeometry(R * 0.72, R * 0.72, 0.52, 6);
  prismGeo.rotateX(Math.PI / 2);
  prismGeo.rotateZ(Math.PI / 6);
  const prismMat = new THREE.MeshPhysicalMaterial({
    color: 0x0f172a,
    emissive: 0x0c4a6e,
    emissiveIntensity: 0.28,
    roughness: 0.12,
    metalness: 0.35,
    transparent: true,
    opacity: 0.45,
    clearcoat: 1.0,
  });
  const prism = new THREE.Mesh(prismGeo, prismMat);
  prism.position.z = -0.05;
  logoGroup.add(prism);

  // Sleek thin orbital ring
  const ringGeo = new THREE.TorusGeometry(2.68, 0.008, 12, 160);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.32,
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.set(Math.PI / 2.35, 0.28, 0);
  stage.add(ring);

  // 2) Full-screen subtle starfield / data constellation
  const pCount = 260;
  const pos = new Float32Array(pCount * 3);
  const col = new Float32Array(pCount * 3);
  const cSilver = new THREE.Color(0x94a3b8);
  const cSky = new THREE.Color(0x38bdf8);
  const cIndigo = new THREE.Color(0x818cf8);

  for (let i = 0; i < pCount; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 22;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;

    const c = i % 5 === 0 ? cSky : i % 7 === 0 ? cIndigo : cSilver;
    col[i * 3] = c.r;
    col[i * 3 + 1] = c.g;
    col[i * 3 + 2] = c.b;
  }

  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  starGeo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const starMat = new THREE.PointsMaterial({
    size: 0.04,
    vertexColors: true,
    transparent: true,
    opacity: 0.65,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  // Smooth mouse parallax
  let mx = 0;
  let my = 0;
  window.addEventListener("pointermove", (e) => {
    mx = (e.clientX / window.innerWidth - 0.5) * 0.55;
    my = (e.clientY / window.innerHeight - 0.5) * 0.35;
  });

  window.addEventListener("resize", () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    updateStagePosition();
  });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    // Elegant slow architectural float & gentle oscillation (keeps official hexagon recognizable!)
    logoGroup.rotation.y = Math.sin(t * 0.42) * 0.38 + mx * 0.7;
    logoGroup.rotation.x = Math.cos(t * 0.31) * 0.14 + my * 0.5;
    logoGroup.position.y = Math.sin(t * 0.85) * 0.12;

    ring.rotation.z = t * 0.12;
    stars.rotation.y = t * 0.015;
    stars.position.x += (-mx * 0.8 - stars.position.x) * 0.03;
    stars.position.y += (my * 0.5 - stars.position.y) * 0.03;

    renderer.render(scene, camera);
  }
  animate();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initHero3D);
} else {
  initHero3D();
}
