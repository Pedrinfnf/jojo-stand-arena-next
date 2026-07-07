export type StandId = "jotaro" | "dio" | "josuke" | "giorno" | "jolyne" | "kira" | "ger" | "pucci" | "johnny";

export interface StandStats {
  id: StandId;
  name: string;
  stand: string;
  color: number;
  accent: number;
  standColor: number;
  hp: number;
  speed: number;
  punch: number;
  rushDmg: number;
  defense: number;
  specialName: string;
  specialCD: number;
  tsDuration?: number;
  heal?: number;
  timeAccel?: boolean;
  infiniteSpin?: boolean;
  rtz?: boolean;
  rushLabel: string;
  taunts: string[];
  sfx: "ora" | "muda" | "dora" | "muda-giorno" | "ora-jolyne" | "kira" | "requiem" | "madeinheaven" | "tusk";
  description: string;
  part: string;
  tier?: "S" | "SS" | "SSS";
  modelUrl?: string;
  mixamo?: string[];
}

export const STANDS: Record<StandId, StandStats> = {
  jotaro: {
    id: "jotaro",
    name: "JOTARO KUJO",
    stand: "STAR PLATINUM",
    color: 0x1e4fff,
    accent: 0x9fe8ff,
    standColor: 0xc8f3ff,
    hp: 100, speed: 0.192, punch: 8.6, rushDmg: 2.12, defense: 1.0,
    specialName: "THE WORLD",
    specialCD: 17, tsDuration: 3.2,
    rushLabel: "ORA ORA",
    taunts: ["Yare yare daze.", "ORA ORA ORA ORA ORA!", "Star Platinum! The World!", "Good grief."],
    sfx: "ora",
    description: "Precisão A • Poder A • Velocidade A – Stop Time 3.2s",
    part: "Stardust Crusaders"
  },
  dio: {
    id: "dio",
    name: "DIO BRANDO",
    stand: "THE WORLD",
    color: 0xe6b800,
    accent: 0xfff0a6,
    standColor: 0xfff6c7,
    hp: 100, speed: 0.184, punch: 9.4, rushDmg: 2.35, defense: 0.97,
    specialName: "ZA WARUDO",
    specialCD: 14, tsDuration: 5.0,
    rushLabel: "MUDA MUDA",
    taunts: ["MUDA MUDA MUDA MUDA!", "WRYYYYYYYYYY!", "ZA WARUDO! TOKI WO TOMARE!", "KONO DIO DA!"],
    sfx: "muda",
    description: "Poder A • Durabilidade A – Stop Time 5s + Road Roller",
    part: "Stardust Crusaders"
  },
  josuke: {
    id: "josuke",
    name: "JOSUKE HIGASHIKATA",
    stand: "CRAZY DIAMOND",
    color: 0x9b28ff,
    accent: 0xf4b8ff,
    standColor: 0xf0c4ff,
    hp: 115, speed: 0.172, punch: 7.5, rushDmg: 1.96, defense: 1.08,
    specialName: "CRAZY HEAL",
    specialCD: 9.5, heal: 38,
    rushLabel: "DORA DORA",
    taunts: ["DORA DORA DORA!", "Great! Crazy Diamond!", "What did you say about my hair?!", "Fix it!"],
    sfx: "dora",
    description: "Poder A • Restauração S – Heal 38HP + regen passivo",
    part: "Diamond is Unbreakable"
  },
  giorno: {
    id: "giorno",
    name: "GIORNO GIOVANNA",
    stand: "GOLD EXPERIENCE",
    color: 0xffc62a,
    accent: 0xfff1b8,
    standColor: 0xfff6d6,
    hp: 102, speed: 0.188, punch: 8.2, rushDmg: 2.05, defense: 1.02,
    specialName: "LIFE GIVER",
    specialCD: 12, heal: 22,
    rushLabel: "MUDA MUDA",
    taunts: ["MUDA MUDA MUDA!", "Gold Experience!", "I, Giorno Giovanna, have a dream.", "Wryyy!"],
    sfx: "muda-giorno",
    description: "Life creator – heal + life-shot stun 1.6s",
    part: "Vento Aureo"
  },
  jolyne: {
    id: "jolyne",
    name: "JOLYNE CUJOH",
    stand: "STONE FREE",
    color: 0x22d3ee,
    accent: 0xbffaff,
    standColor: 0xdbfeff,
    hp: 98, speed: 0.204, punch: 7.9, rushDmg: 1.92, defense: 0.96,
    specialName: "STRING BARRAGE",
    specialCD: 11,
    rushLabel: "ORA ORA",
    taunts: ["ORA ORA ORA!", "Stone Free!", "Yare yare dawa.", "String time!"],
    sfx: "ora-jolyne",
    description: "Velocidade S – string dash + mobius trap",
    part: "Stone Ocean"
  },
  kira: {
    id: "kira",
    name: "YOSHIKAGE KIRA",
    stand: "KILLER QUEEN",
    color: 0xf472b6,
    accent: 0xffd7ee,
    standColor: 0xffe6f6,
    hp: 96, speed: 0.176, punch: 9.8, rushDmg: 2.4, defense: 0.93,
    specialName: "SHEER HEART ATTACK",
    specialCD: 16,
    rushLabel: "BOMB",
    taunts: ["Killer Queen! Daisan no bakudan!", "Bites the Dust!", "My name is Yoshikage Kira.", "What a beautiful Duwang."],
    sfx: "kira",
    description: "Explosão touch – bomba perseguidora 28 dmg",
    part: "Diamond is Unbreakable",
    modelUrl: "https://threejs.org/examples/models/gltf/RobotExpressive/RobotExpressive.glb",
    mixamo: ["punch", "kick", "death", "idle", "run", "jump"]
  },

  // --- REQUIEM / GOD TIER ---
  ger: {
    id: "ger",
    name: "GIORNO GIOVANNA",
    stand: "GOLD EXPERIENCE REQUIEM",
    color: 0xffef9a,
    accent: 0xffffff,
    standColor: 0xfffce6,
    hp: 125, speed: 0.21, punch: 11.5, rushDmg: 3.1, defense: 1.35,
    specialName: "RETURN TO ZERO",
    specialCD: 22,
    rtz: true,
    rushLabel: "MUDA MUDA MUDA",
    taunts: [
      "MUDA MUDA MUDA MUDA MUDA MUDA!",
      "Gold Experience Requiem!",
      "Você nunca chegará à verdade.",
      "This is… Requiem.",
      "Return to Zero!"
    ],
    sfx: "requiem",
    description: "SSS • RTZ – anula TODA ação inimiga, dano null, cura full – 7s",
    part: "Vento Aureo – Requiem",
    tier: "SSS",
    modelUrl: "https://threejs.org/examples/models/gltf/RobotExpressive/RobotExpressive.glb",
    mixamo: ["punch","standing_melee","kick","idle","salsa","death"]
  },
  pucci: {
    id: "pucci",
    name: "ENRICO PUCCI",
    stand: "MADE IN HEAVEN",
    color: 0xe8f8ff,
    accent: 0x9efcff,
    standColor: 0xffffff,
    hp: 108, speed: 0.268, punch: 9.0, rushDmg: 2.25, defense: 1.12,
    specialName: "MADE IN HEAVEN",
    specialCD: 18,
    timeAccel: true,
    rushLabel: "—",
    taunts: [
      "Made in Heaven!",
      "Time… accelerates!",
      "O tempo do universo será acelerado!",
      "Para o céu!",
      "14 palavras…"
    ],
    sfx: "madeinheaven",
    description: "SSS • Acelera o tempo 4× – mundo todo 6s – SPD S+++",
    part: "Stone Ocean",
    tier: "SSS",
    modelUrl: "https://threejs.org/examples/models/gltf/Xbot.glb",
    mixamo: ["run","punch","idle","jump","death"]
  },
  johnny: {
    id: "johnny",
    name: "JOHNNY JOESTAR",
    stand: "TUSK ACT 4",
    color: 0xffd6f3,
    accent: 0xffe9ff,
    standColor: 0xfff5fe,
    hp: 105, speed: 0.18, punch: 10.8, rushDmg: 2.8, defense: 1.15,
    specialName: "GOLDEN SPIN",
    specialCD: 20,
    infiniteSpin: true,
    rushLabel: "ORA ORA ORA",
    taunts: [
      "Tusk ACT4!",
      "ORA ORA ORA ORA ORA!",
      "The infinite rotation!",
      "Nail bullets – CHUMIMIN!",
      "Les… go, Johnny!"
    ],
    sfx: "tusk",
    description: "SSS • Infinite Spin – unhas dimensionais, ignora defesa, DOT 5s",
    part: "Steel Ball Run",
    tier: "SSS",
    modelUrl: "https://threejs.org/examples/models/gltf/RobotExpressive/RobotExpressive.glb",
    mixamo: ["punch","gun_shoot","idle","run","death"]
  }
};

export const getStand = (id: StandId) => STANDS[id];
export const allStands = Object.values(STANDS);
