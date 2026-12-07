"use client";

import React from "react";

const LEAVES = [
  { left: "4%", top: "12%", color: "#F97316", delay: "0s", size: 18 },
  { left: "11%", top: "48%", color: "#F59E0B", delay: "1.2s", size: 14 },
  { left: "7%", top: "78%", color: "#DC2626", delay: "2.1s", size: 16 },
  { left: "92%", top: "16%", color: "#EA580C", delay: "0.6s", size: 18 },
  { left: "88%", top: "52%", color: "#FBBF24", delay: "1.8s", size: 14 },
  { left: "94%", top: "82%", color: "#DC2626", delay: "0.9s", size: 16 },
];

export default function AutumnLeaves() {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0 opacity-75 dark:opacity-60"
      aria-hidden="true"
    >
      {LEAVES.map((leaf, idx) => (
        <svg
          key={idx}
          width={leaf.size}
          height={leaf.size}
          viewBox="0 0 12 12"
          shapeRendering="crispEdges"
          className="hidden lg:block absolute animate-float-slow"
          style={{
            left: leaf.left,
            top: leaf.top,
            animationDelay: leaf.delay,
          }}
        >
          {/* Pixel Maple Leaf */}
          <rect x="5" y="1" width="2" height="2" fill={leaf.color} />
          <rect x="2" y="3" width="8" height="2" fill={leaf.color} />
          <rect x="1" y="5" width="10" height="2" fill={leaf.color} />
          <rect x="3" y="7" width="6" height="2" fill={leaf.color} />
          <rect x="5" y="9" width="2" height="2" fill="#78350F" />
        </svg>
      ))}
    </div>
  );
}
