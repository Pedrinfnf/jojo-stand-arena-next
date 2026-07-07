export function speak(text: string, lang = "ja-JP", rate = 0.98, pitch = 0.92){
  try{
    if(typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang; u.rate = rate; u.pitch = pitch; u.volume = 0.98;
    const v = speechSynthesis.getVoices().find(v => v.lang.startsWith(lang.split("-")[0]));
    if(v) u.voice = v;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  }catch{}
}

export const VOICE_LINES = {
  jotaro: { rush:"ora ora ora ora ora", special:"sutaa purachina za warudo", win:"yare yare daze" },
  dio: { rush:"muda muda muda muda", special:"za warudo toki wo tomare", win:"wryyyyy" },
  josuke: { rush:"dora dora dora dora", special:"kureijii daiyamondo", win:"great" },
  giorno: { rush:"muda muda muda", special:"gorudo ekusuperiensu", win:"i have a dream" },
  jolyne: { rush:"ora ora ora", special:"suton furi", win:"yare yare dawa" },
  kira: { rush:"kira kuīn", special:"baito za dasuto", win:"kira yoshikage" },
  ger: { rush:"muda muda muda muda muda muda", special:"gorudo ekusuperiensu rekuiemu", win:"you will never reach the truth" },
  pucci: { rush:"made in heaven", special:"meido in hevun toki kasoku", win:"ten ni todoku" },
  johnny: { rush:"ora ora ora ora", special:"tasuku akuto fo", win:"nail bullet lesson 5" },
} as const;
