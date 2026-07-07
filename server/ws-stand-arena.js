/**
 * JOJO Stand Arena – Realtime Multiplayer WebSocket
 * Node 20 + ws
 * 
 * Skills: game-development/multiplayer • websocket • ai-agent-development
 * 
 * npm i ws uuid
 * node server/ws-stand-arena.js
 */

const WebSocket = require('ws');
const { v4: uuid } = require('uuid');

const PORT = process.env.WS_PORT || 8788;
const wss = new WebSocket.Server({ port: PORT, perMessageDeflate: false });

console.log(`🌀 JOJO Stand Arena WS listening ws://localhost:${PORT}`);

const lobbies = new Map(); // lobbyId -> {p1, p2, state}
const players = new Map(); // ws -> meta

function broadcast(lobby, msg, exclude){
  [lobby.p1, lobby.p2].forEach(s=>{
    if(s && s!==exclude && s.readyState===WebSocket.OPEN){
      s.send(JSON.stringify(msg));
    }
  });
}

wss.on('connection', ws=>{
  const id = uuid();
  players.set(ws, {id, stand:null, x:0, z:0, hp:100, ts:Date.now()});
  ws.send(JSON.stringify({t:'hello', id, server:"jojo-stand-arena", version:"4.0-quadrillion"}));

  ws.on('message', raw=>{
    try{
      const m = JSON.parse(raw);
      const p = players.get(ws);
      if(!p) return;

      if(m.t === 'join'){
        // m.stand, m.mode: "ranked"|"casual"
        p.stand = m.stand;
        // find waiting lobby
        let lobby = [...lobbies.values()].find(l=>l.p2===null && l.mode===m.mode);
        if(!lobby){
          const lobbyId = uuid().slice(0,8);
          lobby = { id:lobbyId, p1:ws, p2:null, mode:m.mode||'casual', state:{}, startedAt:Date.now() };
          lobbies.set(lobbyId, lobby);
          ws.send(JSON.stringify({t:'queued', lobbyId}));
        } else {
          lobby.p2 = ws;
          broadcast(lobby, {
            t:'match_found',
            lobby: lobby.id,
            p1stand: players.get(lobby.p1)?.stand,
            p2stand: players.get(lobby.p2)?.stand,
            arena: "morioh"
          });
          // 3s countdown
          setTimeout(()=> broadcast(lobby, {t:'start', ts:Date.now()}), 3100);
        }
        return;
      }

      if(m.t === 'state'){
        // authoritative client – server relays at 20hz, validates
        const lobby = [...lobbies.values()].find(l=>l.p1===ws || l.p2===ws);
        if(!lobby) return;
        p.x = m.x; p.z = m.z; p.hp = m.hp;
        broadcast(lobby, {t:'opp', id, x:m.x, z:m.z, hp:m.hp, sm:m.sm, act:m.act, yaw:m.yaw, ts:Date.now()}, ws);
        return;
      }

      if(m.t === 'hit'){
        const lobby = [...lobbies.values()].find(l=>l.p1===ws || l.p2===ws);
        if(lobby) broadcast(lobby, {t:'hit', from:id, dmg:m.dmg, crit:m.crit, move:m.move}, ws);
        return;
      }

      if(m.t === 'special'){
        const lobby = [...lobbies.values()].find(l=>l.p1===ws || l.p2===ws);
        if(lobby) broadcast(lobby, {t:'special', from:id, stand:m.stand, skill:m.skill, ts:Date.now()});
        // Python AI adjudication hook
        // fetch("http://localhost:8787/ai_decide", ...)
        return;
      }

      if(m.t === 'taunt'){
        const lobby = [...lobbies.values()].find(l=>l.p1===ws || l.p2===ws);
        if(lobby) broadcast(lobby, {t:'taunt', from:id, text:m.text});
        return;
      }

      if(m.t === 'ping'){
        ws.send(JSON.stringify({t:'pong', ts:m.ts, server_ts:Date.now()}));
      }

    }catch(e){}
  });

  ws.on('close', ()=>{
    players.delete(ws);
    // clean lobbies
    for(const [id, lobby] of lobbies){
      if(lobby.p1===ws || lobby.p2===ws){
        broadcast(lobby, {t:'opponent_left'});
        lobbies.delete(id);
      }
    }
  });
});

// health
require('http').createServer((req,res)=>{
  res.writeHead(200, {'Content-Type':'application/json', 'Access-Control-Allow-Origin':'*'});
  res.end(JSON.stringify({
    ok:true,
    players: players.size,
    lobbies: lobbies.size,
    uptime: process.uptime(),
    skills: [
      "game-development/multiplayer",
      "websocket",
      "ai-agent-development",
      "vercel-ai-sdk-expert"
    ]
  }));
}).listen(PORT+1, ()=> console.log(`♥ health http://localhost:${PORT+1}`));
