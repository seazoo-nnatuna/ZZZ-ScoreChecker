// app/components/WeaponInfo.tsx
"use client";

import Image from "next/image";
import { WEAPON_MAP } from "../zzz/constants";

interface WeaponInfoProps {
  weapon: any;
}

export default function WeaponInfo({ weapon }: WeaponInfoProps) {
  if (!weapon) return null;

  const weaponId = String(weapon.Id || weapon.id || "");
  const weaponObj = WEAPON_MAP[weaponId];
  if (!weaponObj) return null;

  const level = weapon.Level || weapon.level || 60;
  const breakLevel = weapon.BreakLevel || weapon.breakLevel || 1; // 凸数

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      
      {/* 🌟 左側：音動機の画像と名前エリア */}
      <div className="relative bg-zinc-900 min-h-[130px] rounded-xl border border-zinc-800 p-4 flex items-center gap-4 shadow-inner group overflow-hidden">
        {/* 背景の装飾（うっすらグラデーション） */}
        <div className="absolute inset-0 bg-gradient-to-tr from-zinc-800/40 to-transparent z-0"></div>
        
        {/* 音動機アイコン */}
        {weaponObj.iconUrl && (
          <div className="relative w-20 h-20 shrink-0 z-10 bg-zinc-950 rounded-lg border border-zinc-700/50 p-1">
            <Image
              src={weaponObj.iconUrl}
              alt={weaponObj.name}
              fill
              className="object-contain drop-shadow-xl transition-transform duration-300 group-hover:scale-110"
              sizes="80px"
            />
          </div>
        )}
        
        {/* タイトルとレベルバッジ */}
        <div className="z-10 flex flex-col justify-center">
          <div className="text-[10px] text-zinc-400 font-bold mb-1 tracking-widest uppercase">
            EQUIPPED W-ENGINE
          </div>
          <h3 className="font-black text-yellow-400 text-base leading-tight mb-2 drop-shadow-sm">
            {weaponObj.name}
          </h3>
          <div className="flex gap-2 text-[10px] font-bold text-zinc-300">
            <span className="bg-zinc-800/80 px-2 py-0.5 rounded border border-zinc-700">Lv.{level}</span>
            <span className="bg-zinc-800/80 px-2 py-0.5 rounded border border-zinc-700 text-yellow-500">★{breakLevel}</span>
          </div>
        </div>
      </div>

      {/* 🌟 右側：音動機ステータス（縦並びリスト） */}
      <div className="w-full bg-zinc-900 rounded-xl border border-zinc-800 p-4 flex flex-col justify-center">
        <div className="flex flex-col gap-2">
          
          {/* 基礎ステータス */}
          {weaponObj.baseStat && (
            <div className="flex justify-between items-center py-2 border-b border-zinc-800/50 last:border-0">
              <span className="text-zinc-400 text-xs font-bold flex items-center gap-2">
                {weaponObj.baseStat.name}
              </span>
              <span className="text-white font-black text-sm text-right">
                {weaponObj.baseStat.value}
              </span>
            </div>
          )}
          
          {/* 上級ステータス */}
          {weaponObj.advancedStat && (
            <div className="flex justify-between items-center py-2 border-b border-zinc-800/50 last:border-0">
              <span className="text-zinc-400 text-xs font-bold flex items-center gap-2">
                {weaponObj.advancedStat.name}
              </span>
              <span className="text-white font-black text-sm text-right">
                {weaponObj.advancedStat.value}
              </span>
            </div>
          )}

        </div>
      </div>
      
    </div>
  );
}