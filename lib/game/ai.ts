// ai-agent-development + llm-application-dev-ai-assistant
// Stand Agent – CrewAI / LangGraph style decision loop (client-side heuristic + optional Python LLM)

import { StandId, StandStats } from "./stands";

export type AIState = {
  aggression: number; // 0-1
  caution: number;
  lastDecision: number;
  personality: string;
};

const PERSONALITY: Record<StandId, string> = {
  jotaro: "cold, precise, minimal taunts, waits for opening, time-stop finisher",
  dio: "arrogant vampire, monologues, loves time-stop, road roller showman",
  josuke: "hot-headed, heals aggressively, hair-trigger rage, close-range brawler",
  giorno: "calm dreamer, life-giver, punishes mistakes, MUDA resolve",
  jolyne: "fast, string mobility, unpredictable angles, ora rush spam",
  kira: "calculating, keeps distance, bomb traps, quiet killer",
  ger: "god-tier requiem, nullifies all, calm absolute, RTZ counter – you will never reach the truth",
  pucci: "priest accelerating fate, time accel god, Made in Heaven – universe reset",
  johnny: "paraplegic gunslinger, infinite spin nail sniper, golden rectangle – Act4 dimensional breach"
};

export function createAI(id: StandId): AIState {
  return {
    aggression: 0.55 + Math.random()*0.22,
    caution: 0.38 + Math.random()*0.3,
    lastDecision: 0,
    personality: PERSONALITY[id]
  };
}

export type AIDecision = {
  moveX: number;
  moveZ: number;
  punch: boolean;
  rush: boolean;
  toggleStand: boolean;
  special: boolean;
  dash: boolean;
};

export function decide(
  ai: AIState,
  self: {hp:number, hpMax:number, x:number, z:number, standMeter:number, standActive:boolean, specialReady:boolean},
  target: {x:number, z:number, hp:number},
  stand: StandStats,
  dt: number,
  timeStop: boolean
): AIDecision {
  const dx = target.x - self.x;
  const dz = target.z - self.z;
  const dist = Math.hypot(dx, dz);
  const ndx = dist > 0.001 ? dx / dist : 0;
  const ndz = dist > 0.001 ? dz / dist : 0;

  let moveX = 0, moveZ = 0;
  // approach / kite
  const ideal = stand.id === "kira" ? 4.2 : stand.id === "jolyne" ? 2.0 : 2.25;
  if (dist > ideal + 0.4) { moveX = ndx; moveZ = ndz; }
  else if (dist < ideal - 0.55) { moveX = -ndx*0.6; moveZ = -ndz*0.6; }
  else {
    // circle strafe
    moveX = ndz * (Math.sin(performance.now()*0.0017) > 0 ? 0.78 : -0.78);
    moveZ = -ndx * (Math.sin(performance.now()*0.0017) > 0 ? 0.78 : -0.78);
  }

  const hpPct = self.hp / self.hpMax;
  const enemyLow = target.hp < 32;

  const punch = dist < 2.75 && Math.random() < (0.72 + ai.aggression*0.2);
  const rush = dist < 2.45 && self.standMeter > 27 && (hpPct < 0.88 || enemyLow) && Math.random() < 0.62;
  const toggleStand = !self.standActive && self.standMeter > 58 && dist < 7 && Math.random() < 0.025
    || self.standActive && self.standMeter < 13;

  let special = false;
  if (self.specialReady) {
    if (stand.heal && hpPct < 0.71) special = Math.random() < 0.46;
    else if (stand.tsDuration) special = dist < 4.8 && (enemyLow || hpPct < 0.55 || Math.random() < 0.028);
    else if (stand.id === "kira") special = dist > 2.8 && dist < 7 && Math.random() < 0.035;
    else if (stand.id === "jolyne") special = dist < 3.4 && Math.random() < 0.18;
    else if (stand.id === "giorno") special = hpPct < 0.8 || (dist < 2.6 && Math.random() < 0.2);
  }

  const dash = dist > 5.5 && Math.random() < 0.017 || (hpPct < 0.33 && Math.random() < 0.04);

  return { moveX, moveZ, punch, rush, toggleStand, special, dash };
}

// Optional: call Python LLM for flavor taunts
export async function aiTauntPython(standId: StandId, context: string): Promise<string | null> {
  try {
    const r = await fetch("/api/py/taunt", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({ stand: standId, context, lang: "pt-BR" })
    });
    if (r.ok) { const j = await r.json(); return j.taunt || null; }
  } catch {}
  return null;
}
