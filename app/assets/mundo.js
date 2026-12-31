// ---------------------------------------------------------------------------
// MUNDO: a pele do cenario em pixel fino.
// Duas texturas pequenas (256x256, 32 pixels por unidade, repetem a cada 8) sao
// desenhadas por conta no carregamento. Cada canal e um desenho so de tom:
//  X1: r tufo de grama  g terra com pedrinha  b areia ondulada  a laje do chao
//  X2: r tijolo talhado g rocha rachada       b veio de madeira a folhagem
// O shader do paredao escolhe o canal pelo material do bloco (tabela MA) e o
// mipmap da textura apaga o detalhe sozinho quando fica longe (nao cintila).
// ---------------------------------------------------------------------------
(function(R){'use strict';
var N=256,floor=Math.floor,abs=Math.abs,sin=Math.sin,PI2=Math.PI*2;
// ---------- desenho dos canais ----------
function hs(x,y,s){var h=Math.imul(x|0,374761393)^Math.imul(y|0,668265263)^Math.imul(s|0,1274126177);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296}
// ruido que emenda nas bordas: f celas por volta
function pn(x,y,fx,fy,s){var a=x/N*fx,b=y/N*fy,X=floor(a),Y=floor(b),u=a-X,v=b-Y,q=(i,j)=>hs((i%fx+fx)%fx,(j%fy+fy)%fy,s);u=u*u*(3-2*u);v=v*v*(3-2*v);var c=q(X,Y),d=q(X,Y+1);c+=(q(X+1,Y)-c)*u;d+=(q(X+1,Y+1)-d)*u;return c+(d-c)*v}
function tela(f){var t=new Float32Array(N*N);for(var y=0;y<N;y++)for(var x=0;x<N;x++)t[y*N+x]=f(x,y);return t}
function sorte(s){return function(){s=(s*16807)%2147483647;return s/2147483647}}
function poe(t,x,y,v){t[((y%N+N)%N)*N+(x%N+N)%N]=v}
function le(t,x,y){return t[((y%N+N)%N)*N+(x%N+N)%N]}
// degraus de tom (cara de pixel art) e media sempre no meio, pro mipmap sumir em cor lisa
function fecha(t,n){var s=0,i;for(i=0;i<t.length;i++){t[i]=Math.round(Math.max(0,Math.min(1,t[i]))*n)/n;s+=t[i]}s=.5-s/t.length;for(i=0;i<t.length;i++)t[i]=Math.max(0,Math.min(1,t[i]+s));return t}
function risco(t,r,x,y,n,v,dx,dy){for(var i=0;i<n;i++){poe(t,x|0,y|0,v);x+=dx+(r()-.5)*1.6;y+=dy+(r()-.5)*1.6}}
function grama(){var r=sorte(11),t=tela((x,y)=>.47+(pn(x,y,12,12,1)-.5)*.22+(hs(x,y,2)-.5)*.1),k,i,j;for(k=0;k<N*N/50;k++){var x=r()*N|0,y=r()*N|0,h=2+(r()*3|0),c=.55+r()*.4,q=r()<.5?-1:1;for(i=0;i<=h;i++)poe(t,x+(i>h-2?q:0),y-i,.3+(c-.3)*i/h);if(r()<.7)for(i=0;i<h;i++)poe(t,x-q*2+(i>1?-q:0),y-i,.26+(c-.34)*i/h);poe(t,x+1,y+1,.2)}return fecha(t,10)}
function terra(){var r=sorte(23),t=tela((x,y)=>.5+(pn(x,y,18,18,3)-.5)*.5+(hs(x,y,4)-.5)*.2),k,i,j;for(k=0;k<N*N/900;k++)risco(t,r,r()*N,r()*N,8+r()*16,.24,(r()-.5)*1.4,.7);for(k=0;k<N*N/210;k++){var x=r()*N|0,y=r()*N|0,a=1.2+r()*r()*3,b=a*(.6+r()*.3),c=.62+r()*.3;for(j=-3;j<=4;j++)for(i=-4;i<=4;i++){var d=i*i/a/a+j*j/b/b;if(d<=1)poe(t,x+i,y+j,c+(j<0?.12:-.1));else if(j>0&&i*i/a/a+(j-1)*(j-1)/b/b<=1)poe(t,x+i,y+j,.16)}}return fecha(t,10)}
function areia(){var t=tela((x,y)=>{var w=y+4*sin(PI2*(x/N*3+y/N*2))+pn(x,y,9,9,5)*20,f=((w/16)%1+1)%1,k=pn(x,y,10,14,6);return .5+(k>.42?(f<.09?-.2:f<.22?.24:f<.4?.08:0):0)+(hs(x,y,7)>.965?-.24:hs(x,y,8)>.97?.24:0)+(pn(x,y,8,8,9)-.5)*.2});return fecha(t,12)}
// pedras em fiada: usado no tijolo e na laje
function fiada(alt,la,lb,s,jt,rach){var r=sorte(s),t=tela((x,y)=>(pn(x,y,40,40,s)-.5)*.2+(hs(x,y,s+1)-.5)*.1),y=0,k=0,i,j;while(y<N){var h=Math.min(alt[k++%alt.length],N-y),x0=r()*lb|0,x=0,w;if(N-y-h<5)h=N-y;while(x<N){w=la+(r()*(lb-la)|0);if(N-x-w<la)w=N-x;var c=.38+r()*.3,q=r()<rach,ch=r();for(j=0;j<h;j++)for(i=0;i<w;i++){var d=Math.min(i,j,w-jt-1-i,h-jt-1-j),v;if(i>=w-jt||j>=h-jt)v=i>=w-jt&&j>=h-jt?0:.04;else{v=c+le(t,x0+x+i,y+j);if(j===0)v+=.24;else if(i===0)v+=.13;else if(j===h-jt-1)v-=.17;else if(i===w-jt-1)v-=.1;if(ch>.55&&(i<2&&j<2&&i+j<2||i>w-jt-3&&j>h-jt-3))v=.08}t[(y+j)*N+(x0+x+i)%N]=v}if(q){var a=x0+x+2+r()*(w-5),b=y;for(j=0;j<h*.8;j++){poe(t,a|0,b+j,.1);poe(t,(a|0)+1,b+j,Math.min(1,c+.22));a+=(r()-.5)*2.2}}x+=w}y+=h}return t}
function rocha(){var G=14,C=N/G,P=[],i,j;function c(a,b){a=(a%G+G)%G;b=(b%G+G)%G;return[hs(a,b,31)*.8+.1,hs(a,b,32)*.8+.1,hs(a,b,33),(b*G+a)]}
 return fecha(tela((x,y)=>{var wx=x+(pn(x,y,24,24,34)-.5)*9,wy=y+(pn(x,y,24,24,35)-.5)*9,X=floor(wx/C),Y=floor(wy/C),d1=99,d2=99,m=null,mx,my;for(j=-1;j<2;j++)for(i=-1;i<2;i++){var q=c(X+i,Y+j),a=(X+i+q[0])*C-wx,b=((Y+j+q[1])*C-wy)*1.25,d=Math.sqrt(a*a+b*b);if(d<d1){d2=d1;d1=d;m=q;mx=a;my=b}else if(d<d2)d2=d}var e=d2-d1;if(e<1.5&&hs(m[3],1,36)>.25)return .03;var v=.46+(m[2]-.5)*.26+(mx*.012+my*.02)+(pn(x,y,44,44,37)-.5)*.26+(hs(x,y,38)-.5)*.08;if(e<3.2)v+=my>0?.2:-.12;return v}),12)}
function madeira(){var r=sorte(41),t=tela((x,y)=>{var w=x+(pn(x,y,20,5,42)-.5)*5,c=floor(w),k=hs((c+N)%N,0,43),z=pn(x,y,64,10,44);return .5+(k-.5)*.34+(z-.5)*.34+(hs((c+N)%N,1,45)>.84&&z>.3?-.32:0)}),k,i,j;for(k=0;k<11;k++){var x=r()*N|0,y=r()*N|0,a=2+r()*1.6,b=a*1.6;for(j=-6;j<=6;j++)for(i=-5;i<=5;i++){var d=Math.sqrt(i*i/a/a+j*j/b/b);if(d<1.35)poe(t,x+i,y+j,d<.45?.12:d<.8?.62:d<1.1?.26:.66)}}return fecha(t,10)}
function folha(){var r=sorte(53),t=tela((x,y)=>.2+pn(x,y,16,16,54)*.12),n=N*N/8|0,k;for(k=0;k<n;k++){var x=r()*N|0,y=r()*N|0,g=pn(x,y,16,16,54),g2=pn(x,y-7,16,16,54),c=.3+k/n*.2+(g-.5)*.62+(g-g2)*.9+r()*.1,q=r();poe(t,x,y,c+.1);poe(t,x+1,y,c+.02);poe(t,x,y+1,c);if(q<.6){poe(t,x-1,y+1,c-.05);poe(t,x+1,y+1,c-.1)}else if(q<.8)poe(t,x+2,y,c-.03);else poe(t,x,y-1,c+.08)}return fecha(t,9)}
function junta(a){var o=new Uint8Array(N*N*4);for(var i=0;i<N*N;i++)for(var k=0;k<4;k++)o[i*4+k]=a[k][i]*255;return o}
var DT=null;function dados(){return DT||(DT=[junta([grama(),terra(),areia(),fecha(fiada([32,26,36,30,34],26,54,61,2,.3),12)]),junta([fecha(fiada([11,10,11],14,27,71,1,.14),12),rocha(),madeira(),folha()])])}
var gl0=null,TX=null;
function tex(gl){if(gl0===gl&&TX&&gl.isTexture(TX[0]))return TX;gl0=gl;TX=dados().map(d=>{var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,N,N,0,gl.RGBA,gl.UNSIGNED_BYTE,d);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);return t});TX.nv=1;return TX}
// poe as duas no lugar: X1 na unidade 2, X2 na unidade 1
// visto de cima a escala e uma so: basta um nivel do mipmap (metade da leitura). Na primeira pessoa mistura dois
var tri=-1;function usa(gl,so1){var t=tex(gl),f3=R.GFX&&R.GFX.fp.on?1:0,md=tri!==f3||t.nv;gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,t[0]);if(md)filtro(gl,f3);if(!so1||md){gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,t[1]);if(md)filtro(gl,f3)}tri=f3;t.nv=0;gl.activeTexture(gl.TEXTURE0)}
function filtro(gl,f3){gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,f3?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR_MIPMAP_NEAREST)}
// ---------- materiais ----------
// id: [peso em X1, peso em X2, escala x, escala y, quina, deitado]
var M={liso:0,tijolo:1,rocha:2,terra:3,grama:4,areia:5,laje:6,madeira:7,veio:8,folha:9,neve:10,gelo:11,metal:12,palha:13,luz:14,telha:15,pano:16,osso:17,basalto:18,tabua:19,tufo:20,flor:21,estrato:22,cipo:23,teia:24,lava:25},MUN=64,ABA=32,
MA=[[[0,.12,0,0],[0,.34,0,0],1,1,.34,0],[[0,0,0,0],[1.05,0,0,0],1,1,.12,0],[[0,.1,0,0],[0,1.05,0,0],1,1,.3,0],[[0,1,0,0],[0,0,0,0],1,1,.1,0],[[.78,0,0,0],[0,0,0,0],1,1,.1,0],[[0,.12,.55,0],[0,0,0,0],1,1,.2,0],[[0,.1,0,.85],[0,0,0,0],1,1,.2,0],[[0,0,0,0],[0,0,.95,0],1,1,.36,0],[[0,0,0,0],[0,0,.95,0],1,1,.36,1],[[0,0,0,0],[0,0,0,.6],1,1,0,0],[[0,0,.34,0],[0,.06,0,0],1,1,.2,0],[[0,0,0,0],[0,.5,0,0],.7,1.2,.55,0],[[0,0,.16,0],[0,0,.2,0],1,1,.62,1],[[0,0,0,0],[0,0,1.2,0],1,1,.12,0],[[0,0,0,0],[0,.24,0,0],1,1,.3,0],[[0,.1,0,0],[0,0,.3,0],1,1,.2,0],[[0,0,.3,0],[0,0,.24,0],1,1,.26,0],[[0,.08,0,0],[0,.4,0,0],1,1,.3,0],[[0,.16,0,0],[0,.85,0,0],1,1,.3,0],[[0,0,0,0],[0,0,.75,0],1,1,.3,1],[[0,0,0,0],[0,0,0,0],1,1,0,0],[[0,0,0,0],[0,0,0,0],1,1,0,0],[[0,.16,.3,0],[0,.7,0,0],.42,1.7,.26,0],[[0,0,0,0],[0,0,0,1],1,1,0,0],[[0,0,0,0],[0,0,0,0],1,1,0,0],[[0,.3,.5,0],[0,0,0,0],1,1,0,0]],NM=MA.length;
// por tema: topo, lado, aba (0 sem, 1 beirada caindo), cor do lado, musgo [cor, quanto], brilho na rachadura [cor, quanto], planta
var TM=[
 {t:M.areia,s:M.estrato,aba:1,c:'#b0633a',mo:['#8a8a3a',0],lv:['#ff6a1a',0],pl:'#8f9a4a'},
 {t:M.rocha,s:M.rocha,aba:0,c:'#6d6a79',mo:['#5f7f3c',.42],lv:['#ffd23f',0],pl:'#6f8a4a'},
 {t:M.grama,s:M.terra,aba:1,c:'#7a5030',mo:['#4f8a38',0],lv:['#ffd23f',0],pl:'#6fae3c'},
 {t:M.laje,s:M.tijolo,aba:0,c:'#575172',mo:['#4a6a3c',.34],lv:['#8a5cff',0],pl:'#56704a'},
 {t:M.neve,s:M.gelo,aba:1,c:'#8fc4e2',mo:['#ffffff',0],lv:['#bff0ff',0],pl:'#8fb8b0'},
 {t:M.basalto,s:M.basalto,aba:0,c:'#45353e',mo:['#38282c',0],lv:['#ff6a1a',.62],pl:'#6b4a3a'},
 {t:M.grama,s:M.terra,aba:1,c:'#574733',mo:['#6f9a45',0],lv:['#b8ff7a',0],pl:'#7f9a42'},
 {t:M.laje,s:M.tijolo,aba:0,c:'#c0af88',mo:['#6f8f3c',.55],lv:['#ffd23f',0],pl:'#8fa04a'},
 {t:M.grama,s:M.tijolo,aba:1,c:'#8a8078',mo:['#6fa552',.3],lv:['#ffd23f',0],pl:'#86c25c'},
 {t:M.grama,s:M.terra,aba:1,c:'#74492c',mo:['#a8843a',0],lv:['#ffd23f',0],pl:'#c09a3c'},
 {t:M.areia,s:M.rocha,aba:1,c:'#b8976c',mo:['#6f9a5a',0],lv:['#ffd23f',0],pl:'#6fa04a'},
 {t:M.grama,s:M.rocha,aba:1,c:'#453f66',mo:['#2f8a7a',.3],lv:['#6affe0',.2],pl:'#3aa48c'},
 {t:M.rocha,s:M.rocha,aba:0,c:'#44507a',mo:['#3a6a8a',0],lv:['#8ae0ff',.3],pl:'#5a7aa8'},
 {t:M.grama,s:M.tijolo,aba:1,c:'#565c62',mo:['#5a6a48',.42],lv:['#8aff9a',0],pl:'#76846a'},
 {t:M.areia,s:M.estrato,aba:1,c:'#a5603a',mo:['#c9a34c',0],lv:['#ffd23f',0],pl:'#d0ac4c'},
 {t:M.laje,s:M.tijolo,aba:0,c:'#e6dabc',mo:['#9ab86a',.22],lv:['#ffd35a',0],pl:'#9cc06a'}];
var UA=new Float32Array(NM*4),UB=new Float32Array(NM*4),UC=new Float32Array(NM*4);MA.forEach((m,i)=>{UA.set(m[0],i*4);UB.set(m[1],i*4);UC.set([m[2],m[3],m[4],m[5]],i*4)});
function cor(c,q){var h=R.RIG.hex(c);return[(h>>16&255)/255,(h>>8&255)/255,(h&255)/255,q||0]}
var UT=new Float32Array(16);function tema(k){var T=TM[k]||TM[2];UT.set(cor(T.c,T.aba),0);UT.set(cor(T.mo[0],T.mo[1]),4);UT.set(cor(T.lv[0],T.lv[1]),8);UT.set(cor(T.pl,k),12)}
// px = quantos pixels de tela cabem num pixel de textura (na primeira pessoa, a 1 unidade de distancia)
function uni(gl,o,px){if(!o.tb){o.tb=1;gl.uniform4fv(o.Ma,UA);gl.uniform4fv(o.Mb,UB);gl.uniform4fv(o.Mc,UC)}gl.uniform4fv(o.Th,UT);gl.uniform1f(o.Tz,px)}
// ---------- shader do paredao e das coisas ----------
var VS='attribute vec3 p;attribute vec4 n;attribute vec4 c;attribute vec4 s;uniform vec4 V;uniform mat4 Pm;uniform highp float Mi;uniform vec4 Ma['+NM+'],Mb['+NM+'],Mc['+NM+'];varying vec3 vP;varying vec3 vN;varying vec4 vC;varying vec4 vS;varying vec4 vT;varying vec4 vA;varying vec4 vB;void main(){vP=p;vN=n.xyz;vC=c;vS=s;float m=floor(n.w*127.+.5),w=step(63.5,m);m-=w*64.;float ab=step(31.5,m);m-=ab*32.;int i=int(m+.5);vec4 q=Mc[i];vA=Ma[i];vB=Mb[i];if(w>.5&&n.y>.6){vA*=.8;vB*=.62;}vec2 t;'
 +'if(w>.5)t=abs(n.y)>.5?p.xz:vec2(abs(n.x)>.5?p.z:p.x,-p.y);else{t=vec2(s.x*s.z,n.y>.6?s.y*s.w:(1.-s.y)*s.w)/32.+floor(vec2(dot(c.rgb,vec3(91.,57.,33.)),dot(c.rgb,vec3(37.,83.,61.)))*32.)/32.;if(q.w>.5)t=t.yx;}'
 +'vT=vec4(t*q.xy*.125,m+ab*32.+w*64.,q.z);\n#ifdef FP3\ngl_Position=Pm*vec4(p,1.);\n#else\nfloat y=p.y*Mi;gl_Position=vec4(vec2(p.x,p.z-y*.9)*V.xy+V.zw,clamp(-(p.z*.9+y)*.004,-1.,1.),1.);\n#endif\n}';
function FS(luz){return'uniform highp float Mi;uniform sampler2D X1,X2;uniform vec4 Th[4];uniform float Tz;varying vec3 vP;varying vec3 vN;varying vec4 vC;varying vec4 vS;varying vec4 vT;varying vec4 vA;varying vec4 vB;'+luz+'float hs(vec2 a){vec3 q=fract(a.xyx*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}void main(){if(Mi<0.&&vP.y<.02)discard;'
 +'float m=floor(vT.z+.5),w=step(63.5,m),em=0.,ab,pd=0.;m-=w*64.;ab=step(31.5,m);m-=ab*32.;vec2 L=vS.xy*vS.zw,E=vS.zw-L;vec4 t1=texture2D(X1,vT.xy),t2=texture2D(X2,vT.xy);float tn=dot(t1-.5,vA)+dot(t2-.5,vB),nt=0.;vec3 a=vC.rgb,n=normalize(vN);\n#ifdef FP3\nfloat fq=smoothstep(.1,.5,Tz*gl_FragCoord.w);if((m==20.||m==21.)&&1./gl_FragCoord.w<1.3+1.2*hs(floor(gl_FragCoord.xy*.5)))discard;\n#else\nfloat fq=smoothstep(.1,.5,Tz);\n#endif\n'
 // folhagem: some pixel na beirada, mais nos cantos
 +'if(m==9.||m==23.){float r=min(E.x,L.x);r=r*L.y/(r+L.y+.01)*1.35;if(m==23.)r=min(E.x,L.x)*1.6;if(r<(.68-t2.a)*11.)discard;tn+=n.y>.6?.05+.1*vS.y:(vS.y-.6)*.46;if(r<2.4)tn+=.07;n=normalize(n+vec3(0.,.55,.55));}'
 // capim e flor: um quadro so, recortado em pixel
 +'else if(m==20.){float x=floor(L.x),h=hs(vec2(x,floor(vC.r*99.+vP.z*2.)));if(L.y>vS.w*(.25+.75*h)*(1.-.5*abs(vS.x-.5))||h<.3)discard;tn=vS.y*.62-.36+h*.14;n=vec3(0.,1.,0.);}'
 +'else if(m==21.){float k=floor(L.x/5.),h=hs(vec2(k,floor(vC.g*77.+vP.z*2.)));vec2 d=vec2(L.x-k*5.-2.5,L.y-(vS.w-2.)*(.5+.5*h));vec2 e=abs(d);n=vec3(0.,1.,0.);if(e.x+e.y<2.6&&max(e.x,e.y)<1.6){tn=d.y*.16;if(max(e.x,e.y)<.6)a=vec3(1.,.82,.3);}else if(e.x<.6&&d.y<0.||e.x<1.6&&L.y<3.+h*3.&&hs(floor(L))>.45){a=Th[3].rgb;tn=vS.y*.5-.3;}else discard;}'
 +'else if(m==24.){float k=abs(L.x-vS.z*.5),j=L.y;float d=min(min(abs(k-j),k),abs(j*.5-k));if(d>.6&&(mod(floor(max(k,j)),6.)>.5||hs(floor(L*.5))<.2))discard;}'
 +'else if(m==25.){float r=min(L.x,E.x)-2.-1.8*sin(L.y*.45+floor(vP.x)*2.3)-(t1.g-.5)*9.;if(n.y>.6)r=min(r,min(L.y,E.y)-2.-2.2*sin(L.x*.37+floor(vP.z)*1.7)-(t1.g-.5)*9.);if(r<0.)discard;a=r<2.?vec3(.8,.22,.06):r<4.5?a:vec3(1.,.76,.28);}'
 +'else{float d=E.y;'
 // quina clara em cima e na esquerda, escura embaixo
 +'if(w<.5){float b=vT.w*fq*(min(vS.z,vS.w)>5.?1.:.5);tn+=(E.y<1.1?1.:L.x<1.1?.55:L.y<1.1?-.9:E.x<1.1?-.6:0.)*b;}'
 +'if(ab>.5&&n.y>.6){float c=floor(L.x*.5),h=hs(vec2(c,floor(vP.x+vP.z)));d=1.5+h*h*5.+1.8*sin(c*.785)+1.2*sin(c*1.178+2.);if(L.y>d)discard;tn-=L.y>d-1.6?.3:0.;}'
 +'if(m==15.){float y=floor(E.y/7.),x=L.x+mod(y,2.)*4.,f=E.y-y*7.,g=mod(x,8.);tn=(f<1.?.32:f>5.7?-.42:0.)*fq+(g<1.?-.3*fq:0.)+(hs(vec2(floor(x/8.),y+vC.r*9.))-.5)*.34+tn;}'
 +'else if(m==19.){float y=mod(E.y,9.);tn+=(y<1.?.16:y>7.9?-.5:0.)*fq;}'
 +'else if(m==22.&&abs(n.y)<.5){float y=vP.y*5.+sin(vP.x*1.1+vP.z)*.35;tn+=(fract(y)<.16?-.22:0.)*fq+(hs(vec2(floor(y),3.))-.5)*.3;}'
 +'else if(m==11.){float g=fract((L.x+E.y)*.031+t2.g*.12);tn+=(g<.1?.34:g<.16?.16:0.);a=mix(a,vec3(.86,.96,1.),.25*vS.y);}'
 +'else if(m==10.){tn+=step(.9925,hs(floor(vT.xy*256.)+.5))*.5*fq+.04;}'
 // rachadura acesa (lava, cristal)
 +'if(w>.5&&Th[2].w>0.&&(m==18.||m==2.)){float g=sin(vP.x*.9+sin(vP.z*.8)*1.7)*sin(vP.z*.7-vP.y*1.3+1.),k=(1.-smoothstep(.02,.16,t2.g))*smoothstep(.62-Th[2].w,1.-Th[2].w,g*.5+.5);a=mix(a,Th[2].rgb*(1.+.3*k),k);tn*=1.-k;em=k;}'
 +'if(abs(n.y)<.5){float u=abs(n.x)>.5?vP.z:vP.x;if(w>.5&&m==3.){float g=sin(u*1.9+sin(vP.y*2.6+vP.z)*1.4)*sin(vP.y*3.1+u*.8);if(g>.3-.5*(t2.g-.5)*fq){pd=1.;tn=(t2.g-.5)*1.1-.05;}else if(g>.12)tn-=.16*fq;float r0=floor(u*1.4),rx=(fract(u*1.4)-.5-.18*sin(vP.y*5.+r0*2.))*23.,rh=hs(vec2(r0,floor(vP.z)));if(pd<.5&&rh>.42&&abs(rx)<1.7-d*.045&&d<vS.w*(.4+rh*.6)){pd=2.;tn=rx<0.?.12:-.2;}}'
 // aba: grama, neve ou areia caindo pela lateral
 +'if(ab>.5){float c=floor(vT.x*'+'256.)*.5,h=hs(vec2(floor(c),7.)),z=mix(6.,3.+h*h*9.+3.*sin(c*.45)+2.*sin(c*.17+1.),fq);if(d<z)tn=(t1.r-.5)*.8+.2-.42*d/z;else{a=pd>1.5?vec3(.6,.45,.3):pd>.5?vec3(.56,.54,.53):Th[0].rgb*(.96+.1*hs(vec2(floor(u),1.)));if(d<z+2.5)tn-=.3;}}'
 // musgo escorrendo do topo
 +'if(w>.5&&Th[1].w>0.&&em<.5){float f=sin(u*1.7+sin(u*.63+vP.z*.4)*2.)*.5+.5,g=Th[1].w*(.35+f)-d/vS.w*.75+(t2.a-.5)*.9*fq;if(g>.12){a=Th[1].rgb;tn=(t2.a-.5)*1.1+.06;}else if(g>.02)tn-=.2;}'
 +'nt=1.-smoothstep(0.,.8,vP.y);}}'
 +'vec3 o=max(a*(1.+tn*vec3(1.5,1.55,1.42)),a*.12)+max(0.,tn)*vec3(.05,.045,.03);o*=1.-.36*nt*(1.-em);'
 +'if(vC.a>.9){o=a*(1.+tn*.7)+max(0.,.4-abs(vS.y-.5))*.12;\n#ifdef FP3\ngl_FragColor=vec4(nev(o*1.15),1.);\n#else\nvec3 k=max(A,vec3(.3));gl_FragColor=vec4(o*clamp(.98/max(k.r,max(k.g,k.b)),.7,1.7),1.);\n#endif\nreturn;}'
 +'vec3 z=Sd.z>0.?(floor(vP*Sd.z+n*.3)+.5)/Sd.z:vP,l=solido(z,n);\n#ifdef FP3\nvec3 f=o*l*lt(vP.xz);if(em>0.)f=mix(f,o*1.25,em);gl_FragColor=vec4(nev(f),1.);\n#else\nif(em>0.)l=mix(l,vec3(1.25),em);gl_FragColor=vec4(o*l,1.);\n#endif\n}'}
// ---------- chao ----------
// Nada de pintura grande: o chao e conta no shader. Duas texturas do tamanho do mapa
// (1 ponto por casa, lidas com suavizacao) dizem onde e agua, lava, trilha e parede;
// a beirada sai arredondada e o desenho fino da X1 roi ela pixel a pixel.
//  GM: r brilho  g lava  b agua  a trilha (segundo piso)     S0: r parede perto  g claro/escuro largo  b enfeite
// base, segundo piso, pesos em X1 [grama,terra,areia,laje] dos dois, limite e lado do segundo piso, enfeite [cor,quanto], solto no chao [cor,quanto]
var SO=[
 {c:'#d2a25f',d:'#bd8850',a:[0,.1,.34,0],b:[0,.6,.1,0],t:.42,e:['#efe3c4',.05],p:['#a8743c',.02]},
 {c:'#97908a',d:'#8b8792',a:[0,.55,0,0],b:[0,.1,0,.6],t:.1,e:['#c9c4d0',.03],p:['#6d6a79',.03]},
 {c:'#7eb04a',d:'#a07c4a',a:[.62,.05,0,0],b:[0,.62,0,0],t:.5,e:['#ffe27a',.13],p:['#a8c860',.012]},
 {c:'#62637a',d:'#54566c',a:[0,.08,0,.62],b:[0,.1,0,.66],t:.3,e:['#8d8a9c',.03],p:['#403f52',.02]},
 {c:'#dfeaf2',d:'#a4d2ec',a:[0,.05,.34,0],b:[0,.05,.3,0],t:.35,e:['#ffffff',.05],p:['#ffffff',.02]},
 {c:'#574448',d:'#453539',a:[0,.42,0,.3],b:[0,.6,0,.1],t:.3,e:['#ff8c3a',.04],p:['#2c2024',.03]},
 {c:'#7f884a',d:'#6a5c40',a:[.55,.2,0,0],b:[0,.6,0,0],t:.2,e:['#d86a4a',.05],p:['#8a9a4a',.02]},
 {c:'#cbbd9c',d:'#92a05c',a:[0,.08,0,.58],b:[.6,.1,0,0],t:.44,e:['#ffe27a',.05],p:['#a89a78',.02]},
 {c:'#94c662',d:'#c6b088',a:[.58,.05,0,0],b:[0,.12,0,.5],t:.5,e:['#ffffff',.08],p:['#ffc6dc',.035]},
 {c:'#b89850',d:'#8f6a3c',a:[.55,.1,0,0],b:[0,.6,0,0],t:.5,e:['#e8a03a',.06],p:['#d8682a',.05]},
 {c:'#ecd49c',d:'#e0c386',a:[0,.05,.32,0],b:[0,.32,.3,0],t:.3,e:['#ffb8a0',.06],p:['#fff6dc',.012]},
 {c:'#3f7a6c',d:'#4a6478',a:[.6,.05,0,0],b:[0,.5,0,.1],t:.3,e:['#8affea',.09],p:['#ff9af0',.014]},
 {c:'#5a6a94',d:'#4c5a84',a:[0,.36,0,.3],b:[0,.55,0,0],t:.25,e:['#8ae0ff',.07],p:['#c08aff',.016]},
 {c:'#7d846f',d:'#6d6656',a:[.5,.14,0,0],b:[0,.6,0,0],t:.42,e:['#b8bcae',.04],p:['#59604a',.02]},
 {c:'#d0ac58',d:'#b8844a',a:[.5,.16,.1,0],b:[0,.62,0,0],t:.4,e:['#f0d890',.04],p:['#e4c470',.03]},
 {c:'#e8dcc0',d:'#d8cba8',a:[0,.05,0,.5],b:[0,.05,0,.55],t:.3,e:['#ffd35a',.05],p:['#ffffff',.012]}],
AG=[0,['#4a5f74','#8fa9bd',1.02],['#3f86a8','#c8ecf0',.94],['#3c4a66','#8a9cc0',1],['#8cc4e4','#f0faff',9],0,['#46573a','#8aa05c',9],['#4a909c','#c8ece6',1],['#4a90b4','#ffe0ec',.86],['#3f7f9c','#f0d088',1],['#2a9ab6','#f4fff8',.5],['#1c7088','#9affea',.8],['#2866ae','#b8ecff',.84],['#4e5a50','#8a927c',9],['#4a9088','#f0e0a8',1],['#4a9ad8','#ffffff',.92]],
ES=[['60,18,20',.32],['28,20,40',.36],['14,34,20',.34],['10,8,26',.62],['30,50,90',.2],['40,6,10',.45],['18,26,16',.48],['40,26,40',.34],['70,30,60',.24],['60,24,10',.32],['20,60,80',.14],['14,16,50',.5],['14,18,54',.52],['14,18,28',.4],['70,30,10',.26],['60,60,110',.2]];
var AW=null;// quanto de agua tem num ponto do mapa (0 a 1)
function agua(x,y){if(!AW)return 0;x|=0;y|=0;return x<0||y<0||x>=AW[1]||y>=AW[2]?0:AW[0][(y*AW[1]+x)*4+2]/255}
function solo(m,tk,sd){var W=m.W,H=m.H,Q=SO[tk],A=AG[tk],th=R.MAPS.BT[tk],a=new Uint8Array(W*H*4),b=new Uint8Array(W*H*4),op=(u,v)=>{u=u<0?0:u>=W?W-1:u;v=v<0?0:v>=H?H-1:v;var k=v*4*W+u*2;return(sd[k]+sd[k+1]+sd[k+W*2]+sd[k+W*2+1])/4<-.1},ag=(a,b)=>sin(a*.31+m.id*1.3)*Math.cos(b*.27+m.id*2.1)+.38*sin(a*.83+b*.61+m.id),c1=v=>Math.max(0,Math.min(255,v*255|0)),u,v;
 for(v=0;v<H;v++)for(u=0;u<W;u++){var i=(v*W+u)*4,o=op(u,v),big=sin(u*.23+m.id)*Math.cos(v*.19+m.id*.7),k=0,x,y;a[i+3]=c1(.5+(big-Q.t)*1.6);
  for(y=-1;y<2;y++)for(x=-1;x<2;x++)if(!op(u+x,v+y))k+=x&&y?1:y<0?3:2;b[i]=c1(o?k/15:1);b[i+1]=c1(.5+.3*sin(u*.13+m.id*2)*Math.cos(v*.11+m.id)+.2*sin(u*.41+v*.33+m.id));
  if(A&&A[2]<9&&v>3&&v<H-7&&op(u-1,v)&&op(u+1,v)&&op(u,v-1)&&o){var g=ag(u,v)-A[2];a[i+2]=c1(.5+g*1.7);if(a[i+2]>=127)a[i]=204}
  if(th===3)a[i]=Math.max(a[i],48);else if(th===4&&big>Q.t)a[i]=158;
  if(tk===6&&big>.42||tk===11&&big>.42){a[i]=Math.max(a[i],150);a[i+2]=Math.max(a[i+2],c1(.5+(big-.42)*1.8))}else if(tk===6||tk===11)a[i+2]=Math.max(a[i+2],c1(.5+(big-.42)*1.8));
  if(tk===4&&big>Q.t)a[i+2]=0;
  if(th===5){var l=abs(sin(u*.55+sin(v*.4+m.id)*2)+Math.cos(v*.5+m.id));a[i+1]=c1(.5+(.09-l)*2.4)}
  if(tk===15&&u%6===0&&v%6===0)b[i+2]=255}
 AW=[a,W,H];return[a,b]}
var UG=new Float32Array(36);function temaC(k){var Q=SO[k],A=AG[k]||['#ff6a1a','#ffd35a'],q=ES[k][0].split(',');[cor(Q.c),cor(Q.d),cor(A[0]),cor(A[1]),Q.a,Q.b,cor(Q.e[0],Q.e[1]),cor(Q.p[0],Q.p[1]),[q[0]/255,q[1]/255,q[2]/255,ES[k][1]]].forEach((v,i)=>UG.set(v,i*4))}
function uniC(gl,o,px){gl.uniform4fv(o.Gc,UG);gl.uniform1f(o.Tz,px)}
var GF='uniform sampler2D X1;uniform vec4 Gc[9];uniform highp float Tz;float hs(vec2 a){vec3 q=fract(a.xyx*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}'
 // devolve a cor; ga = brilho, agua, lava
 +'vec3 ga;vec3 solo(vec2 p,float q){float fq=smoothstep(.12,.55,q);vec4 t=texture2D(X1,p*.125);vec2 pp=(floor(p*32.)+.5)/32.,w=vec2(sin(pp.y*2.3+sin(pp.x*1.7)*1.6),sin(pp.x*2.1+sin(pp.y*1.9)*1.6))*.17+vec2(t.r-.5,t.g-.5)*.5;'
 +'vec4 g=texture2D(GM,(pp+w)/Mp),h=texture2D(S0,(pp+w*.4)/Mp);float wa=g.b+.016*sin(K.x*1.4+p.x*2.+p.y),ag=step(.5,wa);vec2 r=ag>.5?p*vec2(.125,.17)+vec2(K.x*.012,sin(K.x*.5+p.y*.4)*.012):p*.043+.37;vec4 t3=texture2D(X1,r);'
 +'float k=step(.5,g.a),tn=dot(t-.5,mix(Gc[4],Gc[5],k))+(t3.g-.5)*.1,mg=clamp(h.g+(t3.g+t3.r-1.)*.5,0.,1.);vec3 c=mix(Gc[0].rgb,Gc[1].rgb,k);c*=mix(vec3(.9,.98,.95),vec3(1.13,1.08,.98),mg);'
 // beirada: quem esta por cima clareia, quem esta embaixo leva sombra
 +'float bd=g.a-.5;tn+=bd>0.?-.24*(1.-smoothstep(.015,.05,bd)):.12*(1.-smoothstep(.01,.03,-bd));'
 // flor, concha, brilho: um enfeite por casa sorteada
 +'vec2 ce=floor(p*.9);if(k<.5&&q>.2&&hs(ce)<Gc[6].w){vec2 dj=abs(p*.9-ce-.3-.4*vec2(hs(ce+3.),hs(ce+9.)))*35.;float e=dj.x+dj.y,mx=max(dj.x,dj.y);if(e<3.4&&mx<2.6){c=mx<.9?vec3(1.,.95,.8):Gc[6].rgb*(.85+.4*hs(ce+5.));tn=0.;}else if(e<5.&&mx<3.4)tn-=.12;}'
 +'float pt=hs(floor(p*13.)+.5);if(pt<Gc[7].w){c=mix(c,Gc[7].rgb*(.8+30.*pt*.1),fq*.85);tn*=.4;}'
 +'if(h.b>.6&&Gc[0].b>.7){c=vec3(.88,.68,.26);}'
 +'tn-=.2*smoothstep(.36,.5,g.b)*(1.-ag)+.3*smoothstep(.2,.46,g.g);'
 +'ga=vec3(g.r*(1.-ag)*(.5+t.a),ag,step(.5,g.g));'
 +'if(ag>.5){float d=smoothstep(.5,.95,g.b);c=Gc[2].rgb*(1.18-.36*d);tn=(t3.b-.5)*.5+(t3.r-.5)*.12;if(wa<.535)c=mix(c,Gc[3].rgb,.8);else if(wa<.6&&t3.b>.56)c=mix(c,Gc[3].rgb,.4);ga.x=max(g.r,.62);}'
 +'if(ga.z>.5){float d=g.g+(t3.g-.5)*.2;c=d<.56?vec3(.75,.2,.05):d<.66?vec3(1.,.42,.1):vec3(1.,.74,.26);tn=(t3.b-.5)*.5;}'
 +'c*=1.+tn*vec3(1.5,1.55,1.42);float v=p.y/Mp.y,dk=Gc[8].w,ka=v<.35?mix(dk+.2,dk*.6,v/.35):v<.7?mix(dk*.6,dk*.14,(v-.35)/.35):0.;if(ga.z<.5)c=mix(c,Gc[8].rgb,ka);'
 +'return c*(1.-.5*smoothstep(.12,.75,h.r)*(1.-ga.z));}';
function FC(luz,f3,N){return f3?'varying vec2 P2;uniform sampler2D S0,GM,RF,TD;uniform vec4 K,Sz;uniform vec2 Mp;uniform vec3 Sk;'+luz+GF+'void main(){vec2 p=clamp(P2,vec2(.05),Mp-.05);float ds=1./gl_FragCoord.w;vec3 c=solo(p,Tz*gl_FragCoord.w);vec4 d=texture2D(TD,p/Mp);c=c*(1.-d.a)+d.rgb;vec2 z=ds<18.?(floor(p*12.)+.5)/12.:p;if(ga.z>.5){gl_FragColor=vec4(nev(c*1.25),1.);return;}vec3 l=chao(z)*lt(z);float w=max(ga.x,K.y);c*=l;if(w>.02){vec2 r=vec2(sin(p.y*5.+K.x*2.1)+sin(p.y*2.3-K.x*1.3),sin(p.x*4.+K.x*1.7))*.006*ga.y;r+=(hs(floor(p*5.))-.5)*.006*(1.-ga.y);vec3 s=K.z>0.?texture2D(RF,gl_FragCoord.xy*Sz.xy+r).rgb:Sk;float f=w*(.3+.62*smoothstep(1.,9.,ds));c=mix(c,s,f);float n=hs(floor(z*6.)+floor(K.x*2.5)*7.);c+=A*(1.-S)*step(.985,n)*w*.8;}gl_FragColor=vec4(nev(c),1.);}'
 :'varying vec2 T;uniform sampler2D S0,GM,RF;uniform vec4 Vg,K;uniform vec2 Mp;uniform vec3 Bg,Sk;'+luz+GF+'void main(){vec2 p=T*Vg.xy+Vg.zw,u=p/Mp;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.){gl_FragColor=vec4(Bg,1.);return;}vec3 c=solo(p,Tz);vec2 z=Sd.z>0.?(floor(p*Sd.z)+.5)/Sd.z:p;if(ga.z>.5){gl_FragColor=vec4(c*1.15,1.);return;}'
 +'vec3 l=chao(z);float w=max(ga.x,K.y);if(w>.02&&K.z>0.){vec2 r=vec2(sin(z.y*5.+K.x*2.1)+sin(z.y*2.3-K.x*1.3),sin(z.x*4.+K.x*1.7))*.0035*ga.y;r+=(hs(floor(p*3.))-.5)*.004*(1.-ga.y);vec4 f=texture2D(RF,T+r);vec3 s=mix(Sk*(.75+.25*l),f.rgb/max(f.a,.01),f.a);float e=w*(.42+.5*f.a);c=mix(c*l,s,e);'
 // faisca do sol e risco das luzes na agua
 +'float n=hs(floor(z*6.)+floor(K.x*2.5)*7.);c+=A*(1.-S)*step(.985,n)*w*l*1.3;'
 +Array.from({length:Math.min(N,4)},(_,i)=>'{vec2 d=(p-Lp['+i+'].xy-vec2(sin(z.y*6.+K.x*2.)*.16*ga.y,Lp['+i+'].w*.9))*vec2(1.5,.42);c+=Lc['+i+'].rgb*Lc['+i+'].w*exp(-dot(d,d)*1.6)*w*.38;}').join('')
 +'}else c*=l;gl_FragColor=vec4(c,1.);}'}
// luz da qualidade 0: sem tela de sombra, so o lado virado pro sol
var L0='uniform vec3 A,S;uniform vec4 Sd;vec3 chao(vec2 p){return vec3(1.);}vec3 solido(vec3 p,vec3 n){return vec3(.6+.46*max(0.,dot(n,normalize(vec3(-Sd.x,1.,-Sd.y))))+.1*max(0.,n.z));}';
// ---------- monta a malha direto no formato do mundo (24 bytes por ponto) ----------
// ponto: x,y,z float | normal xyz, material | cor rgb, brilho | u,v (0/1), largura e altura em pixels
function Malha(){this.n=0;this.c=4096;this.b=new ArrayBuffer(this.c*24);this.f=new Float32Array(this.b);this.u=new Uint8Array(this.b)}
Malha.prototype={zera:function(){this.n=0},cresce:function(){this.c*=2;var b=new ArrayBuffer(this.c*24);new Uint8Array(b).set(this.u);this.b=b;this.f=new Float32Array(b);this.u=new Uint8Array(b)},
 // quadro: 4 cantos (esq-baixo, dir-baixo, esq-cima, dir-cima), normal, material, cor (ou 4 cores), brilho, tamanho
 q:function(P,nx,ny,nz,m,c,e,w,h){if(this.n+4>this.c)this.cresce();for(var i=0;i<4;i++){var k=this.n++,o=k*6,B=k*24,U=this.u,C=c.length?c[i]:c;this.f[o]=P[i*3];this.f[o+1]=P[i*3+1];this.f[o+2]=P[i*3+2];U[B+12]=nx*127;U[B+13]=ny*127;U[B+14]=nz*127;U[B+15]=m;U[B+16]=C>>16;U[B+17]=C>>8&255;U[B+18]=C&255;U[B+19]=e?255:0;U[B+20]=i&1;U[B+21]=i>>1;U[B+22]=w;U[B+23]=h}}};
var IQ=null;function indices(){if(IQ)return IQ;var n=16383,i=new Uint16Array(n*6);for(var q=0;q<n;q++){var v=q*4,o=q*6;i[o]=v;i[o+1]=v+1;i[o+2]=v+2;i[o+3]=v+2;i[o+4]=v+1;i[o+5]=v+3}return IQ=i}
R.MUNDO={L0,agua,SO,solo,temaC,uniC,FC,dados,tex,usa,uni,tema,VS,FS,M,MUN,ABA,TM,Malha,indices,cor,N};
})(typeof window!=='undefined'?window:globalThis);
