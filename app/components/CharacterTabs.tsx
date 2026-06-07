// app/components/CharacterTabs.tsx
"use client";

import Image from "next/image";
import { CHARACTER_MAP } from "../zzz/constants";
import { getAvatarId } from "../zzz/utils";

interface CharacterTabsProps {
  avatarList: any[];
  selectedIndex: number;
  setSelectedIndex: (index: number) => void;
}

export default function CharacterTabs({ avatarList, selectedIndex, setSelectedIndex }: CharacterTabsProps) {
  return (
    <div className="flex bg-zinc-900 p-1 rounded-xl border border-zinc-800 gap-1 overflow-x-auto scrollbar-hide">
      {avatarList.map((avatar: any, index: number) => {
        const id = getAvatarId(avatar);
        const charData = CHARACTER_MAP[id]; 
        const name = charData?.name || `ID: ${id}`;
        const iconUrl = charData?.iconUrl; 
        const isSelected = index === selectedIndex;
        
        return (
          <button
            key={index}
            onClick={() => setSelectedIndex(index)}
            className={`flex items-center justify-center gap-2 flex-1 min-w-[max-content] py-2 px-3 text-xs font-bold rounded-lg transition-all ${
              isSelected ? "bg-yellow-400 text-black font-black" : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
            }`}
          >
            {iconUrl && (
              <div className="relative w-5 h-5 overflow-hidden rounded-full border border-black/20 bg-black shrink-0">
                <Image
                  src={iconUrl}
                  alt={name}
                  fill
                  className="object-cover"
                  sizes="20px"
                />
              </div>
            )}
            <span>{name.split("（")[0]}</span>
          </button>
        );
      })}
    </div>
  );
}