"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import PixelWalkingFox, { type FoxPose } from "./pixel-walking-fox";
import {
  PixelAmberSapling,
  PixelCrimsonTree,
  PixelFlagHill,
  PixelGoldenTree,
  PixelGrassTuft,
  PixelMapleTree,
  PixelMushroom,
} from "./pixel-autumn-trees";

const SPEECH = ["Halo!", "Ayo top-up~", "Nyam~", "Kejar aku!", "Kyouta!"];

type TreeId = "maple-l" | "gold-l" | "crimson-l" | "sapling-l" | "gold-r" | "maple-r" | "crimson-r";

const treeBtn =
  "absolute origin-bottom bg-transparent p-0 border-0 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-brand-400 rounded-sm";

export default function AutumnPixelScene() {
  const trackRef = useRef<HTMLDivElement>(null);
  const foxX = useRef(72);
  const dir = useRef(-1);
  const targetX = useRef<number | null>(null);
  const poseRef = useRef<FoxPose>("walk");
  const followUntil = useRef(0);
  const sitUntil = useRef(0);
  const hopUntil = useRef(0);
  const raf = useRef<number>(0);

  const [x, setX] = useState(72);
  const [facing, setFacing] = useState<"left" | "right">("left");
  const [pose, setPose] = useState<FoxPose>("walk");
  const [speech, setSpeech] = useState<string | null>(null);
  const [hearts, setHearts] = useState(0);
  const [rustle, setRustle] = useState<Partial<Record<TreeId, boolean>>>({});
  const [falling, setFalling] = useState<{ id: number; left: string; delay: number }[]>([]);

  const setPoseBoth = (next: FoxPose) => {
    poseRef.current = next;
    setPose(next);
  };

  useEffect(() => {
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(32, now - last) / 1000;
      last = now;

      if (now < hopUntil.current) {
        raf.current = requestAnimationFrame(tick);
        return;
      }
      if (now < sitUntil.current) {
        if (poseRef.current !== "sit") setPoseBoth("sit");
        raf.current = requestAnimationFrame(tick);
        return;
      }

      const following = now < followUntil.current && targetX.current != null;
      const goal = following ? targetX.current! : null;
      const speed = following ? 22 : 7.5;

      if (goal == null) {
        foxX.current += dir.current * speed * dt;
        if (foxX.current <= 10) {
          foxX.current = 10;
          dir.current = 1;
        } else if (foxX.current >= 86) {
          foxX.current = 86;
          dir.current = -1;
        }
        if (poseRef.current !== "walk") setPoseBoth("walk");
      } else {
        const delta = goal - foxX.current;
        if (Math.abs(delta) < 1.2) {
          foxX.current = goal;
          if (poseRef.current !== "idle") setPoseBoth("idle");
        } else {
          dir.current = delta > 0 ? 1 : -1;
          foxX.current += dir.current * speed * dt;
          if (poseRef.current !== "walk") setPoseBoth("walk");
        }
      }

      setFacing(dir.current < 0 ? "left" : "right");
      setX(foxX.current);
      raf.current = requestAnimationFrame(tick);
    };

    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, []);

  const pointerToPercent = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return 50;
    const rect = el.getBoundingClientRect();
    return Math.min(88, Math.max(8, ((clientX - rect.left) / rect.width) * 100));
  };

  const onMove = (e: React.PointerEvent) => {
    targetX.current = pointerToPercent(e.clientX);
    followUntil.current = performance.now() + 2600;
    sitUntil.current = 0;
    if (poseRef.current === "sit") setPoseBoth("walk");
  };

  const onFoxClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    hopUntil.current = performance.now() + 480;
    setPoseBoth("hop");
    setHearts((n) => n + 1);
    setSpeech(SPEECH[Math.floor(Math.random() * SPEECH.length)]);
    window.setTimeout(() => {
      setPoseBoth("walk");
      setSpeech(null);
    }, 900);
  };

  const onFoxDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    sitUntil.current = performance.now() + 3200;
    followUntil.current = 0;
    setPoseBoth("sit");
    setSpeech("Zzz");
    window.setTimeout(() => setSpeech(null), 2800);
  };

  const shakeTree = useCallback((id: TreeId, left: string) => {
    setRustle((prev) => ({ ...prev, [id]: true }));
    window.setTimeout(() => setRustle((prev) => ({ ...prev, [id]: false })), 700);
    const batch = Array.from({ length: 6 }, (_, i) => ({
      id: Date.now() + i,
      left,
      delay: i * 70,
    }));
    setFalling((prev) => [...prev.slice(-12), ...batch]);
    window.setTimeout(() => {
      setFalling((prev) => prev.filter((p) => !batch.some((b) => b.id === p.id)));
    }, 1800);
  }, []);

  return (
    <div
      ref={trackRef}
      className="relative select-none [image-rendering:pixelated] -mt-8 sm:-mt-12"
      onPointerMove={onMove}
    >
      <div className="relative h-[150px] sm:h-[180px] md:h-[210px]">
        <button
          type="button"
          className={`${treeBtn} hidden sm:block left-0 bottom-0 w-[110px] md:w-[150px] lg:w-[170px] ${
            rustle["maple-l"] ? "animate-tree-rustle" : "hover:-translate-y-0.5"
          }`}
          onClick={() => shakeTree("maple-l", "8%")}
          aria-label="Goyang pohon maple kiri"
        >
          <PixelMapleTree className="w-full h-auto drop-shadow-[3px_5px_0_rgba(67,20,7,0.16)]" />
        </button>
        <button
          type="button"
          className={`${treeBtn} hidden md:block left-[13%] bottom-0 w-[90px] lg:w-[110px] ${
            rustle["gold-l"] ? "animate-tree-rustle" : "hover:-translate-y-0.5"
          }`}
          onClick={() => shakeTree("gold-l", "18%")}
          aria-label="Goyang pohon emas"
        >
          <PixelGoldenTree className="w-full h-auto" />
        </button>
        <button
          type="button"
          className={`${treeBtn} hidden lg:block left-[23%] bottom-0 w-[72px] ${
            rustle["crimson-l"] ? "animate-tree-rustle" : "hover:-translate-y-0.5"
          }`}
          onClick={() => shakeTree("crimson-l", "26%")}
          aria-label="Goyang pohon merah"
        >
          <PixelCrimsonTree className="w-full h-auto" />
        </button>
        <button
          type="button"
          className={`${treeBtn} hidden sm:block left-[31%] bottom-0 w-[48px] ${
            rustle["sapling-l"] ? "animate-tree-rustle" : "hover:-translate-y-0.5"
          }`}
          onClick={() => shakeTree("sapling-l", "34%")}
          aria-label="Goyang pohon kecil"
        >
          <PixelAmberSapling className="w-full h-auto" />
        </button>

        <div className="hidden md:block absolute right-[26%] bottom-0 w-[100px] pointer-events-none">
          <PixelFlagHill className="w-full h-auto" />
        </div>

        <button
          type="button"
          className={`${treeBtn} hidden lg:block right-[34%] bottom-0 w-[68px] ${
            rustle["crimson-r"] ? "animate-tree-rustle" : "hover:-translate-y-0.5"
          }`}
          onClick={() => shakeTree("crimson-r", "64%")}
          aria-label="Goyang pohon merah kanan"
        >
          <PixelCrimsonTree className="w-full h-auto" />
        </button>
        <button
          type="button"
          className={`${treeBtn} hidden md:block right-[16%] bottom-0 w-[88px] lg:w-[108px] ${
            rustle["gold-r"] ? "animate-tree-rustle" : "hover:-translate-y-0.5"
          }`}
          onClick={() => shakeTree("gold-r", "80%")}
          aria-label="Goyang pohon emas kanan"
        >
          <PixelGoldenTree className="w-full h-auto" />
        </button>
        <button
          type="button"
          className={`${treeBtn} hidden sm:block right-0 bottom-0 w-[120px] md:w-[160px] lg:w-[180px] ${
            rustle["maple-r"] ? "animate-tree-rustle" : "hover:-translate-y-0.5"
          }`}
          onClick={() => shakeTree("maple-r", "92%")}
          aria-label="Goyang pohon maple kanan"
        >
          <PixelMapleTree className="w-full h-auto drop-shadow-[-3px_5px_0_rgba(67,20,7,0.16)]" />
        </button>

        <PixelGrassTuft className="pointer-events-none absolute left-[11%] bottom-0 w-5 h-4" />
        <PixelGrassTuft className="pointer-events-none absolute left-[46%] bottom-0 w-4 h-3" />
        <PixelGrassTuft className="pointer-events-none absolute right-[21%] bottom-0 w-5 h-4" />
        <PixelMushroom className="pointer-events-none absolute left-[38%] bottom-0 w-6 h-6" tint="red" />
        <PixelMushroom className="pointer-events-none absolute right-[40%] bottom-0 w-5 h-5" tint="amber" />

        {falling.map((leaf) => (
          <span
            key={leaf.id}
            className="pointer-events-none absolute bottom-10 w-2.5 h-2.5 bg-[#EA580C] shadow-[2px_0_0_#FBBF24] animate-leaf-drop"
            style={{ left: leaf.left, animationDelay: `${leaf.delay}ms` }}
          />
        ))}

        <button
          type="button"
          onClick={onFoxClick}
          onDoubleClick={onFoxDoubleClick}
          className={`${treeBtn} z-20 w-[76px] h-[56px] sm:w-[92px] sm:h-[68px] drop-shadow-[0_3px_0_rgba(67,20,7,0.35)] ${
            pose === "hop" ? "animate-fox-hop" : ""
          }`}
          style={{
            left: `${x}%`,
            bottom: 0,
            transform: `translateX(-50%) scaleX(${facing === "left" ? 1 : -1})`,
          }}
          aria-label="Rubah pixel. Klik untuk lompat, dobel-klik untuk duduk."
          title="Klik: lompat · Dobel-klik: duduk · Gerakkan mouse: ikuti"
        >
          <PixelWalkingFox pose={pose} className="w-full h-full" />
          {speech && (
            <span
              className="absolute -top-7 left-1/2 whitespace-nowrap px-2 py-0.5 bg-white dark:bg-autumn-850 border-2 border-stone-900 dark:border-orange-300 rounded-lg font-pixel text-[8px] text-brand-600 dark:text-brand-400"
              style={{ transform: `translateX(-50%) scaleX(${facing === "right" ? -1 : 1})` }}
            >
              {speech}
            </span>
          )}
          {hearts > 0 && (
            <span
              key={hearts}
              className="pointer-events-none absolute -top-3 left-1/2 font-pixel text-pink-500 animate-heart-pop"
              style={{ transform: `scaleX(${facing === "right" ? -1 : 1})` }}
            >
              ♥
            </span>
          )}
        </button>
      </div>

      {/* Stepped autumn ground — tiled so pixels stay crisp */}
      <div
        className="relative z-10 h-10 sm:h-11"
        style={{
          imageRendering: "pixelated",
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='44' viewBox='0 0 160 44' shape-rendering='crispEdges'%3E%3Crect width='160' height='44' fill='%23C2410C'/%3E%3Crect y='32' width='160' height='12' fill='%239A3412'/%3E%3Crect x='0' y='20' width='32' height='24' fill='%23F97316'/%3E%3Crect x='32' y='12' width='32' height='32' fill='%23FB923C'/%3E%3Crect x='64' y='4' width='32' height='40' fill='%23F97316'/%3E%3Crect x='96' y='14' width='32' height='30' fill='%23FB923C'/%3E%3Crect x='128' y='8' width='32' height='36' fill='%23F97316'/%3E%3Crect x='0' y='20' width='32' height='3' fill='%23FDBA74'/%3E%3Crect x='32' y='12' width='32' height='3' fill='%23FDE68A'/%3E%3Crect x='64' y='4' width='32' height='3' fill='%23FDBA74'/%3E%3Crect x='96' y='14' width='32' height='3' fill='%23FDE68A'/%3E%3Crect x='128' y='8' width='32' height='3' fill='%23FDBA74'/%3E%3Crect x='8' y='26' width='3' height='3' fill='%23C2410C'/%3E%3Crect x='22' y='30' width='2' height='2' fill='%23EA580C'/%3E%3Crect x='40' y='20' width='3' height='3' fill='%23EA580C'/%3E%3Crect x='54' y='24' width='2' height='2' fill='%23C2410C'/%3E%3Crect x='72' y='14' width='3' height='3' fill='%23C2410C'/%3E%3Crect x='86' y='22' width='2' height='2' fill='%23FDBA74'/%3E%3Crect x='104' y='22' width='3' height='3' fill='%23C2410C'/%3E%3Crect x='118' y='28' width='2' height='2' fill='%237C2D12'/%3E%3Crect x='136' y='18' width='3' height='3' fill='%23C2410C'/%3E%3Crect x='150' y='26' width='2' height='2' fill='%23FDBA74'/%3E%3Crect x='16' y='36' width='4' height='2' fill='%237C2D12'/%3E%3Crect x='80' y='36' width='4' height='2' fill='%237C2D12'/%3E%3Crect x='130' y='38' width='3' height='2' fill='%23431407'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat-x",
          backgroundSize: "160px 100%",
        }}
        aria-hidden="true"
      />
    </div>
  );
}
