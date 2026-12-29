(function(R){'use strict';
// 600 mapas gerados por semente: o mesmo numero da sempre o mesmo mapa
var SZ=[{n:'Pequeno',w:54,h:78,sp:1.15,mul:1},{n:'Médio',w:80,h:114,sp:1.5,mul:1.15},{n:'Grande',w:122,h:174,sp:2.05,mul:1.4},{n:'Gigante',w:184,h:262,sp:2.8,mul:1.8}];
var TOTAL=600;
function rng(s){s=(s*2654435761)>>>0||1;return function(){s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return s/4294967296}}
var C=(a,b,c,d,r)=>[0,a,b,c,d,r],B=(x,y,w,h)=>[1,x,y,w,h],O=(x,y,rad,hw)=>[2,x,y,rad,hw];
function line(o,p,r){for(var i=0;i+1<p.length;i++)o.push(C(p[i][0],p[i][1],p[i+1][0],p[i+1][1],r))}
function sizeOf(id){var q=id%20;return q<8?0:q<14?1:q<18?2:3}
var FAM=['Estradas','Serpente','Ilhas','Labirinto','Anéis','Passos','Vales','Delta','Fortaleza','Trincheiras'];
var GEN=[
 function(m,r,W,H,s){ // rede de estradas
  var R=4.2+r()*1.4,n=[3,4,5,7][s],mc=[2,3,4,5][s],L=[],i,j;for(i=0;i<=n;i++){var k=i===n?1:Math.max(i===0?1:2,Math.min(mc,1+Math.floor(r()*mc)+(s>1?1:0))),row=[];for(j=0;j<k;j++)row.push([(j+.5)/k*(W-16)+8+(r()-.5)*Math.min(8,W/k*.35),i===0?-4:i===n?H-14:8+(H-24)*i/n+(r()-.5)*H/n*.3]);L.push(row)}
  var el=r()<.45;function con(a,b){if(el){var y=(a[1]+b[1])/2;line(m.o,[a,[a[0],y],[b[0],y],b],R)}else m.o.push(C(a[0],a[1],b[0],b[1],R))}
  for(i=0;i<n;i++){var A=L[i],Bb=L[i+1],used={};A.forEach((a,x)=>{var t=Math.min(Bb.length-1,Math.floor((x+.5)/A.length*Bb.length));con(a,Bb[t]);used[t]=1;if(Bb.length>1&&r()<.45){var u=t+(r()<.5?-1:1);if(Bb[u]){con(a,Bb[u]);used[u]=1}}});Bb.forEach((b,x)=>{if(!used[x])con(A[Math.min(A.length-1,Math.floor((x+.5)/Bb.length*A.length))],b)});if(i>0&&r()<.5&&A.length>1){j=Math.floor(r()*(A.length-1));m.o.push(C(A[j][0],A[j][1],A[j+1][0],A[j+1][1],R*.9))}}
  var z=L[n][0];m.o.push(C(z[0],z[1],z[0],H+4,R+1.5));m.gates=L[0].map(a=>a[0]);L.slice(1,n).forEach(w=>w.forEach(a=>{if(r()<.3)m.o.push(C(a[0],a[1],a[0],a[1]+.1,R*1.6))}))},
 function(m,r,W,H,s){ // serpente
  var a,R=4.3+r()*1.1+(s>1?s*.7:0),v=r()<.5,p=[],i,n,f=r()<.5;if(v){n=Math.max(3,Math.min([9,7,5,5][s],Math.floor((W-6)/(R*2+3+r()*3))));if(n%2===0)n--;var st=(W-2*R-4)/(n-1),t=R+4,b=H-R-12;for(i=0;i<n;i++){var x=R+2+st*i,dn=i%2===0;p.push([x,i===0?-4:dn?t:b],[x,i===n-1?H+4:dn?b:t])}if(f)p=p.map(a=>[W-a[0],a[1]])}
  else{n=Math.max(2,Math.min([9,7,6,6][s],Math.floor((H-26)/(R*2+3.4+r()*4))));st=(H-24)/n;p.push([f?W-R-3:R+3,-4]);for(i=0;i<=n;i++){var y=R+3+st*i,l=(i%2===0)!==f;p.push([l?R+3:W-R-3,y],[l?W-R-3:R+3,y])}var q=p[p.length-1];p.push([q[0],H-10],[W/2,H-8],[W/2,H+4])}
  line(m.o,p,R);m.gates=[p[0][0]];for(i=1+(r()*2|0);i<p.length-1;i+=1+(r()*3|0)){var pp=p[i],tt=r();a=p[i+1];m.o.push(C(pp[0]+(a[0]-pp[0])*tt,pp[1]+(a[1]-pp[1])*tt,pp[0]+(a[0]-pp[0])*tt,pp[1]+(a[1]-pp[1])*tt+.1,R+.8+r()*2.4))}if(s>0&&r()<.7){var k=1+Math.floor(r()*s);for(i=0;i<k;i++){a=p[1+Math.floor(r()*(p.length-3))];m.o.push(C(a[0],-4,a[0],Math.max(a[1],6),R*.95));m.gates.push(a[0])}}},
 function(m,r,W,H,s){ // campo aberto com pedras
  m.o.push(B(W/2,H/2,W/2-2-r()*W*.08,H/2+6));var n=[4,8,16,34][s]+Math.floor(r()*4),i,t=0,P=[];while(P.length<n&&t++<400){var rad=2.4+r()*(s>1?6:3.4),x=6+r()*(W-12),y=12+r()*(H-30);if(P.every(q=>Math.hypot(q[0]-x,q[1]-y)>q[2]+rad+7.5)){P.push([x,y,rad]);m.h.push(r()<.4?B(x,y,rad,rad*(.6+r()*.9)):C(x-rad*.4,y,x+rad*.4,y+rad*(r()-.3),rad*.8))}}m.gates=null},
 function(m,r,W,H,s){ // labirinto
  var R=3.9,c=Math.floor((W-4)/12.4),q=Math.floor((H-14)/12.6),dx=(W-2*R-4)/(c-1||1),dy=(H-22)/(q-1),P=(i,j)=>[R+2+dx*i,R+4+dy*j],vis={},st=[[Math.floor(r()*c),0]],E=[],k=(i,j)=>i+','+j;vis[k(st[0][0],0)]=1;
  while(st.length){var a=st[st.length-1],nb=[[1,0],[-1,0],[0,1],[0,-1]].map(d=>[a[0]+d[0],a[1]+d[1]]).filter(b=>b[0]>=0&&b[1]>=0&&b[0]<c&&b[1]<q&&!vis[k(b[0],b[1])]);if(!nb.length){st.pop();continue}var b=nb[Math.floor(r()*nb.length)];vis[k(b[0],b[1])]=1;E.push([a,b]);st.push(b)}
  for(var i=0;i<c;i++)for(var j=0;j<q;j++){if(i+1<c&&r()<.3)E.push([[i,j],[i+1,j]]);if(j+1<q&&r()<.34)E.push([[i,j],[i,j+1]])}
  E.forEach(e=>{var a=P(e[0][0],e[0][1]),b=P(e[1][0],e[1][1]);m.o.push(C(a[0],a[1],b[0],b[1],R))});var g=1+Math.floor(r()*Math.min(c,s+2)),G={};while(Object.keys(G).length<g)G[Math.floor(r()*c)]=1;m.gates=Object.keys(G).map(i=>{var a=P(+i,0);m.o.push(C(a[0],-4,a[0],a[1],R));return a[0]});var z=P(Math.floor(r()*c),q-1);m.o.push(C(z[0],z[1],z[0],H+4,R+1))},
 function(m,r,W,H,s){ // aneis
  var n=[1,1,2,3][s],R=4+r()*.8,i,j,cy=(H-14)/2+2,mr=Math.min(W/2-R-2,(H-18)/2-R-1),n2=s<2?1:n+1;for(j=0;j<(s<2?1:2);j++){var yy=s<2?cy:(H-14)*(j?.74:.27)+1,rr=s<2?mr:Math.min(W/2-R-2,(H-14)/4-R),k=Math.max(1,Math.floor(rr/(R*2+4)));for(i=0;i<k;i++)m.o.push(O(W/2,yy,rr-i*(R*2+3.4),R));var sp=2+Math.floor(r()*4),of=r()*6.28;for(i=0;i<sp;i++){var a=of+i/sp*6.283;m.o.push(C(W/2,yy,W/2+Math.cos(a)*rr,yy+Math.sin(a)*rr,R*.95))}m.o.push(C(W/2,yy,W/2,yy+.1,R*1.7))}
  if(s>1)m.o.push(C(W/2,H*.4,W/2,H*.62,R));m.o.push(C(W/2,cy,W/2,H+4,R+.6));var g=1+Math.floor(r()*(s+2));m.gates=[];for(i=0;i<g;i++){var x=W/2+((i+.5)/g-.5)*mr*1.5;m.gates.push(x);m.o.push(C(x,-4,x,s<2?cy:H*.27,R*.95))}},
 function(m,r,W,H,s){ // pracas e gargalos
  var n=[2,3,4,6][s]+Math.floor(r()*2),y0=2,h=(H-10)/n,i,px=W/2;for(i=0;i<n;i++){var hw=(W/2-3)*(.55+r()*.45),x=W/2+(r()-.5)*(W-2*hw-5),y=y0+h*(i+.45);m.o.push(r()<.5?B(x,y,hw,h*.27):C(x-hw*.6,y,x+hw*.6,y,h*.3));var ch=1+Math.floor(r()*(s+2));for(var j=0;j<ch;j++){var cx=x+((j+.5)/ch-.5)*hw*1.5;m.o.push(C(cx,y,cx+(r()-.5)*4,y+h+.5,4+r()*1.2))}if(hw>13&&r()<.6)m.h.push(C(x,y-h*.05,x,y+h*.05,Math.min(h*.13,4)))}
  m.o.push(C(W/2,H-13,W/2,H+4,6.5),C(3+5,H-14,W-8,H-14,4.4),C(W*.25,-4,W*.75,-4+.1,1));m.o.push(C(W/2,-4,W/2,y0+h*.5,7));m.gates=[W/2]},
 function(m,r,W,H,s){ // vales paralelos com travessias
  var k=[2,3,4,6][s]+(r()<.4?-1:0)+(s?0:Math.floor(r()*2)),R=Math.min(5.4,(W-6)/k/2-1.8),i,j,x=i=>(i+.5)/k*(W-4)+2;m.gates=[];for(i=0;i<k;i++){var w=(r()-.5)*2;m.gates.push(x(i));line(m.o,[[x(i),-4],[x(i)+w,H*.3],[x(i)-w,H*.6],[x(i),H-15]],R);var c=[1,1,2,4][s];if(i+1<k)for(j=0;j<c;j++)if(r()<.8){var y=12+(H-34)*(j+r())/c;m.o.push(C(x(i),y,x(i+1),y+(r()-.5)*8,3.9))}}m.o.push(C(x(0),H-14,x(k-1),H-14,5),C(W/2,H-14,W/2,H+4,7))},
 function(m,r,W,H,s){ // delta: varios rios juntando
  var k=[3,4,6,8][s]-Math.floor(r()*2),R=4.1+r(),L=[],i;m.gates=[];for(i=0;i<k;i++){var x=(i+.5)/k*(W-6)+3;x=Math.max(6,Math.min(W-6,x));L.push([x,-4]);m.gates.push(x)}var lv=Math.ceil(Math.log2(k)),y=-4,dh=(H-14)/lv,t=0;while(L.length>1&&t++<9){y+=dh;var N=[];for(i=0;i<L.length;i++){if(i+1<L.length&&(L.length-i)%2===0||i+1<L.length&&r()<.5){var a=L[i],b=L[i+1],c=[(a[0]+b[0])/2+(r()-.5)*7,Math.min(H-13,y)];[a,b].forEach(q=>line(m.o,[q,[q[0]+(r()-.5)*4,(q[1]+c[1])/2],c],R));N.push(c);i++}else{c=[L[i][0]+(r()-.5)*5,Math.min(H-13,y)];m.o.push(C(L[i][0],L[i][1],c[0],c[1],R));N.push(c)}}L=N}while(L.length>1){m.o.push(C(L[0][0],L[0][1],L[1][0],L[1][1],R));L.shift()}m.o.push(C(L[0][0],L[0][1],W/2,H-9,R+.5),C(W/2,H-9,W/2,H+4,R+2))},
 function(m,r,W,H,s){ // fortaleza de salas
  var c=[2,2,3,4][s],q=[3,3,4,6][s],i,j,w=(W-4)/c,h=(H-8)/q,X=i=>2+w*(i+.5),Y=j=>3+h*(j+.5);m.gates=[];for(j=0;j<q;j++)for(i=0;i<c;i++){m.o.push(B(X(i),Y(j),w/2-1.7,h/2-1.7));if(w>17&&r()<.5)m.h.push(B(X(i)+(r()-.5)*3,Y(j),1.6+r()*1.6,1.6+r()*1.6));if(i+1<c&&r()<.8){var y=Y(j)+(r()-.5)*(h-13);m.o.push(C(X(i),y,X(i+1),y,3.6))}}
  for(j=0;j+1<q;j++){var ok=0;for(i=0;i<c;i++)if(r()<.62||(i===c-1&&!ok)){ok=1;var x=X(i)+(r()-.5)*(w-13);m.o.push(C(x,Y(j),x,Y(j+1),3.7))}}for(j=0;j<q;j++)m.o.push(C(X(0),Y(j),X(c-1),Y(j),3.5));
  for(i=0;i<c;i++)if(r()<.6||!i){m.gates.push(X(i));m.o.push(C(X(i),-4,X(i),Y(0),4.2))}i=Math.floor(r()*c);m.o.push(C(X(i),Y(q-1),X(i),H+4,6))},
 function(m,r,W,H,s){ // trincheiras em diagonal
  var n=[3,4,6,9][s]+Math.floor(r()*2),R=4+r()*.8,i,h=(H-16)/n,f=r()<.5,g=1+Math.floor(r()*(s+1));m.gates=[];for(i=0;i<n;i++){var y=5+h*i,a=(i%2===0)!==f;m.o.push(C(a?R+3:W-R-3,y,a?W-R-3:R+3,y+h,R));if(r()<.55)m.o.push(C(W*(.25+r()*.5),y+h*.2,W*(.25+r()*.5),y+h*1.6>H-9?H-10:y+h*1.6,R*.9))}for(i=0;i<g;i++){var x=R+3+(W-2*R-6)*(g===1?(f?1:0):i/(g-1));m.gates.push(x);m.o.push(C(x,-4,x,5+h*(((x<W/2)!==f)?0:1),R))}m.o.push(C(R+3,H-11,W-R-3,H-11,4),C(W/2,H-11,W/2,H+4,6.5))}];
var N1=['do Corvo','da Bruxa','do Rei Morto','da Lua','do Trovão','das Cinzas','do Lobo','da Coroa','do Sino','das Almas','do Dragão','da Névoa','do Machado','da Rainha','do Ferreiro','das Correntes','do Gigante','da Serpente','do Eclipse','da Sol','do Carrasco','das Pedras','do Bardo','da Aranha','do Exílio','dos Sete Reis','da Geada','do Veneno','das Tochas','do Moinho'];
function map(id){id=((id%TOTAL)+TOTAL)%TOTAL;var s=sizeOf(id),z=SZ[s],f=(id*7+Math.floor(id/20)*3)%FAM.length,m={id:id,s:s,W:z.w,H:z.h,sp:z.sp,mul:z.mul,o:[],h:[],gates:null,f:f};GEN[f](m,rng(id*31+17+(id===338?4001:0)),z.w,z.h,s);if(id%2&&m.gates){var W=z.w,fx=a=>{a[1]=W-a[1];if(a[0]===0)a[3]=W-a[3]};m.o.forEach(fx);m.h.forEach(fx);m.gates=m.gates.map(x=>W-x)}m.n=FAM[f]+' '+N1[(id*13+f*5)%N1.length];return m}
function sd(s,x,y){if(s[0]===1){var a=Math.abs(x-s[1])-s[3],b=Math.abs(y-s[2])-s[4];return Math.min(Math.max(a,b),0)+Math.hypot(Math.max(a,0),Math.max(b,0))}if(s[0]===2)return Math.abs(Math.hypot(x-s[1],y-s[2])-s[3])-s[4];
 var dx=s[3]-s[1],dy=s[4]-s[2],t=((x-s[1])*dx+(y-s[2])*dy)/(dx*dx+dy*dy||1);t=t<0?0:t>1?1:t;return Math.hypot(x-s[1]-dx*t,y-s[2]-dy*t)-s[5]}
// distancia ate a parede numa grade de meia unidade (so mexe onde cada forma alcanca)
function raster(m){var W=m.W*2,H=m.H*2,D=new Float32Array(W*H).fill(3);function each(s,fn){var r=s[0]===1?0:s[0]===2?s[3]+s[4]:s[5],a,b,c,d;if(s[0]===1){a=s[1]-s[3];b=s[1]+s[3];c=s[2]-s[4];d=s[2]+s[4]}else if(s[0]===2){a=s[1]-r;b=s[1]+r;c=s[2]-r;d=s[2]+r}else{a=Math.min(s[1],s[3])-r;b=Math.max(s[1],s[3])+r;c=Math.min(s[2],s[4])-r;d=Math.max(s[2],s[4])+r}
  a=Math.max(0,(a-3)*2|0);b=Math.min(W-1,(b+3)*2|0);c=Math.max(0,(c-3)*2|0);d=Math.min(H-1,(d+3)*2|0);for(var y=c;y<=d;y++)for(var x=a;x<=b;x++)fn(y*W+x,sd(s,(x+.5)/2,(y+.5)/2))}
 m.o.forEach(s=>each(s,(i,v)=>{if(v<D[i])D[i]=v}));m.h.forEach(s=>each(s,(i,v)=>{if(-v>D[i])D[i]=-v}));for(var y=0;y<H;y++)for(var x=0;x<W;x++){var e=Math.max(.8-(x+.5)/2,(x+.5)/2-m.W+.8);if(e>D[y*W+x])D[y*W+x]=e}return D}
var L=[[],[],[],[]];for(var i=0;i<TOTAL;i++)L[sizeOf(i)].push(i);
function forPhase(zone,l){var s=l<3?0:l%10===0?3:l%5===0?2:l<6?(l%2):[0,1,1,2][(l*7+zone)%4],a=L[s];return a[(l*37+zone*101+(l*l%11)*17)%a.length]}
var TH=['Deserto','Pedreira','Floresta','Calabouço','Gelo','Vulcão','Pântano','Ruínas'],ZT=[[0,1,7],[6,2],[1,0,5],[4,1],[5,1,3],[2,6,3],[0,7]];
function theme(id,z,l){var a=ZT[z]||[0],k=(id*13+l*5+z)%10;return k<6?a[k%a.length]:(id*7+l*3)%TH.length}
R.MAPS={TH,theme,TOTAL,SZ,FAM,map,raster,sizeOf,forPhase,bySize:L};
})(typeof window!=='undefined'?window:globalThis);
