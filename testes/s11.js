// cada habilidade solta de verdade no motor: erro, numero quebrado e forca
for(const f of ['chars','skills','habil','maps','chefes','sim','feit','rotas'])try{require('../app/assets/'+f+'.js')}catch(e){if(f!=='chefes')throw e}
const M=SIM,K=SKILLS.KIT,S=Object.assign(M.fresh(),{dif:1});const g=new M.Game(S);let er=[],nan=0,R=[];
S.units=[];S.heq=[];S.tw=[];g.T=[];
function limpa(){g.time=10;g.fur=0;for(let i=0;i<g.top;i++)if(g.t[i]){g.t[i]=0;g.free.push(i)}g.no=g.nu=0;g.top=0;g.P.length=0;g.Z.length=0;g.O.length=0;g.E.length=0;g.dead.length=0}
const keys=Object.keys(K).filter(k=>K[k].nv&&!/^e\d/.test(k));
for(const T of [2,1])for(let k of keys){const kk=T===1&&/^c\d/.test(k)?'e'+k.slice(1):k;if(T===1&&!M.OR[kk])continue;for(let q=0;q<K[k].k.length;q++){limpa();g.state='go';g.base=g.mbase;const s=K[k].k[q],sup=K[k].k.length>1;let ci=g.cx,cy=g.cy-9;for(let z=0;z<60&&g.sample(ci,cy)>-2.2;z++){ci=6+Math.random()*(g.W-12);cy=10+Math.random()*(g.H-26)}
 try{const i=g.add(T,kk,ci,cy,{hp:1000,d:10,r:T===2?.42:sup?1.55:.42,sp:4,rg:/^(sol|eclipse)$/.test(k)?9:3,as:.0001,sl:T===2?0:-1,ez:q%4});g.cd[i]=1e9;for(let z=0;z<4;z++)g.sc[i*4+z]=1e9;const en=[];for(let n=0;n<14;n++){const a=n*2.4,r=.9+Math.sqrt(n)*.7;const j=g.add(3-T,T===2?'orc':'guerreiro',ci+Math.cos(a)*r,cy+(T===2?-2.2:2.2)+Math.sin(a)*r*.8,{hp:1e5,d:.001,r:.42,sp:0.01,rg:1,as:.0001,sl:T===1?0:-1});g.cd[j]=1e9;for(let z=0;z<4;z++)g.sc[j*4+z]=1e9;en.push(j)}
 for(let n=0;n<3;n++){const j=g.add(T,T===2?'guerreiro':'orc',ci+n-1,cy+(T===2?1:-1),{hp:1000,d:.001,r:.42,sp:.01,rg:1,as:.0001,sl:T===2?0:-1});g.hp[j]=300;for(let z=0;z<4;z++)g.sc[j*4+z]=1e9}
 if(s.p==='casca')g.hp[i]=600;g.step();let mx=0,bn=g.bn[i];if(s.ps){g.pt9[i]=0;if(s.ps==='dor')g.hurt(i,200,'a');else if(s.ps==='morre')g.hurt(i,1e5,'a');else if(s.ps==='mata'){g.ak=i;g.hurt(en[13],1e9,'a');g.ak=-1}else{g.pac[i]=99;g.conta(i,en[0])}}else{const ok=g.magia(i,q,en[0]);if(!ok)er.push('nao soltou '+T+' '+k+' '+s.n+' '+s.p)}
 for(let t=0;t<170;t++){g.out=g.total=1;g.left=9;g.wait=9;g.S.cash=1e6;g.spawnGold=()=>{};g.step();mx=Math.max(mx,g.O.length);if(g.E.length>400)g.E.length=0}
 let dm=0;for(const j of en)if(g.t[j]===3-T)dm+=1e5-g.hp[j];for(let z=0;z<g.top;z++)if(g.t[z]&&!(isFinite(g.x[z])&&isFinite(g.y[z])&&isFinite(g.hp[z]))){nan++;er.push('NaN '+T+' '+k+' '+s.n+' '+s.p);break}
 if(T===2)R.push([dm/10,k,q,s.n,s.st.map(a=>a.p).join('>'),mx,sup,s.ps])}catch(e){er.push(T+' '+k+' '+s.n+' '+s.p+': '+e.stack.split('\n').slice(0,3).join(' '))}}}
console.log('soltas',R.length,'erros',er.length,'nan',nan);er.slice(0,12).forEach(e=>console.log(e));
const by={};R.forEach(r=>{const b=(r[7]?'P ':r[6]?(r[2]===3?'U ':'S '):'C ')+r[4].split('>')[0];(by[b]=by[b]||[]).push(r[0])});if(process.argv[2])Object.keys(by).sort().forEach(b=>{const a=by[b];console.log(b.padEnd(12),a.length,'media',(a.reduce((x,y)=>x+y,0)/a.length).toFixed(1),'min',Math.min(...a).toFixed(1),'max',Math.max(...a).toFixed(1))});
R.sort((a,b)=>b[5]-a[5]);console.log(R.slice(0,5).map(r=>r[5]+' '+r[3]).join(', '));
