"use client";
import Logo from "@/components/layout/Logo";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PiEnvelopeDuotone, PiFoldersDuotone, PiHouseDuotone, PiMagnifyingGlass, PiWrenchDuotone } from "react-icons/pi";
import { TbBriefcase, TbFileCv, TbFolders, TbHome, TbMenu2, TbSchool, TbSend, TbTools, TbUser, TbX } from "react-icons/tb";

const links = [
  ["My portfolio", "/", TbHome], ["About me", "/about", TbUser], ["Projects", "/projects", TbFolders],
  ["Services", "/services", TbBriefcase], ["Skills", "/skills", TbTools], ["Education and certificates", "/education", TbSchool],
  ["Resume", "/resume", TbFileCv], ["Contact", "/contact", TbSend],
];

export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  return (
    <>
    <nav className="dock" aria-label="Main">
      <Link href="/" className="dock-home" aria-label="Muhammad Selim Idris, home"><Logo /><span>Muhammad</span></Link>
      <button className="burger find" aria-label="Quick search (Ctrl K)" onClick={() => window.dispatchEvent(new Event("palette"))}><PiMagnifyingGlass /></button>
      <button className="burger" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <TbX /> : <TbMenu2 />}</button>
      <div className={open ? "menu open" : "menu"}>
        {links.map(([label, href, Icon]) => (
          <Link key={href} href={href} className={href === "/resume" ? "sub" : undefined} onClick={() => setOpen(false)} aria-current={path === href ? "page" : undefined}><Icon aria-hidden="true" />{label}</Link>
        ))}
      </div>
    </nav>
    <nav className="tabs" aria-label="Quick">
      {[["Home", "/", PiHouseDuotone], ["Projects", "/projects", PiFoldersDuotone], ["Skills", "/skills", PiWrenchDuotone], ["Contact", "/contact", PiEnvelopeDuotone]].map(([l, h, I]) => <Link key={h} href={h} aria-current={path === h ? "page" : undefined}><I aria-hidden="true" />{l}</Link>)}
    </nav>
    </>
  );
}
