require('../app/assets/chars.js');require('../app/assets/skills.js');try{require('../app/assets/habil.js')}catch(e){}require('../app/assets/maps.js');require('../app/assets/sim.js');try{require('../app/assets/feit.js');require('../app/assets/rotas.js')}catch(e){}
const M=SIM,S=Object.assign(M.fresh(),{dif:+(process.env.DIF||1)}),mins=+process.argv[2]||60,V=process.argv[3];if(process.env.LOAD)Object.assign(S,JSON.parse(require('fs').readFileSync(process.env.LOAD)));const g=new M.Game(S);S.auto=true;g.opt.cap=500;g.opt.ucap=150;
let t0=Date.now(),wins=0,lose=0,sinceUp=0,best=0,pr=0,last='',log=[];
const spend=()=>{let ok=1;while(ok){ok=0;for(const k of ['slot','dano','vida','cash','rate','aspd','base'])if(M.buyUp(S,k))ok=1;if(M.buyPath(S,'guerreiro'))ok=1;for(const k in M.TU)if(M.buyTree(S,k))ok=1;const l=Object.keys(M.TR).sort((a,b)=>M.trP(a,S.tree[a]||0)-M.trP(b,S.tree[b]||0));if(M.buyTree(S,l[0]))ok=1;}
 };
for(let i=0;i<mins*1200;i++){g.step();
 for(const e of g.E){if(e.e=='win'){wins++;if(S.level>best){best=S.level;sinceUp=0}}if(e.e=='lose'){lose++;sinceUp++;if(V)log.push((i/1200|0)+'m perdeu fase '+g.level+' +'+e.s+' almas  '+S.units.map(u=>u.k+M.UN[u.k].t+'/'+u.lv))}if(e.e=='world')require('fs').writeFileSync('/tmp/w'+S.world+'_'+process.pid+'.json',JSON.stringify(S)),console.log((i/1200|0)+'min *** MUNDO',S.world,'coroas',e.c,'almas',e.s),best=0,sinceUp=0;if(e.e=='frag')console.log((i/1200|0)+'min fragmento',e.n,'regiao',e.z+1,'pr',pr,'derrotas',lose,'arvore',M.trLv(S),'bravura',S.heat,'up',JSON.stringify(S.up))}
 g.E.length=0;
 if(i%20==0){while(M.pend(S)){S.relO=S.relO||M.rollCards(S,3);M.pickCard(S,S.relO.slice().sort((a,b)=>M.CA[b].r-M.CA[a].r)[0])}
  if(M.swap){const T=k=>M.UN[k].d*M.UN[k].as*M.kDmg(S,k,M.lvOf(S,k)||1),fora=()=>Object.keys(S.cards).filter(k=>M.UN[k]&&!S.units.some(u=>u.k===k)&&M.custo(S,k)<=S.cash).sort((a,b)=>T(b)-T(a));if(S.offer){const f=fora();if(f[0])M.pick(S,f[0])}M.openSlot(S);S.save=0;if(!S.offer){let w=0;S.units.forEach((u,j)=>{if(M.UN[u.k].t<M.UN[S.units[w].k].t||M.UN[u.k].t==M.UN[S.units[w].k].t&&u.lv<S.units[w].lv)w=j});const W=S.units[w],f=Object.keys(S.cards).filter(k=>M.UN[k]&&M.UN[k].t>M.UN[W.k].t&&!S.units.some(u=>u.k===k)&&M.custo(S,k)<12*M.price(W)).sort((a,b)=>M.UN[b].t-M.UN[a].t||M.PF[b]-M.PF[a])[0];if(f){S.save=1;M.swap(S,w,f)}}}else{if(S.offer)M.pick(S,S.offer[0]);M.openSlot(S)}let b=-1,bv=1e999;S.units.forEach((u,j)=>{const p=M.price(u,j)/(M.uDmg(S,j)*(j?.55:1.1));if(p<bv){bv=p;b=j}});for(let q=0;q<20&&!S.save&&M.buy(S,b,1);q++);
  if(S.tw.length<M.tCap(S)&&i%200==0){const ks=Object.keys(M.TW).filter(k=>M.TW[k].u<=M.tBest(S)&&S.cash>M.tPrice(S,k));const k=ks[Math.random()*ks.length|0];if(k)for(let q=0;q<60;q++){const a=Math.random()*6.28,r=5+Math.random()*9;if(g.buyTower(k,g.cx+Math.cos(a)*r,g.cy+Math.sin(a)*r))break}}
  if(i%100==0)S.tw.forEach(t=>S.cash>M.tUp(S,t)*2.5&&g.upTower(t));
  if(S.gems>=100){const tb=['skills','heroes'][S.sum%3]||'cards';const r=M.summon(S,tb,1);if(M.EQ[tb]&&!S[M.EQ[tb]].includes(r[0].k)&&S[M.EQ[tb]].length<S.ss[tb])M.equip(S,tb,r[0].k)}
  for(const k in M.MS)M.claimMs(S,k);if(i%200==0)spend();
  if(g.state=='go'&&!S.ecl){const have=S.zb.map(z=>z>20);
   if(have[S.zone]&&S.zone<6&&!have[S.zone+1]){pr++;M.goZone(S,S.zone+1);spend();best=0;sinceUp=0;g.load(S.level)}
   else if(have.every(Boolean)&&(sinceUp>=1||S.level>=26)&&M.startEclipse(S)){console.log((i/1200|0)+'min tenta o Eclipse');sinceUp=0;g.load(20)}
   else if(sinceUp>=5&&M.crownsFor(S)){pr++;const c=M.prestige(S);if(V)console.log((i/1200|0)+'min prestigio',pr,'max',best,'+'+c);spend();best=0;sinceUp=0;g.load(S.level)}}}}
if(V=='2')console.log(log.join('\n'));
console.log(S.units.map(u=>M.UN[u.k].n+'('+M.UN[u.k].t+') '+u.lv).join(', '),'cash',S.cash|0);console.log('dur media real',(mins*2/(wins+lose)).toFixed(1)+'min','fim: mundo',S.world,'regiao',S.zone+1,'fase',S.level,'melhores',S.zb.join(),'vit',wins,'der',lose,'prest',pr,'arvore',M.trLv(S),JSON.stringify(S.up),'cartas',Object.keys(S.rel).length,'marcos',JSON.stringify(S.mst),'ms/passo',((Date.now()-t0)/mins/1200).toFixed(2));
if(!isFinite(S.cash)||isNaN(S.cash)||isNaN(S.souls))console.log('NUMERO QUEBRADO',S.cash,S.souls);
