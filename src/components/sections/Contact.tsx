"use client";

import React, { useState } from "react";
import { PROFILE } from "@/lib/data";
import { scrollToTarget } from "@/lib/scroll";

function HoppingText({ text }: { text: string }) {
  return (
    <>
      {Array.from(text).map((ch, idx) => (
        <span key={idx} className="hop-char" aria-hidden="true">
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <section id="contact" className="section-pad pb-12 border-t border-[var(--line)]">
      <style>{`
        .hop-char {
          display: inline-block;
          transition: transform 0.35s var(--ease);
        }
        .hop-char:hover {
          transform: translateY(-0.18em);
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .say-hello-badge {
          animation: spin-slow 18s linear infinite;
        }
      `}</style>

      <div className="container-main">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 mb-14">
          <div>
            <div className="section-tag rv" style={{ "--i": 0 } as React.CSSProperties}>
              <span>05</span>
              <span aria-hidden="true">—</span>
              <span>Contact</span>
            </div>

            <h2
              aria-label="Let's build something together."
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-[-0.045em] leading-[0.95] text-[var(--ink)] rv"
              style={{ "--i": 1 } as React.CSSProperties}
            >
              <span className="block">
                <HoppingText text="Let's build" />
              </span>
              <span className="block">
                <HoppingText text="something " />
                <span className="font-serif italic font-normal text-[var(--mute)]">
                  <HoppingText text="together." />
                </span>
              </span>
            </h2>
          </div>

          {/* Circular spinning "say hello" badge */}
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label={`Email ${PROFILE.name}`}
            className="relative w-28 h-28 shrink-0 flex items-center justify-center group rv"
            style={{ "--i": 2 } as React.CSSProperties}
          >
            <svg
              viewBox="0 0 120 120"
              className="w-full h-full say-hello-badge text-[var(--mute)]"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="say-hello-circle"
                  d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                />
              </defs>
              <text
                fill="currentColor"
                fontSize="10.5"
                fontFamily="var(--font-mono), monospace"
                letterSpacing="2.8"
              >
                <textPath href="#say-hello-circle">
                  SAY HELLO • SAY HELLO • SAY HELLO •
                </textPath>
              </text>
            </svg>
            <span
              aria-hidden="true"
              className="absolute w-9 h-9 rounded-full bg-[var(--ink)] text-white flex items-center justify-center text-sm transition-transform duration-300 group-hover:scale-110"
            >
              ↗
            </span>
          </a>
        </div>

        {/* Email + Copy chip */}
        <div
          className="flex flex-wrap items-center gap-4 mb-10 rv"
          style={{ "--i": 3 } as React.CSSProperties}
        >
          <a
            href={`mailto:${PROFILE.email}`}
            className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-[var(--ink)] underline underline-offset-8 decoration-[rgba(13,13,13,0.2)] hover:decoration-[var(--ink)] transition-colors break-all"
          >
            {PROFILE.email}
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="h-9 px-4 rounded-full bg-white text-xs font-mono text-[var(--ink)] shadow-[inset_0_0_0_1px_var(--line)] hover:shadow-[inset_0_0_0_1px_var(--ink)] transition-all"
          >
            {copied ? "Copied ✓" : "Copy"}
          </button>
          <span className="sr-only" aria-live="polite">
            {copied ? "Email copied to clipboard" : ""}
          </span>
        </div>

        {/* Phone, GitHub, LinkedIn */}
        <div
          className="flex flex-wrap items-center gap-3 mb-20 rv"
          style={{ "--i": 4 } as React.CSSProperties}
        >
          <a href={PROFILE.phoneHref} className="btn-pill btn-secondary">
            {PROFILE.phone}
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill btn-secondary"
          >
            GitHub ↗
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill btn-secondary"
          >
            LinkedIn ↗
          </a>
        </div>

        {/* Footer */}
        <footer className="pt-8 border-t border-[var(--line)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-[var(--mute)]">
          <span>
            © {new Date().getFullYear()} {PROFILE.name}
          </span>
          <button
            type="button"
            onClick={() => scrollToTarget(0)}
            className="hover:text-[var(--ink)] transition-colors"
          >
            Back to top ↑
          </button>
          {/* <span>Built with Next.js</span> */}
        </footer>
      </div>
    </section>
  );
}
