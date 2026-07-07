let ctx: AudioContext | null = null;
function ac(){ if(!ctx) ctx = new (window.AudioContext || (window as any).webkitAudioContext)(); return ctx!; }

export function punchSfx(rush=false){
  try{
    const a = ac();
    const o = a.createOscillator();
    const g = a.createGain();
    o.connect(g); g.connect(a.destination);
    o.type = rush ? "sawtooth" : "square";
    o.frequency.value = rush ? 215 + Math.random()*95 : 148;
    g.gain.setValueAtTime(0.20, a.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + (rush?0.095:0.14));
    o.start(); o.stop(a.currentTime + 0.15);
  }catch{}
}

export function timeStopSfx(on: boolean){
  try{
    const a = ac();
    const o = a.createOscillator();
    const g = a.createGain();
    o.connect(g); g.connect(a.destination);
    o.type = "sine";
    o.frequency.setValueAtTime(on ? 440 : 220, a.currentTime);
    if(on) o.frequency.exponentialRampToValueAtTime(62, a.currentTime + 0.75);
    g.gain.setValueAtTime(0.14, a.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 0.9);
    o.start(); o.stop(a.currentTime + 0.95);
  }catch{}
}

export function healSfx(){
  try{
    const a = ac();
    [523,659,784,1046].forEach((f,i)=>{
      const o=a.createOscillator(); const g=a.createGain();
      o.connect(g); g.connect(a.destination);
      o.frequency.value=f; o.type="sine";
      const t=a.currentTime + i*0.07;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.13, t+0.03);
      g.gain.exponentialRampToValueAtTime(0.001, t+0.42);
      o.start(t); o.stop(t+0.44);
    });
  }catch{}
}
