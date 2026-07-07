# 🚀 Deploy 1-Click – Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/seu-usuario/jojo-stand-arena-next&env=NEXT_PUBLIC_WS_URL,NEXT_PUBLIC_PY_AI_URL,OPENAI_API_KEY&envDescription=JOJO%20Stand%20Arena%20–%20IA%20keys%20opcionais&project-name=jojo-stand-arena&repository-name=jojo-stand-arena-next&demo-title=JOJO%20Stand%20Arena%203D&demo-description=O%20melhor%20jogo%20de%20JoJo%20do%20mundo%20–%20Next.js%2BThree.js%2BTS%2BPython&demo-url=https://jojo-stand-arena.vercel.app&demo-image=https://raw.githubusercontent.com/seu-usuario/jojo-stand-arena-next/main/public/cover.jpg)

### Via MCP – Model Context Protocol

```bash
# 1. instalar MCP servers
npx add-mcp next-devtools-mcp@latest -y
npx add-mcp github-mcp -y

# 2. .env.local
cp .env.example .env.local
# preencha:
# GITHUB_PAT=ghp_...
# VERCEL_TOKEN=vercel_...

# 3. push via MCP
# No Claude Code / Cursor:
# >> /mcp github create_repo jojo-stand-arena-next --private=false
# >> /mcp github push_all
# >> /mcp vercel deploy --prod --project jojo-stand-arena-next
```

### Via CLI (sem token no chat)

```bash
# GitHub
gh auth login
gh repo create jojo-stand-arena-next --public --source=. --push

# Vercel
npm i -g vercel
vercel login
vercel --prod
# ou
npx vercel --prod --yes --name jojo-stand-arena-next
```

### ENV na Vercel

Vercel Dashboard → Project → Settings → Environment Variables:

```
NEXT_PUBLIC_WS_URL=wss://jojo-ws.fly.dev
NEXT_PUBLIC_PY_AI_URL=https://jojo-ai.vercel.app
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-...
```

WebSocket server: deploy separado em Fly.io / Railway:
```bash
cd server
# fly launch
# ou railway up
```

Python AI: deploy como Vercel Serverless Function:
- `python/stand_ai_server.py` → já compatível com `vercel --prod`
- ou `vercel --prod` dentro de `/python`

---

**Live URL (após deploy):**
- https://jojo-stand-arena-next.vercel.app
- https://jojo-stand-arena-*.vercel.app

JoJo Stand Arena – v4.0-quadrillion – Antigravity Awesome Skills
