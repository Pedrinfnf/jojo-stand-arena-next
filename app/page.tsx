"use client";
import { useState } from "react";
import CharacterSelect from "@/components/CharacterSelect";
import Game from "@/components/Game";
import { StandId } from "@/lib/game/stands";

export default function Page() {
  const [chosen, setChosen] = useState<StandId | null>(null);
  const [opponent, setOpponent] = useState<StandId | null>(null);

  const handleSelect = (id: StandId) => {
    const all: StandId[] = ["jotaro", "dio", "josuke", "giorno", "jolyne", "kira"];
    const pool = all.filter(s => s !== id);
    const opp = pool[Math.floor(Math.random()*pool.length)];
    setOpponent(opp);
    setChosen(id);
  };

  if (!chosen || !opponent) {
    return <CharacterSelect onSelect={handleSelect} />;
  }
  return (
    <Game
      playerStand={chosen}
      enemyStand={opponent}
      onExit={() => { setChosen(null); setOpponent(null); }}
    />
  );
}
