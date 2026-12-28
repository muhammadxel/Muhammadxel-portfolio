"use client";
import { useEffect, useState } from "react";
import { gsap } from "gsap";
import DataHelix from "@/components/three/DataHelix";
import { TbArrowDown, TbBrandGithub, TbBrandLinkedin, TbBrandWhatsapp, TbCheck, TbCopy, TbMail, TbStack2 } from "react-icons/tb";
import { PiBriefcaseDuotone, PiCertificateDuotone, PiGraduationCapDuotone, PiUserDuotone, PiChartBarDuotone, PiChartLineUpDuotone, PiDatabaseDuotone, PiReadCvLogoDuotone, PiFileMagnifyingGlassDuotone, PiFoldersDuotone, PiRobotDuotone, PiScalesDuotone, PiPaperPlaneTiltDuotone, PiWrenchDuotone } from "react-icons/pi";
import { MessageForm, Pipeline, Roles, ToolExplorer, ToolRing, ToolIcon } from "@/components/features";
import Link from "next/link";
import Art from "@/components/layout/Art";
import Tunnel3D from "@/components/three/Tunnel3D";
import { Marquee } from "@/components/magicui/marquee";

import { PiBriefcaseDuotone as I_PiBriefcaseDuotone, PiBroomDuotone as I_PiBroomDuotone, PiChartBarDuotone as I_PiChartBarDuotone, PiChartLineUpDuotone as I_PiChartLineUpDuotone, PiChartPieSliceDuotone as I_PiChartPieSliceDuotone, PiChatTextDuotone as I_PiChatTextDuotone, PiChatsCircleDuotone as I_PiChatsCircleDuotone, PiCheckCircleDuotone as I_PiCheckCircleDuotone, PiDatabaseDuotone as I_PiDatabaseDuotone, PiDownloadSimpleDuotone as I_PiDownloadSimpleDuotone, PiFoldersDuotone as I_PiFoldersDuotone, PiGithubLogoDuotone as I_PiGithubLogoDuotone, PiHandshakeDuotone as I_PiHandshakeDuotone, PiHeartDuotone as I_PiHeartDuotone, PiInfoDuotone as I_PiInfoDuotone, PiLightbulbDuotone as I_PiLightbulbDuotone, PiPackageDuotone as I_PiPackageDuotone, PiPaperPlaneTiltDuotone as I_PiPaperPlaneTiltDuotone, PiPathDuotone as I_PiPathDuotone, PiPresentationChartDuotone as I_PiPresentationChartDuotone, PiQuestionDuotone as I_PiQuestionDuotone, PiRobotDuotone as I_PiRobotDuotone, PiRocketLaunchDuotone as I_PiRocketLaunchDuotone, PiShieldCheckDuotone as I_PiShieldCheckDuotone, PiStackDuotone as I_PiStackDuotone, PiTargetDuotone as I_PiTargetDuotone, PiUploadSimpleDuotone as I_PiUploadSimpleDuotone, PiUsersDuotone as I_PiUsersDuotone, PiWrenchDuotone as I_PiWrenchDuotone } from "react-icons/pi";
const Pi = { PiBriefcaseDuotone: I_PiBriefcaseDuotone, PiBroomDuotone: I_PiBroomDuotone, PiChartBarDuotone: I_PiChartBarDuotone, PiChartLineUpDuotone: I_PiChartLineUpDuotone, PiChartPieSliceDuotone: I_PiChartPieSliceDuotone, PiChatTextDuotone: I_PiChatTextDuotone, PiChatsCircleDuotone: I_PiChatsCircleDuotone, PiCheckCircleDuotone: I_PiCheckCircleDuotone, PiDatabaseDuotone: I_PiDatabaseDuotone, PiDownloadSimpleDuotone: I_PiDownloadSimpleDuotone, PiFoldersDuotone: I_PiFoldersDuotone, PiGithubLogoDuotone: I_PiGithubLogoDuotone, PiHandshakeDuotone: I_PiHandshakeDuotone, PiHeartDuotone: I_PiHeartDuotone, PiInfoDuotone: I_PiInfoDuotone, PiLightbulbDuotone: I_PiLightbulbDuotone, PiPackageDuotone: I_PiPackageDuotone, PiPaperPlaneTiltDuotone: I_PiPaperPlaneTiltDuotone, PiPathDuotone: I_PiPathDuotone, PiPresentationChartDuotone: I_PiPresentationChartDuotone, PiQuestionDuotone: I_PiQuestionDuotone, PiRobotDuotone: I_PiRobotDuotone, PiRocketLaunchDuotone: I_PiRocketLaunchDuotone, PiShieldCheckDuotone: I_PiShieldCheckDuotone, PiStackDuotone: I_PiStackDuotone, PiTargetDuotone: I_PiTargetDuotone, PiUploadSimpleDuotone: I_PiUploadSimpleDuotone, PiUsersDuotone: I_PiUsersDuotone, PiWrenchDuotone: I_PiWrenchDuotone };
const iconFor = {"Selected work": "PiFoldersDuotone", "Skills and tools": "PiWrenchDuotone", "How a piece of work can run": "PiPathDuotone", "Have a data problem?": "PiChatsCircleDuotone", "What I care about": "PiHeartDuotone", "About these projects": "PiInfoDuotone", "What to send first": "PiUploadSimpleDuotone", "Services": "PiBriefcaseDuotone", "Before you write": "PiQuestionDuotone", "Reliable data": "PiShieldCheckDuotone", "Explainable results": "PiLightbulbDuotone", "Useful delivery": "PiRocketLaunchDuotone", "Your goal": "PiTargetDuotone", "Your data": "PiDatabaseDuotone", "Your users": "PiUsersDuotone", "Data engineering": "PiDatabaseDuotone", "Analytics and BI": "PiChartBarDuotone", "AI and automation": "PiRobotDuotone", "Data analytics": "PiChartLineUpDuotone", "Data visualization": "PiChartPieSliceDuotone", "Business intelligence": "PiPresentationChartDuotone", "Describe the problem": "PiChatTextDuotone", "Agree the scope": "PiHandshakeDuotone", "Build in small steps": "PiStackDuotone", "Hand over": "PiPackageDuotone", "Collect": "PiDownloadSimpleDuotone", "Clean": "PiBroomDuotone", "Check": "PiCheckCircleDuotone", "Deliver": "PiPaperPlaneTiltDuotone", "public projects": "PiFoldersDuotone", "services": "PiBriefcaseDuotone", "tools": "PiWrenchDuotone"};
function Ico({ k }) {
  const I = Pi[iconFor[k]];
  return I ? <I aria-hidden="true" className="ico" /> : null;
}
const gh = "https://github.com/muhammadxel/";
const projects = [
  ["Marketing and revenue warehouse", "digital-product-elt-warehouse", "Containerised ELT with SQL quality checks, a dashboard and Gemini briefings. Runs on simulated data.", "Airflow, PostgreSQL, Docker", "data", ["Ingest", "Clean", "Model", "Check", "Brief"]],
  ["Customer churn predictor", "churn-risk-predictor-api", "Scores churn risk and explains each prediction. Trained on simulated customers.", "XGBoost, SHAP, FastAPI", "ai", ["Prepare", "Score", "Explain", "Serve"]],
  ["Policy and legal Q&A agent", "policy-legal-rag-pro", "Hybrid search across documents with page or section citations.", "ChromaDB, BM25, Gemini", "ai", ["Ingest", "Search", "Fuse", "Cite"]],
  ["PDF query agent", "doc-query-rag", "Retrieves relevant passages from PDFs and answers from that context.", "Python, ChromaDB, Gemini", "ai", ["Extract", "Chunk", "Retrieve", "Answer"]],
];
const skills = [
  ["Data engineering", "Workflows that collect, transform and prepare data.", ["Airflow", "PostgreSQL", "Docker", "SQL"]],
  ["Analytics and BI", "Exploring data and tracking KPIs in clear dashboards.", ["Streamlit", "Plotly", "Python"]],
  ["AI and automation", "Retrieval agents and model APIs that act on data.", ["Gemini", "ChromaDB", "XGBoost", "FastAPI"]],
];
const tools = ["Python", "SQL", "Airflow", "PostgreSQL", "Docker", "FastAPI", "Streamlit", "XGBoost", "ChromaDB", "Gemini"];

const looks = {
  "digital-product-elt-warehouse": ["warehouse", PiDatabaseDuotone, "#ffb454"],
  "churn-risk-predictor-api": ["churn", PiChartLineUpDuotone, "#ff7ab6"],
  "policy-legal-rag-pro": ["legal", PiScalesDuotone, "#fff"],
  "doc-query-rag": ["pdf", PiFileMagnifyingGlassDuotone, "#8ea2ff"],
};
const skillLooks = [["eng", PiDatabaseDuotone, "#ffb454"], ["bi", PiChartBarDuotone, "#8ea2ff"], ["ai", PiRobotDuotone, "#fff"]];

function Count({ to }) {
  const [n, setN] = useState(0);
  useEffect(() => { const t = setInterval(() => setN((v) => (v < to ? v + 1 : v)), 110); return () => clearInterval(t); }, [to]);
  return n;
}

function useReveal() {
  useEffect(() => {
    window.scrollTo(0, 0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      if (document.querySelector(".hero")) gsap.from(".hero > *", { y: 24, opacity: 0, stagger: 0.09, duration: 0.6 });
    });
    return () => ctx.revert();
  }, []);
}
export function Home() {
  useReveal();
  return (
    <div className="wrap relative pb-24">
      <div className="grid items-center gap-4 pt-28 md:grid-cols-2">
      <section className="hero pb-4">
        <h1 className="text-4xl md:text-5xl leading-tight">Muhammad Selim Idris builds data pipelines that feed AI systems.</h1>
        <Roles />
        <p className="text-muted max-w-2xl">Data engineering, analytics and business intelligence, from raw records to dashboards and grounded AI answers.</p>
        <Link href="/projects" className="cta">View projects <TbArrowDown aria-hidden="true" /></Link>
      </section>
      <DataHelix />
      </div>
      <div className="mb-8"><ToolRing /></div>
      <Marquee>{tools.map((t) => <span key={t} className="glass !py-2 !px-4 toolpill"><ToolIcon name={t} />{t}</span>)}</Marquee>
      <div className="stats">{[[projects.length, "public projects"], [services.length, "services"], [tools.length, "tools"]].map(([n, l]) => <div key={l} className="glass rise"><strong><Count to={n} /></strong><Ico k={l} /><span className="text-muted">{l}</span></div>)}</div>
      <div className="grid2 pt-16">
        {[["/projects", PiFoldersDuotone, "#ffb454", "Projects", "Four builds, from a data warehouse to a legal Q&A agent."], ["/skills", PiWrenchDuotone, "#8ea2ff", "What I do", "Data engineering, analytics and AI automation."], ["/contact", PiPaperPlaneTiltDuotone, "#ff7ab6", "Contact", "Tell me about your data problem."]].map(([href, Icon, color, title, text]) => (
          <div key={href} className="rise" style={{ "--c": color }}>
            <div className="glass tilt big teaser">
              <Icon className="ghost" aria-hidden="true" />
              <span className="badge"><Icon /></span><h3>{title}</h3><p className="text-muted">{text}</p>
              {href === "/projects" && <ul className="urls">{projects.map(([name, repo]) => <li key={repo}><a href={gh + repo} target="_blank" rel="noopener noreferrer"><Pi.PiGithubLogoDuotone aria-hidden="true" /><span>{name}<small>github.com/muhammadxel/{repo}</small></span></a></li>)}</ul>}
              {href === "/skills" && <div className="orbit">{tools.map((t) => <span key={t} className="tag"><ToolIcon name={t} />{t}</span>)}</div>}
              {href === "/contact" && <div className="orbit"><a className="tag" href="mailto:muhammadxel@gmail.com">muhammadxel@gmail.com</a><a className="tag" href="https://wa.link/h5obxt" target="_blank" rel="noopener noreferrer">WhatsApp</a></div>}
              <Link href={href} className="cta small mt-auto">Open {title === "What I do" ? "skills" : title.toLowerCase()}</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export function Projects() {
  useReveal();
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(null);
  const [q, setQ] = useState("");
  return (
    <div className="wrap relative pb-24">
      <section id="work" className="pt-28">
        <h2 className="head"><PiFoldersDuotone aria-hidden="true" />Projects</h2>
        <input className="search" type="search" aria-label="Search projects" placeholder="Search by name or tool" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="flex gap-2 mb-6">
          {[["all", "All"], ["data", "Data"], ["ai", "AI"]].map(([k, label]) => (
            <button key={k} className="chip" aria-pressed={filter === k} onClick={() => setFilter(k)}>{label}</button>
          ))}
        </div>
        <div className="bigs">
          {projects.map(([name, repo, text, stack, type, steps]) => {
            const [kind, Icon, color] = looks[repo];
            return (
            <div key={repo} className="rise" style={{ "--c": color }} hidden={(filter !== "all" && filter !== type) || !(name + " " + stack + " " + text).toLowerCase().includes(q.toLowerCase())}>
              <article className="glass tilt big">
                <div className="visual"><Art kind={kind} /></div>
                <h3 className="head"><span className="badge"><Icon /></span>{name}</h3>
                <p className="text-muted">{text}</p>
                <a className="repo" href={gh + repo} target="_blank" rel="noopener noreferrer">github.com/muhammadxel/{repo}</a>
                <Pipeline steps={steps} />
                {open === repo && <p className="detail text-muted">Built with {stack}.</p>}
                <div className="flex flex-wrap gap-3 mt-auto">
                  <button className="cta small" aria-expanded={open === repo} onClick={() => setOpen(open === repo ? null : repo)}><TbStack2 aria-hidden="true" />{open === repo ? "Hide stack" : "Show stack"}</button>
                  <a href={gh + repo} target="_blank" rel="noopener noreferrer" className="cta small"><TbBrandGithub aria-hidden="true" />View code</a>
                </div>
              </article>
            </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
export function Skills() {
  useReveal();
  return (
    <div className="wrap relative pb-24">
      <section id="skills" className="pt-28">
        <h2 className="head"><PiWrenchDuotone aria-hidden="true" />What I do</h2>
        <div className="stack">
          {skills.map(([n, t, chips], k) => { const [kind, Icon, color] = skillLooks[k]; return (
            <div key={n} className="rise" style={{ "--c": color }}>
              <div className="glass tilt big skill">
                <div className="visual"><Art kind={kind} /></div>
                <h3 className="head"><span className="badge"><Icon /></span>{n}</h3>
                <p className="text-muted">{t}</p>
                <div className="flex flex-wrap gap-2 mt-auto">{chips.map((c) => <span key={c} className="tag"><ToolIcon name={c} />{c}</span>)}</div>
              </div>
            </div>
          ); })}
        </div>
        <div className="mt-8"><ToolRing /></div>
        <ToolExplorer />
      </section>
    </div>
  );
}
export function Contact() {
  useReveal();
  const [copied, setCopied] = useState("Copy email");
  const copy = () => {
    const fail = () => setCopied("muhammadxel@gmail.com");
    if (!navigator.clipboard) return fail();
    navigator.clipboard.writeText("muhammadxel@gmail.com").then(() => setCopied("Copied"), fail);
  };
  return (
    <div className="wrap relative pb-24">
      <section id="contact" className="pt-28">
        <div className="glass contact">
          <Tunnel3D />
          <div className="contact-body">
          <h2><PiPaperPlaneTiltDuotone aria-hidden="true" className="inline mr-3" />Send data problems my way</h2>
          <p className="text-muted">Pipelines, dashboards or AI agents: tell me what you need.</p>
          <p className="flex flex-wrap gap-3">
            <button className="cta small" onClick={copy}>{copied === "Copied" ? <TbCheck aria-hidden="true" /> : <TbCopy aria-hidden="true" />}{copied}</button>
            <a href="mailto:muhammadxel@gmail.com" className="cta small"><TbMail aria-hidden="true" />Email</a>
            <a href="https://wa.link/h5obxt" className="cta small"><TbBrandWhatsapp aria-hidden="true" />WhatsApp</a>
            <a href="https://www.linkedin.com/in/muhammad-idris02/" className="cta small"><TbBrandLinkedin aria-hidden="true" />LinkedIn</a>
            <a href="https://github.com/muhammadxel" className="cta small"><TbBrandGithub aria-hidden="true" />GitHub</a>
            <a href="https://sites.google.com/view/muhammadxel/education-certificate/resume" className="cta small"><PiReadCvLogoDuotone aria-hidden="true" />Resume</a>
          </p>
          </div>
        </div>
        <MessageForm />
      </section>
    </div>
  );
}

function Page({ icon: Icon, title, children }) {
  useReveal();
  return (
    <div className="wrap relative pt-28 pb-24">
      <h1 className="head text-3xl md:text-5xl"><Icon aria-hidden="true" />{title}</h1>
      {children}
    </div>
  );
}

export function About() {
  return (
    <Page icon={PiUserDuotone} title="About me">
      <div className="about">
        <div className="rise photo"><img src="/muhammad.jpg" alt="Muhammad Selim Idris" /></div>
        <div className="rise"><div className="glass big">
          <h2>Muhammad Selim Idris</h2>
          <p className="text-muted">I am focused on developing strong capabilities across data analytics, data engineering and artificial intelligence.</p>
          <p className="text-muted">I am interested in building reliable data systems and practical intelligent solutions that turn raw data into useful insights, automation and measurable value.</p>
          <div className="flex flex-wrap gap-3 mt-auto">
            <Link href="/projects" className="cta small"><PiFoldersDuotone aria-hidden="true" />See my projects</Link>
            <Link href="/contact" className="cta small"><PiPaperPlaneTiltDuotone aria-hidden="true" />Contact me</Link>
          </div>
        </div></div>
      </div>
      <h2 className="head mt-12"><Ico k="How a piece of work can run" />How data moves through my projects</h2>
      <ol className="line">{[["Collect", "Bring raw records or documents in."], ["Clean", "Normalise, de-duplicate or split them."], ["Check", "Test quality or ground answers in sources."], ["Deliver", "Serve dashboards, APIs or cited answers."]].map(([a, b]) => <li key={a} className="rise"><div className="glass"><h3 className="head"><Ico k={a} />{a}</h3><p className="text-muted">{b}</p></div></li>)}</ol>
    </Page>
  );
}

const services = [
  [PiChartLineUpDuotone, "#ff7ab6", "Data analytics", "Cleaning, exploring and analysing datasets to uncover trends, patterns, KPIs and actionable insights."],
  [PiChartBarDuotone, "#8ea2ff", "Data visualization", "Turning complex datasets into clear dashboards, reports and visual stories."],
  [PiDatabaseDuotone, "#ffb454", "Data engineering", "Workflows and pipelines that collect, transform and prepare data for analysis."],
  [PiRobotDuotone, "#fff", "Business intelligence", "Dashboards and reports that help organisations monitor performance and decide with data."],
];

export function Services() {
  return (
    <Page icon={PiBriefcaseDuotone} title="Services">
      <div className="bigs">
        {services.map(([Icon, color, name, text]) => (
          <div key={name} className="rise" style={{ "--c": color }}>
            <div className="glass tilt big teaser"><span className="badge"><Icon /></span><h3>{name}</h3><p className="text-muted">{text}</p>
              <Link href="/contact" className="cta small mt-auto"><PiPaperPlaneTiltDuotone aria-hidden="true" />Ask about this</Link></div>
          </div>
        ))}
      </div>
    </Page>
  );
}

export function Education() {
  return (
    <Page icon={PiGraduationCapDuotone} title="Education and certificates">
      <div className="bigs">
        {[[PiGraduationCapDuotone, "Education", "Details coming soon."], [PiCertificateDuotone, "Certificates", "Details coming soon."]].map(([Icon, name, text]) => (
          <div key={name} className="rise"><div className="glass big teaser"><span className="badge"><Icon /></span><h3>{name}</h3><p className="text-muted">{text}</p></div></div>
        ))}
      </div>
      <p className="mt-8 flex flex-wrap gap-3"><a className="cta small" href="mailto:muhammadxel@gmail.com?subject=Certificates"><TbMail aria-hidden="true" />Ask for certificates</a><Link href="/resume" className="cta"><PiReadCvLogoDuotone aria-hidden="true" />Resume</Link></p>
    </Page>
  );
}

export function Resume() {
  return (
    <Page icon={PiReadCvLogoDuotone} title="Resume">
      <div className="rise"><div className="glass big teaser">
        <p className="text-muted">Open my current resume, or ask me to email you a copy.</p>
        <a className="cta small" href="mailto:muhammadxel@gmail.com?subject=Resume%20request"><TbMail aria-hidden="true" />Request by email</a>
        <a className="cta small" href="https://sites.google.com/view/muhammadxel/education-certificate/resume" target="_blank" rel="noopener noreferrer"><PiReadCvLogoDuotone aria-hidden="true" />View resume</a>
      </div></div>
    </Page>
  );
}

function Block({ title, children }) {
  return <section className="block"><h2 className="head"><Ico k={title} />{title}</h2>{children}</section>;
}
function Cards({ items }) {
  return <div className="grid2">{items.map(([a, b]) => <div key={a} className="glass"><h3 className="head"><Ico k={a} />{a}</h3><p className="text-muted">{b}</p></div>)}</div>;
}
function Faq({ items }) {
  return <div className="faq">{items.map(([q, a]) => <details key={q} className="glass"><summary><Ico k="Before you write" />{q}</summary><p className="text-muted">{a}</p></details>)}</div>;
}
const Work = () => <Block title="Selected work"><div className="grid2">{projects.map(([name, repo, text, stack]) => <a key={repo} className="glass work" href={gh + repo} target="_blank" rel="noopener noreferrer"><h3 className="head"><Pi.PiGithubLogoDuotone className="ico" aria-hidden="true" />{name}</h3><p className="text-muted">{text}</p><p className="stackline">{stack}</p><p className="repo">github.com/muhammadxel/{repo}</p></a>)}</div></Block>;
const Areas = () => <Block title="Skills and tools"><Cards items={skills.map(([n, t, c]) => [n, t + " Tools: " + c.join(", ") + "."])} /></Block>;
const Steps = () => <Block title="How a piece of work can run"><ol className="line">{[["Describe the problem", "Say what data you have and what you want to know or automate."], ["Agree the scope", "Settle on the sources, the output and how it will be checked."], ["Build in small steps", "Review each stage as it works, from ingestion to delivery."], ["Hand over", "Get the code and notes on how to run it."]].map(([a, b]) => <li key={a}><div className="glass"><h3 className="head"><Ico k={a} />{a}</h3><p className="text-muted">{b}</p></div></li>)}</ol></Block>;
const Ask = () => <Block title="Have a data problem?"><p><Link href="/contact" className="cta"><PiPaperPlaneTiltDuotone aria-hidden="true" />Start a conversation</Link></p></Block>;

export const extras = {
  "/": <><Work /><Areas /><Steps /><Ask /></>,
  "/about": <><Block title="What I care about"><Cards items={[["Reliable data", "Quality checks before anything reaches a dashboard."], ["Explainable results", "Predictions come with reasons and answers come with sources."], ["Useful delivery", "Dashboards, APIs and briefings that someone can act on."]]} /></Block><Areas /><Ask /></>,
  "/projects": <><Block title="About these projects"><Faq items={[["Is the data real?", "The revenue warehouse and churn predictor use simulated data."], ["Where is the code?", "Each project links to its repository on GitHub."], ["What does the step walkthrough show?", "The order of stages in each project. It is an animation, not a live run."]]} /></Block><Ask /></>,
  "/services": <><Steps /><Block title="What to send first"><Cards items={[["Your goal", "The question you need answered or the task you want automated."], ["Your data", "Where it lives, its format and roughly how much there is."], ["Your users", "Who will read the dashboard or call the API."]]} /></Block><Ask /></>,
  "/skills": <><Work /><Ask /></>,
  "/education": <><Areas /><Work /></>,
  "/resume": <><Areas /><Work /><Block title="Services"><Cards items={services.map(([, , n, t]) => [n, t])} /></Block></>,
  "/contact": <><Block title="Before you write"><Faq items={[["What should my message include?", "Your goal, the data you have and when you need it."], ["Which topics fit?", "Data engineering, analytics, dashboards and AI automation."], ["Which channel should I use?", "Email, WhatsApp or LinkedIn all work. The form opens your email app."]]} /></Block><Work /></>,
};
export function More({ path }) {
  return <div className="wrap relative pb-24">{extras[path]}</div>;
}
