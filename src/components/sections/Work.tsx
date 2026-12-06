"use client";

import React, { useState } from "react";
import { PROJECTS, SKILL_GROUPS } from "@/lib/data";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TechLogo } from "@/components/ui/TechLogo";

function IllustrativeUI({ projectId }: { projectId: string }) {
  if (projectId === "agrocraft") {
    return (
      <div className="w-full h-full rounded-2xl bg-[#f7f6f3] border border-[var(--line)] p-4 flex flex-col justify-between select-none">
        <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--ink)] opacity-25" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--mute)]">
              Farmer Portal · Registration
            </span>
          </div>
          <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-white border border-[var(--line)] text-[var(--ink-2)]">
            Illustrative UI
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 my-4">
          <div className="bg-white rounded-xl p-3 border border-[var(--line)]">
            <div className="font-mono text-[9px] uppercase text-[var(--faint)] mb-1">
              Registration
            </div>
            <div className="h-2 w-3/4 bg-[var(--ink)] opacity-15 rounded mb-2" />
            <div className="h-2 w-1/2 bg-[var(--ink)] opacity-10 rounded" />
          </div>
          <div className="bg-white rounded-xl p-3 border border-[var(--line)]">
            <div className="font-mono text-[9px] uppercase text-[var(--faint)] mb-1">
              Market Demand
            </div>
            <div className="flex items-end gap-1.5 h-8 pt-1">
              <span className="w-2.5 h-3 bg-[var(--ink)] opacity-20 rounded-sm" />
              <span className="w-2.5 h-5 bg-[var(--ink)] opacity-35 rounded-sm" />
              <span className="w-2.5 h-7 bg-[var(--ink)] opacity-60 rounded-sm" />
              <span className="w-2.5 h-4 bg-[var(--ink)] opacity-25 rounded-sm" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-3 border border-[var(--line)] space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] text-[var(--mute)]">
              Pricing &amp; Consumer Insights
            </span>
            <span className="w-12 h-2 bg-[var(--ink)] opacity-20 rounded" />
          </div>
          <div className="h-2 w-full bg-[var(--soft)] rounded overflow-hidden">
            <div className="h-full w-2/3 bg-[var(--ink)] opacity-40 rounded" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full rounded-2xl bg-[#f7f6f3] border border-[var(--line)] p-4 flex flex-col justify-between select-none">
      <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[var(--ink)] opacity-25" />
          <span className="w-2 h-2 rounded-full bg-[var(--ink)] opacity-15" />
          <span className="w-2 h-2 rounded-full bg-[var(--ink)] opacity-15" />
        </div>
        <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-white border border-[var(--line)] text-[var(--ink-2)]">
          Illustrative UI
        </span>
      </div>

      <div className="bg-white rounded-xl p-4 border border-[var(--line)] my-3 flex-1 flex flex-col justify-between">
        <div>
          <div className="h-2.5 w-20 bg-[var(--ink)] opacity-20 rounded mb-3" />
          <div className="h-4 w-4/5 bg-[var(--ink)] opacity-75 rounded mb-2" />
          <div className="h-2.5 w-3/5 bg-[var(--ink)] opacity-15 rounded" />
        </div>
        <div className="grid grid-cols-3 gap-2 mt-4">
          <div className="h-12 rounded-lg bg-[var(--paper)] border border-[var(--line)]" />
          <div className="h-12 rounded-lg bg-[var(--paper)] border border-[var(--line)]" />
          <div className="h-12 rounded-lg bg-[var(--paper)] border border-[var(--line)]" />
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[10px] text-[var(--mute)]">
        <span>HTML · CSS · Bootstrap</span>
        <span>Responsive</span>
      </div>
    </div>
  );
}

export function Work() {
  const [activeIndex, setActiveIndex] = useState(0);

  const findLogoKey = (techName: string) => {
    const match = SKILL_GROUPS.find(
      (s) => s.name.toLowerCase() === techName.toLowerCase()
    );
    return match?.logoKey ?? techName.toLowerCase();
  };

  return (
    <section id="work" className="section-pad">
      <style>{`
        .work-accordion {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        @media (min-width: 1024px) {
          .work-accordion {
            flex-direction: row;
            height: min(78svh, 600px);
          }
        }
        .work-panel {
          position: relative;
          background: var(--card);
          border-radius: 26px;
          box-shadow: inset 0 0 0 1px var(--line);
          overflow: hidden;
          transition:
            flex 0.65s var(--ease),
            box-shadow 0.5s var(--ease);
        }
        @media (min-width: 1024px) {
          .work-panel {
            flex: 1 1 0%;
            min-width: 88px;
          }
          .work-panel.is-open {
            flex: 8 1 0%;
            box-shadow:
              inset 0 0 0 1px rgba(13, 13, 13, 0.14),
              0 24px 60px -16px rgba(13, 13, 13, 0.12);
          }
        }
        .work-spine-title {
          writing-mode: vertical-rl;
          transform: rotate(180deg);
        }
        .work-plus {
          transition: transform 0.4s var(--ease);
        }
        .work-panel:hover .work-plus {
          transform: rotate(90deg);
        }
        @keyframes wipe-reveal {
          from { clip-path: inset(0 100% 0 0); }
          to { clip-path: inset(0 0 0 0); }
        }
        .work-ui-wipe {
          animation: wipe-reveal 0.65s var(--ease) both;
        }
      `}</style>

      <div className="container-main">
        <SectionHeader
          index="03"
          label="Selected work"
          titlePrefix="Things I've"
          titleAccent="built."
        />

        <div className="work-accordion rv" style={{ "--i": 2 } as React.CSSProperties}>
          {PROJECTS.map((project, idx) => {
            const isOpen = activeIndex === idx;

            return (
              <article
                key={project.id}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                className={`work-panel ${isOpen ? "is-open" : ""}`}
              >
                {/* Collapsed Spine (Desktop when closed, Mobile header when closed) */}
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-expanded={isOpen}
                  aria-label={`${project.index} ${project.title}`}
                  className={`${
                    isOpen ? "lg:hidden" : "flex"
                  } w-full h-full p-6 lg:py-7 lg:px-4 flex-row lg:flex-col items-center justify-between text-left`}
                >
                  <span className="font-mono text-xs text-[var(--mute)]">
                    {project.index}
                  </span>
                  <span className="lg:work-spine-title text-lg font-bold tracking-tight text-[var(--ink)]">
                    {project.title}
                  </span>
                  <span
                    aria-hidden="true"
                    className="work-plus w-8 h-8 rounded-full border border-[var(--line)] flex items-center justify-center text-sm text-[var(--ink)]"
                  >
                    +
                  </span>
                </button>

                {/* Open Panel Content */}
                <div
                  className={`${
                    isOpen ? "grid" : "hidden"
                  } h-full grid-cols-1 lg:grid-cols-[1.2fr_0.9fr] gap-6 md:gap-8 p-6 sm:p-8 lg:p-10`}
                >
                  <div className="flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 font-mono text-xs text-[var(--mute)] mb-3">
                        <span>{project.index}</span>
                        <span aria-hidden="true">/</span>
                        <span className="uppercase tracking-wider">{project.kicker}</span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[var(--ink)] mb-4">
                        {project.title}
                      </h3>

                      <p className="text-[15px] leading-relaxed text-[var(--ink-2)] mb-6">
                        {project.description}
                      </p>

                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 mb-6">
                        {project.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2 text-[13.5px] text-[var(--ink-2)]"
                          >
                            <span className="text-[var(--mute)] mt-0.5" aria-hidden="true">
                              —
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[var(--line)]">
                      {project.tech.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                          {project.tech.map((t) => (
                            <span
                              key={t}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--paper)] text-xs font-medium text-[var(--ink)]"
                            >
                              <TechLogo logoKey={findLogoKey(t)} name={t} size={14} />
                              <span>{t}</span>
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="font-mono text-xs text-[var(--mute)]">
                          Web Registration &amp; Market Insights
                        </span>
                      )}

                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-pill btn-primary"
                        >
                          {project.urlLabel ?? "View project ↗"}
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right: Grayscale Illustrative UI with clip-path wipe */}
                  <div key={`${project.id}-${isOpen}`} className="work-ui-wipe min-h-[220px]">
                    <IllustrativeUI projectId={project.id} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
