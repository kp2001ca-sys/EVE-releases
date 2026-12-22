import * as THREE from 'https://unpkg.com/three@0.170.0/build/three.module.js';

export function initEveOrb(canvas) {
  if (!canvas) return { setMode() {} };

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0, 5.2);

  const root = new THREE.Group();
  scene.add(root);

  // 1. Particle Matrix Orb (2,600 Fibonacci-sphere particles)
  const count = 2600;
  const positions = new Float32Array(count * 3);
  const basePositions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const phases = new Float32Array(count);

  const colorA = new THREE.Color('#00d8ff');
  const colorB = new THREE.Color('#2997ff');
  const colorC = new THREE.Color('#e2f1ff');

  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const radiusAtY = Math.sqrt(1 - y * y);
    const theta = goldenAngle * i;
    const r = 1.42 + (Math.random() - 0.5) * 0.09;

    const x = Math.cos(theta) * radiusAtY * r;
    const z = Math.sin(theta) * radiusAtY * r;
    const py = y * r;

    positions[i * 3] = basePositions[i * 3] = x;
    positions[i * 3 + 1] = basePositions[i * 3 + 1] = py;
    positions[i * 3 + 2] = basePositions[i * 3 + 2] = z;
    phases[i] = Math.random() * Math.PI * 2;

    const mix = Math.random();
    const c = mix < 0.5 ? colorA : mix < 0.85 ? colorB : colorC;
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const particleMat = new THREE.PointsMaterial({
    size: 0.028,
    vertexColors: true,
    transparent: true,
    opacity: 0.92,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const particleOrb = new THREE.Points(particleGeo, particleMat);
  root.add(particleOrb);

  // Subtle orbital ring
  const ringGeo = new THREE.RingGeometry(1.78, 1.805, 128);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x00d8ff,
    transparent: true,
    opacity: 0.16,
    side: THREE.DoubleSide,
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = Math.PI * 0.38;
  ring.rotation.y = Math.PI * 0.12;
  root.add(ring);

  // 2. Obsidian Ferrofluid Orb (high-res icosahedron with dynamic spike displacement)
  const ferroGeo = new THREE.IcosahedronGeometry(1.32, 5);
  const ferroBase = new Float32Array(ferroGeo.attributes.position.array);
  const ferroMat = new THREE.MeshPhysicalMaterial({
    color: 0x090d14,
    metalness: 0.95,
    roughness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    emissive: 0x00344d,
    emissiveIntensity: 0.45,
  });
  const ferroMesh = new THREE.Mesh(ferroGeo, ferroMat);
  ferroMesh.visible = false;
  root.add(ferroMesh);

  // Lighting for Ferrofluid mode
  const keyLight = new THREE.DirectionalLight(0x66e3ff, 3.2);
  keyLight.position.set(3, 4, 4);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x2997ff, 2.2);
  rimLight.position.set(-4, -2, -2);
  scene.add(rimLight);

  scene.add(new THREE.AmbientLight(0x1b2b3a, 1.4));

  let mode = 'particles';
  let mouseX = 0;
  let mouseY = 0;
  let targetX = 0;
  let targetY = 0;
  let isVisible = true;
  let rafId = 0;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const w = Math.max(1, rect.width);
    const h = Math.max(1, rect.height);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  resize();
  window.addEventListener('resize', resize);

  window.addEventListener(
    'pointermove',
    (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 0.65;
      targetY = (e.clientY / window.innerHeight - 0.5) * 0.45;
    },
    { passive: true }
  );

  // Pause WebGL loop when hero is scrolled out of view to keep GPU cool
  const observer = new IntersectionObserver(
    (entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
      if (isVisible && !rafId) {
        rafId = requestAnimationFrame(tick);
      }
    },
    { threshold: 0.05 }
  );
  observer.observe(canvas.parentElement);

  const clock = new THREE.Clock();

  function tick() {
    if (!isVisible) {
      rafId = 0;
      return;
    }
    rafId = requestAnimationFrame(tick);

    const t = reducedMotion ? 0 : clock.getElapsedTime();
    mouseX += (targetX - mouseX) * 0.06;
    mouseY += (targetY - mouseY) * 0.06;

    root.rotation.y = t * 0.16 + mouseX;
    root.rotation.x = Math.sin(t * 0.25) * 0.08 + mouseY;

    if (mode === 'particles') {
      const posAttr = particleGeo.attributes.position;
      const arr = posAttr.array;
      for (let i = 0; i < count; i++) {
        const ix = i * 3;
        const bx = basePositions[ix];
        const by = basePositions[ix + 1];
        const bz = basePositions[ix + 2];
        const wave = 1 + Math.sin(t * 1.45 + phases[i] + by * 2.2) * 0.045;
        arr[ix] = bx * wave;
        arr[ix + 1] = by * wave;
        arr[ix + 2] = bz * wave;
      }
      posAttr.needsUpdate = true;
      ring.rotation.z = t * 0.12;
    } else {
      const posAttr = ferroGeo.attributes.position;
      const arr = posAttr.array;
      for (let i = 0; i < arr.length; i += 3) {
        const bx = ferroBase[i];
        const by = ferroBase[i + 1];
        const bz = ferroBase[i + 2];
        const spike =
          1 +
          0.11 * Math.sin(bx * 4.2 + t * 2.2) * Math.cos(by * 4.2 - t * 1.8) +
          0.06 * Math.sin(bz * 5.0 + t * 2.7);
        arr[i] = bx * spike;
        arr[i + 1] = by * spike;
        arr[i + 2] = bz * spike;
      }
      posAttr.needsUpdate = true;
      ferroGeo.computeVertexNormals();
    }

    renderer.render(scene, camera);
  }

  rafId = requestAnimationFrame(tick);

  return {
    setMode(nextMode) {
      mode = nextMode === 'ferro' ? 'ferro' : 'particles';
      particleOrb.visible = mode === 'particles';
      ring.visible = mode === 'particles';
      ferroMesh.visible = mode === 'ferro';
    },
  };
}
