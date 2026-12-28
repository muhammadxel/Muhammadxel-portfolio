// One small animated picture per project.
export default function Art({ kind }) {
  return (
    <svg className={"art " + kind} viewBox="0 0 320 130" aria-hidden="true">
      {kind === "warehouse" && [40, 62, 50, 84, 70, 100, 92].map((h, i) => <rect key={i} className="bar" style={{ "--i": i }} x={24 + i * 40} y={120 - h} width="28" height={h} rx="5" />)}
      {kind === "churn" && <>
        <path className="draw" d="M16 30 C70 40 80 90 130 75 S200 30 230 80 S280 115 305 105" />
        <circle className="ping" cx="230" cy="80" r="7" /><circle className="ping" cx="130" cy="75" r="5" />
      </>}
      {kind === "legal" && <>
        {[50, 130, 210].map((x, i) => <g key={x} className="sheet" style={{ "--i": i }}><rect x={x} y="18" width="62" height="94" rx="7" />{[36, 50, 64, 78, 92].map((y) => <path key={y} d={`M${x + 10} ${y}h42`} />)}<path className="mark" d={`M${x + 10} ${50 + i * 14}h42`} /></g>)}
      </>}
      {kind === "pdf" && <>
        {[[20, 18, 180], [120, 55, 180], [20, 92, 140]].map(([x, y, w], i) => <g key={y} className="bubble" style={{ "--i": i }}><rect x={x} y={y} width={w} height="28" rx="14" /><path d={`M${x + 18} ${y + 14}h${w - 36}`} /></g>)}
      </>}
      {kind === "eng" && <>
        {[28, 65, 102].map((y) => <path key={y} className="stream" d={`M55 ${y}C130 ${y} 140 65 215 65`} />)}
        {[28, 65, 102].map((y) => <rect key={y} x="20" y={y - 12} width="35" height="24" rx="6" />)}
        <ellipse cx="260" cy="38" rx="42" ry="12" /><path d="M218 38v54c0 16 84 16 84 0V38M218 65c0 16 84 16 84 0" />
      </>}
      {kind === "bi" && <>
        <circle cx="75" cy="65" r="45" opacity=".25" strokeWidth="14" /><circle className="gauge" cx="75" cy="65" r="45" strokeWidth="14" transform="rotate(-90 75 65)" />
        {[30, 55, 45, 75, 95].map((h, i) => <rect key={i} className="bar" style={{ "--i": i }} x={155 + i * 30} y={115 - h} width="20" height={h} rx="4" />)}
      </>}
      {kind === "ai" && <>
        {[[50, 25], [50, 105], [270, 25], [270, 105], [160, 12]].map(([x, y], i) => <g key={i}><path className="stream" d={`M${x} ${y}L160 68`} /><circle className="ping" cx={x} cy={y} r="8" /></g>)}
        <circle className="core" cx="160" cy="68" r="24" />
      </>}
    </svg>
  );
}
