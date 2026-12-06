"use client";

import React from "react";

export interface BrandMeta {
  src: string;
  tint: string;
}

export const BRAND_MAP: Record<string, BrandMeta> = {
  csharp: { src: "/logos/csharp.svg", tint: "rgba(104, 33, 122, 0.14)" },
  c: { src: "/logos/c.svg", tint: "rgba(0, 89, 156, 0.14)" },
  python: { src: "/logos/python.svg", tint: "rgba(55, 118, 171, 0.14)" },
  javascript: { src: "/logos/javascript.svg", tint: "rgba(247, 223, 30, 0.18)" },
  dotnet: { src: "/logos/dotnet.svg", tint: "rgba(81, 43, 212, 0.14)" },
  react: { src: "/logos/react.svg", tint: "rgba(97, 218, 251, 0.18)" },
  html5: { src: "/logos/html5.svg", tint: "rgba(227, 79, 38, 0.14)" },
  css3: { src: "/logos/css3.svg", tint: "rgba(21, 114, 182, 0.14)" },
  bootstrap: { src: "/logos/bootstrap.svg", tint: "rgba(121, 82, 179, 0.14)" },
  tailwindcss: { src: "/logos/tailwindcss.svg", tint: "rgba(56, 189, 248, 0.16)" },
  sql: { src: "/logos/sql.svg", tint: "rgba(0, 120, 212, 0.14)" },
  visualstudio: { src: "/logos/visualstudio.svg", tint: "rgba(134, 95, 197, 0.14)" },
  vscode: { src: "/logos/vscode.svg", tint: "rgba(0, 122, 204, 0.14)" },
  github: { src: "/logos/github.svg", tint: "rgba(13, 13, 13, 0.1)" },
};

export const CONCEPT_MAP: Record<string, { label: string }> = {
  wpf: { label: "WPF" },
  mvvm: { label: "MVVM" },
};

export function isBrand(key: string): boolean {
  return key in BRAND_MAP;
}

function ConceptIcon({ logoKey, size }: { logoKey: string; size: number }) {
  if (logoKey === "wpf") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="8" y="10" width="48" height="44" rx="6" />
        <line x1="8" y1="22" x2="56" y2="22" />
        <circle cx="15" cy="16" r="1.5" fill="currentColor" stroke="none" />
        <circle cx="21" cy="16" r="1.5" fill="currentColor" stroke="none" />
        <rect x="16" y="30" width="14" height="16" rx="2" />
        <path d="M36 33h12M36 40h12M36 47h8" />
      </svg>
    );
  }

  // mvvm: three connected architectural layers
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="10" y="10" width="44" height="10" rx="3" />
      <rect x="10" y="27" width="44" height="10" rx="3" />
      <rect x="10" y="44" width="44" height="10" rx="3" />
      <path d="M24 20v7M40 27v-7M24 37v7M40 44v-7" />
    </svg>
  );
}

interface TechLogoProps {
  logoKey: string;
  name: string;
  size?: number;
  className?: string;
}

export function TechLogo({ logoKey, name, size = 24, className = "" }: TechLogoProps) {
  const brand = BRAND_MAP[logoKey];
  if (brand) {
    return (
      <img
        src={brand.src}
        alt={name}
        width={size}
        height={size}
        loading="lazy"
        decoding="async"
        className={className}
        style={{ width: size, height: size, objectFit: "contain" }}
      />
    );
  }

  return (
    <span
      className={`inline-flex items-center justify-center text-[var(--ink)] ${className}`}
      style={{ width: size, height: size }}
      aria-label={name}
    >
      <ConceptIcon logoKey={logoKey} size={size} />
    </span>
  );
}
