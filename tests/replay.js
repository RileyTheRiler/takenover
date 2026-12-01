const path=process.argv[2]||'../src/engine.js'; const Game=require(path); const cmds=require('./riley.js');
const g=new Game(); let out=g.start(); let i=0;
for(const [t,id] of cmds){ const before=JSON.stringify([g.s.day,g.s.turn,g.s.loc]); const o=t==='m'?g.move(id):g.act(id); out=out.concat(o); i++;
  if(!o.length && !g.s.ending) console.log('NO-OP at',i,t,id,before); if(g.s.ending) break; }
if(process.argv[3]) out.forEach(e=>console.log('['+e.type+'] '+e.text));
console.log('ENDING:', g.s.ending && g.s.ending.title, '| lost:', g.s.lostOrder.join(','), '| day',g.s.day,'turn',g.s.turn);
const plate=out.filter(e=>/plate/.test(e.text)).map(e=>e.text.slice(0,60)); console.log('plate lines:',plate.length);
