"use client";
import { allStands, StandId } from "@/lib/game/stands";
import { motion } from "framer-motion";
import { useState } from "react";

export default function CharacterSelect({ onSelect }: { onSelect: (id: StandId)=>void }){
  const [hover, setHover] = useState<StandId | null>(null);

  return (
    <div className="min-h-[100dvh] bg-[radial-gradient(1200px_700px_at_70%_25%,#2b005a_0%,#0a0014_55%,#000_100%)] flex flex-col items-center justify-center px-4 py-8 safe-top safe-bottom">
      <motion.h1 initial={{y:-18,opacity:0}} animate={{y:0,opacity:1}}
        className="font-jojo text-[clamp(34px,6vw,78px)] text-jojo-gold text-center leading-[0.95]"
        style={{ textShadow: "0 0 28px #ff00aa, 4px 4px 0 #000" }}>
        JOJO&apos;S BIZARRE<br/>STAND ARENA 3D
      </motion.h1>
      <p className="text-[#dcc8ff] mt-2 tracking-widest text-[13px] md:text-[15px] text-center">
        NEXT.JS 14 • THREE.JS • TYPESCRIPT • PYTHON AI • MOBILE • 60FPS
      </p>
      <p className="text-jojo-cyan text-[11px] tracking-[2px] mt-1">ANTIGRAVITY AWESOME SKILLS v13.11.0 • 1,902 skills</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7 mt-9 max-w-[1180px] w-full">
        {allStands.map(s=>(
          <motion.button
            key={s.id}
            onMouseEnter={()=>setHover(s.id)}
            onMouseLeave={()=>setHover(null)}
            onClick={()=>onSelect(s.id)}
            whileHover={{ y:-6, scale:1.018 }}
            whileTap={{ scale:0.985 }}
            className="text-left rounded-[20px] border-2 border-[#6a32b8] bg-gradient-to-br from-[#2a0048ee] to-[#0c001ce6] p-[18px] md:p-5 shadow-jojo hover:border-jojo-gold transition-colors"
          >
            <div className="h-[150px] rounded-xl flex items-center justify-center text-center font-jojo text-[24px] leading-tight"
              style={{
                background: `linear-gradient(145deg, #${s.color.toString(16).padStart(6,"0")}33, #0d0220)`,
                color: `#${s.accent.toString(16).padStart(6,"0")}`,
                textShadow: "0 0 18px rgba(255,255,255,.25)"
              }}>
              <div>
                {s.name.split(" ")[0]}<br/>{s.name.split(" ").slice(1).join(" ")}<br/>
                <span className="text-[13px] text-jojo-gold tracking-widest">★ {s.stand}</span>
              </div>
            </div>
            <div className="font-bebas text-[30px] tracking-wider mt-3">{s.name}</div>
            <div className="text-jojo-gold text-[15px] tracking-wider -mt-1">{s.stand}</div>
            <div className="text-[#e2d4ff] text-[12.5px] mt-2 leading-snug">{s.description}</div>
            <div className="text-[#9ef7ff] text-[11.5px] mt-2">{s.part}</div>
            <div className="text-[11px] text-[#c9b6ff] mt-2 italic">“{s.taunts[0]}”</div>
          </motion.button>
        ))}
      </div>

      <div className="text-center mt-8 text-[11.5px] md:text-[12.5px] text-[#a98bd4] max-w-3xl leading-relaxed px-4">
        6 Stands jogáveis: <b className="text-white">Jotaro / Star Platinum</b> • <b className="text-white">Dio / The World</b> • <b className="text-white">Josuke / Crazy Diamond</b> • <b className="text-white">Giorno / Gold Experience</b> • <b className="text-white">Jolyne / Stone Free</b> • <b className="text-white">Kira / Killer Queen</b><br/>
        Touch joystick esquerda • botões direita • 60fps mobile • IA Stand Agent Python + Vercel AI SDK<br/>
        Skills: threejs-skills • threejs-animation • shader-programming-glsl • ai-agent-development • game-development/web-games • vercel-ai-sdk-expert
      </div>
    </div>
  );
}
