import { createMcpHandler } from "mcp-handler";
import { z } from "zod";
import { allStands, getStand } from "@/lib/game/stands";

const handler = createMcpHandler(
  (server) => {
    server.tool(
      "jojo_stand_list",
      "Lista todos os Stands jogáveis – JOJO Stand Arena",
      {},
      async () => ({
        content: [{ type: "text", text: JSON.stringify(allStands.map(s=>({
          id: s.id, name: s.name, stand: s.stand,
          hp: s.hp, special: s.specialName,
          tier: (s as any).tier || "S",
          part: s.part
        })), null, 2) }]
      })
    );

    server.tool(
      "jojo_stand_summon",
      "Invoca um Stand – retorna stats completos + taunt IA",
      { standId: z.enum(["jotaro","dio","josuke","giorno","jolyne","kira","ger","pucci","johnny"]) },
      async ({ standId }) => {
        const st = getStand(standId as any);
        return {
          content: [{
            type: "text",
            text: `⭐ ${st.name} – ${st.stand}\n${st.description}\nHP ${st.hp} • SPD ${st.speed} • PWR ${st.punch}\nEspecial: ${st.specialName} – CD ${st.specialCD}s\nTaunt: "${st.taunts[0]}"\n\nInvocado via MCP – Antigravity Awesome Skills`
          }]
        };
      }
    );

    server.tool(
      "jojo_battle_sim",
      "Simula duelo JoJo – Python AI bridge",
      {
        p1: z.string(),
        p2: z.string(),
        rounds: z.number().min(1).max(10).default(1)
      },
      async ({ p1, p2, rounds }) => {
        // chama Python se disponível
        try {
          const r = await fetch(`${process.env.NEXT_PUBLIC_PY_AI_URL || "http://localhost:8787"}/combat`, {
            method: "POST",
            headers: { "Content-Type":"application/json" },
            body: JSON.stringify({ attacker: p1, defender: p2, ctx: { standActive: true } })
          });
          const data = await r.json();
          return { content: [{ type: "text", text: `⚔️ ${p1} vs ${p2} – ${rounds} rounds\nDano: ${data.damage} – crit: ${data.crit}\nCalculado em Python – FastAPI – ai-agent-development` }] };
        } catch {
          return { content: [{ type: "text", text: `⚔️ Simulação local – ${p1} vs ${p2} – use /api/py para cálculo Python completo` }] };
        }
      }
    );

    server.tool(
      "jojo_deploy_vercel",
      "Deploy automático para Vercel – usa VERCEL_TOKEN do .env",
      { projectName: z.string().default("jojo-stand-arena-next") },
      async ({ projectName }) => ({
        content: [{ type: "text", text: `🚀 Deploy trigger: ${projectName}\n\n1. git push origin main\n2. vercel --prod --yes\n\nOu via MCP: npx vercel-mcp deploy\n\nToken esperado em VERCEL_TOKEN (.env.local)\nDocs: /DEPLOY_VERCEL.md` }]
      })
    );
  },
  {
    capabilities: { tools: { jojo_stand_list: {}, jojo_stand_summon: {}, jojo_battle_sim: {}, jojo_deploy_vercel: {} } }
  },
  { basePath: "", verboseLogs: true, maxDuration: 60 }
);

export { handler as GET, handler as POST, handler as DELETE };
