// ---------------------------------------------------------------------------
// ASTROS: o que so aparece na historia. O sol com cara, o Eclipse, os cristais,
// as montanhas do fundo e a nuvem. Mesma receita dos bonecos (voxel fino).
//   sol: cara 0 feliz 1 dormindo 2 apavorado 3 doendo 4 rindo 5 apagado
//   eclipse: cara 0 sorrindo 1 olho fechado 2 boca aberta 3 raiva
// ---------------------------------------------------------------------------
(function(R){'use strict';
var G=R.RIG,F=R.FINO,MO=R.MODELOS,Mk=G.Mk,hx=G.hex,hs=F.hs,ru=F.ru,sin=Math.sin,cos=Math.cos,abs=Math.abs,max=Math.max,min=Math.min,floor=Math.floor,sqrt=Math.sqrt,PI=Math.PI,at2=Math.atan2;
var cl=x=>x<0?0:x>1?1:x,LZ=4;
// escolhe a cor da rampa com pontilhado
function deg(P,t,x,y,z){var n=P.length-1,q=cl(t)*n+((floor(x)+floor(y)+floor(z)&1)?.22:-.22)+(hs(floor(x),floor(y),floor(z))-.5)*.3;return P[max(0,min(n,Math.round(q)))]}
var SO=['#fff8cf','#ffeea0','#ffdf66','#ffcf3f','#ffb92c','#ff9d22','#f47d1c'].map(hx),RA=['#ffd84a','#ffb52e','#ff8c2a','#f0661c'].map(hx);
function elipse(x,y,a,b){return x*x/(a*a)+y*y/(b*b)<1}
// mord = quantas mordidas ja levou (0 a 3)
var BT=[[.8,.2,.4],[.52,-.66,.42],[.24,.8,.4]];
MO.cinesol=function(o){var m=new Mk(),r=.8,Y=1.2,MB=BT.slice(0,+o.mord||0);function mor(x,y){var a=9;for(var i=0;i<MB.length;i++){var q=MB[i],dx=x-q[0],dy=y-q[1],d=sqrt(dx*dx+dy*dy)-q[2]*(1+.09*abs(sin(at2(dy,dx)*5+i)));a=min(a,d)}return a}m.bn('corpo',null,0,0,0);m.bn('raio','corpo',0,Y,0);m.st='jump';m.s=1;m.yaw=0;m.evoOk=1;m.A={h:'corpo',t:'corpo',hw:1,hz:0,top:2,ey:Y,sh:2,tw:1,td:1,hc:'#ffb92c'};
 for(var i=0;i<14;i++){var a=i/14*PI*2,big=i%2===0,l=big?.44:.27,w=big?.36:.26,d=r+.07+l/2;if(mor(cos(a)*(r+.05),sin(a)*(r+.05))<.06)continue;m.po('raio',cos(a)*d,sin(a)*d,-.03,w,l,.2,big?'#ffb52e':'#ff8c2a',[[-.5,-.5],[.5,-.5],[0,.5]],{m:'luz',rz:a-PI/2,c2:big?'#ff8c2a':'#e85c18'})}
 m.es('corpo',[-r-.03,r+.03,Y-r-.03,Y+r+.03,-r*.8,r*.8],function(x,y,z,s){y-=Y;var q=x*x+y*y+z*z/.6;if(q>r*r)return null;var mr=MB.length?mor(x,y):9;if(mr<0)return null;if(mr<.035)return['#a8420e','luz',0];if(mr<.1)return[z>.1?'#fffbe6':'#ffe9a0','luz',0];var n=1/r,t=.5-(-x*.42*n+y*.62*n)*.62+(1-z/(r*.78))*.18-(ru(x*5+3,y*5,z*5)-.5)*.16;return[deg(SO,t,x/s,y/s,z/s),'luz',0]},{c:'#ffcf3f'});
 m.face={n:'corpo',x:0,y:Y,w:1.36,h:1.2,mats:['luz'],o:'nada',b:'nada',sb:0,mt:LZ,pinta:function(x,y,e){var q=caraS(x,y-Y,e);return q?[q,LZ]:null}};
 return m};
function caraS(x,y,e){var ax=abs(x),K='#4a1c0c',ex=ax-.3,ey=y-.08,v;
  if(e===1){if(ax>.17&&ax<.43&&abs(ey+.03-ex*ex*2.2)<.028)return K;if(ax<.09&&abs(y+.24)<.024)return K}
  else if(e===0||e===4){v=ey-(.07-ex*ex*5.5);if(ax>.17&&ax<.43&&abs(v)<.036)return K;if(e===4){if(ax<.24&&y<-.13&&y>-.13-sqrt(max(0,1-x*x/.0576))*.26)return y>-.17?'#fff8ea':y<-.29&&ax<.13?'#ff8a7a':'#7a2018'}else if(ax<.24&&abs(y+.25-x*x*1.9)<.032)return K}
  else if(e===2){if(elipse(ex,ey,.125,.165)){if(elipse(ax*(x<0?-1:1)-(x<0?-.3:.3)+.045,ey-.06,.045,.055))return'#ffffff';return elipse(ex,ey,.125,.165)&&!elipse(ex,ey,.1,.14)?'#7a3410':'#35110a'}if(elipse(x,y+.3,.1,.12))return y>-.3?'#5a1410':'#c8483c';if(ax>.16&&ax<.42&&abs(ey-.25-ax*-.22+.07)<.024)return K}
  else if(e===3){v=abs(ey)-abs(.12-abs(ex))*0;if(ax>.18&&ax<.42&&abs(abs(ey)-(ax-.18)*.45)<.032)return K;if(ax<.2&&abs(y+.27+(((x*14)%2+2)%2<1?.018:-.018))<.03)return K}
  else if(ax>.18&&ax<.42&&min(abs(ex-ey),abs(ex+ey))<.03&&abs(ey)<.13)return K;
  if(e!==5&&elipse(ax-.52,y+.13,.11,.065))return'#ff8a5a';
  if(e===2&&elipse(x+.58,y-.3,.045,.09))return'#9fe4ff';return null}
function caraE(x,y,e){var ax=abs(x),ex=ax-.31,ey=y-.13,u,v,top;
  if(e===1){if(abs(ex)<.17&&abs(ey+ex*.35)<.022)return['#ff5a6a',LZ];}
  else{u=ex*.92-ey*.38;v=ex*.38+ey*.92;top=.085-ex*-.3;if(abs(ex)<.2&&ey<.1+ex*.42&&ey>-.13+ex*ex*2.4){if(elipse(ex-(-.01),ey+.015,.035,.09))return['#2a0010',LZ];if(elipse(ex,ey+.01,.11,.1))return['#ffd9a0',LZ];return[e===3?'#ff1a3a':'#ff3b4e',LZ]}if(abs(ex)<.24&&abs(ey-.12-ex*.42)<.03)return'#0d0518'}
  // boca: sorriso cheio de dente, ou aberta pra morder
  var bw=e===2?.5:.46,b0=e===2?-.06:-.17+x*x*.5,b1=e===2?-.06-.56*sqrt(max(0,1-x*x/(bw*bw))):b0-.17*sqrt(max(0,1-x*x/(bw*bw)));if(ax<bw&&y<b0&&y>b1){var c=((x*(e===2?6.2:8.5))%1+1)%1,d=abs(c-.5)*2,h=e===2?.17:.1;if(y>b0-h*(1-d))return'#fff6e8';if(y<b1+h*(1-d)*.95)return'#efe2cf';return e===2?(y<-.4&&elipse(x,y+.56,.26,.14)?'#d8485a':'#4a0a1e'):'#2a0614'}
  if(ax<bw+.03&&y<b0+.03&&y>b1-.035)return'#0d0518';return null}
// a forma de verdade: a casca rachou. garra enorme, chifre, coroa em cacos boiando
// e o pedaco de sol que ele engoliu ainda aceso dentro do peito, atras dos dentes
MO.eclip=function(o){var m=new Mk(),HB=['#6a3fa8','#4d2a86','#371d66','#25134a','#170b30','#0d061d'].map(hx),FO=['#fffbe0','#ffe27a','#ffb02e','#ff7a1f','#d8401a'].map(hx),VI='#b45cff',i,s;
 m.st='claw';m.s=1.15;m.yaw=.3;m.evoOk=1;m.fly=.42;m.A={h:'head',t:'torso',hw:.55,hz:0,top:.95,ey:.4,sh:.8,tw:1.2,td:.8,hc:'#25134a'};
 m.bn('hip','root',0,.95,0);m.bn('torso','hip',0,.08,0);m.bn('head','torso',0,1.02,.2);m.bn('jaw','head',0,.12,.1);m.bn('halo','head',0,1.24,-.1);m.bn('tail','hip',0,-.02,-.05);m.bn('tail2','tail',0,-.5,-.12);
 var rach=(x,y,z,k)=>abs(ru(x*3.1+k,y*3.1,z*3.1)-.5)<.022,
  pele=(x,y,z,s,t,k)=>rach(x,y,z,k)?[deg(FO,.35+hs(floor(x/s),floor(y/s),k)*.4,x/s,y/s,z/s),'luz',0]:[deg(HB,t-(ru(x*5+k,y*5,z*5)-.5)*.42,x/s,y/s,z/s),'pele',0];
 // tronco em V com a boca do peito aberta
 m.es('torso',[-.82,.82,-.1,1.08,-.5,.56],function(x,y,z,s){var k=cl((y+.1)/1.1),w=.25+k*.5-(y>.86?(y-.86)*1.5:0),d=.22+k*.2-(y>.86?(y-.86)*.8:0);if(w<.05)return null;var q=Math.pow(abs(x)/w,2.5)+Math.pow(abs(z)/d,2.5);if(q>1)return null;var ex=x/.36,ey=(y-.52)/.32,r=ex*ex+ey*ey;if(z>.02&&r<1)return null;if(z>0&&r<1.22)return['#0a0416','pele',0];return pele(x,y,z,s,.72-(1-k)*.35+x*.1+z*.3,1)},{c:'#371d66'});
 // sol engolido
 m.es('torso',[-.3,.3,.24,.8,-.16,.3],function(x,y,z,s){y-=.52;var r=sqrt(x*x+y*y+(z-.04)*(z-.04));return r<.255+.02*sin(at2(y,x)*7)?[deg(FO,(r>.2?.6:.12)-(z-.04)*.6-(ru(x*9,y*9,z*9)-.5)*.5+.1,x/s,y/s,z/s),'luz',0]:null},{c:'#ffb02e'});
 for(i=0;i<9;i++){var u=(i-4)/4.6,up=.52+sqrt(1-u*u)*.3,dn=.52-sqrt(1-u*u)*.3;m.po('torso',u*.36,up-.05,.40-abs(u)*.06,.085,.17+(i&1)*.06,.09,'#fff4e2',[[-.5,.5],[.5,.5],[0,-.5]],{m:'osso',c2:'#d8c4a8'});if(i>0&&i<8)m.po('torso',u*.36+.04,dn+.04,.38-abs(u)*.06,.08,.15+(i%3===0)*.06,.09,'#efe2cf',[[-.5,-.5],[.5,-.5],[0,.5]],{m:'osso',c2:'#c8b498'})}
 // ombro com espinho
 [-1,1].forEach(function(s,j){var h=s<0?'L':'R',A='arm'+h,B='fore'+h,q;m.bn(A,'torso',s*.72,.82,0);m.bn(B,A,s*.2,-.56,.02);
  m.es(A,[-.34,.34,-.64,.34,-.32,.32],function(x,y,z,s2){var c=y<0?s*.2*(-y/.56):0,r=y>0?sqrt(max(0,.09-y*y*.8)):.27-(-y)*.13,d=sqrt((x-c)*(x-c)+z*z);return d<r?pele(x,y,z,s2,.6+x*.2+z*.3+y*.2,3+j):null},{c:'#371d66'});
  for(q=0;q<3;q++)m.po(A,s*(.12+q*.09),.3-q*.12,-.04+q*.02,.16,.42-q*.07,.14,'#7a2ee0',[[-.5,-.5],[.5,-.5],[.3*s,.5]],{m:'luz',c2:'#e0a8ff',rz:-s*(.35+q*.35)});
  m.es(B,[-.36,.36,-.74,.2,-.34,.4],function(x,y,z,s2){var k=cl((.12-y)/.7),r=.19+.13*sin(cl(k*1.15)*PI)+k*.05,d=sqrt(x*x+(z-.02)*(z-.02));if(y<-.52){r=.24-(-.52-y)*.6}return d<r?(abs(y+.36)<s2*.8||abs(y+.12)<s2*.8)&&d>r-s2*2?[hx(VI),'luz',0]:pele(x,y,z,s2,.55+x*.2+z*.35,5+j):null},{c:'#25134a'});
  // garras
  for(q=0;q<4;q++){var a=(q-1.5)*.42;m.po(B,sin(a)*.24,-.86-cos(a)*.06,.1+abs(q-1.5)*-.05,.12,.42,.12,'#efe2ff',[[-.5,.5],[.5,.5],[.1,-.5]],{m:'osso',rz:a*.7,c2:'#a86aff'})}m.po(B,-s*.24,-.66,.16,.11,.3,.11,'#efe2ff',[[-.5,.5],[.5,.5],[0,-.5]],{m:'osso',rz:-s*.6,c2:'#a86aff'});
  // asa de fogo preto
  var W='wing'+h,W2='wing2'+h;m.bn(W,'torso',s*.3,.7,-.34);m.bn(W2,W,s*.62,.3,-.08);
  [[.5,.36,1.0,.34,.5],[.62,.02,.86,.3,1.0],[.5,-.28,.66,.26,1.5]].forEach(function(p,z){m.po(W,s*p[0]*.62,p[1]*.8,-.04*z,p[3],p[2],.09,'#1c0c38',[[-.5,-.5],[.3,-.5],[.5,0],[.05,.5],[-.3,.05]],{m:'pele',rz:-s*p[4],c2:'#5a2a9a'});m.po(W,s*p[0]*.72,p[1]*.8+.03,-.04*z-.05,p[3]*.7,p[2]*1.14,.05,'#8a3cf0',[[-.5,-.5],[.5,-.5],[0,.5]],{m:'luz',rz:-s*p[4],c2:'#e6b0ff'})});
  [[.34,.34,1.05,.3,.35],[.44,.02,.9,.26,.85]].forEach(function(p,z){m.po(W2,s*p[0],p[1],-.03*z,p[3],p[2],.08,'#1c0c38',[[-.5,-.5],[.4,-.5],[.5,0],[0,.5],[-.3,0]],{m:'pele',rz:-s*p[4],c2:'#6a32b0'});m.po(W2,s*(p[0]+.06),p[1]+.04,-.03*z-.05,p[3]*.6,p[2]*1.16,.05,'#a04cff',[[-.5,-.5],[.5,-.5],[0,.5]],{m:'luz',rz:-s*p[4],c2:'#f0c8ff'})})});
 // cabeca: a mesma cara de antes, com raiva e a casca quebrada em cima
 m.es('head',[-.66,.66,-.24,1.08,-.64,.66],function(x,y,z,s){var Y=y-.42,r=sqrt(x*x+Y*Y+z*z);if(r>.63)return null;if(Y>.36+(ru(x*6+2,z*6,1)-.5)*.26)return r<.5?[deg(FO,.3+r*.9,x/s,y/s,z/s),'luz',0]:null;if(z>.12&&Y<.34)return[deg(HB,.5+x*.2+Y*.5-(ru(x*5+9,y*5,z*5)-.5)*.35,x/s,y/s,z/s),'pele',0];return pele(x,y,z,s,.62+x*.2+Y*.4+z*.2,9)},{c:'#25134a'});
 [-1,1].forEach(function(s){m.tu('head',[[s*.42,.7,-.05,.15],[s*.74,.9,-.07,.13],[s*.9,1.2,.0,.1],[s*.78,1.52,.12,.06],[s*.64,1.68,.24,.02]],'#2a1450',{m:'pele'});m.el('head',s*.64,1.68,.24,.1,.16,.1,'#e0a0ff',{m:'luz'});for(var q=0;q<3;q++)m.ar('head',s*(.6+q*.12),.8+q*.18,-.05+q*.02,.25-q*.03,.05,.25-q*.03,'#b45cff',.05,{m:'luz',rz:-s*(.9-q*.4)})});
 // coroa em cacos
 for(i=0;i<6;i++){var a=i/6*PI*2;m.po('halo',sin(a)*.62,(i%2)*.09,cos(a)*.62,.26,.36,.07,'#f2b632',[[-.5,-.5],[.5,-.5],[.5,0],[.1,.5],[-.2,.05]],{m:'ouro',ry:a,rz:(hs(i,2,1)-.5)*.7,c2:'#ffe08a'});m.el('halo',sin(a)*.62,(i%2)*.09+.02,cos(a)*.66,.09,.09,.07,i%2?'#ff3b6a':'#8a5cff',{m:'luz'})}
 // rabo de fumaca
 m.es('tail',[-.34,.34,-.62,.2,-.36,.34],function(x,y,z,s){var k=cl((.16-y)/.76),c=sin(k*3)*.06,r=.28-k*.07;return (x-c)*(x-c)+z*z<r*r?pele(x,y,z,s,.5+x*.3,12):null},{c:'#25134a'});
 m.es('tail2',[-.36,.36,-.72,.12,-.36,.3],function(x,y,z,s){var k=cl((.1-y)/.8),c=.06+sin(k*4+.5)*.14,r=.22*(1-k*.92);return (x-c)*(x-c)+(z+k*.1)*(z+k*.1)<r*r?k>.7?[hx(k>.86?'#e0a8ff':VI),'luz',0]:pele(x,y,z,s,.5-k*.2,14):null},{c:'#170b30'});
 for(i=0;i<5;i++)m.po('tail',(i-2)*.13,-.05,.18-abs(i-2)*.08,.15,.5-abs(i-2)*.07,.06,'#1c0c38',[[-.5,.5],[.5,.5],[.15,-.5]],{m:'pano',rz:(i-2)*.16,c2:'#6a32b0'});
 m.face={n:'head',x:0,y:.38,w:1.2,h:1.0,mats:['pele'],o:'nada',b:'nada',sb:0,pinta:function(x,y,e){return caraE(x/.8,(y-.4)/.8,e===0?3:e)}};
 return m};
var EC=['#5a3a86','#472c70','#36205a','#291747','#1e1036','#150a28'].map(hx);
MO.cineecl=function(o){var m=new Mk(),r=.8,Y=1.05;m.bn('corpo',null,0,0,0);m.bn('raio','corpo',0,Y,0);m.st='jump';m.s=1;m.yaw=0;m.evoOk=1;m.A={h:'corpo',t:'corpo',hw:1,hz:0,top:2,ey:Y,sh:2,tw:1,td:1,hc:'#2a1747'};
 for(var i=0;i<18;i++){var a=i/18*PI*2,l=.2+hs(i,3,9)*.24,d=r+l/2+.02;m.po('raio',cos(a)*d,sin(a)*d,-.06,.24,l,.18,i%3?'#7a2ee0':'#b45cff',[[-.5,-.5],[.5,-.5],[.22,.5]],{m:'luz',rz:a-PI/2,c2:'#3a1478'})}
 m.es('corpo',[-r-.03,r+.03,Y-r-.03,Y+r+.03,-r,r],function(x,y,z,s){y-=Y;var q=x*x+y*y+z*z;if(q>r*r)return null;var t=.55-(-x*.45+y*.6)/r*.6-(ru(x*4+3,y*4,z*4)-.5)*.5;return[deg(EC,t,x/s,y/s,z/s),'pele',0]},{c:'#2a1747'});
 // coroa torta
 m.ar('corpo',.1,Y+.74,0,.92,.16,.92,'#c98a1e',.24,{m:'ouro',rz:-.14});for(i=0;i<8;i++){a=i/8*PI*2+.39;var X=.1+sin(a)*.4,Z=cos(a)*.4,yy=Y+.86-X*.14;m.po('corpo',X,yy+.06,Z,.2,.32,.07,'#f2b632',[[-.5,-.5],[.5,-.5],[0,.5]],{m:'ouro',ry:a});m.el('corpo',X,yy+.24,Z,.09,.09,.09,i%2?'#ff3b6a':'#8a5cff',{m:'luz'})}
 m.face={n:'corpo',x:0,y:Y,w:1.44,h:1.3,mats:['pele'],o:'nada',b:'nada',sb:0,pinta:function(x,y,e){return caraE(x,y-Y,e)}};
 return m};
// cristal: prisma de 6 lados com duas pontas. cor em c
MO.cinecri=function(o){var m=new Mk(),c=o.c||'#ffc531',b=hx(c),P=[G.mix(b,0xffffff,.82),G.mix(b,0xffffff,.45),b,G.mul(b,.74),G.mul(b,.5)],r=.42;m.bn('corpo',null,0,0,0);m.st='jump';m.s=1;m.yaw=0;m.evoOk=1;m.A={h:'corpo',t:'corpo',hw:1,hz:0,top:2,ey:1,sh:2,tw:1,td:1,hc:c};
 function per(y){return y<.55?.16+y/.55*.84:y>1.35?max(0,(2.1-y)/.75):1}
 m.es('corpo',[-r-.02,r+.02,0,2.1,-r-.02,r+.02],function(x,y,z,s){var a=at2(x,z)+PI/6,k=PI/3,i=floor(a/k),f=a-i*k-k/2,d=sqrt(x*x+z*z)*cos(f)/cos(PI/6),R0=per(y)*r;if(d>R0)return null;var e=abs(f)>k/2-s*1.1/max(.05,R0),fa=((i%6)+6)%6,t=[1.4,2,3,3.6,2.7,1.8][fa]+(y>1.35?-.7:y<.55?.7:0)+(hs(floor(x/s),floor(y/s),floor(z/s))-.5)*.5;if(e||abs(y-1.35)<s||abs(y-.55)<s*.8)t=.35;return[P[max(0,min(4,Math.round(t)))],'luz',0]},{c:c});
 // lascas em volta do pe
 [[-.42,.32,.1,.5,.4],[.44,.28,-.05,-.45,.34],[.1,.2,.4,.1,.26]].forEach(function(q){m.ca('corpo',q[0],q[1],q[2],.17,q[4],.17,G.mix(b,0xffffff,.2),{m:'luz',rz:q[3],k:.3})});
 return m};
// cordilheira do fundo, com neve em cima
MO.cineserra=function(o){var m=new Mk(),sd=+o.sd||1,Q=[],i,A=['#8b86ac','#767199','#625d86','#504b72'].map(hx),V=['#5f8f5a','#4f7d50','#416b48'].map(hx),N=['#ffffff','#e8f1fb','#c8daf0'].map(hx);m.bn('corpo',null,0,0,0);m.st='jump';m.s=1;m.yaw=0;m.evoOk=1;m.A={h:'corpo',t:'corpo',hw:1,hz:0,top:2,ey:1,sh:2,tw:1,td:1,hc:'#887'};
 for(i=0;i<7;i++)Q.push([-1.25+i*.42+(hs(i,sd,1)-.5)*.2,(hs(i,sd,2)-.5)*.3,.45+hs(i,sd,3)*.72,.42+hs(i,sd,4)*.24]);
 function alt(x,z){var h=0;for(var k=0;k<7;k++){var q=Q[k],d=sqrt((x-q[0])*(x-q[0])+(z-q[1])*(z-q[1])*1.6)/q[3];h=max(h,q[2]*(1-d))}return h+(ru(x*7+9,z*7+9,sd)-.5)*.16}
 m.es('corpo',[-1.5,1.5,0,1.25,-.5,.5],function(x,y,z,s){var h=alt(x,z);if(y>h)return null;var l=(alt(x+s*2,z)-alt(x-s*2,z))/(s*4),n=hs(floor(x/s),floor(y/s),floor(z/s)),t=.5+l*.5+(n-.5)*.3,sn=y>.62+(ru(x*9,z*9,5)-.5)*.3;if(sn)return[deg(N,.1+t*.7,x/s,y/s,z/s),'gelo',0];if(y<.24+(ru(x*8,z*8,2)-.5)*.2)return[deg(V,t,x/s,y/s,z/s),'folha',0];return[deg(A,t,x/s,y/s,z/s),'pedra',0]},{c:'#767199'});
 return m};
// na mesma ordem dos 7 fragmentos do jogo: o primeiro e o que prende a Sol
R.ASTRO={CRI:['#ffc531','#5fd84f','#3fd6e8','#5a7dff','#c05cff','#ff4a5e','#ff8a2a']};
})(typeof window!=='undefined'?window:globalThis);
