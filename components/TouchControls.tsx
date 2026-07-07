"use client";
import { useRef } from "react";

export type TouchState = {
  moveX: number;
  moveY: number;
  punch: boolean;
  rush: boolean;
  stand: boolean;
  special: boolean;
  dash: boolean;
};

export default function TouchControls({
  onChange, rushLabel, specialLabel
}: {
  onChange: (s: Partial<TouchState>) => void;
  rushLabel: string;
  specialLabel: string;
}){
  const joyRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const handleJoy = (e: React.TouchEvent | React.MouseEvent) => {
    const el = joyRef.current; if(!el) return;
    const rect = el.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0]?.clientX ?? 0 : (e as React.MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0]?.clientY ?? 0 : (e as React.MouseEvent).clientY;
    const cx = rect.left + rect.width/2;
    const cy = rect.top + rect.height/2;
    let dx = (clientX - cx) / (rect.width/2);
    let dy = (clientY - cy) / (rect.height/2);
    const mag = Math.hypot(dx, dy);
    if(mag > 1){ dx/=mag; dy/=mag; }
    onChange({ moveX: dx, moveY: dy });
  };

  const endJoy = ()=> onChange({ moveX:0, moveY:0 });

  const btn = (label:string, sub:string, key: keyof TouchState, color="") => (
    <button
      className={`touch-btn rounded-2xl border-2 px-[14px] py-[13px] md:px-[18px] md:py-[15px] font-bebas text-[17px] md:text-[20px] tracking-wider shadow-jojo ${color}`}
      style={{background:"rgba(18,0,34,0.78)", borderColor:"rgba(255,215,0,.55)", minWidth:84}}
      onTouchStart={(ev)=>{ev.preventDefault(); onChange({[key]: true} as any)}}
      onTouchEnd={(ev)=>{ev.preventDefault(); onChange({[key]: false} as any)}}
      onMouseDown={()=>onChange({[key]: true} as any)}
      onMouseUp={()=>onChange({[key]: false} as any)}
    >
      <div>{label}</div>
      <div className="text-[10px] text-[#bdefff] tracking-widest">{sub}</div>
    </button>
  );

  return (
    <div className="pointer-events-auto fixed inset-x-0 bottom-0 z-30 safe-bottom">
      {/* mobile layout */}
      <div className="md:hidden px-3 pb-3">
        <div className="flex justify-between items-end gap-3">
          {/* joystick */}
          <div
            ref={joyRef}
            onTouchStart={(e)=>{dragging.current=true; handleJoy(e)}}
            onTouchMove={(e)=> dragging.current && handleJoy(e)}
            onTouchEnd={()=>{dragging.current=false; endJoy()}}
            className="w-[138px] h-[138px] rounded-full border-[3px] border-[#7b2dffaa] bg-[#140022aa] backdrop-blur relative"
          >
            <div className="absolute left-1/2 top-1/2 w-11 h-11 -ml-[22px] -mt-[22px] rounded-full bg-[#ffd70066] border border-[#ffd700] pointer-events-none" />
            <div className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[10px] text-[#ddc8ff] tracking-widest">MOVE</div>
          </div>

          {/* right buttons 2x2 */}
          <div className="grid grid-cols-2 gap-[10px]">
            {btn("PUNCH","A","punch")}
            {btn(rushLabel,"B","rush","")}
            {btn("STAND","X","stand","")}
            {btn(specialLabel,"Y","special","")}
          </div>
        </div>
        <div className="flex justify-between mt-2 text-[10px] text-[#cbb8ff] tracking-wider px-1">
          <span>WASD • Mouse • SHIFT dash • F rush • Q stand • E especial</span>
          <button
            className="underline"
            onTouchStart={(e)=>{e.preventDefault(); onChange({dash:true})}}
            onTouchEnd={(e)=>{e.preventDefault(); onChange({dash:false})}}
          >DASH</button>
        </div>
      </div>

      {/* desktop skill bar */}
      <div className="hidden md:flex items-end justify-between px-8 pb-5 bg-gradient-to-t from-[#0a0018f2] via-[#0a0018c8] to-transparent">
        <div className="text-[#e6d5ff] font-bebas text-[16px] leading-snug" style={{textShadow:"1px 1px 2px #000"}}>
          <b className="text-jojo-gold">WASD</b> mover • <b className="text-jojo-gold">MOUSE</b> mira • <b className="text-jojo-gold">SHIFT</b> dash<br/>
          <b className="text-jojo-gold">LMB / ESPAÇO</b> soco • <b className="text-jojo-gold">F</b> RUSH • <b className="text-jojo-gold">Q</b> Stand • <b className="text-jojo-gold">E</b> Especial
        </div>
        <div className="flex gap-3">
          <div className="skill-pill ready"><b>PUNCH</b><div className="text-[11px] text-[#bdeaff]">LMB</div></div>
          <div className="skill-pill ready"><b>{rushLabel}</b><div className="text-[11px] text-[#bdeaff]">F HOLD</div></div>
          <div className="skill-pill ready"><b>STAND</b><div className="text-[11px] text-[#bdeaff]">Q</div></div>
          <div className="skill-pill ready"><b>{specialLabel}</b><div className="text-[11px] text-[#bdeaff]">E</div></div>
        </div>
      </div>
    </div>
  );
}
