// ---------------------------------------------------------------------------
// PAPEL 2.5D: todo boneco do jogo vira folha ilustrada, recortada e com juntas.
// As mesmas pecas do voxel fino (m.B e m.face) sao projetadas de frente (ou de
// costas) e pintadas em textura: tons chapados, traco escuro, brilho de metal,
// sombra de uma peca na outra, rosto em alta. Cada osso e uma folha.
//   faz(m,v)    esqueleto de papel da vista v (0 frente, 1 costas): junta, eixo e camada de cada osso
//   arte(m,v)   pinta e devolve {w,h,px (RGBA), L:[folhas]}
//   posa(...)   pose 3D -> giro no plano, com encurtamento
//   render(...) figurinha em pixels, sem placa de video
//   gl(...)     desenho ao vivo (chamado pelo corpo.js)
// ---------------------------------------------------------------------------
(function(R){
// a mesma fonte vai pro ajudante (Worker), que pinta os atlas fora da linha do jogo
function PAPEL_SRC(R){'use strict';
var G=R.RIG,FN=R.FINO,cos=Math.cos,sin=Math.sin,abs=Math.abs,sqrt=Math.sqrt,floor=Math.floor,max=Math.max,min=Math.min,PI=Math.PI,PT=.24,MB=24;
var ARMA=/^(w[LR]|esc)$/,ALTO=/halo|fl\d/,FIXO=/halo|^fl\d|^p[lr]$/,MAT=FN.MAT;
var hs=FN.hs,ru=FN.ru,lim=(v,a,b)=>v<a?a:v>b?b:v,liso=(a,b,v)=>{v=(v-a)/(b-a);v=v<0?0:v>1?1:v;return v*v*(3-2*v)};
function rot(rx,ry,rz){return FN.mat3(rx||0,ry||0,rz||0)}
// linhas da camera: direita, cima, pra quem olha
function olhar(f,t){var c=cos(f),s=sin(f),a=cos(t),b=sin(t);return[c,0,s,s*b,a,-c*b,-s*a,b,c*a]}
// meia caixa da peca na tela
function sobra(V,b){var M=b.rx||b.ry||b.rz?rot(b.rx,b.ry,b.rz):null,k=max(1,b.k||1),kz=max(1,b.kz!=null?b.kz:b.k||1),h=[max(b.w/2*k,.0125),max(b.h/2,.0125),max(b.d/2*kz,.0125)],A=[],i,j;if(b.t==='d')h[1]=max(b.h,.0125);for(i=0;i<3;i++)for(j=0;j<3;j++)A[i*3+j]=M?V[i*3]*M[j]+V[i*3+1]*M[3+j]+V[i*3+2]*M[6+j]:V[i*3+j];
 return{A:A,h:h,x:V[0]*b.x+V[1]*b.y+V[2]*b.z,y:V[3]*b.x+V[4]*b.y+V[5]*b.z,z:V[6]*b.x+V[7]*b.y+V[8]*b.z,X:abs(A[0])*h[0]+abs(A[1])*h[1]+abs(A[2])*h[2],Y:abs(A[3])*h[0]+abs(A[4])*h[1]+abs(A[5])*h[2],Z:abs(A[6])*h[0]+abs(A[7])*h[1]+abs(A[8])*h[2]}}
// ---------- esqueleto de papel ----------
function ossos(m){if(m.pesq)return m.pesq;var N=[],ix={},n;function add(n){if(ix[n]!=null)return;var p=m.bone[n].p;if(p)add(p);ix[n]=N.length;N.push(n)}for(n in m.bone)add(n);if(N.length>MB)N.length=MB;var B=N.map(()=>[]);m.B.forEach(b=>{var i=ix[b.n];if(i!=null&&i<MB)B[i].push(b)});
 return m.pesq={N:N,ix:ix,nb:N.length,par:N.map(n=>m.bone[n].p?ix[m.bone[n].p]:-1),B:B,v:[null,null]}}
function faz(m,v){v=v?1:0;var S=ossos(m);if(S.v[v])return S.v[v];var hum=m.bone.armR||m.bone.legL,quad=m.bone.qFL,F0=m.bicho?1.05:quad?1.12:hum?.4:min(1.1,m.yaw||.42),N=S.N,nb=S.nb,PF=[],off=[],zo=[],ax=[],L=[],i,vir=f=>v?PI-f:f;
 function area(B,f){var V=olhar(vir(f),0),x0=9,x1=-9,y0=9,y1=-9;B.forEach(b=>{if(b.cut||b.so)return;var q=sobra(V,b);x0=min(x0,q.x-q.X);x1=max(x1,q.x+q.X);y0=min(y0,q.y-q.Y);y1=max(y1,q.y+q.Y)});return(x1-x0)*(y1-y0)}
 for(i=0;i<nb;i++){var n=N[i],f=F0;if(ARMA.test(n)&&S.B[i].length){if(area(S.B[i],1.25)>area(S.B[i],F0)*1.12)f=1.25}else if(/wing/.test(n)&&quad)f=.7;PF.push(olhar(vir(f),ALTO.test(n)?.5:PT))}
 for(i=0;i<nb;i++){var b=m.bone[N[i]],p=S.par[i];if(p<0){off.push([b.x,b.y]);zo.push(0);continue}var V=PF[p];off.push([V[0]*b.x+V[1]*b.y+V[2]*b.z,V[3]*b.x+V[4]*b.y+V[5]*b.z]);zo.push(zo[p]+(V[6]*b.x+V[7]*b.y+V[8]*b.z)*(ARMA.test(N[p])?.3:1))}
 // quem fica na frente de quem
 var cam=n=>v?(/^(head|jaw|hair|lock|rabo)/.test(n)&&hum?.12:/^cape/.test(n)?.1:/^(leg|shin)/.test(n)&&m.bone.skirt?-.1:0):/^(armR|foreR|wR|handR)/.test(n)&&hum?.55:m.bone.skirt&&/^(leg|shin)/.test(n)?-.1:/^(legR|shinR)/.test(n)&&hum?.22:/^(head|jaw|hair|lock|rabo)/.test(n)&&hum?.12:/^esc$/.test(n)?.6:/^skirt/.test(n)?.05:/^wL/.test(n)?.7:/^(armL|foreL)/.test(n)&&m.st==='bow'?.6:0;
 // eixo de cada osso: onde esta a ponta dele no corpo parado
 var fp=vir(hum?1.02:F0),cp=cos(fp),sp=sin(fp);
 for(i=0;i<nb;i++){var a=null,j,B=S.B[i],n=N[i];if(!FIXO.test(n)&&!/^(root|hip|torso|head)$/.test(n)){for(j=i+1;j<nb&&!a;j++)if(S.par[j]===i&&/^(fore|shin|tail2|wing2|cape2|hair2|neck\d|head\d|q..s|t\db|l\db)/.test(N[j])){var c=m.bone[N[j]];a=[c.x,c.y,c.z]}if(!a&&B.length){var x0=9,x1=-9,y0=9,y1=-9,z0=9,z1=-9;B.forEach(b=>{if(b.cut||b.so)return;x0=min(x0,b.x-b.w/2);x1=max(x1,b.x+b.w/2);y0=min(y0,b.y-b.h/2);y1=max(y1,b.y+b.h/2);z0=min(z0,b.z-b.d/2);z1=max(z1,b.z+b.d/2)});a=[(x0+x1)/2,(y0+y1)/2,(z0+z1)/2];if(ARMA.test(n)&&n!=='esc'){var g=[max(-x0,x1),max(-y0,y1),max(-z0,z1)];a=g[2]>=g[1]?[0,0,z1>-z0?1:-1]:[0,y1>-y0*.8?1:-1,0]}}}
  if(!a||Math.hypot(a[0],a[1],a[2])<.05)a=[0,1,0];var l=Math.hypot(a[0],a[1],a[2]);a=a.map(v=>v/l);var u0=a[0]*cp+a[2]*sp,u1=a[1],ul=Math.hypot(u0,u1);if(ul<.35){a=[0,1,0];u0=0;u1=ul=1}ax.push([a[0],a[1],a[2],Math.atan2(u1,u0),ul,u0/ul,u1/ul])}
 // folhas: uma por osso; a cabeca com cabelo comprido vira duas (na frente e atras do tronco)
 for(i=0;i<nb;i++){var B=S.B[i],A=0,Z=0,q,bx=[9,9,-9,-9],zi=9,baixo=0;if(!B.length)continue;var Q=B.map(b=>sobra(PF[i],b));B.forEach((b,j)=>{if(b.cut||b.so)return;q=Q[j];var a=(q.X+.01)*(q.Y+.01);A+=a;Z+=a*q.z;bx=[min(bx[0],q.x-q.X),min(bx[1],q.y-q.Y),max(bx[2],q.x+q.X),max(bx[3],q.y+q.Y)];if(q.y-q.Y<-.1){baixo=1;zi=min(zi,q.z-q.Z)}});if(!A)continue;
  var z=zo[i]+Z/A+cam(N[i]);if(N[i]==='head'&&hum&&S.ix.torso!=null&&baixo&&zi<-.12){var zt=-.07;L.push({i:i,z:zo[i]-.42,z0:-9,z1:zt,tras:1,bx:bx});L.push({i:i,z:z,z0:zt,z1:9,bx:bx})}else L.push({i:i,z:z,z0:-9,z1:9,bx:bx})}
 L.sort((a,b)=>a.z-b.z);
 var of=new Float32Array(MB*3);off.forEach((o,i)=>{of[i*3]=o[0];of[i*3+1]=o[1]});
 return S.v[v]={S:S,v:v,L:L,PF:PF,of:of,ax:ax,cp:cp,sp:sp,f:F0,cF:cos(vir(F0)),sF:max(.75,sin(F0)),lado:!!hum,sg:v?-1:1}}
// ---------- pose ----------
var R3=new Float32Array(MB*9),TA=new Float32Array(MB);
// base: 3x4 por linhas; out: nb x 3 linhas de 4 (a coluna z segue a base: a folha nunca sai do plano)
function posa(m,q,K,B,out){var S=q.S,nb=S.nb,par=S.par,of=q.of,cp=q.cp,sp=q.sp,i,j,r,vs=q.sg,fl=1,sq=1;
 for(i=0;i<nb;i++){var k=i*6,p=par[i],a=i*9,b=p*9,rx=K[k],ry=K[k+1],rz=K[k+2];if(rx||ry||rz){var M=FN.mat3(rx,ry,rz);if(p<0)for(j=0;j<9;j++)R3[a+j]=M[j];else for(r=0;r<9;r+=3)for(j=0;j<3;j++)R3[a+r+j]=R3[b+r]*M[j]+R3[b+r+1]*M[3+j]+R3[b+r+2]*M[6+j]}else if(p<0)for(j=0;j<9;j++)R3[a+j]=j%4?0:1;else for(j=0;j<9;j++)R3[a+j]=R3[b+j]}
 // rodopio do corpo inteiro: a folha estreita e vira
 var h=S.ix.torso!=null?par[S.ix.torso]:0;if(h>=0){var g=(R3[h*9+2]*cp+R3[h*9+8]*sp)/sp;if(g<.34){fl=g<0?-1:1;sq=max(.14,min(1,abs(g)/.34))}}var W=fl*sq;
 for(i=0;i<nb;i++){k=i*6;p=par[i];a=i*9;var A=q.ax[i],w=i*12,s=p<0?0:p*12,P=p<0?B:out,x=of[i*3],y=of[i*3+1],k3=K[k+3],k4=K[k+4],k5=K[k+5];
  var t=(p<0?0:TA[p])-K[k]+(K[k+2]*.6+(FIXO.test(S.N[i])?0:K[k+1]*.3))*vs;
  if(!FIXO.test(S.N[i])){var X=((R3[a]*A[0]+R3[a+1]*A[1]+R3[a+2]*A[2])*cp+(R3[a+6]*A[0]+R3[a+7]*A[1]+R3[a+8]*A[2])*sp)*fl,Y=R3[a+3]*A[0]+R3[a+4]*A[1]+R3[a+5]*A[2],e=.2*A[4],c0=cos(t),s0=sin(t),X1=X+e*(A[5]*c0-A[6]*s0),Y1=Y+e*(A[5]*s0+A[6]*c0),l=Math.hypot(X,Y)/A[4],sc=/^(root|hip|torso|head)$/.test(S.N[i])?max(.9,min(1.03,l)):max(.62,min(1.08,l));t=Math.atan2(Y1,X1)-A[3]}else sc=1;
  TA[i]=t;c0=cos(t);s0=sin(t);var ux=A[5],uy=A[6],z=sc-1,m00=1+z*ux*ux,m01=z*ux*uy,m11=1+z*uy*uy,a0=c0*m00-s0*m01,a1=c0*m01-s0*m11,b0=s0*m00+c0*m01,b1=s0*m01+c0*m11;
  // o passo do osso vem no espaco do pai
  if(k3||k4||k5){if(p<0){X=k3*cp+k5*sp;Y=k4}else{b=p*9;X=(R3[b]*k3+R3[b+1]*k4+R3[b+2]*k5)*cp+(R3[b+6]*k3+R3[b+7]*k4+R3[b+8]*k5)*sp;Y=R3[b+3]*k3+R3[b+4]*k4+R3[b+5]*k5;X*=fl}X*=W;}else X=Y=0;
  for(r=0;r<12;r+=4){var U=B[r]*W,Vv=B[r+1];out[w+r]=U*a0+Vv*b0;out[w+r+1]=U*a1+Vv*b1;out[w+r+2]=B[r+2];out[w+r+3]=P[s+r]*x+P[s+r+1]*y+P[s+r+3]+B[r]*X+Vv*Y}}
 if(out.length>MB*12)out[MB*12]=q.v;return out}
// ---------------------------------------------------------------------------
// PINTURA: cada osso e lancado raio por raio (conta fechada pra bola, caixa,
// cone, capsula e poligono; passo a passo pro resto) e depois pintado.
// ---------------------------------------------------------------------------
var CAP=1<<18,bZ=new Float32Array(CAP),bB=new Float32Array(CAP),bR=new Uint16Array(CAP),bT=new Float32Array(CAP),b1=new Float32Array(CAP),b2=new Float32Array(CAP),b3=new Float32Array(CAP),VZ=-99;
function cabe(n){if(n<=CAP)return;CAP=n*1.3|0;bZ=new Float32Array(CAP);bB=new Float32Array(CAP);bR=new Uint16Array(CAP);bT=new Float32Array(CAP);b1=new Float32Array(CAP);b2=new Float32Array(CAP);b3=new Float32Array(CAP)}
// paletas em uso: 7 tons em numeros + material + cor do traco
var RL=[null],RI=new Map();
function tinta(c,m){var k=c*16+m,i=RI.get(k);if(i)return i;if(RL.length>60000){RL=[null];RI.clear()}var r=FN.ramp(c,m),a=new Float32Array(27);for(var j=0;j<7;j++){a[j*3]=r[j]>>16;a[j*3+1]=r[j]>>8&255;a[j*3+2]=r[j]&255}
 // traco: a propria cor bem escura, puxada pro roxo
 var R0=c>>16,G0=c>>8&255,B0=c&255,lu=(R0*.3+G0*.59+B0*.11)/255,f=.17+.1*lu;a[21]=R0*f+14;a[22]=G0*f+5;a[23]=B0*f+14;a[24]=m;a[25]=R0;a[26]=G0+B0*256;RL.push(a);RI.set(k,RL.length-1);return RL.length-1}
// ---------- textura do material, em tons (x,y,z em unidades do osso) ----------
function mate(m,x,y,z,L){var a,b,v,c;switch(m){
 case 0:return(ru(x*5+9,y*2.6,z*5)-.5)*1.5;
 case 2:x*=33;y*=33;z*=33;a=L===0?z+y*.6:L===2?x+y*.6:x+z*.8;b=L===0?x:L===2?z:y;v=a*.42+sin(b*.11+floor(a*.21))*1.0;c=v-floor(v);v=floor(v);return(hs(v,3,L)-.5)*1.5-(c<.16?1.5*(1-c/.16):0)*(hs(v,7,L)>.35?1:.3);
 case 5:return(ru(x*20,y*20,z*20)-.5)*2;
 case 6:return(ru(x*9,y*5,z*9)-.5)*1.5;
 case 7:a=(x*.7+y+z*.4)*3;a-=floor(a);return(abs(a-.5)<.1?1.6:0)+(ru(x*5,y*5,z*5)-.5)*1.4;
 case 8:return(ru(x*8,y*8,z*8)-.5)*1.4;
 case 9:x*=33;y*=33;z*=33;a=L===0?ru(x*.05,y*.42,z*.42):L===2?ru(x*.42,y*.42,z*.05):ru(x*.42,y*.05,z*.42);b=a*5;b-=floor(b);return b<.2?-1.5:b>.75?.7:0;
 case 10:a=ru(x*5,y*5,z*5);b=ru(x*3.6+40,y*3.6,z*3.6);return(a-.5)*2+(abs(b-.5)<.018?-2.4:0);
 case 11:x*=33;y*=33;z*=33;v=floor(y*.2);a=(x+z*.9)*.16+(v&1)*.5;b=abs(a-floor(a)-.5)*2;c=y*.2-v;return c<.16+b*b*.5?-1.7:c>.7?.7:.1;
 case 12:x*=33;y*=33;z*=33;a=abs((x+z)*.5+y*.5)%4;return(a<.6?.9:0)+(ru(x*.2,y*.2,z*.2)-.5)*1.6;
 case 13:a=y*33*.17+abs(x+z)*33*.1;a-=floor(a);return a<.16?-1.6:a>.8?.7:0;
 case 15:return(ru(x*4,y*4,z*4)-.5)*1.4}
 return 0}
// ---------- dentro da peca? (coordenada local) ----------
function dentroP(P,x,y){var c=false,n=P.length;for(var i=0,j=n-1;i<n;j=i++){var a=P[i],b=P[j];if(a[1]>y!==b[1]>y&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
function beira(P,x,y,W,H){var n=P.length,m=9;for(var i=0,j=n-1;i<n;j=i++){var a=P[i],b=P[j],ex=(b[0]-a[0])*W,ey=(b[1]-a[1])*H,px=(x-a[0])*W,py=(y-a[1])*H,t=max(0,min(1,(px*ex+py*ey)/(ex*ex+ey*ey||1))),dx=px-ex*t,dy=py-ey*t;m=min(m,dx*dx+dy*dy)}return sqrt(m)}
function tem(q,x,y,z){var b=q.b,S=q.S,hx=q.hx,hy=q.hy,hz=q.hz,a,e,o;if(q.tap){var h=(y/hy+1)*.5;a=1+(q.k-1)*h;e=1+(q.kz-1)*h;x/=max(a,.02);z/=max(e,.02)}x=abs(x)/hx;z=abs(z)/hz;var yy=y/hy;
 if(S===0){if(x>1||z>1||yy>1||yy<-1)return false;var r=q.r;if(!r)return true;a=x*hx-hx+r;e=abs(y)-hy+r;o=z*hz-hz+r;a=a>0?a:0;e=e>0?e:0;o=o>0?o:0;return a*a+e*e+o*o<=r*r}
 if(S===1){if(q.Q===2)return x*x+yy*yy+z*z<=1;return Math.pow(x,q.Q)+Math.pow(abs(yy),q.Q)+Math.pow(z,q.Q)<=1}
 if(S===2)return x*x+z*z<=1&&yy<=1&&yy>=-1;
 if(S===3){e=max(0,abs(y)-max(0,hy-hx))/hx;return x*x+z*z+e*e<=1}
 if(S===4){a=(sqrt(x*x+z*z)-1+q.f)/q.f;return a*a+yy*yy<=1}
 if(S===7)return y>=0&&x*x+z*z+y*y/(b.h*b.h)<=1;return false}
// ---------- estado da peca que esta sendo pintada ----------
var pc={},FORMA={b:0,e:1,c:2,k:3,o:4,p:5,f:6,d:7};
function peca(b,V){var q=sobra(V,b),S=FORMA[b.t]||0,m=b.m!=null?(typeof b.m==='number'?b.m:MAT[b.m]||0):b.e?4:0,hx=max(b.w/2,.0125),hy=max(b.h/2,.0125),hz=max(b.d/2,.0125),mn=min(hx,hy,hz),c=G.hex(b.c),m2=b.m2!=null?MAT[b.m2]:m,c2=b.c2!=null?G.hex(b.c2):-1,k=b.k!=null?b.k:1,kz=b.kz!=null?b.kz:k,T=null,i;
 if(S===7)hy=max(b.h,.0125);if(c2>=0&&!b.p){T=[];for(i=0;i<9;i++)T.push(tinta(G.mix(c,c2,i/8),i<5?m:m2))}
 q.b=b;q.S=S;q.m=m;q.hx=hx;q.hy=hy;q.hz=hz;q.r=S===0?(b.r!=null?min(b.r,mn):b.t?min(.1,mn*.6):min(.15,mn*.75)):0;q.Q=b.q||2;q.f=b.t==='o'?b.f||.25:0;q.k=k;q.kz=kz;q.tap=(k!==1||kz!==1)&&S!==6&&S!==1;q.i1=tinta(c,m);q.i2=c2>=0?tinta(c2,m2):0;q.T=T;q.L=hy>=hx&&hy>=hz?1:hx>=hz?0:2;q.tn=(b.tn||0)*4.5+(b.e||m===4?.6:0);q.p=c2>=0?b.p:null;q.gx=b.x;q.gy=b.y;q.gz=b.z;q.lc=-1;q.li=0;return q}
// pinta um ponto: cor da peca + estampa + textura do material
function ponto(q,p,x,y,z,Z){var i=q.i1,m=q.m,t=q.tn,h=q.S===7?y/q.hy:(y/q.hy+1)*.5,a,o,b=q.b;
 if(q.T){a=h<0?0:h>1?1:h;i=q.T[(a*a*(3-2*a)*8+.5)|0]}
 else if(q.p){var ux=x/q.hx,uy=y/q.hy,uz=z/q.hz,n=b.pn;o=false;switch(q.p){case'listra':a=h*(n||4)+ru(x*9,1,z*9)*.12;o=a-floor(a)<.42;break;case'listrav':a=Math.atan2(uz,ux)/PI*(n||5);o=a-floor(a)<.42;break;
   case'pinta':a=(n||4)*.5;var c0=floor(ux*a+50),c1=floor(uy*a+50),c2=floor(uz*a+50),j0=hs(c0,c1,c2);if(j0<.6){var f0=ux*a+50-c0-.5-(hs(c1,c0,3)-.5)*.4,f1=uy*a+50-c1-.5-(hs(c2,c0,4)-.5)*.4,f2=uz*a+50-c2-.5;o=f0*f0+f1*f1+f2*f2*.4<.055+j0*.12}break;
   case'xadrez':a=(n||4)*.5;o=(floor(ux*a+20)+floor(uy*a+20)+floor(uz*a+20))&1;break;case'barriga':o=uz*.8-uy*.55>(n!=null?n:.45)*max(.6,sqrt(ux*ux+uy*uy+uz*uz));break;case'costas':o=uy*.8-uz*.5>(n!=null?n:.4)*max(.6,sqrt(ux*ux+uy*uy+uz*uz));break;case'faixa':o=abs(h-(n!=null?n:.5))<.09;break;case'ponta':o=h>(n!=null?n:.7)+sin(ux*9)*.02}if(o){i=q.i2;m=RL[i][24]}}
 if(b.bi&&q.S===5)t+=beira(b.pts,x/(q.hx*2),y/(q.hy*2),q.hx*2,q.hy*2)<.02?1.5:x*q.lado>0?.5:-.7;
 bZ[p]=Z;bR[p]=i;bT[p]=t+(h-.5)*.8+(m===1?0:mate(m,x+q.gx,y+q.gy,z+q.gz,q.L))}
// cor que veio de funcao livre
function livre(q,a){var c,m=q.m,t=0;if(typeof a==='object'){c=a[0];if(a[1]!=null)m=typeof a[1]==='string'?MAT[a[1]]:a[1];if(a[2]!=null)t=a[2]*4.5}else c=a;if(typeof c==='string')c=G.hex(c);if(c!==q.lc||m!==q.lm){q.lc=c;q.lm=m;q.li=tinta(c,m)}q.lt=t}
// ---------- lanca uma peca no quadro do osso ----------
// g={x0,y1,w,h,d}: canto de cima, tamanho e pixels por unidade; z0,z1: fatia em profundidade
function lanca(q,g,z0,z1,V){var b=q.b,S=q.S,A=q.A,d=1/g.d,w=g.w,X=q.X,Y=q.Y,Zm=q.Z,i0,i1,j0,j1,hx=q.hx,hy=q.hy,hz=q.hz;
 if(S===7){X+=0;Y+=0}i0=max(0,floor((q.x-X-g.x0)*g.d-.5));i1=min(w-1,Math.ceil((q.x+X-g.x0)*g.d));j0=max(0,floor((g.y1-q.y-Y)*g.d-.5));j1=min(g.h-1,Math.ceil((g.y1-q.y+Y)*g.d));if(i1<i0||j1<j0)return;
 var a00=A[0],a01=A[1],a02=A[2],a10=A[3],a11=A[4],a12=A[5],Dx=A[6],Dy=A[7],Dz=A[8],eps=.011,i,j,p,dx,dy,px,py,pz,t,u,x,y,z,Z,T;
 if(b.so||b.cut){var fn=S===6?b.f:null;for(j=j0;j<=j1;j++){dy=g.y1-(j+.5)*d-q.y;p=j*w+i0;for(i=i0;i<=i1;i++,p++){Z=bZ[p];if(Z===VZ)continue;dx=g.x0+(i+.5)*d-q.x;for(var pas=0;pas<60;pas++){t=Z-q.z-.006;x=a00*dx+a10*dy+Dx*t;y=a01*dx+a11*dy+Dy*t;z=a02*dx+a12*dy+Dz*t;var ok;if(S===6){ok=fn(x+b.x,y+b.y,z+b.z,g.s);ok=ok==null||ok===false?0:ok||1}else if(S===5)ok=abs(z)<=hz&&dentroP(b.pts,x/(hx*2),y/(hy*2));else ok=tem(q,x,y,z);if(!ok)break;
     if(b.cut){Z-=.012;bZ[p]=Z;bT[p]-=pas?0:1.2;if(Z<=bB[p]){bZ[p]=VZ;break}}else{if(S===6){livre(q,ok);bR[p]=q.li;bT[p]=q.lt*.8+q.tn}else ponto(q,p,x,y,z,Z);break}}}}return}
 if(S===6){solta(q,g,z0,z1,V,i0,i1,j0,j1);return}
 var ix=1/(hx*hx),iy=1/(hy*hy),iz=1/(hz*hz),tap=q.tap,ok2=1,mod=S;
 // o que nao tem conta fechada vai no passo
 if(S===4||S===7||tap&&(S===0||S===3||S===2&&q.k!==q.kz))mod=9;q.lado=a00>0?1:-1;
 var al=0,be=0;if(S===2){al=(1+q.k)/2;be=(q.k-1)/(2*hy)}var LL=S===3?max(0,hy-hx):0,ihx=ix,QA=Dx*Dx*ix+Dy*Dy*iy+Dz*Dz*iz,CA=Dx*Dx*ix+Dz*Dz*iz,Dl=1/(Dy||1e-6),st=max(.012,min(.03,q.f?min(hy,hx*q.f)*.7:min(hx,hy,hz)*.7));
 for(j=j0;j<=j1;j++){dy=g.y1-(j+.5)*d-q.y;p=j*w+i0;for(i=i0;i<=i1;i++,p++){dx=g.x0+(i+.5)*d-q.x;px=a00*dx+a10*dy;py=a01*dx+a11*dy;pz=a02*dx+a12*dy;t=-99;u=99;
   if(mod===1&&q.Q===2){var Bq=px*Dx*ix+py*Dy*iy+pz*Dz*iz,Cq=px*px*ix+py*py*iy+pz*pz*iz-1,ds=Bq*Bq-QA*Cq;if(ds<0)continue;ds=sqrt(ds);t=(-Bq+ds)/QA;u=(-Bq-ds)/QA}
   else if(mod===1){var Q=q.Q,t0=(-(px*Dx*ix+py*Dy*iy+pz*Dz*iz)+sqrt(max(0,Math.pow(px*Dx*ix+py*Dy*iy+pz*Dz*iz,2)-QA*(px*px*ix+py*py*iy+pz*pz*iz-3))))/QA,n,F=1,q1=Q-1;for(n=0;n<9;n++){x=(px+t0*Dx)/hx;y=(py+t0*Dy)/hy;z=(pz+t0*Dz)/hz;var ax=abs(x),ay=abs(y),az=abs(z),p1=Math.pow(ax,q1),p2=Math.pow(ay,q1),p3=Math.pow(az,q1);F=p1*ax+p2*ay+p3*az-1;if(F<.02)break;var dF=Q*((x<0?-p1:p1)*Dx/hx+(y<0?-p2:p2)*Dy/hy+(z<0?-p3:p3)*Dz/hz);if(dF<=1e-4){F=9;break}t0-=F/dF}if(F>.05)continue;t=t0;u=t-Zm}
   else if(mod===2){var a1=al+be*py,b1_=be*Dy,Aq=CA-b1_*b1_,Bk=px*Dx*ix+pz*Dz*iz-a1*b1_,Ck=px*px*ix+pz*pz*iz-a1*a1,y0=(-hy-py)*Dl,y1=(hy-py)*Dl;if(y0>y1){z=y0;y0=y1;y1=z}if(abs(Dy)<1e-5){if(abs(py)>hy)continue;y0=-9;y1=9}if(Aq>1e-6){ds=Bk*Bk-Aq*Ck;if(ds<0)continue;ds=sqrt(ds);t=min(y1,(-Bk+ds)/Aq);u=max(y0,(-Bk-ds)/Aq);if(t<u)continue}else{t=y1;u=y0;y=py+t*Dy;z=al+be*y;x=px+t*Dx;var zz=pz+t*Dz;if(x*x*ix+zz*zz*iz>z*z){ds=Bk*Bk-Aq*Ck;if(ds<0||abs(Aq)<1e-9)continue;ds=sqrt(ds);var r1=(-Bk+ds)/Aq,r2=(-Bk-ds)/Aq,hi=max(r1,r2),lo=min(r1,r2);t=hi<=y1&&hi>=y0?hi:lo<=y1&&lo>=y0?lo:-99;if(t===-99)continue}}}
   else if(mod===3){Bk=px*Dx*ix+pz*Dz*iz;Ck=px*px*ix+pz*pz*iz-1;var hit=0;if(CA>1e-6){ds=Bk*Bk-CA*Ck;if(ds<0)continue;ds=sqrt(ds);t=(-Bk+ds)/CA;u=(-Bk-ds)/CA;y=py+t*Dy;if(abs(y)<=LL)hit=1}if(!hit){t=-99;for(var e=-1;e<2;e+=2){var pe=py-e*LL;Bq=px*Dx*ix+pe*Dy*ihx+pz*Dz*iz;Cq=px*px*ix+pe*pe*ihx+pz*pz*iz-1;var Ae=Dx*Dx*ix+Dy*Dy*ihx+Dz*Dz*iz;ds=Bq*Bq-Ae*Cq;if(ds<0)continue;ds=sqrt(ds);var te=(-Bq+ds)/Ae;if(te>t){t=te;u=(-Bq-ds)/Ae}}if(t===-99)continue}}
   else if(mod===0){t=99;u=-99;var kx=1/(Dx||1e-7),ky=1/(Dy||1e-7),kz=1/(Dz||1e-7),q1=(hx-px)*kx,q2=(-hx-px)*kx;if(q1<q2){z=q1;q1=q2;q2=z}t=q1;u=q2;q1=(hy-py)*ky;q2=(-hy-py)*ky;if(q1<q2){z=q1;q1=q2;q2=z}if(q1<t)t=q1;if(q2>u)u=q2;q1=(hz-pz)*kz;q2=(-hz-pz)*kz;if(q1<q2){z=q1;q1=q2;q2=z}if(q1<t)t=q1;if(q2>u)u=q2;if(t<u)continue;var r=q.r;if(r>0){for(n=0;n<9;n++){x=abs(px+t*Dx)-hx+r;y=abs(py+t*Dy)-hy+r;z=abs(pz+t*Dz)-hz+r;x=x>0?x:0;y=y>0?y:0;z=z>0?z:0;F=sqrt(x*x+y*y+z*z)-r;if(F<.0025)break;t-=F;if(t<u){F=9;break}}if(F>.006)continue}}
   else if(mod===5){t=(Dz<0?-hz-pz:hz-pz)/(Dz||1e-6);u=(Dz<0?hz-pz:-hz-pz)/(Dz||1e-6);if(abs(Dz)<.02||abs(t)>9){t=min(t,q.Z+.02);u=max(u,-q.Z-.02)}var iW=.5/hx,iH=.5/hy;if(!dentroP(b.pts,(px+t*Dx)*iW,(py+t*Dy)*iH)){n=max(3,min(24,Math.ceil((t-u)/.02)));var sh=(t-u)/n,ac=0;for(var e2=1;e2<=n;e2++)if(dentroP(b.pts,(px+(t-sh*e2)*Dx)*iW,(py+(t-sh*e2)*Dy)*iH)){ac=1;t-=sh*(e2-.5);break}if(!ac)continue}}
   else{t=Zm;ac=0;for(;t>-Zm;t-=st)if(tem(q,px+t*Dx,py+t*Dy,pz+t*Dz)){ac=1;break}if(!ac)continue;var ta=t+st,tb=t;for(n=0;n<4;n++){var tm=(ta+tb)/2;if(tem(q,px+tm*Dx,py+tm*Dy,pz+tm*Dz))tb=tm;else ta=tm}t=tb;u=-Zm}
   Z=q.z+t;if(Z<z0)continue;if(Z>z1){if(q.z+u>z1)continue;Z=z1;t=z1-q.z}
   T=bZ[p];if(u!==99&&q.z+u<bB[p])bB[p]=q.z+u;if(Z<T-eps)continue;ponto(q,p,px+t*Dx,py+t*Dy,pz+t*Dz,Z)}}}
// ---------- funcao livre: malha grossa de raios acha a casca, depois um palpite por pixel ----------
var cT=new Float32Array(1<<15);
function solta(q,g,z0,z1,V,i0,i1,j0,j1){var b=q.b,fn=b.f,s=g.s,d=1/g.d,w=g.w,hx=b.w/2,hy=b.h/2,hz=b.d/2,W=g.ras?2:min(3,max(1,floor(.02*g.d))),nx=floor((i1-i0)/W)+2,ny=floor((j1-j0)/W)+2,i,j,k,n,t,u,a,x,y,z,V0=V[0],V1=V[1],V2=V[2],V3=V[3],V4=V[4],V5=V[5],Dx=V[6],Dy=V[7],Dz=V[8],st=s*(g.ras?1.5:.86),kx=1/(Dx||1e-7),ky=1/(Dy||1e-7),kz=1/(Dz||1e-7),q1,q2;
 if(nx*ny>cT.length)cT=new Float32Array(nx*ny*2);
 for(j=0;j<ny;j++){var Y=g.y1-(j0+j*W+.5)*d-q.y;for(i=0;i<nx;i++){var X=g.x0+(i0+i*W+.5)*d-q.x,px=V0*X+V3*Y,py=V1*X+V4*Y,pz=V2*X+V5*Y;k=j*nx+i;cT[k]=VZ;q1=(hx-px)*kx;q2=(-hx-px)*kx;if(q1<q2){z=q1;q1=q2;q2=z}t=q1;u=q2;q1=(hy-py)*ky;q2=(-hy-py)*ky;if(q1<q2){z=q1;q1=q2;q2=z}if(q1<t)t=q1;if(q2>u)u=q2;q1=(hz-pz)*kz;q2=(-hz-pz)*kz;if(q1<q2){z=q1;q1=q2;q2=z}if(q1<t)t=q1;if(q2>u)u=q2;
   if(q.z+t>z1)t=z1-q.z;if(q.z+u<z0)u=z0-q.z;if(t<=u)continue;px+=b.x;py+=b.y;pz+=b.z;var pr=1;for(t-=st*.3;t>u;t-=st){a=fn(px+t*Dx,py+t*Dy,pz+t*Dz,s);if(a!=null&&a!==false){if(!pr){var ta=t+st,tb=t;for(n=0;n<3;n++){var tm=(ta+tb)/2;a=fn(px+tm*Dx,py+tm*Dy,pz+tm*Dz,s);if(a!=null&&a!==false)tb=tm;else ta=tm}t=tb}cT[k]=t;break}pr=0}}}
 var iW=1/W;for(j=j0;j<=j1;j++){Y=g.y1-(j+.5)*d-q.y;var gy=(j-j0)*iW,cj=floor(gy),fy=gy-cj,p=j*w+i0;for(i=i0;i<=i1;i++,p++){var gx=(i-i0)*iW,ci=floor(gx),fx=gx-ci;k=cj*nx+ci;var A=cT[k],B=cT[k+1],C=cT[k+nx],D=cT[k+nx+1],hi=max(A,B,C,D);if(hi===VZ)continue;
   X=g.x0+(i+.5)*d-q.x;px=V0*X+V3*Y+b.x;py=V1*X+V4*Y+b.y;pz=V2*X+V5*Y+b.z;var lo=min(A,B,C,D);a=null;
   if(hi-lo<.05){t=(A*(1-fx)+B*fx)*(1-fy)+(C*(1-fx)+D*fx)*fy;a=fn(px+(t-.005)*Dx,py+(t-.005)*Dy,pz+(t-.005)*Dz,s);if(a==null||a===false){t-=.02;a=fn(px+t*Dx,py+t*Dy,pz+t*Dz,s)}}
   else for(n=0;n<4;n++){t=-98;for(var o=0;o<4;o++){var v=o===0?A:o===1?B:o===2?C:D;if(v<hi+1e-6&&v>t)t=v}if(t<=-98)break;hi=t-.03;a=fn(px+(t-.005)*Dx,py+(t-.005)*Dy,pz+(t-.005)*Dz,s);if(a==null||a===false){t-=.02;a=fn(px+t*Dx,py+t*Dy,pz+t*Dz,s)}if(a!=null&&a!==false)break}
   if(a==null||a===false)continue;var Z=q.z+t;if(Z<bB[p])bB[p]=Z-.02;if(Z<bZ[p]-s*.95)continue;livre(q,a);bZ[p]=Z;bR[p]=q.li;bT[p]=q.lt+q.tn+((py+t*Dy-b.y)/(hy||1))*.3}}}
// ---------- do relevo pra tinta ----------
// borra 1 2 1 nos dois sentidos (n vezes)
var bX=new Float32Array(CAP);
function borra(A,w,h,n){var N=w*h,i,j,p;if(bX.length<N)bX=new Float32Array(N*1.3|0);var X=bX;while(n-->0){for(j=0;j<h;j++){p=j*w;var a=A[p],b=A[p];for(i=0;i<w-1;i++,p++){var c=A[p+1];X[p]=(a+b+b+c)*.25;a=b;b=c}X[p]=(a+b*3)*.25}
 for(p=0;p<w;p++)A[p]=(X[p]*3+X[p+w])*.25;var e=N-w;for(p=w;p<e;p++)A[p]=(X[p-w]+X[p]+X[p]+X[p+w])*.25;for(p=e;p<N;p++)A[p]=(X[p]*3+X[p-w])*.25}}
// media corrida de raio r nos dois sentidos
function caixa(A,w,h,r){var N=w*h,i,j,p,s,k=1/(2*r+1);if(bX.length<N)bX=new Float32Array(N*1.3|0);var X=bX,L=w-1;for(j=0;j<h;j++){p=j*w;s=A[p]*(r+1);for(i=1;i<=r;i++)s+=A[p+(i<L?i:L)];for(i=0;i<w;i++){X[p+i]=s*k;s+=A[p+(i+r+1<L?i+r+1:L)]-A[p+(i-r>0?i-r:0)]}}
 var C=cS;if(C.length<w)C=cS=new Float32Array(w*2);for(i=0;i<w;i++){s=X[i]*(r+1);for(j=1;j<=r;j++)s+=X[(j<h?j:h-1)*w+i];C[i]=s}for(j=0;j<h;j++){p=j*w;var a=(j+r+1<h?j+r+1:h-1)*w,b=(j-r>0?j-r:0)*w;for(i=0;i<w;i++){A[p+i]=C[i]*k;C[i]+=X[a+i]-X[b+i]}}}
var cS=new Float32Array(1024),bS=new Float32Array(CAP),PP4=new Uint8ClampedArray(CAP*4);
var LX=-.44,LY=.62,LZ=.65;
/* pinta o osso i na vista q, fatia l. g.d = pixels por unidade. devolve a folha {w,h,px,x0,y1,d,...} ou null */
function pinta(m,q,l,den,cara){var S=q.S,B=S.B[l.i],V=q.PF[l.i],bx=l.bx,pad=4/den,g={d:den,s:q.s,ras:den*q.s<1.6,x0:bx[0]-pad,y1:bx[3]+pad};g.w=Math.ceil((bx[2]-bx[0]+pad*2)*den)+1;g.h=Math.ceil((bx[3]-bx[1]+pad*2)*den)+1;var w=g.w,h=g.h,N=w*h,p,i,j,k,i0,i1,j0,j1;cabe(N);
 bZ.fill(VZ,0,N);bB.fill(99,0,N);for(k=0;k<B.length;k++)lanca(peca(B[k],V),g,l.z0,l.z1,V);

 // luz de cima, em tons chapados com a passagem macia; quem esta na frente faz sombra em quem esta atras
 var o1=-Math.round(.03*den)-Math.round(.045*den)*w,o2=-Math.round(.015*den)-Math.round(.022*den)*w,T=b1,E=b2,A=b3,n0=0,Zi=bZ,F=q.v?null:m.face,ca=F&&F.n===S.N[l.i]&&!l.tras?1:0;E.fill(0,0,N);A.fill(0,0,N);T.fill(3,0,N);
 for(p=0;p<N;p++)if(Zi[p]!==VZ){A[p]=1;n0++}if(n0<12)return null;
 // relevo alisado (o degrau do cubinho some), so onde nao atravessa beirada
 if(bS.length<N){bS=new Float32Array(CAP);PP4=new Uint8ClampedArray(CAP*4)}var D=bS;for(p=0;p<N;p++){D[p]=A[p]?Zi[p]:0;T[p]=A[p]}var rz=max(2,Math.round(.02*den));caixa(D,w,h,rz);caixa(D,w,h,rz);caixa(T,w,h,rz);caixa(T,w,h,rz);for(p=0;p<N;p++){D[p]=T[p]>.01?D[p]/T[p]:0;T[p]=3}
 for(p=0;p<N;p++){var Z=Zi[p];if(Z===VZ)continue;
  var a=Zi[p-1],b=Zi[p+1],c=Zi[p-w],d=Zi[p+w],bb=Zi[p+2],dd=Zi[p+2*w],gx,gy,u,v;
  if(abs(D[p]-Z)<.028&&a!==VZ&&b!==VZ&&c!==VZ&&d!==VZ){gx=(D[p+1]-D[p-1])/2;gy=(D[p-w]-D[p+w])/2}else{u=a===VZ?9:Z-a;v=b===VZ?9:b-Z;gx=abs(u)<abs(v)?u:v;if(gx>8)gx=0;u=c===VZ?9:c-Z;v=d===VZ?9:Z-d;gy=abs(u)<abs(v)?u:v;if(gy>8)gy=0}
  var nx=-gx*den,ny=-gy*den,nl=1/sqrt(nx*nx+ny*ny+1);nx*=nl;ny*=nl;var L=nx*LX+ny*LY+nl*LZ,r=RL[bR[p]],mt=r[24],t=bT[p],s;
  if(mt===3||mt===14){s=ny*.75-nx*.45+nl*.1;t=t*.5+3.1+1.7*liso(.42,.52,s)-1.7*liso(.05,-.08,s)+(abs(s-.24)<.045?1.6:0)-(s>.8?1:0)}
  else if(mt===4)t=t*.5+3.7+nl*1.1;
  else if(mt===7||mt===15)t=t+2.7+1.6*liso(.8,.9,L)-1.1*liso(.42,.3,L)+(L>.955?2:0);
  else if(mt===2){t=t*.7+3.0+1.35*liso(.70,.82,L)-1.1*liso(.4,.26,L);if(ny>.30&&ny<.56&&nl>.45)t+=1.1}
  else if(mt===1)t=t*.45+3.3+1.1*liso(.84,.93,L)-1.35*liso(.42,.3,L);
  else t=t*.9+2.95+1.15*liso(.76,.86,L)-1.25*liso(.42,.28,L);
  if(mt!==4){s=0;var zo=Zi[p+o1];if(zo-Z>.045&&zo-Z<.6)s=1;zo=Zi[p+o2];if(zo-Z>.03&&zo-Z<.6)s=1;t-=s*1.1}
  T[p]=t;
  // onde vai traco: degrau de profundidade ou cor bem diferente
  if(b!==VZ){u=Z-b;if(abs(u)>(bR[p]===bR[p+1]||RL[bR[p+1]][24]===mt?.05:.022)+2*max(a===VZ?0:abs(Z-a),bb===VZ?0:abs(b-bb))){k=u<0?p:p+1;E[k]=1}else if(bR[p]!==bR[p+1]){var Q=RL[bR[p+1]],dc=abs(r[9]-Q[9])+abs(r[10]-Q[10])+abs(r[11]-Q[11]);if(dc>150)E[p]=max(E[p],min(.8,(dc-100)/260))}}
  if(d!==VZ){u=Z-d;if(abs(u)>(bR[p]===bR[p+w]||RL[bR[p+w]][24]===mt?.05:.022)+2*max(c===VZ?0:abs(Z-c),dd===VZ?0:abs(d-dd))){k=u<0?p:p+w;E[k]=1}else if(bR[p]!==bR[p+w]){Q=RL[bR[p+w]];dc=abs(r[9]-Q[9])+abs(r[10]-Q[10])+abs(r[11]-Q[11]);if(dc>150)E[p]=max(E[p],min(.8,(dc-100)/260))}}}

 borra(T,w,h,1);for(p=0;p<N;p++)D[p]=E[p];k=max(2,Math.round(.022*den));caixa(D,w,h,k);k=1/(2*k+1);for(p=0;p<N;p++)if(E[p])E[p]*=liso(k*.55,k*.9,D[p]);borra(E,w,h,1);i=max(1,Math.round(den*.0125));caixa(A,w,h,i);caixa(A,w,h,i);var P=PP4,o=0,rs=max(1.3,.72*i);P.fill(0,0,N*4);for(p=0;p<N;p++){s=(A[p]-.5)*rs+.5;P[p*4+3]=s*191}
 // cor de cada tom
 for(p=0,o=0;p<N;p++,o+=4){if(Zi[p]===VZ)continue;r=RL[bR[p]];t=T[p];t=t<0?0:t>5.999?5.999:t;k=t|0;t-=k;k*=3;P[o]=r[k]+(r[k+3]-r[k])*t;P[o+1]=r[k+1]+(r[k+4]-r[k+1])*t;P[o+2]=r[k+2]+(r[k+5]-r[k+2])*t}
 macia(P,w,h,max(2,Math.round(.021*den)));
 // rosto em alta e traco por cima
 var f=ca?acha(m,F,V,g,T):null;
 var em=emenda(S,q,l.i);
 for(p=0,o=0;p<N;p++,o+=4){if(Zi[p]===VZ)continue;s=max((1-liso(.70,.88,A[p]))*(em?junto(em,g.x0+(p%w+.5)/den,g.y1-((p/w|0)+.5)/den):1),min(1,E[p]*2.1));E[p]=s;if(s>.01){r=RL[bR[p]];P[o]+=(r[21]-P[o])*s;P[o+1]+=(r[22]-P[o+1])*s;P[o+2]+=(r[23]-P[o+2])*s}if(r[24]===4||RL[bR[p]][24]===4)P[o+3]=max(P[o+3],191+64*A[p]*(1-s))}
 // fora da silhueta a cor do traco continua, pra borda nao clarear
 for(j=3;j<h-3;j++)for(i=3,p=j*w+3;i<w-3;i++,p++){if(Zi[p]!==VZ||P[p*4+3]<2)continue;for(k=1;k<4;k++){var z=Zi[p-k]!==VZ?p-k:Zi[p+k]!==VZ?p+k:Zi[p-k*w]!==VZ?p-k*w:Zi[p+k*w]!==VZ?p+k*w:Zi[p-k*w-k]!==VZ?p-k*w-k:Zi[p-k*w+k]!==VZ?p-k*w+k:Zi[p+k*w-k]!==VZ?p+k*w-k:Zi[p+k*w+k]!==VZ?p+k*w+k:-1;if(z>=0){o=p*4;z*=4;P[o]=P[z];P[o+1]=P[z+1];P[o+2]=P[z+2];break}}}
  if(f)f=guarda(f,P,E,w,m,F,den);
 // o que a fatia da frente ja cobre nao precisa existir na de tras
 if(l.tapa){var J=l.tapa;for(p=0;p<N;p++)if(J[p])P[p*4+3]=0}if(l.guarda){l.guarda=new Uint8Array(N);for(p=0;p<N;p++)l.guarda[p]=A[p]>.97?1:0}
 // apara a sobra
 i0=w;j0=h;i1=j1=0;for(j=0,p=3;j<h;j++)for(i=0;i<w;i++,p+=4)if(P[p]>2){if(i<i0)i0=i;if(i>i1)i1=i;if(j<j0)j0=j;if(j>j1)j1=j}if(i1<=i0||j1<=j0)return null;if(l.tapa){k=0;for(p=3;p<N*4;p+=16)if(P[p]>95)k++;if(k*4<den*den*.012)return null}var W=i1-i0+1,H=j1-j0+1,O=new Uint8Array(W*H*4);for(j=0;j<H;j++)O.set(P.subarray(((j+j0)*w+i0)*4,((j+j0)*w+i1+1)*4),j*W*4);
 return{i:l.i,z:l.z,tras:l.tras||0,w:W,h:H,px:O,x0:g.x0+i0/den,y1:g.y1-j0/den,d:den,fila:em?1:0,f:f&&{x:f.x-i0,y:f.y-j0,w:f.w,h:f.h,F:f}}}
// ossos em fila (cabelo, capa, cauda, tentaculo): a emenda nao leva traco, pra parecer uma folha so
var FILA=/^(hair|cape|tail|neck|wing|t\d|rabo|lock|l\dL|l\dR)/;
function emenda(S,q,i){var n=S.N[i],p=S.par[i],f=a=>a.replace(/\d+$|b$/,''),e=null,j,A=q.ax[i];if(!FILA.test(n))return null;if(p>=0&&FILA.test(S.N[p])&&f(S.N[p])===f(n))e=[A[5],A[6],-9,9];for(j=i+1;j<S.nb;j++)if(S.par[j]===i&&f(S.N[j])===f(n)){e=e||[A[5],A[6],-9,9];e[3]=q.of[j*3]*A[5]+q.of[j*3+1]*A[6]}if(e&&p>=0&&FILA.test(S.N[p])&&f(S.N[p])===f(n))e[2]=0;return e}
function junto(e,x,y){var t=x*e[0]+y*e[1];return liso(e[2]+.02,e[2]+.10,t)*liso(e[3]+.04,e[3]-.07,t)}
// tira o granulado: mistura com os vizinhos de cor parecida, sem passar por cima de traco
function macia(P,w,h,e){var N=w*h,p,o,k,q,a,b,c,r,g,l,n,S;
 // pintinha solta (granulado do cubinho): quem e mais escuro que os quatro vizinhos de longe vira a media deles
 var X=e*4,Y=e*w*4;for(o=Y+X,q=N*4-Y-X;o<q;o+=4){if(bZ[o>>2]===VZ)continue;l=P[o]+P[o+1]*2+P[o+2];a=o-X;b=o+X;c=o-Y;k=o+Y;if(bZ[a>>2]===VZ||bZ[b>>2]===VZ||bZ[c>>2]===VZ||bZ[k>>2]===VZ)continue;var A=P[a]+P[a+1]*2+P[a+2],B=P[b]+P[b+1]*2+P[b+2],C=P[c]+P[c+1]*2+P[c+2],D=P[k]+P[k+1]*2+P[k+2];r=min(A,B,C,D);g=max(A,B,C,D);if(l<r-24||l>g+30&&l<g+220){P[o]=(P[a]+P[b]+P[c]+P[k])>>2;P[o+1]=(P[a+1]+P[b+1]+P[c+1]+P[k+1])>>2;P[o+2]=(P[a+2]+P[b+2]+P[c+2]+P[k+2])>>2}}
 for(k=0;k<2;k++)for(S=k?w*8:8,o=S,q=N*4-S;o<q;o+=4){if(bZ[o>>2]===VZ)continue;r=P[o];g=P[o+1];l=P[o+2];n=2;a=r*2;b=g*2;c=l*2;p=o-S;if(bZ[p>>2]!==VZ&&abs(P[p]-r)+abs(P[p+1]-g)+abs(P[p+2]-l)<54){a+=P[p];b+=P[p+1];c+=P[p+2];n++}p=o+S;if(bZ[p>>2]!==VZ&&abs(P[p]-r)+abs(P[p+1]-g)+abs(P[p+2]-l)<54){a+=P[p];b+=P[p+1];c+=P[p+2];n++}P[o]=a/n;P[o+1]=b/n;P[o+2]=c/n}}
// ---------- rosto: acha os pixels da cabeca que recebem o desenho e guarda onde cada um cai no rosto ----------
var fX=new Float32Array(CAP),fY=new Float32Array(CAP);
function acha(m,F,V,g,T){var w=g.w,h=g.h,N=w*h,d=1/g.d,i,j,p,ms=[],x0=w,x1=-1,y0=h,y1=-1,zf=F.z!=null?F.z:-9;if(fX.length<N){fX=new Float32Array(CAP);fY=new Float32Array(CAP)}(F.mats||['pele']).forEach(a=>ms[MAT[a]]=1);
 for(j=0,p=0;j<h;j++){var Y=g.y1-(j+.5)*d;for(i=0;i<w;i++,p++){fX[p]=99;var Z=bZ[p];if(Z===VZ||!ms[RL[bR[p]][24]])continue;var X=g.x0+(i+.5)*d,x=V[0]*X+V[3]*Y+V[6]*Z,y=V[1]*X+V[4]*Y+V[7]*Z,z=V[2]*X+V[5]*Y+V[8]*Z;if(z<zf||z<0||abs(x-F.x)>F.w/2||abs(y-F.y)>F.h/2)continue;fX[p]=x;fY[p]=y;if(i<x0)x0=i;if(i>x1)x1=i;if(j<y0)y0=j;if(j>y1)y1=j}}
 if(x1<x0)return null;x0=max(0,x0-3);y0=max(0,y0-3);x1=min(w-1,x1+3);y1=min(h-1,y1+3);return{x:x0,y:y0,w:x1-x0+1,h:y1-y0+1}}
function guarda(f,P,E,w,m,F,den){var n=f.w*f.h,i,j,p,k=0;f.fx=new Float32Array(n);f.fy=new Float32Array(n);f.k=new Uint8Array(n);f.s=new Uint8Array(n);f.b=new Uint8Array(n*4);f.m=F;f.pp=max(.0045,1.15/den);
 for(j=0;j<f.h;j++)for(i=0;i<f.w;i++,k++){p=(j+f.y)*w+i+f.x;f.b.set(P.subarray(p*4,p*4+4),k*4);if(fX[p]>90)continue;f.fx[k]=fX[p];f.fy[k]=fY[p];f.k[k]=255*max(0,1-E[p]*1.1);f.s[k]=255*lim(.88+(b1[p]-2)*.12,.80,1)}
 var Q=veste(f,0);for(j=0;j<f.h;j++)P.set(Q.subarray(j*f.w*4,(j+1)*f.w*4),((j+f.y)*w+f.x)*4);return f}
// devolve o pedaco da cabeca com a expressao e
function veste(f,e){var F=f.m,px=f.pp,W=Math.ceil(F.w/px),H=Math.ceil(F.h/px),X0=F.x-F.w/2,Y0=F.y-F.h/2,D=R.ROSTO.pinta(F,W,H,e,X0,Y0,px),O=new Uint8Array(f.b),n=f.w*f.h,k,o;
 for(k=0,o=0;k<n;k++,o+=4){var a=f.k[k];if(!a)continue;var u=(f.fx[k]-X0)/px-.5,v=(f.fy[k]-Y0)/px-.5,i=floor(u),j=floor(v),r=0,g=0,b=0,c=0,l=0;u-=i;v-=j;for(var t=0;t<4;t++){var I=i+(t&1),J=j+(t>>1);if(I<0||J<0||I>=W||J>=H)continue;var q=D[J*W+I];if(!q)continue;var z=(t&1?u:1-u)*(t>>1?v:1-v);c+=z;r+=(q>>16&255)*z;g+=(q>>8&255)*z;b+=(q&255)*z;if((q>>>24&15)===4)l+=z}
  if(c<.02)continue;var s=(l>.4?255:f.s[k])/255;r=r/c*s;g=g/c*s;b=b/c*s;c*=a/255;O[o]+=(r-O[o])*c;O[o+1]+=(g-O[o+1])*c;O[o+2]+=(b-O[o+2])*c;if(l>.05)O[o+3]=min(255,O[o+3]+64*l)}
 return O}
// ---------------------------------------------------------------------------
// ATLAS: as folhas, a silhueta de cada uma em distancia (pra borda branca e a
// sombra) num quarto do tamanho, e o lugar das outras caras.
// ---------------------------------------------------------------------------
var QR=4,FR=7; // reducao e folga da silhueta
function silhueta(t){var w=Math.ceil(t.w/QR)+FR*2,h=Math.ceil(t.h/QR)+FR*2,N=w*h,D=new Float32Array(N),I=new Float32Array(N),i,j,p,x,y,a=1.35;
 for(j=0,p=0;j<h;j++)for(i=0;i<w;i++,p++){var c=0,X=(i-FR)*QR,Y=(j-FR)*QR;if(X>=0&&Y>=0&&X<t.w&&Y<t.h){for(y=0;y<QR;y++)for(x=0;x<QR;x++)if(Y+y<t.h&&X+x<t.w){var v=t.px[((Y+y)*t.w+X+x)*4+3];c+=v>191?1:v/191}c/=QR*QR}D[p]=c<.02?99:max(0,.5-c);I[p]=c>.98?99:max(0,c-.5)}
 [D,I].forEach(A=>{for(j=0,p=0;j<h;j++)for(i=0;i<w;i++,p++){var d=A[p];if(i&&A[p-1]+1<d)d=A[p-1]+1;if(j){if(A[p-w]+1<d)d=A[p-w]+1;if(i&&A[p-w-1]+a<d)d=A[p-w-1]+a;if(i<w-1&&A[p-w+1]+a<d)d=A[p-w+1]+a}A[p]=d}for(j=h-1,p=N-1;j>=0;j--)for(i=w-1;i>=0;i--,p--){d=A[p];if(i<w-1&&A[p+1]+1<d)d=A[p+1]+1;if(j<h-1){if(A[p+w]+1<d)d=A[p+w]+1;if(i<w-1&&A[p+w+1]+a<d)d=A[p+w+1]+a;if(i&&A[p+w-1]+a<d)d=A[p+w-1]+a}A[p]=d}});
 var P=new Uint8Array(N*4);for(p=0;p<N;p++){P[p*4]=P[p*4+1]=P[p*4+2]=255;P[p*4+3]=255*lim(.8-(D[p]-I[p])*QR/35,0,1)}return{w:w,h:h,px:P}}
/* o boneco inteiro numa vista. n: 1 normal, .42 rascunho, 1.8 de perto */
var USO=[],USB=0; // atlas guardados pras figurinhas, ate 44 MB
function arte(m,v,n){v=v?1:0;n=n||1;var A=m.partes||(m.partes={}),ch=v+'_'+n;if(A[ch])return A[ch];var q=faz(m,v),E=G.extent(m),sp=max(E.y1-E.y0,(E.x1-E.x0)*.86,1.5),den=290/sp*n,L=[],i,j,l,F=v?null:m.face,CA=n>1.2?1<<20:n<.5?1<<16:!v&&n>=1&&R.PAPEL.hd?1<<19:1<<18,tot=0;q.s=sp/78;
 // cabe no atlas? senao diminui um tico
 for(i=0;i<4;i++){tot=0;q.L.forEach(l=>{var w=(l.bx[2]-l.bx[0])*den*.95+4,h=(l.bx[3]-l.bx[1])*den*.93+4;tot+=w*h*(l.tras?.7:1)+(w/QR+FR*2+2)*(h/QR+FR*2+2)});if(F)tot+=5*(F.w*den*.86+2)*(F.h*den*.9+2);if(tot<=CA*.9)break;den*=max(.8,sqrt(CA*.9/tot))}
 for(i=q.L.length-1;i>=0;i--){l=q.L[i];l.tapa=null;l.guarda=0;if(!l.tras&&q.L.some(a=>a.tras&&a.i===l.i))l.guarda=1;if(l.tras){var ir=q.L.find(a=>!a.tras&&a.i===l.i);l.tapa=ir&&ir.guarda||null}var t=pinta(m,q,l,den);if(t)L.unshift(t)}q.L.forEach(l=>{l.tapa=null;l.guarda=0});
 var I=[],f=null,W=512,H=0;L.forEach(t=>{t.r=silhueta(t);I.push(t,t.r);if(t.f){f=t.f;f.P=[];for(j=1;j<6;j++){var c={w:f.w,h:f.h,px:null};f.P.push(c);I.push(c)}}});I.sort((a,b)=>b.h-a.h);
 // encaixe por horizonte: cada pedaco desce ate onde der
 function poe(W){var n=W>>2,S=new Uint16Array(n),top=0;for(var i=0;i<I.length;i++){var a=I[i],w=(a.w+5)>>2,h=(a.h+5)>>2,by=1e9,bx=0;if(w>n)return 1e9;for(var x=0;x+w<=n;x++){var y=0;for(var k=x;k<x+w;k++)if(S[k]>y){y=S[k];if(y>=by)break}if(y<by){by=y;bx=x}}S.fill(by+h,bx,bx+w);a.u=bx*4+1;a.v=by*4+1;top=max(top,by+h)}var H=64;while(H<top*4)H*=2;return H}
 // a forma que gasta menos memoria
 var me=1e12;[256,512,1024].forEach(w=>{var h=poe(w);if(h<=max(1024,CA>>10)&&(w*h<me||w*h===me&&h>w)){me=w*h;W=w}});H=poe(W);
 var P=new Uint8Array(W*H*4);if(R.VERA)console.log(tot|0,I.reduce((s,a)=>s+(a.w+2)*(a.h+2),0),"folhas",L.reduce((s,a)=>s+a.w*a.h,0),"aneis",L.reduce((s,a)=>s+a.r.w*a.r.h,0),"cara",f?f.w*f.h*5:0,den|0,W,H);
 I.forEach(a=>{if(!a.px)return;for(j=0;j<a.h;j++)P.set(a.px.subarray(j*a.w*4,(j+1)*a.w*4),((a.v+j)*W+a.u)*4);a.px=null});
 A=A[ch]={w:W,h:H,px:P,L:L,f:f,tem:1,den:den,sp:sp,n:n};USO.push([m,ch,W*H*4]);USB+=W*H*4;while(USB>4.4e7&&USO.length>2){var u=USO.shift();USB-=u[2];if(u[0].partes)delete u[0].partes[u[1]]}return A}
function larga(m,v,n){var c=(v?1:0)+'_'+(n||1),i;if(m.partes)delete m.partes[c];for(i=USO.length-1;i>=0;i--)if(USO[i][0]===m&&USO[i][1]===c){USB-=USO[i][2];USO.splice(i,1)}}
// pinta a cara e no atlas (uma vez). devolve o pedaco novo, ou null se ja estava
function cara(A,e){if(!A.f||!e||A.tem&1<<e||!A.px)return null;A.tem|=1<<e;var c=A.f.P[e-1],D=veste(A.f.F,e),j;for(j=0;j<c.h;j++)A.px.set(D.subarray(j*c.w*4,(j+1)*c.w*4),((c.v+j)*A.w+c.u)*4);return{x:c.u,y:c.v,w:c.w,h:c.h,px:D}}
// ---------------------------------------------------------------------------
// FIGURINHA: monta as folhas em pixels, sem placa de video.
// ---------------------------------------------------------------------------
var MR=new Float32Array(MB*12),ID=[1,0,0,0,0,1,0,0,0,0,1,0],KR=new Float32Array(MB*6+1);
function empacota(m,P){var S=ossos(m),K=KR;K.fill(0);for(var n in P){var j=S.ix[n];if(j==null||j>=MB||!P[n]||P[n].length!==6)continue;for(var i=0;i<6;i++)K[j*6+i]=P[n][i]||0}K[S.nb*6]=P.g||0;return K}
function render(m,f,S,out,o){o=o||{};var v=o.tras||o.yaw&&cos(m.yaw+o.yaw)<-.5?1:0,sp=0,E=G.extent(m);sp=max(E.y1-E.y0,(E.x1-E.x0)*.86,1.5);var k=S*(o.fill||.61)/sp*.98,tm=S*(o.fill||.61)/290,A=arte(m,v,tm>1.25?1.8:m.partes&&m.partes[v+'_1']||tm>.8?1:m.partes&&m.partes[v+'_0.72']||tm>.42?.72:.42),q=faz(m,v),ox=S*.47-(E.x0+E.x1)/2*k,oy=S*(o.base||.87)+max(E.y0,-.1)*k,K=o.K||empacota(m,o.pose?o.pose(m,G.pose(m,f)):G.pose(m,f)),ex=o.ex!=null?o.ex:f>=8&&f<12||f>=15?2:0,M=posa(m,q,K,ID,MR),g=K[q.S.nb*6]||0,D=A.px,W=A.w,H=A.h,d=A.den,vir=o.yaw&&sin(m.yaw+o.yaw)<-.1?-1:1,i,x,y,p;out.fill(0);if(ex&&A.f)cara(A,ex);
 // percorre os pixels de um retangulo da folha: f(p,u,v) com u,v no atlas
 function roda(l,x0,y1,w,h,u0,v0,dx,dy,fn){var b=l.i*12,a0=M[b]*vir,a1=M[b+1]*vir,b0=M[b+4],b1=M[b+5],tx=M[b+3]*vir+dx,ty=M[b+7]+dy,dt=a0*b1-a1*b0;if(abs(dt)<1e-6)return;var X0=1e9,X1=-1e9,Y0=1e9,Y1=-1e9;for(var c=0;c<4;c++){var px=x0+(c&1?w:0),py=y1-(c&2?h:0),X=ox+(a0*px+a1*py+tx)*k,Y=oy-(b0*px+b1*py+ty)*k;X0=min(X0,X);X1=max(X1,X);Y0=min(Y0,Y);Y1=max(Y1,Y)}X0=max(0,floor(X0));X1=min(S-1,Math.ceil(X1));Y0=max(0,floor(Y0));Y1=min(S-1,Math.ceil(Y1));
  var ia=b1/dt/k,ib=-a1/dt/k,ic=-b0/dt/k,id=a0/dt/k,sx=1/w,sy=1/h;for(var j=Y0;j<=Y1;j++)for(var i=X0;i<=X1;i++){var XX=i+.5-ox-tx*k,YY=oy-j-.5-ty*k,u=(ia*XX+ib*YY-x0)*sx,v=(y1-ic*XX-id*YY)*sy;if(u>=0&&v>=0&&u<1&&v<1)fn((j*S+i)*4,u,v)}}
 var c4=[0,0,0,0];function amostra(u,v){var i=floor(u-.5),j=floor(v-.5),a=u-.5-i,b=v-.5-j,o=(j*W+i)*4,o2=o+W*4,w0=(1-a)*(1-b),w1=a*(1-b),w2=(1-a)*b,w3=a*b;for(var t=0;t<4;t++)c4[t]=D[o+t]*w0+D[o+4+t]*w1+D[o2+t]*w2+D[o2+4+t]*w3}
 var orb=m.A.orb,HX=(x,y,r,c)=>{for(var j=-r;j<=r;j++)for(var i=-r;i<=r;i++){var X=Math.round(x)+i,Y=Math.round(y)+j;if(X<0||Y<0||X>=S||Y>=S||abs(i)+abs(j)>r)continue;var p=(Y*S+X)*4;out[p]=c>>16;out[p+1]=c>>8&255;out[p+2]=c&255;out[p+3]=255}};
 if(orb&&!o.noorb)for(i=0;i<5;i++){var a=i*1.257+f*.45,rr=.8+(i%2)*.12,yy=.35+(i*.37%1)*1.1,r=max(1,Math.round(.05*k));HX(ox+cos(a)*rr*k,oy-yy*k,r+max(1,Math.round(.03*k)),0xfbf7ee);HX(ox+cos(a)*rr*k,oy-yy*k,r,G.hex(orb[1]))}
 // borda branca por baixo de tudo
 var bw=max(.05,1.5/k)*d,QW=QR/d;A.L.forEach(l=>{var r=l.r;roda(l,l.x0-FR*QW,l.y1+FR*QW,r.w*QW,r.h*QW,0,0,0,0,(p,u,v)=>{if(u*r.w<.6||v*r.h<.6||u*r.w>r.w-.6||v*r.h>r.h-.6)return;amostra(r.u+u*r.w,r.v+v*r.h);if((.8-c4[3]/255)*35<bw){out[p]=251;out[p+1]=247;out[p+2]=238;out[p+3]=255}})});
 var esc=k/d<.7;A.L.forEach(l=>{var r=l.r;roda(l,l.x0-FR*QW,l.y1+FR*QW,r.w*QW,r.h*QW,0,0,.012,-.024,(p,u,v)=>{if(!out[p+3]||u*r.w<.6||v*r.h<.6||u*r.w>r.w-.6||v*r.h>r.h-.6)return;amostra(r.u+u*r.w,r.v+v*r.h);var s=.4*liso(5,-3,(.8-c4[3]/255)*35);if(s>.01){out[p]*=1-s;out[p+1]*=1-s;out[p+2]*=1-s*.85}});
  var folha=(x0,y1,w,h,U,V)=>roda(l,x0,y1,w/d,h/d,0,0,0,0,(p,u,v)=>{u=U+u*w;v=V+v*h;var R=0,Gg=0,B=0,al=0,n=esc?4:1,e=d/k*.25;for(var t=0;t<n;t++){amostra(lim(n>1?u+(t&1?e:-e):u,U,U+w-.01),lim(n>1?v+(t&2?e:-e):v,V,V+h-.01));R+=c4[0];Gg+=c4[1];B+=c4[2];al+=lim((c4[3]/255-.375)*(esc?2.2:3)+.5,0,1)}al/=n;if(al<.02)return;if(!out[p+3]&&al<.5)return;out[p]+=(max(24,R/n)-out[p])*al;out[p+1]+=(max(22,Gg/n)-out[p+1])*al;out[p+2]+=(max(24,B/n)-out[p+2])*al;out[p+3]=255});
  folha(l.x0,l.y1,l.w,l.h,l.u,l.v);if(l.f&&ex){var c=l.f.P[ex-1];folha(l.x0+(l.f.x+2)/d,l.y1-(l.f.y+2)/d,l.f.w-4,l.f.h-4,c.u+2,c.v+2)}});
 for(i=0;i<S*S*4;i+=4)if(out[i+3]&&out[i]+out[i+1]+out[i+2]<40){out[i]=24;out[i+1]=22;out[i+2]=24}
 // contorno preto puro
 if(!o.nl){var T=p=>out[p*4+3]===255;for(y=0;y<S;y++)for(x=0;x<S;x++){p=y*S+x;if(out[p*4+3])continue;if(x&&T(p-1)||x<S-1&&T(p+1)||y&&T(p-S)||y<S-1&&T(p+S)||o.fat&&(x>1&&T(p-2)||x<S-2&&T(p+2)||y>1&&T(p-2*S)||y<S-2&&T(p+2*S)||x&&y&&T(p-1-S)||x<S-1&&y&&T(p+1-S)||x&&y<S-1&&T(p-1+S)||x<S-1&&y<S-1&&T(p+1+S)))out[p*4+3]=254}for(p=3;p<S*S*4;p+=4)if(out[p]===254){out[p]=255;out[p-1]=out[p-2]=out[p-3]=0}}
 return out}
// ---------------------------------------------------------------------------
// AO VIVO: o corpo.js empresta a placa (H) e o papel desenha as folhas.
// ordem: contorno do time, borda branca, e por folha a sombra e o desenho.
// ---------------------------------------------------------------------------
var VP=['attribute vec4 p;attribute vec4 t;attribute vec3 r;uniform vec4 B[72];uniform vec4 O;uniform vec4 V;uniform highp vec4 D;uniform vec4 W;uniform float Mi;uniform mat4 Pm;uniform vec2 Fp;uniform vec4 On;uniform vec4 Fc;',
'varying vec2 vU;varying vec2 vK;varying vec2 vR;varying float vS;varying float vF;',
'void main(){int i=int(t.z*3.+.5);vec4 a=B[i],b=B[i+1],c=B[i+2];vec4 h=vec4(p.xyz,1.);float f=(Fp.x>.5&&D.x<1.5)?a.z*(O.z-a.w)+c.z*(O.w-c.w)+b.z*(D.y-b.w-Fp.y):b.z*O.z+c.z*O.w;h.z*=f<0.?-1.:1.;vF=f<0.?1.:0.;',
// a folha enverga: balanco parado, arrasto do movimento
'float o=abs(t.w),k=o*o,q=On.x+o*2.3+t.z*1.7;h.xy+=(t.w<0.?vec2(0.,1.):vec2(1.,0.))*(On.y*sin(q)*k-On.z*k);vS=(cos(q)*On.y*2.+On.z)*o;',
'vec3 w=vec3(dot(a,h),dot(b,h),dot(c,h));vU=t.xy;vK=vec2(p.w,r.z);if(r.z>.5&&p.w<.5){vU+=Fc.xy;}vR=r.xy;w.y*=Mi;vec2 z;',
'if(D.x==2.){float s=max(0.,w.y+W.z);z=O.xy+vec2(w.x+W.x*s,w.z*O.z+W.y*s);}else if(D.x==4.){vec2 g=O.xy+vec2(w.x,w.z*O.z);float s=max(0.,w.y+W.w);z=g+(g-W.xy)*(s/max(W.z-s,s*.34+.05));}else z=O.xy+vec2(w.x,w.z*O.z-w.y*O.w);',
'gl_Position=vec4(z*V.xy+V.zw,D.x>1.5?0.:clamp(-(w.z*O.w+w.y*O.z)*D.z,-1.,1.),1.);if(Fp.x>.5&&D.x<1.5)gl_Position=Pm*vec4(O.x+w.x,w.y+Fp.y,O.y+w.z,1.);if(r.z>.5&&p.w<.5&&Fc.z<.5)gl_Position=vec4(3.,3.,3.,1.);}'].join('\n');
var FP4=['uniform sampler2D Tx;uniform sampler2D Fb;uniform highp vec4 D;uniform vec4 Sh;uniform vec4 P;uniform vec4 T;uniform vec4 F;uniform vec4 K;uniform vec4 E;uniform vec4 G;uniform vec4 X;uniform vec4 Y;uniform vec4 Z;uniform vec3 Qr;uniform vec4 Fg;uniform vec3 Tl;uniform vec4 Wa[7];uniform vec4 Wb[7];uniform float Wn;',
'varying vec2 vU;varying vec2 vK;varying vec2 vR;varying float vS;varying float vF;',
'float zz(float a){return abs(fract(a)-.5)-.25;}',
'void main(){vec4 tx=texture2D(Tx,vU);float k=vK.x,al=1.,em=0.,rg=0.,l=1.;vec3 a=vec3(.985,.965,.925);',
// quem nao aparece sai logo: fora da folha, ou borda escondida debaixo do desenho
'if(D.x<1.5){if(k<.5)al=clamp((tx.a-.375)*Sh.x+.5,0.,1.);else if(k<1.5)al=tx.a>.93?0.:clamp((tx.a-Sh.z)*Sh.y+.5,0.,1.);else if(k<2.5)al=.40*smoothstep(.70,.92,tx.a);else if(k<3.5)al=tx.a>Sh.z+.03?0.:clamp((tx.a-Sh.w)*Sh.y+.5,0.,1.);if(al<.03)discard;}else if(tx.a<Sh.z)discard;',
'float fg=.5,fb=texture2D(Fb,vR*1.35).r;if(P.w<9.||G.w>0.||K.w>0.)fg=texture2D(Fb,vR*.42+.37).a;',
// corte: rasgo torto, com a beirada branca do miolo do papel
'if(P.w<9.){float s=dot(vec2(-P.y,P.x),vR),d=dot(P.xy,vR)+P.w+zz(s*3.1)*.13+zz(s*8.7+.3)*.06+(fb-.5)*.07;if(d>0.)discard;rg=smoothstep(-.085,-.075,d+(fg-.5)*.05);}',
'float wm=0.,wq=0.;if(Wn>.5){float j=(zz(vR.x*7.+vR.y*3.3)+zz(vR.y*8.3-vR.x*3.9))*.09+(fb-.5)*.06;for(int i=0;i<7;i++){if(float(i)>=Wn)break;vec4 u=Wa[i],v=Wb[i];vec2 d=vR-u.xy;float l2=dot(v.xy,v.xy);if(l2>0.)d-=v.xy*clamp(dot(d,v.xy)/l2,-1.,1.);float e=length(d)+j-u.w;if(e<0.)discard;e=1.-e/(.10+u.w*.3);if(e>wm){wm=e;wq=v.w;}}}',
'float qm=1.;if(G.w>0.){float n=fg*.8+fb*.12+clamp(vR.y*.12,0.,.25);qm=n-G.w*1.12+.12;if(qm<0.)discard;}',
'if(D.x>1.5){gl_FragColor=vec4(G.w>0.?1.-G.w*.7:1.);return;}',
'if(k<.5){a=tx.rgb;em=clamp((tx.a-.77)*4.4,0.,1.);l=(.93+.14*fb)*(1.+clamp(vS,-.5,.5)*.3)*mix(1.,1.06+T.w*.28,em);if(vF>.5)a=mix(a,vec3(.93,.89,.80),.5);if(K.w>0.&&em<.5){float w=fg*.85+fb*.15;if(w<K.w*.75+.08)a=mix(a,F.rgb*.95,.85);}}',
'else if(k<1.5)l=.9+.2*fb;',
'else if(k<2.5){gl_FragColor=vec4(vec3(.05,.02,.07)*(al*X.w),al*X.w);return;}',
'else if(k<3.5)a=T.rgb;',
'else{float r=length(vU),g=atan(vU.y,vU.x+.001),n=r+zz(g*1.27+vK.y*.3)*.26+zz(g*3.5)*.12+(fb-.5)*.3;if(n>.86)discard;a=n>.55?a*(.88+.24*fb):n>.42?F.rgb*.95:F.rgb*(.5+.3*fb);}',
'if(k<1.5){if(rg>0.){vec3 c=vec3(.985,.965,.925)*(.86+.28*fb);a=mix(a,c,rg);em*=1.-rg;}',
'if(wm>0.&&k<.5){float q=wm+(fb-.5)*.25;if(wq>.5){a=mix(a,q>.82?vec3(1.,.5,.12):vec3(.12,.07,.05),smoothstep(.3,.42,q));if(q>.82)em=1.;}else a=q>.66?vec3(.985,.965,.925)*(.86+.28*fb):q>.42?mix(a,F.rgb*.95,.9):a;}}',
'vec3 o=a*l;if(em<.5&&k<3.5)o*=mix(vec3(1.),vec3(mix(.95,1.25,Z.w)),Qr)*(1.-.14*Y.w);if(k<1.5||k>3.5)o=mix(o,E.rgb,E.w);',
'if(G.w>0.){float c=smoothstep(.13,.02,qm);if(k<2.5)o=mix(o,mix(vec3(.10,.05,.03),G.rgb*1.15,smoothstep(.055,.02,qm)),c);}',
'if(Fg.a>0.){if(em<.5&&k<1.5)o*=Tl;o=mix(o,Fg.rgb,smoothstep(Fg.a*.35,Fg.a,1./gl_FragCoord.w));}if(k<1.5||k>3.5)o+=X.rgb;gl_FragColor=vec4(o,1.)*(al*X.w);}'].join('\n');
var UN=['B','O','V','D','W','P','T','F','K','E','G','X','Y','Z','Qr','Mi','Pm','Fp','Fg','Tl','Wa','Wb','Wn','Tx','Fb','Sh','On','Fc'];
var MOLE=/hair|cape|skirt|tail|lock|rabo|^t\d|fl\d|wing|neck/;
function gl4(H){var gl=H.gl,C=H.C,U={},pr=null,fibra=null,UB=new Float32Array(MB*12+1),UE=new Float32Array(MB*12),feita=-1,gasto=0;
 function prog(){var s=(t,c)=>{var o=gl.createShader(t);gl.shaderSource(o,c);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error('papel '+gl.getShaderInfoLog(o));return o},hp='#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n';pr=gl.createProgram();gl.attachShader(pr,s(gl.VERTEX_SHADER,VP));gl.attachShader(pr,s(gl.FRAGMENT_SHADER,hp+FP4));['p','t','r'].forEach((a,i)=>gl.bindAttribLocation(pr,i,a));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error('papel '+gl.getProgramInfoLog(pr));UN.forEach(n=>U[n]=gl.getUniformLocation(pr,n));gl.useProgram(pr);gl.uniform1i(U.Tx,6);gl.uniform1i(U.Fb,5);
  // fibra do papel: um azulejo de fiapos
  var n=128,A=new Float32Array(n*n).fill(.5),i,j,q=7,rnd=()=>{q=(q*16807)%2147483647;return q/2147483647};for(i=0;i<900;i++){var x=rnd()*n,y=rnd()*n,a=rnd()*6.28,l=3+rnd()*11,c=(rnd()-.5)*.34,g=(rnd()-.5)*.16;for(j=0;j<l;j+=.7){x+=cos(a)*.7;y+=sin(a)*.7;a+=g;A[((y|0)+n)%n*n+((x|0)+n)%n]+=c}}// segundo canal: mancha macia, pra queima e rasgo
  var B=new Uint8Array(n*n*2),val=(x,y,c)=>{var X=floor(x),Y=floor(y),a=x-X,b=y-Y;a=a*a*(3-2*a);b=b*b*(3-2*b);var h=(i,j)=>hs(((i%c)+c)%c,((j%c)+c)%c,c);return(h(X,Y)*(1-a)+h(X+1,Y)*a)*(1-b)+(h(X,Y+1)*(1-a)+h(X+1,Y+1)*a)*b};for(i=0;i<n*n;i++){B[i*2]=255*lim(A[i]+(rnd()-.5)*.12,0,1);var u=i%n/n,v=(i/n|0)/n;B[i*2+1]=255*lim(val(u*4,v*4,4)*.55+val(u*9,v*9,9)*.3+val(u*22,v*22,22)*.15,0,1)}
  fibra=gl.createTexture();gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,fibra);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE_ALPHA,n,n,0,gl.LUMINANCE_ALPHA,gl.UNSIGNED_BYTE,B);gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_NEAREST);gl.activeTexture(gl.TEXTURE0)}
 // ---------- malha das folhas de uma vista ----------
 function monta(o,v,A){var q=faz(o.m,v),L=A.L,M=o.RM,V=[],I=[],n=0,d=A.den,qw=QR/d,NL=L.length,s0,s1,cap={},iw=1/A.w,ih=1/A.h;
  function ponto4(l,x,y,z,tp,u,v,fl){var i=l.i,m=i*12,X=q.ax[i],k=l.mole?lim((x*X[5]+y*X[6])/max(.25,l.alc),0,1.2):0;V.push(x,y,z,tp,u*iw,v*ih,i,l.dy?k:-k,M[m]*x+M[m+1]*y+M[m+3],M[m+4]*x+M[m+5]*y+M[m+7],fl||0);return n++}
  function quadro(l,x0,y1,x1,y0,z,tp,u0,v0,u1,v1,fl){var a=ponto4(l,x0,y1,z,tp,u0,v0,fl),b=ponto4(l,x1,y1,z,tp,u1,v0,fl),c=ponto4(l,x0,y0,z,tp,u0,v1,fl),e=ponto4(l,x1,y0,z,tp,u1,v1,fl);I.push(a,c,b,b,c,e)}
  // cada folha vira poucas faixas, so onde a borda, a sombra ou o desenho aparecem: placa fraca agradece
  L.forEach(l=>{var X=q.ax[l.i],r=l.r;l.alc=max(X[5]>0?(l.x0+l.w/d)*X[5]:l.x0*X[5],0)+max(X[6]>0?l.y1*X[6]:(l.y1-l.h/d)*X[6],0);l.mole=MOLE.test(o.N[l.i]);l.dy=abs(X[6])>=abs(X[5]);var W=r.w-1,H=r.h-1,nx=lim(Math.round(W/4),2,12),ny=lim(Math.round(H/4),2,12),mx=new Uint8Array(nx*ny),mn=new Uint8Array(nx*ny).fill(255);
   for(var j=0;j<ny;j++)for(var c=0;c<nx;c++)for(var y=floor(j*H/ny),y9=min(r.h-1,Math.ceil((j+1)*H/ny));y<=y9;y++)for(var x=floor(c*W/nx),x9=min(r.w-1,Math.ceil((c+1)*W/nx));x<=x9;x++){var a=A.px[((r.v+y)*A.w+r.u+x)*4+3],p=j*nx+c;if(a>mx[p])mx[p]=a;if(a<mn[p])mn[p]=a}l.g={nx:nx,ny:ny,W:W,H:H,mx:mx,mn:mn}});
  function faixas(l,z,tp,dx,dy,a0,a1){var g=l.g,r=l.r,larga=l.mole&&!l.dy?2:99;for(var j=0;j<g.ny;j++)for(var c=0;c<g.nx;){var p=j*g.nx+c,e=c;while(e<g.nx&&e-c<larga&&g.mx[j*g.nx+e]>a0&&g.mn[j*g.nx+e]<a1)e++;if(e===c){c++;continue}var s0=c*g.W/g.nx+.5,s1=e*g.W/g.nx+.5,t0=j*g.H/g.ny+.5,t1=(j+1)*g.H/g.ny+.5;c=e;
    if(tp){quadro(l,l.x0+(s0-FR)*qw+dx,l.y1-(t0-FR)*qw+dy,l.x0+(s1-FR)*qw+dx,l.y1-(t1-FR)*qw+dy,z,tp,r.u+s0,r.v+t0,r.u+s1,r.v+t1);continue}
    s0=lim((s0-FR)*QR,0,l.w);s1=lim((s1-FR)*QR,0,l.w);t0=lim((t0-FR)*QR,0,l.h);t1=lim((t1-FR)*QR,0,l.h);if(s1>s0&&t1>t0)quadro(l,l.x0+s0/d,l.y1-t0/d,l.x0+s1/d,l.y1-t1/d,z,0,l.u+s0,l.v+t0,l.u+s1,l.v+t1)}}
  var DL=.045/max(1,NL),fim=.142*d/35,kb=255*(.8-fim)-14,kw=255*(.8-.1*d/35)-14;
  L.forEach(l=>faixas(l,-.030,3,0,0,kb,222));s0=I.length;L.forEach(l=>faixas(l,-.024,1,0,0,kw,240));s1=I.length;
  function desenho(som){L.forEach((l,j)=>{var z=-.018+j*DL;if(som&&j&&!l.fila)faixas(l,z,2,.012,-.026,172,250);faixas(l,z+DL*.4,0,0,0,182,999);if(l.f){var c=l.f.P[0],f=l.f;quadro(l,l.x0+(f.x+2)/d,l.y1-(f.y+2)/d,l.x0+(f.x+f.w-2)/d,l.y1-(f.y+f.h-2)/d,z+DL*.6,0,c.u+2,c.v+2,c.u+c.w-2,c.v+c.h-2,1)}})}
  desenho(1);var main=I.length;
  // de longe: os mesmos vertices, sem a sombra entre as folhas
  var lo=I.length;for(var t=0;t<main;t+=3)if(V[I[t]*11+3]!==2)I.push(I[t],I[t+1],I[t+2]);var nlo=I.length-lo;
  var toco=(l,x0,y1,x1,y0,fl)=>quadro(l,x0,y1,x1,y0,.034,4,-1/iw,-1/ih,1/iw,1/ih,fl);
  // toco: a boca rasgada onde o pedaco saiu
  o.N.forEach((nm,i)=>{var b=o.bb[i],p=o.par[i];if(!b||p<0||!o.phy[i]&&nm!=='torso'||/cape|hair|lock|skirt|jaw|rabo/.test(nm))return;var w=nm==='torso'?min(.3,(b[3]-b[0])*.46):nm==='head'?.17:lim((b[3]-b[0])*.52,.09,.26),X=q.of[i*3],Y=q.of[i*3+1],a=I.length,l={i:i,alc:1};toco(l,-w*1.3,w*.85,w*1.3,-w*.85,i);var c=I.length;l={i:p,alc:1};toco(l,X-w*1.3,Y+w*.85,X+w*1.3,Y-w*.85,i+2);cap[i]=[a,c-a,c,I.length-c]});
  var R={A:A,main:main,lo:lo,nlo:nlo,s0:s0,s1:s1-s0,cap:cap,n:I.length};R.vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,R.vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(V),gl.STATIC_DRAW);R.ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,R.ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),gl.STATIC_DRAW);
  R.tx=gl.createTexture();gl.activeTexture(gl.TEXTURE6);gl.bindTexture(gl.TEXTURE_2D,R.tx);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,A.w,A.h,0,gl.RGBA,gl.UNSIGNED_BYTE,A.px);gl.generateMipmap(gl.TEXTURE_2D);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.activeTexture(gl.TEXTURE0);H.solta();return R}
 // ---------- ajudante: outra linha do processador pinta e devolve o atlas pronto ----------
 var W=null,PED={},np=0,nid=0,alta=[];
 function ajuda(){if(W!==null)return W;W=0;if(!R.OBRA_SRC||typeof Worker==='undefined'||!R.PAPEL.src)return 0;try{var w=new Worker(URL.createObjectURL(new Blob([R.OBRA_SRC,'\n;(',R.PAPEL.src,')(self);('+obra+')();'],{type:'text/javascript'})));w.onmessage=e=>{var d=e.data;if(d.papel!==1)return;var p=PED[d.id];if(!p)return;delete PED[d.id];np--;p.o.pe[p.c]=d.r?0:2;if(!d.r){C.obP=d.e;return}if(!p.o.vivo)return;d.r.px=new Uint8Array(d.r.px);poe(p.o,p.v,p.n,d.r);if(R.GFX&&GFX.bindQ&&!C.semQ)GFX.bindQ()};w.onerror=e=>{C.obP=String(e.message||e);W=0;for(var k in PED)PED[k].o.pe[PED[k].c]=0;PED={};np=0};W=w}catch(x){C.obP=String(x);W=0}return W}
 // isto roda la no ajudante
 function obra(){var MD={},ord=[],P=self.PAPEL;self.onmessage=function(e){var q=e.data;P.hd=q.hd;try{var m=MD[q.ch];if(!m){self.NOMES=function(){return q.nm};m=q.z?EVO.build(q.sp,q.at,q.b,q.z,q.el):RIG.build(q.sp,q.at,q.b);MD[q.ch]=m;ord.push(q.ch);if(ord.length>40)delete MD[ord.shift()]}if(m.B.length!==q.nB)throw new Error('modelo diferente');var A=P.arte(m,q.v,q.n),i;if(q.n>.6)for(i=1;i<6;i++)P.cara(A,i);P.larga(m,q.v,q.n);if(A.f)A.f={x:A.f.x,y:A.f.y,w:A.f.w,h:A.f.h,P:A.f.P};A.L.forEach(function(l){if(l.f)l.f=A.f});var b=A.px.buffer;A.px=b;postMessage({papel:1,id:q.id,r:A},[b])}catch(x){postMessage({papel:1,id:q.id,r:null,e:String(x&&x.stack||x).slice(0,300)})}}}
 function pede(o,v,n){var c=v+'_'+n,r=o.m.rec;if(!r||!ajuda()||o.pe[c]===2)return 0;if(o.pe[c]===1)return 1;if(np>(n>1?1:9))return n>1?0:1;o.pe[c]=1;np++;var id=++nid;PED[id]={o:o,v:v,n:n,c:c};W.postMessage({id:id,ch:r.ch,sp:r.sp,at:r.at,b:r.b,z:r.z,el:r.el,nm:r.nm,nB:o.m.B.length,v:v,n:n,hd:HD()});return 1}
 var HD=()=>R.GFX&&GFX.pq&&GFX.pq()>1?1:0,VIV=[];
 // memoria: passou de 64 MB de atlas, larga o que ninguem ve ha um tempo
 function limpa(){VIV=VIV.filter(a=>a[0].V[a[1]]);var t=0;VIV.forEach(a=>t+=a[0].V[a[1]].by);if(t<64e6)return;VIV.slice().sort((a,b)=>a[0].V[a[1]].u-b[0].V[b[1]].u).forEach(a=>{var V=a[0].V[a[1]];if(V&&t>5e7&&C.fn-V.u>240){t-=V.by;solta1(V);a[0].V[a[1]]=null}})}
 function solta1(V){if(V){gl.deleteBuffer(V.vb);gl.deleteBuffer(V.ib);gl.deleteTexture(V.tx)}}
 function poe(o,v,n,A){var V=monta(o,v,A);if(n>1){solta1(o.H[v]);o.H[v]=V;alta=alta.filter(a=>a[0]!==o||a[1]!==v);alta.push([o,v]);if(alta.length>6){var a=alta.shift();solta1(a[0].H[a[1]]);a[0].H[a[1]]=null}}else{if(o.V[v]&&o.V[v].A.n>n){solta1(V);return o.V[v]}solta1(o.V[v]);o.V[v]=V;V.by=A.w*A.h*5.4;V.u=C.fn;if(!VIV.some(a=>a[0]===o&&a[1]===v))VIV.push([o,v]);limpa()}return V}
 // a vista v pronta: na pressa um rascunho, e o ajudante manda a boa. null = ainda nao deu tempo
 function pronto(o,v,ja){var V=o.V[v],cheio=o.m.bicho?.6:1;if(V&&V.A.n>=cheio)return V;var x=C.ja?0:pede(o,v,1);if(V&&x||x&&ja)return V;if(feita!==C.fn){feita=C.fn;gasto=0}if(!ja&&!C.ja&&gasto>14)return V;R.PAPEL.hd=HD();var t=performance.now(),n=x?.34:cheio,A=arte(o.m,v,n);V=poe(o,v,n,A);if(!A.f)A.px=null;larga(o.m,v,n);gasto+=performance.now()-t;return V}
 // de muito perto pede uma folha com mais pixels
 function perto(o,v,V,z){var H=o.H[v];if(H){if(z>1.15)return H;return V}if(z>1.45)pede(o,v,1.8);return V}
 // ---------- a malha do corpo.js ----------
 function mesh(key,m){var S=ossos(m),q=faz(m,0),N=S.N,nb=S.nb,o={m:m,key:'p:'+key,k0:key,N:N,ix:S.ix,nb:nb,par:S.par,off:q.of,KF:{},cap:{},tip:[],phy:[],lim:[],pap:q,V:[null,null],H:[null,null],pe:{},vivo:1};
  o.RM=new Float32Array(MB*12);posa(m,q,H.kf(o,0),ID,o.RM);var bb=N.map(()=>null);q.L.forEach(l=>{var b=bb[l.i];bb[l.i]=b?[min(b[0],l.bx[0]),min(b[1],l.bx[1]),-.07,max(b[3],l.bx[2]),max(b[4],l.bx[3]),.07]:[l.bx[0],l.bx[1],-.07,l.bx[2],l.bx[3],.07]});o.bb=bb;
  N.forEach((n,i)=>{var b=bb[i],ch=-1;N.forEach((c,j)=>{if(S.par[j]===i&&H.PHY.test(c)&&/^(fore|shin|neck|head|tail2|wing2|cape2|hair2|q..s|t\db)/.test(c)&&ch<0&&bb[j])ch=j});var t=null;if(ch>=0)t=[o.off[ch*3],o.off[ch*3+1],0];else if(b)t=[(b[0]+b[3])*.75,(b[1]+b[4])*.75,0];if(t&&Math.hypot(t[0],t[1])<.05)t=null;o.tip.push(t);o.phy.push(!!(H.PHY.test(n)&&t));o.lim.push(H.LIM[n.slice(0,4)]||H.LIM[n.slice(0,3)]||1.2)});
  var E=G.extent(m);o.ex=[E.x0,E.y0,E.x1,E.y1];o.sp=max(E.y1-E.y0,(E.x1-E.x0)*.86,1.5);return o}
 function free(o){o.V.concat(o.H).forEach(solta1);o.V=[null,null];o.H=[null,null];o.vivo=0;alta=alta.filter(a=>a[0]!==o)}
 // na visao da tropa a folha sempre encara a camera
 function encara(b,M){if(!C.fp||b.cq==null||b.kd==='rag')return M;var d=Math.atan2(C.cx-b.x,C.cz-b.y+(b.fz||0))-b.cq,c=cos(d),s=sin(d),n=b.o.nb;for(var i=0;i<n;i++){var q=i*12;for(var j=0;j<4;j++){var x=M[q+j],z=M[q+8+j];UE[q+j]=x*c+z*s;UE[q+4+j]=M[q+4+j];UE[q+8+j]=z*c-x*s}}return UE}
 function clipP(c){var x=c[0]+c[2]*(c[0]*c[2]<0?-1:1),y=c[1],l=Math.hypot(x,y);return l<.05?[1,0,0,c[3]]:[x/l,y/l,0,c[3]/l]}
 function draw(b,mode,sun){var o=b.o,vt=b.M[MB*12]?1:0,V=pronto(o,vt),i,j,som=mode===2||mode===4;if(!V)return;V.u=C.fn;if(!pr)prog();
  // tamanho na tela: a borda branca fica com a mesma grossura de perto e de longe
  var pc=H.ls();if(C.fp){var ds=Math.hypot(b.x-C.cx,b.y-C.cz,(b.lift||0)+b.k*o.sp*.4-C.cy);pc=gl.drawingBufferHeight*.95/max(.6,ds)}b.pc=pc;var sc=max(1,pc*b.k);if(!som)V=perto(o,vt,V,sc/V.A.den);
  if(H.usa(pr)){gl.uniform4fv(U.V,H.vista());gl.uniform2f(U.Fp,C.fp?1:0,0);if(C.fp){gl.uniformMatrix4fv(U.Pm,false,C.PM);gl.uniform4fv(U.Fg,C.FG)}else gl.uniform4f(U.Fg,0,0,0,0);gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,fibra);gl.activeTexture(gl.TEXTURE0)}
  if(H.troca(V)){gl.bindBuffer(gl.ARRAY_BUFFER,V.vb);gl.vertexAttribPointer(0,4,gl.FLOAT,false,44,0);gl.vertexAttribPointer(1,4,gl.FLOAT,false,44,16);gl.vertexAttribPointer(2,3,gl.FLOAT,false,44,32);gl.vertexAttribPointer(3,4,gl.FLOAT,false,44,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,V.ib);gl.activeTexture(gl.TEXTURE6);gl.bindTexture(gl.TEXTURE_2D,V.tx);gl.activeTexture(gl.TEXTURE0)}
  var A=V.A,ex=b.ex|0,M=b.M,n=o.nb*12;if(b.hid||b.mk&&C.fp){UB.set(M);for(i=0;i<o.nb;i++)if(b.hid&&b.hid[i]||b.mk&&C.fp&&b.mk[i])for(j=i*12;j<i*12+12;j++)UB[j]=0;M=UB}gl.uniform4fv(U.B,encara(b,M).subarray(0,n));
  var sp=sin(b.pit),cp=cos(b.pit);if(b.flat){sp=1;cp=.9}var by=C.fp3?b.y-(b.fz||0):b.y;if(C.fp)gl.uniform4f(U.O,b.x,by,som?sp:C.cx-b.x,som?cp:C.cz-by);else gl.uniform4f(U.O,b.x,mode===3?by+b.lift*cp:by-(som?0:b.lift*cp),sp,cp);gl.uniform1f(U.Mi,mode===3?-1:1);
  var c=b.clip;if(c)c=clipP(c);gl.uniform4f(U.P,c?c[0]:0,c?c[1]:0,0,c?c[3]:99);gl.uniform4f(U.G,b.dc[0],b.dc[1],b.dc[2],min(1,b.dz));var rg=b.rg||1/(max(3.2,o.sp*1.25)*b.k);
  var d=V.A.den,r=max(.8,gl.drawingBufferHeight/900),wb=lim(4.2*r/sc,.030,.10),wt=b.ow?lim(2.1*r/sc,.014,.042):0,qp=d/sc;gl.uniform4f(U.Sh,lim(1/(.225*qp),1.3,12),lim(35/qp,3,60),.8-wb*d/35,wt?.8-min(27.5,(wb+wt)*d)/35:9);
  // envergada: respira parado e arrasta quando corre
  if(b.t9!==C.t){var dt=C.t-(b.t9==null?C.t:b.t9),vx=dt>0&&dt<.3?lim((b.x-b.x9)/dt/(b.k||1),-3,3):0;b.v9=(b.v9||0)*.86+vx*.14;b.x9=b.x;b.t9=C.t}var sx=M[0]<0?-1:1;gl.uniform4f(U.On,C.t*3.2+(b.fs9||(b.fs9=Math.random()*6)),b.kd==='rag'?.015:.028+min(.05,abs(b.v9)*.03),lim(b.v9*sx*.05,-.12,.12),0);
  var wn=som?0:b.wn||0;gl.uniform1f(U.Wn,wn);if(wn){gl.uniform4fv(U.Wa,b.wd.subarray(0,28));gl.uniform4fv(U.Wb,b.wd.subarray(28,56))}gl.disable(gl.CULL_FACE);
  if(som){gl.disable(gl.DEPTH_TEST);gl.uniform4f(U.D,mode,0,rg,0);gl.uniform4f(U.W,sun[0],sun[1],mode===4?sun[2]:b.lift,mode===4?b.lift:0);gl.uniform4f(U.Fc,0,0,0,0);gl.drawElements(gl.TRIANGLES,V.s1,gl.UNSIGNED_SHORT,V.s0*2);return}
  // expressao: pinta a cara pedida na primeira vez
  var fc=0,fu=0,fv=0;if(ex&&A.f){if(!(A.tem&1<<ex)&&A.px){var D=cara(A,ex);gl.activeTexture(gl.TEXTURE6);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texSubImage2D(gl.TEXTURE_2D,0,D.x,D.y,D.w,D.h,gl.RGBA,gl.UNSIGNED_BYTE,D.px);gl.generateMipmap(gl.TEXTURE_2D);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.activeTexture(gl.TEXTURE0)}if(A.tem&1<<ex){var a0=A.f.P[0],a1=A.f.P[ex-1];fc=1;fu=(a1.u-a0.u)/A.w;fv=(a1.v-a0.v)/A.h}}gl.uniform4f(U.Fc,fu,fv,fc,0);
  gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);if(C.fp){gl.depthRange(0,1);gl.uniform2f(U.Fp,1,b.lift);var tl=b.lg;gl.uniform3f(U.Tl,tl?tl[8]:1,tl?tl[9]:1,tl?tl[10]:1)}else H.fatia();
  var lg=b.lg;gl.uniform4f(U.Y,0,0,0,lg?lg[7]:0);gl.uniform4f(U.Z,0,0,0,lg?lg[3]:0);gl.uniform3f(U.Qr,lg?lg[4]:0,lg?lg[5]:0,lg?lg[6]:0);
  gl.uniform4f(U.T,b.ot[0],b.ot[1],b.ot[2],b.g);gl.uniform4f(U.F,b.fl[0],b.fl[1],b.fl[2],0);gl.uniform4f(U.K,b.bo[0],b.bo[1],b.bo[2],b.bl);var t=b.tint;gl.uniform4f(U.E,t?t[0]:0,t?t[1]:0,t?t[2]:0,t?t[3]:0);var f=b.fsh*.55,a=b.add;gl.uniform4f(U.X,f+(a?a[0]:0),f+(a?a[1]:0),f+(a?a[2]:0),b.al);
  gl.uniform4f(U.D,0,C.cy,rg,0);if(sc*o.sp<64)gl.drawElements(gl.TRIANGLES,V.nlo,gl.UNSIGNED_SHORT,V.lo*2);else gl.drawElements(gl.TRIANGLES,V.main,gl.UNSIGNED_SHORT,0);
  if(b.cut)for(j=0;j<b.cut.length;j++){i=b.cut[j];c=V.cap[i];if(!c)continue;if(b.own===i)gl.drawElements(gl.TRIANGLES,c[1],gl.UNSIGNED_SHORT,c[0]*2);else if(!(b.hid&&b.hid[o.par[i]]))gl.drawElements(gl.TRIANGLES,c[3],gl.UNSIGNED_SHORT,c[2]*2)}}
 return{mesh,draw,free,pronto}}
R.PAPEL={on:0,gl:gl4,faz,posa,pinta,arte,cara,larga,ossos,olhar,render,empacota};
var b0=G.build;G.build=function(s,a,k){var m=b0(s,a,k),t=typeof s==='string'?s.split(' ')[0]:s.t;if(t==='castelo'||t==='torre')m.predio=1;return m};
G.renderCPU=G.render;G.render3=G.render;G.render=function(m,f,S,out,o){return R.PAPEL.on&&!m.bicho&&!m.predio?render(m,f,S,out,o):G.render3(m,f,S,out,o)};
}
PAPEL_SRC(R);R.PAPEL.src=PAPEL_SRC.toString()})(typeof window!=='undefined'?window:globalThis);
