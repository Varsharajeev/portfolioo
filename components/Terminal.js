"use client";

import { useEffect, useState } from "react";

const lines = [
  { prompt: "whoami", output: "varsha_rajeev" },
  { prompt: "cat role.txt", output: "Full Stack Developer & AI Enthusiast" },
  { prompt: "status --check", output: "open_to_opportunities ✓" },
];

export default function Terminal() {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [showOutput, setShowOutput] = useState([false, false, false]);

  useEffect(() => {
    if (lineIndex >= lines.length) return;

    const current = lines[lineIndex].prompt;

    if (charIndex < current.length) {
      const t = setTimeout(() => setCharIndex((c) => c + 1), 50);
      return () => clearTimeout(t);
    }

    const revealTimer = setTimeout(() => {
      setShowOutput((prev) => {
        const next = [...prev];
        next[lineIndex] = true;
        return next;
      });
    }, 200);

    const nextLineTimer = setTimeout(() => {
      setLineIndex((i) => i + 1);
      setCharIndex(0);
    }, 800);

    return () => {
      clearTimeout(revealTimer);
      clearTimeout(nextLineTimer);
    };
  }, [charIndex, lineIndex]);

  return (
    <div className="relative w-full max-w-xl mx-auto rounded-2xl border border-white/15 bg-[#121218] p-5 shadow-2xl shadow-black/80 font-mono text-sm text-white">
      {/* Window Controls Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-[#FF2E4D]" />
          <span className="h-3 w-3 rounded-full bg-[#E2FF00]" />
          <span className="h-3 w-3 rounded-full bg-[#00F59B]" />
        </div>
        <span className="text-xs text-neutral-400 font-semibold tracking-wider">
          varsha@dev-terminal:~
        </span>
        <div className="w-12" />
      </div>

      {/* Terminal Content */}
      <div className="min-h-[140px] space-y-3">
        {lines.map((line, i) => {
          if (i > lineIndex) return null;
          const text = i === lineIndex ? line.prompt.slice(0, charIndex) : line.prompt;
          return (
            <div key={line.prompt} className="space-y-1">
              <div className="flex items-center gap-2 text-neutral-300">
                <span className="text-[#00F59B] font-bold">varsha@dev:~$</span>
                <span>
                  {text}
                  {i === lineIndex && charIndex < line.prompt.length && (
                    <span className="inline-block w-2 h-4 bg-[#E2FF00] ml-1 animate-pulse" />
                  )}
                </span>
              </div>
              {showOutput[i] && (
                <div className="pl-6 text-[#00F59B] font-semibold">
                  {line.output}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
