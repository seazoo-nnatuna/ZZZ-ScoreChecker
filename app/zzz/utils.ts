// app/zzz/utils.ts
import { BASE_CHARACTER_STATS, BASE_WEAPON_STATS, SET_BONUS_MAP } from "./constants";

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
  const charBase = BASE_CHARACTER_STATS[avatarId] || { hp: 0, atk: 0, def: 0 };
  const weaponId = String(weaponData?.Id || weaponData?.id || "");
  const weaponBase = BASE_WEAPON_STATS[weaponId] || { atk: 0, hpPercent: 0 };

  let diskAtkPercent = 0;
  let diskAtkFlat = 0;
  let diskHpPercent = 0;
  let diskHpFlat = 0;
  let diskDefPercent = 0;
  let diskDefFlat = 0;

  const setCounts: { [key: string]: number } = {};

  if (equipments && equipments.length > 0) {
    equipments.forEach((item: any) => {
      const disk = item.Equipment || item.equipment || item;
      if (!disk) return;

      const slot = String(item.Slot || item.slot || "");
      const diskId = Number(disk.Id || disk.id || 0);

      if (diskId) {
        const setId = String(Math.floor(diskId / 10));
        setCounts[setId] = (setCounts[setId] || 0) + 1;
      }

      if (slot === "1") diskHpFlat += 2200;
      if (slot === "2") diskDefFlat += 184;
      if (slot === "3") diskAtkFlat += 316;

      const mainPropKey = Object.keys(disk).find(k => k.toLowerCase() === "mainpropertylist") || "MainPropertyList";
      const mainProps = disk[mainPropKey] || [];
      
      mainProps.forEach((prop: any) => {
        const propId = String(prop.PropertyId || prop.propertyId || prop.id || "");
        if (slot === "4" || slot === "5" || slot === "6") {
          if (propId === "12102") diskAtkPercent += 0.30;
          if (propId === "11102") diskHpPercent += 0.30;
          if (propId === "13102") diskDefPercent += 0.30;
        }
      });

      const subPropKey = Object.keys(disk).find(k => k.toLowerCase().includes("random") || k.toLowerCase().includes("sub")) || "RandomPropertyList";
      const subProps = disk[subPropKey] || [];
      
      subProps.forEach((prop: any) => {
        const propId = String(prop.PropertyId || prop.propertyId || prop.id || "");
        const baseValue = prop.PropertyValue || prop.propertyValue || prop.value || 0;
        const level = prop.PropertyLevel || prop.propertyLevel || prop.level || 1;
        const finalValue = baseValue * level;

        if (propId === "12102") diskAtkPercent += (finalValue / 10000);
        if (propId === "11102") diskHpPercent += (finalValue / 10000);
        if (propId === "13102") diskDefPercent += (finalValue / 10000);

        if (propId === "12103") diskAtkFlat += finalValue;
        if (propId === "11103") diskHpFlat += finalValue;
        if (propId === "13103") diskDefFlat += finalValue;
      });
    });
  }

  // 🔍 ブラウザの開発者ツール(F12)の「Console」タブに現在のセットIDを表示します
  console.log("【デバッグ】装備中のセットIDと枚数:", setCounts);

  // 🌟 辞書（SET_BONUS_MAP）に基づく自動加算
  Object.entries(setCounts).forEach(([setId, count]) => {
    if (count >= 2) {
      const bonus = SET_BONUS_MAP[setId];
      if (bonus) {
        if (bonus.type === "hpPercent") diskHpPercent += bonus.value;
        if (bonus.type === "atkPercent") diskAtkPercent += bonus.value;
        if (bonus.type === "defPercent") diskDefPercent += bonus.value;
      }
    }
  });

  const baseAtk = charBase.atk + weaponBase.atk;
  const finalAtk = Math.floor(baseAtk * (1 + diskAtkPercent)) + diskAtkFlat;
  
  const totalHpPercent = diskHpPercent + (weaponBase.hpPercent || 0);
  const finalHp = charBase.hp + Math.ceil(charBase.hp * totalHpPercent) + diskHpFlat;
  
  const finalDef = charBase.def + Math.ceil(charBase.def * diskDefPercent) + diskDefFlat;

  return {
    hp: charBase.hp > 0 ? finalHp.toLocaleString() : "---",
    atk: baseAtk > 0 ? finalAtk.toLocaleString() : "---",
    def: charBase.def > 0 ? finalDef.toLocaleString() : "---",
  };
};