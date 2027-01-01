import * as THREE from "https://unpkg.com/three@0.170.0/build/three.module.js";

function initHero3D() {
  const container = document.getElementById("hero3dCanvas");
  if (!container) return;

  const scene = new THREE.Scene();
  const width = container.clientWidth || 520;
  const height = container.clientHeight || 460;

  const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
  camera.position.set(0, 0.15, 6.4);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.setClearColor(0x000000, 0);
  container.appendChild(renderer.domElement);

  // Lighting
  const ambient = new THREE.AmbientLight(0x94a3b8, 1.1);
  scene.add(ambient);

  const cyanLight = new THREE.PointLight(0x22d3ee, 4.2, 20);
  cyanLight.position.set(3.5, 2.8, 4.2);
  scene.add(cyanLight);

  const blueLight = new THREE.PointLight(0x3b82f6, 3.6, 20);
  blueLight.position.set(-3.8, -2.2, 3.0);
  scene.add(blueLight);

  const rimLight = new THREE.DirectionalLight(0x818cf8, 1.4);
  rimLight.position.set(0, 4, -4);
  scene.add(rimLight);

  // Root group for mouse parallax
  const root = new THREE.Group();
  scene.add(root);

  // 1) SolGivers Signature 3D Hexagonal Cube (Wireframe + Glass Core)
  const hexGroup = new THREE.Group();
  root.add(hexGroup);

  const cubeGeo = new THREE.BoxGeometry(1.95, 1.95, 1.95);
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0ea5e9,
    emissive: 0x082f49,
    emissiveIntensity: 0.45,
    roughness: 0.12,
    metalness: 0.25,
    transmission: 0.55,
    transparent: true,
    opacity: 0.42,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  });
  const glassCube = new THREE.Mesh(cubeGeo, glassMat);
  hexGroup.add(glassCube);

  const edges = new THREE.EdgesGeometry(cubeGeo);
  const edgeMat = new THREE.LineBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.92 });
  const cubeWire = new THREE.LineSegments(edges, edgeMat);
  hexGroup.add(cubeWire);

  // Inner Linkage Key Crystal (Icosahedron)
  const coreGeo = new THREE.IcosahedronGeometry(0.86, 0);
  const coreMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x06b6d4,
    emissiveIntensity: 0.75,
    roughness: 0.18,
    metalness: 0.8,
    flatShading: true,
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  hexGroup.add(coreMesh);

  const coreWire = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.96, 0)),
    new THREE.LineBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.55 })
  );
  hexGroup.add(coreWire);

  // Isometric tilt matching the official SolGivers hexagon mark
  hexGroup.rotation.set(Math.PI / 5.2, Math.PI / 4, 0);

  // 2) Dual Orbital Rings (Data Linkage Streams)
  const ring1 = new THREE.Mesh(
    new THREE.TorusGeometry(2.05, 0.016, 16, 120),
    new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.55 })
  );
  ring1.rotation.set(Math.PI / 2.6, 0.35, 0);
  root.add(ring1);

  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(2.45, 0.012, 16, 120),
    new THREE.MeshBasicMaterial({ color: 0x6366f1, transparent: true, opacity: 0.38 })
  );
  ring2.rotation.set(-Math.PI / 3.1, -0.5, 0.3);
  root.add(ring2);

  // Orbiting Key Nodes
  const orbiterGroup = new THREE.Group();
  root.add(orbiterGroup);
  const orbGeo = new THREE.SphereGeometry(0.065, 16, 16);
  const orbMat1 = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
  const orbMat2 = new THREE.MeshBasicMaterial({ color: 0x818cf8 });

  const orbiters = [];
  for (let i = 0; i < 6; i++) {
    const m = new THREE.Mesh(orbGeo, i % 2 === 0 ? orbMat1 : orbMat2);
    const angle = (i / 6) * Math.PI * 2;
    const radius = i % 2 === 0 ? 2.05 : 2.45;
    m.userData = { angle, radius, speed: i % 2 === 0 ? 0.55 : -0.38, tilt: i % 2 === 0 ? 0.8 : -0.9 };
    orbiterGroup.add(m);
    orbiters.push(m);
  }

  // 3) Floating Data Constellation Particles
  const count = 160;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const c1 = new THREE.Color(0x22d3ee);
  const c2 = new THREE.Color(0x3b82f6);
  const c3 = new THREE.Color(0x818cf8);

  for (let i = 0; i < count; i++) {
    const r = 2.1 + Math.random() * 2.4;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);

    const pick = i % 3 === 0 ? c1 : i % 3 === 1 ? c2 : c3;
    colors[i * 3] = pick.r;
    colors[i * 3 + 1] = pick.g;
    colors[i * 3 + 2] = pick.b;
  }

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const particleMat = new THREE.PointsMaterial({
    size: 0.045,
    vertexColors: true,
    transparent: true,
    opacity: 0.82,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  root.add(particles);

  // Mouse Parallax
  let targetX = 0;
  let targetY = 0;
  window.addEventListener("pointermove", (e) => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 0.7;
    targetY = (e.clientY / window.innerHeight - 0.5) * 0.5;
  });

  // Resize handler
  const onResize = () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };
  window.addEventListener("resize", onResize);

  // Animation Loop
  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    hexGroup.rotation.y = Math.PI / 4 + t * 0.28;
    hexGroup.rotation.x = Math.PI / 5.2 + Math.sin(t * 0.5) * 0.14;
    coreMesh.rotation.y = -t * 0.65;
    coreMesh.rotation.z = t * 0.35;
    coreWire.rotation.y = t * 0.45;

    ring1.rotation.z = t * 0.22;
    ring2.rotation.z = -t * 0.16;
    particles.rotation.y = t * 0.06;
    particles.rotation.x = Math.sin(t * 0.2) * 0.08;

    orbiters.forEach((m) => {
      const a = m.userData.angle + t * m.userData.speed;
      const r = m.userData.radius;
      m.position.set(
        Math.cos(a) * r,
        Math.sin(a) * r * Math.sin(m.userData.tilt),
        Math.sin(a) * r * Math.cos(m.userData.tilt)
      );
    });

    root.rotation.y += (targetX - root.rotation.y) * 0.05;
    root.rotation.x += (targetY - root.rotation.x) * 0.05;

    renderer.render(scene, camera);
  }
  animate();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initHero3D);
} else {
  initHero3D();
}
