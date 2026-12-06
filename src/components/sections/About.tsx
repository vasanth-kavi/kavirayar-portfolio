"use client";

import React, { useEffect, useRef, useState } from "react";
import { EDUCATION, EXPERIENCE, PROFILE, PROJECTS } from "@/lib/data";
import { prefersReducedMotion } from "@/lib/hooks";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function About() {
  const cardWrapRef = useRef<HTMLDivElement | null>(null);
  const pendulumRef = useRef<HTMLDivElement | null>(null);
  const [flipped, setFlipped] = useState(false);

  // Damped pendulum physics + subtle idle sway
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = pendulumRef.current;
    if (!el) return;

    let angle = 0;
    let velocity = 0;
    let lastPointerX: number | null = null;
    let lastTime = performance.now();
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (lastPointerX !== null) {
        const dx = e.clientX - lastPointerX;
        // Inject impulse proportional to horizontal pointer velocity
        velocity += Math.max(-18, Math.min(18, dx * 0.14));
      }
      lastPointerX = e.clientX;
    };

    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - lastTime) / 1000);
      lastTime = now;

      // Idle sway target
      const idleTarget = Math.sin(now * 0.0014) * 1.4;
      const stiffness = 28;
      const damping = 5.2;

      const force = -stiffness * (angle - idleTarget) - damping * velocity;
      velocity += force * dt;
      angle += velocity * dt;

      const clamped = Math.max(-14, Math.min(14, angle));
      el.style.transform = `rotate(${clamped.toFixed(3)}deg)`;
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setFlipped((f) => !f);
    }
  };

  return (
    <section id="about" className="section-pad">
      <style>{`
        .lanyard-strap {
          width: 30px;
          height: 56px;
          background: var(--ink);
          border-radius: 4px 4px 0 0;
          overflow: hidden;
          position: relative;
          margin-inline: auto;
        }
        @keyframes strap-scroll {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
        .lanyard-strap-text {
          writing-mode: vertical-rl;
          text-orientation: mixed;
          font-family: var(--font-mono), monospace;
          font-size: 9px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.72);
          white-space: nowrap;
          animation: strap-scroll 8s linear infinite;
          padding-inline: 8px;
        }
        .lanyard-clip {
          width: 24px;
          height: 16px;
          margin-inline: auto;
          background: linear-gradient(180deg, #d4d1cb 0%, #8f8c86 55%, #b8b5af 100%);
          border-radius: 3px 3px 6px 6px;
          box-shadow: 0 2px 6px rgba(13, 13, 13, 0.18);
          position: relative;
          z-index: 2;
        }
        .id-card-scene {
          width: 300px;
          height: 404px;
          perspective: 1200px;
          margin-inline: auto;
        }
        .id-card-inner {
          position: relative;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          transition: transform 0.75s var(--ease);
        }
        .id-card-scene:hover .id-card-inner,
        .id-card-scene.is-flipped .id-card-inner {
          transform: rotateY(180deg);
        }
        .id-card-face {
          position: absolute;
          inset: 0;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          border-radius: 24px;
          background: #ffffff;
          box-shadow:
            inset 0 0 0 1px rgba(13, 13, 13, 0.1),
            0 24px 56px -16px rgba(13, 13, 13, 0.16);
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }
        .id-card-back {
          transform: rotateY(180deg);
          padding: 24px;
          justify-content: space-between;
        }
        .id-portrait-ring {
          width: 128px;
          height: 156px;
          padding: 3px;
          border-radius: 18px;
          background: linear-gradient(145deg, #d8d5cf 0%, #9b9892 50%, #e7e4de 100%);
          box-shadow: 0 12px 30px -10px rgba(13, 13, 13, 0.18);
          overflow: hidden;
        }
        .id-portrait-ring img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 15px;
          transition: transform 0.6s var(--ease);
        }
        .id-card-scene:hover .id-portrait-ring img {
          transform: scale(1.05);
        }
        .id-holo {
          width: 34px;
          height: 22px;
          border-radius: 5px;
          background: linear-gradient(135deg, #e5e3de 0%, #c8c5be 35%, #f4f2ee 65%, #b5b2ab 100%);
          box-shadow: inset 0 0 0 1px rgba(13, 13, 13, 0.12);
        }
      `}</style>

      <div className="container-main">
        <SectionHeader
          index="01"
          label="About"
          titlePrefix="Behind the"
          titleAccent="code."
        />

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px_minmax(0,1fr)] gap-8 lg:gap-10 items-stretch">
          {/* Left column: Summary & Links */}
          <div className="card-surface p-7 md:p-9 flex flex-col justify-between rv" style={{ "--i": 2 } as React.CSSProperties}>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--ink)] mb-5">
                Hi, I&apos;m {PROFILE.name.split(" ")[0]}.
              </h3>
              <p className="text-[15px] md:text-base leading-relaxed text-[var(--ink-2)] mb-4">
                {PROFILE.resumeSummary}
              </p>
              <p className="text-[15px] leading-relaxed text-[var(--mute)]">
                {PROFILE.aboutHighlight}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 mt-8 pt-6 border-t border-[var(--line)]">
              <a
                href={PROFILE.resumePath}
                download="Kavirayar_Sasikumar_Resume.pdf"
                className="btn-pill btn-primary"
              >
                Résumé ↓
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
          </div>

          {/* Center column: Hanging Lanyard ID Card */}
          <div
            ref={cardWrapRef}
            className="flex flex-col items-center justify-start rv"
            style={{ "--i": 3 } as React.CSSProperties}
          >
            <div
              ref={pendulumRef}
              style={{ transformOrigin: "top center", willChange: "transform" }}
              className="w-full flex flex-col items-center"
            >
              {/* Lanyard Strap */}
              <div className="lanyard-strap" aria-hidden="true">
                <div className="lanyard-strap-text">
                  {PROFILE.name} · {PROFILE.role} · {PROFILE.name} · {PROFILE.role} ·
                </div>
              </div>
              {/* Metal Clip */}
              <div className="lanyard-clip" aria-hidden="true" />

              {/* Flipping ID Card */}
              <div
                role="button"
                tabIndex={0}
                aria-pressed={flipped}
                aria-label="Developer ID card. Press Enter or tap to flip."
                onClick={() => setFlipped((f) => !f)}
                onKeyDown={handleKeyDown}
                className={`id-card-scene -mt-1 cursor-pointer select-none ${
                  flipped ? "is-flipped" : ""
                }`}
              >
                <div className="id-card-inner">
                  {/* FRONT */}
                  <div className="id-card-face">
                    <div className="bg-[var(--ink)] text-white px-5 py-2.5 flex items-center justify-between">
                      <span className="font-mono text-[10px] tracking-[0.2em] uppercase">
                        DEVELOPER ID
                      </span>
                      <span className="font-mono text-[10px] text-white/60">
                        {PROFILE.initials}
                      </span>
                    </div>

                    <div className="flex-1 px-5 pt-4 pb-3 flex flex-col items-center justify-between">
                      <div className="id-portrait-ring">
                        <img
                          src="/portrait-bust.webp"
                          alt={PROFILE.name}
                          width={128}
                          height={156}
                        />
                      </div>

                      <div className="text-center mt-2">
                        <div className="text-base font-bold tracking-tight text-[var(--ink)]">
                          {PROFILE.name}
                        </div>
                        <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--mute)]">
                          {PROFILE.role}
                        </div>
                      </div>

                      <dl className="w-full grid grid-cols-3 gap-2 pt-2.5 border-t border-[var(--line)] text-left">
                        <div>
                          <dt className="font-mono text-[9px] uppercase text-[var(--faint)]">
                            ID No.
                          </dt>
                          <dd className="font-mono text-[10px] font-medium text-[var(--ink)]">
                            {PROFILE.idNo}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-mono text-[9px] uppercase text-[var(--faint)]">
                            Dept.
                          </dt>
                          <dd className="font-mono text-[10px] font-medium text-[var(--ink)]">
                            {PROFILE.dept}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-mono text-[9px] uppercase text-[var(--faint)]">
                            Graduated
                          </dt>
                          <dd className="font-mono text-[10px] font-medium text-[var(--ink)]">
                            {PROFILE.validTill}
                          </dd>
                        </div>
                      </dl>

                      {/* Grayscale barcode & holographic sticker */}
                      <div className="w-full flex items-center justify-between pt-2">
                        <svg
                          width="136"
                          height="22"
                          viewBox="0 0 136 22"
                          fill="var(--ink)"
                          aria-hidden="true"
                          className="opacity-75"
                        >
                          <rect x="0" y="0" width="2" height="22" />
                          <rect x="4" y="0" width="1" height="22" />
                          <rect x="7" y="0" width="3" height="22" />
                          <rect x="13" y="0" width="1" height="22" />
                          <rect x="16" y="0" width="2" height="22" />
                          <rect x="21" y="0" width="4" height="22" />
                          <rect x="27" y="0" width="1" height="22" />
                          <rect x="31" y="0" width="2" height="22" />
                          <rect x="35" y="0" width="3" height="22" />
                          <rect x="41" y="0" width="1" height="22" />
                          <rect x="44" y="0" width="2" height="22" />
                          <rect x="49" y="0" width="4" height="22" />
                          <rect x="55" y="0" width="1" height="22" />
                          <rect x="59" y="0" width="2" height="22" />
                          <rect x="64" y="0" width="3" height="22" />
                          <rect x="70" y="0" width="1" height="22" />
                          <rect x="74" y="0" width="2" height="22" />
                          <rect x="79" y="0" width="4" height="22" />
                          <rect x="85" y="0" width="2" height="22" />
                          <rect x="90" y="0" width="1" height="22" />
                          <rect x="94" y="0" width="3" height="22" />
                          <rect x="100" y="0" width="2" height="22" />
                          <rect x="105" y="0" width="1" height="22" />
                          <rect x="109" y="0" width="3" height="22" />
                          <rect x="115" y="0" width="2" height="22" />
                          <rect x="120" y="0" width="1" height="22" />
                          <rect x="124" y="0" width="4" height="22" />
                          <rect x="131" y="0" width="2" height="22" />
                        </svg>
                        <div className="id-holo" aria-hidden="true" />
                      </div>
                    </div>
                  </div>

                  {/* BACK */}
                  <div className="id-card-face id-card-back">
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--mute)] mb-3">
                        What I am
                      </div>
                      <ul className="space-y-2.5 text-[13px] leading-snug text-[var(--ink-2)]">
                        <li>
                          <strong className="text-[var(--ink)]">{PROFILE.role}</strong> at{" "}
                          {EXPERIENCE[0].company}
                        </li>
                        <li>
                          <strong className="text-[var(--ink)]">B.E. ECE</strong> —{" "}
                          {EDUCATION[0].score} ({EDUCATION[0].institution})
                        </li>
                        <li>
                          Former <strong className="text-[var(--ink)]">Hyper Innovation Intern</strong>{" "}
                          at TCS (MAYA AI &amp; Sustainability Dashboard)
                        </li>
                        <li>
                          Projects: <strong className="text-[var(--ink)]">{PROJECTS[0].title}</strong>{" "}
                          &amp; <strong className="text-[var(--ink)]">{PROJECTS[1].title}</strong>
                        </li>
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-[var(--line)]">
                      <div className="font-serif italic text-xl text-[var(--ink)] mb-1">
                        {PROFILE.signature}
                      </div>
                      <p className="font-mono text-[10px] text-[var(--mute)]">
                        If found, say hello · {PROFILE.email}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Quick facts & Quote */}
          <div className="card-surface p-7 md:p-9 flex flex-col justify-between rv" style={{ "--i": 4 } as React.CSSProperties}>
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-[var(--mute)] mb-6">
                Quick facts
              </h3>

              <dl className="divide-y divide-[var(--line)]">
                <div className="py-3.5 first:pt-0">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--faint)] mb-1">
                    Location
                  </dt>
                  <dd className="text-[15px] font-medium text-[var(--ink)]">
                    {PROFILE.location}
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--faint)] mb-1">
                    Education
                  </dt>
                  <dd className="text-[15px] font-medium text-[var(--ink)]">
                    B.E. ECE · {EDUCATION[0].score}
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--faint)] mb-1">
                    Current Role
                  </dt>
                  <dd className="text-[15px] font-medium text-[var(--ink)]">
                    {EXPERIENCE[0].role} · {EXPERIENCE[0].company}
                  </dd>
                </div>
                <div className="py-3.5 last:pb-0">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--faint)] mb-1">
                    Email
                  </dt>
                  <dd className="text-[15px] font-medium text-[var(--ink)]">
                    <a href={`mailto:${PROFILE.email}`} className="underline underline-offset-4 decoration-[var(--line)] hover:decoration-[var(--ink)]">
                      {PROFILE.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <blockquote className="mt-8 pt-6 border-t border-[var(--line)] font-serif italic text-lg leading-snug text-[var(--ink-2)]">
              &ldquo;{PROFILE.quote}&rdquo;
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
