// ---------------------------------------------------------------------------
// FINO: transforma a lista de pecas do rig.js em voxel fino.
// Cada osso vira uma grade de cubinhos; so a casca vira malha, e cada face de
// cubinho ganha um pixel proprio na textura do boneco (cor, material e sombra).
// Tudo aqui e conta pura, sem placa de video: da pra testar no node.
//
// Peca (m.B[i]): {n,x,y,z,w,h,d,c, rx,ry,rz, e} como sempre, mais (tudo opcional):
//  t  forma: 'b' caixa redonda (padrao) 'e' elipsoide 'c' cilindro/cone 'k' capsula
//     'o' argola deitada (no plano xz) 'p' poligono com espessura 'd' meia bola (base em y) 'f' funcao livre
//  r  arredondado em unidades (caixa e cilindro)       k,kz  escala do topo em x(e z) / so em z
//  q  expoente do elipsoide (2 = bola, 4 = quase caixa) f  grossura da argola (0..1) ou a funcao, se t='f'
//  pts pontos do poligono, de -.5 a .5                  bi 1 = lamina, afina nas beiradas
//  m  material (nome em MAT)                            c2 segunda cor (sobe em pontilhado, ou usada em p)
//  p  estampa: listra listrav pinta xadrez barriga costas faixa ponta   pn repeticoes / corte (0..1)
//  tn mais claro/escuro (-1..1)   cut 1 = tira material   so 1 = so repinta o que ja existe (nao cria volume)
// ---------------------------------------------------------------------------
(function(R){'use strict';
var G=R.RIG,floor=Math.floor,abs=Math.abs,sqrt=Math.sqrt,sin=Math.sin,cos=Math.cos,max=Math.max,min=Math.min,PI=Math.PI;
var MAT={pano:0,pele:1,cabelo:2,metal:3,luz:4,carne:5,osso:6,gelo:7,couro:8,madeira:9,pedra:10,escama:11,folha:12,pena:13,ouro:14,gosma:15,pelo:2,vidro:7};
var FORMA={b:0,e:1,c:2,k:3,o:4,p:5,f:6,d:7};
// ---------- ruido ----------
function hs(x,y,z){var h=Math.imul(x|0,374761393)^Math.imul(y|0,668265263)^Math.imul(z|0,1274126177);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296}
function ru(x,y,z){var X=floor(x),Y=floor(y),Z=floor(z),u=x-X,v=y-Y,w=z-Z;u=u*u*(3-2*u);v=v*v*(3-2*v);w=w*w*(3-2*w);var a=hs(X,Y,Z),b=hs(X+1,Y,Z),c=hs(X,Y+1,Z),d=hs(X+1,Y+1,Z),e=hs(X,Y,Z+1),f=hs(X+1,Y,Z+1),g=hs(X,Y+1,Z+1),h=hs(X+1,Y+1,Z+1);a+=(b-a)*u;c+=(d-c)*u;e+=(f-e)*u;g+=(h-g)*u;a+=(c-a)*v;e+=(g-e)*v;return a+(e-a)*w}
// ---------- paleta: 7 tons por cor, sombra puxa pro frio e luz pro quente ----------
var N7=7,RC={},TON={
 std:[[.40,.57,.78,1,1.13,1.27,1.44],[.27,.17,.07,0,0,0,0],0x2a1a4c,[0,0,0,0,.05,.13,.25],0xfff2cf],
 pele:[[.52,.69,.87,1,1.06,1.1,1.14],[.20,.13,.05,0,0,0,0],0xa03a30,[0,0,0,0,.08,.2,.36],0xfff0dc],
 cab:[[.36,.53,.76,1,1.2,1.42,1.62],[.22,.13,.05,0,0,0,0],0x2a1a4c,[0,0,0,0,.05,.15,.32],0xfff2cf],
 metal:[[.26,.43,.67,1,1.22,1.42,1.6],[.24,.15,.06,0,0,0,0],0x1c2050,[0,0,0,0,.12,.34,.68],0xffffff],
 ouro:[[.30,.48,.72,1,1.16,1.3,1.4],[.30,.20,.08,0,0,0,0],0x6a1a10,[0,0,0,0,.18,.42,.72],0xfff8c8],
 luz:[[.80,.88,.95,1,1.08,1.14,1.2],[0,0,0,0,0,0,0],0,[0,0,0,.06,.28,.55,.8],0xffffff]},
 TM=['std','pele','cab','metal','luz','std','std','luz','std','std','std','cab','std','std','ouro','cab'];
function ramp(c,m){var k=c*16+m,r=RC[k];if(r)return r;var T=TON[m===7?'metal':TM[m]],o=[],R0=c>>16,G0=c>>8&255,B0=c&255,lu=(R0*.3+G0*.59+B0*.11)/255,add=lu<.16?(.16-lu)*150:0;for(var i=0;i<N7;i++){var f=T[0][i],q=[R0*f,G0*f,B0*f],up=i>3?add*(i-3)*.34:0,ov=0,j;for(j=0;j<3;j++){q[j]+=up;ov+=max(0,q[j]-255)}for(j=0;j<3;j++)q[j]=min(255,q[j]+ov*.3);var a=T[1][i],b=T[3][i],A=T[2],B=T[4];q[0]+=((A>>16)-q[0])*a;q[1]+=((A>>8&255)-q[1])*a;q[2]+=((A&255)-q[2])*a;q[0]+=((B>>16)-q[0])*b;q[1]+=((B>>8&255)-q[1])*b;q[2]+=((B&255)-q[2])*b;o.push(((q[0]|0)<<16|(q[1]|0)<<8|(q[2]|0)))}return RC[k]=o}
// ---------- textura de cada material: devolve quanto clareia/escurece (em passos da paleta) ----------
// x,y,z em cubinhos padrao (0.03), n = normal, L = eixo comprido da peca (0,1,2)
function gr(m,x,y,z,nx,ny,nz,L){var a,b,v;switch(m){
 case 0:return(ru(x*.13,y*.08,z*.13)-.5)*2.1+(hs(x,y,z)-.5)*.55;
 case 1:return(hs(x,y,z)-.5)*.35;
 case 2:a=L===0?z+y*.6:L===2?x+y*.6:x+z*.8;b=L===0?x:L===2?z:y;v=floor(a*.5+sin(b*.11+floor(a*.25))*1.2);return(hs(v,3,L)-.5)*2+(hs(v,floor(b*.16+hs(v,1,1)*6),5)-.5)*1.1;
 case 3:case 14:return(ru(x*.2,y*.2,z*.2)-.5)*.9+(hs(x,y,z)-.5)*.3+(hs(x+y,y*.5,z)>.985?-1:0);
 case 4:return(hs(x,y,z)-.5)*.8;
 case 5:return(hs(x,y,z)-.5)*2.4;
 case 6:return(ru(x*.3,y*.16,z*.3)-.5)*1.8+(hs(x,y,z)-.5)*.5;
 case 7:a=x*.7+y+z*.4;return(abs(((a*.09)%1+1)%1-.5)<.09?1.6:0)+(ru(x*.16,y*.16,z*.16)-.5)*1.6;
 case 8:return(ru(x*.26,y*.26,z*.26)-.5)*1.7+(hs(x,y,z)-.5)*.7;
 case 9:a=L===0?ru(x*.05,y*.5,z*.5):L===2?ru(x*.5,y*.5,z*.05):ru(x*.5,y*.05,z*.5);b=((a*6)%1+1)%1;return(b<.22?-1.3:b>.75?.7:0)+(hs(x,y,z)-.5)*.4;
 case 10:a=ru(x*.16,y*.16,z*.16);b=ru(x*.11+40,y*.11,z*.11);return(a-.5)*2.2+(abs(b-.5)<.022?-2.2:0)+(hs(x,y,z)-.5)*.9;
 case 11:v=floor(y*.25);a=(x+z*.9+(v&1)*2.5)*.2;b=abs(((a%1)+1)%1-.5)*2;v=((y*.25)%1+1)%1;return v<.28+b*.3?-1.25:v>.72?.9:.1;
 case 12:a=abs(((x+z)*.5+y*.5)%4);return(a<1?.8:0)+(ru(x*.2,y*.2,z*.2)-.5)*1.8;
 case 13:a=((y*.22+abs(x+z)*.12)%1+1)%1;return a<.2?-1.2:a>.8?.8:0;
 case 15:return(ru(x*.12,y*.12,z*.12)-.5)*2+(hs(floor(x*.5),floor(y*.5),floor(z*.5))>.965?2.4:0)}
 return 0}
function mat3(rx,ry,rz){var a=cos(rx),b=sin(rx),c=cos(ry),d=sin(ry),e=cos(rz),f=sin(rz);return[c*e+d*b*f,-c*f+d*b*e,d*a,a*f,a*e,-b,-d*e+c*b*f,d*f+c*b*e,c*a]}
// ---------- uma peca na grade ----------
// g={x0,y0,z0,nx,ny,nz,v:Uint32Array}; valor: 1<<30 cheio | material<<24 | rgb
var CH=1<<30;
function mt(b){return b.m!=null?(typeof b.m==='number'?b.m:MAT[b.m]||0):b.e?4:0}
function meia(b,s){var k=max(1,b.k||1),z=max(1,b.kz!=null?b.kz:b.k||1);return[max(b.w/2*k,s*.76),max(b.h/2,s*.55),max(b.d/2*z,s*.76)]}
function caixaDe(b,s){var h=meia(b,s),x=h[0],y=h[1],z=h[2],M;if(b.t==='d')y=max(b.h,s);if(b.rx||b.ry||b.rz){M=mat3(b.rx||0,b.ry||0,b.rz||0);return[abs(M[0])*x+abs(M[1])*y+abs(M[2])*z,abs(M[3])*x+abs(M[4])*y+abs(M[5])*z,abs(M[6])*x+abs(M[7])*y+abs(M[8])*z,M]}return[x,y,z,null]}
function dentroP(P,x,y){var c=false,n=P.length,dm=9;for(var i=0,j=n-1;i<n;j=i++){var a=P[i],b=P[j];if(a[1]>y!==b[1]>y&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
function beira(P,x,y){var n=P.length,m=9;for(var i=0,j=n-1;i<n;j=i++){var a=P[i],b=P[j],ex=b[0]-a[0],ey=b[1]-a[1],t=max(0,min(1,((x-a[0])*ex+(y-a[1])*ey)/(ex*ex+ey*ey||1))),dx=x-a[0]-ex*t,dy=y-a[1]-ey*t;m=min(m,dx*dx+dy*dy)}return sqrt(m)}
function poe(g,b,s,sem){var S=FORMA[b.t]||0,q=caixaDe(b,s),M=q[3],mi=S===2||S===3?.74:.55,hx=max(b.w/2,s*mi),hy=max(b.h/2,s*.55),hz=max(b.d/2,s*mi),m=mt(b),c=b.c,P=ramp(c,m),P2=b.c2!=null?ramp(G.hex(b.c2),b.m2!=null?MAT[b.m2]:m):null,m2=b.m2!=null?MAT[b.m2]:m,k0=b.k!=null?b.k:1,kz=b.kz!=null?b.kz:k0,tap=k0!==1||kz!==1,cx=b.x,cy=b.y,cz=b.z,tn=(b.tn||0)*6,v=g.v,nx=g.nx,ny=g.ny,nxy=nx*ny,U=1/.03,D2=s*2.6,F2=mn>s*4?Math.pow(1-s*2.6/mn,2):-1,L=hy>=hx&&hy>=hz?1:hx>=hz?0:2,mn=min(hx,hy,hz),r=b.r!=null?min(b.r,mn):S===0?min(.1,mn*.5):S===2?min(.05,mn*.35):0,fn=S===6?b.f:null,Q=b.q||2,tf=b.t==='o'?b.f||.25:0,pts=b.pts,est=b.p,pn=b.pn,cut=b.cut,so=b.so,
 x0=max(0,floor((cx-q[0]-g.x0)/s)),x1=min(nx-1,floor((cx+q[0]-g.x0)/s)),y0=max(0,floor((cy-(S===7?0:q[1])-g.y0)/s-(S===7&&M?q[1]/s:0))),y1=min(ny-1,floor((cy+q[1]-g.y0)/s)),z0=max(0,floor((cz-q[2]-g.z0)/s)),z1=min(g.nz-1,floor((cz+q[2]-g.z0)/s)),lum=m===3||m===14?1.35:m===1?.75:m===4||m===5?.2:1,des=m===4?1.2:0;
 for(var iz=z0;iz<=z1;iz++)for(var iy=y0;iy<=y1;iy++){var p=iz*nxy+iy*nx+x0;for(var ix=x0;ix<=x1;ix++,p++){if((cut||so)&&!v[p])continue;var X=g.x0+(ix+.5)*s-cx,Y=g.y0+(iy+.5)*s-cy,Z=g.z0+(iz+.5)*s-cz,x=X,y=Y,z=Z,a,e,o,nX=0,nY=0,nZ=0,ed=0,cc=-1,cm=m,fundo=0;
   if(M){x=M[0]*X+M[3]*Y+M[6]*Z;y=M[1]*X+M[4]*Y+M[7]*Z;z=M[2]*X+M[5]*Y+M[8]*Z}
   var h=S===7?y/hy/2:(y/hy+1)*.5;if(tap){a=1+(k0-1)*h;e=1+(kz-1)*h;if(a<.02||e<.02)a=max(a,.02),e=max(e,.02);x/=a;z/=e}
   var ux=x/hx,uy=y/hy,uz=z/hz;
   if(S===0){a=abs(x)-hx+r;e=abs(y)-hy+r;o=abs(z)-hz+r;if(a>r||e>r||o>r)continue;if(r>0){var A=a>0?a:0,E=e>0?e:0,O=o>0?o:0;if(A*A+E*E+O*O>r*r)continue}a=abs(ux);e=abs(uy);o=abs(uz);var da=hx-abs(x),de=hy-abs(y),dO=hz-abs(z);if(da<=de&&da<=dO){nX=x<0?-1:1;ed=min(de,dO)}else if(de<=dO){nY=y<0?-1:1;ed=min(da,dO)}else{nZ=z<0?-1:1;ed=min(da,de)}ed=ed<s*1.15?1:0;fundo=da>D2&&de>D2&&dO>D2}
   else if(S===1){if(Q===2){a=ux*ux+uy*uy+uz*uz;if(a>1)continue;fundo=a<F2}else if(Math.pow(abs(ux),Q)+Math.pow(abs(uy),Q)+Math.pow(abs(uz),Q)>1)continue;nX=ux;nY=uy;nZ=uz}
   else if(S===2){a=ux*ux+uz*uz;if(a>1||abs(y)>hy)continue;fundo=a<F2&&hy-abs(y)>D2;if(r>0&&hy-abs(y)<r){e=1-(r-(hy-abs(y)))/max(hx,hz)*.8;if(a>e*e)continue}if(a>.62||hy>s*2&&abs(uy)<.86){nX=ux;nZ=uz;ed=hy-abs(y)<s*1.1?1:0}else nY=y<0?-1:1}
   else if(S===3){e=max(0,abs(y)-max(0,hy-hx));if(ux*ux+uz*uz+e*e/(hx*hx)>1)continue;nX=ux;nZ=uz;nY=e/hx*(y<0?-1:1)}
   else if(S===4){a=sqrt(ux*ux+uz*uz);e=(a-1+tf)/tf;if(e*e+uy*uy>1)continue;nX=ux/(a||1)*e;nZ=uz/(a||1)*e;nY=uy}
   else if(S===5){a=x/(hx*2);e=y/(hy*2);if(!dentroP(pts,a,e))continue;if(b.bi){o=beira(pts,a,e)*min(hx,hy)*2;if(abs(z)>max(s*.55,min(hz,o*.5+s*.3)))continue;ed=o<s*1.6?1:0}else{o=0;if(abs(z)>hz)continue}nZ=z<0?-1:1;nX=ux*.4}
   else if(S===7){if(y<0||ux*ux+uz*uz+y*y/(b.h*b.h)>1)continue;nX=ux;nZ=uz;nY=y/b.h}
   else{a=fn(X+cx,Y+cy,Z+cz,s);if(a==null||a===false||a!==a)continue;if(typeof a==='object'){if(a[1]!=null)cm=typeof a[1]==='string'?MAT[a[1]]:a[1];if(a[2]!=null)tn=a[2]*6;a=a[0]}cc=typeof a==='string'?G.hex(a):a;if(sem&&!cut)v[p]=CH|cm<<24|cc;if(cut)v[p]=0;if(sem||cut)continue;var gx=X/hx,gy=Y/hy,gz=Z/hz,gl=sqrt(gx*gx+gy*gy+gz*gz)||1;nX=gx/gl;nY=gy/gl;nZ=gz/gl}
   if(cut){v[p]=0;continue}
   if(fundo&&!so){v[p]=CH|cm<<24|c;continue}
   if(sem){v[p]=CH|cm<<24|c;continue}
   if(M&&S!==6){a=M[0]*nX+M[1]*nY+M[2]*nZ;e=M[3]*nX+M[4]*nY+M[5]*nZ;nZ=M[6]*nX+M[7]*nY+M[8]*nZ;nX=a;nY=e}
   // estampa: escolhe a segunda cor
   var P0=P,mu=cm;if(cc>=0)P0=ramp(cc,cm);if(P2&&!est){a=h*h*(3-2*h);if(hs(ix,iy,iz)*.5+.25<a){P0=P2;mu=m2}}else if(P2){o=0;switch(est){case'listra':o=((h*(pn||4)+ru(x*9,1,z*9)*.18)%1+1)%1<.42;break;case'listrav':a=Math.atan2(uz,ux)/PI*(pn||5);o=((a%1)+1)%1<.42;break;case'pinta':a=pn||4;var c0=floor(x/hx*a*.5+50),c1=floor(y/hy*a*.5+50),c2=floor(z/hz*a*.5+50),j0=hs(c0,c1,c2);if(j0<.6){var f0=x/hx*a*.5+50-c0-.5-(hs(c1,c0,3)-.5)*.4,f1=y/hy*a*.5+50-c1-.5-(hs(c2,c0,4)-.5)*.4,f2=z/hz*a*.5+50-c2-.5;o=f0*f0+f1*f1+f2*f2*.4<.055+j0*.12}break;case'xadrez':a=pn||4;o=(floor(ux*a*.5+20)+floor(uy*a*.5+20)+floor(uz*a*.5+20))&1;break;case'barriga':o=nZ*.8-nY*.55>(pn!=null?pn:.45)+(hs(ix,iy,iz)-.5)*.16;break;case'costas':o=nY*.8-nZ*.5>(pn!=null?pn:.4)+(hs(ix,iy,iz)-.5)*.2;break;case'faixa':o=abs(h-(pn!=null?pn:.5))<.09;break;case'ponta':o=h>(pn!=null?pn:.7)+(hs(ix,iy,iz)-.5)*.1}if(o){P0=P2;mu=m2}}
   var t=3+tn+des+lum*(nY*.95+nZ*.5-nX*.22+(h-.5)*.7)+gr(mu,X*U+cx*U,Y*U+cy*U,Z*U+cz*U,nX,nY,nZ,L);if(ed&&S!==6)t+=mu===3||mu===14?1.5:mu===10||mu===9?.7:mu===0||mu===8?.45:mu===7?1.3:0;t=t+.5|0;v[p]=CH|mu<<24|P0[t<0?0:t>6?6:t]}}}
// ---------- grade de um osso ----------
var SCR=new Uint32Array(1<<18);
function grade(L,s){var a=[9,9,9],z=[-9,-9,-9],i,j;for(i=0;i<L.length;i++){var b=L[i];if(b.cut||b.so)continue;var q=caixaDe(b,s),c=[b.x,b.y,b.z];for(j=0;j<3;j++){a[j]=min(a[j],c[j]-q[j]);z[j]=max(z[j],c[j]+q[j])}}if(a[0]>z[0])return null;var g={s:s,x0:(floor(a[0]/s)-1)*s,y0:(floor(a[1]/s)-1)*s,z0:(floor(a[2]/s)-1)*s};g.nx=Math.ceil(z[0]/s)+1-Math.round(g.x0/s);g.ny=Math.ceil(z[1]/s)+1-Math.round(g.y0/s);g.nz=Math.ceil(z[2]/s)+1-Math.round(g.z0/s);var n=g.nx*g.ny*g.nz;if(n>SCR.length)SCR=new Uint32Array(n*1.3|0);g.v=SCR.subarray(0,n);g.v.fill(0);for(i=0;i<L.length;i++)poe(g,L[i],s);return g}
// ---------- casca -> retangulos ----------
var MK=new Uint8Array(1<<16);
function casca(g,osso,Q,rf,cap){var N=[g.nx,g.ny,g.nz],St=[1,g.nx,g.nx*g.ny],v=g.v;for(var d=0;d<6;d++){var ax=d>>1,sg=d&1?1:-1,a=(ax+1)%3,b=(ax+2)%3,na=N[a],nb=N[b],sa=St[a],sb=St[b],sx=St[ax],n=na*nb;if(n>MK.length)MK=new Uint8Array(n*2);for(var k=1;k<N[ax]-1;k++){var any=0,o=k*sx,i,j;for(j=0;j<nb;j++){var p=o+j*sb,m=j*na;for(i=0;i<na;i++,p+=sa,m++){if(v[p]&&!v[p+sg*sx]){var f=1;if(rf&&d===5&&i>=rf.i0&&i<rf.i1&&j>=rf.j0&&j<rf.j1&&k>=rf.k0&&rf.m[v[p]>>>24&15]&&!rf.z[(j-rf.j0)*rf.w+i-rf.i0])f=2,rf.z[(j-rf.j0)*rf.w+i-rf.i0]=v[p];MK[m]=f;any=1}else MK[m]=0}}
   if(!any)continue;for(j=0;j<nb;j++)for(i=0;i<na;){var t=MK[j*na+i];if(!t){i++;continue}var w=1,h=1;while(i+w<na&&MK[j*na+i+w]===t&&w<120)w++;out:for(;j+h<nb&&h<120;h++)for(var e=0;e<w;e++)if(MK[(j+h)*na+i+e]!==t)break out;for(e=0;e<h;e++)MK.fill(0,(j+e)*na+i,(j+e)*na+i+w);Q.push({g:g,n:osso,d:d,k:k,i:i,j:j,w:w,h:h,f:t===2?1:0,cap:cap});i+=w}}}}
// ---------- o boneco inteiro ----------
/* m: modelo; s: tamanho do cubinho; o: {ix:osso->numero, RM:matrizes de repouso 3x4 por osso, caps:[{osso,r}]}
   devolve {vb,ib,n,cap:{osso:[ini,n]},tw,th,tx,fh,s} */
var DN=[[-1,0,0],[1,0,0],[0,-1,0],[0,1,0],[0,0,-1],[0,0,1]];
function monta(m,s,o){for(var tenta=0;tenta<4;tenta++){var r=monta1(m,s,o);if(r)return r;s*=1.28}return null}
function monta1(m,s,o){var ix=o.ix,RM=o.RM,por={},Q=[],F=m.face,rf=null,gs=[],i,j,k,b;
 m.B.forEach(b=>{if(ix[b.n]!=null)(por[b.n]=por[b.n]||[]).push(b)});
 for(var n in por){var g=grade(por[n],s);if(!g)continue;g.v=g.v.slice();gs.push([n,g])}
 (o.caps||[]).forEach(c=>{var g=grade(c.L,s);if(g){g.v=g.v.slice();gs.push([c.n,g,c.i])}});
 // ocupacao grossa no corpo em repouso: escurece embaixo do queixo, entre braco e tronco, sob a saia
 var OG=s*3,OX=-3,OY=-1,OZ=-3,ON=[Math.ceil(6/OG),Math.ceil(5/OG),Math.ceil(6/OG)],OC=new Uint8Array(ON[0]*ON[1]*ON[2]);function oc(x,y,z){var a=floor((x-OX)/OG),b=floor((y-OY)/OG),c=floor((z-OZ)/OG);return a<0||b<0||c<0||a>=ON[0]||b>=ON[1]||c>=ON[2]?0:OC[(c*ON[1]+b)*ON[0]+a]}
 gs.forEach(q=>{if(q[2]!=null||/^(w[LR]|halo|bee)/.test(q[0]))return;var g=q[1],r=ix[q[0]]*12,v=g.v;for(var z=1;z<g.nz-1;z+=2)for(var y=1;y<g.ny-1;y+=2)for(var x=1;x<g.nx-1;x+=2)if(v[(z*g.ny+y)*g.nx+x]){var X=g.x0+(x+.5)*s,Y=g.y0+(y+.5)*s,Z=g.z0+(z+.5)*s,a=floor((RM[r]*X+RM[r+1]*Y+RM[r+2]*Z+RM[r+3]-OX)/OG),b=floor((RM[r+4]*X+RM[r+5]*Y+RM[r+6]*Z+RM[r+7]-OY)/OG),c=floor((RM[r+8]*X+RM[r+9]*Y+RM[r+10]*Z+RM[r+11]-OZ)/OG);if(a>=0&&b>=0&&c>=0&&a<ON[0]&&b<ON[1]&&c<ON[2])OC[(c*ON[1]+b)*ON[0]+a]=1}});
 gs.forEach(q=>{var g=q[1];if(F&&F.n===q[0]&&q[2]==null){var i0=max(1,Math.round((F.x-F.w/2-g.x0)/s)),i1=min(g.nx-1,Math.round((F.x+F.w/2-g.x0)/s)),j0=max(1,Math.round((F.y-F.h/2-g.y0)/s)),j1=min(g.ny-1,Math.round((F.y+F.h/2-g.y0)/s)),ms=[];(F.mats||['pele']).forEach(q=>ms[MAT[q]]=1);if(i1>i0&&j1>j0)rf={i0:i0,i1:i1,j0:j0,j1:j1,k0:F.z!=null?floor((F.z-g.z0)/s):0,m:ms,w:i1-i0,h:j1-j0,z:new Uint32Array((i1-i0)*(j1-j0)),g:g}}casca2(g,ix[q[0]],Q,F&&F.n===q[0]&&q[2]==null?rf:null,q[2])});
 function casca2(g,n,Q,rf,cap){casca(g,n,Q,rf&&rf.g===g?rf:null,cap)}
 if(Q.length>16000)return null;
 // textura: prateleiras
 var PX=o.px||3,NE=rf&&R.ROSTO?R.ROSTO.NE:0,fw=rf?rf.w*PX:0,fh=rf?rf.h*PX:0,ar=0;Q.forEach(q=>{if(!q.f)ar+=q.w*q.h});var TW=max(64,ar>30000||fw>128?256:ar>5000||fw>64?128:64),S=Q.filter(q=>!q.f).sort((a,b)=>b.h-a.h||b.w-a.w),cx=0,cy=0,sh=0;
 S.forEach(q=>{if(cx+q.w>TW){cx=0;cy+=sh;sh=0}if(!sh)sh=q.h;q.u=cx;q.v=cy;cx+=q.w});cy+=sh;var fy=cy,col=rf?max(1,floor(TW/fw)):1,TH=1;cy+=rf?Math.ceil(NE/col)*fh:0;while(TH<cy)TH*=2;if(TH>2048)return null;var T=new Uint8Array(TW*TH*4);
 function sombra(g,d,x,y,z,r){var N=DN[d],nx=g.nx,nxy=nx*g.ny,v=g.v,ax=d>>1,St=[1,nx,nxy],a=St[(ax+1)%3],b=St[(ax+2)%3],p=z*nxy+y*nx+x+N[0]+N[1]*nx+N[2]*nxy,c=(v[p+a]?1:0)+(v[p-a]?1:0)+(v[p+b]?1:0)+(v[p-b]?1:0),e=(v[p+a+b]?1:0)+(v[p+a-b]?1:0)+(v[p-a+b]?1:0)+(v[p-a-b]?1:0),k=1-c*.12-e*.05;if(r>=0){var X=g.x0+(x+.5)*s,Y=g.y0+(y+.5)*s,Z=g.z0+(z+.5)*s,A=RM[r]*X+RM[r+1]*Y+RM[r+2]*Z+RM[r+3],B=RM[r+4]*X+RM[r+5]*Y+RM[r+6]*Z+RM[r+7],C=RM[r+8]*X+RM[r+9]*Y+RM[r+10]*Z+RM[r+11],nX=RM[r]*N[0]+RM[r+1]*N[1]+RM[r+2]*N[2],nY=RM[r+4]*N[0]+RM[r+5]*N[1]+RM[r+6]*N[2],nZ=RM[r+8]*N[0]+RM[r+9]*N[1]+RM[r+10]*N[2],w=0;if(oc(A+nX*OG*1.9,B+nY*OG*1.9,C+nZ*OG*1.9))w+=.17;if(oc(A+nX*OG*3.2,B+nY*OG*3.2+OG*.5,C+nZ*OG*3.2))w+=.10;if(oc(A+nX*OG*1.6,B+nY*OG*1.6+OG*1.9,C+nZ*OG*1.6))w+=.12;k*=1-w}return k<.42?.42:k}
 var LV={};S.forEach(q=>{var g=q.g,nx=g.nx,nxy=nx*g.ny,ax=q.d>>1,a=(ax+1)%3,b=(ax+2)%3,P=[0,0,0],r=q.cap!=null?-1:q.n*12;P[ax]=q.k;for(var j=0;j<q.h;j++)for(var i=0;i<q.w;i++){P[a]=q.i+i;P[b]=q.j+j;var c=g.v[P[2]*nxy+P[1]*nx+P[0]],m=c>>>24&15,l=m===4?1:sombra(g,q.d,P[0],P[1],P[2],r),t=((q.v+j)*TW+q.u+i)*4;T[t]=(c>>16&255)*l;T[t+1]=(c>>8&255)*l;T[t+2]=(c&255)*l;T[t+3]=m*16+8}});
 if(rf){var pele=new Uint8Array(rf.w*rf.h*3);for(j=0;j<rf.h;j++)for(i=0;i<rf.w;i++){var c=rf.z[j*rf.w+i];if(!c)continue;var z=0;for(k=rf.g.nz-2;k>0;k--)if(rf.g.v[(k*rf.g.ny+j+rf.j0)*rf.g.nx+i+rf.i0]===c){z=k;break}var l=sombra(rf.g,5,i+rf.i0,j+rf.j0,z,ix[F.n]*12);l=F.mt===4?1:.35+.65*l;pele.set([(c>>16&255)*l,(c>>8&255)*l,(c&255)*l],(j*rf.w+i)*3)}
  for(var e=0;e<NE;e++){var ox=(e%col)*fw,oy=fy+floor(e/col)*fh,D=R.ROSTO.pinta(F,fw,fh,e,rf.g.x0+rf.i0*s,rf.g.y0+rf.j0*s,s/PX);for(j=0;j<fh;j++)for(i=0;i<fw;i++){var t=((oy+j)*TW+ox+i)*4,q=D[j*fw+i];if(q){T[t]=q>>16&255;T[t+1]=q>>8&255;T[t+2]=q&255;T[t+3]=(q>>>24&15)*16+8}else{var p=(floor(j/PX)*rf.w+floor(i/PX))*3;T[t]=pele[p];T[t+1]=pele[p+1];T[t+2]=pele[p+2];T[t+3]=(F.mt||1)*16+8}}}}
 // malha
 var ord=Q.filter(q=>q.cap==null),nm=ord.length,caps={};Q.filter(q=>q.cap!=null).forEach(q=>{var c=caps[q.cap];if(!c)c=caps[q.cap]=[0,0,[]];c[2].push(q)});for(k in caps){caps[k][0]=ord.length*6;caps[k][1]=caps[k][2].length*6;ord=ord.concat(caps[k][2])}
 var nq=ord.length,buf=new ArrayBuffer(nq*4*24),I16=new Int16Array(buf),U8=new Int8Array(buf),I=new Uint16Array(nq*6),vi=0;
 ord.forEach((q,qi)=>{var g=q.g,nx=g.nx,nxy=nx*g.ny,ax=q.d>>1,sg=q.d&1,a=(ax+1)%3,b=(ax+2)%3,V=g.v,gx=Math.round(g.x0/s),gy=Math.round(g.y0/s),gz=Math.round(g.z0/s),O=[gx,gy,gz],r=q.n*12,v0=vi;for(var c=0;c<4;c++){var P=[0,0,0];P[ax]=q.k+sg;P[a]=q.i+(c&1?q.w:0);P[b]=q.j+(c&2?q.h:0);var S0=0,S1=0,S2=0;for(var e=0;e<8;e++){var X=P[0]-(e&1),Y=P[1]-(e>>1&1),Z=P[2]-(e>>2&1);if(!V[(Z*g.ny+Y)*nx+X]){S0+=e&1?-1:1;S1+=e&2?-1:1;S2+=e&4?-1:1}}var l=sqrt(S0*S0+S1*S1+S2*S2);if(!l){var D=DN[q.d];S0=D[0];S1=D[1];S2=D[2];l=1}
   var w=vi*12,B=vi*24;I16[w]=P[0]+gx;I16[w+1]=P[1]+gy;I16[w+2]=P[2]+gz;I16[w+3]=q.n+64*q.d+(q.f?512:0);var x=I16[w]*s,y=I16[w+1]*s,z=I16[w+2]*s;I16[w+4]=Math.round((RM[r]*x+RM[r+1]*y+RM[r+2]*z+RM[r+3])*256);I16[w+5]=Math.round((RM[r+4]*x+RM[r+5]*y+RM[r+6]*z+RM[r+7])*256);I16[w+6]=Math.round((RM[r+8]*x+RM[r+9]*y+RM[r+10]*z+RM[r+11])*256);I16[w+7]=c;U8[B+16]=S0/l*127;U8[B+17]=S1/l*127;U8[B+18]=S2/l*127;U8[B+19]=0;var u,v;if(q.f){u=(q.i-rf.i0+(c&1?q.w:0))*PX;v=fy+(q.j-rf.j0+(c&2?q.h:0))*PX}else{u=q.u+(c&1?q.w:0);v=q.v+(c&2?q.h:0)}I16[w+10]=u*8;I16[w+11]=v*8;vi++}
  var p=qi*6;if(sg){I[p]=v0;I[p+1]=v0+1;I[p+2]=v0+2;I[p+3]=v0+2;I[p+4]=v0+1;I[p+5]=v0+3}else{I[p]=v0;I[p+1]=v0+2;I[p+2]=v0+1;I[p+3]=v0+1;I[p+4]=v0+2;I[p+5]=v0+3}});
 for(k in caps)caps[k]=[caps[k][0],caps[k][1]];
 return{vb:buf,ib:I,n:nm*6,nq:nq,cap:caps,tw:TW,th:TH,tx:T,fw:fw,fh:fh,col:col,px:PX,s:s}}
// ---------- atalhos pros construtores (entram no Mk do rig) ----------
function junta(b,o){if(o)for(var k in o)if(b[k]==null||/^(rx|ry|rz|e)$/.test(k))b[k]=o[k];return b}
var API={
 // forma livre: M.pe('e','head',x,y,z,w,h,d,cor,{...})
 pe:function(t,n,x,y,z,w,h,d,c,o){var b={n:n,x:x,y:y,z:z,w:w,h:h,d:d,c:G.hex(c),e:0,rx:0,ry:0,rz:0,t:t};junta(b,o);if(b.m==='luz')b.e=1;if(b.c2!=null)b.c2=G.hex(b.c2);this.B.push(b);return this},
 el:function(n,x,y,z,w,h,d,c,o){return this.pe('e',n,x,y,z,w,h,d,c,o)},
 cx:function(n,x,y,z,w,h,d,c,o){return this.pe('b',n,x,y,z,w,h,d,c,o)},
 ci:function(n,x,y,z,w,h,d,c,o){return this.pe('c',n,x,y,z,w,h,d,c,o)},
 ca:function(n,x,y,z,w,h,d,c,o){return this.pe('k',n,x,y,z,w,h,d,c,o)},
 ar:function(n,x,y,z,w,h,d,c,f,o){return this.pe('o',n,x,y,z,w,h,d,c,Object.assign({f:f||.25},o||{}))},
 po:function(n,x,y,z,w,h,d,c,pts,o){return this.pe('p',n,x,y,z,w,h,d,c,Object.assign({pts:pts},o||{}))},
 me:function(n,x,y,z,w,h,d,c,o){return this.pe('d',n,x,y,z,w,h,d,c,o)},
 // esculpe livre: caixa [x0,x1,y0,y1,z0,z1] no espaco do osso e f(x,y,z)->cor | [cor,material,tom] | null
 es:function(n,b,f,o){return this.pe('f',n,(b[0]+b[1])/2,(b[2]+b[3])/2,(b[4]+b[5])/2,b[1]-b[0],b[3]-b[2],b[5]-b[4],o&&o.c||'#888888',Object.assign({f:f},o||{}))},
 // tubo por pontos [[x,y,z,raio],...]: chifre, mecha, tentaculo, cauda
 tu:function(n,P,c,o){for(var i=0;i<P.length-1;i++){var a=P[i],b=P[i+1],dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],l=sqrt(dx*dx+dy*dy+dz*dz)||.001,r0=a[3],r1=b[3],rx=Math.acos(max(-1,min(1,dy/l))),ry=Math.atan2(dx,dz);this.pe('k',n,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,(r0+r1),l+(r0+r1),(r0+r1),c,Object.assign({rx:rx,ry:ry,k:1},o||{},{}))}return this},
 // os dois lados: f(s) com s=-1 e 1
 dl:function(f){f(-1);f(1);return this}};
R.FINO={MAT,ramp,monta,monta1,grade,poe,hs,ru,mat3,API,CH};
if(G.Mk)Object.assign(G.Mk.prototype,API);
})(typeof window!=='undefined'?window:globalThis);
