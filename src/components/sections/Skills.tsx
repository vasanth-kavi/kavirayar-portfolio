"use client";

import React, { useRef, useState } from "react";
import { SKILL_FAMILIES, SKILL_GROUPS, SkillFamily, SkillItem } from "@/lib/data";
import { useInView } from "@/lib/hooks";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { BRAND_MAP, isBrand, TechLogo } from "@/components/ui/TechLogo";

export function Skills() {
  const gridRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(gridRef, { threshold: 0.12 });

  const [activeFamily, setActiveFamily] = useState<SkillFamily | "All">("All");
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(SKILL_GROUPS[0]);

  const brandTint = isBrand(selectedSkill.logoKey)
    ? BRAND_MAP[selectedSkill.logoKey].tint
    : "rgba(13, 13, 13, 0.05)";

  return (
    <section id="skills" className="section-pad">
      <style>{`
        .ptable-tile {
          position: relative;
          background: var(--card);
          border-radius: 14px;
          padding: 10px;
          aspect-ratio: 1 / 1.08;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          text-align: left;
          box-shadow: inset 0 0 0 1px var(--line);
          opacity: 0;
          transform: translateY(14px) scale(0.96);
          transition:
            opacity 0.55s var(--ease),
            transform 0.55s var(--ease),
            box-shadow 0.3s var(--ease),
            background-color 0.3s var(--ease);
        }
        .ptable-tile.is-shown {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
        .ptable-tile.is-dimmed {
          opacity: 0.24 !important;
        }
        .ptable-tile.is-active {
          box-shadow:
            inset 0 0 0 1.5px var(--ink),
            0 12px 28px -10px rgba(13, 13, 13, 0.16);
          transform: translateY(-2px) scale(1);
        }
        .ptable-tile:hover {
          box-shadow: inset 0 0 0 1.5px rgba(13, 13, 13, 0.45);
        }
        @keyframes logo-pop {
          0% { transform: scale(0.84); opacity: 0.4; }
          100% { transform: scale(1); opacity: 1; }
        }
        .inspector-logo-pop {
          animation: logo-pop 0.38s var(--ease) both;
        }
      `}</style>

      <div className="container-main">
        <SectionHeader
          index="02"
          label="Skills"
          titlePrefix="The periodic table of my"
          titleAccent="stack."
        />

        {/* Family filter chips */}
        <div
          role="group"
          aria-label="Filter skills by family"
          className="flex flex-wrap gap-2 mb-8 rv"
          style={{ "--i": 2 } as React.CSSProperties}
        >
          {(["All", ...SKILL_FAMILIES] as const).map((fam) => {
            const active = activeFamily === fam;
            return (
              <button
                key={fam}
                type="button"
                onClick={() => setActiveFamily(fam)}
                aria-pressed={active}
                className={`h-9 px-4 rounded-full text-xs font-medium transition-all duration-300 ${
                  active
                    ? "bg-[var(--ink)] text-white"
                    : "bg-white text-[var(--ink-2)] shadow-[inset_0_0_0_1px_var(--line)] hover:shadow-[inset_0_0_0_1px_var(--ink)]"
                }`}
              >
                {fam}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-8 items-start">
          {/* 8-col desktop / 4-col mobile Periodic Table */}
          <div
            ref={gridRef}
            className="grid grid-cols-4 lg:grid-cols-8 gap-2.5 sm:gap-3"
          >
            {SKILL_GROUPS.map((skill, idx) => {
              const row = Math.floor(idx / 8);
              const col = idx % 8;
              const delayMs = (row + col) * 40;
              const dimmed =
                activeFamily !== "All" && skill.family !== activeFamily;
              const isSelected = selectedSkill.number === skill.number;

              return (
                <button
                  key={skill.number}
                  type="button"
                  onMouseEnter={() => setSelectedSkill(skill)}
                  onFocus={() => setSelectedSkill(skill)}
                  onClick={() => setSelectedSkill(skill)}
                  aria-label={`${skill.name}, ${skill.family}`}
                  style={{
                    transitionDelay: inView ? `${delayMs}ms` : "0ms",
                  }}
                  className={`ptable-tile ${inView ? "is-shown" : ""} ${
                    dimmed ? "is-dimmed" : ""
                  } ${isSelected ? "is-active" : ""}`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="font-mono text-[10px] text-[var(--faint)]">
                      {String(skill.number).padStart(2, "0")}
                    </span>
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[var(--ink)] opacity-25"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--ink)] leading-none my-1">
                    {skill.symbol}
                  </div>

                  <div className="w-full">
                    <div className="text-[11px] font-medium text-[var(--ink)] truncate">
                      {skill.name}
                    </div>
                    <div className="font-mono text-[8.5px] uppercase tracking-wider text-[var(--mute)] truncate">
                      {skill.family}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Sticky 320px Inspector Panel */}
          <aside
            aria-label="Skill inspector"
            className="card-surface card-surface-active p-6 lg:sticky lg:top-24"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--mute)]">
                Element {String(selectedSkill.number).padStart(2, "0")}
              </span>
              <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-[var(--soft)] text-[var(--ink-2)]">
                {selectedSkill.family}
              </span>
            </div>

            <div
              key={selectedSkill.logoKey}
              className="h-[188px] rounded-2xl flex items-center justify-center mb-5 inspector-logo-pop"
              style={{
                background: `radial-gradient(circle at center, ${brandTint} 0%, transparent 72%)`,
              }}
            >
              <TechLogo
                logoKey={selectedSkill.logoKey}
                name={selectedSkill.name}
                size={150}
              />
            </div>

            <h3 className="text-2xl font-bold tracking-tight text-[var(--ink)] mb-1">
              {selectedSkill.name}
            </h3>
            <p className="font-mono text-xs text-[var(--mute)] mb-5">
              Symbol: {selectedSkill.symbol} ·{" "}
              {isBrand(selectedSkill.logoKey) ? "Stack Technology" : "Architecture & UI"}
            </p>

            <div className="pt-4 border-t border-[var(--line)]">
              <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--faint)] mb-2">
                Applied in
              </div>
              <ul className="space-y-1.5 text-sm text-[var(--ink-2)]">
                {selectedSkill.projects.map((proj) => (
                  <li key={proj} className="flex items-start gap-2">
                    <span className="text-[var(--mute)]" aria-hidden="true">
                      •
                    </span>
                    <span>{proj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
