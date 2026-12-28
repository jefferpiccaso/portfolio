import { ArrowDown } from "lucide-react";
import { PROFILE } from "@/lib/data";
import { cssVars } from "@/lib/css";

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero-ghost" aria-hidden>
        {PROFILE.firstName.toUpperCase()}
      </div>

      <div className="wrap hero-inner">
        <p className="tag rv" style={cssVars({ "--i": 0 })}>
          {PROFILE.name} — {PROFILE.focus}
        </p>

        <figure className="hero-fig rv" style={cssVars({ "--i": 1 })}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={PROFILE.portrait}
            alt={`Portrait of ${PROFILE.name} (placeholder)`}
            width={480}
            height={600}
            fetchPriority="high"
          />
        </figure>

        <div className="hero-copy">
          <h1 id="hero-title" className="hero-h1">
            <span className="rv-mask">
              <span>
                Software <em>Engineer.</em>
              </span>
            </span>
          </h1>
          <div className="hero-cta rv" style={cssVars({ "--i": 3 })}>
            <a href="#work" className="btn btn-primary">
              Explore work
            </a>
            <a href="#contact" className="btn btn-ghost">
              Let&apos;s talk
            </a>
            <a href={PROFILE.resume} className="btn btn-ghost" download>
              Résumé <ArrowDown size={16} aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
