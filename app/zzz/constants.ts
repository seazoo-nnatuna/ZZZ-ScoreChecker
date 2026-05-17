// app/zzz/constants.ts

// ▼ 型定義を string から { name: string; iconUrl: string } のオブジェクト型に変更
export const CHARACTER_MAP: { [key: string]: { name: string; iconUrl: string } } = {
  "1051": { 
    name: "イドリー・マーフィー", 
    // ※ここに実際のHoYoLABなどの画像URLを設定します
    iconUrl: "https://zxoukcoljwtsqwixjjdy.supabase.co/storage/v1/object/public/agent-icons/face_1051.png" 
  },
  "1321": { 
    name: "ID: 1321", 
    iconUrl: "https://zxoukcoljwtsqwixjjdy.supabase.co/storage/v1/object/public/agent-icons/face_1321.png" 
  },
  "1371": { 
    name: "ID: 1371", 
    iconUrl: "https://zxoukcoljwtsqwixjjdy.supabase.co/storage/v1/object/public/agent-icons/face_1371.png" 
  },
  "1301": { 
    name: "ID: 1301", 
    iconUrl: "https://zxoukcoljwtsqwixjjdy.supabase.co/storage/v1/object/public/agent-icons/face_1301.png" 
  },
  "1501": { 
    name: "ID: 1501", 
    iconUrl: "https://zxoukcoljwtsqwixjjdy.supabase.co/storage/v1/object/public/agent-icons/face_1501.png" 
  },
  "1471": { 
    name: "ID: 1471", 
    iconUrl: "https://zxoukcoljwtsqwixjjdy.supabase.co/storage/v1/object/public/agent-icons/face_1471.png" 
  },
};

export const WEAPON_MAP: { [key: string]: string } = {
  "14105": "セイレーンクレードル",
  "14132": "ID: 14132",
  "14137": "ID: 14137",
  "14130": "ID: 14130",
  "14150": "ID: 14150",
  "14147": "ID: 14147",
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
export const SET_BONUS_MAP: { [setId: string]: { type: "hpPercent" | "atkPercent" | "defPercent"; value: number; name: string } } = {
  "3104": { type: "hpPercent", value: 0.10, name: "HPセット候補1" },
  "3314": { type: "hpPercent", value: 0.10, name: "HPセット候補2 (おそらく雲嶽山)" }, 
  // ※ブラウザのF12で判明したIDをここに追加するだけで、永遠に自動計算されます！
};

export const BASE_CHARACTER_STATS: { [key: string]: { hp: number; atk: number; def: number } } = {
  "1051": { hp: 8497, atk: 859, def: 448 }, 
};

export const BASE_WEAPON_STATS: { [key: string]: { atk: number; hpPercent?: number; atkPercent?: number } } = {
  "14105": { atk: 714, hpPercent: 0.30 }, 
};

export const CHARACTER_BASE_STATS = BASE_CHARACTER_STATS;
export const WEAPON_BASE_STATS = BASE_WEAPON_STATS;