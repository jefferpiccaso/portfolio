"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { PROJECTS, type Project } from "@/lib/data";
import { useMediaQuery } from "@/lib/hooks";
import SectionHead from "@/components/ui/SectionHead";
import TechLogo from "@/components/ui/TechLogo";
import IllustrativeUI from "@/components/ui/IllustrativeUI";

function ProjectBody({ p }: { p: Project }) {
  return (
    <div className="pb">
      <div className="pb-text">
        <p className="tag">
          {p.index} — {p.kicker}
        </p>
        <h3 className="pb-title">{p.title}</h3>
        <p className="pb-desc">{p.description}</p>
        <ul className="pb-feat">
          {p.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <ul className="pb-tech" aria-label="Technologies">
          {p.tech.map((t) => (
            <li key={t} className="tchip">
              <TechLogo name={t} size={14} bare />
              {t}
            </li>
          ))}
        </ul>
      </div>
      <div className="pb-ui">
        <IllustrativeUI variant={p.ui} labels={p.uiLabels} title={p.title} />
      </div>
    </div>
  );
}

/* wide screens: side-by-side panels that open on hover / focus / tap */
function Horizontal() {
  const [open, setOpen] = useState(0);
  return (
    <div className="wk-row">
      {PROJECTS.map((p, i) => {
        const isOpen = open === i;
        return (
          <article
            key={p.id}
            className={`pn ${isOpen ? "open" : ""}`}
            onMouseEnter={() => setOpen(i)}
            onClick={() => setOpen(i)}
          >
            <button
              type="button"
              className="pn-spine"
              onFocus={() => setOpen(i)}
              aria-expanded={isOpen}
              aria-label={`${p.index} ${p.title}`}
              tabIndex={isOpen ? -1 : 0}
            >
              <span className="pn-idx">{p.index}</span>
              <span className="pn-vt">{p.title}</span>
              <span className="pn-plus" aria-hidden>
                <Plus size={18} />
              </span>
            </button>
            <div className="pn-open" inert={!isOpen} aria-hidden={!isOpen}>
              <ProjectBody p={p} />
            </div>
          </article>
        );
      })}
    </div>
  );
}

/* narrow screens: vertical accordion */
function Vertical() {
  const [open, setOpen] = useState(0);
  return (
    <div className="wk-col">
      {PROJECTS.map((p, i) => {
        const isOpen = open === i;
        return (
          <article key={p.id} className={`pv ${isOpen ? "open" : ""}`}>
            <h3 className="pv-h">
              <button
                type="button"
                className="pv-btn"
                aria-expanded={isOpen}
                aria-controls={`pv-${p.id}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span className="pn-idx">{p.index}</span>
                <span className="pv-title">{p.title}</span>
                <span className="pn-plus" aria-hidden>
                  <Plus size={18} />
                </span>
              </button>
            </h3>
            <div id={`pv-${p.id}`} className="pv-body" role="region" aria-label={p.title} inert={!isOpen}>
              <div>
                <ProjectBody p={p} />
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export default function Work() {
  const wide = useMediaQuery("(min-width: 1100px)");
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="wrap">
        <SectionHead id="work" lead="Things I've" accent="built." />
        <p className="work-note rv">
          Sketches in each panel are illustrative interfaces, not screenshots of the shipped products.
        </p>
        <div className="work-stage rv">{wide ? <Horizontal /> : <Vertical />}</div>
      </div>
    </section>
  );
}
