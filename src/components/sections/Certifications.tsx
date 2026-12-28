import { CERTIFICATIONS } from "@/lib/data";
import { cssVars } from "@/lib/css";
import SectionHead from "@/components/ui/SectionHead";

export default function Certifications() {
  return (
    <section id="certifications" className="section cert-band" aria-labelledby="certifications-title">
      <div className="wrap cert-grid">
        <div className="cert-left">
          <SectionHead id="certifications" lead="Always" accent="learning." />
          <p className="cert-count rv" style={cssVars({ "--i": 1 })}>
            {String(CERTIFICATIONS.length).padStart(2, "0")} certifications · 2024–2025
          </p>
        </div>

        <ol className="cert-list">
          {CERTIFICATIONS.map((c, i) => (
            <li key={c.title} className="cert-row rv" tabIndex={0} style={cssVars({ "--i": i })}>
              <span className="cert-n">{String(i + 1).padStart(2, "0")}</span>
              <span className="cert-main">
                <strong>{c.title}</strong>
                <small>{c.issuer}</small>
              </span>
              <span className="cert-year">{c.year}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
