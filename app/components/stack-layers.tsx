"use client";

import { useEffect, useState, type CSSProperties } from "react";

const layers = [
  { color: "--a", name: "Interface", tech: "React.js, TypeScript, Redux, Angular", caption: "Responsive screens, reusable components and forms.", icon: "M12 12h76v14H12zM12 34h30v54H12zM50 34h38v22H50zM50 64h38v24H50z" },
  { color: "--b", name: "Services", tech: "Java, Spring Boot, Node.js, Python", caption: "REST APIs, microservices and secure sign-in.", icon: "M12 12h32v32H12zM56 12h32v32H56zM12 56h32v32H12zM56 56h32v32H56zM44 25h12v6H44zM44 69h12v6H44zM25 44h6v12h-6zM69 44h6v12h-6z" },
  { color: "--ok", name: "Data", tech: "PostgreSQL, MySQL, MongoDB, Oracle", caption: "Schemas, queries and transactions.", icon: "M12 12h76v12H12zM12 32h76v12H12zM12 52h76v12H12zM12 72h76v12H12z" },
  { color: "--w", name: "Cloud", tech: "AWS, Azure, GCP, Docker, Kubernetes", caption: "Automated builds, tests and deployments.", icon: "M12 12h20v20H12zM40 12h20v20H40zM68 12h20v20H68zM12 40h20v20H12zM40 40h20v20H40zM68 40h20v20H68zM12 68h20v20H12zM40 68h20v20H40zM68 68h20v20H68z" },
];

export default function StackLayers() {
  const [active, setActive] = useState(0);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    if (manual || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      if (!document.hidden) setActive((n) => (n + 1) % layers.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [manual]);

  const select = (n: number) => {
    setManual(true);
    setActive(n);
  };

  return (
    <div className="vis" id="stack">
      <svg viewBox="0 0 440 420" role="group" aria-label="The four layers of a full stack application">
        {/* Drawn bottom layer first so the upper layers overlap it. */}
        {[3, 2, 1, 0].map((n) => {
          const layer = layers[n];
          const y = 10 + n * 88;
          return (
            <g
              key={layer.name}
              className={n === active ? "ly on" : "ly"}
              role="button"
              tabIndex={0}
              aria-label={`${layer.name}: ${layer.tech}`}
              aria-pressed={n === active}
              style={{ "--c": `var(${layer.color})` } as CSSProperties}
              onClick={() => select(n)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  select(n);
                }
              }}
            >
              <g className="move">
                <path className="lf" d={`M18 ${y + 62}L168 ${y + 124}v20L18 ${y + 82}z`} />
                <path className="rt" d={`M318 ${y + 62}L168 ${y + 124}v20L318 ${y + 82}z`} />
                <path className="tp" d={`M168 ${y}L318 ${y + 62} 168 ${y + 124} 18 ${y + 62}z`} />
                <g className="mo" transform={`translate(168 ${y}) matrix(1.5 .62 -1.5 .62 0 0)`}><path d={layer.icon} /></g>
              </g>
              <path className="ld" d={`M322 ${y + 72}h18`} />
              <text x="346" y={y + 78}>{layer.name}</text>
            </g>
          );
        })}
      </svg>
      <div id="cap" aria-live={manual ? "polite" : "off"}>
        <b>{layers[active].caption}</b>
        <span>{layers[active].tech}</span>
      </div>
    </div>
  );
}
