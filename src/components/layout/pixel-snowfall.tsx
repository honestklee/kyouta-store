"use client";

export default function PixelSnowfall() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-10">
      {Array.from({ length: 10 }).map((_, i) => (
        <div key={i} className="snowflake" />
      ))}
    </div>
  );
}
