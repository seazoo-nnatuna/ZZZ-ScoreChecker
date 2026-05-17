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

      {/* デバッグ枠はそのまま変更なし */}
      {currentAvatar && (
        <div className="w-full max-w-md bg-zinc-900 p-3 my-4 text-[11px] text-green-400 font-mono overflow-auto max-h-60 rounded-lg border-2 border-red-500">
          <p className="text-white font-black text-xs mb-2">🚨 ディスク1（パーティション1）の生データ検証枠</p>
          {diskSlot1 ? (
            <div>
              <p className="text-yellow-400 font-bold">▼ メインステータス (MainPropertyList):</p>
              <pre className="bg-zinc-950 p-1 rounded my-1">
                {JSON.stringify(diskSlot1.Equipment?.MainPropertyList || diskSlot1.equipment?.mainPropertyList || "見つかりません", null, 2)}
              </pre>
              
              <p className="text-yellow-400 font-bold mt-2">▼ サブステータス (RandomPropertyList/SubPropList):</p>
              <pre className="bg-zinc-950 p-1 rounded my-1">
                {JSON.stringify(diskSlot1.Equipment?.RandomPropertyList || diskSlot1.Equipment?.SubPropList || diskSlot1.equipment?.randomPropertyList || "見つかりません", null, 2)}
              </pre>
            </div>
          ) : (
            <p className="text-red-400 italic">「スロット1」と判定されるディスクデータ自体が、配列内に見つかりません。</p>
          )}
        </div>
      )}

      {avatarList.length > 0 && (
        <div className="w-full max-w-md space-y-4">
          
          {/* 🌟 変更: キャラ切り替えタブのデザインとデータ取得方法を修正 */}
          <div className="flex bg-zinc-900 p-1 rounded-xl border border-zinc-800 gap-1 overflow-x-auto scrollbar-hide">
            {avatarList.map((avatar: any, index: number) => {
              const id = getAvatarId(avatar);
              
              // constants.ts の変更に合わせて、オブジェクト全体を取得
              const charData = CHARACTER_MAP[id]; 
              
              // オブジェクトから名前とURLを取り出す（データがない場合のフォールバックも用意）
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
                  {/* アイコンURLが存在する場合のみ画像を表示 */}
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

          <ScoreDisplay currentAvatar={currentAvatar} score={score} />
          <CharacterStats finalStats={finalStats} />
          <WeaponInfo weapon={weaponData} />
          <DiskList diskArray={diskArray} />
        </div>
      )}
    </main>
  );
}