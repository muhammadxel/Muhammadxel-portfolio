"use client";
import Logo from "@/components/layout/Logo";
import { ToolIcon } from "@/components/features";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PiBriefcaseDuotone, PiEnvelopeDuotone, PiFoldersDuotone, PiGraduationCapDuotone, PiHouseDuotone, PiReadCvLogoDuotone, PiUserDuotone, PiWrenchDuotone } from "react-icons/pi";
import { TbArrowRight, TbArrowUp, TbBrandGithub, TbBrandLinkedin, TbBrandWhatsapp, TbMail } from "react-icons/tb";

const order = [["/", "Home"], ["/about", "About me"], ["/projects", "Projects"], ["/services", "Services"], ["/skills", "Skills"], ["/education", "Education"], ["/resume", "Resume"], ["/contact", "Contact"]];

const icons = [PiHouseDuotone, PiUserDuotone, PiFoldersDuotone, PiBriefcaseDuotone, PiWrenchDuotone, PiGraduationCapDuotone, PiReadCvLogoDuotone, PiEnvelopeDuotone];

export default function Footer() {
  const path = usePathname();
  const [href, label] = order[(order.findIndex(([h]) => h === path) + 1) % order.length];
  return (
    <footer className="wrap foot">
      <div className="foot-nav">
        <Link href={href} className="cta">Next: {label} <TbArrowRight aria-hidden="true" /></Link>
        <button className="cta small" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><TbArrowUp aria-hidden="true" />Top</button>
      </div>
      <div className="glass foot2">
        <div className="foot-brand">
          <Link href="/" className="brand"><Logo size={48} />Muhammad Selim Idris</Link>
          <p className="text-muted">Data engineering, analytics, business intelligence and AI.</p>
          <a className="cta small" href="mailto:muhammadxel@gmail.com"><PiEnvelopeDuotone aria-hidden="true" />muhammadxel@gmail.com</a>
          <div className="social">
            <a href="https://wa.link/h5obxt" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer"><TbBrandWhatsapp /></a>
            <a href="https://www.linkedin.com/in/muhammad-idris02/" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><TbBrandLinkedin /></a>
            <a href="https://github.com/muhammadxel" aria-label="GitHub" target="_blank" rel="noopener noreferrer"><TbBrandGithub /></a>
          </div>
        </div>
        <nav aria-label="Footer">
          <h3>Pages</h3>
          {order.map(([h, l], n) => { const I = icons[n]; return <Link key={h} href={h} aria-current={h === path ? "page" : undefined}><I aria-hidden="true" />{l}</Link>; })}
        </nav>
        <div className="foot-col">
        <nav aria-label="Project code">
          <h3>Code</h3>
          {[["Revenue warehouse", "digital-product-elt-warehouse"], ["Churn predictor", "churn-risk-predictor-api"], ["Legal Q&A agent", "policy-legal-rag-pro"], ["PDF query agent", "doc-query-rag"]].map(([l, r]) => <a key={r} href={"https://github.com/muhammadxel/" + r} target="_blank" rel="noopener noreferrer"><TbBrandGithub aria-hidden="true" />{l}</a>)}
        </nav>
        <div>
          <h3>Toolbox</h3>
          <ul className="toolbox">{["Python", "SQL", "Airflow", "PostgreSQL", "Docker", "FastAPI", "Streamlit", "Gemini"].map((t) => <li key={t} title={t}><ToolIcon name={t} /><span>{t}</span></li>)}</ul>
        </div>
        </div>
        <p className="copy text-muted">© 2026 Muhammad Selim Idris</p>
      </div>
    </footer>
  );
}
