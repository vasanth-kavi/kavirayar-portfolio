"use client";

import React, { useEffect, useRef, useState } from "react";
import { NAV, PROFILE } from "@/lib/data";
import { useScrollProgress } from "@/lib/hooks";
import { scrollToTarget } from "@/lib/scroll";

export function Navigation() {
  const progress = useScrollProgress();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const navListRef = useRef<HTMLDivElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track active section with IntersectionObserver
  useEffect(() => {
    const sectionEls = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    if (sectionEls.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sectionEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Update sliding indicator pill position
  useEffect(() => {
    const container = navListRef.current;
    const activeBtn = activeId ? linkRefs.current[activeId] : null;
    if (!container || !activeBtn) {
      setPillStyle((prev) => ({ ...prev, opacity: 0 }));
      return;
    }

    const cRect = container.getBoundingClientRect();
    const bRect = activeBtn.getBoundingClientRect();
    setPillStyle({
      left: bRect.left - cRect.left,
      width: bRect.width,
      opacity: 1,
    });
  }, [activeId]);

  // Mobile menu scroll lock & Esc handler
  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    scrollToTarget(`#${id}`);
  };

  return (
    <>
      <style>{`
        .nav-mark {
          width: 40px;
          height: 40px;
          border-radius: 9999px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-mono), monospace;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: -0.02em;
          border: 1px solid rgba(13, 13, 13, 0.25);
          background-color: transparent;
          color: var(--ink);
          transition:
            transform 0.6s var(--ease),
            background-color 0.35s var(--ease),
            color 0.35s var(--ease),
            border-color 0.35s var(--ease);
        }
        .nav-mark.is-solid {
          background-color: var(--ink);
          color: #ffffff;
          border-color: var(--ink);
        }
        .nav-mark:hover {
          transform: rotate(360deg);
        }
        .nav-pill {
          position: relative;
          align-items: center;
          padding: 4px;
          border-radius: 9999px;
          transition:
            background-color 0.4s var(--ease),
            box-shadow 0.4s var(--ease),
            backdrop-filter 0.4s var(--ease);
        }
        .nav-pill.is-glass {
          background-color: rgba(255, 255, 255, 0.78);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          box-shadow:
            inset 0 0 0 1px rgba(13, 13, 13, 0.08),
            0 12px 32px -12px rgba(13, 13, 13, 0.12);
        }
        .nav-indicator {
          position: absolute;
          top: 4px;
          bottom: 4px;
          border-radius: 9999px;
          background-color: var(--ink);
          transition:
            left 0.4s var(--ease),
            width 0.4s var(--ease),
            opacity 0.25s var(--ease);
          pointer-events: none;
        }
        .mobile-overlay {
          position: fixed;
          inset: 0;
          z-index: 60;
          background-color: var(--paper);
          clip-path: circle(0% at calc(100% - 40px) 36px);
          pointer-events: none;
          transition: clip-path 0.65s var(--ease);
        }
        .mobile-overlay.is-open {
          clip-path: circle(150% at calc(100% - 40px) 36px);
          pointer-events: auto;
        }
        .mobile-overlay-link {
          opacity: 0;
          transform: translateY(20px);
          transition:
            opacity 0.45s var(--ease),
            transform 0.45s var(--ease);
          transition-delay: calc(var(--idx, 0) * 60ms + 180ms);
        }
        .mobile-overlay.is-open .mobile-overlay-link {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>

      {/* 2px top scroll progress bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none"
      >
        <div
          className="h-full bg-[var(--ink)] origin-left"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <header className="fixed top-0 left-0 right-0 z-40 py-4 md:py-5 pointer-events-none">
        <div className="container-main flex items-center justify-between gap-4">
          {/* Left: initials mark + fading full name */}
          <div className="flex items-center gap-3 pointer-events-auto">
            <button
              type="button"
              onClick={() => scrollToTarget(0)}
              aria-label="Scroll to top"
              className={`nav-mark ${scrolled ? "is-solid" : ""}`}
            >
              {PROFILE.initials}
            </button>
            <span
              className="text-sm font-medium tracking-tight text-[var(--ink)] transition-all duration-300 hidden sm:inline-block"
              style={{
                opacity: scrolled ? 0 : 1,
                transform: scrolled ? "translateX(-8px)" : "translateX(0)",
                pointerEvents: scrolled ? "none" : "auto",
              }}
            >
              {PROFILE.name}
            </span>
          </div>

          {/* Desktop center/right pill nav */}
          <nav
            aria-label="Primary navigation"
            className={`hidden md:flex pointer-events-auto nav-pill ${scrolled ? "is-glass" : ""}`}
          >
            <div ref={navListRef} className="relative flex items-center">
              <div
                aria-hidden="true"
                className="nav-indicator"
                style={{
                  left: pillStyle.left,
                  width: pillStyle.width,
                  opacity: pillStyle.opacity,
                }}
              />
              {NAV.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      linkRefs.current[item.id] = el;
                    }}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`relative z-10 px-4 py-2 text-[13px] font-medium rounded-full transition-colors duration-300 ${
                      isActive ? "text-white" : "text-[var(--ink-2)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Mobile Menu pill */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-overlay"
            className="md:hidden pointer-events-auto h-10 px-5 rounded-full bg-white/85 backdrop-blur-md text-xs font-medium uppercase tracking-wider text-[var(--ink)] shadow-[inset_0_0_0_1px_rgba(13,13,13,0.12)]"
          >
            Menu
          </button>
        </div>
      </header>

      {/* Mobile full-screen paper overlay */}
      <div
        id="mobile-nav-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`mobile-overlay md:hidden flex flex-col justify-between p-6 ${
          menuOpen ? "is-open" : ""
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-widest text-[var(--mute)]">
            Navigation
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="h-10 px-5 rounded-full bg-[var(--ink)] text-white text-xs font-medium uppercase tracking-wider"
          >
            Close
          </button>
        </div>

        <nav className="flex flex-col gap-4 my-auto" aria-label="Mobile links">
          {NAV.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              style={{ "--idx": idx } as React.CSSProperties}
              className="mobile-overlay-link flex items-baseline gap-4 text-left py-2 group"
            >
              <span className="font-mono text-xs text-[var(--mute)]">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="text-4xl font-bold tracking-tight text-[var(--ink)] group-hover:italic">
                {item.label}
              </span>
            </button>
          ))}
        </nav>

        <div className="flex items-center justify-between text-xs text-[var(--mute)] font-mono border-t border-[var(--line)] pt-4">
          <span>{PROFILE.name}</span>
          <span>{PROFILE.role}</span>
        </div>
      </div>
    </>
  );
}
