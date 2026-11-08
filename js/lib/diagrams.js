/* js/lib/diagrams.js: animated SVG diagrams (ETL flow, AR loop). */
function etl() {
  const L = (d, b, du, c) =>
      reduce
        ? ""
        : `<rect x="-3" y="-3" width="6" height="6" ${c}><animateMotion dur="${du}s" begin="${b}s" repeatCount="indefinite" path="${d}"/></rect>`,
    raw = 'fill="#fff" stroke="#141414"',
    cl = 'fill="#2540d9"',
    nd = (x, y, w, h, t, s) =>
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" stroke="#141414"/><text x="${x + w / 2}" y="${y + h / 2}" text-anchor="middle" style="fill:#141414;font:600 15px Newsreader">${t}</text><text x="${x + w / 2}" y="${y + h / 2 + 15}" text-anchor="middle">${s}</text>`,
    sp = ["M120,57 C150,57 150,115 175,115", "M120,115 L175,115", "M120,173 C150,173 150,115 175,115"],
    ed = [...sp, "M275,115 L330,115", "M440,115 C480,115 480,65 520,65", "M440,115 C480,115 480,165 520,165"];
  return `<svg viewBox="0 0 730 250" role="img" aria-label="ETL flow: source systems to Airbyte, transform, then Metabase dashboards and forecasting models, scheduled by Airflow">
 ${ed.map((d) => `<path d="${d}" fill="none" stroke="#b9b9b2"/>`).join("")}
 ${["M225,140 L225,205", "M385,140 L385,205", "M620,190 L620,205"].map((d) => `<path d="${d}" stroke="#2540d9" stroke-dasharray="2 3" fill="none"/>`).join("")}
 ${[57, 115, 173].map((y, i) => `<rect x="10" y="${y - 17}" width="110" height="34" fill="#fff" stroke="#141414"/><text x="65" y="${y + 4}" text-anchor="middle">source ${"ABC"[i]}</text>`).join("")}
 ${nd(175, 90, 100, 50, "Airbyte", "ingest")}${nd(330, 90, 110, 50, "Transform", "clean · model")}${nd(520, 40, 200, 50, "Metabase", "stakeholder dashboards")}${nd(520, 140, 200, 50, "Forecasts", "SARIMAX · LightGBM · XGBoost")}
 <rect x="160" y="205" width="560" height="34" rx="17" fill="none" stroke="#2540d9" stroke-dasharray="4 3"/><text x="440" y="226" text-anchor="middle" style="fill:#2540d9">Apache Airflow · schedules, orders and retries every stage</text>
 ${sp.map((d, i) => L(d, i * 0.45, 2.2, raw) + L(d, i * 0.45 + 1.1, 2.2, raw)).join("")}${L(ed[3], 0, 1.4, raw) + L(ed[3], 0.7, 1.4, raw)}
 ${L(ed[4], 0.2, 1.6, cl) + L(ed[4], 1, 1.6, cl) + L(ed[5], 0.6, 1.6, cl) + L(ed[5], 1.4, 1.6, cl)}</svg>`;
}
function arLoop() {
  const L = (b) =>
      reduce
        ? ""
        : `<rect x="-3" y="-3" width="6" height="6" fill="#2540d9"><animateMotion dur="6s" begin="${b}s" repeatCount="indefinite" path="M70,65 L670,65 L670,170 L70,170 Z"/></rect>`,
    nd = [
      ["Frame", "camera input"],
      ["Features", "image processing"],
      ["Pose", "device + surfaces"],
      ["Telemetry", "x y z · distance"],
      ["Anchor", "3D overlay"],
    ];
  return `<svg viewBox="0 0 740 205" role="img" aria-label="AR loop: frame, features, pose, telemetry, anchor, repeating every frame">
 <path d="M70,65 L670,65 L670,170 L70,170 Z" fill="none" stroke="#b9b9b2" stroke-dasharray="3 3"/>
 ${nd
   .map((n, i) => {
     const x = 10 + i * 150;
     return `<rect x="${x}" y="40" width="120" height="50" fill="#fff" stroke="#141414"/><text x="${x + 60}" y="62" text-anchor="middle" style="fill:#141414;font:600 15px Newsreader">${n[0]}</text><text x="${x + 60}" y="79" text-anchor="middle">${n[1]}</text>`;
   })
   .join("")}
 <text x="370" y="192" text-anchor="middle" style="fill:#2540d9">next frame, repeat</text>${L(0) + L(2) + L(4)}</svg>`;
}
