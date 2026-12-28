"use client";
import Logo from "@/components/layout/Logo";
import { useEffect, useState } from "react";

export default function Loader() {
  const [done, setDone] = useState(false);
  useEffect(() => { const t = setTimeout(() => setDone(true), 1400); return () => clearTimeout(t); }, []);
  if (done) return null;
  return (
    <div className="loader" role="status" aria-label="Loading">
      <div className="gyro" aria-hidden="true">{["#ffb454", "#8ea2ff", "#ff7ab6"].map((c) => <i key={c} style={{ "--c": c }} />)}<b /></div>
      <span className="brand"><Logo size={30} />muhammadxel</span>
    </div>
  );
}
