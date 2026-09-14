"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

const TARGET_TEXT = "/MAIN";
const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#$%&*<>";

const SCRAMBLE_DURATION = 2600; // ms of random-letter scrambling
const HOLD_DURATION = 1800; // ms holding the settled text
const EXIT_DURATION = 900; // ms fade to black before navigating
const TOTAL_DURATION = SCRAMBLE_DURATION + HOLD_DURATION;

type LetterState = {
  char: string;
  settled: boolean;
  rx: number;
  ry: number;
  rz: number;
};

function randomChar() {
  return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
}

function randomTilt() {
  return {
    rx: Math.random() * 60 - 30,
    ry: Math.random() * 60 - 30,
    rz: Math.random() * 20 - 10,
  };
}

export default function IntroExperience() {
  const router = useRouter();
  const [letters, setLetters] = useState<LetterState[]>(() =>
    TARGET_TEXT.split("").map((char) => ({
      char: char === " " ? " " : randomChar(),
      settled: false,
      ...randomTilt(),
    }))
  );
  const [progress, setProgress] = useState(0);
  const [showSubtitle, setShowSubtitle] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const hasNavigatedRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  const goToMain = useCallback(() => {
    if (hasNavigatedRef.current) return;
    hasNavigatedRef.current = true;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setIsExiting(true);
    window.setTimeout(() => {
      router.push("/main");
    }, EXIT_DURATION);
  }, [router]);

  useEffect(() => {
    router.prefetch("/main");

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      router.replace("/main");
      return;
    }

    const start = performance.now();
    const chars = TARGET_TEXT.split("");

    const tick = () => {
      const elapsed = performance.now() - start;
      const pct = Math.min(elapsed / TOTAL_DURATION, 1) * 100;
      setProgress(Math.round(pct));

      const perLetter = SCRAMBLE_DURATION / chars.length;
      setLetters(
        chars.map((char, i) => {
          if (char === " ")
            return { char: " ", settled: true, rx: 0, ry: 0, rz: 0 };
          const settleAt = i * perLetter * 0.6 + perLetter * 2;
          if (elapsed >= settleAt) {
            return { char, settled: true, rx: 0, ry: 0, rz: 0 };
          }
          return { char: randomChar(), settled: false, ...randomTilt() };
        })
      );

      if (elapsed >= SCRAMBLE_DURATION) setShowSubtitle(true);

      if (elapsed >= TOTAL_DURATION) {
        goToMain();
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [goToMain, router]);

  return (
    <div className="relative flex h-dvh w-full items-center justify-center overflow-hidden bg-ink">
      <div className="pointer-events-none absolute inset-0 opacity-40">
        {Array.from({ length: 60 }).map((_, i) => (
          <span
            key={i}
            className="absolute block h-[2px] w-[2px] rounded-full bg-amber"
            style={{
              top: `${(i * 37) % 100}%`,
              left: `${(i * 53) % 100}%`,
              opacity: 0.2 + ((i * 13) % 60) / 100,
              animation: `twinkle ${2 + (i % 5)}s ease-in-out ${
                i * 0.07
              }s infinite`,
            }}
          />
        ))}
      </div>

      <div
        className="flex select-none gap-2 sm:gap-4"
        style={{ perspective: "800px" }}
      >
        {letters.map((letter, i) => (
          <span
            key={i}
            className={`font-display text-6xl font-bold sm:text-8xl ${
              letter.settled ? "text-paper" : "text-muted-dark"
            }`}
            style={{
              display: "inline-block",
              transformStyle: "preserve-3d",
              transform: letter.settled
                ? "rotateX(0deg) rotateY(0deg) rotateZ(0deg)"
                : `rotateX(${letter.rx}deg) rotateY(${letter.ry}deg) rotateZ(${letter.rz}deg)`,
              transition: letter.settled
                ? "transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1), color 0.4s ease"
                : "none",
              textShadow: letter.settled
                ? "0 0 24px rgba(242,167,59,0.35)"
                : "none",
            }}
          >
            {letter.char === " " ? "\u00A0" : letter.char}
          </span>
        ))}
      </div>

      <div
        className={`pointer-events-none absolute inset-x-0 top-[64%] flex justify-center transition-opacity duration-700 ${
          showSubtitle ? "opacity-100" : "opacity-0"
        }`}
      >
        <p className="font-mono text-[11px] tracking-[0.3em] text-muted-dark sm:text-xs">
          WEB DEVELOPER PORTFOLIO
        </p>
      </div>

      <button
        type="button"
        onClick={goToMain}
        className="absolute right-5 top-5 z-10 font-mono text-[11px] tracking-widest text-muted-dark transition-colors hover:text-paper sm:right-8 sm:top-8"
      >
        SKIP
      </button>

      <div className="absolute inset-x-5 bottom-6 z-10 flex items-center gap-4 sm:inset-x-8 sm:bottom-8">
        <span className="font-mono text-[11px] tabular-nums text-muted-dark">
          {String(progress).padStart(3, "0")}%
        </span>
        <div className="h-px flex-1 bg-line-dark">
          <div className="h-px bg-amber" style={{ width: `${progress}%` }} />
        </div>
        <span className="hidden font-mono text-[11px] tracking-widest text-muted-dark sm:inline">
          LOADING PORTFOLIO
        </span>
      </div>

      <div
        className={`pointer-events-none absolute inset-0 z-20 bg-ink transition-opacity ${
          isExiting ? "opacity-100" : "opacity-0"
        }`}
        style={{ transitionDuration: `${EXIT_DURATION}ms` }}
      />

      <style jsx>{`
        @keyframes twinkle {
          0%,
          100% {
            opacity: 0.15;
            transform: scale(1);
          }
          50% {
            opacity: 0.6;
            transform: scale(1.6);
          }
        }
      `}</style>
    </div>
  );
}
