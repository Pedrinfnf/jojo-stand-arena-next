import { StandStats } from "./stands";

export type DamageResult = {
  damage: number;
  crit: boolean;
  type: "punch"|"rush"|"special"|"heal";
};

const CRIT_CHANCE = 0.085;

export function calcDamage(
  attacker: StandStats,
  defender: StandStats,
  opts: { rush?: boolean; standActive?: boolean; timeStop?: boolean }
): DamageResult {
  let base = opts.rush ? attacker.rushDmg : attacker.punch;
  if (opts.standActive) base *= 1.64;
  if (opts.timeStop) base *= 1.28; // time stop bonus
  // defense mitigation
  base = base / defender.defense;
  // variance ±8%
  base *= 0.92 + Math.random()*0.16;
  const crit = Math.random() < CRIT_CHANCE;
  if (crit) base *= 1.78;
  return { damage: +base.toFixed(2), crit, type: opts.rush ? "rush" : "punch" };
}

// Python bridge – if /api/py is available, offload heavy calc
export async function calcDamagePy(attackerId: string, defenderId: string, ctx: any): Promise<DamageResult> {
  try {
    const r = await fetch("/api/py/combat", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({ attacker: attackerId, defender: defenderId, ctx })
    });
    if (r.ok) return await r.json();
  } catch {}
  // fallback local – caller must supply stats
  return { damage: 8, crit: false, type: "punch" };
}

export function standMeterDrain(active: boolean, rushing: boolean){
  if (rushing) return 2.1;
  if (active) return 0.78;
  return -0.38; // regen (negative drain)
}

export function canSpecial(lastUseTs: number, cdSec: number){
  return (performance.now()/1000 - lastUseTs) >= cdSec;
}
