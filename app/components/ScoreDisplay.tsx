"use client";

import Image from "next/image"; // 🌟 追加: 画像表示用
import { CHARACTER_MAP } from "../zzz/constants";
import { getAvatarId } from "../zzz/utils";

interface ScoreDisplayProps {
  currentAvatar: any;
  score: number;
}

export default function ScoreDisplay({ currentAvatar, score }: ScoreDisplayProps) {
  if (!currentAvatar) return null;

  const avatarId = getAvatarId(currentAvatar);
  
  // 🌟 修正ポイント: オブジェクトとして受け取り、name と iconUrl に分割する
  const charData = CHARACTER_MAP[avatarId];
  const name = charData?.name || `ID: ${avatarId}`;
  const iconUrl = charData?.iconUrl;

  return (
    <div className="space-y-4">
      {/* ▼ SELECTED AGENT エリア ▼ */}
      <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800">
        <div className="text-xs text-zinc-500 font-bold mb-3 tracking-widest">SELECTED AGENT</div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            
            {/* 🌟 追加: キャラクターの大きなアイコン表示 */}
            {iconUrl && (
              <div className="relative w-14 h-14 overflow-hidden rounded-tl-xl rounded-br-xl rounded-tr-sm rounded-bl-sm border-2 border-yellow-500 shadow-[0_0_12px_rgba(255,215,0,0.4)] bg-zinc-800 shrink-0">
                <Image 
                  src={iconUrl} 
                  alt={name}
                  fill
                  className="object-cover"
                  sizes="56px"
                />
              </div>
            )}
            
            {/* 🌟 修正: JSX内ではオブジェクトではなく、文字列である {name} を出力する */}
            <h2 className="text-2xl font-black text-yellow-400 tracking-wider">
              {name}
            </h2>
          </div>
          
          <div className="bg-zinc-800 text-zinc-300 px-3 py-1 rounded-sm font-mono text-sm border border-zinc-700">
            Lv.60
          </div>
        </div>
      </div>

      {/* ▼ DRIVER DISK SCORE エリア ▼ */}
      <div className="border border-yellow-400 rounded-xl p-6 text-center shadow-[0_0_15px_rgba(255,215,0,0.1)] relative overflow-hidden">
        <div className="text-yellow-400/80 font-black italic text-sm mb-2 relative z-10">
          DRIVER DISK SCORE
        </div>
        <div className="text-5xl font-black text-yellow-400 relative z-10">
          {score}
        </div>
      </div>
    </div>
  );
}