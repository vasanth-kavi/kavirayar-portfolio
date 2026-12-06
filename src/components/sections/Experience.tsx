"use client";

import React, { useRef } from "react";
import { TIMELINE } from "@/lib/data";
import { useScrollProgress } from "@/lib/hooks";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Experience() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const progress = useScrollProgress(timelineRef);
  // Map section scroll progress into 0..1 for the spine fill
  const spineScale = Math.min(1, Math.max(0, (progress - 0.15) / 0.65));

  return (
    <section id="experience" className="section-pad">
      <div className="container-main">
        <SectionHeader
          index="04"
          label="Experience & Education"
          titlePrefix="Path so"
          titleAccent="far."
        />

        <div ref={timelineRef} className="relative pl-8 sm:pl-12 max-w-4xl">
          {/* Background track */}
          <div
            aria-hidden="true"
            className="absolute left-3 sm:left-4 top-2 bottom-2 w-[2px] bg-[var(--line)]"
          />
          {/* Scroll-drawn ink spine */}
          <div
            aria-hidden="true"
            className="absolute left-3 sm:left-4 top-2 bottom-2 w-[2px] bg-[var(--ink)] origin-top transition-transform duration-75"
            style={{ transform: `scaleY(${spineScale})` }}
          />

          <div className="space-y-8">
            {TIMELINE.map((item, idx) => {
              const threshold = (idx + 0.5) / (TIMELINE.length + 1);
              const lit = spineScale >= threshold;

              return (
                <article
                  key={item.id}
                  className={`relative card-surface p-6 sm:p-8 transition-all duration-500 ${
                    lit ? "card-surface-active" : "opacity-80"
                  }`}
                >
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[25px] sm:-left-[37px] top-8 w-3.5 h-3.5 rounded-full border-2 transition-colors duration-300 ${
                      lit
                        ? "bg-[var(--ink)] border-[var(--ink)]"
                        : "bg-[var(--paper)] border-[var(--faint)]"
                    }`}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-xs text-[var(--mute)]">
                      {item.period}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[var(--paper)] text-[var(--ink-2)]">
                      {item.kind === "experience" ? "Experience" : "Education"}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--ink)] mb-1">
                    {item.title}
                  </h3>

                  <p className="text-sm font-medium text-[var(--mute)] mb-3">
                    {item.place}
                  </p>

                  <p className="text-[15px] leading-relaxed text-[var(--ink-2)]">
                    {item.detail}
                  </p>
                </article>
              );
            })}

            {/* Final dashed card */}
            <div
              className="relative rounded-[24px] border border-dashed border-[rgba(13,13,13,0.28)] p-6 sm:p-8 bg-transparent rv"
              style={{ "--i": 2 } as React.CSSProperties}
            >
              <span
                aria-hidden="true"
                className="absolute -left-[25px] sm:-left-[37px] top-8 w-3.5 h-3.5 rounded-full border-2 border-dashed border-[var(--ink)] bg-[var(--paper)]"
              />
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--mute)] block mb-1">
                What&apos;s ahead
              </span>
              <div className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--ink)]">
                Next — <span className="font-serif italic font-normal text-[var(--mute)]">Your team?</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
