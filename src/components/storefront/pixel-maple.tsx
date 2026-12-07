import type { CSSProperties } from "react";

export default function PixelMaple({
  className = "",
  color = "#D97706",
  style,
}: {
  className?: string;
  color?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="7" y="13" width="2" height="3" fill="#5C3A21" />
      <rect x="6" y="8" width="4" height="5" fill={color} />
      <rect x="4" y="6" width="8" height="4" fill={color} />
      <rect x="2" y="7" width="3" height="3" fill={color} />
      <rect x="11" y="7" width="3" height="3" fill={color} />
      <rect x="5" y="3" width="6" height="4" fill={color} />
      <rect x="7" y="1" width="2" height="3" fill={color} />
      <rect x="3" y="4" width="2" height="2" fill="#F59E0B" />
      <rect x="11" y="4" width="2" height="2" fill="#EA580C" />
    </svg>
  );
}
