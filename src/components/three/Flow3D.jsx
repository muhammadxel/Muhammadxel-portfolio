"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import * as THREE from "three";

// Ribbons of data flowing behind every page. They twist differently per page and follow scroll.
export default function Flow3D() {
  const ref = useRef(null);
  const path = useRef("/");
  path.current = usePathname();
  useEffect(() => {
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "low-power", alpha: true }); } catch { return; }
    renderer.setPixelRatio(1);
    ref.current.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.z = 14;
    const N = 120;
    const colors = [0xffffff, 0x7c8cff, 0xffb454, 0xff7ab6];
    const ribbons = Array.from({ length: 10 }, (_, k) => {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 3), 3));
      const color = colors[k % 4];
      const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.22 }));
      const beads = new THREE.Points(geo, new THREE.PointsMaterial({ color, size: 0.06, transparent: true, opacity: 0.7 }));
      line.frustumCulled = beads.frustumCulled = false;
      scene.add(line, beads);
      return geo;
    });
    const resize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);
    let twist = 1;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let prev = 0;
    const draw = (ms) => {
      if (ms - prev < 32) return;
      prev = ms;
      const t = still ? 0 : ms / 1000;
      const p = path.current;
      twist += (1 + (p.length % 5) * 0.35 - twist) * 0.03;
      const scroll = window.scrollY * 0.002;
      ribbons.forEach((geo, k) => {
        const a = geo.attributes.position.array;
        for (let i = 0; i < N; i++) {
          const u = i / (N - 1);
          const x = (u - 0.5) * 30;
          const phase = u * 6 * twist + k * 0.6 - t * 0.8 + scroll;
          a.set([x, Math.sin(phase) * 2.2 + (k - 4.5) * 0.9, Math.cos(phase * 0.8 + k) * 3], i * 3);
        }
        geo.attributes.position.needsUpdate = true;
      });
      renderer.render(scene, camera);
    };
    renderer.setAnimationLoop(draw);
    return () => {
      renderer.setAnimationLoop(null);
      window.removeEventListener("resize", resize);
      scene.traverse((o) => o.material?.dispose());
      ribbons.forEach((g) => g.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);
  return <div ref={ref} className="flow3d" aria-hidden="true" />;
}
