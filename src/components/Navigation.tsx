"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { NAV, PROFILE } from "@/lib/data";
import { usePrefersReducedMotion } from "@/lib/hooks";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  // scroll state + progress bar
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 40);
      if (y < 200) setActive(null);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      }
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

  // active section
  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && window.scrollY >= 200) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // menu: Esc + scroll lock
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const goTo = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const wasOpen = open;
    setOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    window.setTimeout(
      () => {
        el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
        history.replaceState(null, "", id === "top" ? " " : `#${id}`);
      },
      wasOpen ? 80 : 0,
    );
  };

  return (
    <>
      <div ref={barRef} className="progress" aria-hidden />

      <header className={`nav ${scrolled ? "is-scrolled" : ""}`}>
        <a href="#top" className="nav-brand" onClick={goTo("top")} aria-label={`${PROFILE.name}, back to top`}>
          <span className="nav-mark" aria-hidden>
            {PROFILE.initials}
          </span>
          <span className="nav-name">{PROFILE.name}</span>
        </a>

        <nav className="nav-pill" aria-label="Primary">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className="nav-link"
              aria-current={active === n.id ? "true" : undefined}
              onClick={goTo(n.id)}
            >
              {active === n.id && (
                <motion.span
                  layoutId="nav-indicator"
                  className="nav-ind"
                  transition={{ type: "spring", stiffness: 380, damping: 34 }}
                />
              )}
              <span className="nav-link-t">{n.label}</span>
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="nav-menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="menu-ov"
            initial={{ clipPath: "circle(0% at 88% 4%)" }}
            animate={{ clipPath: "circle(150% at 88% 4%)" }}
            exit={{ clipPath: "circle(0% at 88% 4%)" }}
            transition={{ duration: reduced ? 0 : 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <ul>
              {NAV.map((n, i) => (
                <motion.li
                  key={n.id}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: reduced ? 0 : 0.2 + i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <a href={`#${n.id}`} className="menu-link" onClick={goTo(n.id)}>
                    <small>{String(i + 1).padStart(2, "0")}</small>
                    {n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <p className="menu-foot">
              {PROFILE.name} · {PROFILE.focus}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
