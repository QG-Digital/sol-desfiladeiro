// ---------------------------------------------------------------------------
// Papel 2.5D: o mesmo boneco de caixas vira recorte de papel com juntas.
// Cada caixa vira uma folha com cantos redondos; o osso so gira no plano, com
// a frente do boneco sempre apontada pro lado (como fantoche de sombra).
// ---------------------------------------------------------------------------
(function(R){'use strict';
var G=R.RIG,cos=Math.cos,sin=Math.sin,PT=.24;
function rot(rx,ry,rz){var a=cos(rx),b=sin(rx),c=cos(ry),d=sin(ry),e=cos(rz),f=sin(rz);return[c*e+d*b*f,-c*f+d*b*e,d*a,a*f,a*e,-b,-d*e+c*b*f,d*f+c*b*e,c*a]}
function casca(P){P=P.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);var c=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),L=[],U=[],i;for(i=0;i<P.length;i++){while(L.length>1&&c(L[L.length-2],L[L.length-1],P[i])<=1e-7)L.pop();L.push(P[i])}for(i=P.length-1;i>=0;i--){while(U.length>1&&c(U[U.length-2],U[U.length-1],P[i])<=1e-7)U.pop();U.push(P[i])}L.pop();U.pop();return L.concat(U)}
// tira pontas quase juntas e arredonda os cantos
function redondo(H,r){var n=H.length,i,O=[],Q=[];for(i=0;i<n;i++){var a=H[i],b=H[(i+1)%n];if(Math.hypot(a[0]-b[0],a[1]-b[1])>.012)Q.push(a)}H=Q;n=H.length;if(n<3)return Q;for(i=0;i<n;i++){var p=H[(i+n-1)%n],q=H[i],s=H[(i+1)%n],l1=Math.hypot(p[0]-q[0],p[1]-q[1]),l2=Math.hypot(s[0]-q[0],s[1]-q[1]),k1=Math.min(r,l1*.42)/l1,k2=Math.min(r,l2*.42)/l2,A=[q[0]+(p[0]-q[0])*k1,q[1]+(p[1]-q[1])*k1],B=[q[0]+(s[0]-q[0])*k2,q[1]+(s[1]-q[1])*k2];O.push(A,[(A[0]+B[0])*.25+q[0]*.5,(A[1]+B[1])*.25+q[1]*.5],B)}return O}
function engorda(H,e){var n=H.length,O=[];for(var i=0;i<n;i++){var p=H[(i+n-1)%n],q=H[i],s=H[(i+1)%n],x=s[0]-p[0],y=s[1]-p[1],l=Math.hypot(x,y)||1;O.push([q[0]+y/l*e,q[1]-x/l*e])}return O}
function dentro(H,p,e){for(var i=0,n=H.length;i<n;i++){var a=H[i],b=H[(i+1)%n],x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y)||1;if((x*(p[1]-a[1])-y*(p[0]-a[0]))/l<e)return false}return true}
var ARMA=/^(w[LR]|esc)$/,ALTO=/halo|fl\d/;
function proj(f,t){var c=cos(f),s=sin(f),a=cos(t),b=sin(t);return(x,y,z)=>{var X=x*c+z*s,Z=z*c-x*s;return[X,y*a-Z*b,Z*a+y*b]}}
function faz(m){if(m.pp)return m.pp;var hum=m.bone.armR||m.bone.legL,quad=m.bone.qFL,F0=m.bicho?1.05:quad?1.12:hum?.4:Math.min(1.1,m.yaw||.42),N=Object.keys(m.bone),PF={},off={},zo={},hw={},nm,i;
 function area(L,f){var a=0,q=proj(f,0);var x0=9,x1=-9,y0=9,y1=-9;L.forEach(b=>{for(var i=0;i<8;i++){var p=q(b.x+(i&1?.5:-.5)*b.w,b.y+(i&2?.5:-.5)*b.h,b.z+(i&4?.5:-.5)*b.d);x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])}});return(x1-x0)*(y1-y0)}
 var porOsso={};m.B.forEach(b=>(porOsso[b.n]=porOsso[b.n]||[]).push(b));
 N.forEach(n=>{var f=F0;if(ARMA.test(n)&&porOsso[n]){var a=area(porOsso[n],F0),b=area(porOsso[n],1.25);if(b>a*1.12)f=1.25}else if(/wing/.test(n)&&quad)f=.7;PF[n]=proj(f,ALTO.test(n)?.5:PT)});
 function anda(n){if(off[n])return;var b=m.bone[n],p=b.p;if(!p){off[n]=[b.x,b.y];zo[n]=0;return}anda(p);var q=PF[p](b.x,b.y,b.z);off[n]=[q[0],q[1]];zo[n]=zo[p]+q[2]*(ARMA.test(p)?.3:1)}N.forEach(anda);
 var cam=n=>/^(armR|foreR|wR|handR)/.test(n)&&hum?.55:m.bone.skirt&&/^(leg|shin)/.test(n)?-.1:/^(legR|shinR)/.test(n)&&hum?.22:/^(head|jaw|hair|lock|rabo)/.test(n)&&hum?.12:/^esc$/.test(n)?.6:/^skirt/.test(n)?.05:/^wL/.test(n)?.7:/^(armL|foreL)/.test(n)&&m.st==='bow'?.6:0,L=[];
 m.B.forEach((b,j)=>{if(!m.bone[b.n])return;var M=b.rx||b.ry||b.rz?rot(b.rx,b.ry,b.rz):null,P=[],q=PF[b.n];for(i=0;i<8;i++){var x=(i&1?.5:-.5)*b.w,y=(i&2?.5:-.5)*b.h,z=(i&4?.5:-.5)*b.d;if(M){var X=M[0]*x+M[1]*y+M[2]*z,Y=M[3]*x+M[4]*y+M[5]*z;z=M[6]*x+M[7]*y+M[8]*z;x=X;y=Y}var o=q(b.x+x,b.y+y,b.z+z);P.push([o[0],o[1]])}
  var H=casca(P);if(H.length<3)return;var x0=9,x1=-9,y0=9,y1=-9;H.forEach(p=>{x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])});var mn=Math.min(x1-x0,y1-y0);H=redondo(H,Math.min(.13,mn*.34));if(H.length<3)return;
  L.push({n:b.n,p:H,c:b.c,e:b.e?1:0,mn:mn,z:zo[b.n]+q(b.x,b.y,b.z)[2]+cam(b.n)+j*1e-5,bx:[x0,y0,x1,y1]})});
 L.sort((a,b)=>a.z-b.z);
 // so quem aparece na beirada ganha borda branca
 L.forEach(a=>{a.fora=!L.some(b=>b!==a&&b.n===a.n&&b.mn>a.mn&&a.p.every(p=>dentro(b.p,p,.0)))});
 return m.pp={L:L,off:off,f:F0,lado:!!hum,sF:Math.max(.75,sin(F0)),cF:cos(F0)}}
// pose 3D -> giro no plano e passo pro lado
function gira(n,rx,ry,rz){return-rx+rz*.6+(/halo|^fl\d|^p[lr]$/.test(n)?0:ry*.3)}
function junta(P,x,y,t){var c=cos(t),s=sin(t);return[P[0]*c+P[1]*s,-P[0]*s+P[1]*c,P[2]*c+P[3]*s,-P[2]*s+P[3]*c,P[0]*x+P[1]*y+P[4],P[2]*x+P[3]*y+P[5]]}
// ---------- figurinha: mesmo papel, desenhado em pixels ----------
var ZP={};
function pinta(out,S,H,c,mk,v){var n=H.length,y0=1e9,y1=-1e9,i;for(i=0;i<n;i++){y0=Math.min(y0,H[i][1]);y1=Math.max(y1,H[i][1])}y0=Math.max(0,Math.ceil(y0-.5));y1=Math.min(S-1,Math.floor(y1-.5));var r=c>>16,g=c>>8&255,b=c&255;for(var y=y0;y<=y1;y++){var a=1e9,z=-1e9,Y=y+.5;for(i=0;i<n;i++){var p=H[i],q=H[(i+1)%n];if(p[1]>Y!==q[1]>Y){var x=p[0]+(Y-p[1])/(q[1]-p[1])*(q[0]-p[0]);if(x<a)a=x;if(x>z)z=x}}a=Math.max(0,Math.ceil(a-.5));z=Math.min(S-1,Math.floor(z-.5));for(x=a;x<=z;x++){var k=(y*S+x)*4;out[k]=Math.max(24,r);out[k+1]=Math.max(24,g);out[k+2]=Math.max(24,b);out[k+3]=255;mk[y*S+x]=v}}}
var claro=(c,k)=>G.mul(c,k);
function render(m,f,S,out,o){o=o||{};var q=faz(m),E=G.extent(m),P=o.pose?o.pose(m,G.pose(m,f)):G.pose(m,f),sp=Math.max(E.y1-E.y0,(E.x1-E.x0)*.86,1.5),k=S*(o.fill||.61)/sp*.98,ox=S*.47-(E.x0+E.x1)/2*k,oy=S*(o.base||.87)+Math.max(E.y0,-.1)*k,mk=ZP[S]||(ZP[S]=new Uint8Array(S*S)),X={},tras=o.tras||0;out.fill(0);mk.fill(0);
 function g(n){if(X[n])return X[n];var b=m.bone[n],K=P[n]||[0,0,0,0,0,0],of=q.off[n],p=b.p?g(b.p):[1,0,0,1,0,0];return X[n]=junta(p,of[0]+K[3]*q.cF+K[5]*q.sF,of[1]+K[4],gira(n,K[0],K[1],K[2]))}
 for(var n in m.bone)g(n);var T=(L,e,dx,dy)=>{var M=X[L.n];return(e?engorda(L.p,e):L.p).map(p=>[ox+(M[0]*p[0]+M[1]*p[1]+M[4]+(dx||0))*k,oy-(M[2]*p[0]+M[3]*p[1]+M[5]+(dy||0))*k])},L=q.L,w=Math.max(.055,1.4/k);
 var orb=m.A.orb;if(orb&&!o.noorb)for(var i=0;i<5;i++){var a=i*1.257+f*.45,r=.8+(i%2)*.12,yy=.35+(i*.37%1)*1.1,x=ox+cos(a)*r*k,y=oy-yy*k,s=.06*k,H=[[x-s,y],[x,y-s],[x+s,y],[x,y+s]];pinta(out,S,H.map(p=>[x+(p[0]-x)*1.8,y+(p[1]-y)*1.8]),0xfbf7ee,mk,1);pinta(out,S,H,G.hex(orb[1]),mk,2)}
 L.forEach(l=>{if(l.fora)pinta(out,S,T(l,w),0xfbf7ee,mk,1)});(tras?L.slice().reverse():L).forEach(l=>{if(l.mn>.07&&!l.e)pinta(out,S,T(l,.016,.008,-.022),claro(l.c,.6),mk,2);pinta(out,S,T(l),l.e?claro(l.c,1.1):l.c,mk,2)});
 for(y=0;y<S;y++)for(x=0;x<S;x++){var j=y*S+x;if(!mk[j]&&((x&&mk[j-1])||(x<S-1&&mk[j+1])||(y&&mk[j-S])||(y<S-1&&mk[j+S])||(o.fat&&((x>1&&mk[j-2])||(x<S-2&&mk[j+2])||(y>1&&mk[j-2*S])||(y<S-2&&mk[j+2*S]))))){j*=4;out[j]=out[j+1]=out[j+2]=0;out[j+3]=255}}
 return out}
R.PAPEL={on:0,faz,render,gira,engorda};
var b0=G.build;G.build=function(s,a){var m=b0(s,a),t=typeof s==='string'?s.split(' ')[0]:s.t;if(t==='castelo'||t==='torre')m.predio=1;return m};
var r3=G.render;G.render3=r3;G.render=function(m,f,S,out,o){return R.PAPEL.on&&!m.bicho&&!m.predio?render(m,f,S,out,o):r3(m,f,S,out,o)};
})(typeof window!=='undefined'?window:globalThis);
