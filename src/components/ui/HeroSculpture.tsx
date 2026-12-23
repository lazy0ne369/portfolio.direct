import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function HeroSculpture() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduced = prefersReducedMotion();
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

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 380;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 6.1);

    // Subtle Obsidian × Champagne studio lighting
    const ambient = new THREE.AmbientLight(0xf1f0eb, 0.55);
    const keyLight = new THREE.DirectionalLight(0xd4ad7c, 2.3);
    keyLight.position.set(4, 3.5, 4);
    const rimLight = new THREE.DirectionalLight(0xa4b5a0, 0.9);
    rimLight.position.set(-4, -2, -2);
    const warmFill = new THREE.PointLight(0xc49a65, 2.4, 14);
    warmFill.position.set(0, 0, 2.4);
    scene.add(ambient, keyLight, rimLight, warmFill);

    const assembly = new THREE.Group();
    scene.add(assembly);

    // 1. Inner faceted obsidian icosahedron
    const coreGeo = new THREE.IcosahedronGeometry(1.18, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x15181a,
      metalness: 0.78,
      roughness: 0.28,
      flatShading: true,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    assembly.add(core);

    // 2. Champagne wireframe cage around core
    const edgeGeo = new THREE.EdgesGeometry(coreGeo);
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0xc49a65,
      transparent: true,
      opacity: 0.75,
    });
    const cage = new THREE.LineSegments(edgeGeo, edgeMat);
    cage.scale.setScalar(1.03);
    assembly.add(cage);

    // 3. Nested titanium octahedron accent inside slight offset shell
    const outerPolyGeo = new THREE.OctahedronGeometry(1.62, 0);
    const outerEdgeGeo = new THREE.EdgesGeometry(outerPolyGeo);
    const outerEdgeMat = new THREE.LineBasicMaterial({
      color: 0x5d6462,
      transparent: true,
      opacity: 0.45,
    });
    const outerCage = new THREE.LineSegments(outerEdgeGeo, outerEdgeMat);
    outerCage.rotation.set(0.35, 0.7, 0.2);
    assembly.add(outerCage);

    // 4. Primary champagne orbital ring
    const ring1Geo = new THREE.TorusGeometry(2.05, 0.016, 16, 128);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0xc49a65,
      metalness: 0.9,
      roughness: 0.24,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(Math.PI * 0.38, 0.22, 0.1);
    assembly.add(ring1);

    // 5. Secondary graphite orbital ring
    const ring2Geo = new THREE.TorusGeometry(2.38, 0.01, 16, 128);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0x4b5150,
      metalness: 0.75,
      roughness: 0.4,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(-Math.PI * 0.34, 0.45, -0.2);
    assembly.add(ring2);

    // 6. Quiet sage orbital node on ring1
    const nodeGeo = new THREE.SphereGeometry(0.065, 24, 24);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xa4b5a0,
      emissive: 0xa4b5a0,
      emissiveIntensity: 0.35,
      roughness: 0.3,
    });
    const sageNode = new THREE.Mesh(nodeGeo, nodeMat);
    sageNode.position.set(2.05, 0, 0);
    ring1.add(sageNode);

    // 7. Restrained champagne dust points
    const particleCount = 46;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.1 + Math.random() * 1.15;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi);
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const ptsGeo = new THREE.BufferGeometry();
    ptsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const ptsMat = new THREE.PointsMaterial({
      color: 0xd4ad7c,
      size: 0.032,
      transparent: true,
      opacity: 0.55,
    });
    const points = new THREE.Points(ptsGeo, ptsMat);
    assembly.add(points);

    // Pointer tilt interaction
    const pointer = { x: 0, y: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = container.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      pointer.y = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
    };
    const handlePointerLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave);

    const handleResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Render loop (single frame if reduced motion)
    let frameId = 0;
    const clock = new THREE.Clock();

    const draw = () => {
      const t = clock.getElapsedTime();
      if (!reduced) {
        core.rotation.y = t * 0.22;
        core.rotation.x = t * 0.12;
        cage.rotation.copy(core.rotation);
        outerCage.rotation.y = -t * 0.14;
        outerCage.rotation.z = t * 0.08;
        ring1.rotation.z = t * 0.18;
        ring2.rotation.z = -t * 0.11;
        points.rotation.y = t * 0.05;

        assembly.rotation.y += (pointer.x * 0.34 - assembly.rotation.y) * 0.05;
        assembly.rotation.x += (pointer.y * 0.22 - assembly.rotation.x) * 0.05;
      } else {
        assembly.rotation.set(0.24, 0.45, 0);
      }
      renderer.render(scene, camera);
    };

    if (reduced) {
      draw();
    } else {
      const animate = () => {
        draw();
        frameId = window.requestAnimationFrame(animate);
      };
      frameId = window.requestAnimationFrame(animate);
    }

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', handleResize);
      coreGeo.dispose();
      coreMat.dispose();
      edgeGeo.dispose();
      edgeMat.dispose();
      outerPolyGeo.dispose();
      outerEdgeGeo.dispose();
      outerEdgeMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      ptsGeo.dispose();
      ptsMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="sculpture-frame" aria-hidden="true">
      {fallback ? (
        <div className="sculpture-fallback">
          <svg viewBox="0 0 220 220" width="220" height="220" fill="none">
            <ellipse
              cx="110"
              cy="110"
              rx="86"
              ry="34"
              transform="rotate(-24 110 110)"
              stroke="#C49A65"
              strokeWidth="1.2"
              opacity="0.7"
            />
            <ellipse
              cx="110"
              cy="110"
              rx="96"
              ry="38"
              transform="rotate(32 110 110)"
              stroke="#3A3F3F"
              strokeWidth="1"
            />
            <polygon
              points="110,48 160,82 146,144 74,144 60,82"
              fill="#171A1C"
              stroke="#C49A65"
              strokeWidth="1.2"
            />
            <circle cx="186" cy="78" r="4" fill="#A4B5A0" />
          </svg>
        </div>
      ) : (
        <div ref={containerRef} className="sculpture-canvas" />
      )}
      <div className="sculpture-caption">
        <span>Interactive · WebGL</span>
        <span>Obsidian × Champagne</span>
      </div>
    </div>
  );
}
