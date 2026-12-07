"use client";

import PixelMaple from "./pixel-maple";

const FALLING_LEAVES = [
  { left: "5%", delay: "0s", duration: "14s", size: "w-5 h-5", color: "#D97706" },
  { left: "16%", delay: "3.4s", duration: "16s", size: "w-4 h-4", color: "#EA580C" },
  { left: "28%", delay: "7.1s", duration: "13s", size: "w-5 h-5", color: "#B45309" },
  { left: "72%", delay: "1.8s", duration: "15s", size: "w-5 h-5", color: "#F59E0B" },
  { left: "84%", delay: "5.6s", duration: "14.5s", size: "w-4 h-4", color: "#C2410C" },
  { left: "94%", delay: "9.2s", duration: "12s", size: "w-5 h-5", color: "#EA580C" },
];

export default function CaveAutumnBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Pixel stone brick wall */}
      <div
        className="absolute inset-0 opacity-80"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='28' viewBox='0 0 56 28' shape-rendering='crispEdges'%3E%3Crect width='56' height='28' fill='%232A1D16'/%3E%3Crect x='0' y='0' width='28' height='14' fill='%233A2A20'/%3E%3Crect x='28' y='0' width='28' height='14' fill='%2333241B'/%3E%3Crect x='14' y='14' width='28' height='14' fill='%2337251B'/%3E%3Crect x='0' y='14' width='14' height='14' fill='%23312219'/%3E%3Crect x='42' y='14' width='14' height='14' fill='%23312219'/%3E%3Crect x='0' y='0' width='56' height='1' fill='%234A362A'/%3E%3Crect x='0' y='14' width='56' height='1' fill='%234A362A'/%3E%3Crect x='28' y='0' width='1' height='14' fill='%234A362A'/%3E%3Crect x='14' y='14' width='1' height='14' fill='%234A362A'/%3E%3Crect x='42' y='14' width='1' height='14' fill='%234A362A'/%3E%3C/svg%3E")`,
        }}
      />

      {FALLING_LEAVES.map((leaf, idx) => (
        <PixelMaple
          key={idx}
          color={leaf.color}
          className={`hidden sm:block absolute top-4 ${leaf.size} opacity-80 drop-shadow-[0_2px_3px_rgba(0,0,0,0.55)] animate-maple-fall`}
          style={{
            left: leaf.left,
            animationDelay: leaf.delay,
            animationDuration: leaf.duration,
          }}
        />
      ))}
    </div>
  );
}
