"use client";
import { useEffect } from "react";

// Scroll progress bar, plus cards that tilt toward the mouse.
export default function Effects() {
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.querySelector(".progress")?.style.setProperty("--progress", max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    // Cards animate in whenever they scroll into view.
    const show = new IntersectionObserver((list) => list.forEach((en) => {
      if (en.isIntersecting) en.target.dataset.r = "in";
      else if (en.boundingClientRect.top > 0) en.target.dataset.r = "out";
    }), { threshold: 0.08 });
    // Pause the animations of any card that is off screen.
    const io = new IntersectionObserver((list) => list.forEach((en) => en.target.classList.toggle("off", !en.isIntersecting)), { rootMargin: "80px" });
    const watch = () => document.querySelectorAll(".glass, .marquee").forEach((el) => { io.observe(el); if (el.matches(".glass:not(.contact)")) show.observe(el); });
    watch();
    const mo = new MutationObserver(watch);
    mo.observe(document.querySelector("main"), { childList: true, subtree: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let current = null;
    const reset = () => { if (current) current.style.transform = ""; current = null; };
    const onMove = (e) => {
      if (still || e.pointerType !== "mouse") return;
      const el = e.target.closest?.(".tilt");
      if (el) { const b = el.getBoundingClientRect(); el.style.setProperty("--mx", `${e.clientX - b.left}px`); el.style.setProperty("--my", `${e.clientY - b.top}px`); }
      if (el !== current) reset();
      if (!el) return;
      current = el;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${-y * 6}deg) rotateY(${x * 8}deg) translateY(-6px)`;
    };
    document.addEventListener("pointermove", onMove);
    return () => { io.disconnect(); mo.disconnect(); show.disconnect(); window.removeEventListener("scroll", onScroll); document.removeEventListener("pointermove", onMove); reset(); };
  }, []);
  return <div className="progress" aria-hidden="true" />;
}
