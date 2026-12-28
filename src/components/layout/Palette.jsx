"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PiBriefcaseDuotone, PiCopyDuotone, PiEnvelopeDuotone, PiFoldersDuotone, PiGithubLogoDuotone, PiGraduationCapDuotone, PiHouseDuotone, PiMagnifyingGlass, PiReadCvLogoDuotone, PiUserDuotone, PiWhatsappLogoDuotone, PiWrenchDuotone } from "react-icons/pi";

const EMAIL = "muhammadxel@gmail.com";
const GH = "https://github.com/muhammadxel/";
const items = [
  ["Home", PiHouseDuotone, "/"], ["About me", PiUserDuotone, "/about"], ["Projects", PiFoldersDuotone, "/projects"],
  ["Services", PiBriefcaseDuotone, "/services"], ["Skills", PiWrenchDuotone, "/skills"],
  ["Education and certificates", PiGraduationCapDuotone, "/education"], ["Resume", PiReadCvLogoDuotone, "/resume"],
  ["Contact", PiEnvelopeDuotone, "/contact"], ["Copy email address", PiCopyDuotone, "copy"],
  ["Message on WhatsApp", PiWhatsappLogoDuotone, "https://wa.link/h5obxt"],
  ["Code: revenue warehouse", PiGithubLogoDuotone, GH + "digital-product-elt-warehouse"],
  ["Code: churn predictor", PiGithubLogoDuotone, GH + "churn-risk-predictor-api"],
  ["Code: legal Q&A agent", PiGithubLogoDuotone, GH + "policy-legal-rag-pro"],
  ["Code: PDF query agent", PiGithubLogoDuotone, GH + "doc-query-rag"],
];

export default function Palette() {
  const router = useRouter();
  const box = useRef(null);
  const [q, setQ] = useState("");
  const [note, setNote] = useState("");
  const found = items.filter(([label]) => label.toLowerCase().includes(q.toLowerCase()));
  const show = () => { setQ(""); setNote(""); if (!box.current.open) box.current.showModal(); };
  useEffect(() => {
    const key = (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); show(); } };
    window.addEventListener("keydown", key);
    window.addEventListener("palette", show);
    return () => { window.removeEventListener("keydown", key); window.removeEventListener("palette", show); };
  }, []);
  const run = (to) => {
    if (to === "copy") {
      if (!navigator.clipboard) return setNote(EMAIL);
      return navigator.clipboard.writeText(EMAIL).then(() => setNote("Email copied"), () => setNote(EMAIL));
    }
    box.current.close();
    if (to.startsWith("/")) router.push(to); else window.open(to, "_blank", "noopener,noreferrer");
  };
  return (
    <dialog ref={box} className="palette" aria-label="Quick search" onClick={(e) => e.target === box.current && box.current.close()}>
      <form onSubmit={(e) => { e.preventDefault(); if (found[0]) run(found[0][2]); }}>
        <label><PiMagnifyingGlass aria-hidden="true" /><input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search pages, code, contact" aria-label="Search" /></label>
      </form>
      <ul>{found.map(([label, Icon, to]) => <li key={label}><button onClick={() => run(to)}><Icon aria-hidden="true" />{label}</button></li>)}</ul>
      <p role="status">{note || (found.length ? "" : "No match. Try \u201cprojects\u201d or \u201cemail\u201d.")}</p>
    </dialog>
  );
}
