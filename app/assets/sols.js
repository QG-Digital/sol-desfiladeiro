// ---------------------------------------------------------------------------
// AS SOLS: as seis personagens do dono do jogo, esculpidas igual a "Arena das Sois".
// Medidas em cubinhos da arena: chao em y=-4, joelho 12.5, quadril 26, cotovelo 30,
// ombro 39, pescoco 43, topo da cabeca 70. U converte pra unidade do osso.
// x+ e o lado da arma (R); cabelo em mechas nos ossos hair, hair2, lockL, lockR.
// ---------------------------------------------------------------------------
(function(R){'use strict';
var G=R.RIG,FN=R.FINO;if(!G||!FN)return;
var hs=FN.hs,ru=FN.ru,H=G.hex,abs=Math.abs,sin=Math.sin,cos=Math.cos,sqrt=Math.sqrt,floor=Math.floor,round=Math.round,max=Math.max,min=Math.min,pow=Math.pow,PI=Math.PI,at2=Math.atan2;
var U=1/36,PANO=0,PELE=1,CAB=2,METAL=3,LUZ=4,VIDRO=7,COURO=8,MAD=9,OURO=14;
var L6=a=>a.map(H),liso=(a,b,t)=>{t=max(0,min(1,(t-a)/(b-a)));return t*t*(3-2*t)};
// potencia por tabela (as superelipses da arena), bem mais barato que pow
function tab(p){var T=new Float32Array(560);for(var i=0;i<560;i++)T[i]=pow(i/400,p);return u=>{u=abs(u);return u>=1.39?9:T[u*400|0]}}
var P27=tab(2.7),P34=tab(3.4),P25=tab(2.5),P24=tab(2.4),P23=tab(2.3);
// escolhe o tom da paleta com um tico de granulado; devolve [cor, material, tom]
var RT=[0,0,0];
function tom(P,t,x,y,z,mt,g){var n=P.length-1,q=t*n+(hs(floor(x),floor(y),floor(z))-.5)*(g==null?.5:g);RT[0]=P[q<=0?0:q>=n?n:q+.5|0];RT[1]=mt||0;RT[2]=0;return RT}
function cor(c,mt,tn){RT[0]=c;RT[1]=mt||0;RT[2]=tn||0;return RT}
var dobra=(x,y,z,f)=>ru(x*(f||.22)+40,y*(f||.22)*.7+40,z*(f||.22)+40)-.5;
// ---------- osso e escultura em coordenada da arena ----------
function osso(m,n,p,X,Y,Z){var a=m.AB[p]||[0,-4,0];m.AB[n]=[X,Y,Z];m.bn(n,p,(X-a[0])*U,(Y-a[1])*U,(Z-a[2])*U)}
function E(m,n,b,c,f){var p=m.AB[n],a=p[0],e=p[1],o=p[2];m.es(n,[(b[0]-a)*U,(b[1]-a)*U,(b[2]-e)*U,(b[3]-e)*U,(b[4]-o)*U,(b[5]-o)*U],function(x,y,z,s){return f(x*36+a,y*36+e,z*36+o,s*36)},{c:c})}
// guarda a conta de cada altura (a grade repete y muitas vezes)
function linha(f){var C=[];return y=>{var k=(y+40)*50|0;return C[k]||(C[k]=f(y))}}
// desenho em pixel, sempre inteiro na grade: escolhe o mapa que cabe no tamanho do cubinho
function selo(m,n,mapas,cx,cy,z0,z1,larg,pal,c){var p=m.AB[n],h=larg/2+2.4,K={};for(var k in pal)K[k]=Array.isArray(pal[k])?[H(pal[k][0]),pal[k][1]||0]:[H(pal[k]),0];
 m.es(n,[(cx-h-p[0])*U,(cx+h-p[0])*U,(cy-h-p[1])*U,(cy+h-p[1])*U,(z0-p[2])*U,(z1-p[2])*U],function(x,y,z,s){var q=s*36,w=larg/q,M=mapas[0],i,j,l;for(i=1;i<mapas.length;i++)if(abs(mapas[i][0].length-w)<abs(M[0].length-w))M=mapas[i];i=floor(x/s)-round((cx-p[0])/q-M[0].length/2);j=M.length-1-(floor(y/s)-round((cy-p[1])/q-M.length/2));l=M[j]&&M[j][i];l=l&&K[l];if(!l)return null;return cor(l[0],l[1],0)},{c:c||'#ffffff'})}
var MAPA={cor:[['.bbb.aaa.','bwwbaaaaa','bwbaaaaac','baaaaaaac','.aaaaaac.','..aaaac..','...aac...','....c....'],['.bb.aa.','bwbaaac','bbaaaac','.aaaac.','..aac..','...c...'],['.b.a.','bwaac','.aac.','..c..']],
 est:[['....s....','....s....','...sWs...','sssWWWsss','.sWWWWWs.','..sWWWs..','.sWWsWWs.','.sWs.sWs.','.s.....s.'],['...s...','...s...','sssWsss','.sWWWs.','..sWs..','.ss.ss.','.s...s.'],['..s..','ssWss','.sWs.','.s.s.']]};
// ---------- cores ----------
var PEL=L6(['#c98268','#e2a184','#f3bf9f','#fbd6b8','#ffe6cf']),OU=L6(['#6e3a08','#b56a10','#f0a51e','#ffcf4a','#fff0a8']);
var Q={
 gpt:{pisca4:1,cab:['#451a10','#6b2c18','#8f4223','#ad5a2f','#ca7a45','#ecab70'],iris:['#0f3a30','#1f6e5a','#46b08c','#a8efcf'],cilio:'#2a0f0a',blusa:['#968bb0','#bfb6d0','#dcd6e6','#f1edf5','#ffffff'],barra:['#8a7fa4','#b0a6c4','#cfc7dc','#e4deec'],saia:['#0c0b11','#17161f','#23212d','#33303f','#484456'],risca:'#23b57c',det:'#2fc98a',meia:['#0c0b11','#1a1922','#282633','#3a3748'],tenis:['#9d95ad','#cfc8d8','#efecf3','#ffffff'],sola:'#e9e5ef'},
 manus:{cl:.18,cab:['#4a3c90','#6d5fc0','#8f80d6','#ac9ae2','#c6b3ee','#e6d8fb'],pontas:['#3049b4','#4a68d8','#6888ea','#8aaaf8','#aecbfe','#dcecff'],iris:['#23256e','#4a52c0','#8b98f5','#dfe4ff'],cilio:'#2a1d4c',blusa:['#7f86a4','#aab0c8','#cdd2e0','#e8ebf3','#fbfcff'],barra:['#1b2a4e','#2a3f70','#3a5590','#4c6db0'],saia:['#0e1730','#182548','#243663','#324a82','#4562a4'],risca:'#2ed0f5',det:'#38dcff',meia:['#a7aec6','#d2d7e6','#eff1f8','#ffffff'],tenis:['#0e1730','#1c2b52','#2c4175','#4562a4'],sola:'#eef1f8',grav:['#152445','#22396b','#30508f','#4a70bd']},
 site:{iris:['#0f3a30','#1f6e5a','#46b08c','#a8efcf'],cab:['#451a10','#6b2c18','#8f4223','#ad5a2f','#ca7a45','#ecab70'],cilio:'#2a0f0a',blusa:['#141b30','#202b49','#2f3d62','#40527f','#5a70a4'],barra:['#aab0c0','#d6dae4','#f4f5f9','#ffffff'],saia:['#121829','#1b2440','#26324f','#354568','#4a5d86'],risca:'#23b57c',det:'#2fc98a',meia:['#231d26','#3a3038','#51444c','#6b5a60'],tenis:['#0c0d14','#181a24','#282b3a','#474c62'],sola:'#0c0d14',grav:['#0f7a50','#1c9e68','#2fc98a','#6fe4b4']},
 muse:{cl:.24,pisca4:1,iris:['#2c0f52','#6226a6','#a45ae6','#e2b4ff'],cab:['#3a1250','#56206f','#742c90','#9438a8','#b84ac0','#e58adf'],pontas:['#8a1f86','#b42c9c','#d83fa8','#f05cb4','#ff8ac8','#ffc4e4'],cilio:'#24102e',blusa:['#121017','#1e1b25','#2b2733','#3b3646','#524b60'],barra:['#1a1720','#282430','#3a3444','#50485e'],saia:['#100e15','#1b1822','#282431','#383244','#50475f'],risca:'#a64af0',det:'#38d0f0',meia:['#121017','#1e1b25','#2b2733','#3b3646'],tenis:['#121017','#201d28','#322d3c','#544c64'],sola:'#8a3fe0'},
 claude:{cl:.36,sobe:3.6,lid:.86,oculos:1,sempre:'seria',iris:['#2a160c','#6a3f24','#ad7443','#f0c080'],cab:['#1a1015','#291a20','#3a272e','#4f373d','#6c4f55','#9c8082'],cilio:'#150c10',blusa:['#131116','#201d24','#2e2a33','#403b46','#5a5462'],barra:['#1a171d','#2a262e','#3b3640','#524c58'],saia:['#232a3e','#303a54','#3f4b6a','#526084'],risca:'#f0803c',det:'#ff9448',meia:['#262d42','#343e58','#44506f','#5a688c'],tenis:['#b8aa98','#dccfbe','#f2e9dc','#ffffff'],sola:'#f6f0e6'},
 voz:{cl:.27,sempre:'aberta',iris:['#0c3032','#176a62','#2fb0a2','#9cf0e0'],cab:['#4a1f12','#6f321c','#94482a','#b4623a','#d0854e','#efb67a'],pontas:['#0c5a58','#12807a','#1fb0a6','#46d4c8','#86ecdf','#ccfff4'],cilio:'#2a120c',blusa:['#8c93a6','#b8becc','#d8dce6','#eff1f6','#ffffff'],barra:['#0c8078','#16a298','#2cc6ba','#6ce6da'],saia:['#0e0f15','#191b23','#262933','#363a47','#4c5162'],risca:'#1fc0b4',det:'#2fe0d2',meia:['#0e0f15','#1b1d26','#292c38','#3c4050'],tenis:['#0e0f15','#1b1d26','#292c38','#454a5c'],sola:'#16a298',grav:['#0a7a74','#129a92','#22bcb2','#62dcd2']}};
// Super Sol: a fusao das seis. raiz de ouro branco e cada mecha com a cor de uma delas
var SEIS=[['#0b5c3c','#128254','#1fae72','#2fd08c','#6ff0b8','#d0ffe8'],['#16307a','#2450b8','#3a76ea','#5a9cff','#93c4ff','#d4e8ff'],['#4a2aa8','#6a45d8','#8a68f2','#a88cff','#c8b4ff','#ece0ff'],['#8a1f86','#b42c9c','#d83fa8','#f05cb4','#ff8ac8','#ffd0ea'],['#a02c14','#cc4a1c','#f0743b','#ff9650','#ffbb84','#ffe4cc'],['#0c5a58','#12807a','#1fb0a6','#46d4c8','#86ecdf','#ccfff4']].map(L6);
var SETE=['#ffc531','#5fd84f','#3fd6e8','#5a7dff','#c05cff','#ff4a5e','#ff8a2a'].map(H);
Q.super={cl:.30,tam:1.1,iris:['#6a2c00','#c8740c','#ffc22e','#fff3b0'],iris2:['#2a1a7a','#5a4ae0','#5fd0f8','#e4fdff'],cilio:'#3a180c',cab:['#a05a14','#d08a28','#f2b844','#ffd975','#ffedae','#fffdf0'],blusa:['#8f88b0','#bdb7d4','#dfdbec','#f5f3fb','#ffffff'],barra:['#7a3d0a','#c07a1a','#f0ac28','#ffd45a'],saia:['#150f36','#211848','#33266a','#4a3a90','#6a58b8'],risca:'#ffc531',det:'#ffe27a',meia:['#8f88b0','#c8c2de','#e9e6f4','#ffffff'],tenis:['#a8a0c4','#d6d1e6','#f4f2fb','#ffffff'],sola:'#ffc531'};
for(var k0 in Q){var c0=Q[k0];for(var k1 in c0)if(Array.isArray(c0[k1]))c0[k1]=L6(c0[k1]);c0.risca=H(c0.risca);c0.det=H(c0.det);c0.sola=H(c0.sola)}
// ---------------------------------------------------------------------------
// CABECA
// ---------------------------------------------------------------------------
var CY=55.5,meiaL=y=>y>53?11.2:11.2-pow(53-y,1.55)*.19;
function cabeca(m){var lw=linha(meiaL);
 E(m,'head',[-11.6,11.6,43.8,67.4,-10.8,10.4],'#f7d3b2',function(x,y,z){var w=lw(y),a=x/w,b=(y-CY)/11.6,zf=z>0?10-(y<47?(47-y)*.5:0):10.6,c=z/zf;if(a*a+b*b+c*c>1.75)return null;c=z>0?(c*=c,c*=c,c*c):P34(c);if(P34(a)+P34(b)+c>1)return null;return tom(PEL,.80+(z>6?.10:-.08)-(y<45.4?.2:0)-(abs(x)>9.4?.08:0),x,y,z,PELE,.3)});
 [-1,1].forEach(function(s){E(m,'head',[s<0?-13.3:10,s<0?-10:13.3,48.8,55.2,-2.9,2.1],'#f3bf9f',function(x,y,z){x*=s;var a=(y-52)/3.1,b=(z+.4)/2.4,t=a*a+b*b;if(t>1)return null;return x>11.9&&t<.45?cor(0xd98f76,PELE):tom(PEL,.6,x,y,z,PELE,.3)})});
 E(m,'head',[-3.3,3.3,40,46,-3.2,3.2],'#e2a184',function(x,y,z){return x*x+z*z*1.1<10.5?tom(PEL,.4,x,y,z,PELE,.3):null})}
// ---------- rosto: desenho fino que troca de expressao ----------
var seg=(x,y,ax,ay,bx,by,r)=>{var dx=bx-ax,dy=by-ay,t=max(0,min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy)));x-=ax+dx*t;y-=ay+dy*t;return x*x+y*y<r*r};
var EX=5.6,EY=53.9,EW=8,EH=10.4; // olho da arena
function pintaRosto(q,C,ev){var I=C.iris,I0=I,I2=C.iris2||I,cl=H(C.cilio),I4=G.mix(I[3],0xffffff,.45),lid=C.lid||1,noc=C.sempre||'sorriso',px=.34,lx=0,ly=0,N=[0,0,0,0,0],V=[0,0,0,0,0];
 var grad=t=>t<.33?G.mix(I[0],I[1],t*3):t<.66?G.mix(I[1],I[2],(t-.33)*3):G.mix(I[2],I[3],min(1,(t-.66)*3));
 // dx cresce pra fora do rosto, hx e a tela (o brilho fica do mesmo lado nos dois olhos)
 function olho(hx,dy,s,e){I=s<0?I2:I0;var dx=hx*s,u=dx/(EW/2),a=abs(u),h=EH/2,y,T,B;if(a>1.5||abs(dy)>7)return 0;
  if(e===4&&C.pisca4)e=C.pisca4===s?1:0; // piscadinha
  if(e===1||e===5){y=-h*.42*(1-u*u*1.02)-.3;return a<1.08&&abs(dy-y)<.62-.25*u*u||seg(dx,dy,3.6,-.2,5,.5,.34)||seg(dx,dy,2.6,-1.5,3.9,-1.9,.28)||seg(dx,dy,.9,-2.3,1.5,-3.2,.26)?cl:0}
  if(e===4){y=h*.36-h*.72*u*u;return a<1.06&&abs(dy-y)<.68-.3*u*u?cl:0}
  if(e===3)return seg(dx,dy,3.3,3,-2.6,0,.55)||seg(dx,dy,-2.6,0,3.3,-3,.55)?cl:0;
  T=h*(.98-.80*a*a*a)*lid+(u>0?u*.4:0);B=h*(-.98+.70*pow(a,2.4));if(e===2)T=min(T,h*.52+u*1.9);
  if(dy>T){if(u>-1.06&&u<1.1&&dy<T+1.25-.55*u*u+(u>.4?(u-.4)*.5:0))return cl;return seg(dx,dy,3.6,1.1,5.2,2.5,.42)||seg(dx,dy,3.7,.3,5.2,.7,.3)?cl:0}
  if(u>.97&&u<1.12&&dy>-.6)return cl;if(a>1)return 0;if(dy<B)return dy>B-.42&&a<.62?I[0]:0;
  var ix=dx-.28,iy=dy+.2,rx=2.86,ry=4.75,r=ix*ix/(rx*rx)+iy*iy/(ry*ry);
  if(r<1.06){var bx=hx+rx*.42-.28*s,by=dy-ry*.34;if(ev>2&&e===2){return r>.8?0xc06a10|LUZ<<24:(r<.25?0xffffff:0xffe46a)|LUZ<<24}
   if(bx*bx/1.1+by*by/1.4<1)return 0xffffff;bx=hx-rx*.44-.28*s;by=dy+ry*.44;if(bx*bx/.36+by*by/.5<1)return 0xffffff;
   if(r>.80)return I[0];bx=ix/(rx*.44);by=(iy-ry*.10)/(ry*.42);if(bx*bx+by*by<1)return I[0];
   var t=(ry-iy)/(2*ry);r=grad(t*1.04);bx=ix/(rx*.62);by=(iy+ry*.60)/(ry*.26);if(bx*bx+by*by<1)r=G.mix(r,I4,.6);if(dy>T-1.3)r=G.mix(r,I[0],.55);return r}
  return dy>T-1.5?0xc9cfe8:0xfdfdff}
 function boca(x,y,e){y-=C.by||47.6;var a=abs(x),k=noc,t,b,L=0x8a3a30;if(a>4||abs(y)>4)return 0;if(e===2)k='grito';else if(e===3)k='dentes';else if(e===4)k='aberta';else if(e===5)k='mole';
  if(k==='sorriso')return a<2.1&&abs(y-(-.45+.95*pow(a/2.1,2.6)))<.33?L:0;
  if(k==='calma')return x>-1.9&&x<2.3&&abs(y-(-.4+(x>0?.24*x*x*.75:.1*x*x)))<.33?L:0;
  if(k==='seria')return a<1.35&&abs(y+a*a*.09)<.32?L:0;
  if(k==='mole')return a<1.7&&abs(y-sin(x*2.6)*.3)<.3?L:0;
  if(k==='dentes'){if(a<2.4&&abs(y)<1.15)return a>2.05||abs(y)>.82||abs(y)<.16?L:0xffffff;return 0}
  var g=k==='grito',w=g?2.7:2.5;t=g?1.5:.35+.75*a*a/(w*w);b=-(g?3:2.5)*sqrt(max(0,1-pow(a/w,2.2)))+(g?0:.35);if(a>w+.32||y>t+.32||y<b-.36||a>w&&y<-.5)return 0;if(a>w||y>t||y<b)return L;if(y>t-.75&&a<w-.35)return 0xffffff;return x*x/3+(y-b+.1)*(y-b+.1)/(g?1.8:1)<1?0xf7908a:0x93303a}
 function oculos(x,y){var a=abs(x)-EX,b=y-EY+1.1;if(abs(x)<1.3&&abs(b-1.7)<.3)return 0x2a2228;var d=max(abs(a)-3,0),h=max(abs(b)-2.4,0),r=sqrt(d*d+h*h);if(abs(r-1.35)<.30)return b>1.2||abs(a)>3?0x1a1418:0x3a3036;if(r<1.05&&a+b*.9>2.5&&a+b*.9<3.5)return -1;return 0}
 function um(x,y,e){var s=x<0?-1:1,r;if(C.oculos){r=oculos(x,y);if(r>0)return r}
  var c=olho(x-EX*s,y-EY,s,e);if(c){return r===-1&&c<1<<24?G.mix(c,0xffffff,.35):c}if((c=boca(x,y,e)))return c;
  var a=abs(x);if(e===2||e===3){r=(a-EX)/3.6;if(abs(r)<1&&abs(y-EY-(e===2?6+r*1.1:6.6-r*1.0))<.55)return cl}
  r=(a-8.7)/2.1;var b=(y-48.9)/1.05;if(e!==5&&r*r+b*b<1){return ((a*1.6+y*1.1)%1.6+1.6)%1.6<.5?0xec8a78:0xf8b09c}
  if(abs(x+.4)<.5&&abs(y-50.6)<.32)return 0xe0a084;return 0}
 return function(x,y,e){x=x*36;y=y*36+44.5;if(y===ly&&x>lx&&x-lx<2)px=x-lx;lx=x;ly=y;if(y<43||y>61.5)return null;var d=px*.3,n=0,i,j,c,b=0,bi=0;for(i=0;i<5;i++){c=i?um(x+(i&1?d:-d),y+(i>2?d:-d),e):um(x,y,e);for(j=0;j<n&&V[j]!==c;j++);if(j===n){V[n]=c;N[n++]=0}if(++N[j]>b){b=N[j];bi=j}}c=V[bi];if(!c)return null;return c>>>24?[c&0xffffff,c>>>24]:c}}
function rosto(m,q,C,ev){m.face={n:'head',x:0,y:8.9*U,w:22.4*U,h:19*U,z:5*U,mats:['pele'],o:'nada',b:'nada',c:C.iris[2],cl:C.cilio,sb:0,pinta:pintaRosto(q,C,ev)}}
// ---------------------------------------------------------------------------
// CABELO
// ---------------------------------------------------------------------------
// casca em gomos que saem do redemoinho no topo
function casca(m,C,o){var P=C.cab,N=15,by=linha(y=>meiaL(max(y,53))-.6);
 E(m,'head',[-13.8,13.8,o.baixo,69.9,-13.9,12.6],C.cab[3],function(x,y,z){var X=x/13.1,Y=(y-56.5)/13.4,Z=(z+.6)/12.9,r=X*X+Y*Y+Z*Z;if(r>1.5||r<.62)return null;if(z>1.2&&y<(abs(x)>9.4?57:62.5)||z>-2.5&&y<56)return null;
  var a=x/by(y),b=(y-CY)/11.2,c=z/9.9;if(a*a+b*b+c*c<1||P34(a)+P34(b)+P34(c)<1)return null;
  a=at2(x,z+1.5)/PI*N;var s=floor(a),f=a-s,g=1-abs(f-.5)*2;if(P27(x/(13.1+g*.75))+P27((y-56.5)/(13.4+g*.5))+P27((z+.6)/(12.9+g*.8))>1)return null;if(o.ponta&&y<o.baixo+hs(s,3,0)*3)return null;
  a=abs(y-64.2-hs(s,9,0)*1.8)<1.1&&z>-6?.26:0;tom(P,(C.cl||.27)+g*.28+a+(hs(s,5,0)-.5)*.16,x,y,z,CAB,.5);a=x/13.8;b=(y-60)/10;c=(z+.65)/13.2;RT[2]=-b*(.95/sqrt(a*a+b*b+c*c+.01)+.35)/6;return RT})}
// franja: mechas [x no alto, x na ponta, largura, y da ponta, camada]
function franja(m,C,L,es){var P=C.cab,sb=C.sobe==null?3:C.sobe,ln=linha(function(y){return L.map(function(q,k){var yp=q[3]+sb;if(y<yp||y>67.6)return null;var t=(67-y)/(67-yp);if(t<0)t=0;return[q[0]+(q[1]-q[0])*pow(t,1.4),q[2]/2*(t<.55?1:1-pow((t-.55)/.45,1.5)*.9),t,abs(y-62.4-hs(k,2,0)*1.4)<1?.24:0]})}),y0=70;L.forEach(q=>{y0=min(y0,q[3]+sb)});
 E(m,'head',[-14.2,14.2,y0,67.6,2.5,14.6],C.cab[3],function(x,y,z,qq){var R0=ln(y),X=x*es,zc=null,c=null,m0=-9;for(var k=0;k<L.length;k++){var r=R0[k];if(!r)continue;var d=(X-r[0])/max(r[1],qq*.42);if(d>1||d<-1)continue;if(zc===null)zc=12.6*sqrt(max(0,1-P27(x/13.6)))-(y>63?pow(y-63,1.7)*.28:0);var e=z-zc-L[k][4];if(e>.9||e<-2.3||L[k][4]<m0)continue;m0=L[k][4];c=.34+(1-abs(d*es+.25))*.34+r[3]-(r[2]>.8?.08:0)+(hs(k,7,0)-.5)*.14}
  if(c===null)return null;tom(P,c+(C.cl||.27)-.27,x,y,z,CAB,.42);RT[2]=y>59?-.09:0;return RT})}
// mecha comprida: eixo c(t)->[x,z]; seg = trechos [osso,yDeCima,yDeBaixo]
function mecha(m,C,segs,y1,y0,c,rx,rz,k,o){o=o||{};if(C.aura&&!o.P2)o={pl:o.pl,P2:C.aura,p0:.66,p1:1.02,m2:LUZ};var P=o.P||C.cab,P2=o.P2,ln=linha(function(y){var t=(y1-y)/(y1-y0),q=c(max(0,min(1,t))),f=(t<.15?.75+t/.15*.25:1)*(t>.6?max(.14,1-pow(min(1,(t-.6)/.4),1.6)):1);return[q[0],q[1],rx*f,rz*f,t,P2?liso(o.p0||.35,o.p1||.85,t):0]});
 segs.forEach(function(s){var a=min(s[1],y1+.6),b=max(s[2],y0-.4);if(a-b<1)return;var x0=99,x1=-99,z0=99,z1=-99;for(var i=0;i<=8;i++){var r=ln(a+(b-a)*i/8);x0=min(x0,r[0]-r[2]);x1=max(x1,r[0]+r[2]);z0=min(z0,r[1]-r[3]);z1=max(z1,r[1]+r[3])}
  var mx=(x0+x1)/2,my=(a+b)/2,mz=(z0+z1)/2,hx=(x1-x0)/2+.3,hy=(a-b)/2,hz=(z1-z0)/2+.3;E(m,s[0],[x0-.3,x1+.3,b,a,z0-.3,z1+.3],P2&&b<(y0+y1)/2?P2[3]:P[3],function(x,y,z,q){var r=ln(y),h=q*.52,dx=(x-r[0])/(r[2]<h?h:r[2]),dz=(z-r[1])/(r[3]<h?h:r[3]),d;if(o.pl&&dz>0){if(z>o.pl(x))return null;dz=0}d=dx*dx+dz*dz;if(d>1||r[4]>1.02||r[4]<-.04)return null;var u=(C.cl||.27)+.03+(1-d)*.1+(dx*-.35+.5)*.26+sin(dx*5+k*2+y*.12)*.13+(dz>.3?.1:0);
   if(r[5]&&hs(floor(x),floor(y),floor(z))<r[5])tom(P2,u+.04,x,y,z,o.m2==null?CAB:o.m2,.4);else tom(P,u,x,y,z,CAB,.4);var gy=(y-my)/hy;d=(x-mx)/hx;u=(z-mz)/hz;RT[2]=-gy*(.95/sqrt(d*d+gy*gy+u*u+.01)+.35)/6;return RT})})}
var chapa=x=>-8.6+floor(x*x/52)*1.9; // parede reta do lado do corpo
function fio(m,C,P){m.tu('head',P.map(p=>[p[0]*U,(p[1]-44.5)*U,p[2]*U,p[3]*U]),C.cab[4],{m:'cabelo'})}
var CORTE={
 gpt:function(m,C,ev){casca(m,C,{baixo:50});
  franja(m,C,[[-3.5,-12,4.4,50,0],[-2.5,-9.4,5.6,57,1],[-1.2,-5,5.4,58.6,0],[0,-.4,5,55,1],[1.2,3.4,5,59,0],[2.4,7,5.4,58,1],[3.6,10.4,5,55.6,0],[4.6,12.6,4.4,49,1]],-1);
  osso(m,'hair','head',0,55,-8);osso(m,'hair2','hair',0,33,-10.4);var S=[['hair',56,31.6],['hair2',34,4]];
  for(var i=0;i<9;i++)(function(i){var u=i/8*2-1;mecha(m,C,S,55,[19,13,9,12,7,11,8,14,18][i],t=>[u*(10.6+sin(t*PI)*2.2)+sin(t*5+i)*.9*t,-10.6+u*u*5.2-sin(t*2.4)*1.2+(i%2)*.9],2.9,2.7,i,{pl:chapa})})(i);
  lados(m,C,function(s,j,B){mecha(m,C,[[B,58,20]],57,27,t=>[s*(12.1+sin(t*3.6)*1.1-(t>.75?(t-.75)*7:0)),5.4+sin(t*2.6)*1.6],2.2,2.1,20+j);mecha(m,C,[[B,58,20]],56,35,t=>[s*(13+sin(t*3)*.8+(t>.6?(t-.6)*5:0)),1.6+t*1.2],1.9,2.2,30+j)});
  fio(m,C,[[.6,69,-1,1.1],[-1.2,72.4,0,1.1],[-3.6,74.2,1,1],[-6.4,73.6,1.8,.8]])},
 manus:function(m,C,ev){casca(m,C,{baixo:50});
  franja(m,C,[[-4.4,-12.4,4.4,50,1],[-3.2,-10,5.2,56,0],[-2,-6.4,5.4,58.6,1],[-.8,-2,5,56,0],[.4,1,4.6,57,1],[1.6,4.6,5.2,59,0],[2.8,8.4,5.4,57.6,1],[4,12.2,4.4,50,0]],1);
  osso(m,'hair','head',0,55,-8);osso(m,'hair2','hair',0,42,-9.6);var S=[['hair',56,40.6],['hair2',43,28]];
  for(var i=0;i<9;i++)(function(i){var u=i/8*2-1;mecha(m,C,S,55,[38,35,33,34,32,34,33,35,38][i],t=>[u*(10.8+sin(t*2.2)*2.8)+(t>.7?u*(t-.7)*7:0),-10+u*u*5.4-sin(t*2.6)*1.8-(t>.75?(t-.75)*6:0)],2.9,3,i,{P2:C.pontas,pl:chapa})})(i);
  lados(m,C,function(s,j,B){mecha(m,C,[[B,59,30]],58,38,t=>[s*(12.2+sin(t*2.8)*1.4-(t>.7?(t-.7)*8:0)),5.8+sin(t*2.4)],2.3,2.1,20+j,{P2:C.pontas});mecha(m,C,[[B,59,30]],57,36,t=>[s*(13.2+sin(t*2.6)*1.8+(t>.7?(t-.7)*6:0)),1-t],2.2,2.6,30+j,{P2:C.pontas})});
  // tiara de luz
  E(m,'head',[-15.4,15.4,53,71.6,-.4,4.4],'#25c4f0',function(x,y,z,q){if(z<0||z>4)return null;var X=x/14.6;if(abs(X)>=1)return null;var k=pow(max(0,1-P27(X)),1/2.7),Y=55.5+15.2*pow(k,1.05),r=hypo(x/14.6,(y-55.5)/15.2);if(abs(X)<.93?abs(y-Y)>max(.8,q*.55):abs(r-1)>.06+q*.02)return null;return z<max(1,q)||z>4-max(1,q)?cor(0x16223f):cor(hs(floor(x*1.3),floor(y*1.3),2)<.3?0xd8fdff:0x25c4f0,LUZ)})}};
Object.assign(CORTE,{
 super:function(m,C,ev){casca(m,C,{baixo:50});var LZ2=ev>1?LUZ:CAB,ord=[0,5,1,2,3,4,0,1,2,3,4];
  franja(m,C,[[-4.2,-12.4,4.6,48.6,1],[-3.1,-9.8,5.6,55.6,0],[-2,-6.2,5.4,54,1],[-.7,-2.4,5.2,57.8,0],[.7,1.4,5,54.6,1],[2,5.2,5.6,57.8,0],[3.2,9,5.4,54.6,1],[4.4,12.6,4.8,48,0]],1);
  osso(m,'hair','head',0,55,-8);osso(m,'hair2','hair',0,33,-10.8);var S=[['hair',56,31.6],['hair2',34,-1]];
  for(var i=0;i<11;i++)(function(i){var u=i/5-1;mecha(m,C,S,55.5,[14,8,3,9,1,5,0,8,4,9,13][i],t=>[u*(11.4+sin(t*PI)*3.6+(t>.6?(t-.6)*7:0))+sin(t*8+i*1.3)*1.2*t,-10.6+u*u*5.2-sin(t*2.4)*2-(t>.7?(t-.7)*6:0)+(i%2)*1.1],2.9,2.8,i,{pl:chapa,P2:SEIS[ord[i]],p0:.34,p1:.66,m2:LZ2})})(i);
  lados(m,C,function(s,j,B){mecha(m,C,[[B,58,16]],57.5,21,t=>[s*(12.2+sin(t*4.4)*1.5+(t>.7?(t-.7)*9:0)),5.6+sin(t*2.8)*1.7],2.3,2.1,20+j,{P2:SEIS[s<0?5:4],p0:.3,p1:.7,m2:LZ2});mecha(m,C,[[B,58,20]],57,28,t=>[s*(13.5+sin(t*4)*1.4+(t>.6?(t-.6)*12:0)),1.2-t],2.3,2.6,30+j,{P2:SEIS[s<0?0:3],p0:.25,p1:.65,m2:LZ2})});
  fio(m,C,[[.8,69,-1,1.1],[-1,72.6,0,1.1],[-3.6,74.8,1,1],[-6.6,74.4,1.8,.7]]);fio(m,C,[[1.4,69,-1,1],[3.6,72,-.2,.9],[6.4,72.6,.6,.6]]);
  // diadema: fita de ouro com o cristal amarelo no meio e os outros seis dos lados
  E(m,'head',[-13.6,13.6,62.4,68,-2,14.8],'#ffcf4a',function(x,y,z,q){var d=hypo(x,z+.6),a=at2(x,z+.6),A=abs(a),h=65.4-A*1.1;if(z>0&&A<.2)return abs(y-65.2)+abs(x)<2.9&&d>10.8&&d<14.2?cor(abs(y-65.2)+abs(x)<1.3?0xffffff:0xffe27a,LUZ):null;if(A<1.05&&d>11.2&&d<13.6){var i=round((a+1.05)/.35),b=(a+1.05)/.35-i;if(i!==3&&abs(b)*4+abs(y-h)<1.5)return cor(SETE[i>3?i:i+1],LUZ)}return A<1.6&&abs(d-12)<.9&&abs(y-h)<max(.55,q*.5)?tom(OU,.65,x,y,z,OURO,.3):null})},
 muse:function(m,C,ev){casca(m,C,{baixo:50});
  franja(m,C,[[-4,-12.4,4.6,49,0],[-3,-9.6,5.4,56.4,1],[-1.8,-6.6,5.2,54.6,0],[-.6,-3,5,57.6,1],[.8,1.6,5,55,0],[2.2,6.4,5.6,57.4,1],[3.4,10,5.4,55.2,0],[4.4,12.8,4.6,48.6,1]],1);
  osso(m,'hair','head',0,55,-8);osso(m,'hair2','hair',0,42,-9.6);var S=[['hair',56,40.6],['hair2',43,26]];
  for(var i=0;i<9;i++)(function(i){var u=i/8*2-1;mecha(m,C,S,55,[36,33,34,31,33,31,34,33,36][i],t=>[u*(11+sin(t*2.4)*2.6)+(t>.6?u*(t-.6)*11:0),-10+u*u*5.2-sin(t*2.6)*2-(t>.6?(t-.6)*(9-(i&1)*3):0)],3,3,i,{P2:C.pontas,p0:.15,p1:.7,pl:chapa})})(i);
  lados(m,C,function(s,j,B){mecha(m,C,[[B,59,30]],58,37.6,t=>[s*(12.2+sin(t*2.8)*1.6+(t>.7?(t-.7)*9:0)),5.6+sin(t*2.4)],2.4,2.1,20+j,{P2:C.pontas,p0:.15,p1:.7});mecha(m,C,[[B,59,30]],57,35,t=>[s*(13.2+sin(t*2.6)*2+(t>.6?(t-.6)*13:0)),.6-t*2],2.4,2.8,30+j,{P2:C.pontas,p0:.15,p1:.7})});
  fio(m,C,[[-1,69,-1,1],[1.4,71.6,0,1],[4,71.8,1,.8]])},
 claude:function(m,C,ev){casca(m,C,{baixo:50});
  franja(m,C,[[-4,-13,5,48,1],[-3,-9.8,5.2,55.6,0],[-2,-6,5.6,54,1],[-.8,-2.4,5,57.4,0],[.6,1.2,5,54.4,1],[2,4.8,5.4,57.6,0],[3.2,8.8,5.4,55,1],[4.4,12.8,5,47.6,0]],1);
  osso(m,'hair','head',0,55,-8);osso(m,'hair2','hair',0,33,-11.2);var S=[['hair',56,31.6],['hair2',34,2]];
  for(var i=0;i<9;i++)(function(i){var u=i/8*2-1;mecha(m,C,S,55,[15,8,12,5,10,4,11,7,14][i],t=>[u*(11.6+sin(t*PI)*4)+sin(t*11+i*1.7)*1.5*t,-10.8+u*u*5-sin(t*2.4)*2+(i%2)*1.1+cos(t*10+i*2)*.9*t],3,2.9,i,{pl:chapa})})(i);
  lados(m,C,function(s,j,B){mecha(m,C,[[B,58,16]],57,22,t=>[s*(12.3+sin(t*9+j)*1.5+t*1.4),5.2+sin(t*3)*1.8],2.3,2.2,20+j);mecha(m,C,[[B,58,20]],57,26,t=>[s*(13.8+sin(t*8+2+j)*1.6+(t>.6?(t-.6)*8:t)),1-t],2.3,2.6,30+j);mecha(m,C,[[B,56,30]],53,36,t=>[s*(14.4+t*t*6),-3+t*2],1.5,1.7,34+j)});
  fio(m,C,[[1,69,-1,1.1],[3.2,72,-.6,1],[6,72.4,.4,.8]]);fio(m,C,[[-2,68.6,-2,1.1],[-4.6,71.4,-2,1],[-7.8,71,-1.4,.7]])},
 voz:function(m,C,ev){casca(m,C,{baixo:49,ponta:1});
  franja(m,C,[[-3.5,-12,4.4,48.4,0],[-2.5,-9,5.6,56.4,1],[-1.4,-5.2,5.4,57.6,0],[-.2,-1.2,5,54.6,1],[1,2.8,5,58,0],[2.4,6.6,5.4,56.6,1],[3.6,10.2,5,55,0],[4.6,12.6,4.4,47.6,1]],1);
  // marias-chiquinhas: lock em cima, hair (esq) e hair2 (dir) embaixo
  [-1,1].forEach(function(s,j){var A=s<0?'lockL':'lockR',B=s<0?'hair':'hair2',X=t=>s*(15+sin(min(1,t*2.6)*1.5)*6.4+t*2.2);osso(m,A,'head',s*13,63.5,-3);osso(m,B,A,X(.5),39,-6);var S=[[A,67,37.4],[B,40.4,8]];
   [[0,0,4,3.7,12],[-2.6,-1.6,2.6,2.6,17],[2.4,1.4,2.6,2.6,20]].forEach(function(q,i){mecha(m,C,S,66,q[4],t=>[X(t)+q[0]*s*(.4+t*.6)+sin(t*7+i*2)*.8*t,-3.5+q[1]-t*4+sin(t*5+i)*1.1*t],q[2],q[3],40+i+j*5,i===1?{P2:C.pontas,p0:-.4,p1:.2}:{P2:C.pontas,p0:.72,p1:1.1})});
   E(m,A,s<0?[-17.4,-12.6,60.4,67.4,-6.8,.2]:[12.6,17.4,60.4,67.4,-6.8,.2],'#1a1d26',function(x,y,z){var a=(x*s-15)/2.2,b=(y-64)/3.3,c=(z+3.2)/3.3;return b*b+c*c<1&&abs(a)<1?cor(abs(a)>.45?0x1fc0b4:0x20232e,abs(a)>.45?LUZ:0):null})});
  fio(m,C,[[.6,69,-1,1],[-1.4,71.8,0,1],[-4,72,1,.8]])}});
function hypo(a,b){return sqrt(a*a+b*b)}
function lados(m,C,f){[-1,1].forEach(function(s,j){var B=s<0?'lockL':'lockR';osso(m,B,'head',s*12.4,57,4.5);f(s,j,B)})}
// ---------------------------------------------------------------------------
// ROUPA: pecas comuns
// ---------------------------------------------------------------------------
// tronco por perfil: pf(y)->[meia largura, meio fundo, z do centro]; base(x,y,z,t) cor do volume;
// deco(x,y,q) cor do relevo de um cubinho na frente
function tronco(m,y0,y1,w,d,c,pf,base,deco){var ln=linha(pf);
 E(m,'torso',[-w,w,y0,y1,-d,d+1.4],c,function(x,y,z,q){var r=ln(y),X=x/r[0],Z=(z-(r[2]||0))/r[1],t=X*X+Z*Z;if(t>1.6)return null;t=P27(X)+P27(Z);if(t<=1)return base(x,y,z,t,q);if(deco&&z>0&&abs(X)<.97){t=(r[2]||0)+r[1]*pow(1-P27(X),1/2.7);if(z-t<=q)return deco(x,y,q)}return null})}
var LX=[10.4,11.4,12.1]; // ombro, cotovelo, punho
// manga: capsula do ombro ao cotovelo e do cotovelo ao punho; f(X,y,z,t,q,s,ang)->cor
function braco(m,s,r1,r2,f1,f2,c,cub){var h=s<0?'L':'R',e1=(LX[1]-LX[0])/9,e2=(LX[2]-LX[1])/9;
 var a=linha(y=>{var r=r1(y);return[LX[0]+(39-y)*e1,r*(y<30?sqrt(max(0,1-pow((30-y)/(r+.1),2))):1)]}),b=linha(y=>{var r=r2(y);return[LX[1]+(30-y)*e2,r*(y>30?sqrt(max(0,1-pow((y-30)/(r+.1),2))):1)]});
 var X0=s<0?-(LX[1]+4.4):LX[0]-4.4,X1=s<0?-(LX[0]-4.4):LX[1]+4.4;
 E(m,'arm'+h,[X0,X1,26.6,43,-4,4],c,function(x,y,z,q){var r=a(y),X=x*s-r[0];if(r[1]<.3)return null;var t=P25(X/r[1])+P25(z/r[1]);return t>1?null:f1(X,y,z,t,q,s)});
 E(m,'fore'+h,[X0+(s<0?-.8:.6),X1+(s<0?-.6:.8),20.6,33.4,-4.2,4.2],cub||c,function(x,y,z,q){var r=b(y),X=x*s-r[0];if(r[1]<.3)return null;var t=P25(X/r[1])+P25(z/r[1]);return t>1?null:f2(X,y,z,t,q,s)})}
// mao: fechada (segura arma) ou relaxada
function mao(m,s,fecha,P){P=P||PEL;var h=s<0?'L':'R',cx=LX[2]+.1,mt=P===PEL?PELE:COURO;
 E(m,'fore'+h,s<0?[-cx-3.4,-cx+3.4,12.8,21.8,-3.4,5]:[cx-3.4,cx+3.4,12.8,21.8,-3.4,5],P[3],function(x,y,z,q){var X=x*s-cx,a,b;
  if(fecha){a=X/2.7;b=(y-19)/2.9;var c=(z-.2)/3;if(a*a*a*a+b*b*b*b+c*c*c*c<1)return tom(P,.7+(y<19&&(floor(z+9)&1)?-.16:0),x,y,z,mt,.25);return X<-.6&&X>-2.6&&y>17.8&&y<20.4&&z>0&&z<4?tom(P,.76,x,y,z,mt,.2):null}
  if(y>16.8){a=X/2.2;b=z/2.9;return a*a*a*a+b*b*b*b<1?tom(P,.66,x,y,z,mt,.3):z>2&&z<4.6&&X<0&&X>-2.2&&y<20.6&&y>16.4+(z<3?1:0)?tom(P,.72,x,y,z,mt,.2):null}
  a=(z+3)/1.5;b=floor(a);if(b<0||b>3||X>1.3-(16.8-y)*.1||X<-1.3-(16.8-y)*.12)return null;return y>[14.2,13.1,13.2,14.6][b]&&(q>1.4||a-b>.14)?tom(P,.7-(16.8-y)*.03-(b&1)*.1,x,y,z,mt,.2):null})}
// perna: coxa ate o joelho e canela; f(X,y,z,ang)->cor
function perna(m,s,f,c,g){var h=s<0?'L':'R',cx=4.2,k=g||1,rr=linha(y=>k*(y>19?3.5:y>11?2.85+(y-11)*.08:y>4?2.95:2.95-(4-y)*.14)),fn=(a,b,u)=>function(x,y,z,q){var X=x-cx*s,Z=z+(y<9?.6-abs(y-5)*.06:0)-(y>11&&y<14?.25:0),r=rr(y);if(u>0&&y<12.5)r*=sqrt(max(0,1-pow((12.5-y)/3.2,2)));if(u<0&&y>12.5)r*=sqrt(max(0,1-pow((y-12.5)/3.2,2)));if(r<.4||P24(X/r)+P24(Z/r)>1)return null;return f(X*s,y,Z,x,q)};
 E(m,'leg'+h,[cx*s-3.8*k,cx*s+3.8*k,9.6,27.6,-3.8*k,3.9*k],c,fn(0,0,1));E(m,'shin'+h,[cx*s-3.4*k,cx*s+3.4*k,-1.4,15.4,-4,3.6],c,fn(0,0,-1))}
// tenis da arena; f troca a cor
function tenis(m,s,C,gp){var h=s<0?'L':'R',cx=4.4,T=C.tenis;
 E(m,'shin'+h,[cx*s-3.9,cx*s+3.9,-4,2.8,-4.6,7.5],T[2],function(x,y,z,q){y+=4;var X=x-cx*s,b=z>3?1-pow((z-3)/5.4,2.4)*.55:z<-2?1-pow((-2-z)/3,2)*.35:1,w=(y<1.6?3.75:3.45)*b,alt=z>3.5?3.9-(z-3.5)*.26:z>1.5?4.8:6.4;if(abs(X)>w||y>alt||z<-4.4)return null;if(y<.92&&q<1.5)return cor(C.sola);if(y<1.85)return cor(C.risca);
  if(gp){if(z>4.6&&y<3.4)return cor(0xdcd6e4);if(abs(X)<1.7&&z>.6&&z<4&&y>2.6)return cor(floor(z)&1?0xc9c1d6:0xffffff);if(abs(X)>w-1&&y<4&&z>-2&&z<3)return cor(0x2fc98a);return tom(T,.78+y*.02,x,y,z,0,.35)}
  if(y>5.4)return cor(C.risca,LUZ);if(abs(X)<1.6&&z>.6&&z<4&&y>2.6)return cor(floor(z)&1?0x9fb4e6:0x1c2b52);return tom(T,.5+z*.03+y*.05,x,y,z,0,.35)})}
function calcao(m,c){E(m,'hip',[-7.9,7.9,21,28,-5.9,5.9],c,function(x,y,z){return P25(x/7.8)+P25((y-25)/4.6)+P25(z/5.8)<1?cor(c):null})}
// saia pregueada: o.y0 barra, o.ab abertura, o.li(y,q,f) risca
function saia(m,P,o){var y0=o.y0,n=o.n||14,al=27-y0,ab=o.ab||1,ln=linha(y=>{var u=max(0,(27-y)/al),k=pow(u,.8);return[7.8+k*5.6*ab,6+k*5.8*ab,u]});
 E(m,'skirt',[-7.9-5.6*ab,7.9+5.6*ab,y0,27,-6-5.9*ab,6+5.9*ab],P[2],function(x,y,z,q){var r=ln(y),X=x/r[0],Z=z/r[1],d=X*X+Z*Z,u=r[2];if(d>1.02)return null;var es=(1.7+u+q*.4)/r[0];if(d<(1-es-.12)*(1-es-.12))return y>26?null:cor(P[0]);var f=((at2(x,z)/PI*n/2+.25)%1+1)%1,db=f>.78;d=sqrt(d);var R1=db?1-.1*u:1;if(d>R1)return null;if(d<R1-es)return cor(P[0]);
  if(y>25.8)return tom(P,.2,x,y,z,0,.3);var c=o.li&&o.li(y,q,f,db,x,z);if(c)return c;return tom(P,db?.05:.34+f*.5,x,y,z,0,.3)})}
var risca2=c=>function(y,q,f,db){var h=max(.52,q*.5);return abs(y-18.6)<h||q<1.5&&abs(y-20.8)<h?cor(G.mul(c,db?.55:.88+f*.22)):null};
// ---------------------------------------------------------------------------
// ROUPA E COISAS DE CADA UMA
// ---------------------------------------------------------------------------
var VESTE={
 gpt:function(m,C,ev){var B=C.blusa,A=C.barra;
  tronco(m,24,43.2,9.6,7.1,B[3],y=>{var b=y<27.4;return[b?8.3:y<32?9.5:y<38?9:max(2.6,9-pow(y-38,1.7)*.42),b?6:y<32?7:6.7-(y>38?(y-38)*.42:0),y>32&&y<38?.4:0]},
   function(x,y,z){return y<27.4?tom(A,.55+(floor(x)&1?.2:-.12),x,y,z,0,.3):tom(B,.70+dobra(x,y,z)*.5+z*.018-abs(x)*.012-(y<30?.12:0),x,y,z,0,.4)},
   function(x,y,q){var a=abs(x),l=5.4+(32-y)*.28;if(y>28&&y<33&&a<l+.4)return y>33-max(1,q)&&a<4.6||a>l-max(.7,q*.5)?cor(A[2]):tom(B,.76,x,y,0,0,.2);if(q<1.5&&abs(a-3.6)<.55&&y>(x<0?33:34)&&y<41.4)return cor(y<(x<0?34.6:35.6)?A[1]:0xffffff);return null});
  E(m,'torso',[-10,10,33.8,45.2,-11.7,7.8],B[3],function(x,y,z){var r=hypo(x/7.6,(z+1.6)/6.6),a=(r-1)*6.4,b=y-42.2-(z<-2?.8:z>2?-1.7:0);if(a*a+b*b<6.2)return tom(B,.7+(y-42)*.06+dobra(x,y,z)*.4,x,y,z,0,.35);r=P23(x/7.2)+P23((y-39.4)/5.2)+P23((z+7.6)/4);return r<1?r<.55&&y>42?cor(0x8a7fa4):tom(B,.66+dobra(x,y,z)*.5-(y<37?.15:0),x,y,z,0,.35):null});
  selo(m,'torso',MAPA.cor,0,37.3,5.4,8.6,8.2,{a:'#22b878',b:'#4fd79c',w:'#eafff4',c:'#0f7a52'},'#22b878');
  [-1,1].forEach(function(s){braco(m,s,y=>3.45-(y>39.5?(y-39.5)*.62:0),y=>y<24.4?2.9:3.35+(y<30?(30-y)*.1:0),
   (X,y,z)=>tom(B,.66+dobra(X+30,y,z,.3)*.7+z*.02-(y<31?.1:0),X,y,z,0,.4),(X,y,z)=>y<24.4?tom(A,.55+(floor(at2(X,z)*4)&1?.22:-.1),X,y,z,0,.3):tom(B,.68+dobra(X+30,y,z,.3)*.7+z*.02-(y>28?.1:0),X,y,z,0,.4),B[3]);
   mao(m,s,s>0);perna(m,s,(X,y,z)=>y>18.6?tom(PEL,.66,X,y,z,PELE,.3):y>17.2?cor(C.risca):tom(C.meia,.6+z*.06+dobra(X,y,z,.4)*.3,X,y,z,0,.35),C.meia[2]);tenis(m,s,C,1)});
  osso(m,'skirt','hip',0,26.5,0);saia(m,C.saia,{y0:17,li:risca2(C.risca)});
  selo(m,'head',MAPA.cor,-9.4,62.6,10.2,13.4,7.4,{a:['#22c884',LUZ],b:['#6ff0b8',LUZ],w:['#f2fff8',LUZ],c:['#119a60',LUZ]},'#2fe09a')},
 manus:function(m,C,ev){var B=C.blusa,A=C.barra,rc=C.risca,ab=y=>3.6+(y-26)*.05;
  tronco(m,24,43.4,8.7,6.4,B[3],y=>[y<27.6?7.9:y<33?8.1:y<38?8.4:max(3,8.6-pow(y-38,1.7)*.4),y<27.6?5.7:y<33?5.8:6.2-(y>38?(y-38)*.42:0)],
   function(x,y,z){var a=abs(x);if(y<25.4)return cor(rc);if(z>0&&a<ab(y))return tom(B,.86+dobra(x,y,z)*.3-(a>2.6?.2:0),x,y,z,0,.3);return tom(B,.58+dobra(x,y,z)*.5+z*.015-(a<ab(y)+1.2&&z>0?.25:0),x,y,z,0,.35)},
   function(x,y,q){var a=abs(x),h=max(.55,q*.5),w=y>39?1.8:y>30?1.1+(40-y)*.11:max(.5,(y-26)*.62);if(y>39.6&&y<43&&a>1.6&&a<5-(43-y)*.35)return y<40.9||a>4.1-(43-y)*.3&&y<42?cor(rc,LUZ):cor(0xffffff);
    if(a<=w&&y<41.6&&y>26)return abs(y-33.4)<h||abs(y-31)<h?cor(rc,LUZ):tom(C.grav,.5+x*.14+(y>39?.2:0),x,y,0,0,.3);if(abs(a-ab(y)-.7)<h&&y<41.5&&y>25.4)return cor(rc,q<1.5&&((y|0)%5===0)?0:LUZ);if(a>5.4&&a<8.6&&abs(y-36.4)<h)return cor(rc,LUZ);if(q<1.5&&a>5.4&&a<7.4&&abs(y-35.2)<.55)return cor(A[2]);return null});
  E(m,'torso',[-6.2,6.2,40,44.4,-5.8,5.8],B[4],function(x,y,z){var r=hypo(x/5.4,z/5);return r>.76&&r<1.13?tom(B,.92,x,y,z,0,.3):null});
  [-1,1].forEach(function(s){braco(m,s,y=>3.2-(y>39.5?(y-39.5)*.6:0),y=>y<24.6?3.6:3.2+(y<29?.25:0),
   function(X,y,z,t,q){var h=max(.55,q*.5);if(abs(y-38.6)<h&&t>.5)return cor(rc,LUZ);if(q<1.5&&abs(y-39.8)<.55&&t>.5)return cor(A[2]);if(X>1.2&&abs(z)<2.2){if(abs(y-36)<h)return cor(rc,LUZ);if(q<1.5&&abs(y-34.4)<.55)return cor(A[2])}return tom(B,.62+dobra(X+30,y,z,.3)*.6+z*.02-(y<31?.1:0),X,y,z,0,.4)},
   function(X,y,z,t,q){if(y<24.6)return y<22||y>24&&q<1.5?cor(0x16213f):cor(hs(floor(X*1.4),floor(y),floor(z*1.4))<.25?0xe9fdff:0x1fb6ea,LUZ);return tom(B,.66+dobra(X+30,y,z,.3)*.6+z*.02-(y>28?.1:0),X,y,z,0,.4)},B[3]);
   mao(m,s,0);perna(m,s,(X,y,z)=>y>17.8?tom(PEL,.66,X,y,z,PELE,.3):y>16.4?cor(rc,LUZ):tom(C.meia,.72+z*.05+dobra(X,y,z,.4)*.3,X,y,z,0,.35),C.meia[2]);tenis(m,s,C,0)});
  osso(m,'skirt','hip',0,26.5,0);saia(m,C.saia,{y0:17,li:risca2(rc)});
  selo(m,'head',MAPA.est,-10,62.2,8,12.8,7.4,{s:['#1fb2ea',LUZ],W:['#effeff',LUZ]},'#4fd8fb');selo(m,'head',MAPA.est,10.4,61.2,7.4,12.4,7.4,{s:['#7a3ff0',LUZ],W:['#efe0ff',LUZ]},'#8a5ad8')}};

// desenhos de peito que nao sao marca de ninguem: solzinho de raios soltos, prisma-borboleta, xis, triangulo
MAPA.sol=[['....o....','.o..o..o.','...ooo...','..oyyyo..','ooyyyyyoo','..oyyyo..','...ooo...','.o..o..o.','....o....'],['...o...','.o...o.','..yyy..','o.yyy.o','..yyy..','.o...o.','...o...'],['o.o.o','.yyy.','oyyyo','.yyy.','o.o.o']];
MAPA.asa=[['c.........o','cc.......oo','ccvv...mmoo','.cvvv.mmmo.','..vvvpmmm..','..vvpppmm..','.cvv.p.mmo.','.cc.....oo.'],['c.....o','cvv.mmo','.vvpmm.','.vv.mm.','cv...mo'],['c...o','cvpmo','.v.m.']];
MAPA.xis=[['aa...bb','aaa.bbb','.aaabb.','..aab..','.bbaaa.','bbb.aaa','bb...aa'],['a...a','.a.a.','..a..','.a.a.','a...a'],['a.a','.a.','a.a']];
MAPA.tri=[['....t....','...tTt...','...t.t...','..t...t..','..t...t..','.t.....t.','.tttttttt'],['...t...','..t.t..','..t.t..','.t...t.','ttttttt'],['..t..','.t.t.','ttttt']];
MAPA.tri[0][6]='ttttttttt';
// tenis fechado e sapato: cano baixo, sola e risca proprias
function sapato(m,s,C,o){var h=s<0?'L':'R',cx=4.4,T=C.tenis;
 E(m,'shin'+h,[cx*s-3.7,cx*s+3.7,-4,(o.alt||6)-4,-4.5,7.2],T[2],function(x,y,z,q){y+=4;var X=x-cx*s,b=z>3?1-pow((z-3)/5.2,2.4)*.6:z<-2?1-pow((-2-z)/3,2)*.35:1,w=(y<1.4?3.6:3.3)*b,alt=z>3.4?3.2-(z-3.4)*.3:z>1.4?4.2:o.alt||6;if(abs(X)>w||y>alt||z<-4.3)return null;if(y<1.4){if(o.salto&&z>-1.6&&z<1.6&&y<1&&q<1.5)return null;return cor(C.sola,o.solaLuz?LUZ:0)}var c=o.f&&o.f(X,y,z,q);return c||tom(T,.5+y*.05+z*.02,x,y,z,o.mt||0,.35)})}
Object.assign(VESTE,{
 site:function(m,C,ev){var B=C.blusa,W=C.barra,rc=C.risca,ab=y=>.7+(y-29)*.30;
  tronco(m,23.6,43.4,8.9,6.5,B[2],y=>[y<27?8.5:y<31?7.9:y<38?8.5:max(3,8.7-pow(y-38,1.7)*.4),y<27?6.1:y<33?5.8:6.2-(y>38?(y-38)*.42:0)],
   function(x,y,z){var a=abs(x);if(z>0&&y>29&&a<ab(y))return tom(W,.72+dobra(x,y,z)*.3,x,y,z,0,.3);return tom(B,.50+dobra(x,y,z)*.35+z*.012,x,y,z,0,.3)},
   function(x,y,q){var a=abs(x),h=max(.55,q*.5),w=y>39.4?1.7:1+(40-y)*.10;if(y>39.4&&y<43&&a>1.5&&a<4.8-(43-y)*.3)return cor(0xffffff);if(y>29.4&&a<=min(w,ab(y)+.4)&&y<41.4)return tom(C.grav,.45+x*.16+(y>39.4?.25:0),x,y,0,0,.3);if(y>29&&y<41&&a>=ab(y)&&a<ab(y)+2.2-(y<32?(32-y)*.6:0))return tom(B,.78,x,y,0,0,.2);
    if(a<.8&&abs(y-27.6)<h)return cor(0xffc94a,OURO);if(y<25)return cor(rc);if(q<1.5&&x>4.4&&x<7.4&&abs(y-35)<.55)return cor(B[4]);return null});
  // cracha e lenco no bolso
  selo(m,'torso',[['aaaaa','wwwww','wgwkk','wgwww','wwwkk','wwwww'],['aaa','wgw','www']],-5.4,33.2,5,7.9,4.6,{a:'#2fc98a',w:'#ffffff',g:'#ad5a2f',k:'#8d97ad'},'#ffffff');selo(m,'torso',MAPA.cor.slice(2),5.6,36.6,5,7.4,3.4,{a:'#22b878',b:'#6ff0b8',w:'#eafff4',c:'#0f7a52'},'#22b878');
  [-1,1].forEach(function(s){braco(m,s,y=>3.2-(y>39.5?(y-39.5)*.55:0),y=>y<22.4?2.7:3.05,
   (X,y,z)=>tom(B,.5+dobra(X+30,y,z,.3)*.45+z*.02,X,y,z,0,.35),(X,y,z,t,q)=>y<22.4?tom(W,.85,X,y,z,0,.3):y<23.4&&X>1.4&&abs(z)<1?cor(0xffc94a,OURO):y<23.8&&q<1.5?cor(B[1]):tom(B,.52+dobra(X+30,y,z,.3)*.45+z*.02,X,y,z,0,.35),B[2]);
   mao(m,s,s>0);perna(m,s,(X,y,z)=>tom(C.meia,.62+z*.06,X,y,z,0,.3),C.meia[2]);sapato(m,s,C,{alt:4.4,salto:1,mt:COURO,f:(X,y,z)=>y>2.6&&abs(X)<1.2&&z>1.6&&z<3.2?cor(0xffc94a,OURO):null})});
  osso(m,'skirt','hip',0,26.5,0);saia(m,C.saia,{y0:14,ab:.52,n:8,li:(y,q,f,db)=>abs(y-15.6)<max(.52,q*.5)?cor(G.mul(rc,db?.6:.95)):null});
  selo(m,'head',MAPA.cor,-9.4,62.6,10.2,13.4,7.4,{a:['#22c884',LUZ],b:['#6ff0b8',LUZ],w:['#f2fff8',LUZ],c:['#119a60',LUZ]},'#2fe09a');
  // lapis atras da orelha
  E(m,'head',[11.6,13.8,54.5,57,-5,8.6],'#ffc531',function(x,y,z,q){var a=x-12.8,b=y-55.8;return a*a+b*b<max(.8,q*q*.4)?z>7?cor(0x2a2228):z>5.4?cor(0xf3d3a8):z<-3.6?cor(0xe8788a):cor(0xffc531):null})},
 muse:function(m,C,ev){var B=C.blusa,A=C.barra,rc=C.risca;
  tronco(m,24,43,9.8,7.3,B[2],y=>[y<27.2?8.4:y<33?9.4:y<37.6?9.6:max(2.8,8.8-pow(y-37.6,1.5)*.55),y<27.2?6:y<33?6.8:y<37.6?7:max(3,5.6-(y-37.6)*.4)],
   function(x,y,z){var a=abs(x);if(y>37.6)return abs(a-6)<.9?cor(0xd9cdf2):y<39.4&&a<5?tom(A,.9,x,y,z,0,.2)&&cor(0xe9e4f4):tom(PEL,.80-(z<0?.1:0),x,y,z,PELE,.3);if(y>34.2)return tom(A,.62+(floor(x)&1?.2:-.08)+(y>36.8?.15:0),x,y,z,0,.3);if(y<27.2)return tom(A,.4+(floor(x)&1?.2:-.12),x,y,z,0,.3);return tom(B,.48+dobra(x,y,z)*.55+z*.015,x,y,z,0,.35)},
   function(x,y,q){return y>34.2&&y<37.4?tom(A,.7+(floor(x)&1?.2:-.08),x,y,0,0,.3):null});
  selo(m,'torso',MAPA.asa,0,30.6,5.4,8.4,10.4,{c:['#38d0f8',LUZ],v:['#7a62ff',LUZ],p:['#ffffff',LUZ],m:['#f050b0',LUZ],o:['#ffb23a',LUZ]},'#a64af0');
  // fone no pescoco
  E(m,'torso',[-8.6,8.6,39.4,42.6,-7.4,5],'#1e1b25',function(x,y,z,q){var r=hypo(x/7.4,(z+.6)/6);return abs(r-1)<.13+q*.03&&abs(y-41)<1.1?cor(y>41.4&&q<1.5?rc:0x201d28,y>41.4&&q<1.5?LUZ:0):null});
  [-1,1].forEach(function(s){E(m,'torso',s<0?[-9.6,-2.6,36.8,43.8,3.4,8.8]:[2.6,9.6,36.8,43.8,3.4,8.8],'#1e1b25',function(x,y,z,q){var a=(x-s*6.1)/3.3,b=(y-40.3)/3.3,r=a*a+b*b;if(r>1)return null;if(z>7.9)return r<.14?cor(rc,LUZ):r<.55?cor(0x2b2733):null;if(z>6.8&&r>.52)return cor(rc,LUZ);return cor(r>.6?0x15121b:0x2b2733)})});
  [-1,1].forEach(function(s){braco(m,s,y=>y>36.2?2.7-(y>40?(y-40)*.5:0):3.7,y=>y<23?3.1:3.5+(y<30?(30-y)*.08:0),
   (X,y,z)=>y>36.2?tom(PEL,.80,X,y,z,PELE,.3):y>34.8?tom(A,.75,X,y,z,0,.3):tom(B,.46+dobra(X+30,y,z,.3)*.6+z*.02,X,y,z,0,.4),(X,y,z,t,q)=>y<23?y<21.8&&q<1.5?cor(rc):tom(A,.55+(floor(at2(X,z)*4)&1?.22:-.1),X,y,z,0,.3):tom(B,.46+dobra(X+30,y,z,.3)*.6+z*.02,X,y,z,0,.4),B[2]);
   mao(m,s,1);perna(m,s,(X,y,z,x,q)=>s<0&&abs(y-14.8)<max(.7,q*.5)?cor(rc):y<3.6?tom(C.meia,.6,X,y,z,0,.3):y<4.8?cor(rc):tom(PEL,.76+z*.02,X,y,z,PELE,.3),PEL[3]);sapato(m,s,C,{alt:6,solaLuz:1,f:(X,y,z,q)=>abs(X)<1.5&&z>.8&&z<3.8&&y>2.6&&(floor(z)&1)?cor(0xcbb8ee):y>5.2?cor(rc):null})});
  osso(m,'skirt','hip',0,26.5,0);saia(m,C.saia,{y0:17,n:12,li:(y,q,f,db)=>{var h=max(.52,q*.5);return abs(y-18.4)<h||q<1.5&&f>.32&&f<.44?cor(G.mul(rc,db?.55:.95)):q<1.5&&abs(y-21.2)<h?cor(0x5a3a86):y>24.6&&y<25.8?cor(0x15121b):null}});
  // celular na mao direita
  E(m,'foreR',[LX[2]-1.2,LX[2]+1.4,12.6,24.6,2.6,9.4],'#16141c',function(x,y,z){var a=y-18.6,b=z-6;return abs(a)<5.6&&abs(b)<3.1&&abs(a)+abs(b)<8.2?x<LX[2]-.1&&abs(a)<4.6&&abs(b)<2.3?cor(b*.3+a*.1>.2?0x7a62ff:0x38d0f8,LUZ):a<-2.8&&b>.2&&hypo(a+4,b-1.6)<1.4?cor(0x5a5668,METAL):cor(0x1a1822):null});
  selo(m,'head',MAPA.tri,-9.6,62.4,9.6,12.8,7.6,{t:['#46e0ff',LUZ],T:['#46e0ff',LUZ]},'#46e0ff')},
 claude:function(m,C,ev){var B=C.blusa,A=C.barra,rc=C.risca;
  tronco(m,22.6,43.2,9.8,7.2,B[2],y=>[y<25.6?8.6:y<32?9.6:y<38?9.2:max(2.6,9.1-pow(y-38,1.7)*.42),y<25.6?6.2:y<32?7:6.8-(y>38?(y-38)*.42:0),.2],
   function(x,y,z){return y<25.6?tom(A,.5+(floor(x)&1?.2:-.12),x,y,z,0,.3):tom(B,.48+dobra(x,y,z)*.6+z*.016-(y<30?.06:0),x,y,z,0,.4)},
   function(x,y,q){var a=abs(x),h=max(.5,q*.5),l=5.6+(31.4-y)*.28;if(a<h)return cor(rc,q<1.5&&(floor(y)%3)?0:LUZ);if(q<1.5&&abs(a-3)<.55&&y>(x<0?33.6:32)&&y<41)return cor(y<(x<0?35:33.4)?rc:0x6a6472);if(y>26.6&&y<31.6&&a<l+.3&&a>.9)return y>31.6-max(1,q)&&a<4.8||a>l-.7?cor(A[0]):tom(B,.56,x,y,0,0,.2);return null});
  E(m,'torso',[-10,10,33.8,45.2,-11.7,7.8],B[2],function(x,y,z){var r=hypo(x/7.7,(z+1.6)/6.7),a=(r-1)*6.2,b=y-42.2-(z<-2?.8:z>2?-1.7:0);if(a*a+b*b<6.4)return a*a+b*b<2.4&&y>42?cor(A[0]):tom(B,.56+(y-42)*.05+dobra(x,y,z)*.5,x,y,z,0,.35);r=P23(x/7.4)+P23((y-39.2)/5.4)+P23((z+7.6)/4.1);return r<1?tom(B,.5+dobra(x,y,z)*.5-(y<37?.12:0),x,y,z,0,.35):null});
  selo(m,'torso',MAPA.sol,5.2,36,5,7.9,7,{o:'#f0803c',y:'#ffb060'},'#f0803c');
  [-1,1].forEach(function(s){braco(m,s,y=>3.5-(y>39.5?(y-39.5)*.62:0),y=>y<24?2.9:3.4+(y<30?(30-y)*.09:0),
   (X,y,z)=>tom(B,.46+dobra(X+30,y,z,.3)*.65+z*.02,X,y,z,0,.4),(X,y,z,t,q)=>y<24?tom(A,.5+(floor(at2(X,z)*4)&1?.22:-.1),X,y,z,0,.3):tom(B,.46+dobra(X+30,y,z,.3)*.65+z*.02,X,y,z,0,.4),B[2]);
   mao(m,s,s>0);perna(m,s,(X,y,z,x,q)=>y<3.4?tom(C.meia,.95,X,y,z,0,.3):q<1.5&&X>2.3&&abs(z)<.6?cor(0xd9a066):tom(C.meia,.52+z*.05+dobra(X,y,z,.4)*.6-(abs(y-12.5)<1.4&&z>0?-.2:0),X,y,z,0,.4),C.meia[2],1.12);tenis(m,s,{tenis:C.tenis,risca:H('#f0803c'),sola:C.sola},0)});
  calcao(m,C.meia[1]);
  // notebook aberto no braco esquerdo: tampa pra frente com o solzinho aceso
  var cx=-LX[1]+1.4;osso(m,'esc','foreL',cx,20,4);
  E(m,'esc',[cx-6.6,cx+6.6,12.6,23.4,3.2,5.2],'#4a4a56',function(x,y,z,q){if(abs(x-cx)>6.4)return null;var t=z>4.4-(q>1.5?.5:0);if(z<3.5&&q<1.5)return null;return t&&y>16.4&&y<21.6&&abs(x-cx)<5.4?cor((floor(x)+floor(y))&1?0x23212c:0x3a3846):t&&y<15.4&&abs(x-cx)<1.8?cor(0x6a6a78):cor(0x565664,METAL)});
  E(m,'esc',[cx-6.6,cx+6.6,11.2,13,3.6,14.2],'#3a3a44',function(x,y,z,q){if(abs(x-cx)>6.4||z<4)return null;return y>12.1&&q<1.5||q>1.5&&y>12?abs(x-cx)<5.6&&z>5&&z<13.2?cor(z>11&&x<cx?0xffd8b0:(floor(z)&1)&&hs(floor(x),floor(z),3)<.6?0xffa860:0x3a2430,LUZ):cor(0x2a2a34):cor(0x4a4a58,METAL)});
  var S=[[-1.6,0,0,4],[0,-2,0,0]];E(m,'esc',[cx-3.6,cx+3.6,10,11.3,5.4,12.6],'#ff8a3c',function(x,y,z,q){if(y<11.3-max(1,q))return null;var a=x-cx,b=z-9,r=hypo(a,b);if(r<1.5)return cor(0xffb060,LUZ);if(r<2.1||r>3.5)return null;var g=at2(b,a)/PI*4;return abs(((g+.5)%1+1)%1-.5)<.26?cor(0xff8a3c,LUZ):null});
  // haste dos oculos
  [-1,1].forEach(function(s){E(m,'head',s<0?[-12.4,-11,54,55.4,-1,8.4]:[11,12.4,54,55.4,-1,8.4],'#1a1418',function(){return cor(0x1a1418)})})},
 voz:function(m,C,ev){var B=C.blusa,A=C.barra,rc=C.risca;
  tronco(m,24,43.2,8.4,6.4,B[3],y=>[y<26.6?7.1:y<31?7.2:y<37?8:max(2.8,8.1-pow(y-37,1.6)*.42),y<26.6?5.2:y<31?5.4:6-(y>38?(y-38)*.42:0)],
   function(x,y,z){var a=abs(x);if(y<25.6)return cor(rc);if(a>7&&y>32||y>40&&a>4.4)return cor(rc);return tom(B,.66+dobra(x,y,z)*.5+z*.016,x,y,z,0,.35)},
   function(x,y,q){var a=abs(x),h=max(.55,q*.5),c=(x-(38-y)*-.12),w=y>39?1.7:y>30?1.2+(40-y)*.10:max(.5,(y-26)*.7);if(y>39.4&&y<43&&a>1.5&&a<5.2-(43-y)*.35)return y<40.6||a>4.2-(43-y)*.35?cor(rc):cor(0xffffff);if(abs(c)<=w&&y<41.4&&y>26)return abs(y-32.6)<h||q<1.5&&abs(y-30.4)<h?cor(0x1b1d26):tom(C.grav,.5+c*.15+(y>39?.2:0),x,y,0,0,.3);if(q<1.5&&(x>4.4&&x<6.8&&abs(y-35.4)<.6||x<-4.4&&x>-6.6&&abs(y-29.6)<.6))return cor(rc,LUZ);return null});
  [-1,1].forEach(function(s){braco(m,s,y=>y>34.6?2.6-(y>40?(y-40)*.5:0):3.3+(34.6-y)*.06,y=>y<22?4.4:3.4+(y<30?(30-y)*.12:0),
   (X,y,z,t,q)=>y>34.6?q<1.5&&X>1.2&&abs(abs(z)-.9)<.5&&y>36.4&&y<38.8?cor(rc):tom(PEL,.80,X,y,z,PELE,.3):y>33.4-(q>1.5?.8:0)?cor(rc,LUZ):tom(C.meia,.5+dobra(X+30,y,z,.3)*.6+z*.02,X,y,z,0,.35),
   (X,y,z,t,q)=>y<22.2?cor(rc,LUZ):X>1.6&&abs(z)<1.6&&y>24&&y<28&&q<1.5?cor(hs(floor(X),floor(y),floor(z))<.4?0xccfff4:0x2fe0d2,LUZ):tom(C.meia,.5+dobra(X+30,y,z,.3)*.6+z*.02,X,y,z,0,.35),C.meia[2]);
   mao(m,s,s>0);perna(m,s,(X,y,z,x,q)=>y>17?tom(PEL,.72,X,y,z,PELE,.3):y>15.6?cor(rc,LUZ):X>1.8&&abs(z)<.7&&q<1.5?cor(rc):tom(C.meia,.55+z*.06,X,y,z,COURO,.35),C.meia[2],1.06);sapato(m,s,C,{alt:6,solaLuz:1,mt:COURO,f:(X,y,z)=>y>5?cor(rc):null})});
  osso(m,'skirt','hip',0,26.5,0);saia(m,C.saia,{y0:17.4,n:12,li:(y,q,f,db)=>y<18.4+(q>1.5?q-1.2:0)?cor(G.mul(rc,db?.55:.95)):y>24.4&&y<25.6?cor(0x3c4050):null});
  // fone com antena e microfone de boca
  E(m,'head',[-15.6,15.6,54,71.8,-1.2,2.6],'#1b1d26',function(x,y,z,q){var X=x/14.6;if(abs(X)>=1)return null;var k=pow(max(0,1-P27(X)),1/2.7),Y=55.5+15.2*pow(k,1.05);if(abs(X)<.93?abs(y-Y)>max(.9,q*.55):abs(hypo(X,(y-55.5)/15.2)-1)>.07+q*.02)return null;return z>max(.2,1.4-q)&&z<1.5?cor(rc,LUZ):cor(0x1b1d26)});
  [-1,1].forEach(function(s){E(m,'head',s<0?[-17,-12.4,48.4,59.6,-5,5.6]:[12.4,17,48.4,59.6,-5,5.6],'#1b1d26',function(x,y,z,q){var a=x*s,b=(y-54)/5.4,c=(z-.3)/5.1,r=b*b+c*c;if(r>1)return null;if(a>16.2-(q>1.5?.8:0))return r<.09?cor(0x1b1d26):r<.42?cor(0x2fe0d2,LUZ):null;if(a>14.6&&r>.62)return cor(rc,LUZ);return cor(r>.6?0x14151c:0x292c38)});
   E(m,'head',s<0?[-16.2,-12.2,60,72.4,-1.6,3.4]:[12.2,16.2,60,72.4,-1.6,3.4],'#1b1d26',function(x,y,z,q){var a=x*s-13-(y-60)*.12,b=z-.9;if(abs(a)>max(.9,q*.5)||abs(b)>2.2-(y-60)*.05||y>71.6-abs(b)*1.2)return null;return abs(b)>1.3&&q<1.5?cor(rc,LUZ):cor(0x20232e)})});
  m.tu('head',[[-13.6,51,3],[-12.6,47.6,8.4],[-7.6,46.2,12.4]].map(p=>[p[0]*U,(p[1]-44.5)*U,p[2]*U,.7*U]),0x1b1d26,{});m.el('head',-7*U,1.8*U,12.8*U,2.4*U,2.4*U,2.4*U,'#2fe0d2',{m:'luz'});
  selo(m,'head',MAPA.xis,-9.4,63.6,10,12.8,5.8,{a:['#1fd0a0',LUZ],b:['#5ff0c8',LUZ]},'#1fd0a0')}});
// vestido da fusao: corpete branco e ouro, mangas soltas que viram as seis cores, saia de ceu com seis gomos
VESTE.super=function(m,C,ev){var B=C.blusa,rc=C.risca,ou=(x,y,z,t)=>tom(OU,t==null?.6:t,x,y,z,OURO,.35),gomo=a=>{var u=((a/PI/2+.5)*6%6+6)%6;return[SEIS[[3,4,0,1,5,2][floor(u)]],u-floor(u)]};
  tronco(m,24,43.4,9.2,6.9,B[3],y=>[y<27.4?7.6:y<31?7.3:y<38?8.3:max(2.7,8.4-pow(y-38,1.7)*.42),y<27.4?5.5:y<31?5.4:6.1-(y>38?(y-38)*.42:0)],
   function(x,y,z){var a=abs(x);if(y>39.2&&z>0&&a<3.6-(y-39.2)*.3)return tom(PEL,.72,x,y,z,PELE,.3);if(y<27.4)return ou(x,y,z,.45);if(a>5.6&&y<37)return tom(C.saia,.62+dobra(x,y,z)*.4+z*.02,x,y,z,0,.3);return tom(B,.70+dobra(x,y,z)*.45+z*.018-(y<30?.08:0),x,y,z,0,.35)},
   function(x,y,q){var a=abs(x),h=max(.55,q*.5),v=39.4-a*1.05;if(a<5&&abs(y-v)<h*1.2&&y>33.6)return ou(x,y,0,.75);if(abs(a-5.6)<h&&y<37&&y>27)return ou(x,y,0,.6);if(a<h&&y>27&&y<32.4)return ou(x,y,0,.7);if(y>26.6&&y<28&&a<8)return ou(x,y,0,.8);return null});
  selo(m,'torso',MAPA.fus,0,35.6,5.6,9,8.6,{g:['#2fd08c',LUZ],b:['#5a9cff',LUZ],v:['#a88cff',LUZ],p:['#f05cb4',LUZ],o:['#ff9650',LUZ],t:['#46d4c8',LUZ],y:['#ffc531',LUZ],W:['#ffffff',LUZ]},'#ffc531');
  // gola alta de ouro atras do pescoco
  E(m,'torso',[-8.4,8.4,39.6,46.4,-7.4,4],'#ffffff',function(x,y,z,q){var r=hypo(x/(6+(y-40)*.32),(z+.8)/(5.2+(y-40)*.3));return z<1.6&&r>.86-q*.04&&r<1.1&&y<45.8-(z>-2?(z+2)*.9:0)?y>44.6-(z>-2?(z+2)*.9:0)||y<40.6?ou(x,y,z):tom(B,.8,x,y,z,0,.3):null});
  [-1,1].forEach(function(s){var K=s<0?[SEIS[0],SEIS[5],SEIS[1]]:[SEIS[4],SEIS[3],SEIS[2]];braco(m,s,y=>y>36.4?2.7-(y>40?(y-40)*.5:0):3.2+(36.4-y)*.05,y=>y<24?3.5+(24-y)*.62:3.3+(y<30?(30-y)*.08:0),
   (X,y,z,u,q)=>y>36.4?tom(PEL,.78,X,y,z,PELE,.3):y>35.2-(q>1.5?.6:0)?ou(X,y,z):tom(B,.70+dobra(X+30,y,z,.3)*.5+z*.02,X,y,z,0,.35),
   function(X,y,z,u,q){if(y<22.2-(q>1.5?-.6:0))return ou(X,y,z,.7);var k=(30.4-y)/8.2;if(k<.12)return tom(B,.72,X,y,z,0,.35);var P=K[k<.42?0:k<.72?1:2];return hs(floor(X),floor(y),floor(z))<(k<.2?.5:1)?tom(P,.56+z*.03+dobra(X+30,y,z,.3)*.3,X,y,z,ev>1&&k>.4?LUZ:0,.35):tom(B,.7,X,y,z,0,.3)},B[3]);
   mao(m,s,s>0);perna(m,s,(X,y,z)=>y>19.4?tom(PEL,.70,X,y,z,PELE,.3):y>17.8?ou(X,y,z):abs(X)<.6&&z>1?ou(X,y,z,.7):tom(C.meia,.72+z*.05,X,y,z,0,.3),C.meia[2]);sapato(m,s,C,{alt:6.4,f:(X,y,z,q)=>y>5.2?ou(X,y,z):z>4.2&&y<3.4?ou(X,y,z,.7):null})});
  osso(m,'skirt','hip',0,26.5,0);saia(m,C.saia,{y0:15.6,ab:1.06,n:18,li:function(y,q,f,db,x,z){var g=gomo(at2(x,z)),k=(27-y)/11.4;if(y<16.8+(q>1.5?q-1.2:0))return ou(x,y,z,.7);if(g[1]<.07+q*.012||g[1]>.94-q*.01)return ou(x,y,z,.55);if(k>.42+hs(floor(x),floor(z),4)*.14)return tom(g[0],(db?.2:.5)+f*.2,x,y,z,ev>1&&k>.72&&!db?LUZ:0,.3);return q<1.5&&hs(floor(x*1.3),floor(y*1.3),floor(z*1.3))<.05?cor(0xfff3c0,LUZ):null}});
  // os sete cristais rodando em volta dela
  osso(m,'halo2','hip',0,13,0);for(var i=0;i<7;i++)(function(i){var a=i/7*PI*2,r=23,X=sin(a)*r,Z=cos(a)*r,Y=13+(i%2?2:-2),c=SETE[i];E(m,'halo2',[X-2.4,X+2.4,Y-3.6,Y+3.6,Z-2.4,Z+2.4],c,function(x,y,z){x-=X;y-=Y;z-=Z;var d=(abs(x)+abs(z))/2+abs(y)/3.4;return d<1?cor(d<.45?0xffffff:x+z>0?c:G.mix(c,0xffffff,.35),LUZ):null})})(i)};
// ---------------------------------------------------------------------------
// ARMAS
// ---------------------------------------------------------------------------
// peca inclinada: f recebe a coordenada ja destorcida; ry fica livre (disco encara a camera)
function torta(m,n,b,p,inc,c,f){var A=m.AB[n],X0=99,X1=-99,Y0=99,Y1=-99,Z0=99,Z1=-99,cx=cos(inc[0]),sx=sin(inc[0]),cz=cos(inc[1]),sz=sin(inc[1]),cy=cos(inc[2]||0),sy=sin(inc[2]||0);
 // ida: gira em y (disco), depois z, depois x
 function vai(x,y,z){var a=x*cy+z*sy,c1=-x*sy+z*cy;x=a;z=c1;a=x*cz-y*sz;var b1=x*sz+y*cz;return[a,b1*cx-z*sx,b1*sx+z*cx]}
 for(var i=0;i<8;i++){var q=vai(b[i&1],b[2+(i>>1&1)],b[4+(i>>2&1)]);X0=min(X0,q[0]);X1=max(X1,q[0]);Y0=min(Y0,q[1]);Y1=max(Y1,q[1]);Z0=min(Z0,q[2]);Z1=max(Z1,q[2])}
 E(m,n,[p[0]+X0-.5,p[0]+X1+.5,p[1]+Y0-.5,p[1]+Y1+.5,p[2]+Z0-.5,p[2]+Z1+.5],c,function(x,y,z,s){x-=p[0];y-=p[1];z-=p[2];var a=y*cx+z*sx,c1=-y*sx+z*cx,d=x*cz+a*sz;a=-x*sz+a*cz;x=d*cy-c1*sy;z=d*sy+c1*cy;return x<b[0]-.2||x>b[1]+.2||a<b[2]-.2||a>b[3]+.2||z<b[4]-.3||z>b[5]+.3?null:f(x,a,z,s)})}
var ARMA={
 gpt:function(m,C,ev){var p=[LX[2],18.8,.8],I=[-.16,-.31],M=L6(['#4a2614','#6b3a1e','#8d5229','#b0713a']);osso(m,'wR','foreR',p[0],p[1],p[2]);
  torta(m,'wR',[-2,2,-28,24,-2,2],p,I,'#8d5229',function(x,y,z,q){var r=x*x+z*z,b=abs(y+27)<1.6||abs(y+18)<1.1||abs(y-14)<1.1||abs(y-21.4)<1.4;if(b)return r<4.4?tom(OU,.6,x,y,z,OURO,.4):null;return r<max(1.5,q*q*.6)?tom(M,.4+(((floor(y/2+20)+(x>0?1:0)+(z>0?2:0))&3)===0?.35:0),x,y,z,MAD,.3):null});
  torta(m,'wR',[-19,19,12,50,-1.6,1.6],p,I.concat(.42),'#ffcf4a',function(x,y,z,q){y-=31;var r=hypo(x,y),h=max(1.05,q*.55);if(r<4.2)return r<4&&x*x+y*y+z*z*3<17?cor(r<2.6?0xfffbe0:0xffd23f,LUZ):null;if(abs(z)>h)return null;if(r>6.2&&r<8.5)return tom(OU,.5+(y*.5-x*.3)*.04+(r>7.6?.12:0),x,y,z,OURO,.35);if(ev>1&&abs(r-15.4-ev*.4)<h*.7)return x>-7&&(at2(y,x)*8+40)%6.283<5?cor(ev>2?0xfff4c0:0xffd766,LUZ):null;if(r<8.4||r>14)return null;var a=at2(y,x)/PI*4,f=abs(((a%1)+1)%1-.5)*2,L=round(a)&1?11.2:13.8;if(ev>1&&!(round(a)&1)&&r<L-1&&f>.72)return cor(0xfff0a8,LUZ);return r<L&&f>.42+(r-8.4)/(L-8.4)*.5?tom(OU,.8-(r-8.4)*.05,x,y,z,OURO,.3):null});
  m.st='cast';m.A.tip='wR'},
 manus:function(m,C,ev){var p=[LX[2],18.8,.8];osso(m,'wR','foreR',p[0],p[1],p[2]);
  // tela de luz em cima da mao
  torta(m,'wR',[-7,7,3.6,21.6,-1.2,1.2],[p[0]+3.4,p[1]+.6,p[2]-1],[0,0],'#2ed0f5',function(x,y,z,q){var h=max(.6,q*.52);if(abs(z)>h)return null;y-=12.6;var a=6.6-abs(x),b=8.6-abs(y),k=max(1,q);if(a<0||b<0||a+b<1.6)return y<-10?null:null;if(a<k||b<k)return cor(0x5ff0ff,LUZ);if(q<1.5&&(a<k*2||b<k*2))return cor(0x0f2f6e,VIDRO);var l=ES7[3-floor((y-.6)/k+.5)],i=floor(x/k+3.5);l=l&&l[i];if(l&&l!=='.')return cor(l==='s'?0x7ee8ff:0xffffff,LUZ);if(q<1.5&&y<-5.4&&y>-6.5&&abs(x)<4)return cor(0x8ab6ff,LUZ);return cor((floor(x)+floor(y)&3)?0x123a86:0x1d52b4,VIDRO)});
  torta(m,'wR',[-2.4,2.4,1.2,4.6,-2.4,2.4],p,[-.12,-.12],'#5ff0ff',function(x,y,z){y-=2.8;return abs(x)+abs(y)+abs(z)<2.5?cor(abs(x)+abs(y)+abs(z)<1.4?0xffffff:0x5ff0ff,LUZ):null});
  // cartas flutuando
  [[-23,57,-3,0,0],[-22,33,5,0,0]].forEach(function(c,i){var n='bee'+i;osso(m,n,'torso',c[0],c[1],c[2]);torta(m,n,[-5.8,5.8,-7.6,7.6,-1,1],[c[0],c[1],c[2]],[0,c[4],c[3]],'#5ff0ff',function(x,y,z,q){if(abs(z)>max(.5,q*.52))return null;var a=5.6-abs(x),b=7.4-abs(y),k=max(1,q);if(a<0||b<0)return null;if(a<k||b<k)return a+b<k?null:cor(0x5ff0ff,LUZ);var l=ES7[3-floor(y/k+.5)],r=l&&l[floor(x/k+3.5)];return r&&r!=='.'?cor(r==='s'?0x7ee8ff:0xffffff,LUZ):cor(0x123682,VIDRO)})});
  m.st='cast';m.A.tip='wR'}};
var ES7=['...s...','...s...','sssWsss','.sWWWs.','..sWs..','.ss.ss.','.s...s.'];

// cetro da fusao: haste branca, sol no meio e os sete cristais no lugar dos raios
ARMA.super=function(m,C,ev){var p=[LX[2],18.8,.8],I=[-.16,-.31],M=C.blusa;osso(m,'wR','foreR',p[0],p[1],p[2]);
  torta(m,'wR',[-2.2,2.2,-30,23,-2.2,2.2],p,I,'#ffffff',function(x,y,z,q){var r=x*x+z*z,b=abs(y+28.4)<1.8||abs(y+17)<1.1||abs(y-12)<1.1||abs(y-20.6)<1.6;if(b)return r<4.8?tom(OU,.6,x,y,z,OURO,.4):null;if(r>max(1.7,q*q*.6))return null;var k=((y+30)*.5+at2(x,z)/PI*2)%6;return k<1&&q<1.6?cor(SEIS[floor((y+30)/9)%6][3],LUZ):tom(M,.7,x,y,z,METAL,.3)});
  torta(m,'wR',[-21,21,9,52,-1.8,1.8],p,I.concat(.42),'#ffcf4a',function(x,y,z,q){y-=30.6;var r=hypo(x,y),h=max(1.05,q*.55),a,i,b,d;if(r<5)return x*x+y*y+z*z*3<24?cor(r<2.4?0xffffff:r<3.8?0xfff0a0:0xffc531,LUZ):null;if(abs(z)>h)return null;if(r>7&&r<9.2)return tom(OU,.5+(y*.5-x*.3)*.04+(r>8.2?.12:0),x,y,z,OURO,.35);a=at2(x,y)/PI*3.5;i=round(a);b=(a-i)/3.5*PI*r;d=abs(b)/2.7+abs(r-14.2)/4.6;if(d<1)return cor(d<.4?0xffffff:b>0?SETE[(i%7+7)%7]:G.mix(SETE[(i%7+7)%7],0xffffff,.35),LUZ);
   if(ev>1&&abs(r-19.6)<h*.7&&abs(b)>.8)return cor(ev>2?0xfff4c0:0xffd766,LUZ);return null});
  m.st='cast';m.A.tip='wR'};
Object.assign(ARMA,{
 // martelo da obra: cabeca verde com coracao, cintas de ouro
 site:function(m,C,ev){var p=[LX[2],18.8,.8];osso(m,'wR','foreR',p[0],p[1],p[2]);var M=L6(['#4a2614','#6b3a1e','#8d5229','#b0713a']),V=L6(['#0b5c3c','#128254','#1fae72','#3fd796','#9af2c8']);
  torta(m,'wR',[-1.7,1.7,-1.7,1.7,-9,30],p,[0,0,.17],'#8d5229',function(x,y,z,q){var r=x*x+y*y,b=z<-7||abs(z-6)<1||abs(z-20)<1;return r<(b?2.9:max(1.5,q*q*.6))?b?tom(OU,.6,x,y,z,OURO,.4):tom(M,.5+((floor(z/2+20)+(x>0?1:0))&1?.2:0),x,y,z,MAD,.3):null});
  torta(m,'wR',[-6,6,-10.4,10.4,24.6,37],p,[0,0,.17],'#1fae72',function(x,y,z,q){z-=30.8;var a=abs(y),w=a>8?6:a>6.4?4.6:5.4,X=abs(x)/w,Z=abs(z)/w;if(a>10||X*X*X*X+Z*Z*Z*Z>1)return null;if(a>6.4&&a<=8)return tom(OU,.6,x,y,z,OURO,.35);return tom(V,a>8?.7:.5,x,y,z,METAL,.3)});
  m.st='smash'},
 // arco-lira: braco roxo que acende nas pontas, corda de luz
 muse:function(m,C,ev){var p=[-LX[2],18.8,.8];osso(m,'wL','foreL',p[0],p[1],p[2]);var cr=[0x38d0f8,0x7a62ff,0xc04af0,0xf050b0,0xffb23a];
  torta(m,'wL',[-1.7,1.7,-20,20,-8,12],p,[0,.5],'#a64af0',function(x,y,z,q){var h=max(.55,q*.52);if(abs(y)>19)return null;y*=1.42;x*=1-ev*.12;var a=abs(y);if(abs(z+5.4)<h*.9&&abs(x)<h*.9&&a<25)return cor(0xe3b0ff,LUZ);var Z=a<4?6.6-(4-a)*.4:a<20?6.6+sin((a-4)/16*PI)*3.2-(a-4)*.36:.84-(a-20)*1.02+(a>24?(a-24)*2:0),w=a<4?1.5:a<20?1.9-(a-4)*.05:1.1;if(abs(z-Z)>max(w,h)||abs(x)>max(a<4?1.4:1,h))return null;if(a<4)return a>3?cor(0xffc94a,OURO):cor(0x2b2733);if(z>Z+w*.2||a>21)return cor(cr[max(0,min(4,floor((y+27)/10.8)))],LUZ);return tom([0x3a1460,0x5a2292,0x7f35c4,0xa650ea],.5+(a>12?.2:0),x,y,z,METAL,.3)});
  m.st='bow'},
 // pena-lanca: caneta gigante, bico de brasa
 claude:function(m,C,ev){var p=[LX[2],18.8,.8];osso(m,'wR','foreR',p[0],p[1],p[2]);var K=L6(['#17141b','#26222c','#3a3542','#565062']);
  torta(m,'wR',[-1.9,1.9,-1.9,1.9,-24,36],p,[0,0,.13],'#3a3542',function(x,y,z,q){var r=x*x+y*y,b=z<-22||abs(z+12)<1||abs(z-10)<1||z>31.4;if(r>(b?3.4:max(1.7,q*q*.6)))return null;return b?tom(OU,.6,x,y,z,OURO,.4):abs(z-20)<9&&y<-.2&&q<1.5&&(floor(z)&1)?cor(0xff8a3c,LUZ):tom(K,.5,x,y,z,METAL,.3)});
  torta(m,'wR',[-4.4,4.4,-1.3,1.3,34,53],p,[0,0,.13],'#ff9448',function(x,y,z,q){z-=35;var w=z<3?2+z*.7:z<6?4.1:4.1*(1-(z-6)/11.4),a=abs(x),h=max(.6,q*.52);if(z<0||a>max(w,z<17?h:0)||abs(y)>(a<w-1.2?max(1.1,h):h))return null;if(a<h*.8&&z>4&&z<16)return cor(0x8a2c0c);if(hypo(a,z-5)<1.3&&q<1.5)return cor(0x8a2c0c);return a>w-1.1||z>13?cor(0xffe0b0,LUZ):cor(z<4?0xffc060:0xff9040,LUZ)});
  // plumas de luz na base do bico
  torta(m,'wR',[-7,7,-1,1,21,34],p,[0,0,.13],'#ffb080',function(x,y,z,q){x=abs(x);z-=33;if(abs(y)>max(.55,q*.52)||x<1.4)return null;var a=-z,k=x-1.4;return a>k*.8&&a<k*.8+4.4-k*.5&&x<6.6||a>5+k*.8&&a<8.4+k*.5&&x<5?cor(x>4?0xffd8a8:0xff9a50,LUZ):null});
  m.st='thrust';m.A.tip='wR'},
 // pedestal com microfone de anel
 voz:function(m,C,ev){var p=[LX[2],18.8,.8],I=[-.14,-.2],K=C.meia,rc=C.risca;osso(m,'wR','foreR',p[0],p[1],p[2]);
  torta(m,'wR',[-1.6,1.6,-25.6,20,-1.6,1.6],p,I,'#292c38',function(x,y,z,q){var r=x*x+z*z,b=abs(y+6)<1||abs(y-9)<1||y>18.4;return r<(b?2.8:max(1.3,q*q*.55))?b?cor(rc,LUZ):tom(K,.6,x,y,z,METAL,.3):null});
  torta(m,'wR',[-5.2,5.2,-27,-24.6,-5.2,5.2],p,I,'#1b1d26',function(x,y,z,q){var r=x*x+z*z;return r<27?y>-26+q*.3&&r>14?r>20?null:cor(rc,LUZ):cor(0x20232e,METAL):null});
  torta(m,'wR',[-7.6,7.6,18,34,-3.4,3.4],p,I.concat(.42),'#2fe0d2',function(x,y,z,q){y-=26.4;var r=hypo(x,y);if(abs(z)<max(.7,q*.52)&&r>5.6&&r<7.3)return cor(r>6.5?0x2fe0d2:0x1b1d26,r>6.5?LUZ:METAL);if(abs(x)<.8&&abs(z)<.8&&y<-3&&y>-6)return cor(0x3c4050);var a=x*x+z*z+(y>0?y*y:y*y*.34);if(a<11.4)return y<-1.4?y>-2.6?cor(rc,LUZ):cor(0x292c38,METAL):cor((floor(x)+floor(y)+floor(z))&1?0xd8dce6:0x8c93a6,METAL);return null});
  m.st='cast';m.A.tip='wR'}});

// ---------------------------------------------------------------------------
// EVOLUCAO: 1 ouro e capinha, 2 roupa de batalha com aureola, 3 forma divina
// ---------------------------------------------------------------------------
var GALA={gpt:{cp:['#0b4a35','#127150','#1c9a6c','#35c48c','#7fe6bb'],ac:'#6ff0b8',vs:'#',simb:['cor',0,37.3,8.2,{a:'#22b878',b:'#7ff5c4',w:'#ffffff',c:'#0f8a5c'}]},
 site:{cp:['#0a3a2b','#0f5a40','#167a56','#2ba274','#74d8ae'],ac:'#6ff0b8',me:['#1a2442','#33446e','#5a71a4','#8ba4d4','#d0dcf6'],simb:['cor',0,36,7,{a:'#22b878',b:'#7ff5c4',w:'#ffffff',c:'#0f8a5c'}]},
 muse:{cp:['#4a0f52','#7a1c80','#ab2fa4','#dc55c0','#ffa0e0'],ac:'#ff8ae0',me:['#1e1830','#372e56','#5a4d88','#8a7ac0','#cabcf0'],simb:['asa',0,33,10.4,{c:'#38d0f8',v:'#7a62ff',p:'#ffffff',m:'#f050b0',o:'#ffb23a'}]},
 claude:{cp:['#5a1f0c','#8e3516','#c75424','#ee7d3e','#ffb888'],ac:'#ffb060',me:['#1c181f','#332d38','#544a58','#83747f','#c4b2b4'],simb:['sol',0,36,9,{o:'#ff8a3c',y:'#ffd08a'}]},
 voz:{cp:['#064a48','#0a706c','#129a92','#2cc6ba','#8cf0e4'],ac:'#6ff5e8',simb:['nota',0,36,7,{a:'#2fe0d2',b:'#d8fffa'}]},
 super:{cp:['#1d1050','#34207e','#5236b4','#7a5ce0','#bda8ff'],ac:'#ffffff',me:['#8a82ae','#bdb6d8','#e4e0f2','#fbfaff','#ffffff'],simb:['fus',0,36,9,{g:'#2fd08c',b:'#5a9cff',v:'#a88cff',p:'#f05cb4',o:'#ff9650',t:'#46d4c8',y:'#ffc531',W:'#ffffff'}]},
 manus:{cp:['#1a1f6a','#2a349c','#4250cc','#6c82f0','#b4c4ff'],ac:'#7ff0ff',simb:['est',0,36,8,{s:'#39d6ff',W:'#ffffff'}]}};
MAPA.fus=[['....g....','.o..g..b.','..oyyyb..','..yyyyy..','..yyWyy..','..yyyyy..','..pyyyv..','.p..t..v.','....t....'],['...g...','.o.g.b.','..yyy..','..yWy..','..yyy..','.p.t.v.','...t...'],['o.g.b','.yyy.','.yWy.','.yyy.','p.t.v']];
MAPA.nota=[['..bbbbb','..b...b','..a...a','..a...a','aaa.aaa','aaa.aaa','.a...a.'],['.bbbb','.b..b','.a..a','aa.aa','aa.aa'],['.bb','.a.','aa.']];
for(k0 in GALA)GALA[k0].cp=L6(GALA[k0].cp),GALA[k0].ac=H(GALA[k0].ac),GALA[k0].me=GALA[k0].me&&L6(GALA[k0].me);
var AURA=L6(['#d8861e','#ffb432','#ffcf5a','#ffe48c','#fff3c0','#ffffff']),ACO=L6(['#59618a','#929cc0','#ccd3e6','#eef2fa','#ffffff']),DIV=L6(['#a87a2c','#dcb458','#f6e2a4','#fff6da','#ffffff']);
function evolui(m,q,C,ev){var K=GALA[q],cp=K.cp,ac=K.ac,longo=/gpt|site|claude|super/.test(q),SU=q==='super',ME=K.me||(ev>2?DIV:ACO),sk=m.bone.skirt?'skirt':'hip',ou=(x,y,z,t)=>tom(OU,t==null?.6:t,x,y,z,OURO,.35);
 // capinha aberta na frente, com barra de ouro
 var by=ev>1?35.4:33.4;if(q!=='muse'||ev>1)E(m,'torso',[-14.4,14.4,by,42.8,-11.6,9.4],cp[2],function(x,y,z,w){var k=42.6-y,rx=min(14.2,7+k*1.0),rz=min(9.4,5.8+k*.5),Z=z+1.2,X=x/rx;Z/=rz;var d=X*X+Z*Z;if(d>1||d<.62&&k>2)return null;if(z>0&&abs(x)<4.4+k*.55)return z<8&&abs(x)>3.4+k*.55&&d>.6?ou(x,y,z):null;if(longo&&z<-8.6)return null;var f=sin(at2(x,z)*9);return y<by+max(1.2,w)?ou(x,y,z,.62+f*.1):tom(cp,.50+f*.13+k*.01,x,y,z,0,.3)});
 // broche, cinto, pulseira e tornozeleira
 E(m,'torso',[-2.8,2.8,39,44,3.4,9],'#ffcf4a',function(x,y,z){var a=hypo(x,y-41.4);return a<2.5&&z>4&&z<8.2-a*.6?a<1.3?cor(ac,LUZ):ou(x,y,z):null});
 E(m,sk,[-9.4,9.4,24.6,27.4,-7.6,8.6],'#ffcf4a',function(x,y,z){var d=hypo(x/8.9,z/7.2);if(z>5.6&&hypo(x,y-26)<2.1)return hypo(x,y-26)<1?cor(ac,LUZ):ou(x,y,z,.8);return d<=1.01&&d>.7&&abs(y-26)<1?ou(x,y,z,.5):null});
 [-1,1].forEach(function(s){var h=s<0?'L':'R',c2=LX[2]-.2;
  if(ev<2){E(m,'fore'+h,[c2*s-4.6,c2*s+4.6,21.4,24.8,-4.6,4.6],'#ffcf4a',function(x,y,z,w){var a=hypo(x-c2*s,z);return abs(y-23)<max(.9,w*.5)&&a<4.5?ou(x,y,z):null});
   E(m,'shin'+h,[4.2*s-4,4.2*s+4,1.6,4.6,-4.2,4],'#ffcf4a',function(x,y,z){return y>2.4&&y<4.2&&hypo(x-4.2*s,z+.3)<3.7?ou(x,y,z):null})}
  else{ // ombreira em camadas, manopla e greva
   E(m,'arm'+h,s<0?[-17.2,-6.4,35,45,-6,6]:[6.4,17.2,35,45,-6,6],cp[2],function(x,y,z,w){var X=x*s-11,k=y>40?0:y>37.4?1:2,rx=[4.5,5.3,5.9][k],ry=[4.4,5.2,6.2][k],b=[40,37.4,35.4][k],Z=z/[4.8,5.4,5.7][k];if(X*X/(rx*rx)+(y-40)*(y-40)/(ry*ry)+Z*Z>1||X<-4)return null;if(y<b+max(.9,w*.7))return ou(x,y,z,.68);return k===1&&abs(z)<1.5&&X>3?cor(ac,LUZ):tom(k===1?cp:ME,.55+z*.03+X*.03,x,y,z,k===1?0:METAL,.3)});
   E(m,'fore'+h,[c2*s-5,c2*s+5,21,30.4,-5,5],ME[2],function(x,y,z,w){var X=x*s-c2+(y-22)*.07,r=4+(y-22)*.09,a=hypo(X,z);if(a>r||y>29.4+(X>1?.8:-1.4))return null;return y<22.6||y>28.4||abs(y-25.4)<.5&&w<1.5?ou(x,y,z):X>2.4&&abs(z)<1.2&&y>23.4&&y<28?cor(ac,LUZ):tom(ME,.55+z*.04,x,y,z,METAL,.3)});
   E(m,'shin'+h,[4.2*s-4.4,4.2*s+4.4,1.6,16,-4.2,5],ME[2],function(x,y,z,w){var X=x-4.2*s,k=y>11.4,a=hypo(X,z+(k?-.6:.2));if(a>(k?4.1:3.7)||z<-2.4||y>15.4-abs(X)*.7)return null;return y<3||k&&(y<12.6||abs(X)>2.6)?ou(x,y,z):k&&abs(X)<1.1&&y>13&&z>2?cor(ac,LUZ):abs(X)<.6&&z>0&&w<1.5?ou(x,y,z,.75):tom(ME,.55+z*.05,x,y,z,METAL,.3)})}});
 if(ev<2){ // fita de ouro na testa com solzinho
  if(q!=='manus'&&q!=='voz')E(m,'head',[-13.2,13.2,64.4,66.6,-1,13.8],'#ffcf4a',function(x,y,z,w){var d=hypo(x,z+.6);return abs(y-65.5)<max(.7,w*.52)&&abs(d-12)<1.1?ou(x,y,z):null});
  else E(m,'head',[-3,3,67,72.6,2,8],'#ffcf4a',function(x,y,z,w){var a=hypo(x,y-70);return abs(z-6)<1.4&&a<2.7?a<1.2?cor(ac,LUZ):ou(x,y,z):null});
  if(!longo)capa(m,cp,ou,40,18,0);return}
 // peitoral com o simbolo dela
 var y9=q==='muse'?37:40.6;E(m,'torso',[-10.5,10.5,29.4,y9+.6,-7.8,8.4],ME[2],function(x,y,z,w){var a=abs(x),rx=y<33?9.4+(33-y)*.12:y>38?10-(y-38)*.7:10,t=P27(x/rx)+P27((z-.3)/7.7),t1=q==='muse'?y9-a*.1:min(y9,37.4+a*.75)-(a>7?(a-7)*1.1:0),b=30+a*.28-(z<0?1:0);if(t>1||y>t1||y<b)return null;return y>t1-max(1.1,w)||y<b+max(1.1,w)?ou(x,y,z):a<.55&&z>0&&w<1.5?ou(x,y,z,.8):tom(ME,.52+z*.03-a*.012+(a>4&&a<5?-.14:0),x,y,z,METAL,.25)});
 var S=K.simb,pl={};for(var k in S[4])pl[k]=[S[4][k],LUZ];selo(m,'torso',MAPA[S[0]],S[1],S[2]-1.4,6.4,9.6,S[3]*.9,pl,S[4].a||S[4].s||S[4].y||'#ffcf4a');
 // escarcelas em volta da saia
 if(sk==='skirt'&&ev<3)E(m,'skirt',[-15.2,15.2,17.6,26,-13.4,13.6],ME[2],function(x,y,z,w){if(z<-4)return null;var u=max(0,(27-y)/10),k=pow(u,.8),rx=7.8+k*5.6,rz=6+k*5.8,d=hypo(x/rx,z/rz);if(d<.93||d>1+max(1.5,w*1.1)/rx)return null;var a=abs(at2(x,z)),c=a<1.05?.56:1.62,e=abs(a-c)/.40,b=18+e*e*2.6;if(e>1||y<b)return null;return y<b+max(1.1,w)||e>.82?ou(x,y,z):e<.2&&y>20.4&&y<23?cor(ac,LUZ):tom(ME,.55+(1-e)*.15,x,y,z,METAL,.25)});
 if(ev<3){capa(m,cp,ou,40.4,-1.4,1);osso(m,'halo','head',0,77,-1);E(m,'halo',[-14,14,76,78,-15,13],'#ffd35a',function(x,y,z,w){z+=1;if(abs(y-77)>max(.7,w*.52))return null;var d=hypo(x,z),a=((at2(z,x)/PI*4)%1+1)%1;return abs(d-9)<max(.9,w*.55)?cor(0xfff0a8,LUZ):d>9&&d<13.4&&abs(a-.5)<.17*(13.8-d)/4.8?cor(0xffcf4a,LUZ):null});return}
 // ---- forma divina ----
 var CL=C.blusa,VS=/muse|claude|site/.test(q)?cp:CL,rn=ac;
 E(m,sk,[-17,17,-2.4,19,-16,16],VS[3],function(x,y,z,w){var k=(19-y)/21,rx=12.4+k*3.6,rz=10.8+k*4,d=hypo(x/rx,z/rz);if(d>1)return null;var a=at2(x,z),f=((a/PI*7+.25)%1+1)%1,R1=f>.75?.93:1;if(d>R1||d<R1-max(1.5,w*1.1)/rx)return null;var A=abs(a),b=.20+k*.62;if(A<b)return null;var e=(A-b)*rx;if(e<max(1.3,w)||y<-1.6+max(1.2,w))return ou(x,y,z,.62);if(abs(y-2.4)<.6&&w<1.5||abs(y-8.6)<.6&&w<1.5)return ou(x,y,z,.7);if(y>3.4&&y<7.6&&f<.75){var g=floor(a/PI*7+.25),n=hs(g,3,1),u=floor((f-.12)*7.5),v=floor(y-3.4);return u>=0&&u<4&&(u===0||v===(n*4|0)||u===3&&n>.45&&v>1||v===3&&n<.6)?cor(rn,LUZ):tom(VS,.42+f*.3,x,y,z,0,.25)}return tom(VS,(f>.75?.2:.46+f*.3)+k*.08,x,y,z,0,.3)});
 // coroa solar
 E(m,'head',[-13.4,13.4,64.6,78,-14.2,13.4],'#ffcf4a',function(x,y,z,w){var Z=z+.6,d=hypo(x,Z);if(d<9.4||d>13)return null;var a=at2(x,Z),t=((a/PI*5)%1+1)%1,A=abs(t>.5?t-1:t)*2,al=(abs(a)<.4?10.6:abs(a)<1.4?7.4:5)*(1-A*1.15),R=11.6-(y>67?(y-67)*.05:0);if(abs(d-R)>max(.9,w*.55))return null;if(y<67)return abs(y-65.8)<.4&&w<1.5&&A<.25?cor(ac,LUZ):ou(x,y,z,.6);return y<67+al?A<.22&&al>2&&y<67+al*.55&&y>68&&w<1.5?cor(abs(a)<.4?ac:0xfff4c0,LUZ):ou(x,y,z,.75):null});
 // disco solar atras da cabeca (nao gira)
 osso(m,'halo3','head',0,59,-16);E(m,'halo3',[-25,25,34,84,-16.8,-15.2],'#ffe27a',function(x,y,z,w){if(abs(z+16)>max(.6,w*.52))return null;y-=59;var d=hypo(x,y);if(d<14||d>25)return null;if(abs(d-17.4)<max(1,w*.6))return cor(0xfff0b0,LUZ);if(abs(d-14.9)<max(.5,w*.45))return cor(ac,LUZ);if(d<18.4)return null;var a=at2(x,y)/PI*8,f=abs(((a%1)+1)%1-.5)*2,L=round(a)&1?21.4:24.8;return d<L&&1-f<.62*(1-(d-18.4)/(L-18.4)*.85)?cor(SU?SEIS[(round(a)%6+6)%6][d>21.4?3:4]:d>21.4?0xffb93a:0xffd766,LUZ):null});
 // asas de luz
 [-1,1].forEach(function(s){var n=s<0?'wingL':'wingR',FE=[[1.16,40,3.4],[.86,43,3.6],[.56,41,3.6],[.27,36,3.4],[-.02,30,3.2],[-.32,23,3]].map(f=>[cos(f[0]),sin(f[0]),f[1],f[2]]);osso(m,n,'torso',s*3,38,-10);
  E(m,n,s<0?[-44,-2,22,76,-11.6,-9.8]:[2,44,22,76,-11.6,-9.8],'#fff1b8',function(x,y,z,w){var X=x*s-3,Y=y-38;if(X<0||abs(z+10.7)>max(.6,w*.52)||X>41)return null;for(var i=0;i<6;i++){var f=FE[i],t=X*f[0]+Y*f[1];if(t<2||t>f[2])continue;var v=-X*f[1]+Y*f[0],g=t/f[2],W=f[3]*(g<.25?.5+g*2:g>.7?sqrt(max(0,1-(g-.7)*(g-.7)/.09)):1);if(abs(v)<max(W,w*.4)){if(i===0&&v>W-1.5)return ou(x,y,z,.7);return cor(abs(v)>W-max(.9,w*.6)&&g>.2?SU?SEIS[i][2]:0xf5a623:g>.80?SU?SEIS[i][2]:ac:g<.4?0xffffff:SU?SEIS[i][g<.6?4:3]:0xfff2c4,LUZ)}}return null})});
}
// capa: trecho de cima em cape, o de baixo em cape2 (so na comprida)
function capa(m,cp,ou,y1,y0,dois){osso(m,'cape','torso',0,y1-.6,-8);var ym=dois?20:y0,f=function(x,y,z,w){var k=y1-y,W=8.4+k*.17,zs=-8.3-k*.10-cos(x*.8)*(.3+k*.03);if(abs(x)>W||abs(z-zs)>max(.7,w*.55))return null;return y<y0+max(1.5,w)||W-abs(x)<max(1.1,w*.8)?ou(x,y,z):tom(cp,.42-cos(x*.8)*.2,x,y,z,0,.3)},b=(y,z)=>{var k=y1-y;return[8.8+k*.17,-9.6-k*.14]},t=b(ym);
 E(m,'cape',[-t[0],t[0],ym,y1,t[1]-.4,-7.2],cp[2],f);if(dois){osso(m,'cape2','cape',0,21,-10);t=b(y0);E(m,'cape2',[-t[0],t[0],y0,22,t[1]-.4,-8.8],cp[2],f)}}
// ---------------------------------------------------------------------------
// modo papel: as folhas saem do boneco de caixas antigo (escultura nao tem folha), com os nomes de osso daqui
function papel(m,o,at){var v=null;Object.defineProperty(m,'pp',{configurable:true,enumerable:false,set:function(x){v=x},get:function(){if(v||!R.PAPEL)return v;var A,p,q,O={},n,f=R.MODELOS.sol;R.MODELOS.sol=null;try{A=G.build(Object.assign({},o,{acc:Object.assign({},o.acc)}),at)}finally{R.MODELOS.sol=f}q=R.PAPEL.faz(A);
 var T={},voz=!!A.bone.raboL;if(voz){T.raboL='hair';T.raboR='hair2'}T.fl0='bee0';T.fl1='bee1';for(n in q.off)if(!(voz&&/^hair/.test(n)))O[T[n]||n]=q.off[n].slice();
 if(voz)[['hair','lockL'],['hair2','lockR']].forEach(k=>{O[k[0]][0]-=O[k[1]][0];O[k[0]][1]-=O[k[1]][1]});['bee0','bee1'].forEach(k=>{if(O[k])O[k][1]-=O.hip[1]+O.torso[1]});
 for(n in m.bone)if(!O[n]){p=m.bone[n];O[n]=[p.x,p.y]}
 v=Object.assign({},q,{off:O,L:q.L.filter(l=>!(voz&&/^hair/.test(l.n))).map(l=>T[l.n]?Object.assign({},l,{n:T[l.n]}):l).filter(l=>m.bone[l.n])});return v}})}
function sol(o,at){var q=VESTE[o.q]?o.q:'gpt',C=Q[q],ev=o.evo||0,m=new G.Mk();m.AB={};m.A={h:'head',t:'torso',hw:.74,hz:0,top:25.4*U,ey:9.2*U,sh:15*U,tw:18*U,td:13*U,hc:C.cab[3]};
 osso(m,'hip','root',0,26,0);osso(m,'torso','hip',0,27,0);osso(m,'head','torso',0,44.5,0);
 [-1,1].forEach(function(s){var h=s<0?'L':'R';osso(m,'arm'+h,'torso',s*LX[0],39,0);osso(m,'fore'+h,'arm'+h,s*LX[1],30,0);osso(m,'leg'+h,'hip',s*4.2,26,0);osso(m,'shin'+h,'leg'+h,s*4.2,12.5,0)});
 if(ev>2){C=Object.assign({},C);C.aura=AURA}
 cabeca(m);rosto(m,q,C,ev);(CORTE[q]||CORTE.gpt)(m,C,ev);VESTE[q](m,C,ev,o);ARMA[q](m,C,ev);m.yaw=.42;
 if(ev){G.extent(m);evolui(m,q,C,ev)} // o tamanho na tela sai do corpo, sem contar coroa e saiao
 G.deco(m,o,['notas','faiscas']);m.s=1.02*(o.big||1)*(C.tam||1);m.evoOk=1;m.det=[73,71,68,64][ev];papel(m,o,at);return m}
R.MODELOS.sol=sol;
R.SOLS={Q:Q,SEIS:SEIS,SETE:SETE};
})(typeof window!=='undefined'?window:globalThis);
