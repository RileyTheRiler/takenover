const Game=require('../src/engine.js');
function goto(g,t){const R=Game.ROOMS,s=g.s;if(s.loc===t)return null;const prev={};const q=[s.loc];prev[s.loc]=null;while(q.length){const r=q.shift();if(r===t)break;for(const a of R[r].adj){if(!(a in prev)&&g.passable(r,a)==='ok'){prev[a]=r;q.push(a);}}}if(!(t in prev))return undefined;let c=t;while(prev[c]!==s.loc)c=prev[c];return c;}
function run(keep, vigil){
  const g=new Game(); g.start(); let steps=0;
  while(!g.s.ending && steps<800){ steps++;
    const s=g.s;
    if(s.phase==='dream'){ g.act(Math.random()<0.5?'dream:follow':'dream:wake'); continue; }
    const acts=g.actions().filter(a=>!a.disabled);
    if(keep && acts.some(a=>a.id==='thought:keep') && Math.random()<0.8){ g.act('thought:keep'); continue; }
    if(vigil && s.turn>=7){ const risk=g.atRisk().filter(r=>r!=='alma'); const t=risk[0];
      if(t){ const n=goto(g,t); if(n){ g.move(n); continue; } if(n===null && acts.some(a=>a.id==='vigil')){ g.act('vigil'); continue; } } }
    const m=g.moves().filter(x=>x.ok);
    const pool=acts.filter(a=>a.id!=='vigil' && !a.id.startsWith('give:') && a.id!=='leaveNow' && a.id!=='coat');
    if(Math.random()<0.4 && m.length){ g.move(m[Math.floor(Math.random()*m.length)].id); continue; }
    g.act(pool[Math.floor(Math.random()*pool.length)].id);
  }
  return g.s;
}
for (const [name,k,v] of [['random',0,0],['keeps thoughts',1,0],['sleeps in danger',0,1],['both',1,1]]){
  const t={}; let lost=0; const N=2000;
  for(let i=0;i<N;i++){ const s=run(k,v); const e=s.ending?s.ending.kind:'none'; const fam=e.startsWith('kept')?'kept':e; t[fam]=(t[fam]||0)+1; lost+=s.lostOrder.length; }
  console.log(name.padEnd(18), 'avg rooms lost', (lost/N).toFixed(2), JSON.stringify(t));
}
