"use client";
import { StandStats } from "@/lib/game/stands";

export default function HUD({
  player, enemy,
  pHP, eHP, pMax, eMax,
  pSM, eSM, timer, round
}: {
  player: StandStats; enemy: StandStats;
  pHP:number; eHP:number; pMax:number; eMax:number;
  pSM:number; eSM:number; timer:number; round:number;
}){
  const pPct = Math.max(0, pHP / pMax * 100);
  const ePct = Math.max(0, eHP / eMax * 100);

  return (
    <div className="pointer-events-none absolute inset-0 z-20 font-bebas">
      <div className="flex flex-col md:flex-row justify-between gap-2 md:gap-7 px-3 md:px-8 pt-3 md:pt-5">
        {/* player */}
        <div className="flex-1 max-w-[520px]">
          <div className="flex items-baseline gap-3 text-[22px] md:text-[30px] tracking-wider jojo-hud">
            <span>{player.name}</span>
            <span className="text-jojo-gold text-[13px] md:text-[15px]">{player.stand}</span>
          </div>
          <div className="hp-bar-jojo">
            <div className="hp-fill" style={{ width: `${pPct}%` }} />
            <div className="absolute inset-0 flex items-center px-3 text-white text-[13px] md:text-[15px] font-ui" style={{ transform:"skewX(7deg)"}}>
              {Math.ceil(pHP)} / {pMax}
            </div>
          </div>
          <div className="stand-meter-jojo mt-[7px]">
            <div className="h-full bg-gradient-to-r from-jojo-cyan to-jojo-purple" style={{width: `${pSM}%`}}/>
          </div>
          <div className="text-jojo-cyan text-[11px] md:text-[13px] tracking-[2px] mt-1">STAND POWER</div>
        </div>

        {/* center timer */}
        <div className="order-first md:order-none text-center mx-auto">
          <div className="text-white/90 tracking-[4px] text-[11px] md:text-[13px]">JOJO STAND BATTLE</div>
          <div className="font-jojo text-[44px] md:text-[56px] text-jojo-gold leading-none" style={{textShadow:"0 0 22px #ff00aa, 3px 3px 0 #000"}}>{timer}</div>
          <div className="text-white/80 tracking-widest text-[11px]">ROUND {round}</div>
        </div>

        {/* enemy */}
        <div className="flex-1 max-w-[520px] md:text-right">
          <div className="flex items-baseline gap-3 md:justify-end text-[22px] md:text-[30px] tracking-wider jojo-hud">
            <span className="text-jojo-gold text-[13px] md:text-[15px] order-2 md:order-1">{enemy.stand}</span>
            <span className="order-1 md:order-2">{enemy.name}</span>
          </div>
          <div className="hp-bar-jojo">
            <div className="hp-fill enemy" style={{ width: `${ePct}%` }} />
            <div className="absolute inset-0 flex items-center justify-end px-3 text-white text-[13px] md:text-[15px] font-ui" style={{ transform:"skewX(7deg)"}}>
              {Math.ceil(eHP)} / {eMax}
            </div>
          </div>
          <div className="stand-meter-jojo mt-[7px]">
            <div className="h-full bg-gradient-to-r from-jojo-cyan to-jojo-purple" style={{width: `${eSM}%`}}/>
          </div>
          <div className="text-jojo-cyan text-[11px] md:text-[13px] tracking-[2px] mt-1 md:text-right">STAND POWER</div>
        </div>
      </div>
    </div>
  );
}
