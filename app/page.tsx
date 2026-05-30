"use client";

import { useState } from "react";
import Image from "next/image"; // 🌟 追加: Next.jsの画像コンポーネントをインポート
import { CHARACTER_MAP } from "./zzz/constants";
import { findAvatarList, getAvatarId, calculateScore, calculateFinalStats } from "./zzz/utils";
import CharacterStats from "./components/CharacterStats";
import WeaponInfo from "./components/WeaponInfo";
import UidForm from "./components/UidForm";
import ScoreDisplay from "./components/ScoreDisplay";
import DiskList from "./components/DiskList";
import CharacterImageBanner from "./components/CharacterImageBanner";

export default function Home() {
  const [uid, setUid] = useState("");
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/zzz?uid=${uid}&_t=${Date.now()}`);
      const result = await res.json();
      setData(result);
      setSelectedIndex(0);
    } catch (error) {
      alert("データの取得に失敗しました");
    } finally {
      setLoading(false);
    }
  };

  const showcaseDetail = data?.PlayerInfo?.ShowcaseDetail || data?.playerInfo?.showcaseDetail || data?.showcaseDetail;
  const avatarList = findAvatarList(showcaseDetail);
  const currentAvatar = avatarList[selectedIndex];
  const avatarId = getAvatarId(currentAvatar);
  const weaponData = currentAvatar?.Weapon || currentAvatar?.weapon;

  const diskArray = currentAvatar?.EquippedList || currentAvatar?.equippedList || [];
  const diskSlot1 = diskArray.find((item: any) => String(item.Slot || item.slot) === "1");

  const score = calculateScore(diskArray);
  
  const finalStats = calculateFinalStats(avatarId, weaponData, diskArray);

  return (
    <main className="min-h-screen bg-black text-yellow-400 p-6 flex flex-col items-center">
      <h1 className="text-3xl font-black italic mb-6 uppercase text-center">ZZZ Score Checker</h1>

      <UidForm uid={uid} setUid={setUid} fetchData={fetchData} loading={loading} />

      {avatarList.length > 0 && (
        <div className="w-full max-w-4xl space-y-4">
          {/* ▼ 復活させたキャラ切り替えタブ ▼ */}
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
          {/* ▲ ここまで ▲ */}

          
          {/* キャラ切り替えタブ (既存のまま) */}
          <div className="flex bg-zinc-900 p-1 rounded-xl border border-zinc-800 gap-1 overflow-x-auto scrollbar-hide">
            {/* ... map の処理はそのまま ... */}
          </div>

          {/* 🌟 1. キャラ画像 ＋ キャラステータス（横並び） */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* 左側：キャラ画像（高さが右側と合うように h-full に設定されています） */}
            <div className="w-full h-[250px] md:h-auto">
              <CharacterImageBanner currentAvatar={currentAvatar} />
            </div>

            {/* 右側：キャラステータス（縦リスト形式の CharacterStats） */}
            <div className="w-full">
              <CharacterStats finalStats={finalStats} />
            </div>
          </div>

          {/* 🌟 2. 音動機ステータス */}
          <WeaponInfo weapon={weaponData} /> {/* propの名前が weapon か weaponData かは WeaponInfo.tsx に合わせてください */}

          {/* 🌟 3. スコア */}
          <ScoreDisplay score={score} />

          {/* 🌟 4. ディスクステータス */}
          <DiskList diskArray={diskArray} />
        </div>
      )}
    </main>
  );
}