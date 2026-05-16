"use client";

import { useState } from "react";

export default function Home() {
  const [uid, setUid] = useState("");
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/zzz?uid=${uid}`);
      const result = await res.json();
      setData(result);
    } catch (error) {
      alert("データの取得に失敗しました");
    } finally {
      setLoading(false);
    }
  };

  // 1人目のキャラ
  const firstAvatar = data?.PlayerInfo?.ShowcaseDetail?.AvatarList?.[0];

  // キャラクターオブジェクト内の「配列（リスト）」を自動で探す
  const findEquipmentArray = (avatar: any) => {
    if (!avatar) return { keyName: "なし", array: [] };
    
    // EquipList, Equipments, EquipmentList などの候補を自動探索
    for (const key of Object.keys(avatar)) {
      if (Array.isArray(avatar[key]) && key.toLowerCase().includes("equip")) {
        return { keyName: key, array: avatar[key] };
      }
    }
    // 見つからなければ一般的な候補を直接探す
    const fallbackKey = "EquipList"; 
    return { keyName: `未検出（暫定で${fallbackKey}）`, array: avatar[fallbackKey] || [] };
  };

  const { keyName: diskKeyName, array: diskArray } = findEquipmentArray(firstAvatar);

// スコア計算関数（確定版）
  const calculateScore = (equipments: any[]) => {
    let totalScore = 0;
    if (!equipments || equipments.length === 0) return "0.0";

    equipments.forEach((item: any) => {
      const disk = item.Equipment;
      if (!disk) return;

      // サブステータス配列の取得
      const subPropKey = Object.keys(disk).find(k => Array.isArray(disk[k]) && k.toLowerCase().includes("prop")) || "SubPropList";
      const subProps = disk[subPropKey];

      if (Array.isArray(subProps)) {
        subProps.forEach((prop: any) => {
          const propId = prop.PropertyId;
          const rawValue = prop.PropertyValue || 0;
          
          // 550 という数値を 5.5 (%) に直すために 100 で割る
          const actualValue = rawValue / 100;

          // 11103 = 会心率 -> 2倍
          if (propId === 11103) {
            totalScore += (actualValue * 2);
          }
          // 11104 = 会心ダメージ -> 1倍
          if (propId === 11104) {
            totalScore += actualValue;
          }
        });
      }
    });

    return totalScore.toFixed(1);
  };

  // 関数呼び出し（シンプルにスコアだけ受け取る）
  const score = calculateScore(diskArray);

  return (
    <main className="min-h-screen bg-black text-yellow-400 p-8 flex flex-col items-center">
      <h1 className="text-4xl font-black italic mb-8 uppercase">ZZZ Score Checker</h1>

      <div className="flex gap-2 mb-8 w-full max-w-md">
        <input
          type="text"
          placeholder="UIDを入力"
          className="flex-1 bg-zinc-800 border border-zinc-700 text-white px-4 py-2 rounded-lg outline-none focus:border-yellow-400"
          value={uid}
          onChange={(e) => setUid(e.target.value)}
        />
        <button
          onClick={fetchData}
          disabled={loading}
          className="bg-yellow-400 text-black font-bold px-6 py-2 rounded-lg hover:bg-yellow-500 disabled:opacity-50"
        >
          {loading ? "読込中..." : "データ取得"}
        </button>
      </div>

      {firstAvatar && (
              <div className="w-full max-w-md space-y-4">
                {/* --- スコア表示 --- */}
                <div className="bg-zinc-900 p-8 rounded-xl border-2 border-yellow-400 text-white text-center shadow-[0_0_30px_rgba(250,204,21,0.15)]">
                  <h3 className="text-xl font-black italic text-yellow-400 mb-4 tracking-wider">
                    DRIVER DISK SCORE
                  </h3>
                  <p className="text-7xl font-black text-yellow-400 font-mono tracking-tighter">
                    {score}
                  </p>
                  <p className="text-xs text-zinc-500 mt-4 bg-zinc-950 py-2 rounded-lg border border-zinc-800">
                    計算対象: 会心率 × 2 + 会心ダメージ
                  </p>
                </div>
              </div>
            )}
    </main>
  );
}