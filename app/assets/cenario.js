// ---------------------------------------------------------------------------
// Cenario em blocos 3D: paredao com altura, arvore, cacto, cristal, ruina...
// Vira meia duzia de malhas paradas por mapa, entao custa quase nada desenhar.
// ---------------------------------------------------------------------------
(function(R){'use strict';
var mix=R.RIG.mix,mul=R.RIG.mul,I3=[1,0,0,0,1,0,0,0,1];
// topo, camada de cima do lado, lado, lado de baixo, altura
var P=[
 {t:['#d9935a','#cf8850','#e2a066'],s:['#b8683c','#c9784a','#a55a34','#8d4a2c'],h:2.0},
 {t:['#8b8896','#7d7a89','#9a97a5'],s:['#6d6a79','#7b7887','#5d5a69','#4c4957'],h:2.1},
 {t:['#4f8a38','#5b9a40','#468031'],s:['#4f8a38','#7a5232','#6b4629','#573820'],h:1.7},
 {t:['#4a4560','#544e6c','#403b54'],s:['#575172','#4d4766','#443e5a','#38334b'],h:2.5},
 {t:['#f4fbff','#e6f3fb','#ffffff'],s:['#f4fbff','#a9d3ea','#86bddc','#6a9fc4'],h:2.0},
 {t:['#3d3038','#46363e','#332830'],s:['#45353e','#392c34','#2f242b','#261d24'],h:2.2},
 {t:['#54683c','#5f7443','#495c34'],s:['#54683c','#5a4c38','#4a3e2e','#3b3125'],h:1.5},
 {t:['#d8caa6','#cbbc96','#e4d8b8'],s:['#c6b78f','#b5a57e','#a2926d','#8b7c5b'],h:2.0}];
function build(m,th,sd,ch){var C=R.C3,W=m.W,H=m.H,Z=ch?Object.assign({},P[th],{h:P[th].h*1.9}):P[th],hh=(a,b)=>{var n=Math.sin(a*127.1+b*311.7+m.id)*43758.5;return n-Math.floor(n)},OP=new Uint8Array((W+2)*(H+6)),op=(a,b)=>OP[(b+3)*(W+2)+a+1],u,v,i;
 for(v=-3;v<H+3;v++)for(u=-1;u<=W;u++){var uu=Math.max(0,Math.min(W-1,u)),vv=Math.max(0,Math.min(H-1,v)),k=vv*2*W*2+uu*2;OP[(v+3)*(W+2)+u+1]=(sd[k]+sd[k+1]+sd[k+W*2]+sd[k+W*2+1])/4<-.1?1:0}
 var HT=new Float32Array(W*H),ht=(a,b)=>a<0||b<0||a>=W||b>=H?(b>=H?0:Z.h):HT[b*W+a];
 for(v=0;v<H;v++)for(u=0;u<W;u++)if(!op(u,v)){var dn=1;while(dn<5&&v-dn>=0&&!op(u,v-dn))dn++;var side=(op(u-1,v)||op(u+1,v))?-.25:0,big=Math.sin(u*.31+m.id)*Math.cos(v*.27+m.id*.7);HT[v*W+u]=Math.max(.3,Math.min(Math.round((Z.h+side+big*.6+(hh(u>>1,v>>1)-.5)*.5)*4)/4,v-dn<0?9:ch?9:[.3,.8,1.35,9,9][dn-1]))}
 var CK=[],LI=[],LZ=[],lz=(x,z,y,r,c,k)=>LZ.push({x:x,y:z,s:z-y*.9,r:r,c:typeof c==='string'?R.RIG.hex(c):c,k:k,h:y}),cur=null,CHR=8;
 function chunk(v0,u0){var q=[];CK.push({y0:v0,x0:u0,q:q});return q}
 // guarda caixas; so depois sabe quantas sao
 function B(x,y,z,w,h,d,c,o){cur.push([x,y+h/2,z,w/2,h/2,d/2,typeof c==='string'?R.RIG.hex(c):c,o&&o.e?255:0,o&&o.f!=null?o.f:ch?59:42,o&&(o.rx||o.ry||o.rz)?C.mat(o.rx||0,o.ry||0,o.rz||0):null])}
 function arvore(x,z,y,s,cs,r){B(x,y,z,.3*s,1.0*s,.3*s,'#6b4629');B(x+.05,y,z+.02,.12*s,1.0*s,.31*s,'#7d5434');var n=y+.75*s;B(x,n,z,1.7*s,.55*s,1.5*s,cs[0]);B(x-.12*s,n+.45*s,z+.05*s,1.35*s,.55*s,1.25*s,cs[1]);B(x+.45*s,n+.2*s,z+.3*s,.7*s,.5*s,.8*s,cs[1]);B(x+.1*s,n+.92*s,z,.85*s,.45*s,.8*s,cs[2]);if(r>.5)B(x-.6*s,n+.15*s,z+.35*s,.6*s,.4*s,.6*s,cs[2]);if(r>.8)for(var q=0;q<3;q++)B(x+(q-1)*.45*s,n+.35*s+q%2*.3*s,z+.72*s,.16,.16,.16,r>.9?'#ff5a4a':'#ffd35a')}
 function pinho(x,z,y,s,nv){B(x,y,z,.26*s,.5*s,.26*s,'#5a3d2a');[[1.35,.3,.62],[1.02,.8,.6],[.66,1.28,.58],[.3,1.74,.42]].forEach((q,n)=>{var w=q[0]*s,h=q[2]*s,t=y+q[1]*s,c=['#1f5148','#286052','#33705d','#40816a'][n];B(x,t,z,w,h,w*.82,c);B(x+w*.3,t-.1*s,z+w*.3,w*.34,.2*s,w*.3,mul(c,.86));if(nv){var k=n%2?1:-1;B(x+k*w*.18,t+h-.05*s,z+w*.1,w*.6,.13*s,w*.7,'#eef7fc');B(x-k*w*.3,t+h-.12*s,z+w*.34,w*.26,.16*s,w*.2,'#ffffff')}})}
 function seca(x,z,y,s){B(x,y,z,.22*s,1.5*s,.22*s,'#4a3b2e');B(x+.35*s,y+.95*s,z,.75*s,.13*s,.13*s,'#55452f',{rz:.5});B(x-.3*s,y+1.2*s,z,.65*s,.12*s,.12*s,'#4a3b2e',{rz:-.6});B(x-.45*s,y+.95*s,z+.05,.07,.5*s,.07,'#6f8a4a')}
 function cacto(x,z,y,s){B(x,y,z,.36*s,1.5*s,.36*s,'#4f8f3c');B(x+.38*s,y+.6*s,z,.45*s,.24*s,.26*s,'#4f8f3c');B(x+.52*s,y+.7*s,z,.24*s,.6*s,.26*s,'#5fa348');B(x-.36*s,y+.35*s,z,.42*s,.22*s,.24*s,'#457f35');B(x-.48*s,y+.42*s,z,.22*s,.5*s,.24*s,'#5fa348');B(x,y+1.5*s,z,.2*s,.12*s,.2*s,'#f28ab8')}
 function cristal(x,z,y,s,c){lz(x,z,y+.7*s,4.5+s*3,c,.75);B(x,y,z,.3*s,1.2*s,.3*s,c,{e:1,ry:.6,rz:.12});B(x+.3*s,y,z+.1,.2*s,.75*s,.2*s,mix(c,'w',.3),{e:1,ry:.3,rz:-.35});B(x-.26*s,y,z+.12,.18*s,.6*s,.18*s,mul(c,.85),{e:1,ry:.9,rz:.4})}
 function pilar(x,z,y,s,r){B(x,y,z,.9*s,.22,.9*s,'#b8a986');var hq=(.7+r*1.3)*s;B(x,y+.2,z,.62*s,hq,.62*s,'#e3d7b6');B(x+.12*s,y+.2,z+.02,.1*s,hq,.62*s,'#c9bb95');B(x-.16*s,y+.2,z+.02,.1*s,hq,.62*s,'#c9bb95');if(r>.55)B(x,y+.2+hq,z,.95*s,.26,.95*s,'#efe5c9');else B(x+.1,y+.2+hq,z,.4*s,.16,.5*s,'#d8caa6',{rz:.2})}
 function cogu(x,z,y,s,c){lz(x,z,y+.5*s,4.2,c,.6);B(x,y,z,.2*s,.5*s,.2*s,'#e8dcc0');B(x,y+.45*s,z,.75*s,.28*s,.7*s,c);B(x,y+.7*s,z,.45*s,.14*s,.42*s,mul(c,1.2));B(x-.18*s,y+.66*s,z+.12,.12*s,.1*s,.12*s,'#fff6e0',{e:1})}
 function barril(x,z){B(x,0,z,.6,.72,.6,'#8a5a30');B(x,.12,z,.64,.09,.64,'#4a4f58');B(x,.5,z,.64,.09,.64,'#4a4f58');B(x,.72,z,.5,.04,.5,'#b07a45')}
 function caixa(x,z,s){B(x,0,z,s,s,s,'#a87440');B(x,0,z+.01,s*1.02,.1,s*1.02,'#6b4629');B(x,s-.1,z+.01,s*1.02,.1,s*1.02,'#6b4629')}
 // ---------- cenas: objeto grande em cima do paredao, objeto pequeno na beira do caminho ----------
 var US=new Uint8Array(W*H),CN={},WD='#7a5232',WD2='#5f3f26',WD3='#9a6b3f',ST=['#8b8896','#6d6a79','#a5a2b0'];
 function fogo(x,z,y){B(x,y,z,.7,.1,.6,'#4a4048');B(x-.12,y+.08,z,.6,.14,.14,WD2,{ry:.5});B(x+.1,y+.08,z,.6,.14,.14,WD,{ry:-.6});if(y<.5)LI.push([x,z-.3,z+.15,.6]);else{LI.push([x,z-y*.9-.3]);}}
 function lampiao(x,z,y){B(x,y,z,.14,1.5,.14,WD2);B(x+.16,y+1.4,z,.44,.1,.1,WD2);B(x+.32,y+1.02,z,.24,.32,.24,'#ffcf6a',{e:1});B(x+.32,y+1.34,z,.3,.07,.3,'#3a3038');lz(x+.32,z,y+1.2,6,'#ffb45a',.8)}
 function telhado(x,z,y,w,d,n,c,c2){for(var q=0;q<n;q++)B(x,y+q*.3,z,w*(1-q/(n+.3)),.32,d,q%2?c2:c)}
 var G=[ // em cima
 [function(x,z,y){for(var q=0;q<5;q++)B(x,y+q*.62,z,5-q*1.05,.64,4.2-q*.88,q%2?'#d8b070':'#e2bd80');B(x,y+3.1,z,.5,.4,.45,'#ffd35a',{e:1});B(x,y,z+2.05,.9,1,.2,'#3a2a20')},
  function(x,z,y){B(x-1.9,y,z,1.2,1,1.1,'#efe6cc');B(x-2.2,y+.55,z+.56,.26,.28,.06,'#2a1c18');B(x-1.7,y+.55,z+.56,.26,.28,.06,'#2a1c18');B(x-1.95,y+.1,z+.56,.8,.14,.08,'#d8ccaa');for(var q=0;q<5;q++){var s=1-Math.abs(q-1.5)*.17;B(x-.7+q*.75,y,z-.7,.16,1.5*s,.18,'#efe6cc',{rz:.12});B(x-.7+q*.75,y,z+.7,.16,1.5*s,.18,'#e4d9ba',{rz:.12});B(x-.7+q*.75,y+1.4*s,z,.18,.18,1.5,'#f6efda')}B(x+.8,y+1.36,z,3.6,.2,.24,'#e4d9ba')},
  function(x,z,y){[['#c9553a',1],['#e8d2a0',.8],['#c9553a',.58],['#e8d2a0',.36],['#c9553a',.16]].forEach((a,q)=>B(x-.6,y+q*.42,z,2.8*a[1],.44,2.4*a[1],a[0]));B(x-.6,y,z+1.2,.7,.9,.1,'#4a2a20');B(x+1.4,y,z+.5,.5,.6,.5,'#b5703c');B(x+1.4,y+.6,z+.5,.3,.14,.3,'#8d4a2c');B(x+1.5,y,z-.5,.9,.12,.9,'#a8322a');fogo(x+1.2,z+1.4,y)},
  function(x,z,y){B(x,y,z,3.6,.06,2.6,'#5ab0c8');B(x,y+.02,z,3.0,.06,2.0,'#7accdc');[[-1.7,-.8,1.9],[1.6,.3,2.3],[-.9,1.2,1.6]].forEach(a=>{B(x+a[0],y,z+a[1],.26,a[2],.26,'#8a6238');B(x+a[0]+.06,y+a[2],z+a[1],1.7,.14,.34,'#5fa348');B(x+a[0],y+a[2]+.04,z+a[1],.34,.14,1.6,'#4f8f3c');B(x+a[0],y+a[2]+.12,z+a[1],.7,.16,.7,'#74b858');B(x+a[0]+.2,y+a[2]-.2,z+a[1]+.2,.2,.2,.2,'#a5552e')})}],
 [function(x,z,y){B(x-1,y,z,.3,1.9,.3,WD2);B(x+1,y,z,.3,1.9,.3,WD2);B(x,y+1.8,z,2.6,.3,.36,WD);B(x,y,z-.25,1.8,1.8,.3,'#17131c');for(var q=0;q<5;q++)B(x,y,z+.3+q*.42,1.2,.06,.14,WD2);B(x-.42,y+.05,z+1.1,.08,.08,2,'#8a92a0');B(x+.42,y+.05,z+1.1,.08,.08,2,'#8a92a0');B(x,y+.16,z+1.4,1,.55,.8,'#59616a');B(x-.15,y+.6,z+1.4,.4,.24,.4,'#6fe0ff',{e:1});B(x+.22,y+.6,z+1.3,.3,.18,.3,'#ffd23f',{e:1});lz(x,z+1.4,y+.7,4.5,'#6fe0ff',.6);lampiao(x+1.6,z+.6,y)},
  function(x,z,y){B(x,y,z,.4,3,.4,WD2);B(x+.8,y+2.8,z,2.4,.26,.3,WD);B(x+.5,y+2,z,1.2,.16,.16,WD2,{rz:.7});B(x+1.8,y+1.3,z,.07,1.5,.07,'#c9a26b');B(x+1.8,y+.7,z,.8,.7,.7,'#9a97a5');B(x-1.3,y,z+.3,1.1,.8,1,'#8b8896');B(x-1.1,y+.8,z+.2,.7,.5,.6,'#a5a2b0')},
  function(x,z,y){cristal(x-.9,z,y,1.7,'#6fe0ff');cristal(x+.9,z+.4,y,1.3,'#c98aff');cristal(x+.1,z-.7,y,2.1,'#8affd8');B(x,y,z,2.6,.3,1.6,'#5d5a69')},
  function(x,z,y){B(x,y,z,2.6,1.4,2,'#8a5a30');for(var q=0;q<4;q++)B(x,y+.1+q*.34,z+1.01,2.64,.06,.06,WD2);B(x-.5,y,z+1.02,.6,1,.06,'#3a2418');B(x+.65,y+.6,z+1.02,.5,.44,.06,'#ffcf6a',{e:1});telhado(x,z,y+1.4,3.2,2.5,4,'#59505f','#6d6373');lz(x+.65,z+1.4,y+.8,5,'#ffb45a',.6)}],
 [function(x,z,y){B(x,y,z,3,1.5,2.2,'#9a6b3f');for(var q=0;q<4;q++)B(x,y+.12+q*.36,z+1.1,3.06,.07,.08,WD2);B(x-.7,y,z+1.12,.7,1.1,.08,'#4a2d1c');B(x+.7,y+.6,z+1.12,.6,.5,.08,'#ffcf6a',{e:1});B(x+.7,y+.82,z+1.16,.62,.06,.05,WD2);telhado(x,z,y+1.5,3.7,2.8,5,'#a8322a','#8f2a24');B(x+1,y+2.2,z-.4,.45,1.3,.45,'#8b8896');lz(x+.7,z+1.6,y+.8,5.5,'#ffb45a',.7);B(x-1.9,y,z+.9,.5,.5,.5,'#c99a5b');B(x-1.9,y+.5,z+.9,.4,.3,.4,'#e0566a')},
  function(x,z,y){B(x,y,z,2,2,1.8,'#d8ccb0');B(x,y+2,z,1.7,1,1.5,'#cbbd9c');telhado(x,z,y+3,2.1,1.8,3,'#a8322a','#8f2a24');B(x,y,z+.92,.6,1,.06,'#4a2d1c');B(x,y+1.3,z+.92,.4,.4,.06,'#ffcf6a',{e:1});[.5,2.07,3.64,5.21].forEach(a=>{B(x+Math.cos(a)*.95,y+2.55+Math.sin(a)*.95-.13,z+.98,1.8,.26,.06,'#efe5c9',{rz:a})});B(x,y+2.4,z+.96,.3,.3,.12,WD2)},
  function(x,z,y){arvore(x,z,y,3,cp[3],.95);B(x-.6,y,z+.3,.9,.3,.4,'#6b4629');B(x+.7,y,z+.2,.8,.26,.4,'#6b4629')},
  function(x,z,y){for(var q=0;q<7;q++){var a=q*.9;B(x+Math.cos(a)*1.9,y,z+Math.sin(a)*1.4,.5,.9+hh(q,3)*.8,.42,ST[q%3]);B(x+Math.cos(a)*1.9,y+.9+hh(q,3)*.8,z+Math.sin(a)*1.4,.42,.08,.36,'#6f9a45')}B(x,y,z,.9,.3,.7,ST[1]);B(x,y+.3,z,.3,.3,.3,'#8affd8',{e:1});lz(x,z,y+.6,6,'#8affd8',.7)}],
 [function(x,z,y){B(x,y,z,2.8,.3,2,'#5a5575');B(x,y+.3,z,2,.25,1.5,'#6a6488');B(x,y+.5,z-.2,1.1,.5,.9,'#8a2a34');B(x,y+.5,z-.6,1.3,2,.3,'#4a4560');B(x,y+2.3,z-.6,.5,.4,.32,'#ffc531');B(x-.62,y+.5,z-.1,.22,.8,.9,'#4a4560');B(x+.62,y+.5,z-.1,.22,.8,.9,'#4a4560');B(x,y+.02,z+1.3,.9,.06,1,'#a8322a')},
  function(x,z,y){B(x,y,z,1.8,.8,1.1,'#443e5a');B(x,y+.8,z,2,.16,1.3,'#575172');[-.7,.7].forEach(a=>{B(x+a,y+.96,z,.14,.4,.14,'#efe5c9');B(x+a,y+1.36,z,.12,.2,.12,'#c98aff',{e:1})});B(x,y+.96,z+.1,.5,.36,.4,'#efe6cc');B(x,y+1.7,z,.4,.5,.3,'#8a5cff',{e:1});lz(x,z+.6,y+1.6,7,'#8a5cff',.9)},
  function(x,z,y){[-1.2,0,1.2].forEach((a,k)=>{B(x+a,y,z,1.05,2.1,.5,WD2);for(var q=0;q<3;q++)for(var j=0;j<4;j++)B(x+a-.36+j*.24,y+.2+q*.62,z+.26,.18,.38+hh(k+q,j)*.12,.1,['#a8322a','#3a5fa8','#4f8f3c','#c99a3a','#7a3a8a'][(k*5+q*3+j)%5])});lampiao(x+2,z+.4,y)},
  function(x,z,y){B(x,y,z,1.5,.5,1.2,'#575172');B(x,y+.5,z,.5,.9,.4,'#7b7596');B(x,y+1.3,z,.9,.8,.5,'#8a84a6');B(x,y+2.1,z,.5,.5,.46,'#9a94b6');B(x+.62,y+.5,z+.1,.12,2.3,.12,'#c3ccd6');B(x-.6,y+1,z+.2,.16,.9,.7,'#6a6488')},
  function(x,z,y){[-.9,.9].forEach((a,q)=>{B(x+a,y,z,.95,.5,2,'#4a3a30');B(x+a+(q?.18:0),y+.5,z,1,.14,2.1,'#5f4a3a');B(x+a+(q?.18:0),y+.64,z,.12,.05,1.4,'#c3ccd6');B(x+a+(q?.18:0),y+.64,z-.3,.5,.05,.12,'#c3ccd6')})}],
 [function(x,z,y){[[2.6,.5],[2.3,.5],[1.7,.42],[.9,.3]].reduce((t,a)=>{B(x,t,z,a[0],a[1],a[0]*.86,'#eef7fc');return t+a[1]},y);B(x,y,z+1.2,1.1,.9,.6,'#d8eaf4');B(x,y,z+1.51,.6,.62,.05,'#26415c');for(var q=0;q<3;q++)B(x,y+.48+q*.46,z,2.62-q*.4,.04,2.3-q*.36,'#b5d4e6')},
  function(x,z,y){B(x,y,z,1.3,.9,1.1,'#ffffff');B(x,y+.85,z,.95,.7,.85,'#f4fbff');B(x,y+1.5,z,.7,.6,.65,'#ffffff');B(x,y+2.1,z,.8,.1,.7,'#2a2630');B(x,y+2.2,z,.5,.4,.45,'#2a2630');B(x,y+1.72,z+.4,.12,.12,.3,'#ff8c1a');[-.16,.16].forEach(a=>B(x+a,y+1.9,z+.33,.09,.09,.05,'#1a1420'));B(x,y+1.42,z,.85,.16,.78,'#d8443a');B(x+.8,y+1.1,z,.9,.08,.08,WD2,{rz:.5});B(x-.8,y+1.1,z,.9,.08,.08,WD2,{rz:-.5})},
  function(x,z,y){cristal(x-.7,z,y,2,'#9fe2ff');cristal(x+.8,z+.3,y,1.5,'#7ab8ff');cristal(x,z-.8,y,2.5,'#c8f4ff')},
  function(x,z,y){B(x,y,z,2.8,1.4,2,'#8a5a3a');for(var q=0;q<4;q++)B(x,y+.1+q*.34,z+1.01,2.84,.07,.07,'#5f3a24');B(x-.6,y,z+1.03,.6,1,.06,'#3a2418');B(x+.6,y+.55,z+1.03,.55,.45,.06,'#ffcf6a',{e:1});telhado(x,z,y+1.4,3.5,2.6,4,'#ffffff','#e2f0f8');B(x+.9,y+2,z-.3,.4,1,.4,'#6d7a8c');lz(x+.6,z+1.5,y+.8,5.5,'#ffb45a',.8)}],
 [function(x,z,y){[[3.6,.6],[2.8,.6],[2,.6],[1.3,.5]].reduce((t,a,q)=>{B(x,t,z,a[0],a[1],a[0]*.86,['#2f242b','#3a2c34','#46363e','#554048'][q]);return t+a[1]},y);B(x,y+2.28,z,.8,.08,.7,'#ffb03a',{e:1});B(x+.3,y+.7,z+.95,.24,1.4,.3,'#ff6a1a',{e:1,rx:-.35});B(x-.4,y+1.3,z+.7,.18,.9,.26,'#ff8a2a',{e:1,rx:-.35});lz(x,z+.6,y+2,8,'#ff6a1e',1)},
  function(x,z,y){B(x,y,z,2.4,1.5,1.9,'#d8ccb0');B(x,y+1.4,z-.1,2,.5,1.6,'#e8dcc0');[-.55,.55].forEach(a=>{B(x+a,y+.7,z+.94,.56,.5,.06,'#ff6a1a',{e:1})});B(x,y+.42,z+.95,.24,.3,.06,'#2a1c18');for(var q=0;q<5;q++)B(x-.7+q*.35,y,z+1,.24,.34,.12,'#f6efda');[-1.2,1.2].forEach(a=>B(x+a*1.05,y+1.4,z,.3,1.1,.3,'#c9b898',{rz:a>0?-.5:.5}));lz(x,z+1.4,y+.9,5.5,'#ff6a1e',.7)},
  function(x,z,y){B(x,y,z,.9,.5,.6,'#3a3a44');B(x,y+.5,z,1.3,.3,.6,'#59616a');B(x+.75,y+.55,z,.4,.2,.4,'#59616a');B(x-1.6,y,z,1.3,1.4,1.2,'#46363e');B(x-1.6,y+.3,z+.61,.7,.6,.05,'#ff8a2a',{e:1});B(x-1.6,y+1.4,z,.6,1.2,.6,'#332830');B(x+1.5,y,z+.2,.7,.6,.6,WD);B(x+1.5,y+.6,z+.2,.14,.9,.14,'#c3ccd6',{rz:.2});lz(x-1.6,z+1.2,y+.7,6,'#ff8a2a',.9)},
  function(x,z,y){for(var q=0;q<5;q++)B(x-1.6+q*.8,y,z+(q%2)*.5,.6,1+hh(q,7)*2.2,.6,q%2?'#241a26':'#1c141f',{ry:.4});B(x,y+.02,z+.2,2.4,.04,1.2,'#ff5a1a',{e:1});lz(x,z+.8,y+.5,6,'#ff5a1e',.8)}],
 [function(x,z,y){[[-1.2,-.8],[1.2,-.8],[-1.2,.8],[1.2,.8]].forEach(a=>B(x+a[0],y,z+a[1],.2,1,.2,WD2));B(x,y+.9,z,3,.16,2.3,WD);B(x,y+1.06,z-.1,2.3,1.2,1.6,'#6b5a3a');B(x-.4,y+1.06,z+.72,.55,.9,.05,'#2f2418');B(x+.55,y+1.5,z+.72,.45,.4,.05,'#b8ff7a',{e:1});telhado(x,z-.1,y+2.26,2.9,2.1,4,'#4c5a30','#5f7038');lz(x+.55,z+1.2,y+1.6,6,'#a8ff6a',.7);for(var q=0;q<3;q++)B(x+1.7,y+q*.3,z+.3,.4,.07,.08,WD3)},
  function(x,z,y){B(x,y,z,1.3,.8,1.2,'#2a2630');B(x,y+.75,z,1.5,.14,1.4,'#3a3542');B(x,y+.86,z,1.15,.06,1.05,'#8aff5a',{e:1});B(x-.2,y+.9,z+.1,.2,.16,.2,'#c8ff9a',{e:1});B(x+.3,y+.9,z,.09,1,.09,WD3,{rz:-.4});B(x,y,z+.1,1.5,.12,1.4,'#ff8a2a',{e:1});B(x-1.4,y,z+.3,.5,.4,.4,'#5a4c38');B(x-1.4,y+.4,z+.3,.2,.28,.2,'#b84ad0');lz(x,z+.9,y+1,7.5,'#7aff5a',.95)},
  function(x,z,y){[[-1.5,-.4],[-.5,.3],[.6,-.3],[1.6,.4]].forEach((a,q)=>{B(x+a[0],y,z+a[1],.56,.7+hh(q,2)*.3,.2,'#8a8c88',{rz:(hh(q,5)-.5)*.3});B(x+a[0],y+.62,z+a[1],.4,.2,.2,'#9a9c98');B(x+a[0],y,z+a[1]+.5,.6,.1,.8,'#4a3e2e')});seca(x+2.2,z-.5,y,1.2)},
  function(x,z,y){cogu(x-.8,z,y,2.4,'#b84ad0');cogu(x+1,z+.4,y,1.7,'#5ad0c0');cogu(x+.2,z+1,y,1,'#d84a7a')}],
 [function(x,z,y){B(x,y,z,4.4,.25,3,'#c6b78f');B(x,y+.25,z,4,.2,2.7,'#d8caa6');for(var q=0;q<4;q++){var e=-1.6+q*1.07;B(x+e,y+.45,z+1,.4,q===2?1.1:1.9,.4,'#efe5c9');B(x+e,y+.45,z-1,.4,1.9,.4,'#d8caa6')}B(x-.4,y+2.35,z,3.4,.3,2.7,'#e3d7b6');B(x-.7,y+2.65,z,2.5,.3,2.4,'#d8caa6');B(x-.9,y+2.95,z,1.4,.3,2,'#e3d7b6');B(x+.3,y+.45,z,.7,.9,.7,'#a89a78');B(x+.3,y+1.35,z,.4,.4,.4,'#ffd35a',{e:1});lz(x+.3,z+1,y+1.3,6,'#ffd35a',.6)},
  function(x,z,y){B(x-1.2,y,z,.7,2.4,.7,'#d8caa6');B(x+1.2,y,z,.7,1.8,.7,'#cbbc96');B(x-.6,y+2.3,z,1.9,.5,.74,'#e3d7b6');B(x+.3,y,z+1,.8,.4,.6,'#d8caa6',{ry:.5});B(x-1.2,y+2.35,z+.1,.8,.1,.7,'#7a8a3a');B(x-1.5,y+1,z+.36,.12,1.3,.08,'#6f8f4a')},
  function(x,z,y){B(x,y,z,1.4,.5,1.2,'#b5a57e');B(x,y+.5,z,.6,1.1,.5,'#d8caa6');B(x,y+1.5,z,1,.8,.6,'#e3d7b6');B(x,y+2.3,z,.5,.5,.5,'#efe5c9');B(x+.75,y+1.6,z+.1,.7,.24,.24,'#d8caa6',{rz:.8});B(x+1.05,y+2.3,z+.1,.2,.5,.2,'#ffd35a',{e:1});B(x-.6,y+.9,z,.24,1.1,.3,'#cbbc96')},
  function(x,z,y){B(x,y,z,2.4,.5,2.1,'#cbbc96');B(x,y+.44,z,2,.1,1.7,'#6ac0d4');B(x,y+.4,z,.4,1,.4,'#e3d7b6');B(x,y+1.3,z,1,.16,.9,'#d8caa6');B(x,y+1.44,z,.24,.4,.24,'#bff0ff');[[-1,-.8],[1,-.8],[-1,.8],[1,.8]].forEach(a=>B(x+a[0],y+.5,z+a[1],.3,.24,.3,'#efe5c9'))}]];
 // na beira do caminho: baixo, pra nao tapar a briga
 function carroca(x,z){B(x,.35,z,1.5,.12,.9,WD);B(x,.47,z+.42,1.5,.3,.07,WD3);B(x,.47,z-.42,1.5,.3,.07,WD3);B(x-.72,.47,z,.07,.3,.9,WD3);[-.45,.5].forEach(a=>{B(x+a,.05,z+.5,.55,.55,.09,WD2);B(x+a,.2,z+.56,.18,.22,.05,'#8a92a0')});B(x+1.1,.3,z,.9,.07,.07,WD2);B(x-.2,.47,z,.7,.32,.55,'#e2c05a')}
 function barris(x,z){barril(x-.35,z);barril(x+.4,z+.15);caixa(x+.05,z+.75,.5)}
 function placa(x,z){B(x,0,z,.13,1.1,.13,WD2);B(x+.1,.75,z+.06,.85,.28,.08,WD3);B(x-.08,.42,z+.06,.7,.22,.08,WD)}
 function cerca(x,z){for(var q=0;q<4;q++)B(x-1.2+q*.8,0,z,.14,.7,.14,WD2);B(x,.46,z,2.7,.1,.08,WD3);B(x,.22,z,2.7,.1,.08,WD3)}
 function armas(x,z){B(x,.05,z,.1,.9,.06,'#c3ccd6',{rz:.25});B(x-.02,.62,z,.4,.08,.08,'#8a5a2b',{rz:.25});B(x+.5,0,z+.2,.6,.6,.1,'#a8322a',{rx:-.5});B(x+.5,.2,z+.28,.2,.2,.08,'#ffc531',{rx:-.5});B(x-.6,.04,z+.25,.9,.07,.07,WD2,{ry:.4})}
 function ossos(x,z){B(x,.02,z,.36,.3,.34,'#efe6cc');B(x-.09,.14,z+.18,.08,.09,.03,'#2a1c18');B(x+.09,.14,z+.18,.08,.09,.03,'#2a1c18');for(var q=0;q<3;q++)B(x+.5+q*.18,.02,z+.05,.07,.3-q*.05,.4,'#e4d9ba');B(x-.4,.02,z+.3,.5,.08,.08,'#f6efda',{ry:.6})}
 function poco(x,z){B(x,0,z,1.2,.55,1.1,ST[0]);B(x,.5,z,.85,.08,.75,'#2f5f80');[-.5,.5].forEach(a=>B(x+a,.5,z,.12,1,.12,WD2));B(x,1.45,z,1.5,.14,1.1,'#8f2a24');B(x,1.59,z,1,.14,.8,'#a8322a');B(x+.1,.95,z,.24,.24,.24,WD3)}
 function tronco(x,z){B(x,0,z,2,.42,.44,'#6b4629',{ry:.2});B(x-.98,.04,z+.2,.08,.32,.34,'#c99a5b',{ry:.2});B(x+.3,.4,z,.6,.07,.36,'#5b9a40');B(x+.7,.4,z,.16,.16,.16,'#e0566a')}
 function moita(x,z,c,f){B(x,0,z,.9,.5,.7,c);B(x+.3,.2,z+.15,.6,.45,.5,mul(c,1.18));B(x-.25,.35,z,.5,.3,.45,mul(c,1.3));for(var q=0;q<4;q++)B(x-.35+q*.24,.2+hh(q,u)*.4,z+.38,.12,.12,.08,f)}
 function flores(x,z){for(var q=0;q<7;q++){var a=(hh(q,v)-.5)*1.6,b=(hh(u,q+9)-.5)*1.2;B(x+a,0,z+b,.06,.28,.06,'#6aa83e');B(x+a,.26,z+b,.18,.12,.16,['#ffe27a','#f28ab8','#ffffff','#8ad0ff','#ff7a5a'][(q+u)%5])}}
 function vasos(x,z){[[-.4,0,.5],[.2,.2,.38],[.55,-.15,.6]].forEach((a,q)=>{B(x+a[0],0,z+a[1],.42*a[2]*2,a[2],.4*a[2]*2,['#b5703c','#a05f38','#c98a4a'][q]);B(x+a[0],a[2],z+a[1],.24,.12,.24,'#8d4a2c')})}
 function acampa(x,z){fogo(x,z,0);B(x-1.3,0,z-.2,1.1,.36,1.2,'#5a7a4a');B(x-1.3,.36,z-.2,.75,.34,1.2,'#6a8c56');B(x-1.3,.7,z-.2,.34,.26,1.2,'#7a9e62');B(x+.95,0,z+.2,.8,.24,.28,'#6b4629',{ry:-.6})}
 function trilho(x,z){for(var q=0;q<6;q++)B(x-1.5+q*.6,0,z,.16,.05,.9,WD2);B(x,.04,z-.28,3.4,.07,.07,'#8a92a0');B(x,.04,z+.28,3.4,.07,.07,'#8a92a0');B(x+.5,.16,z,.95,.5,.7,'#59616a');B(x+.5,.6,z,.7,.2,.5,r2>.5?'#ffd23f':'#8b8896')}
 function gaiola(x,z){B(x,0,z,1.1,.08,1,'#3a3542');B(x,1.2,z,1.1,.08,1,'#3a3542');for(var q=0;q<5;q++){B(x-.5+q*.25,.08,z+.46,.06,1.14,.06,'#8a92a0');B(x-.5+q*.25,.08,z-.46,.06,1.14,.06,'#59616a')}ossos(x,z-.1)}
 function teia(x,z){B(x,0,z,.05,.9,.05,'#d8dce8',{rz:.7});B(x,0,z,.05,.9,.05,'#d8dce8',{rz:-.7});B(x,.3,z,.7,.04,.04,'#d8dce8');B(x,.55,z,.5,.04,.04,'#d8dce8')}
 var P2=[
  [carroca,ossos,vasos,armas,acampa,placa,(x,z)=>{cacto(x,z,0,.8);cacto(x+.9,z+.3,0,.5)},(x,z)=>{B(x,0,z,1.5,.5,1,'#c9784a');B(x+.3,.5,z,.8,.35,.7,'#e2a066')}],
  [trilho,barris,lampiao0,armas,(x,z)=>cristal(x,z,0,.9,'#6fe0ff'),(x,z)=>cristal(x,z,0,.8,'#ffc85a'),(x,z)=>{B(x,0,z,1.3,.6,1,'#7b7887');B(x+.4,0,z+.5,.6,.35,.5,'#8b8896')},placa],
  [acampa,carroca,poco,cerca,tronco,flores,(x,z)=>moita(x,z,'#3f8534','#e0566a'),(x,z)=>moita(x,z,'#4a7a30','#8ad0ff'),(x,z)=>{cogu(x,z,0,.8,'#d84a3a');cogu(x+.6,z+.3,0,.5,'#d84a3a')},placa,lampiao0],
  [barris,gaiola,armas,ossos,teia,vasos,lampiao0,lampiao0,(x,z)=>{B(x,0,z,1.6,.5,.7,'#443e5a');B(x,.5,z,1.7,.1,.8,'#575172');B(x-.4,.6,z,.12,.3,.12,'#efe5c9');B(x-.4,.9,z,.09,.14,.09,'#ffcf6a',{e:1});B(x+.3,.6,z,.4,.1,.3,'#a8322a')}],
  [acampa,(x,z)=>cristal(x,z,0,1,'#9fe2ff'),(x,z)=>{B(x,0,z,1.2,.35,.9,'#eef7fc');B(x+.2,.3,z,.7,.25,.6,'#ffffff')},barris,placa,(x,z)=>pinho(x,z,0,.7,1),tronco,lampiao0],
  [ossos,armas,(x,z)=>cristal(x,z,0,.9,'#ff6a1a'),(x,z)=>{B(x,0,z,.6,1,.6,'#241a26',{ry:.3});B(x+.6,0,z+.2,.45,.6,.45,'#2f242b',{ry:.7})},gaiola,(x,z)=>{B(x,0,z,1,.3,.8,'#332830');B(x,.28,z,.6,.05,.46,'#ff8a2a',{e:1});lz(x,z,.5,5,'#ff6a1e',.7)}],
  [(x,z)=>cogu(x,z,0,1.1,'#b84ad0'),(x,z)=>{cogu(x,z,0,.9,'#5ad0c0');cogu(x+.6,z+.4,0,.6,'#5ad0c0')},tronco,ossos,(x,z)=>moita(x,z,'#4c6030','#b8ff7a'),lampiao0,(x,z)=>seca(x,z,0,.9),(x,z)=>{for(var q=0;q<6;q++)B(x+(hh(q,u)-.5)*1.2,0,z+(hh(v,q)-.5),.06,.7+hh(q,q)*.5,.06,'#8a9a4a'),B(x+(hh(q,u)-.5)*1.2,.7,z+(hh(v,q)-.5),.12,.26,.12,'#6b4a2c')}],
  [vasos,(x,z)=>pilar(x,z,0,.8,.2),armas,(x,z)=>{B(x,0,z,1.8,.5,.6,'#d8caa6',{ry:.3});B(x+.6,0,z+.7,.6,.35,.5,'#c6b78f')},(x,z)=>moita(x,z,'#7a8a3a','#ffd35a'),flores,poco,acampa,lampiao0]];
 function lampiao0(x,z){lampiao(x,z,0)}
 function livre(a,b,w,d,o){for(var j=b;j<b+d;j++)for(var i=a;i<a+w;i++){if(i<1||j<4||i>=W-1||j>=H-3)return 0;if(US[j*W+i])return 0;if(o){if(!op(i,j))return 0}else if(op(i,j))return 0}return 1}
 function marca(a,b,w,d){for(var j=b;j<b+d;j++)for(var i=a;i<a+w;i++)US[j*W+i]=1}
 (function(){var k0=0;for(var b=5;b<H-8;b+=5)for(var a=1;a<W-6;a+=5){var x=a+(hh(a,b)*4|0),z=b+(hh(b,a)*3|0),r=hh(a+7,b+3);
   if(r<.55&&livre(x,z,5,5,0)){var hm=9;for(var j=1;j<4;j++)for(var i=0;i<5;i++)hm=Math.min(hm,ht(x+i,z+j));if(hm>.7&&hm<9){marca(x,z,5,5);CN[(z+2)*W+x+2]=[G[th][(hh(a+1,b+9)*97|0)%G[th].length],x+2.5,z+2.6,hm-.05]}}
   else if(r>.42&&livre(x,z,3,2,1)&&z<H-16){var pe=0;for(i=-1;i<4;i++)if(!op(x+i,z-1)||!op(x+i,z+2))pe=1;if(!op(x-1,z)||!op(x+3,z)||!op(x-1,z+1)||!op(x+3,z+1))pe=1;if(pe||hh(a+2,b+5)<.3){marca(x,z,3,2);CN[z*W+x+1]=[P2[th][(hh(a+4,b+2)*89+k0++|0)%P2[th].length],x+1.5,z+.8,0]}}}})();
 var cp=[['#2f6b2c','#3f8534','#58a042'],['#285a30','#357440','#4c9150'],['#4a6b22','#648a2e','#86a93e'],['#3a7a3a','#57994a','#79b85c']];
 for(var v0=0;v0<H;v0+=CHR)for(var u0=0;u0<W;u0+=40){cur=chunk(v0,u0);for(v=v0;v<Math.min(H,v0+CHR);v++)for(u=u0;u<Math.min(W,u0+40);u++){var cn=CN[v*W+u],us=US[v*W+u];if(cn)cn[0](cn[1],cn[2],cn[3]);var r=hh(u+31,v+17),r2=hh(v+3,u+91),x=u+.5,z=v+.5;
  if(!op(u,v)){var h=ht(u,v),hs=ht(u,v+1),he=ht(u+1,v),hw=ht(u-1,v),bl=hs<h||he<h||hw<h;var c=Z.t[(hh(u,v+5)*3)|0];c=mul(c,([.8,.92,.94,.95,.93,1,.95,.84][th])*(.95+h*.04+r*.05));cur.push([x,h,z,.5,.001,.5,c,0,8,null]);
   // lado de frente em blocos empilhados; lado leste so pra sombra
   if(hs<h){for(var y=h;y>hs+.01;){var lh=th===2||th===4||th===6?(y===h?.3:.7):.5,y1=Math.max(hs,y-lh),n=y===h?0:1+Math.min(2,((h-y)*.9+hh(u*3,Math.round(y*4)+v)*1.3)|0),cs=Z.s[n];cs=mul(cs,.92+hh(u+Math.round(y*7),v)*.16);cur.push([x,(y+y1)/2,v+1-.02,.5,(y-y1)/2,.02,cs,0,32,null]);y=y1}
    var wide=h-hs;if(op(u,v+1)&&wide>.9){
     if(th===3&&u%6===2){B(x,h*.3,v+1.02,.5,.8,.05,['#a8322a','#3a5fa8','#7a3a8a'][(u/6|0)%3]);B(x,h*.3+.3,v+1.05,.2,.24,.03,'#ffc531',{e:0});B(x,h*.3+.78,v+1.04,.66,.08,.08,'#6b4629')}
     if(th===5&&hh(u,3)>.8){B(x,0,v+1.0,.4,h,.06,'#ff6a1a',{e:1});B(x+.05,0,v+1.02,.16,h*.9,.06,'#ffd35a',{e:1});lz(x,v+1.2,.9,6,'#ff7a2a',.6)}
     if(th===5&&r>.86)B(x-.2,h*.45,v+1.0,.5,.12,.05,'#ff7a2a',{e:1});
     if(th===4&&r<.55)for(i=0;i<3;i++){var ih=.25+hh(u+i,v)*.5;B(u+.2+i*.3,h-.12-ih,v+1.03,.12,ih,.1,'#d8f3ff',{e:0})}
     if(th===6&&r<.4){B(x-.2,h*.25,v+1.02,.1,h*.7,.05,'#6f9a45');B(x+.15,h*.45,v+1.02,.09,h*.5,.05,'#84b052')}
     if(th===7&&u%5===0){B(x,0,v+1.06,.62,h-.1,.2,'#e6dabc');B(x,h-.22,v+1.08,.86,.24,.28,'#f3ead2');B(x,0,v+1.08,.8,.2,.26,'#c6b78f')}
     if(th===7&&r>.75)B(x+.25,h*.3,v+1.02,.3,h*.65,.05,'#6f8f4a');
     if(th===1&&r>.83){B(x,h*.35,v+1.0,.22,.2,.06,r2>.6?'#ffd23f':r2>.3?'#6fe0ff':'#ff6a5a',{e:1});if(r>.93)lz(x,v+1.2,h*.35+.1,4.6,r2>.6?'#ffd23f':r2>.3?'#6fe0ff':'#ff6a5a',.7);B(x-.25,h*.55,v+1.0,.14,.13,.05,r2>.6?'#ffe27a':r2>.3?'#bff3ff':'#ff9a8a',{e:1})}
     if(th===0&&r>.9){B(x,h*.35,v+1.0,.34,.3,.05,'#e8dcc0');B(x-.07,h*.35+.12,v+1.03,.07,.08,.03,'#3a2620');B(x+.08,h*.35+.12,v+1.03,.07,.08,.03,'#3a2620')}
     if((th===3?u%8===5:u%19===11)&&(th===3||th===7||th===1)){B(x,h*.42,v+1.1,.12,.5,.12,'#6b4222');B(x,h*.42-.02,v+1.05,.24,.1,.2,'#4a4f58');LI.push([x,v+1.1-(h*.42+.5)*.9,v+1.3,h*.42+.5])}}}
   if(ch)[[he,1,0,2],[hw,-1,0,1],[ht(u,v-1),0,-1,16]].forEach((s,k)=>{for(var y=h,n1=0;y>s[0]+.01;n1++){var y1=Math.max(s[0],y-(n1?.7:.35)),cs=mul(Z.s[n1?1+Math.min(2,((h-y)*.6+hh(u*3+k,Math.round(y*4)+v)*1.3)|0):0],.9+hh(u+Math.round(y*7),v+k)*.18);cur.push(s[1]?[x+s[1]*.48,(y+y1)/2,z,.02,(y-y1)/2,.5,cs,0,s[3],null]:[x,(y+y1)/2,v+.02,.5,(y-y1)/2,.02,cs,0,16,null]);y=y1}});else if(he<h)cur.push([u+1-.02,(h+he)/2,z,.02,(h-he)/2,.5,c,0,2,null]);
   // em cima do paredao
   var dn2=v>1&&!op(u,v-1)&&!op(u,v-2);
   if(!us&&(dn2||v<2)){if(th===2){if((u+v)%2===0&&r<.62)arvore(x+(r2-.5)*.6,z+(r-.3)*.4,h,.95+r2*.55,cp[(r2*4)|0],r2);else if(r>.9)B(x,h,z,.4,.25,.35,'#e0566a')}
    else if(th===4&&r<.12)pinho(x,z,h,1+r2*.5,1);else if(th===6){if(r<.07)seca(x,z,h,1.1+r2*.5);else if(r<.2)arvore(x,z,h-.3,.7+r2*.3,['#3a4a24','#4c6030','#66803e'],0);else if(r>.95)cogu(x,z,h,.9,r2>.5?'#b84ad0':'#5ad0c0')}
    else if(th===0){if(r<.045)cacto(x,z,h,.9+r2*.5);else if(r>.97){B(x,h,z,.7,.5,.6,'#c9784a');B(x+.2,h+.4,z,.4,.4,.4,'#e2a066')}}
    else if(th===5){if(r<.05)cristal(x,z,h,1,'#ff6a1a');else if(r<.12)B(x,h,z,.5,.6+r2*.9,.5,'#2f242b',{ry:r2});else if(r>.93)cur.push([x,h+.01,z,.42,.012,.4,0xff7a2a,255,8,null])}
    else if(th===1){if(r<.05)cristal(x,z,h,.8+r2*.5,r2>.5?'#6fe0ff':'#c98aff');else if(r>.94)B(x,h,z,.7,.4+r2*.4,.6,'#5d5a69',{ry:r2})}
    else if(th===3){if(r<.03){B(x,h,z,.5,.9,.5,'#38334b');B(x,h+.9,z,.34,.3,.34,'#8a5cff',{e:1}),lz(x,z,h+1,6,'#8a5cff',.8)}else if(r>.96)B(x,h,z,.8,.3,.6,'#443e5a')}
    else if(th===7){if(r<.05)pilar(x,z,h,1,r2);else if(r<.1)arvore(x,z,h,.7,['#7a8a3a','#93a24a','#b0bb62'],0);else if(r>.95)B(x,h,z,.8,.35,.5,'#b5a57e',{ry:r2})}}}
  else{ // chao: miudezas
   var fre=!us&&op(u,v-1)&&op(u,v+1)&&op(u-1,v)&&op(u+1,v);
   if(fre&&r>.991){if(th===0)r2>.5?cacto(x,z,0,.65):(B(x,0,z,.5,.22,.36,'#efe3c4'),B(x+.25,.05,z+.05,.24,.26,.26,'#efe3c4'));else if(th===1)r2>.5?cristal(x,z,0,.5,'#6fe0ff'):B(x,0,z,.8,.45,.7,'#7b7887',{ry:r2});else if(th===2){B(x,0,z,.6,.4,.6,'#6b4629');B(x,.4,z,.5,.04,.5,'#c99a5b')}else if(th===3)r2>.5?barril(x,z):caixa(x,z,.65);else if(th===4)cristal(x,z,0,.55,'#9fe2ff');else if(th===5)B(x,0,z,.6,.6,.5,'#2f242b',{ry:r2});else if(th===6)cogu(x,z,0,.7,'#b84ad0');else pilar(x,z,0,.62,r2*.5)}
   else if(r>.865&&fre){var a=r2*.6-.3;if(th===2){B(x+a,0,z,.07,.3,.07,'#7fc04a');B(x+a+.12,0,z+.1,.07,.22,.07,'#6aa83e');B(x+a-.1,0,z+.05,.07,.25,.07,'#8fce58');if(r>.97)B(x+a,.3,z,.16,.12,.14,['#ffe27a','#f28ab8','#ffffff','#8ad0ff'][r2*4|0])}else if(th===6){B(x+a,0,z,.06,.42,.06,'#8a9a4a');B(x+a+.1,0,z,.06,.34,.06,'#75863e')}else if(th===7){B(x+a,0,z,.3,.12,.24,'#b5a57e');if(r>.96)B(x+a+.2,0,z+.1,.07,.26,.07,'#8f9f56')}else B(x+a,0,z+a,.22+r2*.14,.12+r2*.08,.2,Z.s[1+(r2*3|0)])}}}}
 if(th===5)for(v=2;v<H-2;v+=4)for(u=0;u<W-3;u+=4){var ln=0,lx=0,ly=0;for(i=0;i<16;i++){var a5=u+i%4,b5=v+(i>>2);if(op(a5,b5)&&Math.abs(Math.sin(a5*.55+Math.sin(b5*.4+m.id)*2)+Math.cos(b5*.5+m.id))<.09){ln++;lx+=a5+.5;ly+=b5+.5}}if(ln)lz(lx/ln,ly/ln,.25,4.6+ln*.7,'#ff6a1e',.42+ln*.07)}
 var out=[];CK.forEach(c=>{for(var k=0;k<c.q.length;k+=2600){var Q=c.q.slice(k,k+2600),G=C.geo(Q.length);G.tx=16;Q.forEach(b=>C.box(G,b[9]||I3,b[0],b[1],b[2],[b[3],b[4],b[5]],b[6],b[7],0,null,b[8]));out.push(C.upW(G,{y0:c.y0,y1:c.y0+CHR,x0:c.x0,x1:c.x0+40,gel:th===4,nq:Q.length}))}});
 return{ck:out,li:LI,lz:LZ,h:(x,y)=>{x|=0;y|=0;return x<0||y<0||x>=W||y>=H?0:HT[y*W+x]},op:(a,b)=>op(a|0,b|0)}}
R.CENARIO={build};
})(typeof window!=='undefined'?window:globalThis);
