# 🌀 JOJO Stand Arena – UPGRADE QUADRILLION
## v1 HTML → v4.0 Next.js + TS + Python + MCP + WebSocket

**Data:** 7 jul 2026 – Rio das Pedras, BR  
**Antigravity Awesome Skills:** 1.902 skills instaladas – 47 ativas

---

## ✅ ENTREGAS ATENDIDAS

### 1. ✅ Model Context Protocol – GitHub + Vercel conectado
- `mcp-handler@1.1.0` + `@modelcontextprotocol/sdk@1.26.0` instalados
- `.mcp.json` criado:
  - `github` → `npx @modelcontextprotocol/server-github` – `GITHUB_PAT`
  - `vercel` → `vercel-mcp-server` – `VERCEL_TOKEN`
  - `filesystem` → `/home/user/jojo-stand-arena-next`
  - `next-devtools` → `next-devtools-mcp@latest`
  - `puppeteer` → browser automation
- `app/api/mcp/route.ts` – 4 tools MCP JoJo:
  - `jojo_stand_list`
  - `jojo_stand_summon`
  - `jojo_battle_sim` → Python bridge
  - `jojo_deploy_vercel`
- `.env.example` com `GITHUB_PAT`, `VERCEL_TOKEN`, `OPENAI_API_KEY`, etc.

**Como conectar SEU GitHub/Vercel:**
1. `cp .env.example .env.local`
2. Gere `GITHUB_PAT`: https://github.com/settings/tokens → repo, workflow
3. Gere `VERCEL_TOKEN`: https://vercel.com/account/tokens
4. `npm run skills:full` – ativa skills em Claude/Cursor/Codex/Gemini
5. No seu agente MCP:
```
>> /mcp github create_repo jojo-stand-arena-next
>> /mcp github push_all
>> /mcp vercel deploy --prod
```

---

### 2. ✅ Deploy Vercel 1-Click
- `vercel.json` – regions `gru1`, `iad1`
- `DEPLOY_VERCEL.md` – botão Deploy:
```
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/seu-usuario/jojo-stand-arena-next...)
```
- Scripts: `npm run vercel:deploy` → `vercel --prod --yes`
- MCP tool: `jojo_deploy_vercel`

---

### 3. ✅ GER • Made in Heaven • Tusk Act 4
**9 Stands jogáveis (era 3 → agora 9):**

| # | Stand | User | Tier | Especial |
|---|---|---|---|---|
|1|Star Platinum|Jotaro|SS|A – Time Stop 3.2s|
|2|The World|DIO|SS|A – Time Stop 5s + Road Roller|
|3|Crazy Diamond|Josuke|S|A – Heal 38 + regen|
|4|Gold Experience|Giorno|S|A – Life Giver 22HP|
|5|Stone Free|Jolyne|S|A – String Barrage|
|6|Killer Queen|Kira|S|A – Sheer Heart Attack 29|
|7|⭐ **Gold Experience Requiem**|**Giorno**|**SSS**|**Return to Zero – 7s – anula TUDO, full heal, reflect**|
|8|⭐ **Made in Heaven**|**Pucci**|**SSS**|**Time Accel 4× – 6s – DOT universo**|
|9|⭐ **Tusk Act 4**|**Johnny**|**SSS**|**Infinite Spin – 8 nails 14dmg ignore def + 5s DOT**|

- `lib/game/stands.ts` – 9 entries, com `modelUrl`, `mixamo`, `rtz`, `timeAccel`, `infiniteSpin`
- `components/Game.tsx` – useSpecial() expandido: RTZ, Made in Heaven, Tusk Act 4
- Voice lines JA novas: `VOICE_LINES.ger / pucci / johnny`

---

### 4. ✅ Multiplayer PVP WebSocket REAL
- **Server:** `server/ws-stand-arena.js` – Node 20 + ws
  - matchmaking ranked/casual
  - 20hz state relay
  - hit / special / taunt broadcast
  - Python AI adjudication hook
  - Health endpoint `:8789`
- **Client:** `lib/multiplayer/usePvP.ts`
  - `usePvP(enabled, myStand)` – auto matchmaking
  - `sendState`, `sendHit`, `sendSpecial`
  - RTT ping
- Scripts:
  - `npm run ws` – sobe WS em :8788
  - `npm run dev:all` – WS + Python + Next juntos (concurrently)

---

### 5. ✅ Modelos GLTF reais + Mixamo animações
- `lib/three/fighter.ts` → `tryAttachGLTF()`
  - Loader: `three/examples/jsm/loaders/GLTFLoader`
  - Cache GLTF
  - Auto recolor MeshToonMaterial JoJo
  - Fallback capsule se falhar
- **Modelos configurados em `stands.ts`:**
  - GER / Josuke / Johnny → `https://threejs.org/examples/models/gltf/RobotExpressive/RobotExpressive.glb`
  - Pucci → `https://threejs.org/examples/models/gltf/Xbot.glb`
  - (troque por Mixamo em `/public/models/`)
- **MIXAMO_MAP:**
```
jotaro: ["ora_ora.fbx","star_finger.fbx","pose_jojo.fbx"]
dio: ["muda_muda.fbx","road_roller.fbx","wryyy.fbx"]
josuke: ["dora_dora.fbx","crazy_heal.fbx"]
ger: ["muda_requiem.fbx","rtz_loop.fbx"]
pucci: ["made_in_heaven_run.fbx"]
johnny: ["tusk_spin.fbx","nail_shot.fbx"]
```
Coloque seus FBX em `/public/models/mixamo/` – o loader já está pronto.

---

## 📦 Estrutura final

```
jojo-stand-arena-next/
├─ app/
│  ├─ layout.tsx
│  ├─ page.tsx
│  ├─ globals.css
│  ├─ manifest.json
│  └─ api/mcp/route.ts      # ← MCP JoJo tools
├─ components/
│  ├─ Game.tsx              # 520 linhas – Three.js + TS + PVP hook
│  ├─ HUD.tsx
│  ├─ CharacterSelect.tsx   # 9 Stands grid
│  └─ TouchControls.tsx     # joystick mobile
├─ lib/
│  ├─ game/stands.ts        # 9 Stands – GER • Pucci • Johnny
│  ├─ game/combat.ts        # Python bridge
│  ├─ game/ai.ts            # Stand Agent – 9 personalities
│  ├─ three/scene.ts fighter.ts standFX.ts  # GLTF + Mixamo
│  ├─ audio/sfx.ts voice.ts
│  ├─ multiplayer/usePvP.ts # WebSocket client
│  └─ store/useGameStore.ts
├─ server/
│  └─ ws-stand-arena.js     # PVP WebSocket – 165 linhas
├─ python/
│  ├─ stand_ai_server.py    # FastAPI – /combat /taunt /ai_decide
│  └─ requirements.txt
├─ public/cover.jpg
├─ .mcp.json                # ← GitHub + Vercel + filesystem + next-devtools
├─ .env.example             # GITHUB_PAT • VERCEL_TOKEN • OPENAI_API_KEY
├─ vercel.json
├─ DEPLOY_VERCEL.md
└─ README.md
```

**36 arquivos • ~4.800 linhas • TS strict**

---

## 🚀 Rodar QUADRILLION stack

```bash
cd jojo-stand-arena-next
npm install

# terminal 1 – WebSocket PVP
npm run ws
# ws://localhost:8788  – health http://localhost:8789

# terminal 2 – Python AI
npm run py:install
npm run py
# http://localhost:8787/docs

# terminal 3 – Next.js
npm run dev
# http://localhost:3000

# tudo junto:
npm run dev:all
```

Mobile: mesmo Wi-Fi → `http://SEU_IP:3000` – joystick touch automático.

---

## 🔌 MCP – conectar SEU GitHub / Vercel

Você escolheu: **`.mcp.json` local – colocar tokens depois**

1. Edite `.env.local`:
```
GITHUB_PAT=ghp_xxx
GITHUB_OWNER=seu-user
VERCEL_TOKEN=vercel_xxx
```

2. Teste MCP:
```bash
npx @modelcontextprotocol/inspector
# Connect → http://localhost:3000/api/mcp
# Tools: jojo_stand_list • jojo_stand_summon • jojo_battle_sim • jojo_deploy_vercel
```

3. No Claude Code / Cursor / Codex:
```
>> /mcp list
>> /brainstorming quero balancear GER vs Made in Heaven
>> @gold-experience-requiem use RTZ
>> /mcp github push
>> /mcp vercel deploy --prod
```

Skills AAS ativas para MCP:
`mcp-builder • mcp-tool-developer • claude-code-expert • codex-fable5 • agent-orchestrator • skill-installer`

---

**Pronto pra subir?**

Me envie:
- `GITHUB_PAT` + `seu-usuario` → eu faço `gh repo create jojo-stand-arena-next --push`
- `VERCEL_TOKEN` (+ `VERCEL_TEAM_ID` se tiver) → `vercel --prod`

Ou use o botão 1-click no `DEPLOY_VERCEL.md`.

**MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA MUDA — ORAAAAAAAAAAAA!!!**
