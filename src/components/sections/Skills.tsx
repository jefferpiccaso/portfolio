"use client";

import { useMemo, useRef, useState } from "react";
import { SKILLS, SKILL_GROUPS, projectsUsing, type Family, type Skill } from "@/lib/data";
import { cssVars } from "@/lib/css";
import { useInView } from "@/lib/hooks";
import SectionHead from "@/components/ui/SectionHead";
import TechLogo from "@/components/ui/TechLogo";

type Filter = "All" | Family;
const FILTERS: Filter[] = ["All", ...SKILL_GROUPS.map((g) => g.family)];

export default function Skills() {
  const gridRef = useRef<HTMLDivElement>(null);
  const shown = useInView(gridRef, { threshold: 0.1 });
  const [filter, setFilter] = useState<Filter>("All");
  const [selected, setSelected] = useState<Skill>(SKILLS[0]);

  const used = useMemo(() => projectsUsing(selected.name), [selected]);

  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="wrap">
        <SectionHead id="skills" lead="The periodic table of" accent="my stack." />

        <div className="chips rv" role="group" aria-label="Filter skills by family">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              className="chip"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="sk-wrap">
          <div ref={gridRef} className={`sk-grid ${shown ? "is-in" : ""}`}>
            {SKILLS.map((s, i) => {
              const r8 = Math.floor(i / 8);
              const c8 = i % 8;
              const r4 = Math.floor(i / 4);
              const c4 = i % 4;
              const dim = filter !== "All" && s.family !== filter;
              return (
                <button
                  key={s.name}
                  type="button"
                  className={`tile ${dim ? "dim" : ""} ${selected.name === s.name ? "on" : ""}`}
                  style={cssVars({ "--d8": `${(r8 + c8) * 40}ms`, "--d4": `${(r4 + c4) * 40}ms` })}
                  onMouseEnter={() => setSelected(s)}
                  onFocus={() => setSelected(s)}
                  onClick={() => setSelected(s)}
                  aria-label={`${s.name}, ${s.family}`}
                >
                  <span className="tile-n">{String(s.n).padStart(2, "0")}</span>
                  <span className="tile-sym">{s.symbol}</span>
                  <span className="tile-name">{s.name}</span>
                </button>
              );
            })}
          </div>

          <aside className="insp rv" aria-live="polite" aria-label="Skill details">
            <div key={selected.name} className="insp-logo">
              <TechLogo name={selected.name} family={selected.family} size={150} />
            </div>
            <p className="tag">{String(selected.n).padStart(2, "0")} · {selected.symbol}</p>
            <h3 className="insp-name">{selected.name}</h3>
            <p className="insp-fam">
              {selected.family}
              {selected.note ? ` · ${selected.note}` : ""}
            </p>
            <div className="insp-used">
              <p className="tag">Used in</p>
              {used.length > 0 ? (
                <ul>
                  {used.map((p) => (
                    <li key={p.id}>
                      <a href="#work">{p.title}</a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="insp-none">Listed under core skills on my résumé.</p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
