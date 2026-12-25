'use client';

import { useEffect, useRef } from 'react';

/**
 * A studio-lit 3D render: a polished knot with a wire cage and a few satellites.
 * It turns with the page scroll and leans toward the pointer.
 */
export default function Render3D() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = host.current!;
    let dispose = () => {};
    let gone = false;

    // three.js is only downloaded in the browser, after the page is readable.
    Promise.all([import('three'), import('three/examples/jsm/environments/RoomEnvironment.js')]).then(([THREE, { RoomEnvironment }]) => {
      if (gone) return;
      let renderer: import('three').WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch {
        return; // no WebGL: the hero still reads fine without the object
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      node.append(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
      camera.position.z = 9;

      const pmrem = new THREE.PMREMGenerator(renderer);
      const room = new RoomEnvironment();
      const environment = pmrem.fromScene(room, 0.04).texture;
      scene.environment = environment;
      const light = new THREE.DirectionalLight(0xffffff, 2);
      light.position.set(4, 5, 6);
      scene.add(light);

      const chrome = new THREE.MeshStandardMaterial({ color: 0xe9b8c3, metalness: 1, roughness: 0.14 });
      const graphite = new THREE.MeshStandardMaterial({ color: 0x4a3a40, metalness: 0.9, roughness: 0.35 });
      const wire = new THREE.MeshBasicMaterial({ color: 0xd8a0ad, wireframe: true, transparent: true, opacity: 0.22 });

      const group = new THREE.Group();
      const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.35, 0.42, 220, 32), chrome);
      const cage = new THREE.Mesh(new THREE.IcosahedronGeometry(2.55, 1), wire);
      group.add(knot, cage);

      const shapes = [new THREE.SphereGeometry(0.28, 48, 48), new THREE.OctahedronGeometry(0.34), new THREE.BoxGeometry(0.42, 0.42, 0.42), new THREE.TorusGeometry(0.28, 0.1, 24, 64)];
      const satellites = shapes.map((geometry, i) => {
        const mesh = new THREE.Mesh(geometry, i % 2 ? chrome : graphite);
        group.add(mesh);
        return mesh;
      });
      scene.add(group);

      const tint = () => {
        const accent = getComputedStyle(document.documentElement).getPropertyValue('--p-accent').trim();
        chrome.color.set(accent).lerp(new THREE.Color(0xffffff), 0.3);
        wire.color.set(accent);
      };
      tint();

      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const pointer = { x: 0, y: 0 };
      let time = 0;
      let scroll = window.scrollY;

      const draw = () => {
        scroll += (window.scrollY - scroll) * 0.08;
        const turn = scroll * 0.004;
        knot.rotation.set(time * 0.25 + turn, time * 0.35 + turn * 0.6, 0);
        cage.rotation.set(-time * 0.06, time * 0.08 - turn * 0.4, 0);
        satellites.forEach((mesh, i) => {
          const angle = time * 0.4 + turn + (i * Math.PI) / 2;
          mesh.position.set(Math.cos(angle) * 2.8, Math.sin(angle * 1.3 + i) * 1.6, Math.sin(angle) * 1.6);
          mesh.rotation.set(angle, angle * 1.4, 0);
        });
        group.rotation.x += (pointer.y * 0.35 - group.rotation.x) * 0.06;
        group.rotation.y += (pointer.x * 0.5 - group.rotation.y) * 0.06;
        renderer.render(scene, camera);
      };

      const resize = () => {
        const { width, height } = node.getBoundingClientRect();
        renderer.setSize(width, height, false);
        camera.aspect = width / Math.max(height, 1);
        // Pull back on narrow boxes so the cage never gets cut off.
        camera.position.z = Math.max(9, 9 / camera.aspect);
        camera.updateProjectionMatrix();
        draw();
      };
      const move = (e: PointerEvent) => {
        pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
      };

      const sizes = new ResizeObserver(resize);
      sizes.observe(node);
      let last = 0;
      const visible = new IntersectionObserver(([entry]) => {
        renderer.setAnimationLoop(entry.isIntersecting && !still ? (now: number) => { time += Math.min((now - last) / 1000, 0.05); last = now; draw(); } : null);
      });
      visible.observe(node);
      window.addEventListener('pointermove', move, { passive: true });
      const themes = new MutationObserver(() => { tint(); draw(); });
      themes.observe(document.documentElement, { attributeFilter: ['data-palette'] });

      dispose = () => {
        renderer.setAnimationLoop(null);
        sizes.disconnect();
        visible.disconnect();
        themes.disconnect();
        window.removeEventListener('pointermove', move);
        [knot, cage, ...satellites].forEach(mesh => mesh.geometry.dispose());
        [chrome, graphite, wire].forEach(material => material.dispose());
        environment.dispose();
        pmrem.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    });

    return () => { gone = true; dispose(); };
  }, []);

  return <div ref={host} className="render3d" aria-hidden="true" />;
}
