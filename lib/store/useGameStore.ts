import { create } from "zustand";
import { StandId } from "@/lib/game/stands";

type GameState = {
  playerStand: StandId | null;
  enemyStand: StandId | null;
  pHP: number; eHP: number;
  pSM: number; eSM: number;
  timeStop: boolean;
  tsOwner: "player"|"enemy"|null;
  timer: number;
  setHP: (p:number,e:number)=>void;
  setSM: (p:number,e:number)=>void;
  setTimeStop: (on:boolean, owner?: "player"|"enemy"|null)=>void;
  tickTimer: ()=>void;
  reset: ()=>void;
};
export const useGameStore = create<GameState>((set,get)=>({
  playerStand:null, enemyStand:null,
  pHP:100, eHP:100, pSM:100, eSM:100,
  timeStop:false, tsOwner:null, timer:99,
  setHP:(p,e)=>set({pHP:p,eHP:e}),
  setSM:(p,e)=>set({pSM:p,eSM:e}),
  setTimeStop:(on, owner=null)=>set({timeStop:on, tsOwner:on?owner:null}),
  tickTimer:()=> set(s=>({timer: Math.max(0, s.timer-1)})),
  reset:()=>set({pHP:100,eHP:100,pSM:100,eSM:100,timeStop:false,tsOwner:null,timer:99})
}));
