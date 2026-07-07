"""
JOJO Stand Arena – Python AI microservice
Antigravity Awesome Skills:
 - ai-agent-development
 - ai-agents-architect
 - llm-application-dev-ai-assistant
 - prompt-engineer
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, Literal
import random, math, time

app = FastAPI(title="JOJO Stand AI", version="4.0-quadrillion")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class CombatCtx(BaseModel):
    attacker: str
    defender: str
    ctx: Optional[dict] = None

class TauntReq(BaseModel):
    stand: str
    context: Optional[str] = "battle"
    lang: Optional[str] = "pt-BR"

STAND_DB = {
    "jotaro": {"hp":100, "punch":8.6, "rush":2.12, "def":1.0, "spd":0.192, "ts":3.2},
    "dio": {"hp":100, "punch":9.4, "rush":2.35, "def":0.97, "spd":0.184, "ts":5.0},
    "josuke": {"hp":115, "punch":7.5, "rush":1.96, "def":1.08, "spd":0.172, "heal":38},
    "giorno": {"hp":102, "punch":8.2, "rush":2.05, "def":1.02, "spd":0.188, "heal":22},
    "jolyne": {"hp":98, "punch":7.9, "rush":1.92, "def":0.96, "spd":0.204},
    "kira": {"hp":96, "punch":9.8, "rush":2.4, "def":0.93, "spd":0.176},
}

TAUNTS = {
    "jotaro": [
        "Yare yare daze.",
        "ORA ORA ORA ORA ORA ORA!",
        "Star Platinum! The World!",
        "Good grief... você já está morto.",
        "Meu Stand não tem fraquezas."
    ],
    "dio": [
        "MUDA MUDA MUDA MUDA MUDA!",
        "WRYYYYYYYYYYYYY!",
        "ZA WARUDO! TOKI WO TOMARE!",
        "KONO DIO DA!",
        "Você pensou que era o Jotaro, mas era eu, DIO!"
    ],
    "josuke": [
        "DORA DORA DORA DORA!",
        "Great! Crazy Diamond!",
        "O que você disse do meu cabelo?!",
        "Vou consertar você!"
    ],
    "giorno": [
        "MUDA MUDA MUDA!",
        "Gold Experience!",
        "I, Giorno Giovanna, have a dream.",
        "Wryyy – resolve!"
    ],
    "jolyne": [
        "ORA ORA ORA!",
        "Stone Free!",
        "Yare yare dawa.",
        "String, go!"
    ],
    "kira": [
        "Killer Queen! Daisan no bakudan, Bites the Dust!",
        "My name is Yoshikage Kira. I'm 33 years old.",
        "What a beautiful Duwang.",
        "Sheer Heart Attack!"
    ]
}

@app.get("/")
def root():
    return {
        "name": "JOJO Stand AI – Python",
        "version": "4.0-quadrillion",
        "stands": list(STAND_DB.keys()),
        "skills": [
            "ai-agent-development",
            "ai-agents-architect",
            "llm-application-dev-ai-assistant",
            "prompt-engineer",
            "vercel-ai-sdk-expert",
            "threejs-skills",
            "game-development/web-games"
        ]
    }

@app.post("/combat")
def combat_calc(req: CombatCtx):
    a = STAND_DB.get(req.attacker, STAND_DB["jotaro"])
    d = STAND_DB.get(req.defender, STAND_DB["dio"])
    ctx = req.ctx or {}
    base = ctx.get("rush") and a["rush"] or a["punch"]
    if ctx.get("standActive"): base *= 1.64
    if ctx.get("timeStop"): base *= 1.28
    base = base / d["def"]
    base *= random.uniform(0.92, 1.08)
    crit = random.random() < 0.085
    if crit: base *= 1.78
    return {
        "damage": round(base, 2),
        "crit": crit,
        "type": "rush" if ctx.get("rush") else "punch",
        "calculated_by": "python_fastapi",
        "timestamp": time.time()
    }

@app.post("/taunt")
def taunt(req: TauntReq):
    pool = TAUNTS.get(req.stand, TAUND := TAUNTS["jotaro"])
    # simple context weighting – in prod use LLM
    t = random.choice(pool)
    return {
        "taunt": t,
        "stand": req.stand,
        "lang": req.lang,
        "source": "ai-agent-development + prompt-engineer"
    }

@app.post("/ai_decide")
def ai_decide(payload: dict):
    """
    Recebe: {stand, hp, hpMax, enemyDist, standMeter, ...}
    Retorna decisão estilo LangGraph
    """
    s = payload.get("stand", "dio")
    hp_pct = payload.get("hp", 80) / payload.get("hpMax", 100)
    dist = payload.get("enemyDist", 3.0)
    sm = payload.get("standMeter", 55)

    # heuristic tuned in Python (pydantic-ai ready)
    punch = dist < 2.75 and random.random() < 0.78
    rush = dist < 2.45 and sm > 27 and random.random() < 0.61
    special = False
    if s in ("dio","jotaro"):
        special = dist < 4.6 and (hp_pct < 0.58 or random.random() < 0.032)
    elif s == "josuke":
        special = hp_pct < 0.72
    elif s == "kira":
        special = 2.8 < dist < 7 and random.random() < 0.034
    else:
        special = random.random() < 0.12

    return {
        "moveX": random.uniform(-0.8,0.8) if dist>2.3 else random.uniform(-0.4,0.4),
        "moveZ": -0.2 if dist < 1.8 else 0.9 if dist>2.6 else 0,
        "punch": punch,
        "rush": rush,
        "special": special,
        "toggleStand": sm > 60 and random.random() < 0.022,
        "dash": random.random() < 0.017,
        "reasoning": f"{s} agent – hp {hp_pct:.2f} – dist {dist:.1f} – {PERSONALITY(s)}",
        "engine": "crewai/langgraph heuristic – pronto pra pydantic-ai"
    }

def PERSONALITY(s: str) -> str:
    return {
        "jotaro": "cold precision",
        "dio": "arrogant time-stop",
        "josuke": "heal brawler",
        "giorno": "life dream resolve",
        "jolyne": "string speed",
        "kira": "quiet bomb"
    }.get(s, "stand user")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("stand_ai_server:app", host="0.0.0.0", port=8787, reload=True)
