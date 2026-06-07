"use client";

// 🌟 ① ステータス詳細用の型を新しく定義
interface StatDetail {
  final: string;
  base?: string;
  bonus?: string;
}

// 🌟 ② 各項目が string ではなく StatDetail を受け取るように変更
interface CharacterStatsProps {
  finalStats: { 
    hp: StatDetail; 
    atk: StatDetail; 
    def: StatDetail;
    impact: StatDetail;              // 衝撃力
    critRate: StatDetail;            // 会心率
    critDmg: StatDetail;             // 会心ダメージ
    anomalyMastery: StatDetail;      // 異常掌握
    anomalyProficiency: StatDetail;  // 異常マスタリー
    penetration: StatDetail;         // 透徹力
    energyRegen: StatDetail;         // アドレナリン自動回復
  };
}

export default function CharacterStats({ finalStats }: CharacterStatsProps) {
  // 🌟 ③ value: finalStats.hp ではなく、スプレッド構文(...)でオブジェクトを展開してまとめます
  const statsList = [
    { label: "HP", ...finalStats.hp },
    { label: "攻撃力", ...finalStats.atk },
    { label: "防御力", ...finalStats.def },
    { label: "衝撃力", ...finalStats.impact },
    { label: "会心率", ...finalStats.critRate },
    { label: "会心ダメージ", ...finalStats.critDmg },
    { label: "異常掌握", ...finalStats.anomalyMastery },
    { label: "異常マスタリー", ...finalStats.anomalyProficiency },
    { label: "透徹力", ...finalStats.penetration },
    { label: "アドレナリン自動回復", ...finalStats.energyRegen },
  ];

  return (
    <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800 text-white w-full h-full flex flex-col justify-center">
      <div className="flex flex-col gap-2">
        {statsList.map((stat, index) => (
          <div key={index} className="flex justify-between items-center py-1.5 border-b border-zinc-800/50 last:border-0">
            {/* 左側: ステータス名 */}
            <span className="text-zinc-400 text-xs font-bold flex items-center gap-2">
              {stat.label}
            </span>
            
            {/* 🌟 ④ 右側: 数値エリア（ボーナスがある場合は緑色の数値を表示） */}
            <div className="flex items-center gap-3">
              {/* stat.bonus に値が入っている場合のみ、基礎値とボーナス値を縦に並べる */}
              {stat.bonus && (
                <div className="flex flex-col text-right leading-[1.1]">
                  <span className="text-zinc-300 text-[10px]">{stat.base}</span>
                  <span className="text-green-400 text-[10px] font-black tracking-wider">{stat.bonus}</span>
                </div>
              )}
              
              {/* 最終ステータス（常に表示する大きな白い文字） */}
              <span className="text-white font-black text-sm w-12 text-right">
                {stat.final}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}