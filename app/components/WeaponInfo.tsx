// app/components/WeaponInfo.tsx
"use client";

import { WEAPON_MAP } from "../zzz/constants";

interface WeaponInfoProps {
  weapon: any;
}

export default function WeaponInfo({ weapon }: WeaponInfoProps) {
  if (!weapon) return null;

  const id = String(weapon.Id || weapon.id || "");
  const name = WEAPON_MAP[id] || `音動機 (ID: ${id})`;
  const level = weapon.Level || weapon.level || "??";
  const breakLevel = weapon.BreakLevel || weapon.breakLevel || 1; // 凸数

  return (
    <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800 text-white w-full">
      <p className="text-zinc-500 text-[10px] uppercase font-bold mb-1">Equipped W-Engine</p>
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-bold text-zinc-200">
          {name}
        </h3>
        <div className="flex gap-2 text-xs font-mono">
          <span className="bg-zinc-800 px-2 py-1 rounded text-zinc-400">
            ★{breakLevel}
          </span>
          <span className="bg-zinc-800 px-2 py-1 rounded text-zinc-300">
            Lv.{level}
          </span>
        </div>
      </div>
    </div>
  );
}