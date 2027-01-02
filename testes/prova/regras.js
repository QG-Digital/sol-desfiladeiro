// confere se cada jogada nova faz o que promete. node prova/regras.js
global.window=globalThis;const A=__dirname+'/../app/assets/';for(const f of ['chars','novos','leva1','leva2','leva3','leva4','leva5','levas','skills','habil','povos','rig','maps','chefes','sim','feit','feit2','feit3','rotas','ia'])require('vm').runInThisContext(require('fs').readFileSync(A+f+'.js','utf8'),{filename:f});
const M=SIM;let ruim=0;const ok=(n,v,x)=>{if(!v)ruim++;console.log((v?'ok   ':'RUIM ')+n+(x!=null?'  ('+x+')':''))};
function campo(k){const S=M.fresh();S.dif=1;S.level=20;S.units=[{k:'guerreiro',lv:1}];const g=new M.Game(S);g.load(20);let bb=9,X=0,Y=0;for(let y=14;y<g.H-12;y++)for(let x=10;x<g.W-10;x++){let v=-9;for(let a=0;a<12;a++)for(const r of [0,3,6])v=Math.max(v,g.sample(x+Math.cos(a*.524)*r,y+Math.sin(a*.524)*r));if(v<bb){bb=v;X=x;Y=y}}for(let i=0;i<g.top;i++)if(g.t[i])g.kill(i);g.out=g.total=1e6;g.left=1e6;g.units0=1;g.P=g.P||[];S.units=[];g.hsg=S.heq.join();const me=g.add(2,k,X,Y,{hp:1e5,d:20,r:.45,sp:0,rg:.1,as:.01,sl:10});for(let q=0;q<4;q++)g.sc[me*4+q]=1e9;return{g,me,X,Y,S}}
const ini=(c,dx,dy,o)=>c.g.add(1,'orc',c.X+dx,c.Y+dy,Object.assign({hp:1e5,d:0,r:.45,sp:0,rg:.1,as:.01,sl:-1},o));
const ali=(c,dx,dy,o)=>c.g.add(2,'guerreiro',c.X+dx,c.Y+dy,Object.assign({hp:1000,d:1,r:.42,sp:0,rg:.1,as:.01,sl:0},o));
const solta=(c,q,tg,s)=>{const g=c.g;g.step();g.sc[c.me*4+q]=0;const r=g.magia(c.me,q,tg);g.sc[c.me*4+q]=1e9;for(let i=0;i<(s||2)*20;i++){g.step();g.E.length=0}return r};
const D=(g,a,b)=>Math.hypot(g.x[a]-g.x[b],g.y[a]-g.y[b]);let c,j,k,a;
c=campo('c371');j=ini(c,0,-5);solta(c,0,j);a=c.g.y[j]-c.Y;ok('Cobrador de longe: chega perto dele',a<0&&a>-2,a.toFixed(1));
c=campo('c371');j=ini(c,0,-2);solta(c,0,j);a=c.g.y[j]-c.Y;ok('Cobrador de perto: passa e cai atras',a>1,a.toFixed(1));
c=campo('c371');j=ini(c,0,-3,{hp:1000});c.g.hp[j]=250;k=ini(c,1.5,-4.5,{hp:1000});c.g.hp[k]=300;const z=ini(c,-4,-4,{hp:1000});solta(c,3,j,3);ok('Cobrador ult: executa, recarrega e nao executa quem ta cheio',!c.g.t[j]&&!c.g.t[k]&&c.g.t[z]===1,[c.g.t[j],c.g.hp[j]|0,c.g.t[k],c.g.hp[k]|0,c.g.t[z],c.g.hp[z]|0].join(' '));
c=campo('c372');j=ini(c,0,-6);solta(c,0,j,3);ok('Caranguejeiro vai ate o inimigo',c.g.y[c.me]<c.Y-1.5&&D(c.g,c.me,j)<2,D(c.g,c.me,j).toFixed(1));
c=campo('c372');j=ini(c,0,-3);k=ali(c,5,1);c.g.hp[k]=100;solta(c,1,j,1);ok('Balaio traz o aliado com escudo',D(c.g,c.me,k)<2.2&&c.g.sh[k]>300,D(c.g,c.me,k).toFixed(1));
c=campo('c373');j=ini(c,0,-6);solta(c,0,j,1.5);a=c.Y-c.g.y[c.me];ok('Guincheiro: encontro no meio',a>1.3&&a<4.5&&D(c.g,c.me,j)<1.8,a.toFixed(1));
c=campo('c374');j=ini(c,0,-5);c.g.fa[j]=0;solta(c,0,j,1.2);ok('Sosia aparece nas costas',c.g.y[c.me]<c.g.y[j],(c.g.y[c.me]-c.g.y[j]).toFixed(1));
c=campo('c375');j=ini(c,0,-5);c.g.hurt;solta(c,1,j,.2);let h=c.g.hp[j];solta(c,0,j,1);const comS=h-c.g.hp[j];c=campo('c375');j=ini(c,0,-5);h=c.g.hp[j];solta(c,0,j,1);const semS=h-c.g.hp[j];ok('Sombreiro bate mais com a sombra',comS>semS*1.3,(comS/semS).toFixed(2)+'x');
c=campo('c377');j=ini(c,0,-2);k=ini(c,0,-5);h=c.g.hp[k];solta(c,3,j,1.5);ok('Goleador: alvo voa e derruba quem ta atras',c.g.y[j]<c.Y-3.5&&c.g.hp[k]<h,(c.g.y[j]-c.Y).toFixed(1));
c=campo('c379');j=ini(c,0,-6);let b=[],h0=c.g.hp[j];{const g=c.g;g.step();g.magia(c.me,3,j);g.sc[c.me*4+3]=1e9;for(let i=0;i<70;i++){g.step();if(g.hp[j]<h0-1){b.push(Math.round(h0-g.hp[j]));h0=g.hp[j]}}}ok('Baterista: quarto tiro e o mais forte',b.length>=4&&b[3]>b[0]*1.8,b.join(' '));
c=campo('c381');for(let n=0;n<6;n++){j=ini(c,0,-1.5,{hp:5});solta(c,0,j,.8)}ok('Colecionador junta forca ao derrubar',c.g.pilha.c3812===6,c.g.pilha.c3812);
c=campo('c382');j=ini(c,0,-3);solta(c,3,j,1.5);c.g.hurt(c.me,1e9,'a');ok('Maratonista nao cai na ultimate',c.g.t[c.me]===2);for(let i=0;i<160;i++)c.g.step();c.g.hurt(c.me,1e9,'a');ok('... e depois volta a poder cair',c.g.t[c.me]!==2||c.g.iv[c.me]>0);
c=campo('c383');k=ali(c,1,1);j=ini(c,0,-3);solta(c,3,j,1.5);c.g.hurt(k,1e9,'a');ok('Parteira: aliado nao morre no circulo',c.g.t[k]===2);
c=campo('c384');j=ini(c,0,-5);h=c.g.hp[j];solta(c,0,j,4);ok('Enxadrista: peoes andam e batem',c.g.hp[j]<h);
c=campo('c385');j=ini(c,0,-4);k=ini(c,1,-5,{r:1.8});c.g.k[k]='e337';solta(c,3,j,2);ok('Imitador soltou a ultimate do chefe (Rei Guardiao cresce)',c.g.av[c.me]>0);
c=campo('c386');k=ali(c,3,0,{hp:5000});j=ini(c,0,-4);solta(c,1,j,1);ok('Papagaio no ombro do aliado',D(c.g,c.me,k)<.8&&c.g.fu[k]>0&&c.g.iv[c.me]>0,[D(c.g,c.me,k).toFixed(1),c.g.fu[k],c.g.iv[c.me]].join(' '));
c=campo('c389');j=ini(c,0,-4);solta(c,2,j,.5);h=c.g.hp[c.me];c.g.hurt(c.me,1000,'a');ok('Porteiro leva 60% menos',Math.abs((h-c.g.hp[c.me])-400)<30,Math.round(h-c.g.hp[c.me]));
c=campo('c390');j=ini(c,0,-4);solta(c,2,j,1.6);c.g.step();ok('Guarda-Costas puxa quem encostou',D(c.g,c.me,j)<1.8,D(c.g,c.me,j).toFixed(1));
c=campo('c391');j=ini(c,0,-1.5,{hp:10});a=c.g.mh[c.me];solta(c,3,j,1);ok('Sucuri cresce ao engolir',c.g.mh[c.me]>a*1.05);
c=campo('c392');j=ini(c,0,-6);solta(c,3,j,1);ok('Tratorista chega no alvo',c.g.y[c.me]<c.Y-4,(c.g.y[c.me]-c.Y).toFixed(1));
c=campo('c394');j=ini(c,0,-4);const n0=c.g.nu;solta(c,3,j,1);let gr=0;for(let i=0;i<c.g.top;i++)if(c.g.sm[i]&&c.g.t[i]===2)gr=Math.max(gr,c.g.r[i]);ok('Padeira: golem grande',gr>.6,gr.toFixed(2));
c=campo('c397');j=[0,1,2].map(n=>ini(c,n*1.5-1.5,-3-n*.5,{hp:5}));k=ini(c,0,-6);solta(c,0,j[0],1.6);ok('Costureira emenda ate achar um que aguenta',j.filter(i=>c.g.t[i]===1&&c.g.mh[i]===5).length===0);
c=campo('c398');j=ini(c,0,-5);h=c.g.hp[j];solta(c,3,j,2);ok('Boto: isca e bichao',c.g.hp[j]<h);
c=campo('c399');k=ali(c,.8,.4);j=ini(c,0,-6);solta(c,2,j,1.5);ok('Maquinista: aliado saiu na frente',c.g.y[k]<c.Y-1.5,(c.g.y[k]-c.Y).toFixed(1));
c=campo('c378');j=ini(c,0,-2);const g2=c.g;solta(c,2,j,.6);ok('Estilingueira empurra',D(g2,c.me,j)>4,D(g2,c.me,j).toFixed(1));
console.log(ruim?ruim+' RUINS':'tudo certo')
