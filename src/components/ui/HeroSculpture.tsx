import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function Css3DFallback() {
  return (
    <div className="css3d-stage" aria-hidden="true">
      <div className="css3d-scene">
        <div className="css3d-ring css3d-ring--outer">
          <span className="css3d-node css3d-node--sage" />
        </div>
        <div className="css3d-ring css3d-ring--mid">
          <span className="css3d-node css3d-node--champagne" />
        </div>
        <div className="css3d-ring css3d-ring--inner" />
        <div className="css3d-cube">
          <span className="css3d-face css3d-face--front" />
          <span className="css3d-face css3d-face--back" />
          <span className="css3d-face css3d-face--left" />
          <span className="css3d-face css3d-face--right" />
          <span className="css3d-face css3d-face--top" />
          <span className="css3d-face css3d-face--bottom" />
        </div>
        <div className="css3d-core" />
      </div>
    </div>
  );
}

export function HeroSculpture() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return;
    }

    const getSize = () => ({
      w: Math.max(container.clientWidth || 400, 260),
      h: Math.max(container.clientHeight || 400, 260),
    });

    const { w: initW, h: initH } = getSize();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initW, initH);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, initW / initH, 0.1, 100);
    camera.position.set(0, 0.2, 6.2);

    // Rich Obsidian × Champagne three-point studio lighting
    const hemi = new THREE.HemisphereLight(0xf1f0eb, 0x1a1714, 1.15);
    const keyLight = new THREE.DirectionalLight(0xe5c18f, 4.2);
    keyLight.position.set(4.5, 4, 5);
    const rimLight = new THREE.DirectionalLight(0xa4b5a0, 2.2);
    rimLight.position.set(-4.5, -2.5, -2.5);
    const coreGlow = new THREE.PointLight(0xd4ad7c, 6.5, 10);
    coreGlow.position.set(0, 0, 1.5);
    scene.add(hemi, keyLight, rimLight, coreGlow);

    const assembly = new THREE.Group();
    scene.add(assembly);

    // 1. Inner glowing champagne octahedron diamond
    const innerGeo = new THREE.OctahedronGeometry(0.62, 0);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0xd4ad7c,
      emissive: 0xc49a65,
      emissiveIntensity: 0.55,
      metalness: 0.92,
      roughness: 0.16,
      flatShading: true,
    });
    const innerDiamond = new THREE.Mesh(innerGeo, innerMat);
    assembly.add(innerDiamond);

    // 2. Faceted dark-titanium icosahedron shell
    const shellGeo = new THREE.IcosahedronGeometry(1.16, 0);
    const shellMat = new THREE.MeshStandardMaterial({
      color: 0x24282b,
      metalness: 0.86,
      roughness: 0.26,
      transparent: true,
      opacity: 0.56,
      flatShading: true,
    });
    const shell = new THREE.Mesh(shellGeo, shellMat);
    assembly.add(shell);

    // 3. Crisp bright champagne wireframe around icosahedron
    const shellEdgeGeo = new THREE.EdgesGeometry(shellGeo);
    const shellEdgeMat = new THREE.LineBasicMaterial({
      color: 0xd4ad7c,
      transparent: true,
      opacity: 0.92,
    });
    const shellCage = new THREE.LineSegments(shellEdgeGeo, shellEdgeMat);
    shellCage.scale.setScalar(1.02);
    assembly.add(shellCage);

    // 4. Primary brushed-champagne gyroscope ring
    const ring1Geo = new THREE.TorusGeometry(1.78, 0.032, 20, 128);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0xd4ad7c,
      metalness: 0.95,
      roughness: 0.18,
      emissive: 0x6b4f2b,
      emissiveIntensity: 0.28,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(Math.PI * 0.36, 0.25, 0.1);
    assembly.add(ring1);

    // 5. Calibrated tick marks around primary ring (horology detail)
    const ticksGroup = new THREE.Group();
    const tickGeo = new THREE.BoxGeometry(0.018, 0.11, 0.018);
    const tickMat = new THREE.MeshStandardMaterial({
      color: 0xe5c18f,
      metalness: 0.9,
      roughness: 0.2,
    });
    for (let i = 0; i < 24; i++) {
      const angle = (i / 24) * Math.PI * 2;
      const tick = new THREE.Mesh(tickGeo, tickMat);
      const r = 1.94;
      tick.position.set(Math.cos(angle) * r, Math.sin(angle) * r, 0);
      tick.rotation.z = angle + Math.PI / 2;
      tick.scale.y = i % 6 === 0 ? 1.55 : 0.85;
      ticksGroup.add(tick);
    }
    ring1.add(ticksGroup);

    // 6. Secondary intersecting titanium ring
    const ring2Geo = new THREE.TorusGeometry(2.14, 0.02, 18, 128);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0x9aa09d,
      metalness: 0.92,
      roughness: 0.22,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(-Math.PI * 0.33, 0.42, -0.18);
    assembly.add(ring2);

    // 7. Tertiary fine champagne equatorial ring
    const ring3Geo = new THREE.TorusGeometry(2.38, 0.012, 14, 128);
    const ring3Mat = new THREE.MeshStandardMaterial({
      color: 0xc49a65,
      metalness: 0.9,
      roughness: 0.26,
      transparent: true,
      opacity: 0.65,
    });
    const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
    ring3.rotation.set(Math.PI * 0.48, -0.2, 0.3);
    assembly.add(ring3);

    // 8. Orbiting satellite nodes (sage + champagne)
    const nodeGeo = new THREE.SphereGeometry(0.085, 24, 24);
    const sageMat = new THREE.MeshStandardMaterial({
      color: 0xa4b5a0,
      emissive: 0xa4b5a0,
      emissiveIntensity: 0.85,
      roughness: 0.2,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xf0d2a5,
      emissive: 0xc49a65,
      emissiveIntensity: 0.75,
      roughness: 0.15,
    });
    const nodeSage = new THREE.Mesh(nodeGeo, sageMat);
    nodeSage.position.set(1.78, 0, 0);
    ring1.add(nodeSage);

    const nodeGold = new THREE.Mesh(nodeGeo, goldMat);
    nodeGold.scale.setScalar(0.8);
    nodeGold.position.set(-2.14, 0, 0);
    ring2.add(nodeGold);

    const nodeSmall = new THREE.Mesh(nodeGeo, goldMat);
    nodeSmall.scale.setScalar(0.55);
    nodeSmall.position.set(0, 2.38, 0);
    ring3.add(nodeSmall);

    // 9. Orbiting warm champagne particle constellation
    const count = 90;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 1.9 + Math.random() * 1.35;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi);
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const ptsGeo = new THREE.BufferGeometry();
    ptsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const ptsMat = new THREE.PointsMaterial({
      color: 0xe5c18f,
      size: 0.042,
      transparent: true,
      opacity: 0.78,
    });
    const particles = new THREE.Points(ptsGeo, ptsMat);
    assembly.add(particles);

    // Drag-to-orbit + smooth pointer tilt
    const drag = { active: false, lastX: 0, lastY: 0, rotX: 0, rotY: 0, velX: 0, velY: 0 };
    const pointer = { x: 0, y: 0 };

    const onDown = (e: PointerEvent) => {
      drag.active = true;
      drag.lastX = e.clientX;
      drag.lastY = e.clientY;
      container.style.cursor = 'grabbing';
    };
    const onMove = (e: PointerEvent) => {
      if (drag.active) {
        const dx = e.clientX - drag.lastX;
        const dy = e.clientY - drag.lastY;
        drag.lastX = e.clientX;
        drag.lastY = e.clientY;
        drag.velY = dx * 0.008;
        drag.velX = dy * 0.008;
        drag.rotY += drag.velY;
        drag.rotX += drag.velX;
        return;
      }
      if (e.pointerType !== 'touch') {
        const rect = container.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
        pointer.y = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
      }
    };
    const onUp = () => {
      drag.active = false;
      container.style.cursor = 'grab';
    };

    container.style.cursor = 'grab';
    container.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);

    const onResize = () => {
      const { w, h } = getSize();
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    let frameId = 0;
    const start = performance.now();

    const animate = (now: number) => {
      const t = (now - start) * 0.001;

      innerDiamond.rotation.y = -t * 0.65;
      innerDiamond.rotation.x = t * 0.4;
      shell.rotation.y = t * 0.28;
      shell.rotation.x = t * 0.16;
      shellCage.rotation.copy(shell.rotation);

      ring1.rotation.z = t * 0.32;
      ring1.rotation.x = Math.PI * 0.36 + Math.sin(t * 0.35) * 0.14;
      ring2.rotation.z = -t * 0.24;
      ring2.rotation.y = 0.42 + Math.cos(t * 0.28) * 0.12;
      ring3.rotation.z = t * 0.18;
      particles.rotation.y = t * 0.09;

      // Apply gentle momentum when not dragging
      if (!drag.active) {
        drag.velX *= 0.94;
        drag.velY *= 0.94;
        drag.rotX += drag.velX;
        drag.rotY += drag.velY;
      }

      const targetX = drag.rotX + pointer.y * 0.28;
      const targetY = drag.rotY + pointer.x * 0.38;
      assembly.rotation.x += (targetX - assembly.rotation.x) * 0.08;
      assembly.rotation.y += (targetY - assembly.rotation.y) * 0.08;

      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(animate);
    };
    frameId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frameId);
      ro.disconnect();
      container.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      innerGeo.dispose();
      innerMat.dispose();
      shellGeo.dispose();
      shellMat.dispose();
      shellEdgeGeo.dispose();
      shellEdgeMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      tickGeo.dispose();
      tickMat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      ring3Geo.dispose();
      ring3Mat.dispose();
      nodeGeo.dispose();
      sageMat.dispose();
      goldMat.dispose();
      ptsGeo.dispose();
      ptsMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="sculpture-frame">
      {fallback ? <Css3DFallback /> : <div ref={containerRef} className="sculpture-canvas" />}
      <div className="sculpture-caption">
        <span>Drag to rotate · Interactive 3D</span>
        <span>Obsidian × Champagne</span>
      </div>
    </div>
  );
}
