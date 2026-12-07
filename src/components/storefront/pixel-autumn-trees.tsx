"use client";

import React from "react";

function Trunk({ x, y, h, w = 10 }: { x: number; y: number; h: number; w?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#78350F" />
      <rect x={x} y={y} width={2} height={h} fill="#431407" />
      <rect x={x + w - 2} y={y} width={2} height={h} fill="#92400E" />
      <rect x={x + 3} y={y + 6} width={2} height={4} fill="#431407" />
      <rect x={x + 5} y={y + 16} width={2} height={5} fill="#A16207" />
      <rect x={x + 2} y={y + 28} width={3} height={3} fill="#431407" />
      <rect x={x - 4} y={y + h - 6} width={6} height={4} fill="#78350F" />
      <rect x={x + w - 2} y={y + h - 8} width={7} height={4} fill="#92400E" />
      <rect x={x - 2} y={y + h - 2} width={w + 6} height={2} fill="#431407" />
    </g>
  );
}

/** Large maple — crimson / orange / gold clumps */
export function PixelMapleTree({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 128" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <Trunk x={42} y={62} h={66} w={12} />
      <rect x={34} y={78} width={10} height={5} fill="#78350F" />
      <rect x={52} y={70} width={12} height={5} fill="#92400E" />
      <rect x={54} y={66} width={4} height={8} fill="#78350F" />

      <rect x={18} y={28} width={60} height={40} fill="#C2410C" />
      <rect x={10} y={36} width={16} height={28} fill="#9A3412" />
      <rect x={70} y={34} width={16} height={30} fill="#DC2626" />
      <rect x={26} y={16} width={44} height={18} fill="#EA580C" />
      <rect x={34} y={10} width={28} height={10} fill="#F97316" />
      <rect x={40} y={6} width={16} height={8} fill="#FBBF24" />

      <rect x={28} y={30} width={14} height={12} fill="#F59E0B" />
      <rect x={50} y={38} width={16} height={12} fill="#F97316" />
      <rect x={38} y={46} width={12} height={10} fill="#B91C1C" />
      <rect x={58} y={22} width={10} height={8} fill="#FDE047" />
      <rect x={22} y={48} width={10} height={8} fill="#EA580C" />
      <rect x={64} y={50} width={12} height={8} fill="#F59E0B" />

      <rect x={16} y={24} width={6} height={6} fill="#DC2626" />
      <rect x={74} y={26} width={6} height={6} fill="#EA580C" />
      <rect x={36} y={4} width={4} height={4} fill="#FACC15" />
      <rect x={48} y={2} width={4} height={4} fill="#F97316" />
      <rect x={20} y={58} width={4} height={4} fill="#FBBF24" />
      <rect x={68} y={60} width={4} height={4} fill="#DC2626" />
    </svg>
  );
}

export function PixelGoldenTree({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 110" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <Trunk x={31} y={58} h={52} w={10} />
      <rect x={22} y={32} width={28} height={32} fill="#D97706" />
      <rect x={16} y={40} width={12} height={20} fill="#B45309" />
      <rect x={46} y={38} width={12} height={22} fill="#F59E0B" />
      <rect x={26} y={22} width={22} height={14} fill="#FBBF24" />
      <rect x={30} y={16} width={14} height={10} fill="#FDE047" />
      <rect x={32} y={12} width={8} height={6} fill="#FEF08A" />
      <rect x="28" y="42" width="10" height="8" fill="#FACC15" />
      <rect x="40" y="48" width="8" height="8" fill="#CA8A04" />
      <rect x="18" y="28" width="6" height="6" fill="#F59E0B" />
      <rect x="48" y="26" width="6" height="6" fill="#FDE047" />
    </svg>
  );
}

export function PixelCrimsonTree({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 96" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <Trunk x={27} y={52} h={44} w={9} />
      <rect x={14} y={28} width={36} height="28" fill="#B91C1C" />
      <rect x={8} y={34} width={12} height={18} fill="#7F1D1D" />
      <rect x={44} y={32} width={12} height={20} fill="#DC2626" />
      <rect x={20} y={18} width={24} height={14} fill="#EF4444" />
      <rect x={24} y={12} width={16} height={10} fill="#F87171" />
      <rect x="26" y="36" width="10" height="8" fill="#EA580C" />
      <rect x="38" y="40" width="8" height="8" fill="#991B1B" />
      <rect x="18" y="22" width="6" height="6" fill="#F97316" />
    </svg>
  );
}

export function PixelAmberSapling({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 64" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="17" y="36" width="6" height="28" fill="#78350F" />
      <rect x="16" y="36" width="2" height="28" fill="#431407" />
      <rect x="8" y="20" width="24" height="18" fill="#EA580C" />
      <rect x="12" y="12" width="16" height="12" fill="#F59E0B" />
      <rect x="14" y="8" width="12" height="8" fill="#FBBF24" />
      <rect x="6" y="24" width="6" height="8" fill="#C2410C" />
      <rect x="28" y="22" width="6" height="8" fill="#F97316" />
    </svg>
  );
}

export function PixelFlagHill({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 64" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="8" y="44" width="64" height="20" fill="#D97706" />
      <rect x="16" y="36" width="48" height="10" fill="#F59E0B" />
      <rect x="24" y="30" width="32" height="8" fill="#FBBF24" />
      <rect x="12" y="50" width="8" height="4" fill="#B45309" />
      <rect x="40" y="48" width="10" height="4" fill="#92400E" />
      <rect x="52" y="52" width="6" height="4" fill="#C2410C" />
      <rect x="38" y="8" width="3" height="28" fill="#44403C" />
      <rect x="41" y="8" width="18" height="10" fill="#EA580C" />
      <rect x="41" y="10" width="14" height="6" fill="#F97316" />
      <rect x="55" y="8" width="4" height="4" fill="#FBBF24" />
    </svg>
  );
}

export function PixelMushroom({
  className = "",
  tint = "red",
}: {
  className?: string;
  tint?: "red" | "amber";
}) {
  const cap = tint === "red" ? "#DC2626" : "#D97706";
  const capHi = tint === "red" ? "#F87171" : "#FBBF24";
  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="6" y="9" width="4" height="6" fill="#FFF7ED" />
      <rect x="5" y="12" width="6" height="2" fill="#FED7AA" />
      <rect x="2" y="5" width="12" height="5" fill={cap} />
      <rect x="4" y="3" width="8" height="3" fill={capHi} />
      <rect x="5" y="6" width="2" height="2" fill="#FFF7ED" />
      <rect x="9" y="7" width="2" height="2" fill="#FFF7ED" />
    </svg>
  );
}

export function PixelGrassTuft({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 10" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="2" y="4" width="2" height="6" fill="#CA8A04" />
      <rect x="5" y="2" width="2" height="8" fill="#F59E0B" />
      <rect x="8" y="5" width="2" height="5" fill="#D97706" />
      <rect x="5" y="0" width="2" height="3" fill="#FDE047" />
    </svg>
  );
}
