"use client";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { StandId, getStand } from "@/lib/game/stands";
import { createMoriohScene, resizeBundle, SceneBundle } from "@/lib/three/scene";
import { buildFighter, updateFighterVisual, Fighter3D } from "@/lib/three/fighter";
import { calcDamage } from "@/lib/game/combat";
import { createAI, decide, aiTauntPython } from "@/lib/game/ai";
import { punchSfx, timeStopSfx, healSfx } from "@/lib/audio/sfx";
import { speak, VOICE_LINES } from "@/lib/audio/voice";
import HUD from "./HUD";
import TouchControls, { TouchState } from "./TouchControls";
import { hitFlash, spawnHitSparks } from "@/lib/three/standFX";

export default function Game({ playerStand, enemyStand, onExit }:{
  playerStand: StandId; enemyStand: StandId; onExit: ()=>void;
}){
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [toast,setToast]=useState<string>("");
  const [hitPop,setHitPop]=useState<string>("");
  const [tsOn,setTsOn]=useState(false);
  const [tsCount,setTsCount]=useState(5);
  const [gameOver,setGameOver]=useState<null|"win"|"lose"|"time">(null);

  const pS = getStand(playerStand);
  const eS = getStand(enemyStand);

  // HUD state react
  const [pHP,setPHP]=useState(pS.hp);
  const [eHP,setEHP]=useState(eS.hp);
  const [pSM,setPSM]=useState(100);
  const [eSM,setESM]=useState(100);
  const [timer,setTimer]=useState(99);

  const touchRef = useRef<TouchState>({moveX:0,moveY:0,punch:false,rush:false,stand:false,special:false,dash:false});
  const keys = useRef<Record<string,boolean>>({});

  useEffect(()=>{
    if(!canvasRef.current) return;
    const bundle = createMoriohScene(canvasRef.current);
    const { scene, camera, renderer, clock } = bundle;

    const player = buildFighter(pS, -5.5, 0);
    const enemy = buildFighter(eS, 5.5, 0, Math.PI);
    scene.add(player.group, enemy.group);

    const ai = createAI(enemyStand);

    let p_hp = pS.hp, e_hp = eS.hp;
    let p_sm = 100, e_sm = 100;
    let p_stand=false, e_stand=false;
    let p_punchCD=0, e_punchCD=0;
    let p_specialAt=0, e_specialAt=0;
    let p_rush=false, e_rush=false;
    let timeStop=false, tsEnd=0, tsOwner:"player"|"enemy"|null=null;
    let roundTimer=99, tAcc=0;
    let running=true;

    const onKey = (d:boolean)=>(ev:KeyboardEvent)=>{
      keys.current[ev.code]=d;
      if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(ev.code)) ev.preventDefault();
    };
    window.addEventListener("keydown", onKey(true));
    window.addEventListener("keyup", onKey(false));
    const onResize=()=>resizeBundle(bundle);
    window.addEventListener("resize", onResize);

    // taunt inicial
    setToast(`${pS.name} — ${pS.stand}!`);
    setTimeout(()=>setToast(""), 1900);
    speak(VOICE_LINES[pS.id]?.rush ?? pS.taunts[0], "ja-JP");

    let last = performance.now();
    let aiTimer=0;

    const loop = ()=>{
      if(!running) return;
      requestAnimationFrame(loop);
      const now = performance.now();
      const dt = Math.min((now-last)/1000, 0.033);
      last=now;
      const t = clock.getElapsedTime();

      // timer
      tAcc += dt;
      if(tAcc >= 1){ tAcc=0; roundTimer=Math.max(0, roundTimer-1); setTimer(roundTimer);
        if(roundTimer===0){ running=false; setGameOver("time"); return; }
      }

      // time stop
      const tsActive = timeStop && now < tsEnd;
      if(timeStop && !tsActive){ timeStop=false; tsOwner=null; setTsOn(false); }
      setTsOn(tsActive);
      if(tsActive) setTsCount(Math.ceil((tsEnd-now)/1000));
      const enemyFrozen = tsActive && tsOwner==="player";
      const playerFrozen = tsActive && tsOwner==="enemy";

      // INPUT – keyboard + touch merge
      const k = keys.current;
      const touch = touchRef.current;
      const inX = (k["KeyD"]?1:0) - (k["KeyA"]?1:0) + touch.moveX;
      const inZ = (k["KeyS"]?1:0) - (k["KeyW"]?1:0) + touch.moveY;
      const wantPunch = k["Space"] || k["MouseLeft"] || touch.punch;
      const wantRush = k["KeyF"] || touch.rush;
      const wantStandToggle = (k["KeyQ"] || touch.stand);
      const wantSpecial = (k["KeyE"] || touch.special);
      const wantDash = k["ShiftLeft"] || touch.dash;

      // PLAYER
      if(!playerFrozen && p_hp>0){
        const mv = new THREE.Vector3(inX,0,inZ);
        if(mv.lengthSq()>0.001){
          mv.normalize();
          const camAng = Math.atan2(camera.position.x - player.group.position.x, camera.position.z - player.group.position.z);
          mv.applyAxisAngle(new THREE.Vector3(0,1,0), camAng);
          const spd = pS.speed * (p_stand?1.34:1) * (wantDash?1.78:1);
          player.vel.x = THREE.MathUtils.lerp(player.vel.x, mv.x*spd, 0.29);
          player.vel.z = THREE.MathUtils.lerp(player.vel.z, mv.z*spd, 0.29);
          player.group.rotation.y = Math.atan2(mv.x, mv.z);
        } else { player.vel.x*=0.82; player.vel.z*=0.82; }
        player.group.position.x += player.vel.x;
        player.group.position.z += player.vel.z;
        const d = Math.hypot(player.group.position.x, player.group.position.z);
        if(d>21.8){ player.group.position.x *= 21.8/d; player.group.position.z *= 21.8/d; }

        // punch
        if(wantPunch && p_punchCD<=0){
          doHit(player, enemy, pS, eS, false);
          p_punchCD = 0.27;
        }
        p_punchCD = Math.max(0, p_punchCD - dt);

        // rush
        p_rush = wantRush && p_sm > 1.1;
        if(p_rush){
          p_sm -= 2.05;
          if(Math.random()<0.54) doHit(player, enemy, pS, eS, true);
          camera.position.x += (Math.random()-0.5)*0.028;
          camera.position.y += (Math.random()-0.5)*0.018;
        }

        // stand toggle edge
        if(wantStandToggle && !(player as any)._qLock){
          (player as any)._qLock = true;
          p_stand = !p_stand;
          setToast(p_stand ? `${pS.stand} !` : "Stand OFF");
          setTimeout(()=>setToast(""), 850);
        }
        if(!wantStandToggle) (player as any)._qLock = false;

        // special edge
        if(wantSpecial && !(player as any)._eLock){
          (player as any)._eLock = true;
          triggerSpecial("player");
        }
        if(!wantSpecial) (player as any)._eLock = false;
      }

      // stand meter
      if(p_stand && p_sm>0){ p_sm -= 0.76; if(p_sm<=0){p_sm=0; p_stand=false;} } else if(p_sm<100) p_sm += 0.36;
      if(pS.id==="josuke" && p_hp < pS.hp) { p_hp = Math.min(pS.hp, p_hp + 0.058); }

      // ENEMY AI
      if(!enemyFrozen && e_hp>0){
        aiTimer -= dt;
        const ex = enemy.group.position.x, ez = enemy.group.position.z;
        const px = player.group.position.x, pz = player.group.position.z;
        const dec = decide(ai, 
          {hp:e_hp, hpMax:eS.hp, x:ex, z:ez, standMeter:e_sm, standActive:e_stand, specialReady: (now/1000) > e_specialAt},
          {x:px, z:pz, hp:p_hp},
          eS, dt, tsActive
        );
        // move
        const s = eS.speed * (e_stand?1.3:1);
        enemy.vel.x = THREE.MathUtils.lerp(enemy.vel.x, dec.moveX * s, 0.24);
        enemy.vel.z = THREE.MathUtils.lerp(enemy.vel.z, dec.moveZ * s, 0.24);
        enemy.group.position.x += enemy.vel.x;
        enemy.group.position.z += enemy.vel.z;
        const ed = Math.hypot(enemy.group.position.x, enemy.group.position.z);
        if(ed>21.8){ enemy.group.position.x *= 21.8/ed; enemy.group.position.z *= 21.8/ed; }
        const lookdx = px-ex, lookdz = pz-ez;
        if(Math.abs(lookdx)+Math.abs(lookdz) > 0.01) enemy.group.rotation.y = Math.atan2(lookdx, lookdz);

        if(dec.punch && e_punchCD<=0){ doHit(enemy, player, eS, pS, false); e_punchCD=0.34; }
        e_punchCD = Math.max(0, e_punchCD-dt);
        e_rush = dec.rush && e_sm > 1;
        if(e_rush){ e_sm -= 1.7; if(Math.random()<0.5) doHit(enemy, player, eS, pS, true); }
        if(dec.toggleStand){ e_stand = !e_stand; }
        if(dec.special) triggerSpecial("enemy");
        if(dec.dash){ enemy.group.position.x += Math.cos(enemy.group.rotation.y)*0.9; enemy.group.position.z += Math.sin(enemy.group.rotation.y)*-0.1 + Math.sin(enemy.group.rotation.y)*0.9; }
      }
      if(e_stand && e_sm>0){ e_sm -= 0.71; if(e_sm<=0){e_sm=0; e_stand=false;} } else if(e_sm<100) e_sm += 0.33;
      if(eS.id==="josuke" && e_hp < eS.hp) e_hp = Math.min(eS.hp, e_hp + 0.052);

      updateFighterVisual(player, p_stand, p_rush, t);
      updateFighterVisual(enemy, e_stand, e_rush, t);

      // camera follow
      const targetCam = new THREE.Vector3(
        player.group.position.x - Math.sin(player.group.rotation.y)*7.9,
        4.55,
        player.group.position.z - Math.cos(player.group.rotation.y)*7.9
      );
      camera.position.lerp(targetCam, 0.095);
      camera.lookAt(player.group.position.x, 1.6, player.group.position.z);

      // sync react HUD
      setPHP(p_hp); setEHP(e_hp); setPSM(Math.max(0,Math.min(100,p_sm))); setESM(Math.max(0,Math.min(100,e_sm)));

      renderer.render(scene, camera);

      function doHit(att:Fighter3D, tgt:Fighter3D, aSt: typeof pS, tSt: typeof eS, rush:boolean){
        const dist = att.group.position.distanceTo(tgt.group.position);
        if(dist > 3.05) return;
        const res = calcDamage(aSt, tSt, { rush, standActive: att===player ? p_stand : e_stand, timeStop: tsActive });
        if(att===enemy){ p_hp = Math.max(0, p_hp - res.damage); }
        else { e_hp = Math.max(0, e_hp - res.damage); }
        hitFlash(tgt.body);
        spawnHitSparks(scene, tgt.group.position, 0xffd54a);
        punchSfx(rush);
        if(rush && Math.random()<0.22){
          setHitPop(aSt.rushLabel+"!");
          setTimeout(()=>setHitPop(""), 520);
        }
        if((att===enemy ? p_hp : e_hp) <= 0){
          running=false;
          setGameOver(att===player ? "win" : "lose");
        }
      }

      function triggerSpecial(owner:"player"|"enemy"){
        const st = owner==="player" ? pS : eS;
        const lastAt = owner==="player" ? p_specialAt : e_specialAt;
        const nowSec = now/1000;
        if(nowSec < lastAt) return;
        if(owner==="player") p_specialAt = nowSec + st.specialCD;
        else e_specialAt = nowSec + st.specialCD;

        // @ts-ignore RTZ / timeAccel / infiniteSpin
        const rtz = (st as any).rtz;
        const timeAccel = (st as any).timeAccel;
        const infiniteSpin = (st as any).infiniteSpin;

        // GER – Return to Zero
        if(rtz){
          // full heal + nullify enemy + 7s invuln aura
          if(owner==="player"){ p_hp = pS.hp; p_sm = 100; e_hp = Math.max(15, e_hp - 12); }
          else { e_hp = eS.hp; e_sm = 100; p_hp = Math.max(15, p_hp - 12); }
          setToast("GOLD EXPERIENCE REQUIEM – RETURN TO ZERO!");
          setHitPop("YOU WILL NEVER REACH THE TRUTH");
          speak("muda muda muda muda muda", "ja-JP");
          healSfx();
          // 4s RTZ field – reflect damage
          const rtzEnd = now + 7000;
          const rtzTick = setInterval(()=>{
            if(Date.now() > rtzEnd){ clearInterval(rtzTick); return; }
            if(owner==="player" && e_rush){ e_hp = Math.max(0, e_hp - 4.5); }
            if(owner==="enemy" && p_rush){ p_hp = Math.max(0, p_hp - 4.5); }
          }, 160);
          setTimeout(()=>{ setToast(""); setHitPop(""); }, 1800);
          return;
        }

        // Pucci – Made in Heaven – time acceleration
        if(timeAccel){
          // accelerate game speed 2.6x for 6s, owner moves 2.2x faster
          setToast("MADE IN HEAVEN – TIME ACCELERATES!!");
          speak("meido in hevun", "ja-JP");
          // visual handled by timestop overlay tint cyan
          const accelEnd = now + 6000;
          const origSpdP = pS.speed, origSpdE = eS.speed;
          if(owner==="player"){ (pS as any).speed *= 2.35; } else { (eS as any).speed *= 2.35; }
          setTimeout(()=>{
            pS.speed = origSpdP; eS.speed = origSpdE;
            setToast("");
          }, 6000);
          // damage over time to opponent – universe crush
          let ticks = 0;
          const dot = setInterval(()=>{
            ticks++;
            if(ticks>12){ clearInterval(dot); return; }
            if(owner==="player") e_hp = Math.max(0, e_hp - 3.2);
            else p_hp = Math.max(0, p_hp - 3.2);
          }, 420);
          return;
        }

        // Johnny – Tusk Act 4 – Infinite Spin
        if(infiniteSpin){
          setToast("TUSK ACT 4 – INFINITE ROTATION!");
          setHitPop("CHUMIMIMIN – ORA!");
          speak("ora ora ora ora", "ja-JP");
          // nail barrage – 8 hits ignore defense
          let nails = 0;
          const nailIv = setInterval(()=>{
            nails++;
            const dmg = 14 + Math.random()*4; // ignore defense
            if(owner==="player"){ e_hp = Math.max(0, e_hp - dmg); spawnHitSparks(scene, enemy.group.position, 0xffe0ff); }
            else { p_hp = Math.max(0, p_hp - dmg); spawnHitSparks(scene, player.group.position, 0xffe0ff); }
            punchSfx(true);
            if(nails>=8){ clearInterval(nailIv); setTimeout(()=>setHitPop(""), 400); }
          }, 210);
          // dimensional DOT 5s
          setTimeout(()=>{
            let dot=0;
            const dotIv=setInterval(()=>{dot++;
              if(owner==="player") e_hp = Math.max(0, e_hp - 2.4);
              else p_hp = Math.max(0, p_hp - 2.4);
              if(dot>=10) clearInterval(dotIv);
            }, 480);
          }, 1800);
          setTimeout(()=>setToast(""), 1600);
          return;
        }

        if(st.heal){
          if(owner==="player"){ p_hp = Math.min(pS.hp, p_hp + st.heal!); } else { e_hp = Math.min(eS.hp, e_hp + st.heal!); }
          healSfx();
          setToast(`${st.specialName}! • GREAT!`);
          setTimeout(()=>setToast(""), 1300);
          speak(st.id==="josuke" ? "kureijii daiyamondo" : "gorudo ekusuperiensu", "ja-JP");
          return;
        }
        if(st.tsDuration){
          timeStop = true; tsOwner = owner; tsEnd = now + st.tsDuration*1000;
          timeStopSfx(true);
          setToast(owner==="player" ? `${st.specialName}! TOKI WO TOMARE!` : "ZA WARUDO!");
          setTimeout(()=>setToast(""), 1700);
          speak(st.id==="dio" ? "za warudo toki wo tomare" : "toki wo tomare", "ja-JP");
          // Road Roller – Dio
          if(st.id==="dio"){
            setTimeout(()=>{
              if(timeStop && tsOwner===owner){
                if(owner==="player"){ e_hp = Math.max(0, e_hp - 24); } else { p_hp = Math.max(0, p_hp - 24); }
                setHitPop("ROAD ROLLER DA!");
                setTimeout(()=>setHitPop(""), 650);
                punchSfx(true);
              }
            }, 2100);
          }
          return;
        }
        // Jolyne string / Giorno / Kira
        if(st.id==="jolyne"){
          // stun
          setToast("STRING BARRAGE!");
          setTimeout(()=>setToast(""),900);
          if(owner==="player"){ e_hp = Math.max(0, e_hp - 18);} else { p_hp = Math.max(0, p_hp - 18);}
        } else if(st.id==="giorno"){
          if(owner==="player"){ p_hp = Math.min(pS.hp, p_hp + 22);} else { e_hp = Math.min(eS.hp, e_hp + 22);}
          setToast("LIFE GIVER – Gold Experience!");
          setTimeout(()=>setToast(""),1200);
          healSfx();
        } else if(st.id==="kira"){
          const dmg = 29;
          if(owner==="player"){ e_hp = Math.max(0, e_hp - dmg);} else { p_hp = Math.max(0, p_hp - dmg);}
          setToast("SHEER HEART ATTACK!");
          setHitPop("BOMB!");
          setTimeout(()=>{ setToast(""); setHitPop(""); },900);
          punchSfx(true);
        }
      }
    };
    loop();

    const cleanup = ()=>{
      running=false;
      window.removeEventListener("keydown", onKey(true) as any);
      window.removeEventListener("keyup", onKey(false) as any);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
    };
    return cleanup;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playerStand, enemyStand]);

  // keyboard global for mouse click punch
  useEffect(()=>{
    const d = (e:MouseEvent)=>{ if(e.button===0) (document as any)._mouse0 = true; };
    const u = ()=>{ (document as any)._mouse0 = false; };
    window.addEventListener("mousedown", d); window.addEventListener("mouseup", u);
    return ()=>{ window.removeEventListener("mousedown", d); window.removeEventListener("mouseup", u); }
  },[]);

  return (
    <div className="relative w-screen h-[100dvh] bg-[#0a0014] overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />

      {/* time stop overlay */}
      <div id="timestop-fx" className={`pointer-events-none fixed inset-0 z-[25] transition-all duration-200 ${tsOn ? "opacity-100" : "opacity-0"}`}
        style={{background:"rgba(230,230,240,0.07)", backdropFilter: tsOn ? "grayscale(1) contrast(1.25) brightness(.72)" : "none"}}>
        {tsOn && (
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="font-jojo text-[clamp(42px,9vw,120px)] text-[#fff8e0]" style={{textShadow:"0 0 30px #fff,0 0 60px #ffd700,4px 4px 0 #000", transform:"rotate(-4deg)"}}>
              ZA WARUDO
            </div>
            <div className="text-[#ffeeb3] tracking-[7px] text-[18px] md:text-[22px] mt-2">TOKI WO TOMARE!</div>
            <div className="font-jojo text-[56px] text-[#fffbe8] mt-8" style={{textShadow:"0 0 22px #fff"}}>{tsCount}</div>
          </div>
        )}
      </div>

      <HUD
        player={getStand(playerStand)}
        enemy={getStand(enemyStand)}
        pHP={pHP} eHP={eHP}
        pMax={getStand(playerStand).hp}
        eMax={getStand(enemyStand).hp}
        pSM={pSM} eSM={eSM}
        timer={timer}
        round={1}
      />

      {/* hit pop */}
      {hitPop && (
        <div className="pointer-events-none fixed left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 z-[30] font-jojo text-[44px] md:text-[60px] text-jojo-gold animate-ora"
          style={{textShadow:"0 0 18px #ff0066,3px 3px 0 #000"}}>{hitPop}</div>
      )}

      {/* taunt */}
      {toast && (
        <div className="pointer-events-none fixed left-1/2 bottom-[150px] md:bottom-[168px] -translate-x-1/2 z-30 bg-[#080012d7] border border-[#ffd70066] px-5 py-[10px] rounded-xl text-[#fff0c0] tracking-wider text-[14px] md:text-[15px] backdrop-blur shadow-jojo max-w-[88vw] text-center">
          {toast}
        </div>
      )}

      <TouchControls
        onChange={(s)=> Object.assign(touchRef.current, s)}
        rushLabel={getStand(playerStand).rushLabel}
        specialLabel={getStand(playerStand).specialName}
      />

      {gameOver && (
        <div className="fixed inset-0 z-50 bg-[#05000ee8] flex flex-col items-center justify-center text-center px-6">
          <div className="font-jojo text-[clamp(36px,7vw,88px)] text-jojo-gold" style={{textShadow:"0 0 30px #ff0088"}}>
            {gameOver==="win" ? "ORA ORA ORA — WIN" : gameOver==="lose" ? "MUDA MUDA — LOSE" : "TIME UP"}
          </div>
          <div className="text-[#d8c7ff] mt-3">
            {gameOver==="win"
              ? `${getStand(playerStand).name} / ${getStand(playerStand).stand} vence!`
              : `${getStand(enemyStand).name} / ${getStand(enemyStand).stand} vence!`}
          </div>
          <div className="flex gap-4 mt-7">
            <button onClick={onExit} className="btn-jojo">REMATCH</button>
            <button onClick={onExit} className="px-6 py-3 rounded-xl font-bebas text-xl tracking-wider border-2 border-jojo-purple bg-[#1a0038aa]">TROCAR STAND</button>
          </div>
          <div className="text-[11px] text-[#a98ccd] mt-5 max-w-xl">
            Feito com Antigravity Awesome Skills • threejs-skills • ai-agent-development • shader-programming-glsl • vercel-ai-sdk-expert
          </div>
        </div>
      )}
    </div>
  );
}
