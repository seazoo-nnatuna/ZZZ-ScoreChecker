"use client";

// ステータス
interface CharacterStatsProps
{
  finalStats: { 
    hp: string; 
    atk: string; 
    def: string;
    impact: string;              // 衝撃力
    critRate: string;            // 会心率
    critDmg: string;             // 会心ダメージ
    anomalyMastery: string;      // 異常掌握
    anomalyProficiency: string;  // 異常マスタリー
    penetration: string;         // 透徹力
    energyRegen: string;         // アドレナリン自動回復
  };
}

export default function CharacterStats({ finalStats }: CharacterStatsProps)
{
  // ② 表示用のラベルと値を配列にまとめる（これで後の追加・削除もラクになります）
  const statsList = [
    { label: "HP", value: finalStats.hp },
    { label: "攻撃力", value: finalStats.atk },
    { label: "防御力", value: finalStats.def },
    { label: "衝撃力", value: finalStats.impact },
    { label: "会心率", value: finalStats.critRate },
    { label: "会心ダメージ", value: finalStats.critDmg },
    { label: "異常掌握", value: finalStats.anomalyMastery },
    { label: "異常マスタリー", value: finalStats.anomalyProficiency },
    { label: "透徹力", value: finalStats.penetration },
    { label: "アドレナリン自動回復", value: finalStats.energyRegen },
  ];

  return (
    // h-full を入れることで、左側の画像と高さを合わせやすくします
    <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800 text-white w-full h-full flex flex-col justify-center">
      <div className="flex flex-col gap-2">
        {statsList.map((stat, index) => (
          // 左右に配置し、間に薄い線を引くデザイン
          <div key={index} className="flex justify-between items-center py-1.5 border-b border-zinc-800/50 last:border-0">
            <span className="text-zinc-400 text-xs font-bold">{stat.label}</span>
            <span className="text-white font-black text-sm">{stat.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}