// jogadas da 15.0: cada uma faz o que promete. node prova/regras3.js
global.window=globalThis;const A=__dirname+'/../app/assets/';for(const f of ['chars','novos','leva1','leva2','leva3','leva4','leva5','levas','skills','habil','povos','rig','maps','chefes','sim','feit','feit2','feit3','rotas','ia'])require('vm').runInThisContext(require('fs').readFileSync(A+f+'.js','utf8'),{filename:f});
const M=SIM;let ruim=0;const ok=(n,v,x)=>{if(!v)ruim++;console.log((v?'ok   ':'RUIM ')+n+(x!=null?'  ('+x+')':''))};
function campo(k){const S=M.fresh();S.dif=1;S.level=20;S.units=[{k:'guerreiro',lv:1}];const g=new M.Game(S);g.load(20);let bb=9,X=0,Y=0;for(let y=14;y<g.H-12;y++)for(let x=10;x<g.W-10;x++){let v=-9;for(let a=0;a<12;a++)for(const r of [0,3,6])v=Math.max(v,g.sample(x+Math.cos(a*.524)*r,y+Math.sin(a*.524)*r));if(v<bb){bb=v;X=x;Y=y}}for(let i=0;i<g.top;i++)if(g.t[i])g.kill(i);g.out=g.total=1e6;g.left=1e6;g.units0=1;g.P=g.P||[];S.units=[];g.hsg=S.heq.join();const me=g.add(2,k,X,Y,{hp:1e5,d:20,r:.45,sp:0,rg:.1,as:.01,sl:10});for(let q=0;q<4;q++)g.sc[me*4+q]=1e9;return{g,me,X,Y,S}}
const ini=(c,dx,dy,o)=>c.g.add(1,'orc',c.X+dx,c.Y+dy,Object.assign({hp:1e5,d:0,r:.45,sp:0,rg:.1,as:.01,sl:-1},o));
const ali=(c,dx,dy,o)=>c.g.add(2,'guerreiro',c.X+dx,c.Y+dy,Object.assign({hp:1000,d:1,r:.42,sp:0,rg:.1,as:.01,sl:0},o));
const solta=(c,q,tg,s)=>{const g=c.g;g.step();g.sc[c.me*4+q]=0;const r=g.magia(c.me,q,tg);g.sc[c.me*4+q]=1e9;for(let i=0;i<(s||2)*20;i++){g.step();g.E.length=0}return r};
const D=(g,a,b)=>Math.hypot(g.x[a]-g.x[b],g.y[a]-g.y[b]);let c,j,k,a;

// solta uma jogada qualquer usando um heroi de base
const K0=SKILLS.KIT.c401;const faz=(p,o,n,f,ult)=>{for(const z in FEIT3USA)delete FEIT3USA[z];const s={n:'x',st:[{p:p,o:o,n:n||SKILLS.PT[p][1],f:f||'',n0:n||0}],p:p,cd:9,ps:0,e:'aco',k:'Q',x:'',t:''};const k=K0.k.slice();k[ult?3:0]=s;SKILLS.KIT.c401=Object.assign({},K0,{k:k,pas:null});return ult?3:0},C=()=>campo('c401'),h0=(c,j)=>c.g.hp[j];let q,i,n0;
q=faz('neblina','fumaca');c=C();j=ini(c,0,-3);solta(c,q,j,1);n0=h0(c,c.me);c.g.hurt(c.me,500);ok('Neblina: dentro ninguem acerta',h0(c,c.me)===n0);
q=faz('ovo','casca');c=C();j=ini(c,0,-3);solta(c,q,j,1);c.g.hurt(c.me,1e9);ok('Casquinha: cai e levanta com metade',c.g.t[c.me]===2&&Math.abs(h0(c,c.me)/c.g.mh[c.me]-.5)<.05);for(i=0;i<40;i++)c.g.step();c.g.hurt(c.me,1e9);ok('... mas so uma vez',c.g.t[c.me]===0);
q=faz('apara','espada');c=C();j=ini(c,0,-1.5);c.g.step();c.g.sc[c.me*4]=0;c.g.magia(c.me,0,j);for(i=0;i<10;i++)c.g.step();n0=h0(c,c.me);for(i=0;i<5;i++)c.g.hurt(c.me,300);k=h0(c,j);const nd=h0(c,c.me)===n0;for(i=0;i<30;i++)c.g.step();const com=k-h0(c,j);c=C();j=ini(c,0,-1.5);k=h0(c,j);solta(c,0,j,2);ok('Apara: nada entra e devolve mais',nd&&com>(k-h0(c,j))*1.5,(com/(k-h0(c,j))).toFixed(1)+'x');
q=faz('terceira','fogueira');c=C();j=ini(c,0,-3);const d3=[];for(i=0;i<3;i++){k=h0(c,j);solta(c,0,j,1);d3.push(k-h0(c,j)|0)}ok('Terceira marca estoura',d3[2]>d3[0]*2.5,d3.join());
q=faz('sozinho','garra');c=C();j=ini(c,0,-3);k=h0(c,j);solta(c,0,j,1);const s1=k-h0(c,j);c=C();j=ini(c,0,-3);ini(c,1,-3);ini(c,-1,-3);ini(c,0,-4);let t0=0;const hs=[];c.g.all(1,z=>hs.push(z));solta(c,0,j,1);hs.forEach(z=>t0=Math.max(t0,1e5-h0(c,z)));ok('Sozinho: doi mais longe da turma',s1>t0*1.8,(s1/t0).toFixed(1)+'x');
q=faz('longe','lanca');const dl=y=>{c=C();j=ini(c,0,y);k=h0(c,j);solta(c,0,j,1.5);return k-h0(c,j)};const l1=dl(-2),l2=dl(-9);ok('Longe: mais distante doi mais',l2>l1*1.5,(l2/l1).toFixed(1)+'x');
q=faz('cartucho','bala');const p1=dl(-1.2),p2=dl(-4.6);ok('Cartucho: de perto arrebenta',p1>p2*2,(p1/p2).toFixed(1)+'x');
q=faz('sono','nota');c=C();j=ini(c,0,-4);solta(c,0,j,1.7);const dorm=c.g.stun[j]>.5;k=h0(c,j);c.g.hurt(j,100);ok('Sono: dorme e acorda apanhando em dobro',dorm&&k-h0(c,j)>=200&&c.g.stun[j]<.3,(k-h0(c,j)|0));
q=faz('olhar','olho');c=C();j=ini(c,0,-3);k=ini(c,1,-3);c.g.fa[j]=0;c.g.fa[k]=Math.PI;c.g.step();c.g.sc[c.me*4]=0;c.g.magia(c.me,0,j);for(i=0;i<9;i++){c.g.fa[j]=0;c.g.fa[k]=Math.PI;c.g.step()}ok('Olhar: so quem olhou vira pedra',c.g.stun[j]>1&&c.g.stun[k]<.5,[c.g.stun[j].toFixed(1),c.g.stun[k].toFixed(1)].join());
q=faz('forma','chifre');c=C();const rg0=c.g.rg[c.me]=5,mh0=c.g.mh[c.me];j=ini(c,0,-3);solta(c,0,j,1);const vr=c.g.rg[c.me]<2&&c.g.mh[c.me]>mh0;for(i=0;i<160;i++)c.g.step();ok('Forma: vira de perto e depois volta',vr&&Math.abs(c.g.rg[c.me]-5)<.01&&Math.abs(c.g.mh[c.me]-mh0)<9);
q=faz('arranca','pena');c=C();j=ini(c,0,-3);for(i=0;i<8;i++){c.g.ak=c.me;c.g.hurt(j,1)}c.g.ak=-1;k=h0(c,j);solta(c,0,j,1);const a8=k-h0(c,j);c=C();j=ini(c,0,-3);c.g.ak=c.me;c.g.hurt(j,1);c.g.ak=-1;k=h0(c,j);solta(c,0,j,1);ok('Arranca: mais espeto, mais dor',a8>(k-h0(c,j))*2,(a8/(k-h0(c,j))).toFixed(1)+'x');
q=faz('mare','onda',3);c=C();j=ini(c,0,-3);k=ali(c,2,-1);c.g.hp[k]=300;solta(c,0,j,2);ok('Mare: fere um e cura outro',h0(c,j)<1e5&&c.g.hp[k]>420,c.g.hp[k]|0);
q=faz('cruza','luz');c=C();j=ini(c,0,-6);k=ali(c,0,-3);c.g.hp[k]=300;solta(c,0,j,1);ok('Cruza: cura no caminho e fere no fim',h0(c,j)<1e5&&c.g.hp[k]>400);
q=faz('devolve','luva');c=C();j=ini(c,0,-2);k=h0(c,j);solta(c,0,j,1);const v0=k-h0(c,j);c.g.hurt(c.me,60000);k=h0(c,j);solta(c,0,j,1);ok('Devolve: apanhou, bate mais',k-h0(c,j)>v0*1.5,((k-h0(c,j))/v0).toFixed(1)+'x');
q=faz('penas','pena',5);c=C();j=ini(c,0,-3);solta(c,0,j,1);const np=c.g.pen9[c.me].length;q=faz('recolhe','pena');k=h0(c,j);solta(c,0,j,1.5);ok('Penas ficam no chao e voltam cortando',np===5&&h0(c,j)<k);
q=faz('manda','bola');c=C();j=ini(c,0,-7);solta(c,0,j,1.2);const by=c.g.bola[c.me].y-c.Y;q=faz('bate','bola');k=h0(c,j);solta(c,0,j,1);ok('A bola vai, fica, e o golpe sai dela',by<-5&&h0(c,j)<k,by.toFixed(1));
q=faz('geral','sino',1,'',1);c=C();j=ini(c,0,-4);k=ini(c,0,-9);solta(c,3,j,3);ok('Geral acerta o mapa todo',h0(c,j)<1e5&&h0(c,k)<1e5);
q=faz('encanto','flor');c=C();j=ini(c,0,-7);solta(c,0,j,2.2);ok('Encanto: vem andando',D(c.g,c.me,j)<5.2,D(c.g,c.me,j).toFixed(1));
q=faz('veste','coroa');c=C();j=ini(c,0,-4);k=ini(c,0,-6,{hp:50});c.g.hp[c.me]=3e4;c.g.hurt(k,1e6);solta(c,0,j,1);ok('Veste: toma o lugar e a vida',c.g.y[c.me]<c.Y-4&&h0(c,c.me)>5e4,(c.g.y[c.me]-c.Y).toFixed(1));
q=faz('possui','fumaca');c=C();j=ini(c,0,-5);solta(c,0,j,3);ok('Possui: entra e sai rasgando',h0(c,j)<1e5&&c.g.y[c.me]<c.Y-3);
q=faz('arena','grade');c=C();j=ini(c,0,-3,{r:.7,hp:2e5});k=ini(c,1,-2);solta(c,0,j,2.5);ok('Arena: o resto sai',D(c.g,k,j)>1.8&&c.g.t[j]===1,D(c.g,k,j).toFixed(1));
q=faz('dobra','nota');c=C();j=ini(c,0,-3);solta(c,0,j,1);q=faz('reto','nota');k=h0(c,j);solta(c,0,j,3);const d2=k-h0(c,j);c=C();j=ini(c,0,-3);k=h0(c,j);solta(c,0,j,3);ok('Dobra: a seguinte sai duas vezes',d2>(k-h0(c,j))*1.5,(d2/(k-h0(c,j))).toFixed(1)+'x');
console.log(ruim?ruim+' RUINS':'tudo certo');
