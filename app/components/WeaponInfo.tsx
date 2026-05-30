// app/components/WeaponInfo.tsx
"use client";

import Image from "next/image";
import { WEAPON_MAP } from "../zzz/constants";

export default function WeaponInfo({ weapon }: { weapon: any }) {
  if (!weapon) return null;

  const weaponId = String(weapon.Id || weapon.id || "");
  const weaponData = WEAPON_MAP[weaponId];
  const name = weaponData?.name || `ID: ${weaponId}`;
  const iconUrl = weaponData?.iconUrl;

  const level = weapon.Level || weapon.level || 1;
  const star = weapon.Star || weapon.star || 5;

  // 🌟 修正：UpgradeLevel が本当の凸数（1〜5）
  const upgradeLevel = weapon.UpgradeLevel || weapon.upgradeLevel || 1;
  
  // 1=無凸, 2=1凸, 3=2凸, 4=3凸, 5=完凸 に変換するロジック
  let upgradeText = "★☆☆☆☆";
  if (upgradeLevel === 5) {
    upgradeText = "★★★★★";
  } else if (upgradeLevel > 1) {
    upgradeText = `${upgradeLevel - 1}凸`;
  }

  // 🌟 APIからではなく、constants.tsに定義したデータを読み込む
  const baseStat = weaponData?.baseStat;
  const advancedStat = weaponData?.advancedStat;

  // ステータスを描画する関数
  const renderStat = (stat?: { name: string; value: string | number }, fallbackLabel: string = "ステータス") => {
    if (!stat) return (
      <div className="flex justify-between items-center bg-zinc-950 px-3 py-2 rounded border border-zinc-800/50">
        <span className="text-xs text-zinc-500">{fallbackLabel}</span>
        <span className="text-sm font-bold text-zinc-600">-</span>
      </div>
    );

    return (
      <div className="flex justify-between items-center bg-zinc-950 px-3 py-2 rounded border border-zinc-800/50">
        <span className="text-xs text-zinc-400">{stat.name}</span>
        <span className="text-sm font-bold text-yellow-400">{stat.value}</span>
      </div>
    );
  };

  return (
    <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-4 flex gap-4 shadow-sm relative overflow-hidden">
      <div className="relative w-20 h-20 bg-zinc-950 rounded-lg border border-zinc-700 flex-shrink-0 flex items-center justify-center">
        {iconUrl ? (
          <Image 
            src={iconUrl} 
            alt={name}
            fill
            className="object-contain p-2 hover:scale-110 transition-transform duration-300"
            sizes="80px"
          />
        ) : (
          <span className="text-xs text-zinc-600 font-bold">NO IMAGE</span>
        )}
      </div>

      <div className="flex flex-col justify-between flex-grow">
        <div className="flex justify-between items-start mb-2">

          <div>
            <div className="text-[10px] text-zinc-500 font-bold tracking-widest uppercase mb-0.5">音動機</div>
            <h3 className="text-base font-black text-yellow-400 leading-tight">{name}</h3>
          </div>

          <div className="flex gap-1">
            {/* 🌟 修正：変数名を upgradeText に変更 */}
            <span className="bg-yellow-400/20 text-yellow-400 px-1.5 py-0.5 rounded text-[10px] font-bold border border-yellow-400/30">
              {upgradeText}
            </span>
            
            <span className="bg-zinc-800 text-zinc-300 px-1.5 py-0.5 rounded text-[10px] font-bold border border-zinc-700">★{star}</span>
            <span className="bg-zinc-800 text-zinc-300 px-1.5 py-0.5 rounded text-[10px] font-mono border border-zinc-700">Lv.{level}</span>
          </div>

        </div>

        {/* 🌟 取得したステータスを表示 */}
        <div className="grid grid-cols-2 gap-2 mt-auto">
          {renderStat(baseStat, "基礎ステータス")}
          {renderStat(advancedStat, "上級ステータス")}
        </div>
      </div>
    </div>
  );
}