const Game = require('../src/engine.js');
function run(policy, verbose, dream){
  const g = new Game(); let log = g.start(); let steps=0;
  const all=[...log];
  while(!g.s.ending && steps<600){
    let step;
    if (g.s.phase==='dream' && !policy.random) step={act: dream||'dream:wake'};
    else step = policy(g, steps);
    steps++;
    let out;
    if(step.move) out=g.move(step.move); else out=g.act(step.act);
    all.push(...out);
  }
  if(verbose) all.forEach(e=>console.log('['+e.type+'] '+e.text));
  return {g, all};
}
function goto(g, target){ // BFS next step
  const R=Game.ROOMS; const s=g.s; if(s.loc===target) return null;
  const prev={}; const q=[s.loc]; prev[s.loc]=null;
  while(q.length){const r=q.shift(); if(r===target)break; for(const a of R[r].adj){ if(!(a in prev) && g.passable(r,a)==='ok'){prev[a]=r;q.push(a);} } }
  if(!(target in prev)) return undefined;
  let cur=target; while(prev[cur]!==s.loc) cur=prev[cur]; return cur;
}
function has(g,id){return g.actions().some(a=>a.id===id);}
// scripted policy: list of [room, action] goals tried in order; fallback wait
function scripted(goals){
  let i=0;
  return function(g){
    while(i<goals.length){
      const [room,act,opt]=goals[i];
      if(room==='BRUNO'){ // go to Bruno
        const t=g.s.b.loc; const n=goto(g,t);
        if(n===undefined){ return {act:'wait'}; }
        if(n) return {move:n};
        if(has(g,act)){i++; return {act};}
        if(opt==='skip'){i++; continue;}
        return {act:'wait'};
      }
      if(room==='DAY'){ if(g.s.day>=act){i++; continue;} return {act:'wait'}; }
      if(room==='TURN'){ if(g.s.turn>=act){i++; continue;} return {act:'wait'}; }
      const n=goto(g,room);
      if(n===undefined){ i++; continue; }
      if(n) return {move:n};
      if(has(g,act)){i++; return {act};}
      if(opt==='skip'){i++; continue;}
      return {act:'wait'};
    }
    return {act:'wait'};
  };
}
function report(name, r){
  const s=r.g.s;
  console.log(name.padEnd(22), (s.ending?s.ending.kind:'NONE').padEnd(13), 'day',s.day,'lost:',s.lostOrder.join(','),'| B', JSON.stringify(s.b).slice(0,60));
}
const idle = ()=>({act:'wait'});
report('idle', run(idle));
// routine keeper: clean, lunch, knit, evening, close on sound
report('routine', run(scripted([
 ['dining','help'],['dining','layFour'],['kitchen','lunch'],['TURN',5],['corridor','bolt'],['front','knit'],['front','knit'],['front','knit'],
 ['DAY',2],['front','knit'],['front','unravel'],['kitchen','lunch'],['front','knit'],['front','knit'],['front','knit'],['front','knit'],
 ['DAY',3],['corridor','count'],['kitchen','lunch'],['front','knit']])));
// four hard things day 3
report('day3 hard x4', run(scripted([
 ['DAY',3],['corridor','openOak'],['alma','takeLetter'],['bruno','drawer'],['BRUNO','giveLetter'],['TURN',7],['kitchen','afraid']])));
report('silence holds', run(scripted([
 ['front','knit'],['front','knit'],['front','knit'],['DAY',3],['corridor','openOak'],['bruno','drawer'],['kitchen','afraid'],['front','bindoff']])));
report('both secrets', run(scripted([
 ['library','readLedger'],['mother','sit'],['kitchen','lunch'],['BRUNO','mother'],['BRUNO','mother'],['BRUNO','whyNever'],['BRUNO','clara'],['BRUNO','call'],
 ['DAY',2],['alma','takeLetter'],['BRUNO','giveLetter'],['kitchen','tea'],
 ['DAY',3],['corridor','openOak'],['bruno','drawer'],['TURN',3],['kitchen','afraid'],['front','knit']])));
report('leave d2', run(scripted([['DAY',2],['vestibule','coat'],['vestibule','leaveNow']])));
report('leave warm', run(scripted([['kitchen','lunch'],['vestibule','street'],['BRUNO','mother'],['BRUNO','mother'],['DAY',2],['BRUNO','clara'],['vestibule','street'],['vestibule','coat'],['vestibule','leaveNow']])));
// fuzz
const tally={}; let errs=0;
for(let k=0;k<3000;k++){
  try{
    const pol=(g)=>{ const m=g.moves().filter(x=>x.ok); const a=g.actions().filter(x=>!x.disabled);
      if(Math.random()<0.4 && m.length) return {move:m[Math.floor(Math.random()*m.length)].id};
      const c=a[Math.floor(Math.random()*a.length)]; return {act:c.id}; };
    pol.random=true;
    const r=run(pol);
    const e=r.g.s.ending?r.g.s.ending.kind:'NONE'; tally[e]=(tally[e]||0)+1;
    for(const x of r.all){ if(!x.text||/undefined|NaN|null/.test(x.text)) {errs++; console.log('BAD',x);} }
  }catch(e){errs++; console.log(e.stack.split('\n').slice(0,4).join('\n'));}
}
console.log(tally,'errs',errs, Game.counts());

console.log('--- more');
report('kept alone try', run(scripted([
 ['DAY',2],['alma','takeLetter'],['DAY',3],['corridor','openOak'],['bruno','drawer'],['TURN',3],['kitchen','afraid'],['BRUNO','giveLetter']])));
report('together try', run(scripted([
 ['library','readLedger'],['mother','sit'],['kitchen','lunch'],['BRUNO','mother'],['BRUNO','mother'],['BRUNO','whyNever'],['BRUNO','clara'],['BRUNO','call'],
 ['DAY',2],['alma','takeLetter'],['BRUNO','giveLetter'],['kitchen','tea'],
 ['DAY',3],['corridor','openOak'],['bruno','drawer'],['TURN',3],['kitchen','afraid'],['front','knit']])));
report('sit then idle', run(scripted([['mother','sit']])));
report('one face d3', run(scripted([['DAY',3],['corridor','openOak']])));
report('two face d3', run(scripted([['DAY',3],['corridor','openOak'],['bruno','drawer']])));
report('three face d3', run(scripted([['DAY',3],['corridor','openOak'],['bruno','drawer'],['TURN',3],['kitchen','afraid']])));
report('early faces', run(scripted([['kitchen','lunch'],['kitchen','afraid'],['bruno','drawer'],['front','knit'],['front','knit'],['front','knit'],['DAY',2],['front','bindoff'],['corridor','openOak'],['DAY',3],['kitchen','lunch']])));

console.log('--- v0.2');
const K=['thought:keep','skip'];
report('keep thoughts+follow', run(scripted([['kitchen','thought:keep','skip'],['dining','thought:keep','skip'],['mother','thought:keep','skip'],['mother','sit'],['library','thought:keep','skip'],['library','readLedger'],['BRUNO','mother'],['BRUNO','whyNever'],['DAY',2],['kitchen','thought:keep','skip'],['alma','thought:keep','skip'],['alma','takeLetter'],['BRUNO','giveLetter'],['DAY',3],['corridor','openOak'],['bruno','drawer'],['kitchen','afraid'],['BRUNO','call']]),false,'dream:follow'));
report('basket gift found', run(scripted([['alma','take:basket'],['BRUNO','give:basket'],['DAY',2],['library','readLedger'],['BRUNO','call','skip'],['DAY',3],['corridor','openOak'],['kitchen','afraid','skip']])));
report('rescue items', run(scripted([['library','take:atlas'],['library','take:ledger'],['front','drop:ledger'],['DAY',2],['front','take:ledger'],['BRUNO','give:atlas'],['DAY',3],['vestibule','coat'],['vestibule','leaveNow']])));
report('compass leave', run(scripted([['bruno','take:compass'],['BRUNO','give:compass'],['bruno','thought:keep','skip'],['dining','thought:keep','skip'],['dining','thought:push','skip'],['DAY',2],['BRUNO','code','skip'],['kitchen','code','skip'],['vestibule','coat'],['vestibule','leaveNow']]),false,'dream:follow'));
if(process.argv[2]) run(scripted(JSON.parse(process.argv[2])), true, process.argv[3]);
