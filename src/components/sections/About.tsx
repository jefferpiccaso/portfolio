import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/lib/data";
import { cssVars } from "@/lib/css";
import SectionHead from "@/components/ui/SectionHead";
import IdCard from "@/components/sections/IdCard";

const FACTS: { label: string; value: string }[] = [
  { label: "Education", value: "MCA, Madras Christian College (2025)" },
  { label: "Also", value: "B.Sc. Mathematics, Loyola College (2023)" },
  { label: "Most recent role", value: "Digital Transformation Engineer, Ideassion Technology Solutions" },
  { label: "Email", value: PROFILE.email },
];

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <div className="about-left">
          <SectionHead id="about" lead="Hi, I'm" accent={`${PROFILE.firstName}.`} />
          <p className="about-p rv" style={cssVars({ "--i": 1 })}>
            {PROFILE.summary}
          </p>
          <p className="about-line rv" style={cssVars({ "--i": 2 })}>
            {PROFILE.headline}
          </p>
          <div className="about-btns rv" style={cssVars({ "--i": 3 })}>
            <a href={PROFILE.resume} className="btn btn-primary" download>
              Résumé
            </a>
            <a href={PROFILE.github} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">
              GitHub <ArrowUpRight size={16} aria-hidden />
            </a>
            <a href={PROFILE.linkedin} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">
              LinkedIn <ArrowUpRight size={16} aria-hidden />
            </a>
          </div>
        </div>

        <div className="about-mid">
          <IdCard />
        </div>

        <aside className="about-right rv" aria-label="Quick facts">
          <h3 className="tag">Quick facts</h3>
          <dl className="facts">
            {FACTS.map((f) => (
              <div key={f.label} className="fact">
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          <blockquote className="about-quote">
            <span aria-hidden>“</span>
            {PROFILE.quote}
          </blockquote>
        </aside>
      </div>
    </section>
  );
}
