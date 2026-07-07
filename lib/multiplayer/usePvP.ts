"use client";
import { useEffect, useRef, useState } from "react";
import { StandId } from "@/lib/game/stands";

type MPState = {
  connected: boolean;
  matched: boolean;
  opponentStand?: StandId;
  lobbyId?: string;
  rtt: number;
};

export function usePvP(enabled: boolean, myStand: StandId){
  const ws = useRef<WebSocket|null>(null);
  const [state, setState] = useState<MPState>({connected:false, matched:false, rtt:0});
  const [opp, setOpp] = useState<any>(null);

  useEffect(()=>{
    if(!enabled) return;
    const url = process.env.NEXT_PUBLIC_WS_URL || "ws://localhost:8788";
    const s = new WebSocket(url);
    ws.current = s;

    s.onopen = ()=>{
      setState(st=>({...st, connected:true}));
      s.send(JSON.stringify({t:"join", stand: myStand, mode:"ranked"}));
    };
    s.onmessage = (ev)=>{
      const m = JSON.parse(ev.data);
      if(m.t==="queued"){ setState(st=>({...st, lobbyId:m.lobbyId})); }
      if(m.t==="match_found"){
        setState(st=>({...st, matched:true, opponentStand: m.p1stand===myStand ? m.p2stand : m.p1stand }));
      }
      if(m.t==="opp"){ setOpp(m); }
      if(m.t==="hit"){ /* apply */ }
      if(m.t==="special"){ /* trigger remote special VFX */ }
      if(m.t==="pong"){ setState(st=>({...st, rtt: Date.now() - m.ts })); }
    };
    s.onclose = ()=> setState({connected:false, matched:false, rtt:0});

    const pingIv = setInterval(()=>{ if(s.readyState===1) s.send(JSON.stringify({t:"ping", ts:Date.now()})); }, 2500);
    return ()=>{ clearInterval(pingIv); s.close(); };
  }, [enabled, myStand]);

  const sendState = (payload: any)=>{
    if(ws.current?.readyState===1){
      ws.current.send(JSON.stringify({t:"state", ...payload}));
    }
  };
  const sendHit = (dmg:number, move:string, crit:boolean)=>{
    ws.current?.send(JSON.stringify({t:"hit", dmg, move, crit}));
  };
  const sendSpecial = (skill:string)=>{
    ws.current?.send(JSON.stringify({t:"special", stand: myStand, skill}));
  };

  return { ...state, opp, sendState, sendHit, sendSpecial };
}
