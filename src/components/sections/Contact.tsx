"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { PROFILE } from "@/lib/data";
import { cssVars } from "@/lib/css";
import ContactForm from "@/components/sections/ContactForm";

/** Splits a line into words of hopping letters. */
function HopLine({ text, italic = false }: { text: string; italic?: boolean }) {
  return (
    <span className="rv-mask contact-line">
      <span>
        {text.split(" ").map((w, wi, arr) => (
          <span key={wi} className={`word ${italic ? "serif-it" : ""}`} aria-hidden>
            {Array.from(w).map((c, ci) => (
              <span key={ci} className="hop">
                {c}
              </span>
            ))}
            {wi < arr.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    </span>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

  async function copy() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable: the mailto link still works */
    }
  }

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="wrap">
        <p className="tag rv">06 — Contact</p>
        <h2 id="contact-title" className="contact-h" aria-label="Let's build something together.">
          <HopLine text="Let's build" />
          <HopLine text="something" />
          <HopLine text="together." italic />
        </h2>

        <div className="contact-grid">
          <div className="contact-main rv">
            <div className="email-row">
              <a href={`mailto:${PROFILE.email}`} className="email-link">
                {PROFILE.email}
              </a>
              <button type="button" className="copy-chip" onClick={copy} aria-label="Copy email address">
                {copied ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
                <span aria-live="polite">{copied ? "Copied ✓" : "Copy"}</span>
              </button>
            </div>

            <ul className="contact-links">
              <li>
                <a href={PROFILE.phoneHref}>{PROFILE.phone}</a>
              </li>
              <li>
                <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                  GitHub <ArrowUpRight size={16} aria-hidden />
                </a>
              </li>
              <li>
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn <ArrowUpRight size={16} aria-hidden />
                </a>
              </li>
            </ul>

            {key ? <ContactForm accessKey={key} /> : null}
          </div>

          <div className="badge rv" style={cssVars({ "--i": 2 })} aria-hidden>
            <svg viewBox="0 0 200 200" className="badge-svg">
              <defs>
                <path id="badge-circle" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
              </defs>
              <text>
                <textPath href="#badge-circle" startOffset="0">
                  SAY HELLO · SAY HELLO · SAY HELLO · SAY HELLO ·
                </textPath>
              </text>
            </svg>
            <span className="badge-core">Hi</span>
          </div>
        </div>
      </div>
    </section>
  );
}
