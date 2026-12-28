"use client";
import { useEffect, useRef, useState } from "react";
import { TbBrandGithub, TbMail } from "react-icons/tb";
import { PiPlayFill } from "react-icons/pi";
import { SiApacheairflow, SiDocker, SiFastapi, SiGooglegemini, SiPostgresql, SiPython, SiStreamlit } from "react-icons/si";
import { PiBrainDuotone, PiDatabaseDuotone, PiTreeStructureDuotone } from "react-icons/pi";

const logos = { Python: SiPython, SQL: PiDatabaseDuotone, Airflow: SiApacheairflow, PostgreSQL: SiPostgresql, Docker: SiDocker, FastAPI: SiFastapi, Streamlit: SiStreamlit, Gemini: SiGooglegemini, XGBoost: PiTreeStructureDuotone, ChromaDB: PiBrainDuotone };
export function ToolIcon({ name }) {
  const Icon = logos[name];
  return Icon ? <Icon aria-hidden="true" className="logo" /> : null;
}

export function Pipeline({ steps }) {
  const [at, setAt] = useState(-1);
  const running = at >= 0 && at < steps.length;
  useEffect(() => { if (!running) return; const t = setTimeout(() => setAt((n) => n + 1), 700); return () => clearTimeout(t); }, [at, running]);
  return (
    <div className="run">
      <ol className="flow">{steps.map((s, i) => <li key={s} className={i < at ? "done" : i === at ? "now" : undefined}>{s}</li>)}</ol>
      <button className="cta small" disabled={running} onClick={() => setAt(0)}><PiPlayFill aria-hidden="true" />{running ? "Running" : at < 0 ? "Walk through steps" : "Replay steps"}</button>
      <span role="status">{running ? `Step ${at + 1} of ${steps.length}: ${steps[at]}` : at >= 0 ? "Walkthrough finished" : ""}</span>
    </div>
  );
}

export function Roles() {
  const roles = ["Data engineering", "Data analytics", "Business intelligence", "AI automation"];
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((n) => (n + 1) % roles.length), 2400); return () => clearInterval(t); }, []);
  return <p key={i} className="role">{roles[i]}</p>;
}

const tools = {
  Python: [0, 1, 2, 3], Gemini: [0, 1, 2, 3], Streamlit: [0, 1, 2], ChromaDB: [2, 3], BM25: [2],
  Airflow: [0], PostgreSQL: [0], Docker: [0], XGBoost: [1], SHAP: [1], FastAPI: [1],
};
const repos = [["Revenue warehouse", "digital-product-elt-warehouse"], ["Churn predictor", "churn-risk-predictor-api"], ["Legal Q&A agent", "policy-legal-rag-pro"], ["PDF query agent", "doc-query-rag"]];

export function ToolExplorer() {
  const [tool, setTool] = useState("Python");
  return (
    <div className="glass mt-10">
      <h2 className="head"><PiTreeStructureDuotone aria-hidden="true" />Where each tool is used</h2>
      <div className="flex flex-wrap gap-2">
        {Object.keys(tools).map((t) => <button key={t} className="chip" aria-pressed={t === tool} onClick={() => setTool(t)}><ToolIcon name={t} />{t}</button>)}
      </div>
      <div className="flex flex-wrap gap-3 mt-6" key={tool}>
        {tools[tool].map((n) => <a key={n} className="cta small detail" href={"https://github.com/muhammadxel/" + repos[n][1]} target="_blank" rel="noopener noreferrer"><TbBrandGithub aria-hidden="true" />{repos[n][0]}</a>)}
      </div>
    </div>
  );
}

export function MessageForm() {
  const [topic, setTopic] = useState("Data engineering");
  const [text, setText] = useState("");
  const href = `mailto:muhammadxel@gmail.com?subject=${encodeURIComponent(topic + " enquiry")}&body=${encodeURIComponent(text)}`;
  return (
    <div className="glass mt-8 form">
      <h2 className="head"><TbMail aria-hidden="true" />Write your message</h2>
      <label>Topic<select value={topic} onChange={(e) => setTopic(e.target.value)}>{["Data engineering", "Data analytics", "Dashboards", "AI automation"].map((o) => <option key={o}>{o}</option>)}</select></label>
      <label>Message<textarea rows="5" value={text} onChange={(e) => setText(e.target.value)} placeholder="What do you need built?" /></label>
      <a className="cta" href={href}><TbMail aria-hidden="true" />Open in email</a>
    </div>
  );
}

const ringTools = ["Python", "Airflow", "PostgreSQL", "Docker", "FastAPI", "Streamlit", "Gemini", "ChromaDB", "XGBoost"];
export function ToolRing() {
  const [pick, setPick] = useState("Python");
  const [drag, setDrag] = useState(0);
  const last = useRef(null);
  return (
    <div className="glass ringbox">
      <h2 className="head"><PiTreeStructureDuotone aria-hidden="true" />Tool orbit</h2>
      <p className="text-muted">Swipe to spin. Tap a tool to see where it is used.</p>
      <div className="stage" style={{ "--drag": drag + "deg" }}
        onPointerDown={(e) => { last.current = e.clientX; }}
        onPointerMove={(e) => { if (last.current !== null && e.buttons) { const d = e.clientX - last.current; last.current = e.clientX; setDrag((n) => n + d * 0.6); } }}
        onPointerUp={() => { last.current = null; }} onPointerCancel={() => { last.current = null; }}>
        <div className="tilted"><div className="turn"><div className="spin">
          {ringTools.map((t, i) => (
            <div key={t} className="slot" style={{ "--a": (360 / ringTools.length) * i + "deg" }}>
              <div className="unspin"><button aria-pressed={pick === t} aria-label={t} onClick={() => setPick(t)}><ToolIcon name={t} /></button></div>
            </div>
          ))}
        </div></div></div>
      </div>
      <h3>{pick}</h3>
      <div className="flex flex-wrap gap-2">{tools[pick].map((n) => <a key={n} className="cta small" href={"https://github.com/muhammadxel/" + repos[n][1]} target="_blank" rel="noopener noreferrer"><TbBrandGithub aria-hidden="true" />{repos[n][0]}</a>)}</div>
    </div>
  );
}
