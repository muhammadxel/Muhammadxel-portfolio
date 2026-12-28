"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

// A tunnel of turning square frames with message packets flying toward the viewer.
export default function Tunnel3D() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x000000, 6, 30);
    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 60);
    camera.position.z = 6;

    const square = new THREE.EdgesGeometry(new THREE.PlaneGeometry(7, 7));
    const frames = Array.from({ length: 16 }, (_, i) => {
      const f = new THREE.LineSegments(square, new THREE.LineBasicMaterial({ color: i % 2 ? 0xffffff : 0x7c8cff }));
      scene.add(f);
      return f;
    });
    const cube = new THREE.BoxGeometry(0.22, 0.22, 0.22);
    const paint = new THREE.MeshBasicMaterial({ color: 0xe9edff });
    const packets = Array.from({ length: 26 }, (_, i) => {
      const p = new THREE.Mesh(cube, paint);
      p.userData = { x: Math.cos(i * 2.4) * (1 + (i % 3) * 0.7), y: Math.sin(i * 2.4) * (1 + (i % 3) * 0.7) };
      scene.add(p);
      return p;
    });

    let px = 0, py = 0;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      px = (e.clientX - r.left) / r.width - 0.5;
      py = (e.clientY - r.top) / r.height - 0.5;
    };
    el.addEventListener("pointermove", move);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const draw = (ms) => {
      const t = still ? 0 : ms / 1000;
      frames.forEach((f, i) => {
        f.position.z = ((i * 2 + t * 2) % 32) - 27;
        f.rotation.z = f.position.z * 0.07 + t * 0.15;
      });
      packets.forEach((p, i) => {
        p.position.set(p.userData.x, p.userData.y, ((i * 1.23 + t * 6) % 30) - 26);
        p.rotation.set(t + i, t * 1.3, 0);
      });
      camera.position.x += (px * 1.6 - camera.position.x) * 0.05;
      camera.position.y += (-py * 1.6 - camera.position.y) * 0.05;
      camera.lookAt(0, 0, -10);
      renderer.render(scene, camera);
    };
    const ro = new ResizeObserver(() => {
      renderer.setSize(el.clientWidth, el.clientHeight);
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
    });
    ro.observe(el);
    // Only animate while the section is on screen.
    const io = new IntersectionObserver(([en]) => renderer.setAnimationLoop(en.isIntersecting ? draw : null));
    io.observe(el);

    return () => {
      io.disconnect();
      ro.disconnect();
      renderer.setAnimationLoop(null);
      el.removeEventListener("pointermove", move);
      square.dispose(); cube.dispose(); paint.dispose();
      frames.forEach((f) => f.material.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);
  return <div ref={ref} aria-hidden="true" className="tunnel" />;
}
