"use client";

import { useState, type ReactNode } from "react";

const files = [
  {
    name: "developer.ts",
    code: `const rashika: Developer = {
  role: "Full Stack Engineer",
  experience: "7+ years",
  frontEnd: ["React.js", "TypeScript", "Redux"],
  backEnd: ["Java", "Spring Boot", "Node.js"],
  data: ["PostgreSQL", "MySQL", "MongoDB"],
  cloud: ["AWS", "Azure", "GCP"],
  testing: ["Playwright", "Cypress", "JUnit"],
};

export default rashika;`,
  },
  {
    name: "SkillsApi.java",
    code: `@RestController
@RequestMapping("/api/skills")
public class SkillsApi {

  private final SkillService skills;

  public SkillsApi(SkillService skills) {
    this.skills = skills;
  }

  @GetMapping("/{area}")
  public List<Skill> byArea(
      @PathVariable String area) {
    return skills.findByArea(area);
  }
}`,
  },
  {
    name: "deploy.yml",
    code: `name: Build and deploy
on:
  push:
    branches: [main]

jobs:
  release:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm test
      - run: docker build -t portfolio .
      - run: kubectl apply -f k8s/`,
  },
];

// Capture groups, in order: string, name or annotation, keyword.
const KINDS = ["q", "p", "k"];
const YAML = /()([\w-]+)(?=:)/g;
const CODE = /("[^"\n]*")|(@\w+|\w+(?=: ))|\b(const|export|default|public|private|final|class|return|this)\b/g;

function highlight(name: string, code: string) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const match of code.matchAll(name.endsWith(".yml") ? YAML : CODE)) {
    const kind = KINDS[match.slice(1).findIndex(Boolean)];
    out.push(code.slice(last, match.index), <span key={match.index} className={kind}>{match[0]}</span>);
    last = match.index + match[0].length;
  }
  out.push(code.slice(last));
  return out;
}

export default function CodeTabs() {
  const [active, setActive] = useState(0);
  const file = files[active];

  return (
    <div className="vis" id="code">
      <div className="tabs" role="tablist" aria-label="Code samples">
        {files.map((f, i) => (
          <button key={f.name} id={`tab-${i}`} type="button" role="tab" aria-controls="src" aria-selected={i === active} onClick={() => setActive(i)}>
            {f.name}
          </button>
        ))}
      </div>
      <pre id="src" role="tabpanel" aria-labelledby={`tab-${active}`} tabIndex={0}>{highlight(file.name, file.code)}</pre>
    </div>
  );
}
