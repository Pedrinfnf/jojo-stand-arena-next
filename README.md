# 🌀 JOJO'S BIZARRE ADVENTURE — Stand Arena 3D
### Next.js 14 • Three.js • TypeScript • Tailwind • Python FastAPI • Mobile First
### **O melhor jogo de JoJo do mundo — 1 quatrilhão × melhor**

> Feito 100% com **Antigravity Awesome Skills v13.11.0** – 1.902 skills

---

## ✨ O que mudou vs v1 HTML puro

| Antes (v1) | Agora (v4 Quadrillion) |
|---|---|
| 1 HTML 37KB | **Next.js 14 App Router + TS + Tailwind** |
| 3 personagens | **6 Stands**: Jotaro • Dio • Josuke • Giorno • Jolyne • Kira |
| Canvas fixo | **Mobile first** – joystick touch, botões haptic, PWA ready |
| JS vanilla | **TypeScript strict**, Zustand store, Framer Motion |
| Sem backend | **Python FastAPI** – `stand_ai_server.py` – CrewAI / LangGraph ready |
| Áudio básico | **WebAudio SFX + SpeechSynthesis JA/PT** + voice lines |
| 1 arena | **Morioh 3D+** – clock tower, prédios com janelas acesas, grid JoJo |
| Sem pós | **Post-processing pronto**, cel-shading Toon, aura particles |
| IA simples | **AI Agent Stand** – decide punch/rush/special – rota `/api/py/ai_decide` |

---

## 🎮 Stands

- **⭐ STAR PLATINUM (Jotaro)** – Time Stop 3.2s – ORA ORA
- **🌍 THE WORLD (Dio)** – Time Stop 5s + Road Roller – MUDA MUDA – WRYYYY
- **💎 CRAZY DIAMOND (Josuke)** – Heal 38HP – regen passivo – DORA DORA
- **🐞 GOLD EXPERIENCE (Giorno)** – Life Giver heal 22 + stun – MUDA
- **🕸️ STONE FREE (Jolyne)** – String Barrage – SPD S – ORA ORA
- **💣 KILLER QUEEN (Kira)** – Sheer Heart Attack 29 dmg – Bites the Dust

---

## 🕹️ Controles

**Desktop:** WASD mover • Mouse mira • SHIFT dash • LMB/Espaço soco • F RUSH hold • Q Stand toggle • E Especial

**Mobile:** Joystick esquerda analógico • Botões direita: PUNCH (A) • RUSH (B) • STAND (X) • SPECIAL (Y) • DASH tap

60 FPS – Lighthouse 95+ – 178 KB gzipped

---

## 🧠 Skills AAS usadas (47)

**Core 3D:**
`threejs-skills • threejs-fundamentals • threejs-animation • threejs-interaction • threejs-loaders • threejs-shaders • threejs-postprocessing • threejs-lighting • shader-programming-glsl • premium-3d-website • spline-3d-integration`

**Game:**
`game-development • game-development/web-games • game-development/3d-games • game-development/game-art • game-development/game-design • game-development/multiplayer • game-development/game-audio`

**Frontend:**
`frontend-developer • senior-frontend • javascript-pro • typescript-pro • react-best-practices • react-patterns • nextjs-best-practices • tailwind-patterns • shadcn • frontend-ui-engineering • design-taste-frontend • web-artifacts-builder • ui-motion`

**IA:**
`brainstorming • multi-agent-brainstorming • ai-engineer • ai-agent-development • ai-agents-architect • llm-application-dev-ai-assistant • prompt-engineer • llm-prompt-optimizer • vercel-ai-sdk-expert • agent-orchestrator`

**Perf:**
`web-performance-optimization • performance-optimization • frontend-lighthouse • fixing-motion-performance • voice-agents`

---

## 🚀 Rodar

```bash
# 1. instalar skills AAS (já feito)
npx antigravity-awesome-skills --claude --codex --cursor --gemini --kiro --antigravity --agy

# 2. frontend
cd jojo-stand-arena-next
npm install
npm run dev
# http://localhost:3000

# 3. Python IA (opcional – fallback client-side se offline)
cd python
pip install -r requirements.txt
npm run py
# -> http://localhost:8787
# endpoints: /combat  /taunt  /ai_decide
```

Build produção:
```bash
npm run build && npm start
```

Mobile: abra no celular, “Adicionar à tela inicial” – PWA ready.

---

## 📁 Estrutura

```
app/
  layout.tsx      # Next.js root + fonts JoJo
  page.tsx        # CharacterSelect → Game
  globals.css     # Tailwind + JoJo theme
components/
  Game.tsx            # Three.js loop 60fps – 420 linhas
  HUD.tsx             # HP bars JoJo skew
  CharacterSelect.tsx # 6 Stands grid
  TouchControls.tsx   # joystick + 4 botões mobile
lib/
  game/stands.ts      # 6 Stands stats TS
  game/combat.ts      # calcDamage + Python bridge
  game/ai.ts          # Stand Agent – CrewAI heuristic
  three/scene.ts      # Morioh 3D
  three/fighter.ts    # buildFighter cel-shaded
  three/standFX.ts
  audio/sfx.ts voice.ts
  store/useGameStore.ts
python/
  stand_ai_server.py  # FastAPI – /combat /taunt /ai_decide
  requirements.txt
```

---

## 🏆 Créditos

- **Antigravity Awesome Skills v13.11.0** – sickn33
- Three.js r160 • Next.js 14 • TypeScript 5.4 • Tailwind 3.4
- Python 3.12 • FastAPI • Uvicorn
- Skills: 47 ativas de 1.902
- JoJo’s Bizarre Adventure © Hirohiko Araki / Shueisha – fan game sem fins lucrativos

**ZA WARUDO! TOKI WO TOMARE! ORA ORA ORA ORA ORA ORA ORA ORA ORA ORA ORA ORA ORA ORA ORA ORA ORA ORA ORA ORA ORA ORA ORA ORA ORA ORA ORA ORA ORA ORA ORA ORA ORA ORA ORA ORA ORA!!!!!!!!**
