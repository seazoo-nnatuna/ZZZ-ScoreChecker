// app/zzz/constants.ts

export const CHARACTER_MAP: { [key: string]: { name: string; iconUrl: string; bannerImageUrl?: string } } = {
  "1051": { 
    name: "イドリー・マーフィー", 
    // ※ここに実際のHoYoLABなどの画像URLを設定します
    iconUrl: "https://res.cloudinary.com/dps1wkpsy/image/upload/q_auto/f_auto/v1780842599/face_1051_ps774e.png",
    bannerImageUrl: "https://res.cloudinary.com/dps1wkpsy/image/upload/q_auto/f_auto/v1780842613/banner_1051_bmvklx.webp" 
  },
  "1321": { 
    name: "ID: 1321", 
    iconUrl: "https://res.cloudinary.com/dps1wkpsy/image/upload/q_auto/f_auto/v1780842598/face_1321_fc6cko.png" 
  },
  "1371": { 
    name: "ID: 1371", 
    iconUrl: "https://res.cloudinary.com/dps1wkpsy/image/upload/q_auto/f_auto/v1780842598/face_1371_ic7luk.png" 
  },
  "1301": { 
    name: "ID: 1301", 
    iconUrl: "https://res.cloudinary.com/dps1wkpsy/image/upload/q_auto/f_auto/v1780842598/face_1301_uzzd9v.png", 
    bannerImageUrl: "https://res.cloudinary.com/dps1wkpsy/image/upload/q_auto/f_auto/v1780842614/banner_1301_gznlol.webp" 
  },
  "1501": { 
    name: "ID: 1501", 
    iconUrl: "https://zxoukcoljwtsqwixjjdy.supabase.co/storage/v1/object/public/agent/icon/face_1501.png", 
    bannerImageUrl: "https://res.cloudinary.com/dps1wkpsy/image/upload/q_auto/f_auto/v1780843342/banner_1501_s6qmkg.webp" 
  },
  "1471": { 
    name: "ID: 1471", 
    iconUrl: "https://res.cloudinary.com/dps1wkpsy/image/upload/q_auto/f_auto/v1780842600/face_1471_ynacfe.png" 
  },
};

// 🌟 修正：ステータス情報を持てるように型定義を拡張します
export const WEAPON_MAP: { 
  [key: string]: { 
    name: string; 
    iconUrl?: string;
    baseStat?: { name: string; value: string | number };
    advancedStat?: { name: string; value: string | number };
  } 
} = {
  "14105": { 
    name: "セイレーンクレードル", 
    iconUrl: "https://res.cloudinary.com/dps1wkpsy/image/upload/q_auto/f_auto/v1780842688/weapon_14105_oyhd0n.webp",
    // 🌟 追加：Lv60時の基礎ステータスと上級ステータスをここに直接書きます
    baseStat: { name: "基礎攻撃力", value: 714 },
    advancedStat: { name: "HP%", value: "30.0%" } // ※数値は実際のゲームデータに合わせて変更してください
  },
  "14132": { 
    name: "ID: 14132",
    baseStat: { name: "基礎攻撃力", value: 684 },
    advancedStat: { name: "会心率", value: "24.0%" }
  },
  "14137": {
    name: "ID: 14137",
    baseStat: { name: "基礎攻撃力", value: 684 },
    advancedStat: { name: "会心率", value: "24.0%" }
  },
  "14130": {
    name: "ID: 14130",
    baseStat: { name: "基礎攻撃力", value: 684 },
    advancedStat: { name: "会心率", value: "24.0%" }
  },
  "14150": {
    name: "ID: 14150",
    baseStat: { name: "基礎攻撃力", value: 684 },
    advancedStat: { name: "会心率", value: "24.0%" }
  },
  "14147": {
    name: "ID: 14147",
    baseStat: { name: "基礎攻撃力", value: 684 },
    advancedStat: { name: "会心率", value: "24.0%" }
  },


};


export const STAT_MAP: { [key: string]: { name: string; suffix: string } } = {
  "11103": { name: "HP", suffix: "" },
  "12103": { name: "攻撃力", suffix: "" },
  "13103": { name: "防御力", suffix: "" },
  "11102": { name: "HP", suffix: "%" },
  "12102": { name: "攻撃力", suffix: "%" },
  "13102": { name: "防御力", suffix: "%" },
  "31703": { name: "異常掌握", suffix: "" },
  "21103": { name: "会心ダメージ", suffix: "%" },
  "20103": { name: "会心率", suffix: "%" },
  "23203": { name: "貫通値", suffix: "" },
  "31203": { name: "異常マスタリー", suffix: "" },
};

// 🌟 新機能：セット効果の自動計算辞書
export const SET_BONUS_MAP: { [setId: string]: { type: "hpPercent" | "atkPercent" | "defPercent" | "critRate" | "critDmg"; value: number; name: string } } = {
  "3104": { type: "hpPercent", value: 0.10, name: "HPセット候補1" },
  "3274": { type: "critDmg", value: 0.16, name: "会心ダメージ (おそらく折枝：会心ダメージ16%)" }, 
  "3314": { type: "hpPercent", value: 0.10, name: "HPセット候補2 (おそらく雲嶽山)" }, 

  // ※ブラウザのF12で判明したIDをここに追加するだけで、永遠に自動計算されます！
};

// キャラクターの全基礎ステータス
export const BASE_CHARACTER_STATS: { 
  [key: string]: { 
    hp: number; 
    atk: number; 
    def: number;
    impact: number;              // 衝撃力（例：110）
    critRate: number;            // 会心率（例：0.05 = 5%）
    critDmg: number;             // 会心ダメージ（例：0.50 = 50%）
    anomalyMastery: number;      // 異常掌握（例：115）
    anomalyProficiency: number;  // 異常マスタリー（例：114）
    penetration: number;         // 貫通値/透徹力（例：0）
    energyRegen: number;         // アドレナリン/エネルギー自動回復（例：1.2）
  } 
} = {
  "1051": { 
    hp: 8497, 
    atk: 859, 
    def: 448,
    impact: 95,                  // ※ゲーム内の基礎数値を入力してください
    critRate: 0.194,              // 基本は5% (0.05)
    critDmg: 0.50,               // 基本は50% (0.50)
    anomalyMastery: 87,          
    anomalyProficiency: 90,
    penetration: 0,
    energyRegen: 2.0
  }, 
  // ...他のキャラも追加していく
};

// 武器（音動機）のサブステータス
export const BASE_WEAPON_STATS: { 
  [key: string]: { 
    atk: number; 
    hpPercent?: number; 
    atkPercent?: number;
    critRate?: number;
    critDmg?: number;
    // ...その他必要に応じて追加
  } 
} = {
  "14105": { atk: 714, hpPercent: 0.30 }, 
  "14132": { atk: 684, critRate: 0.24 }, // 例
};

export const CHARACTER_BASE_STATS = BASE_CHARACTER_STATS;
export const WEAPON_BASE_STATS = BASE_WEAPON_STATS;