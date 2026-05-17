// app/components/DiskList.tsx
"use client";

import { STAT_MAP } from "../zzz/constants";

interface DiskListProps {
  diskArray: any[];
}

export default function DiskList({ diskArray }: DiskListProps) {
  return (
    <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800 space-y-3">
      <h3 className="text-sm font-bold text-zinc-400 flex items-center gap-1">
        📜 サブステータス一覧
      </h3>

      <div className="space-y-2">
        {diskArray && diskArray.length > 0 ? (
          diskArray.map((item: any, index: number) => {
            const disk = item.Equipment || item.equipment || item;
            if (!disk) return null;

            const slot = item.Slot || item.slot || (index + 1);

            const subPropKey = Object.keys(disk).find(k => k.toLowerCase().includes("random") || k.toLowerCase().includes("sub")) || "RandomPropertyList";
            const subProps = disk[subPropKey] || [];

            return (
              <div key={index} className="bg-zinc-950 p-3 rounded-lg border border-zinc-800/50">
                <div className="text-xs font-bold text-zinc-500 mb-1">
                  パーティション {slot}
                </div>
                
                {subProps.length > 0 ? (
                  <div className="space-y-1">
                    {subProps.map((prop: any, subIndex: number) => {
                      const propId = String(prop.PropertyId || prop.propertyId || prop.id || "");
                      const baseValue = prop.PropertyValue || prop.propertyValue || prop.value || 0;
                      const level = prop.PropertyLevel || prop.propertyLevel || prop.level || 1;
                      
                      // 🌟 ここで基礎値 × 強化回数を計算！
                      const finalValue = baseValue * level; 

                      const statInfo = STAT_MAP[propId] || { name: `ID: ${propId}`, suffix: "" };
                      
                      const isPercent = statInfo.suffix === "%";
                      const displayValue = isPercent ? (finalValue / 100).toFixed(1) : finalValue;

                      return (
                        <div key={subIndex} className="flex justify-between text-xs font-medium">
                          <span className="text-zinc-300">{statInfo.name}</span>
                          <span className="text-yellow-400 font-bold">
                            +{displayValue}{statInfo.suffix}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-xs text-zinc-600 italic">サブステータスなし</div>
                )}
              </div>
            );
          })
        ) : (
          <div className="text-xs text-zinc-500 italic text-center py-4">
            装備中のドライバディスクがありません
          </div>
        )}
      </div>
    </div>
  );
}