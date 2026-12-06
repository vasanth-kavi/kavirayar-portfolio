"use client";

import React, { useEffect, useRef, useState } from "react";
import { PROFILE } from "@/lib/data";
import { scrollToTarget } from "@/lib/scroll";

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [soundOn, setSoundOn] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const userMutedRef = useRef(false);
  const heroVisibleRef = useRef(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let unlocked = false;

    const tryPlayWithSound = async () => {
      try {
        video.muted = false;
        await video.play();
        setSoundOn(true);
        setAutoplayBlocked(false);
        unlocked = true;
      } catch {
        // Browser blocked unmuted autoplay; fall back to muted
        setAutoplayBlocked(true);
        setSoundOn(false);
        video.muted = true;
        try {
          await video.play();
        } catch {
          // Even muted autoplay blocked
        }
      }
    };

    tryPlayWithSound();

    const unlockSound = () => {
      if (unlocked || userMutedRef.current) return;
      unlocked = true;
      if (!video) return;
      video.muted = false;
      video
        .play()
        .then(() => {
          setSoundOn(true);
          setAutoplayBlocked(false);
        })
        .catch(() => {
          setAutoplayBlocked(true);
        });
    };

    window.addEventListener("pointerdown", unlockSound, { passive: true });
    window.addEventListener("keydown", unlockSound, { passive: true });
    window.addEventListener("touchend", unlockSound, { passive: true });

    // Pause when < 35% of hero is visible, resume when >= 35%
    const section = sectionRef.current;
    let observer: IntersectionObserver | null = null;
    if (section) {
      observer = new IntersectionObserver(
        ([entry]) => {
          const visible = entry.intersectionRatio >= 0.35;
          heroVisibleRef.current = visible;
          if (!video) return;
          if (!visible) {
            video.pause();
          } else {
            video.play().catch(() => {});
          }
        },
        { threshold: [0, 0.35, 0.5] }
      );
      observer.observe(section);
    }

    return () => {
      window.removeEventListener("pointerdown", unlockSound);
      window.removeEventListener("keydown", unlockSound);
      window.removeEventListener("touchend", unlockSound);
      observer?.disconnect();
    };
  }, []);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.muted || video.paused) {
      userMutedRef.current = false;
      video.muted = false;
      video
        .play()
        .then(() => {
          setSoundOn(true);
          setAutoplayBlocked(false);
        })
        .catch(() => {});
    } else {
      userMutedRef.current = true;
      video.muted = true;
      setSoundOn(false);
      setAutoplayBlocked(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden pt-20 pb-8 md:pb-12"
    >
      <style>{`
        .hero-ghost {
          position: absolute;
          left: 50%;
          top: 46%;
          transform: translate(-50%, -50%);
          font-family: var(--font-sans), sans-serif;
          font-weight: 800;
          font-size: clamp(4.5rem, 17vw, 17rem);
          letter-spacing: -0.055em;
          line-height: 0.9;
          color: transparent;
          -webkit-text-stroke: 1.5px rgba(13, 13, 13, 0.11);
          white-space: nowrap;
          user-select: none;
          pointer-events: none;
          z-index: 0;
        }
        .hero-video-wrap {
          position: relative;
          height: 58svh;
          aspect-ratio: 768 / 960;
          margin-inline: auto;
          mix-blend-mode: multiply;
        }
        @media (min-width: 768px) {
          .hero-video-wrap {
            height: min(86svh, 940px);
          }
        }
        .hero-video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          pointer-events: none;
        }
        @keyframes sound-ping {
          0% {
            transform: scale(1);
            opacity: 0.55;
          }
          100% {
            transform: scale(1.65);
            opacity: 0;
          }
        }
        .sound-ping-ring {
          position: absolute;
          inset: 0;
          border-radius: 9999px;
          border: 1.5px solid var(--ink);
          animation: sound-ping 1.8s var(--ease) infinite;
          pointer-events: none;
        }
      `}</style>

      {/* Giant outlined ghost word behind person */}
      <div aria-hidden="true" className="hero-ghost">
        {PROFILE.firstName}
      </div>

      {/* Centered looping intro video */}
      <div className="container-main relative flex-1 flex items-end justify-center">
        <div className="hero-video-wrap">
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            preload="auto"
            aria-label={`${PROFILE.name} self-introduction video`}
            className="hero-video"
          >
            <source src="/hero/hero.webm" type="video/webm" />
            <source src="/hero/hero.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Icon-only round sound button (46px, solid ink) - outside multiply container */}
        <div className="absolute bottom-24 right-4 md:bottom-28 md:right-12 z-30">
          <div className="relative w-[46px] h-[46px]">
            {autoplayBlocked && !soundOn && (
              <span aria-hidden="true" className="sound-ping-ring" />
            )}
            <button
              type="button"
              onClick={toggleSound}
              aria-label={soundOn ? "Mute introduction audio" : "Play introduction audio"}
              className="relative w-[46px] h-[46px] rounded-full bg-[var(--ink)] text-white flex items-center justify-center shadow-lg transition-transform duration-300 hover:scale-105"
            >
              {soundOn ? (
            // Sound ON - Volume icon
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </svg>
              ) : (
            // Sound OFF - Muted icon
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <line x1="22" y1="9" x2="16" y2="15" />
              <line x1="16" y1="9" x2="22" y2="15" />
            </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom bar: role heading + CTAs */}
      <div className="container-main relative z-20 mt-4 md:-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--mute)] mb-2">
              {PROFILE.name}
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.045em] leading-none text-[var(--ink)]">
              {PROFILE.role}.
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToTarget("#work")}
              className="btn-pill btn-primary"
            >
              Explore work
            </button>
            <button
              type="button"
              onClick={() => scrollToTarget("#contact")}
              className="btn-pill btn-secondary"
            >
              Let&apos;s talk
            </button>
            <a
              href={PROFILE.resumePath}
              download="Kavirayar_Sasikumar_Resume.pdf"
              className="btn-pill btn-secondary"
            >
              Résumé ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
