// app/components/CharacterImageBanner.tsx
"use client";

import Image from "next/image";
import { CHARACTER_MAP } from "../zzz/constants";
import { getAvatarId } from "../zzz/utils";

interface CharacterImageBannerProps {
  currentAvatar: any;
}

export default function CharacterImageBanner({ currentAvatar }: CharacterImageBannerProps) {
  if (!currentAvatar) return null;

  const avatarId = getAvatarId(currentAvatar);
  const charData = CHARACTER_MAP[avatarId];
  const name = charData?.name || `ID: ${avatarId}`;
  const bannerImageUrl = charData?.bannerImageUrl;

  return (
    // h-full を追加して、親の flex コンテナ内で高さを合わせるようにします
    <div className="relative bg-zinc-900 h-full min-h-[250px] rounded-xl border border-zinc-800 overflow-hidden shadow-inner group">
      {bannerImageUrl && (
        <div className="absolute inset-0 z-0">
          <Image 
            src={bannerImageUrl} 
            alt={name}
            fill
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-zinc-950/50 to-transparent"></div>
        </div>
      )}

      <div className="relative z-10 p-5 h-full flex flex-col justify-between">
        <div>
          <div className="text-xs text-zinc-300 font-bold mb-3 tracking-widest uppercase">SELECTED AGENT</div>
          <div className="flex items-center gap-4">
            <h2 className="text-3xl font-black text-yellow-400 tracking-wider drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
              {name}
            </h2>
          </div>
        </div>
        
        <div className="self-end bg-zinc-800 text-zinc-300 px-4 py-1 rounded-sm font-mono text-sm border border-zinc-700 font-bold">
          Lv.60
        </div>
      </div>
    </div>
  );
}