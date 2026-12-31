// ---------------------------------------------------------------------------
// ROSTO: desenha olhos, sobrancelha e boca em pixel fino (3 por cubinho) colados na frente da cabeca.
// m.face = {n:'head', x,y,w,h: area na frente da cabeca (unidades do osso), z: so cola em quem passa dessa altura,
//   mats:['pele'] quais materiais recebem o desenho,
//   o: estilo do olho  anime | heroi | mau | bola | caveira | gato | ponto | visor | nada
//   ex,ey distancia do meio e altura do centro do olho; ew,eh largura e altura do olho
//   c cor da iris (ou do brilho); cl cor dos cilios; sb cor da sobrancelha (0 = sem)
//   b: boca  sorriso | seria | brava | presas | bico | nada;  my altura, mw largura; cb cor
//   blush: 1 ou cor;  mad: 1 = sempre zangado}
// Quadros: 0 normal, 1 pisca, 2 ataque, 3 dor, 4 feliz, 5 apagado
// ---------------------------------------------------------------------------
(function(R){'use strict';
var G=R.RIG,abs=Math.abs,sqrt=Math.sqrt,sin=Math.sin,max=Math.max,min=Math.min,NE=6,PL=1<<24,LZ=4<<24,TAM={anime:[.3,.36],heroi:[.22,.24],mau:[.25,.17],bola:[.26,.28],caveira:[.13,.13],gato:[.24,.24],ponto:[.1,.16],visor:[.5,.12]};
function prep(F){if(F.K)return F.K;var o=F.o||'heroi',T=TAM[o]||TAM.heroi,c=G.hex(F.c!=null?F.c:'#5a3a2a'),K={o:o,x:F.x||0,ex:F.ex!=null?F.ex:.19,ey:F.ey!=null?F.ey:F.y,a:(F.ew||T[0])/2,b:(F.eh||T[1])/2,c:c,c0:G.mul(c,.30),c1:G.mul(c,.62),c3:G.mix(c,0xffffff,.42),c4:G.mix(c,0xffffff,.78),cl:G.hex(F.cl!=null?F.cl:'#2a1614'),sb:F.sb===0?0:G.hex(F.sb!=null?F.sb:F.cl!=null?F.cl:'#3a241c')||1,my:F.my!=null?F.my:(F.ey!=null?F.ey:F.y)-.21,mw:(F.mw||.16)/2,bo:F.b||'sorriso',cb:G.hex(F.cb||'#7d2f2c'),bl:F.blush?G.hex(F.blush===1?'#f29a8c':F.blush):0,mad:F.mad?1:0};return F.K=K}
var seg=(x,y,ax,ay,bx,by,r)=>{var dx=bx-ax,dy=by-ay,t=max(0,min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy)));x-=ax+dx*t;y-=ay+dy*t;return x*x+y*y<r*r};
// u,v de -1 a 1 dentro do olho; u cresce pra fora do rosto
function olho(K,u,v,e,s){var o=K.o,q=K.b/K.a;
 if(o==='visor'){if(abs(u)<1&&abs(v)<1)return LZ|(e===1?K.c1:abs(v)<.4&&u*s>-.6&&u*s<.1?K.c4:K.c);return 0}
 if(o==='caveira'){var r=u*u+v*v;if(e===5)return 0;if(e===1)return abs(v)<.3&&abs(u)<1?LZ|K.c1:0;var k=e===2?1.3:1;return r<.28*k?LZ|K.c4:r<.9*k?LZ|K.c:0}
 if(e===5){return seg(u,v*q,-.75,-.6,.75,.6,.2)||seg(u,v*q,-.75,.6,.75,-.6,.2)?PL|K.cl:0}
 if(e===4){var y=v-.25+u*u*.95;return abs(u)<1.02&&abs(y)<.2/max(.6,q)?PL|K.cl:0}
 if(e===1){y=v+.42-u*u*.5;return abs(u)<1.08&&abs(y)<.17/max(.6,q)?PL|K.cl:0}
 if(e===3)return seg(u,v*q,-.8,0,.8,.55*q,.19)||seg(u,v*q,-.8,0,.8,-.55*q,.19)?PL|K.cl:0;
 var rv=(e===2||K.mad)?1:0;
 if(o==='mau'){var tp=.62+u*.42-u*u*.35,bt=-.72+u*.2+u*u*.7;if(abs(u)>1.05)return 0;if(v<tp&&v>bt){var d=min(tp-v,v-bt);return d>.42&&abs(u)<.55?LZ|K.c4:d>.13?LZ|K.c:LZ|K.c1}return v<tp+.24&&v>bt-.18?PL|K.c0:0}
 if(o==='ponto'){return u*u+v*v<1?(u*s<.1&&v>.25&&u*s>-.6&&v<.75?PL|0xffffff:PL|K.cl):0}
 if(o==='bola'){r=u*u+v*v;if(r>1)return 0;if(rv&&v>.55+u*.55)return PL|K.cl;if(r>.82)return PL|K.cl;var px=u+.12*0,pr=u*u+(v+.03)*(v+.03);if((u*s+.25)*(u*s+.25)+(v-.32)*(v-.32)<.045)return PL|0xffffff;return pr<.1?PL|0x140c12:pr<.34?PL|(v>0?K.c1:K.c):PL|0xfff6e6}
 if(o==='gato'){tp=.8-u*u*.75+(rv?u*.3-.12:u*.14);bt=-.8+u*u*.7;if(abs(u)>1.05)return 0;if(v>tp||v<bt)return v<tp+.24&&v>bt-.1?PL|K.cl:0;if((u*s+.3)*(u*s+.3)+(v-.3)*(v-.3)<.04)return LZ|0xffffff;return abs(u)<.16&&abs(v)<.72?PL|0x120a10:LZ|(v>.2?K.c1:v>-.3?K.c:K.c3)}
 // anime e heroi
 var an=o==='anime',top=(an?.92:.78)-u*u*(an?.5:.6)+(rv?u*.34-.26:u*.06),bot=(an?-.92:-.8)+u*u*(an?.42:.5),gr=an?.30:.32;
 if(abs(u)>1.14)return 0;
 if(v>top)return v<top+gr+(u>.45?(u-.45)*.35:0)&&u>-1.02?PL|K.cl:0;
 if(u>.93&&v>.05&&v<top)return PL|K.cl;
 if(v<bot)return an&&v>bot-.13&&abs(u)<.6?PL|K.c0:0;if(abs(u)>1)return 0;
 var iu=(u-.03)/(an?.66:.56),iv=(v+.04)/(an?.93:.84);r=iu*iu+iv*iv;
 var hu=u*s;if(an&&(hu+.26)*(hu+.26)*1.1+(v-.36)*(v-.36)<.062)return PL|0xffffff;if(!an&&(hu+.2)*(hu+.2)+(v-.32)*(v-.32)<.06)return PL|0xffffff;if(an&&(hu-.27)*(hu-.27)+(v+.44)*(v+.44)*.8<.02)return PL|K.c4;
 if(r<1){if(r>.76)return PL|K.c0;var pu=iu/.42,pv=(iv-.02)/.5;if(pu*pu+pv*pv<1)return PL|(an?K.c0:0x120c12);return PL|(v>.34?K.c0:v>.06?K.c1:v>-.34?K.c:K.c3)}
 return v>top-.24?PL|0xb9b4cc:PL|0xfbfaff}
function sobr(K,u,v,e){var t=e===2||K.mad?.62:e===3?-.42:e===4?-.12:-.1,b=1.52+(e===4?.3:0)+(e===2?-.12:0)-(e===1?.12:0),y=v-(b+u*t*-1*-1-u*u*.16);return abs(u)<1.05&&abs(y)<.19-(u>0?u*.07:0)?PL|K.sb:0}
function boca(K,x,y,e){var w=K.mw,b=K.bo,u=x/w,l=.016;if(b==='nada')return 0;
 if(e===2){var h=b==='presas'?w*1.15:w*1.05,v=(y+h*.35)/h;if(b==='bico'){return u*u+v*v<.5?PL|0x5a1c22:0}if(u*u+v*v<1.0){if(v>.34&&abs(u)<.82)return PL|0xffffff;if(b==='presas'&&(abs(abs(u)-.55)<.17&&v>-.1))return PL|0xffffff;if(b==='presas'&&abs(abs(u)-.42)<.14&&v<-.42)return PL|0xffffff;return PL|(v<-.38?0xe0706a:0x5a161e)}return u*u+v*v<1.35?PL|K.cb:0}
 if(e===3){v=y/(w*.42);if(abs(u)<1&&abs(v)<1)return PL|(abs(v)<.16||abs(((u*2.5)%1+1)%1-.5)>.4?K.cb:0xffffff);return abs(u)<1.14&&abs(v)<1.4?PL|K.cb:0}
 if(e===4){h=w*1.0;v=y/h;return abs(u)<1&&v<.22&&v>-.95+u*u*.95?PL|(v>-.05?0xffffff:v<-.5?0xf08a80:0x7a2028):0}
 if(e===5){return abs(u)<.8&&abs(y-sin(u*5)*.012)<l?PL|K.cb:0}
 if(b==='seria')return abs(u)<.8&&abs(y)<l?PL|K.cb:0;
 if(b==='brava')return abs(u)<1&&abs(y+u*u*w*.42)<l?PL|K.cb:0;
 if(b==='presas'){if(abs(abs(u)-.62)<.15&&y<0&&y>-w*.62)return PL|0xfff8ea;return abs(u)<1.1&&abs(y)<l*1.2?PL|K.cb:0}
 if(b==='bico')return u*u+(y/w)*(y/w)<.14?PL|K.cb:0;
 return abs(u)<1&&abs(y-(u*u-.6)*w*.42)<l?PL|K.cb:0}
function cor(F,K,x,y,e){var s=x<0?-1:1,ax=abs(x),r=0;if(K.o==='visor'){if(r=olho(K,x/K.a,(y-K.ey)/K.b,e,1))return r}else if(K.o!=='nada'){var u=(ax-K.ex)/K.a,v=(y-K.ey)/K.b;if(r=olho(K,u,v,e,s))return r;if(K.sb&&F.sb!==0&&(r=sobr(K,u,v*(K.b/K.a)/(K.b/K.a),e)))return r}
 if(r=boca(K,x,y-K.my,e))return r;
 if(K.bl){u=(ax-K.ex-.045)/.075;v=(y-K.ey+K.b+.045)/.032;if(u*u+v*v<1)return PL|K.bl}
 return 0}
// devolve um inteiro por pixel: material<<24|cor, 0 = pele a mostra. linha 0 = embaixo
function pinta(F,W,H,e,X0,Y0,px){var K=prep(F),D=new Uint32Array(W*H),o=[-.31,0,.31],q=[],n=[],f3=NE;if(F.pinta){for(var j=0;j<H;j++)for(var i=0;i<W;i++){var c=F.pinta(X0+(i+.5)*px-K.x,Y0+(j+.5)*px,e);if(c)D[j*W+i]=typeof c==='object'?(c[1]<<24|G.hex(c[0])):PL|G.hex(c)}}
 for(j=0;j<H;j++)for(i=0;i<W;i++){var m=0,mx=0;q.length=n.length=0;for(var a=0;a<3;a++)for(var b=0;b<3;b++){c=cor(F,K,X0+(i+.5+o[a])*px-K.x,Y0+(j+.5+o[b])*px,e);var k=q.indexOf(c);if(k<0){k=q.length;q.push(c);n.push(0)}if(++n[k]>mx){mx=n[k];m=c}}if(m)D[j*W+i]=m}
 return D}
R.ROSTO={NE,pinta,TAM,EX:{normal:0,pisca:1,ataque:2,dor:3,feliz:4,apagado:5}};
})(typeof window!=='undefined'?window:globalThis);
