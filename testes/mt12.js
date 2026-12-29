// todos os mapas: entradas, castelo longe, ninguem preso, rotas diferentes
const A=(process.argv[4]||'../app/assets/');for(const f of ['chars','skills','maps','sim','habil','feit','rotas'])require(A+f+'.js');
const M=SIM,S=M.fresh(),g=new M.Game(S);let bad=[],ls={},nE={},mxT=0,sumT=0,n=0,t0=Date.now(),mind=1e9,loadMx=0,stepMx=0,emb=0;
const a=+process.argv[2]||0,b=+process.argv[3]||60,st=+process.argv[5]||1;
for(let id=a;id<b;id+=st){S.fix=null;const O=g.build.bind(g);S.level=5;S.tw=[];S.units=[];S.heq=[];
 const sm=M.Game.prototype;const rs=MAPS.map;let tl=Date.now();MAPS.map=()=>rs(id);g.load(5);MAPS.map=rs;loadMx=Math.max(loadMx,Date.now()-tl);n++;
 const m=g.map;nE[g.ent.length+'/'+m.s]=(nE[g.ent.length+'/'+m.s]||0)+1;g.ent.forEach(e=>ls[e.l]=(ls[e.l]||0)+1);
 if(!g.ent.length){bad.push([id,m.n,'sem porta']);continue}
 let dm=1e9;g.ent.forEach(e=>e.p.forEach(p=>{dm=Math.min(dm,g.db[g.cell(p.x,p.y)])}));mind=Math.min(mind,dm/[30,40,56,80][m.s]);if(dm<16)bad.push([id,m.n,m.s,'castelo perto',dm.toFixed(0),g.ent.map(e=>e.l).join('')]);
 g.S.units=[];g.S.heq=[];g.T=[];g.base=g.mbase=1e9;g.total=g.left=60;let i=0,ok=0,per=0;while(!ok&&i++<6000){let q=Date.now();g.step();stepMx=Math.max(stepMx,Date.now()-q);g.E.length=0;g.acc=[];
  if(i%40==0&&g.out>=60){let A=0,B=0;for(let j=0;j<g.top;j++)if(g.t[j]==1&&!g.sm[j]){A++;if(Math.hypot(g.x[j]-g.cx,g.y[j]-g.cy)<10)B++;if(g.sample(g.x[j],g.y[j])>.6)emb++}ok=B>=A}}
 sumT+=i/20;mxT=Math.max(mxT,i/20);if(!ok){const o=[];for(let j=0;j<g.top;j++)if(g.t[j]==1&&!g.sm[j]&&Math.hypot(g.x[j]-g.cx,g.y[j]-g.cy)>=10)o.push(g.x[j].toFixed(0)+','+g.y[j].toFixed(0)+' w'+g.wp[j]+' r'+g.rt[j]);bad.push([id,m.n,m.s,'presos',o.length,o.slice(0,3).join(' | ')])}g.state='go'}
console.log(n,'mapas; ruins',bad.length,JSON.stringify(bad.slice(0,10)),'\nlados',ls,'n/tam',nE,'travessia max/med',mxT,(sumT/n).toFixed(1),'dist min rel',mind.toFixed(2),'load ms',loadMx,'step ms',stepMx,'na parede',emb,'tempo',Date.now()-t0);
