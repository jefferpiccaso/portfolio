"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { PROFILE } from "@/lib/data";
import { useInView, usePrefersReducedMotion } from "@/lib/hooks";

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export default function IdCard() {
  const [flipped, setFlipped] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const rigRef = useRef<HTMLDivElement>(null);
  const pointerType = useRef<string>("mouse");
  const reduced = usePrefersReducedMotion();
  const visible = useInView(wrapRef, { once: false, threshold: 0.05 });

  /* damped pendulum: pointer velocity -> angle, spring back, plus a gentle idle sway */
  useEffect(() => {
    const rig = rigRef.current;
    if (!rig || reduced || !visible) return;

    let angle = 0;
    let vel = 0;
    let lastX: number | null = null;
    let raf = 0;
    const K = 0.012; // spring stiffness
    const C = 0.06; // damping

    const onMove = (e: PointerEvent) => {
      if (lastX !== null) vel += clamp((e.clientX - lastX) * 0.012, -1.1, 1.1);
      lastX = e.clientX;
    };
    const onDown = (e: PointerEvent) => {
      const r = rig.getBoundingClientRect();
      vel += e.clientX > r.left + r.width / 2 ? 1.2 : -1.2;
    };
    const loop = (t: number) => {
      vel += -K * angle - C * vel;
      angle = clamp(angle + vel, -26, 26);
      const sway = Math.sin(t / 1500) * 1.4;
      rig.style.transform = `rotate(${(angle + sway).toFixed(3)}deg)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      cancelAnimationFrame(raf);
      rig.style.transform = "";
    };
  }, [reduced, visible]);

  /* decorative barcode derived from the name */
  const bars = useMemo(
    () =>
      Array.from(PROFILE.name.toUpperCase().repeat(3)).slice(0, 34).map((c, i) => ({
        w: 1 + ((c.charCodeAt(0) + i) % 3),
        gap: 1 + ((c.charCodeAt(0) * 3 + i) % 2),
      })),
    [],
  );

  const strapText = `${PROFILE.name.toUpperCase()} · ${PROFILE.role.toUpperCase()} · `;

  return (
    <div ref={wrapRef} className="lanyard rv">
      <div ref={rigRef} className="rig">
        <div className="strap" aria-hidden>
          <div className="strap-track">
            {[0, 1].map((g) => (
              <div key={g} className="strap-group">
                {[0, 1, 2].map((k) => (
                  <span key={k}>{strapText}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="clip" aria-hidden />

        <div
          className={`idc ${flipped ? "flip" : ""}`}
          role="button"
          tabIndex={0}
          aria-pressed={flipped}
          aria-label={`${PROFILE.name} ID card. Press to flip.`}
          onPointerEnter={(e) => {
            pointerType.current = e.pointerType;
            if (e.pointerType === "mouse") setFlipped(true);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") setFlipped(false);
          }}
          onPointerDown={(e) => {
            pointerType.current = e.pointerType;
          }}
          onClick={() => {
            if (pointerType.current !== "mouse") setFlipped((f) => !f);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setFlipped((f) => !f);
            }
          }}
        >
          <div className="idc-in">
            {/* front */}
            <div className="idc-face idc-front">
              <div className="idc-band">DEVELOPER ID</div>
              <div className="idc-photo">
                <div className="idc-photo-in">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={PROFILE.portrait} alt="" width={128} height={156} />
                </div>
              </div>
              <div className="idc-name">{PROFILE.name}</div>
              <div className="idc-role">{PROFILE.role}</div>
              <dl className="idc-rows">
                <div>
                  <dt>Dept.</dt>
                  <dd>Full-Stack · AI</dd>
                </div>
                <div>
                  <dt>Degree</dt>
                  <dd>MCA · B.Sc. Maths</dd>
                </div>
                <div>
                  <dt>Stack</dt>
                  <dd>Flutter · Node · Python</dd>
                </div>
              </dl>
              <div className="idc-foot" aria-hidden>
                <div className="barcode">
                  {bars.map((b, i) => (
                    <i key={i} style={{ width: b.w, marginRight: b.gap }} />
                  ))}
                </div>
                <div className="holo" />
              </div>
            </div>

            {/* back */}
            <div className="idc-face idc-back">
              <div className="idc-band">WHAT I AM</div>
              <ul className="idc-list">
                <li>Software Engineer, full-stack with an AI and automation focus.</li>
                <li>MCA (80%) and B.Sc. Mathematics (81.9%).</li>
                <li>Flutter, Node.js, Python and REST APIs.</li>
                <li>Gemini-powered Excel-to-CRM pipeline; live insurance brokerage app.</li>
                <li>Applied machine learning and robotics background.</li>
              </ul>
              <div className="idc-sign" aria-hidden>
                {PROFILE.firstName}
              </div>
              <p className="idc-found">If found, say hello · {PROFILE.email}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
