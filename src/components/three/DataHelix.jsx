"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

// Raw and refined data wound into a helix. Drag to turn.
export default function DataHelix() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 1.5, 12);
    camera.lookAt(0, 0, 0);
    const world = new THREE.Group();
    scene.add(world);

    // A data helix: two streams (raw and refined) joined by links, with light travelling upward.
    const N = 90;
    const pos = new Float32Array(N * 6);
    const col = new Float32Array(N * 6);
    const raw = new THREE.Color(0xff8a5c), fine = new THREE.Color(0xffffff);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const dots = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.13, vertexColors: true }));
    const links = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.25 }));
    dots.frustumCulled = links.frustumCulled = false;
    world.add(dots, links);

    const place = (time) => {
      for (let i = 0; i < N; i++) {
        const t = i / N;
        const y = -3.6 + t * 7.2;
        const a = t * Math.PI * 5;
        const r = 1.7 + Math.sin(t * 9 - time) * 0.25;
        pos.set([Math.cos(a) * r, y, Math.sin(a) * r, -Math.cos(a) * r, y, -Math.sin(a) * r], i * 6);
        const glow = 0.35 + 0.65 * Math.pow(Math.max(0, Math.sin(t * 14 - time * 3)), 4);
        col.set([raw.r * glow, raw.g * glow, raw.b * glow, fine.r * glow, fine.g * glow, fine.b * glow], i * 6);
      }
      geo.attributes.position.needsUpdate = true;
      geo.attributes.color.needsUpdate = true;
    };

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = el;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    let spin = 0.6, last = null;
    const down = (e) => { last = e.clientX; };
    const move = (e) => { if (last !== null) { spin += (e.clientX - last) * 0.01; last = e.clientX; } };
    const up = () => { last = null; };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const draw = (ms) => {
      const time = still ? 0 : ms / 1000;
      place(time);
      world.rotation.y = spin + time * 0.15;
      renderer.render(scene, camera);
    };
    const io = new IntersectionObserver(([en]) => renderer.setAnimationLoop(en.isIntersecting ? draw : null));
    io.observe(el);

    return () => {
      renderer.setAnimationLoop(null);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);
  return <div ref={ref} role="img" aria-label="A rotating helix of raw data linked to refined data" className="h-[420px] w-full cursor-grab touch-pan-y" />;
}
