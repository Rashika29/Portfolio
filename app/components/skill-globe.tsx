"use client";

import { useEffect, useRef } from "react";

const groups: [string, string[]][] = [
  ["--a", ["React.js", "TypeScript", "JavaScript", "Redux", "Angular", "HTML5", "CSS3", "Tailwind"]],
  ["--b", ["Java", "Spring Boot", "Node.js", "Express.js", "Python", "Kafka", "REST APIs", "OAuth 2.0"]],
  ["--ok", ["PostgreSQL", "MongoDB", "MySQL", "Oracle", "Playwright", "Cypress", "JUnit"]],
  ["--w", ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "Jenkins", "GitHub Actions"]],
];

// A fixed shuffle, so colors are spread around the globe the same way every time.
const order = (label: string) => (label.length * 7 + label.charCodeAt(1)) % 11;
const labels = groups
  .flatMap(([color, names]) => names.map((name) => ({ color, name })))
  .sort((a, b) => order(a.name) - order(b.name));

const IDLE_X = 0.004;
const IDLE_Y = 0.0012;

export default function SkillGlobe() {
  const ballRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ball = ballRef.current;
    if (!ball) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const points = Array.from(ball.children, (el, i) => {
      const y = 1 - (2 * (i + 0.5)) / labels.length;
      const ring = Math.sqrt(1 - y * y);
      const angle = i * 2.39996;
      return { el: el as HTMLElement, x: Math.cos(angle) * ring, y, z: Math.sin(angle) * ring };
    });
    let vx = IDLE_X;
    let vy = IDLE_Y;
    let drag: { x: number; y: number } | null = null;
    let frame = 0;

    const spin = (ax: number, ay: number) => {
      const radius = Math.max(0, Math.min(ball.clientWidth * 0.5 - 46, ball.clientHeight * 0.44, 190));
      const [cx, sx, cy, sy] = [Math.cos(ax), Math.sin(ax), Math.cos(ay), Math.sin(ay)];
      for (const p of points) {
        const x = p.x * cx + p.z * sx;
        const z = p.z * cx - p.x * sx;
        const y = p.y * cy - z * sy;
        p.z = p.y * sy + z * cy;
        p.x = x;
        p.y = y;
        const depth = (p.z + 1) / 2;
        p.el.style.transform = `translate(-50%,-50%) translate(${x * radius}px,${y * radius}px) scale(${0.82 + depth * 0.42})`;
        p.el.style.opacity = String(0.22 + depth * 0.78);
        p.el.style.zIndex = String(Math.round(depth * 50));
      }
    };

    const tick = () => {
      // clientWidth is 0 while another graphic is selected.
      if (!drag && ball.clientWidth) {
        spin(vx, vy);
        vx += (IDLE_X - vx) * 0.03;
        vy += (IDLE_Y - vy) * 0.03;
      }
      frame = requestAnimationFrame(tick);
    };
    if (!calm) frame = requestAnimationFrame(tick);

    const down = (e: PointerEvent) => {
      drag = { x: e.clientX, y: e.clientY };
      ball.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      vx = (e.clientX - drag.x) * 0.006;
      vy = (e.clientY - drag.y) * 0.006;
      spin(vx, vy);
      drag = { x: e.clientX, y: e.clientY };
    };
    const up = () => {
      drag = null;
    };
    ball.addEventListener("pointerdown", down);
    ball.addEventListener("pointermove", move);
    ball.addEventListener("pointerup", up);
    ball.addEventListener("pointercancel", up);
    // Lays the labels out when the globe is first shown or changes size.
    const resize = new ResizeObserver(() => spin(0, 0));
    resize.observe(ball);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      ball.removeEventListener("pointerdown", down);
      ball.removeEventListener("pointermove", move);
      ball.removeEventListener("pointerup", up);
      ball.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <div className="vis" id="globe">
      <div id="ball" ref={ballRef} role="img" aria-label="Rotating globe of skills, all listed in the Skills section">
        {labels.map(({ color, name }) => <span key={name} style={{ color: `var(${color})` }}>{name}</span>)}
      </div>
      <p>Drag to spin</p>
    </div>
  );
}
