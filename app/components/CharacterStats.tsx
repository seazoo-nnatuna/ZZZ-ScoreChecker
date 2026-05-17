// app/components/CharacterStats.tsx
"use client";

interface CharacterStatsProps {
  finalStats: { hp: string; atk: string; def: string };
}

export default function CharacterStats({ finalStats }: CharacterStatsProps) {
  return (
    <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800 text-white space-y-2 w-full">
      <h3 className="text-xs font-bold text-yellow-400 uppercase border-b border-zinc-800 pb-2">
        📊 エージェントステータス（最終実数）
      </h3>
      <div className="grid grid-cols-3 gap-4 pt-2 text-sm font-mono text-center">
        <div className="bg-zinc-950 p-2 rounded border border-zinc-800">
          <p className="text-zinc-500 text-[10px] uppercase font-bold mb-0.5">HP</p>
          <p className="text-white font-black text-base">{finalStats.hp}</p>
        </div>
        <div className="bg-zinc-950 p-2 rounded border border-zinc-800">
          <p className="text-zinc-500 text-[10px] uppercase font-bold mb-0.5">攻撃力</p>
          <p className="text-white font-black text-base">{finalStats.atk}</p>
        </div>
        <div className="bg-zinc-950 p-2 rounded border border-zinc-800">
          <p className="text-zinc-500 text-[10px] uppercase font-bold mb-0.5">防御力</p>
          <p className="text-white font-black text-base">{finalStats.def}</p>
        </div>
      </div>
    </div>
  );
}