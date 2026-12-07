"use client";

import React from "react";

/**
 * Pixel Cat 1: Autumn Calico Cat — Pose Duduk Santai & Ekor Mengibas
 */
export function PixelCalicoCatSitting({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      className={className}
      aria-label="Kucing Calico Pixel sedang duduk"
    >
      {/* Tail (wags gently) */}
      <g className="fox-tail">
        <rect x="16" y="16" width="4" height="2" fill="#EA580C" />
        <rect x="19" y="14" width="2" height="3" fill="#78350F" />
        <rect x="19" y="12" width="2" height="2" fill="#FFF7ED" />
      </g>

      {/* Body (Sitting) */}
      <rect x="7" y="12" width="9" height="8" fill="#FFF7ED" />
      <rect x="6" y="14" width="1" height="5" fill="#1C1917" />
      <rect x="16" y="14" width="1" height="5" fill="#1C1917" />
      <rect x="7" y="20" width="9" height="1" fill="#1C1917" />
      {/* Calico Patches */}
      <rect x="12" y="13" width="4" height="4" fill="#F97316" />
      <rect x="8" y="16" width="3" height="3" fill="#78350F" />
      {/* Front Paws */}
      <rect x="8" y="19" width="2" height="1" fill="#FED7AA" />
      <rect x="12" y="19" width="2" height="1" fill="#FED7AA" />

      {/* Head */}
      <rect x="6" y="5" width="10" height="7" fill="#FFF7ED" />
      <rect x="5" y="6" width="1" height="5" fill="#1C1917" />
      <rect x="16" y="6" width="1" height="5" fill="#1C1917" />
      <rect x="6" y="12" width="10" height="1" fill="#1C1917" />
      {/* Ears */}
      <rect x="6" y="2" width="3" height="3" fill="#F97316" />
      <rect x="7" y="3" width="1" height="2" fill="#FDA4AF" />
      <rect x="13" y="2" width="3" height="3" fill="#78350F" />
      <rect x="14" y="3" width="1" height="2" fill="#FDA4AF" />
      <rect x="6" y="2" width="1" height="1" fill="#1C1917" />
      <rect x="15" y="2" width="1" height="1" fill="#1C1917" />

      {/* Face: Forehead patch, eyes, blush, nose */}
      <rect x="11" y="5" width="4" height="3" fill="#F97316" />
      <rect x="8" y="8" width="1" height="2" fill="#1C1917" />
      <rect x="13" y="8" width="1" height="2" fill="#1C1917" />
      <rect x="7" y="10" width="1" height="1" fill="#FDA4AF" />
      <rect x="14" y="10" width="1" height="1" fill="#FDA4AF" />
      <rect x="10" y="9" width="2" height="1" fill="#FB7185" />
    </svg>
  );
}

/**
 * Pixel Cat 2: Ginger Tabby Cat — Pose Tidur Meringkuk di Atas Batu Gua
 */
export function PixelGingerCatSleeping({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 20"
      shapeRendering="crispEdges"
      className={className}
      aria-label="Kucing Oranye Pixel sedang tidur meringkuk"
    >
      {/* Floating Pixel Zzz */}
      <g className="animate-pulse">
        <rect x="21" y="2" width="3" height="1" fill="#FBBF24" />
        <rect x="22" y="3" width="1" height="1" fill="#FBBF24" />
        <rect x="21" y="4" width="3" height="1" fill="#FBBF24" />
        <rect x="25" y="0" width="2" height="1" fill="#FDE047" />
        <rect x="25" y="1" width="2" height="1" fill="#FDE047" />
      </g>

      {/* Curled Body */}
      <rect x="6" y="10" width="15" height="6" fill="#F97316" />
      <rect x="8" y="9" width="11" height="1" fill="#EA580C" />
      <rect x="5" y="11" width="1" height="4" fill="#7C2D12" />
      <rect x="21" y="11" width="1" height="4" fill="#7C2D12" />
      <rect x="6" y="16" width="15" height="1" fill="#7C2D12" />

      {/* Tabby Stripes */}
      <rect x="11" y="10" width="2" height="3" fill="#C2410C" />
      <rect x="15" y="10" width="2" height="3" fill="#C2410C" />
      <rect x="19" y="11" width="2" height="2" fill="#C2410C" />

      {/* Curled Tail Wrapping Around */}
      <rect x="15" y="14" width="7" height="2" fill="#EA580C" />
      <rect x="20" y="14" width="3" height="2" fill="#FFF7ED" />

      {/* Head Resting on Paws */}
      <rect x="4" y="9" width="7" height="6" fill="#FB923C" />
      {/* Ears */}
      <rect x="4" y="7" width="2" height="2" fill="#EA580C" />
      <rect x="9" y="7" width="2" height="2" fill="#EA580C" />
      {/* Closed Peaceful Eyes */}
      <rect x="5" y="12" width="2" height="1" fill="#431407" />
      <rect x="8" y="12" width="2" height="1" fill="#431407" />
      {/* Snout & Paws */}
      <rect x="5" y="14" width="4" height="2" fill="#FFF7ED" />
      <rect x="3" y="15" width="3" height="1" fill="#FED7AA" />
    </svg>
  );
}
