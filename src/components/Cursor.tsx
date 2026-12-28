"use client";

import { useEffect, useRef } from "react";

/**
 * Custom cursor: a small dot that tracks the pointer exactly and a larger ring
 * that follows with a slight lag. Mouse-only; touch devices keep their normal behaviour.
 */
export default function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!fine.matches) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const html = document.documentElement;
    const el = root.current;
    if (!el) return;

    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;
    let shown = false;
    let raf = 0;
    const LAG = reduced ? 1 : 0.16; // 1 = no lag

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      if (!shown) {
        shown = true;
        rx = x;
        ry = y;
        html.classList.add("has-cursor");
      }
      el.classList.remove("is-out");
      const target = e.target as Element | null;
      el.classList.toggle("is-text", !!target?.closest("input, textarea, select"));
      el.classList.toggle(
        "is-hot",
        !!target?.closest("a, button, [role='button'], label, summary, .tile, .cert-row, .pn"),
      );
    };
    const onDown = () => el.classList.add("is-down");
    const onUp = () => el.classList.remove("is-down");
    const onLeave = () => el.classList.add("is-out");
    const onEnter = () => el.classList.remove("is-out");

    const loop = () => {
      rx += (x - rx) * LAG;
      ry += (y - ry) * LAG;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
      html.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div ref={root} className="cur" aria-hidden>
      <div ref={ring} className="cur-pos">
        <i className="cur-ring" />
      </div>
      <div ref={dot} className="cur-pos">
        <i className="cur-dot" />
      </div>
    </div>
  );
}
