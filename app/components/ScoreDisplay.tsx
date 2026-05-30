// app/components/ScoreDisplay.tsx
"use client";

interface ScoreDisplayProps {
  score: number;
}

export default function ScoreDisplay({ score }: ScoreDisplayProps) {
  return (
    <div className="border border-yellow-400 rounded-xl p-6 text-center shadow-[0_0_15px_rgba(255,215,0,0.1)] relative overflow-hidden bg-zinc-950">
      <div className="text-yellow-400/80 font-black italic text-sm mb-2 relative z-10">
        DRIVER DISK SCORE
      </div>
      <div className="text-5xl font-black text-yellow-400 relative z-10">
        {score}
      </div>
      <div className="absolute inset-0 z-0 opacity-10 bg-[linear-gradient(45deg,#27272a_25%,transparent_25%),linear-gradient(-45deg,#27272a_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#27272a_75%),linear-gradient(-45deg,transparent_75%,#27272a_75%)] bg-[length:10px_10px]"></div>
    </div>
  );
}