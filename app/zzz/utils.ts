// app/zzz/utils.ts
import { BASE_CHARACTER_STATS, WEAPON_MAP, SET_BONUS_MAP } from "./constants";

export const findAvatarList = (detail: any): any[] => {
  if (!detail) return [];
  const key = Object.keys(detail).find(k => Array.isArray(detail[k]) && k.toLowerCase().includes("avatar"));
  return key ? detail[key] : [];
};

export const getAvatarId = (avatar: any): string => {
  if (!avatar) return "";
  return String(avatar.AvatarId || avatar.avatarId || avatar.avatar_id || avatar.Id || avatar.id || "");
};

export const calculateScore = (equipments: any[]): number => {
  if (!equipments || equipments.length === 0) return 0;
  let totalScore = 0;
  equipments.forEach((item: any) => {
    const disk = item.Equipment || item.equipment || item;
    if (!disk) return;
    const subPropKey = Object.keys(disk).find(k => k.toLowerCase().includes("random") || k.toLowerCase().includes("sub")) || "RandomPropertyList";
    const subProps = disk[subPropKey] || [];
    subProps.forEach((prop: any) => {
      const propId = String(prop.PropertyId || prop.propertyId || prop.id || "");
      const baseValue = prop.PropertyValue || prop.propertyValue || prop.value || 0;
      const level = prop.PropertyLevel || prop.propertyLevel || prop.level || 1;
      const finalValue = baseValue * level;
      if (propId === "20103" || propId === "21103") { 
        totalScore += (finalValue / 100);
      }
    });
  });
  return Math.round(totalScore * 10) / 10;
};

export const calculateFinalStats = (avatarId: string, weaponData: any, equipments: any[]) => {
  // ① 基礎ステータスの取得
  const charBase = BASE_CHARACTER_STATS[avatarId] || { 
    hp: 0, atk: 0, def: 0, impact: 0, critRate: 0, critDmg: 0, anomalyMastery: 0, anomalyProficiency: 0, penetration: 0, energyRegen: 0 
  };
  
  // ② 武器のステータスを取得（constants.ts の WEAPON_MAP と連携）
  const weaponId = String(weaponData?.Id || weaponData?.id || "");
  const weaponObj = WEAPON_MAP[weaponId];
  const weaponBaseAtk = Number(weaponObj?.baseStat?.value || 0);
  
  // 武器の上級ステータス（advancedStat）を解析して変数に格納
  let weaponHpPercent = 0, weaponAtkPercent = 0, weaponDefPercent = 0;
  let weaponCritRate = 0, weaponCritDmg = 0;
  if (weaponObj?.advancedStat) {
    const adv = weaponObj.advancedStat;
    // "30.0%" などの文字列から数値を抽出（%があれば100で割って小数にする）
    const valStr = String(adv.value).replace('%', '');
    const isPercent = adv.name.includes('%') || adv.name.includes("率") || adv.name.includes("ダメージ");
    const valNum = Number(valStr) / (isPercent ? 100 : 1);
    
    if (adv.name.includes("HP")) weaponHpPercent = valNum;
    if (adv.name.includes("攻撃")) weaponAtkPercent = valNum;
    if (adv.name.includes("防御")) weaponDefPercent = valNum;
    if (adv.name.includes("会心率")) weaponCritRate = valNum;
    if (adv.name.includes("会心ダメージ")) weaponCritDmg = valNum;
  }

  // ③ ディスクステータスの一時変数
  let diskAtkPercent = 0, diskAtkFlat = 0;
  let diskHpPercent = 0, diskHpFlat = 0;
  let diskDefPercent = 0, diskDefFlat = 0;
  let diskCritRate = 0, diskCritDmg = 0;
  let diskAnomalyMastery = 0, diskAnomalyProficiency = 0;
  let diskPenetration = 0, diskEnergyRegen = 0, diskImpact = 0;
  const setCounts: { [key: string]: number } = {};

  if (equipments && equipments.length > 0) {
    equipments.forEach((item: any) => {
      const disk = item.Equipment || item.equipment || item;
      if (!disk) return;

      const diskId = Number(disk.Id || disk.id || 0);
      const diskLevel = Number(disk.Level || disk.level || 0);
      
      // 🌟 【重要】メインステータスのレベル倍率を計算（Lv0 = 1倍、Lv15 = 4倍）
      const mainStatMultiplier = 1 + (0.2 * diskLevel);

      if (diskId) {
        const setId = String(Math.floor(diskId / 10));
        setCounts[setId] = (setCounts[setId] || 0) + 1;
      }

      // メインステータスの処理
      const mainPropKey = Object.keys(disk).find(k => k.toLowerCase() === "mainpropertylist") || "MainPropertyList";
      const mainProps = disk[mainPropKey] || [];
      mainProps.forEach((prop: any) => {
        const propId = String(prop.PropertyId || prop.propertyId || prop.id || "");
        // ここで倍率を掛けて、Lv15の実際の数値を算出する
        const val = (prop.PropertyValue || prop.propertyValue || prop.value || 0) * mainStatMultiplier;

        // 実数系（スロット1, 2, 3 の固定値もこれで自動的に正確な値が足されます）
        if (propId === "11103") diskHpFlat += val;
        if (propId === "12103") diskAtkFlat += val;
        if (propId === "13103") diskDefFlat += val;
        
        // パーセント系（JSONでは10000倍で入っているので10000で割る）
        if (propId === "12102") diskAtkPercent += (val / 10000);
        if (propId === "11102") diskHpPercent += (val / 10000);
        if (propId === "13102") diskDefPercent += (val / 10000);
        if (propId === "20103") diskCritRate += (val / 10000);
        if (propId === "21103") diskCritDmg += (val / 10000);
      });

      // サブステータスの処理
      const subPropKey = Object.keys(disk).find(k => k.toLowerCase().includes("random") || k.toLowerCase().includes("sub")) || "RandomPropertyList";
      const subProps = disk[subPropKey] || [];
      subProps.forEach((prop: any) => {
        const propId = String(prop.PropertyId || prop.propertyId || prop.id || "");
        const baseValue = prop.PropertyValue || prop.propertyValue || prop.value || 0;
        const level = prop.PropertyLevel || prop.propertyLevel || prop.level || 1;
        const finalValue = baseValue * level; // サブステはレベル(強化回数)を掛ける

        if (propId === "12102") diskAtkPercent += (finalValue / 10000);
        if (propId === "11102") diskHpPercent += (finalValue / 10000);
        if (propId === "13102") diskDefPercent += (finalValue / 10000);
        if (propId === "12103") diskAtkFlat += finalValue;
        if (propId === "11103") diskHpFlat += finalValue;
        if (propId === "13103") diskDefFlat += finalValue;
        if (propId === "20103") diskCritRate += (finalValue / 10000);
        if (propId === "21103") diskCritDmg += (finalValue / 10000);
        if (propId === "31203") diskAnomalyProficiency += finalValue;
      });
    });
  }

  // ④ セット効果の加算
  Object.entries(setCounts).forEach(([setId, count]) => {
    if (count >= 2) {
      const bonus = SET_BONUS_MAP[setId] as any;
      if (bonus) {
        if (bonus.type === "hpPercent") diskHpPercent += bonus.value;
        if (bonus.type === "atkPercent") diskAtkPercent += bonus.value;
        if (bonus.type === "defPercent") diskDefPercent += bonus.value;
        if (bonus.type === "critRate") diskCritRate += bonus.value; // 会心率セット対応
        if (bonus.type === "critDmg") diskCritDmg += bonus.value;   // 会心ダメージセット対応
      }
    }
  });

  // ⑤ 最終計算 (キャラ基礎 + 武器補正 + ディスク補正)
  const baseAtk = charBase.atk + weaponBaseAtk;
  const finalAtk = Math.floor(baseAtk * (1 + diskAtkPercent + weaponAtkPercent)) + diskAtkFlat;
  
  const finalHp = charBase.hp + Math.ceil(charBase.hp * (diskHpPercent + weaponHpPercent)) + diskHpFlat;
  const finalDef = charBase.def + Math.ceil(charBase.def * (diskDefPercent + weaponDefPercent)) + diskDefFlat;

  const finalCritRate = charBase.critRate + weaponCritRate + diskCritRate;
  const finalCritDmg = charBase.critDmg + weaponCritDmg + diskCritDmg;
  
  const finalAnomalyMastery = charBase.anomalyMastery + diskAnomalyMastery;
  const finalAnomalyProficiency = charBase.anomalyProficiency + diskAnomalyProficiency;
  const finalPenetration = charBase.penetration + diskPenetration;

  // キャラクターごとの基礎透徹力（固定値）があればベースにする
  let calculatedPenetration = charBase.penetration + diskPenetration;
  // HPと攻撃力から割合で加算
  const bonusFromHp = finalHp * 0.0784;  // HPの7.84%
  const bonusFromAtk = finalAtk * 0.512; // 攻撃力の51.2%
  calculatedPenetration += (bonusFromHp + bonusFromAtk);

  // 👇 🌟 この1行を追加します！
  const finalEnergyRegen = charBase.energyRegen + diskEnergyRegen;

  // 🌟 追加：ボーナス（緑色で表示する上昇分）を計算する
  const bonusHp = finalHp - charBase.hp;
  const bonusAtk = finalAtk - baseAtk; // 攻撃力は「キャラ基礎＋武器基礎」がベースになります
  const bonusDef = finalDef - charBase.def;
  const bonusAnomalyMastery = finalAnomalyMastery - charBase.anomalyMastery;
  const bonusEnergyRegen = finalEnergyRegen - charBase.energyRegen;

  // 🌟 変更：単なる文字列ではなく、{ final, base, bonus } のオブジェクト形式で返す
  return {
    hp: { 
      final: charBase.hp > 0 ? finalHp.toLocaleString() : "---",
      base: charBase.hp > 0 ? charBase.hp.toLocaleString() : "",
      bonus: bonusHp > 0 ? `+${bonusHp.toLocaleString()}` : ""
    },
    atk: { 
      final: baseAtk > 0 ? finalAtk.toLocaleString() : "---",
      base: baseAtk > 0 ? baseAtk.toLocaleString() : "",
      bonus: bonusAtk > 0 ? `+${bonusAtk.toLocaleString()}` : ""
    },
    def: { 
      final: charBase.def > 0 ? finalDef.toLocaleString() : "---",
      base: charBase.def > 0 ? charBase.def.toLocaleString() : "",
      bonus: bonusDef > 0 ? `+${bonusDef.toLocaleString()}` : ""
    },
    // 以下、緑のボーナス表記がない（または％表記の）ステータスは final のみ返す
    impact: { final: charBase.impact > 0 ? Math.floor(charBase.impact + diskImpact).toString() : "---" },
    critRate: { final: charBase.critRate > 0 ? (finalCritRate * 100).toFixed(1) + "%" : "---" },
    critDmg: { final: charBase.critDmg > 0 ? (finalCritDmg * 100).toFixed(1) + "%" : "---" },
    anomalyMastery: { 
      final: charBase.anomalyMastery > 0 ? Math.floor(finalAnomalyMastery).toString() : "---",
      base: charBase.anomalyMastery > 0 ? Math.floor(charBase.anomalyMastery).toString() : "",
      bonus: bonusAnomalyMastery > 0 ? `+${Math.floor(bonusAnomalyMastery).toString()}` : ""
    },
    anomalyProficiency: { final: charBase.anomalyProficiency > 0 ? Math.floor(finalAnomalyProficiency).toString() : "---" },
    penetration: { final: charBase.penetration >= 0 ? Math.floor(finalPenetration).toString() : "---" },
    energyRegen: { 
      final: charBase.energyRegen > 0 ? finalEnergyRegen.toFixed(2) : "---",
      base: charBase.energyRegen > 0 ? charBase.energyRegen.toFixed(2) : "",
      bonus: bonusEnergyRegen > 0 ? `+${bonusEnergyRegen.toFixed(2)}` : ""
    },
  };
};