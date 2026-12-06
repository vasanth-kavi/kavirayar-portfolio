"use client";

import React from "react";

interface SectionHeaderProps {
  index: string;
  label: string;
  titlePrefix: string;
  titleAccent: string;
}

export function SectionHeader({
  index,
  label,
  titlePrefix,
  titleAccent,
}: SectionHeaderProps) {
  return (
    <div className="mb-12 md:mb-16">
      <div className="section-tag rv" style={{ "--i": 0 } as React.CSSProperties}>
        <span>{index}</span>
        <span aria-hidden="true">—</span>
        <span>{label}</span>
      </div>
      <h2 className="section-heading rv" style={{ "--i": 1 } as React.CSSProperties}>
        {titlePrefix}{" "}
        <span className="accent-serif">{titleAccent}</span>
      </h2>
    </div>
  );
}
