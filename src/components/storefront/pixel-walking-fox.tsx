"use client";

import React from "react";

export type FoxPose = "walk" | "idle" | "sit" | "hop";

/**
 * High-detail SVG pixel fox. Legs/tail animate on walk; sit/hop swap silhouette.
 */
export default function PixelWalkingFox({
  className = "",
  pose = "walk",
}: {
  className?: string;
  pose?: FoxPose;
}) {
  const walking = pose === "walk";
  const sitting = pose === "sit";
  const hopping = pose === "hop";

  return (
    <svg
      viewBox="0 0 32 24"
      shapeRendering="crispEdges"
      className={className}
      aria-label="Rubah pixel interaktif"
    >
      {/* Shadow */}
      <rect
        x={sitting ? 8 : 7}
        y={hopping ? 22 : 22}
        width={sitting ? 14 : 16}
        height="1"
        fill="#9A3412"
        opacity="0.45"
      />

      {/* === TAIL === */}
      <g className={walking || sitting ? "fox-tail" : undefined}>
        {sitting ? (
          <>
            <rect x="20" y="11" width="4" height="3" fill="#C2410C" />
            <rect x="22" y="9" width="5" height="4" fill="#EA580C" />
            <rect x="25" y="8" width="4" height="3" fill="#F97316" />
            <rect x="27" y="7" width="3" height="2" fill="#FFF7ED" />
            <rect x="28" y="6" width="2" height="2" fill="#FFEDD5" />
          </>
        ) : (
          <>
            <rect x="18" y="10" width="5" height="4" fill="#C2410C" />
            <rect x="21" y="9" width="5" height="4" fill="#EA580C" />
            <rect x="24" y="8" width="5" height="4" fill="#F97316" />
            <rect x="27" y="7" width="3" height="3" fill="#FED7AA" />
            <rect x="28" y="6" width="3" height="2" fill="#FFF7ED" />
            <rect x="22" y="11" width="3" height="2" fill="#9A3412" />
          </>
        )}
      </g>

      {/* === BODY === */}
      {sitting ? (
        <>
          <rect x="9" y="11" width="12" height="8" fill="#EA580C" />
          <rect x="10" y="10" width="10" height="2" fill="#F97316" />
          <rect x="10" y="13" width="5" height="5" fill="#FFF7ED" />
          <rect x="11" y="12" width="4" height="2" fill="#FFEDD5" />
          <rect x="15" y="16" width="5" height="2" fill="#C2410C" />
          <rect x="10" y="18" width="10" height="1" fill="#9A3412" />
          <rect x="11" y="17" width="3" height="2" fill="#1C1917" />
          <rect x="16" y="17" width="3" height="2" fill="#1C1917" />
        </>
      ) : (
        <>
          <rect x="10" y="8" width="10" height="1" fill="#7C2D12" />
          <rect x="9" y="9" width="11" height="5" fill="#F97316" />
          <rect x="10" y="9" width="8" height="2" fill="#EA580C" />
          <rect x="12" y="8" width="5" height="1" fill="#C2410C" />
          <rect x="8" y="11" width="4" height="3" fill="#FFF7ED" />
          <rect x="9" y="10" width="3" height="2" fill="#FFEDD5" />
          <rect x="12" y="13" width="7" height="1" fill="#FED7AA" />
          <rect x="14" y="10" width="3" height="2" fill="#FB923C" />
        </>
      )}

      {/* === HEAD (faces left) === */}
      <g transform={sitting ? "translate(0,2)" : undefined}>
        <rect x="6" y="1" width="2" height="4" fill="#EA580C" />
        <rect x="7" y="2" width="1" height="2" fill="#FDA4AF" />
        <rect x="6" y="1" width="1" height="1" fill="#1C1917" />
        <rect x="11" y="1" width="2" height="4" fill="#C2410C" />
        <rect x="11" y="2" width="1" height="2" fill="#FDA4AF" />
        <rect x="12" y="1" width="1" height="1" fill="#1C1917" />

        <rect x="5" y="4" width="8" height="6" fill="#F97316" />
        <rect x="6" y="3" width="6" height="2" fill="#EA580C" />
        <rect x="6" y="5" width="6" height="2" fill="#FB923C" />

        <rect x="1" y="6" width="5" height="3" fill="#F97316" />
        <rect x="2" y="8" width="6" height="2" fill="#FFF7ED" />
        <rect x="7" y="8" width="5" height="2" fill="#FFEDD5" />
        <rect x="3" y="7" width="3" height="1" fill="#FED7AA" />

        <rect x="1" y="6" width="1" height="1" fill="#1C1917" />
        <rect x="6" y="5" width="1" height="1" fill="#1C1917" />
        {pose === "idle" || sitting ? (
          <rect x="6" y="6" width="2" height="1" fill="#1C1917" />
        ) : null}
        <rect x="7" y="9" width="1" height="1" fill="#FB7185" />
        <rect x="4" y="9" width="1" height="1" fill="#FB7185" />
      </g>

      {/* === LEGS === */}
      {!sitting && (
        <>
          <g className={walking ? "fox-leg-a" : undefined}>
            <rect x="9" y={hopping ? 12 : 14} width="2" height={hopping ? 5 : 5} fill="#C2410C" />
            <rect x="9" y={hopping ? 16 : 18} width="2" height="1" fill="#1C1917" />
            <rect x="17" y={hopping ? 12 : 14} width="2" height={hopping ? 5 : 5} fill="#C2410C" />
            <rect x="17" y={hopping ? 16 : 18} width="2" height="1" fill="#1C1917" />
          </g>
          <g className={walking ? "fox-leg-b" : undefined}>
            <rect x="12" y={hopping ? 13 : 14} width="2" height="5" fill="#EA580C" />
            <rect x="12" y={hopping ? 17 : 18} width="2" height="1" fill="#431407" />
            <rect x="15" y={hopping ? 13 : 14} width="2" height="5" fill="#EA580C" />
            <rect x="15" y={hopping ? 17 : 18} width="2" height="1" fill="#431407" />
          </g>
        </>
      )}
    </svg>
  );
}
