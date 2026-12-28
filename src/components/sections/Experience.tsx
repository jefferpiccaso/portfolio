"use client";

import { useEffect, useRef, useState } from "react";
import { TIMELINE } from "@/lib/data";
import SectionHead from "@/components/ui/SectionHead";

export default function Experience() {
  const tlRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [lit, setLit] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const tl = tlRef.current;
      if (!tl) return;
      const rect = tl.getBoundingClientRect();
      // the "tip" of the spine sits 60% down the viewport
      const tip = Math.min(rect.height, Math.max(0, window.innerHeight * 0.6 - rect.top));
      if (fillRef.current) fillRef.current.style.transform = `scaleY(${rect.height ? tip / rect.height : 0})`;
      let count = 0;
      itemRefs.current.forEach((el) => {
        if (el && el.offsetTop + 14 <= tip) count += 1;
      });
      setLit((prev) => (prev === count ? prev : count));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="wrap">
        <SectionHead id="experience" lead="The path" accent="so far." />

        <div ref={tlRef} className="tl">
          <div className="tl-spine" aria-hidden>
            <div ref={fillRef} className="tl-fill" />
          </div>

          <ol className="tl-list">
          {TIMELINE.map((t, i) => (
            <li
              key={t.id}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              className={`tl-item ${i < lit ? "lit" : ""}`}
            >
              <span className="tl-dot" aria-hidden />
              <p className="tl-when">
                {t.when}
                <small>{t.kind === "education" ? "Education" : "Experience"}</small>
              </p>
              <div className="tl-body">
                <h3 className="tl-title">{t.title}</h3>
                <p className="tl-place">{t.place}</p>
                <ul>
                  {t.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}

          <li className="tl-item tl-next">
            <span className="tl-dot" aria-hidden />
            <p className="tl-when">Next</p>
            <a href="#contact" className="tl-card">
              <span className="tag">Next —</span>
              <strong>Your team?</strong>
            </a>
          </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
