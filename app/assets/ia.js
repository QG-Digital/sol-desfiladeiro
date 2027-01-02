// A cabeca dos dois lados. Cada boneco tem um modo (g.hm) e, a cada meio segundo, o comando de cada time olha o campo e da ordem.
// 0 segue o caminho  1 ferido, recua pra curar  2 segura a posicao  3 caca um alvo  4 constroi  5 vai defender
// 6 da passo pra tras atirando  7 volta pro castelo  8 espera o bando juntar  9 escolta  10 casa (nao anda)
(function(R){'use strict';
var M=R.SIM,G=M.Game.prototype,OR=M.OR,CL=M.CLS,V={x:0,y:0,s:1},NADA={x:0,y:0,s:0},load=G.load,guia=G.guia,min=Math.min,max=Math.max,hy=Math.hypot,rnd=Math.random;
var TRAS=k=>M.atras(k)>=3,LUTA={S:1,E:1,L:1,B:1};
G.load=function(l){var g=this;g.hm.fill(0);g.cp={};g.fila=[];g.am=[];g.cu1=[];g.cu2=[];g.tr2=[];g.frente=0;g.casas=[];g.jn=null;g.jnT=6+rnd()*8;g.rvF=0;g.avT={};g.obN=0;g.obra=null;load.call(g,l);
 // construtores: vem no fim da horda
 var P=g.povo||{};if(l>=5&&!g.ecl&&!/gigantes|elite|corrida/.test(g.evn||''))g.obN=1+(l>=14?1:0)+(l>=26?1:0)+(P.obra||0);g.obP=Math.ceil(g.total*(.52+rnd()*.12));g.toN=l>=8&&g.obN?1+(l>=20?1:0):0;g.toP=Math.ceil(g.total*(.14+rnd()*.1));g.pl={};g.risco=null;g.desv=0;g.rkT=3;g.rivais(l)};
// aviso na tela, sem repetir toda hora
G.avisa=function(q,o){var g=this,t=g.avT[q];if(t!=null&&g.time-t<45)return;g.avT[q]=g.time;g.ev(Object.assign({e:'ia',q:q},o))};
G.poe=function(i,m,t,x,y,n){var g=this;g.hm[i]=m;g.ht[i]=g.time+t;if(x!=null){g.hx[i]=x;g.hy[i]=y}g.hn[i]=n==null?-1:n};
// campo de caminho ate um conjunto de pontos. Um por vez, na fila, pra nao pesar
G.pede=function(k,seeds,ev){var g=this,c=g.cp[k];if(c&&g.time-c.t<ev||g.fila.some(q=>q[0]===k))return;g.fila.push([k,seeds])};
G.faz1=function(){var g=this,q=g.fila.shift();if(!q)return;var sd=q[1]().filter(c=>g.co[c]);if(!sd.length){delete g.cp[q[0]];return}var ex=null;if(q[0]==='esquiva')ex=g.perigo();else if(q[0]==='caca'){ex=new Float32Array(g.FW*g.FH);var k=1.1/(g.FS*g.FS);for(var i=0;i<g.top;i++)if(g.t[i]===1&&g.hm[i]!==10)ex[g.cell(g.x[i],g.y[i])]+=k*g.r[i]*2}var D=g.dij(sd,null,ex);g.cp[q[0]]={t:g.time,D:D,F:g.flow(D,0)}};
var reto=function(g,x,y,tx,ty,s){var dx=tx-x,dy=ty-y,l=hy(dx,dy);if(l<.3){return NADA}if(g.wall(x,y,tx,ty))return 0;V.x=dx/l;V.y=dy/l;V.s=s||1;return V};
var campo=function(g,c,x,y,s){if(!c)return 0;var q=g.cell(x,y)*2,a=c.F[q],b=c.F[q+1];if(!a&&!b)return 0;V.x=a;V.y=b;V.s=s||1;return V};
// a horda olha onde tu encheu de torre e procura o lado mais vazio
G.perigo=function(){var g=this,ex=new Float32Array(g.FW*g.FH);g.T.forEach(t=>{if(t.k==='barricada')return;var R=Math.ceil(7.5/g.FS),a=t.x/g.FS|0,b=t.y/g.FS|0;for(var i=-R;i<=R;i++)for(var j=-R;j<=R;j++){var A=a+i,Bb=b+j,d=hy(i,j);if(A<0||Bb<0||A>=g.FW||Bb>=g.FH||d>R)continue;ex[Bb*g.FW+A]+=1.5*(1-d/R*.6)}});return ex};
G.espia=function(P){var g=this;if(g.time<g.rkT)return;g.rkT=g.time+9;if(g.level<6||P.torre||g.T.length<3){g.desv=0;g.risco=null;return}var c=g.cp.esquiva;if(!c||g.desvN!==g.T.length){delete g.cp.esquiva;g.desvN=g.T.length;g.rkT=g.time+1;g.pede('esquiva',()=>g.cc,0);return}
 var rk={},mi=1e9,ma=0;g.ent.forEach(e=>{var p=e.p[e.p.length>>1],q=g.cell(p.x,p.y),v=max(0,c.D[q]-g.db[q]);rk[e.i]=v;mi=min(mi,v);ma=max(ma,v)});g.risco=rk;g.desv=.5;if(ma-mi>3||g.T.length>4)g.avisa('desvia')};
// ---------- comando: a cada 10 passos ----------
G.comando=function(){var g=this,i,j,c1=[],c2=[],am=[],tr=[],luta=[],tk=[],db=[],n1=0,n2=0,rec1=0,rec2=0,cast=[],P=g.povo||{};
 for(i=0;i<g.top;i++){var t=g.t[i];if(!t||g.gl[i])continue;var k=g.k[i],m=g.hm[i],d=g.db[g.cell(g.x[i],g.y[i])];
  if(t===1){n1++;if(m===1)rec1++;if(OR[k]&&(OR[k].heal||k==='obreiro'&&P.obra))c1.push(i);if(OR[k]&&(OR[k].cerco||OR[k].casa||OR[k].torre||OR[k].role==='obreiro')&&g.dg[g.cell(g.x[i],g.y[i])]>2)am.push(i);if(!OR[k].cerco&&OR[k].role!=='casa'){db.push(d);if(d<13)cast.push(i)}}
  else{n2++;if(m===1)rec2++;var c=CL[k];if(c==='C')c2.push(i);if(TRAS(k))tr.push(i);if(c==='T')tk.push(i);else if(LUTA[c]&&!g.sm[i])luta.push(i)}}
 db.sort((a,b)=>a-b);g.frente=db.length?db[db.length*.15|0]:0;g.cu1=c1;g.cu2=c2;g.tr2=tr;g.n1=n1;g.n2=n2;g.rec1=rec1;g.rec2=rec2;g.am=am.sort((a,b)=>peso(g,b)-peso(g,a));g.lt2=luta.length+tk.length;
 // enfermaria: curandeiro cura quem recuou ate ele
 if(g.tick%20===0)[c1,c2].forEach((L,q)=>L.forEach(h=>{var n=0;g.areaT(q+1,g.x[h],g.y[h],4.2,a=>{if(n<4&&a!==h&&g.hm[a]===1&&g.hp[a]<g.mh[a]){n++;g.hp[a]=min(g.mh[a],g.hp[a]+g.mh[a]*.09);if(rnd()<.5)g.ev({e:'s1',p:'curaum',el:'luz',x:g.x[h],y:g.y[h],x2:g.x[a],y2:g.y[a],i:h})}});if(n&&g.time-g.at[h]>.6&&!(g.lock[h]>0)){g.an[h]=2;g.at[h]=g.time}}));
 if(c1.length&&rec1)g.pede('cura1',()=>g.cu1.filter(i=>g.t[i]===1).map(i=>g.cell(g.x[i],g.y[i])),2);
 if(rec2)g.pede('cura2',()=>g.cu2.filter(i=>g.t[i]===2).map(i=>g.cell(g.x[i],g.y[i])).concat(g.cc),2);
 if(am.length){g.pede('caca',()=>g.am.filter(i=>g.t[i]===1).map(i=>g.cell(g.x[i],g.y[i])),1.6);g.cacada(luta.concat(tk))}
 g.guarda(tk,tr);g.alarme(cast);g.plano(P);g.espia(P);g.casasT();g.faz1()};
function peso(g,i){var o=OR[g.k[i]];return o.casa?3:o.torre?2:o.cerco?4:5}
// ---------- nossos ----------
// quem larga a linha pra derrubar maquina, casa ou construtor
G.cacada=function(L){var g=this,q=g.am,ja=0,i,A=q[0];L.forEach(i=>{if(g.hm[i]===3)ja++});var casa=q.some(i=>OR[g.k[i]].casa||OR[g.k[i]].torre),quer=min(L.length*(casa?.5:.35),3+q.length*2.5+(casa?4:0))|0;if(quer<2)quer=min(2,L.length);if(ja>=quer||A==null)return;var x=g.x[A],y=g.y[A];
 var c=L.filter(i=>!g.hm[i]&&g.hp[i]>g.mh[i]*.45).map(i=>[hy(g.x[i]-x,g.y[i]-y)-(g.sl[i]>=10?6:0)-(CL[g.k[i]]==='S'?5:CL[g.k[i]]==='T'?-7:0),i]).sort((a,b)=>a[0]-b[0]);for(i=0;i<c.length&&ja<quer;i++,ja++)g.poe(c[i][1],3,7);if(c.length)g.avisa(OR[g.k[A]].casa?'cacaCasa':OR[g.k[A]].torre?'cacaTorre':OR[g.k[A]].cerco?'cacaMaq':'cacaObra',{x:x,y:y})};
// tanque protege mago e arqueiro: corre pro bicho que chegou neles
G.guarda=function(tk,tr){var g=this,q,n=0;if(tr.length<2)return;var T=tk.filter(i=>g.hm[i]===0||g.hm[i]===5&&g.ht[i]<g.time+.6);if(!T.length)return;for(q=0;q<min(12,tr.length);q++){var a=tr[rnd()*tr.length|0],e=g.near(1,g.x[a],g.y[a],4.6);if(e<0||g.hm[e]===10||OR[g.k[e]].cerco)continue;var b=-1,bd=11;T.forEach(i=>{var d=hy(g.x[i]-g.x[e],g.y[i]-g.y[e]);if(d<bd&&g.hm[i]!==55){bd=d;b=i}});if(b<0)continue;g.poe(b,5,2.2,g.x[e],g.y[e],e);T.splice(T.indexOf(b),1);n++;if(!T.length)break}if(n>1)g.avisa('guarda')};
// bicho encostando no castelo: quem ta perto volta
G.alarme=function(E){var g=this,i,ja=0,L=[];if(E.length<2)return;for(i=0;i<g.top;i++)if(g.t[i]===2){var d=g.db[g.cell(g.x[i],g.y[i])];if(d<13)ja++;else if(d<40&&(g.hm[i]===0||g.hm[i]===3))L.push([d,i])}var falta=min(L.length*.6|0,Math.ceil(E.length*.8)-ja);if(falta<=0)return;L.sort((a,b)=>a[0]-b[0]).slice(0,falta).forEach(q=>g.poe(q[1],7,5));if(falta>2)g.avisa('castelo')};
// ---------- eles ----------
G.plano=function(P){var g=this,J=g.jn,i,pr=g.out/g.total,fim=g.out>=g.total;
 if(J){var n=0,L=[],cola=0;for(i=0;i<g.top;i++)if(g.t[i]===1&&g.hm[i]===8){L.push(i);if(g.hr[i]&2)n++;if(g.hr[i]&4)cola++}
  if(n>=J.n||g.time>J.t||fim&&n>=L.length*.8||cola>max(2,L.length*.25)){g.jn=null;g.jnT=g.time+10+rnd()*12;L.forEach(i=>{var c=CL[g.k[i]],w=c==='T'||g.r[i]>.7?0:TRAS(g.k[i])||OR[g.k[i]].heal?2.4:1;g.hr[i]&=1;g.ht[i]=g.time+w*.6;g.hm[i]=2;g.hs[i]=3.4+w*.6;if(g.rt&&rnd()<.35)g.rt[i]=rnd()*max(1,g.fv.length)|0});if(L.length>(J.so?1:5)){var x=0,y=0;L.forEach(i=>{x+=g.x[i];y+=g.y[i]});g.avisa(J.d?'dragoes':'bando',{n:L.length,x:x/L.length,y:y/L.length,k:J.k});g.ev({e:'sk',p:'grito',el:'sangue',x:x/L.length,y:y/L.length,r:4})}}}
 else if(!fim&&pr>.08&&g.time>g.jnT){if(rnd()<(P.junta||0)){g.jn={n:min(46,9+g.level*1.3|0),t:g.time+9,g:0}}else g.jnT=g.time+7+rnd()*8}
 // dragoes (ou os brutos do povo) esperam uns pelos outros e atacam juntos
 if(!g.rvF&&!g.jn&&g.level>=7&&pr>.45&&!fim&&!g.ecl&&g.total-g.out>40&&!g.evn){g.rvF=1;var D=P.dr&&P.dr.length?P.dr:0,Q=D||g.cast_.big,q=min(6,2+(g.level-7)/6|0),m=0;q=max(2,q);g.jn={n:q,t:g.time+10,d:D?1:0,k:D?Q[0]:0,so:1};var cor=min(g.total-g.out-5,q*8);g.total-=cor-q;g.left-=cor-q;for(i=0;i<q;i++){var kk=Q[i%Q.length],b=g.orc(kk,'bruto');if(b<0)break;m++;g.out++;guia.call(g,b,0,'big');g.wp[b]=-1;g.poe(b,8,14)}if(!m)g.jn=null}
};
G.guia=function(i,b,k){var g=this;guia.call(g,i,b,k);if(i<0||b)return;if(g.desv&&rnd()<g.desv)g.hr[i]|=64;if(k==='obreiro'||k==='mestre'){g.wp[i]=-1;g.praca(i);return}var J=g.jn;if(J&&!J.so&&k!=='elite'&&!/^cer_/.test(k)&&!OR[g.k[i]].cerco){g.wp[i]=-1;g.poe(i,8,13);return}
 var P=g.povo||{},c=CL[g.k[i]];if(c==='S'?rnd()<.35+P.caca:LUTA[c]&&rnd()<P.caca)g.hr[i]|=8};
// ---------- heroi rival: entra no meio da horda, um de cada vez, na ordem da lista
G.rivais=function(l){var g=this,S=g.S;g.rv9={};g.rivL=[];g.rivP=1e9;if(l<6||g.ecl||l%3&&rnd()>.22)return;var L=M.RIVS(),n=l%3?1:1+(l>=24?1:0)+(l>=48?1:0),p=S.riv||0,meu={};(S.heq||[]).forEach(k=>meu['e'+k.slice(1)]=1);for(var q=0;q<L.length&&g.rivL.length<n;q++){var k=L[(p+q)%L.length];if(!meu[k])g.rivL.push(k)}g.rivP=Math.ceil(g.total*(.22+rnd()*.2))};
G.rivNasce=function(k){var g=this,l=g.level,i=g.orc(k,0);if(i<0)return;var o=OR[k],f=M.mods(g.S),at=CL[k],pe=(M.UN[k]||{}).rg<3;g.hp[i]=g.mh[i]=M.orcHp(g.S,l)*(at==='T'||at==='B'?34:at==='S'||at==='A'||at==='M'?20:26);g.d[i]=M.orcDm(g.S,l)*3;g.r[i]=max(.62,min(.8,g.r[i]));g.sp[i]=min(4.2,max(2.4,g.sp[i]));g.ez[i]=l>40?2:l>18?1:0;g.as[i]=.8;g.rv9[i]=g.bn[i];g.total++;g.left++;g.out++;g.guia(i,false,'fast');if(at==='S')g.hr[i]|=8;g.avT.rival=null;g.avisa('rival',{k:k,i:i,x:g.x[i],y:g.y[i]});g.S.riv=(g.S.riv||0)+1};
G.rivCai=function(i){var g=this,v=M.orcCash(g.S,g.level)*45,c=4;g.S.cash+=v;g.S.run+=v;g.S.gems+=c;g.avT.rivalCai=0;g.avisa('rivalCai',{k:g.k[i],n:c,x:g.x[i],y:g.y[i]})};
// ---------- obras: casa, torre e vila. Cada obreiro tem um plano g.pl[i]={t,k,x,y,c,fila}
// acha um canto bom. f = nota do lugar (menor ganha, null nao serve)
G.canto=function(n,f){var g=this,b=null,q;for(q=0;q<n;q++){var x=3+rnd()*(g.W-6),y=3+rnd()*(g.H-6),c=g.cell(x,y),d=g.dg[c],e=g.db[c];if(d<5||e<14||e>1e5||d>1e5||g.sample(x,y)>-1.6)continue;if(g.T.some(t=>hy(t.x-x,t.y-y)<7))continue;var v=f(x,y,d,e);if(v!=null&&(!b||v<b[0]))b=[v,x,y]}return b};
G.vaiObra=function(i,P){var g=this;g.pl[i]=P;g.poe(i,4,90,P.x,P.y);delete g.cp['ob'+i];if(g.wall(g.x[i],g.y[i],P.x,P.y))g.pede('ob'+i,()=>[g.cell(P.x,P.y)],1e9)};
G.praca=function(i){var g=this,X=g.x[i],Y=g.y[i],to=g.k[i]==='mestre',ob=g.casas.filter(c=>c.t!=='deco'),b,tp=g.povo&&g.povo.casa||'couro';
 if(to){b=g.canto(200,(x,y,d,e)=>ob.some(c=>hy(c.x-x,c.y-y)<9)?null:rnd()*9+Math.abs(e-28)*.35+(g.near(2,x,y,7)>=0?12:0)+hy(x-X,y-Y)*.16);if(!b||ob.filter(c=>c.t==='torre').length>=3+min(4,g.level/9|0)){g.hm[i]=0;return}g.vaiObra(i,{t:'torre',k:'mirante_'+tp,x:b[1],y:b[2]});g.avisa('mestre',{x:b[1],y:b[2],i:i})}
 else{b=g.canto(260,(x,y,d)=>d<8||d>30||ob.some(c=>hy(c.x-x,c.y-y)<5)?null:Math.abs(d-15)+(g.near(2,x,y,8)>=0?14:0)+hy(x-X,y-Y)*.35);if(!b){g.hm[i]=0;return}g.vaiObra(i,{t:'casa',k:'casa_'+tp,x:b[1],y:b[2]});g.avisa('obreiro',{x:b[1],y:b[2],i:i})}
 var n=0;g.areaT(1,X,Y,7,j=>{if(n<4&&!g.hm[j]&&j!==i&&g.r[j]<1&&!OR[g.k[j]].cerco){n++;g.poe(j,9,25,0,0,i)}})};
// mini vila em volta da casa: casinhas e enfeites, tudo quebra
G.vila=function(C){var g=this,L=[],tp=C.k.slice(5),nc=min(5,2+(g.level/10|0)),nd=min(8,4+(g.level/8|0)),q,t=0,us=[[C.x,C.y,1.5]],D=['cerca','fogueira','poco','barris','totem','varal'];while(L.length<nc+nd&&t++<240){var v=L.length<nc,a=rnd()*6.283,R=v?2.9+rnd()*2.6:2+rnd()*4,x=C.x+Math.cos(a)*R,y=C.y+Math.sin(a)*R*.85,r=v?1:.6;if(x<2||y<3||x>g.W-2||y>g.H-2||g.sample(x,y)>-1.1||g.wall(C.x,C.y,x,y)||us.some(u=>hy(u[0]-x,u[1]-y)<u[2]+r)||Math.abs(x-C.x)<.9&&y>C.y&&y<C.y+3)continue;us.push([x,y,r]);L.push({t:'deco',k:v?'vila_'+tp:'deco_'+D[(L.length*5+(C.x|0))%6],x:x,y:y})}L.sort((a,b)=>hy(a.x-C.x,a.y-C.y)-hy(b.x-C.x,b.y-C.y));return L};
// devolve true se ta parado trabalhando
G.martela=function(i,x,y){var g=this,P=g.pl[i],C;if(!P){g.hm[i]=0;return true}C=P.c;if(C&&(g.t[C.i]!==1||g.bn[C.i]!==C.bn)){if(P.t!=='deco'){g.proxima(i,P);return true}C=null}
 if(!C){if(P.fez){g.proxima(i,P);return true}if(hy(P.x-x,P.y-y)>1.7)return false;if(g.no>=(g.opt.cap||1200)-4)return true;var k=P.k,o=OR[k],h=M.orcHp(g.S,g.level)*o.hp,j=g.add(1,k,P.x,P.y,{hp:h,d:0,r:o.r,sp:0,rg:.01,as:.01});if(j<0)return true;P.fez=1;g.hp[j]=h*.12;g.poe(j,10,1e9,P.x,P.y);g.wp[j]=-1;g.pz[j]=0;for(var z=0;z<4;z++)g.sc[j*4+z]=1e9;if(P.t==='casa'){g.total++;g.left++;g.out++}else{g.sm[j]=1;g.ttl[j]=1e9}C=P.c={t:P.t,i:j,bn:g.bn[j],w:i,p:0,n:0,cd:1.5,x:P.x,y:P.y,k:k,gd:[]};g.casas.push(C);g.y[i]=min(g.H-1,P.y+o.r+.6);g.x[i]=P.x+.5;g.ev({e:'s1',p:'estouro',el:'terra',x:P.x,y:P.y,r:o.r*1.5})}
 if(hy(C.x-x,C.y-y)>OR[C.k].r+1.7){g.hx[i]=C.x;g.hy[i]=C.y;return false}
 if(C.p>=1){if(C.t==='casa'&&!C.vl){C.vl=1;P.fila=g.vila(C);P.casa=C}if(P.fila&&P.fila.length||C.t!=='casa'){g.proxima(i,P);return true}if(g.hp[C.i]>=g.mh[C.i]*.995)return true}
 g.fa[i]=Math.atan2(C.x-x,C.y-y);if(g.time-g.at[i]>.8){g.an[i]=1;g.at[i]=g.time;g.ev({e:'martelo',x:C.x,y:C.y+.6})}return true};
// acabou (ou perdeu) uma obra: qual e a proxima
G.proxima=function(i,P){var g=this,H=P.casa,q;if(H&&(g.t[H.i]!==1||g.bn[H.i]!==H.bn)){if(rnd()<.5&&!P.r2){g.praca(i);if(g.pl[i])g.pl[i].r2=1}else g.hm[i]=0;return}if(P.fila&&P.fila.length){q=P.fila.shift();q.fila=P.fila;q.casa=H;g.vaiObra(i,q);return}if(H&&P.c!==H){g.vaiObra(i,{t:'casa',k:H.k,x:H.x,y:H.y,c:H,fez:1,casa:H});return}if(g.k[i]==='mestre')g.praca(i);else g.hm[i]=0};
var DUR={casa:5,torre:4.5,deco:1.6};
G.casasT=function(){var g=this,dt=.5,mu=g.povo&&g.povo.ninho;g.casas=g.casas.filter(c=>g.t[c.i]===1&&g.bn[c.i]===c.bn);var fim=g.out>=g.total&&g.n1<g.total*.06+5+g.casas.reduce((a,c)=>a+(c.gd?c.gd.length:0),0);g.casas.forEach(c=>{var i=c.i,Pw=g.pl[c.w],ob=g.t[c.w]===1&&g.hm[c.w]===4&&Pw&&Pw.c===c&&hy(g.x[c.w]-c.x,g.y[c.w]-c.y)<4,mh=g.mh[i];if(c.p<1){if(!ob){g.hp[i]-=mh*.02*dt;if(g.hp[i]<=0)g.hurt(i,1,'b')}else{c.p=min(1,c.p+dt/DUR[c.t]);g.hp[i]=min(mh,g.hp[i]+mh*.9*dt/DUR[c.t]);if(c.p>=1){if(c.t==='casa')g.avisa('casa',{x:c.x,y:c.y,k:c.k});else if(c.t==='torre')g.avisa('torre',{x:c.x,y:c.y,k:c.k});g.ev({e:'s1',p:'casca',el:'luz',x:c.x,y:c.y,i:i})}}return}
  if(c.t==='deco')return;if(ob&&g.hp[i]<mh)g.hp[i]=min(mh,g.hp[i]+mh*.014*dt);c.cd-=dt;
  if(c.t==='torre'){if(c.cd<=0){var a=g.near(2,c.x,c.y,8.5);if(a>=0){c.cd=1.05;g.shot({k:g.povo.casa==='fogo'||g.povo.casa==='arcana'?'star':'arrow',x:c.x,y:c.y-1.6,h:a,tx:g.x[a],ty:g.y[a],v:24,d:M.orcDm(g.S,g.level)*1.5,l:1.1,en:1,own:i,el:M.KIT[c.k].e});g.ev({e:'s1',p:'some',el:M.KIT[c.k].e,x:c.x,y:c.y-2,r:.8})}else c.cd=.4}
   // guarnicao: dois ficam parados na torre, dois rondam
   c.gd=c.gd.filter(q=>g.t[q[0]]===1&&g.bn[q[0]]===q[1]&&g.hm[q[0]]===11);if(fim){c.gd.forEach(q=>g.hm[q[0]]=0);c.gd=[]}else if(c.gd.length<4&&g.tick%40===0)g.areaT(1,c.x,c.y,9,j=>{if(c.gd.length<4&&!g.hm[j]&&!g.sm[j]&&g.r[j]<.9&&!OR[g.k[j]].cerco&&!OR[g.k[j]].heal){var n=c.gd.length,s=n<2?1:0,an=n*1.57+.6;g.poe(j,11,70,c.x+Math.cos(an)*1.7,c.y+Math.sin(an)*1.5,i);g.hr[j]=g.hr[j]&~128|(s?128:0);c.gd.push([j,g.bn[j]])}});return}
  var teto=min(26,8+g.level/2|0)*(mu?1.5:1);if(c.cd<=0&&c.n<teto&&g.no<(g.opt.cap||1200)){c.cd=max(2.6,5.4-g.level*.06)*(mu?.65:1);var Q=rnd()<.65?g.cast_.norm:rnd()<.6?g.cast_.fast:g.cast_.range,kk=Q[rnd()*Q.length|0],j=g.orc(kk,OR[kk].role==='orc'?0:Q===g.cast_.norm?'orc':0);if(j<0)return;c.n++;g.total++;g.left++;g.out++;g.x[j]=g.px[j]=c.x+(rnd()-.5)*.8;g.y[j]=g.py[j]=c.y+1.7;g.rt[j]=rnd()*max(1,g.fv.length)|0;g.wp[j]=-1;g.pz[j]=0;g.sn9[j]=0;g.sx9[j]=-99;g.ev({e:'sk',p:'nasce',el:M.KIT[c.k].e,x:g.x[j],y:g.y[j]})}})};
G.casaCai=function(i){var g=this,c=g.casas.find(c=>c.i===i),t=c?c.t:'deco',v=M.orcCash(g.S,g.level)*(t==='casa'?60:t==='torre'?35:g.r[i]>.8?10:4);g.S.cash+=v;g.S.run+=v;g.ev({e:'casax',x:g.x[i],y:g.y[i],k:g.k[i],c:v,t:t,r:g.r[i],p:c?c.p:1});g.casas=g.casas.filter(q=>q!==c)};
// alguns mortos levantam
G.levanta=function(i){var g=this,P=g.povo;if(!P||!P.volta||g.sm[i]||g.r[i]>.9||rnd()>P.volta||g.no>700)return;var k=g.k[i],x=g.x[i],y=g.y[i],o={hp:g.mh[i]*.45,d:g.d[i]*.8,r:g.r[i],sp:g.sp[i]*.8,rg:g.rg[i],as:g.as[i],ez:g.ez[i]};g.Z.push({t:1.1,fn:()=>{if(g.state!=='go')return;var j=g.add(1,k,x,y,o);if(j<0)return;g.sm[j]=1;g.ttl[j]=26;g.rt[j]=0;g.wp[j]=-1;g.pz[j]=0;g.sn9[j]=0;g.sx9[j]=-99;g.ev({e:'sk',p:'nasce',el:'sombra',x:x,y:y})}})};
// ---------- cada um ----------
// em quem bater. Quem caca prefere o alvo dele; atirador escolhe maquina, construtor e curandeiro
G.escolhe=function(i,t,x,y,rg,hm){var g=this,j,q;
 if(t===1){if(hm===3){j=g.hn[i];if(j>=0&&g.t[j]===2&&hy(g.x[j]-x,g.y[j]-y)<rg+.3)return j;if(!(g.hr[i]&16))return -1}return g.near(2,x,y,rg)}
 if(hm===5){j=g.hn[i];if(j>=0&&g.t[j]===1&&hy(g.x[j]-x,g.y[j]-y)-g.r[j]*.8<rg)return j}
 var L=g.am;if(L.length&&(hm===3||rg>5&&i%3!==0||rg<=5))for(q=0;q<L.length;q++){j=L[q];if(g.t[j]===1&&hy(g.x[j]-x,g.y[j]-y)-g.r[j]*.9<rg)return j}
 if(rg>5&&i%4===1){L=g.cu1;for(q=0;q<L.length&&q<8;q++){j=L[q];if(g.t[j]===1&&hy(g.x[j]-x,g.y[j]-y)<rg)return j}}
 return g.near(1,x,y,rg)};
G.pensa=function(i,t,x,y){var g=this,m=g.hm[i],T=g.time,k=g.k[i],f=g.hp[i]/g.mh[i],h,j,c=CL[k],P=g.povo||{};if(m===10||m===4||g.gl[i]||g.sm[i]&&t===2)return;var hero=g.sl[i]>=10;
 if(m===1){if(f>.78||T>g.ht[i]){g.hm[i]=0;g.hr[i]|=1;if(t===1&&f>.6)g.hs[i]=2.5}else if(t===2&&g.db[g.cell(x,y)]<6)g.hp[i]=min(g.mh[i],g.hp[i]+g.mh[i]*.012);return}
 if(m===3){if(t===2){if(!g.am.length||T>g.ht[i]&&rnd()<.4)g.hm[i]=0}else{j=g.hn[i];if(T>g.ht[i]||j<0||g.t[j]!==2)g.hm[i]=0;else{g.hx[i]=g.x[j];g.hy[i]=g.y[j];if(g.hit[i]&&rnd()<.3)g.hr[i]|=16;else if(rnd()<.05)g.hr[i]&=~16}}return}
 if(m===8){if(!g.jn||T>g.ht[i]){g.hm[i]=0;g.hr[i]&=~6;return}var d=g.dg[g.cell(x,y)];if(d>(g.jn.so?14:9)+(i%5)*.8||g.db[g.cell(x,y)]<20)g.hr[i]|=2;if((g.hr[i]&2)&&(g.hit[i]||g.near(2,x,y,5)>=0))g.hr[i]|=4;return}
 if(m===5&&(T>g.ht[i]||g.hn[i]>=0&&g.t[g.hn[i]]!==1)||m===9&&g.hn[i]>=0&&(T>g.ht[i]||g.t[g.hn[i]]!==1||OR[g.k[g.hn[i]]].role!=='obreiro')||m===9&&T>g.ht[i]||m===11&&(T>g.ht[i]||g.t[g.hn[i]]!==1||!OR[g.k[g.hn[i]]].torre)||(m===2||m===6)&&T>g.ht[i]){g.hm[i]=0}else if(m===5){j=g.hn[i];if(j>=0){g.hx[i]=g.x[j];g.hy[i]=g.y[j]}return}
 if(m===7&&(T>g.ht[i]||g.db[g.cell(x,y)]<7)){g.hm[i]=0}
 if(g.hm[i])return;
 // ferido: procura cura
 if(f<(hero?.25:.33)&&!(g.hr[i]&1)&&g.r[i]<1.6&&k!=='bombinha'&&!(g.kd[i]>0)){
  if(t===1){if(P.foge&&g.dg[g.cell(x,y)]>6&&g.rec1<g.n1*.12+2){g.hr[i]|=1;if(rnd()<P.foge){if(g.cu1.length){g.poe(i,1,11);g.rec1++;g.avisa('foge1');return}if(rnd()<.35){g.poe(i,1,2.6);g.rec1++;return}}}}
  else if(g.rec2<g.n2*.2+1){h=g.cu2.some(a=>a!==i&&g.t[a]===2&&hy(g.x[a]-x,g.y[a]-y)<16);if(h||g.db[g.cell(x,y)]<22){g.poe(i,1,9);g.rec2++;g.avisa('foge2');return}}}
 if(t===1){if(P.fura&&f<.5)g.fu[i]=max(g.fu[i],1);
  // cacador: procura mago e arqueiro
  if((g.hr[i]&8)&&g.dg[g.cell(x,y)]>8){var b=-1,bd=13;for(j=0;j<min(14,g.tr2.length);j++){var a=g.tr2[(i*7+j*3+g.tick)%g.tr2.length];if(g.t[a]!==2)continue;h=hy(g.x[a]-x,g.y[a]-y);if(h<bd&&!g.wall(x,y,g.x[a],g.y[a])){bd=h;b=a}}if(b>=0){g.poe(i,3,5,g.x[b],g.y[b],b);g.hr[i]&=~16;g.avisa('cacaTras');return}}
  var o=OR[k];if(o.heal&&!o.casa){if(g.n1>14&&g.db[g.cell(x,y)]<g.frente+5&&rnd()<.8){g.poe(i,2,.9);return}}
  else if(g.rg[i]>3&&!o.cerco&&P.recua&&rnd()<P.recua){h=g.near(2,x,y,2.8);if(h>=0&&g.rg[h]<3){g.poe(i,6,.7,x*2-g.x[h],y*2-g.y[h]);return}}
  if(P.torre&&!(g.hr[i]&8)&&g.T.length&&i%3===0&&g.dg[g.cell(x,y)]>7){h=null;bd=11;g.T.forEach(q=>{var d=hy(q.x-x,q.y-y);if(d<bd&&d>1.6&&!g.wall(x,y,q.x,q.y)){bd=d;h=q}});if(h){g.poe(i,9,3,h.x,h.y,-2);return}}
  return}
 // atirador nosso: nao passa na frente do escudo e recua de quem encosta
 if(g.rg[i]>5){h=g.near(1,x,y,2.7);if(h>=0&&g.rg[h]<3&&g.hm[h]!==10&&!OR[g.k[h]].cerco){g.poe(i,6,.7,x*2-g.x[h],y*2-g.y[h]);return}if(g.lt2>5&&i%2&&g.db[g.cell(x,y)]>8){h=g.near(1,x,y,g.rg[i]+4);if(h>=0&&hy(g.x[h]-x,g.y[h]-y)>g.rg[i]){var so=1;g.areaT(2,x,y,6,a=>{if(so&&g.rg[a]<3&&(g.db[g.cell(g.x[a],g.y[a])]>=g.db[g.cell(x,y)]-1))so=0});if(so&&!(g.hr[i]&32)){g.hr[i]|=32;g.poe(i,2,1.6);return}if(!so)g.hr[i]&=~32}}}};
// pra onde anda. devolve {x,y,s} ou 0 (segue o caminho normal)
G.mente=function(i,t,x,y,m){var g=this,r,j,d;switch(m){
 case 1:r=g['cu'+t];if(r.length){var b=-1,bd=5.5;for(j=0;j<r.length&&j<10;j++){d=hy(g.x[r[j]]-x,g.y[r[j]]-y);if(d<bd&&r[j]!==i&&g.t[r[j]]===t){bd=d;b=r[j]}}if(b>=0){if(bd<2.6)return NADA;r=reto(g,x,y,g.x[b],g.y[b],1.15);if(r)return r}}if(t===2&&g.db[g.cell(x,y)]<4.5)return NADA;if(t===1&&!g.cu1.length)return campo(g,{F:g.fg},x,y,1.1);return campo(g,g.cp['cura'+t],x,y,1.15)||(t===1?campo(g,{F:g.fg},x,y,1.1):campo(g,{F:g.fo},x,y,1.15));
 case 2:return NADA;
 case 3:if(t===2)return campo(g,g.cp.caca,x,y,1.12);r=reto(g,x,y,g.hx[i],g.hy[i],1.2);if(r&&r.s){j=g.near(2,x,y,1.5);if(j>=0&&j!==g.hn[i]){d=i&1?1:-1;var a=r.x,c=r.y;V.x=a*.55-c*.85*d;V.y=c*.55+a*.85*d}}return r;
 case 4:r=reto(g,x,y,g.hx[i],g.hy[i],1);return r||campo(g,g.cp['ob'+i],x,y,1);
 case 5:r=reto(g,x,y,g.hx[i],g.hy[i],1.35);return r;
 case 6:d=hy(g.hx[i]-x,g.hy[i]-y)||1;V.x=(g.hx[i]-x)/d;V.y=(g.hy[i]-y)/d;V.s=.8;if(g.sample(x+V.x*1.2,y+V.y*1.2)>-.8)return 0;return V;
 case 7:return campo(g,{F:g.fo},x,y,1.15);
 case 11:d=hy(g.hx[i]-x,g.hy[i]-y);if(d>7){g.hm[i]=0;return 0}if(d<.5)return NADA;if(!(g.hr[i]&128)){j=(g.time*.5+i)%6.283;r=reto(g,x,y,g.hx[i]+Math.cos(j)*1.8,g.hy[i]+Math.sin(j)*1.5,.6);return r||NADA}return reto(g,x,y,g.hx[i],g.hy[i],.9)||NADA;
 case 8:return g.hr[i]&2?NADA:0;
 case 9:if(g.hn[i]===-2)return reto(g,x,y,g.hx[i],g.hy[i],1);j=g.hn[i];d=hy(g.x[j]-x,g.y[j]-y);return d<2.6?NADA:reto(g,x,y,g.x[j],g.y[j],1.1)}return 0};
})(typeof window!=='undefined'?window:globalThis);
