// ---------------------------------------------------------------------------
// EFEITOS 14: um lote so de quadrados com um shader que desenha tudo em pixel fino.
//
// EFX.pe(tipo,x,y,alt,larg,altura,giro,c,d,alfa,f,semente,p,prof)   em pe, virado pra camera
// EFX.chao(tipo,x,y,larg,fundo,giro,c,d,alfa,f,semente,p)           deitado no chao, embaixo dos bonecos
// EFX.fita(tipo,x,y,alt,x2,y2,alt2,meiaLarg,c,d,alfa,f,semente,p)   entre dois pontos
// EFX.plano(tipo,x,y,alt,ang,rx,ry,tomba,c,d,alfa,f,semente,p)      corte: plano que aponta pra ang
//   x,y = lugar no mapa (o mesmo da simulacao), alt = altura do chao, f = 0 a 1 do tempo de vida,
//   c,d = cores do elemento, prof = quanto vem pra frente na ordem de desenho (.5 = na frente do boneco).
// EFX.sk / s1 / mg / fx / proj / obj = receitas prontas usadas pelo game.js.
//
// RASTRO.ponto(id,x,y,z,cor,larg,bx,by,bz) = um ponto da ponta da arma por quadro.
//   x,y,z do jeito que b.pos(osso,...) devolve; bx,by,bz (opcional) = outro lado da lamina (perto da mao).
//   Some sozinho em ~.12 s. Chame so durante o golpe. RASTRO.desenha() roda uma vez por quadro no draw().
// ---------------------------------------------------------------------------
(function(R){'use strict';
var TIPOS='corte estocada estrela anel runa pilar feixe raio chama fumaca explosao escudo gelo espinho cristal poca folha nota vento portal cruz brilho4 gota cubo luz seta rastro caveira racha som cometa mira pedra pena moeda flecha bomba raios teia foguete garra coracao bolt onda aro'.split(' '),TP={},CAP=700,ST=13,TAU=6.28318;
TIPOS.forEach((n,i)=>TP[n]=i);
// quanto cada um acende no brilho, e o minimo de cubinhos
var EMT={fumaca:0,folha:.05,pedra:0,pena:.05,flecha:0,bomba:0,racha:.5,teia:.15,moeda:.4,poca:.35,espinho:.15,caveira:.35,gelo:.4,foguete:.2,escudo:.3,runa:.32,mira:.35,cristal:.3,gota:.35,luz:.6,garra:.5,portal:.6,anel:.55,raio:.6,feixe:.7,corte:.7,estocada:.6,estrela:.8,nota:.4,cruz:.45,som:.5,vento:.3,aro:.12,explosao:.5,chama:.6,onda:.3,coracao:.4,bolt:.6,seta:.5,cometa:.8,raios:.6,pilar:.6},MIN={nota:13,caveira:13,flecha:7,bomba:11,cubo:3,folha:9,pena:9,moeda:9,cristal:9,gota:7,brilho4:7,pedra:7,cruz:7},EM=new Float32Array(48),MN=new Float32Array(48);
TIPOS.forEach((n,i)=>{EM[i]=EMT[n]==null?1:EMT[n];MN[i]=MIN[n]||9});
var FS='varying vec2 T;varying vec4 C,D,K;varying vec2 N;uniform float Tp,Em,Pp,Lx;uniform vec4 Fg;'
+'float h1(float n){return fract(sin(n*127.1)*43758.5453);}float h2(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}'
+'float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+1.),f.x),f.y);}'
+'float pol(vec2 q,float n,float a){float k=6.28318/n,b=mod(atan(q.y,q.x)+a,k)-k*.5;return length(q)*cos(b)/cos(k*.5);}'
+'float zg(float x,float S,float s){float k=(x*.5+.5)*S,c=floor(k);return(mix(h1(c+s),h1(c+1.+s),fract(k))*1.5-.75)*(1.-pow(abs(x),8.));}'
+'void main(){vec2 id=floor((T*.5+.5)*N),q=(id+.5)/N*2.-1.,px=2./N;float t=floor(K.x+.5),f=clamp(K.y,0.,1.),s=K.z,p=K.w,i=1.-f,r=length(q),an=atan(q.y,q.x),v=-1.,al=1.,ad=0.,n,ts=floor(Tp*18.)/18.;vec3 o=vec3(-1.);'
+'if(t<10.5){if(t<5.5){'
// 0 corte: meia-lua, fio branco, rasgo por dentro e fagulha
+'if(t<.5){float sw=1.-pow(1.-min(1.,f*2.6),2.),A=p>0.?p:1.3,u=an/A*.5+.5;if(r>.9){float ca=floor(an*9.+s),z=h1(ca),rr=.9+.1*fract(z*7.+f*3.);if(z>.6&&u>0.&&u<sw+.02&&abs(r-rr)<px.x*.7&&f<.7)v=.9;}else if(u>0.&&u<sw){float ca=clamp((u-(sw-1.05))/1.05,0.,1.)*(1.-smoothstep(.35,1.,f)),g=(A>2.?.62:.66)*pow(ca,.7)*sin(min(1.,u)*2.9+.12),e=(.89-r)/max(.001,g);n=nz(vec2(u*16.-ts*7.+s,r*14.));if(e>0.&&e<.3+n*.8){v=1.05-e*.95;al=1.-e*.4;ad=.25*e;}}}'
// 1 estocada: ponta de lanca feita de luz
+'else if(t<1.5){float h=mix(-.2,1.,1.-pow(1.-min(1.,f*3.4),2.)),l=(q.x+1.)/(h+1.);if(l<1.){float w=(l<.8?pow(l/.8,1.3)*.62:.98*(1.-(l-.8)/.2))*(1.-f*f*.9);n=nz(vec2(q.x*8.-ts*12.+s,q.y*4.+s));if(abs(q.y)<w&&n<l+.55-f*.7)v=1.-abs(q.y)/w*.75;}}'
// 2 estrela de impacto
+'else if(t<2.5){float P=p>0.?p:5.,k=an*P/6.28318+s,c=abs(fract(k)-.5)*2.,L=.6+.4*h1(mod(floor(k),P)+floor(s*31.)),R=mix(.2,L,pow(1.-c,3.2))*min(1.,.55+f*6.)*(1.-smoothstep(.25,1.,f));if(r<R)v=1.05-r/R*.8;}'
// 3 anel de choque
+'else if(t<3.5){float R=mix(.18,.92,1.-pow(i,2.6)),W=mix(min(.24,px.x*5.),.02,f)+px.x*.6,d=R-r;n=nz(q*5.+s-ts*.6);float e=d>0.?d/(W*1.7):-d/(W*.5);if(e<1.&&e<1.15-f*n*1.5){v=.92-e*.75;ad=.2+.3*e;al=(.88-smoothstep(.55,1.,f)*.6)*(1.-e*.4);}}'
// 4 runa girando
+'else if(t<4.5){float P=max(3.,floor(abs(p)+.5)),ra=ts*.7*(p<0.?-1.:1.)+s,c=cos(ra),z=sin(ra),w=max(px.x*.62,.011),l;vec2 g=mat2(c,-z,z,c)*q;l=min(abs(r-.95),abs(r-.77));l=min(l,abs(r-.2));float cs=cos(3.14159/P);l=min(l,abs(pol(g,P,0.)-.77)*cs);l=min(l,abs(pol(g,P,3.14159/P)-.77)*cs);if(l<w)v=.55;else if(N.x>44.&&r>.8&&r<.92){float G=P*5.,k=(atan(g.y,g.x)/6.28318+.5)*G,cc=floor(k);vec2 m=floor(vec2(fract(k)*4.,(r-.8)/.12*3.));if(m.x<3.&&h2(m+cc*3.7+floor(s*9.))>.45)v=.74;}else if(r<.95){v=.4;al=.06;}ad=.2;al*=.85*min(1.,f*7.)*min(1.,i*6.);if(fract(an/6.28318+.25)>f*6.)v=-1.;}'
// 5 pilar de luz
+'else{float h=q.y*.5+.5,w=min(1.,f*8.)*min(1.,i*2.4)*.85;n=nz(vec2(id.x*.6+s*9.,id.y*.09-ts*7.));float e=abs(q.x)/max(w,.001);if(e<1.){float k=(1.-e)*.85+n*.5;if(k*(1.2-h)>.3){v=clamp(k,.25,1.);al=(.3+.6*(1.-e))*(1.-h*h*.8);ad=.6;}}}'
+'}else if(t<6.5){float w=min(1.,f*9.)*min(1.,i*5.),x=(q.x*.5+.5)*p;n=nz(vec2(x*1.3-ts*16.,q.y*2.+s));float e=abs(q.y)/max(.001,w*(.6+.4*n)*min(1.,(1.-abs(q.x))*p*.7+.25));if(e<1.){v=.98-e*.8+(nz(vec2(x*3.-ts*22.,q.y*4.))-.5)*.3;al=e>.75?.7:1.;ad=.15;}}'
// 7 raio com galhos
+'else if(t<7.5){float sd=s+floor(Tp*17.+s)*3.7,S=max(3.,floor(p*.55)),w=px.y*(.55+i*.55),d=abs(q.y-zg(q.x,S,sd));for(int b=0;b<3;b++){float B=float(b),x0=h1(B+sd+9.)*1.4-.8,l=.3+.3*h1(B+sd+4.),u=(q.x-x0)/l;if(u>0.&&u<1.){float y=zg(x0,S,sd)+(h1(B+sd+2.)>.5?1.:-1.)*u*.75+(h1(floor(u*4.)+B+sd)-.5)*.3;d=min(d,abs(q.y-y)*1.5+u*px.y*1.2);}}if(d<w)v=1.;else if(d<w+px.y*1.1)v=.5;else if(d<w+px.y*2.2){v=.4;al=.28;ad=.6;}al*=(h1(sd)<.12?.35:1.)*(1.-smoothstep(.55,1.,f));}'
// 8 chama em camadas
+'else if(t<8.5){float h=q.y*.5+.5;n=nz(vec2(q.x*2.2+s*7.,q.y*2.2-ts*4.5))*.62+nz(vec2(q.x*5.+s,q.y*4.5-ts*8.))*.38;float e=min(1.,f*6.)*(1.-smoothstep(.55,1.,f)),k=e*1.1-h*1.02-abs(q.x+(n-.5)*h*.9)*(.95+h*.5)+(n-.5)*.8*(h+.25)-max(0.,.14-h)*2.4;if(k>0.)v=.12+k*1.25;}'
// 9 fumaca em bolotas
+'else if(t<9.5){float k=-1.,m;vec2 cb=vec2(0.);for(int b=0;b<6;b++){float B=float(b),a=B*1.2566+s*6.;vec2 c=b==5?vec2(0.):vec2(cos(a),sin(a))*(.36+.26*sqrt(f))*(.75+.4*h1(B+s));float w=(b==5?.42:.27+.16*h1(B+s+3.))*(1.-f*.2);m=1.-length(q-c)/w;if(m>k){k=m;cb=(q-c)/w;}}n=nz(q*3.+s*3.);if(k>0.&&n>f*1.35-.45){float l=dot(cb,vec2(-.4,.85));o=l>.42?mix(C.rgb,vec3(1.),.28):l<-.5&&q.y<.1?C.rgb*.74:C.rgb;al=.9;}}'
// 10 explosao em fases
+'else{n=nz(q*3.2+vec2(s,s*2.-ts*1.5))*.65+nz(q*7.+s-ts)*.35;float R=.3+.62*(1.-pow(i,3.)),k=R-r+(n-.5)*.4;if(f<.1){float P=an*4./3.14159+s,st=.45+.5*step(.5,h1(floor(P)));if(r<st*(1.-abs(fract(P)-.5)*1.1))v=1.1-r*.5;}else if(k>0.&&n>f*1.2-.42+max(0.,1.-r/R*1.25)*smoothstep(.12,.5,f)*.75){v=.15+(1.-f*1.15)*.75+k*.55-r*.35;float z=smoothstep(.45,.8,f+(n-.5)*.5);o=v<.24?C.rgb*.45:v<.5?C.rgb:v<.8?mix(C.rgb,D.rgb,.7):D.rgb;o=mix(o,vec3(.3,.26,.28)*(.75+k*.9),z);}}'
+'}else if(t<20.5){if(t<14.5){'
// 11 escudo de favos
+'if(t<11.5){float w=max(0.,1.-abs(q.y-(f*3.2-1.3))*2.2);vec2 g=q*(3.4+r),a=mod(g,vec2(1.,1.732))-vec2(.5,.866),b=mod(g-vec2(.5,.866),vec2(1.,1.732))-vec2(.5,.866),m=dot(a,a)<dot(b,b)?a:b;float h=max(abs(m.x),dot(abs(m),vec2(.5,.866)));if(r<.97){float rim=smoothstep(.7,.97,r);if(r>.97-px.x*1.5)v=.9;else if(h>.5-px.x*1.9){v=.62;al=.12+.55*rim+.6*w;}else{v=.5;al=.05+.22*rim+.25*w;}ad=.45;al*=min(1.,f*9.)*min(1.,i*4.);}}'
// 12 casca de gelo
+'else if(t<12.5){float h=q.y*.5+.5,g=min(1.,f*7.);for(int b=0;b<5;b++){float B=float(b),x0=(B<2.5?-1.:1.)*(B<.5?.0:B<1.5?.62:B<2.5?.34:B<3.5?.34:.62)*.95,H=(B<.5?1.:B<1.5?.55:B<2.5?.8:B<3.5?.74:.5)*(.9+.1*h1(B+s))*g,x=(q.x-x0*(.75+h*.4))/.3,w=h>H-.2?(H-h)/.2:1.;if(h<H&&abs(x)<w){bool e=abs(x)>w-px.x*4.||h>H-.05;v=e?.98:x<-.15?.8:x<.4?.52:.4;al=e?.95:.55;if(f>.8&&h2(floor(q*5.)+s)<(f-.78)*5.)v=-1.;}}}'
// 13 espinhos subindo
+'else if(t<13.5){float P=p>0.?p:5.,k=(q.x*.5+.5)*P,h=q.y*.5+.5,c=floor(k),e=(c+.5)/P-.5,H=(.6+.4*h1(c+s*5.))*(1.-.75*abs(e))*clamp(f*10.-h1(c+s)*.9,0.,1.)*(1.-smoothstep(.78,1.,f)),z=fract(k)-.5-(h-.2)*e*.9,w=.5*(1.-h/max(H,.001));if(h<H&&abs(z)<w){v=z<-.04?.6:.42;if(abs(z)>w-px.x*P*.32)v=.1;if(h>H*.72)v+=.3;}}'
// 14 cristal
+'else{float w=.72*(q.y>.3?(1.-q.y)/.7:q.y<-.55?(q.y+1.)/.45:1.),x=q.x/max(w,.001);if(abs(x)<1.){v=x<-.35?.95:x<.3?.62:.4;if(abs(q.x)>w-px.x*.9)v=x<0.?.7:.12;if(f>.8&&h2(id+s)<(f-.8)*5.)v=-1.;}}'
+'}else if(t<15.5){float g=min(1.,f*6.)*(1.-smoothstep(.82,1.,f)),k=g*.86-r+(nz(q*2.2+s*9.)-.5)*.42;if(k>0.){v=k<px.x*1.4?.08:k<.14?.38:.5;al=.8;vec2 b=floor(q*4.),z=fract(q*4.)-.5;float m=h2(b+floor(s*17.)),ph=fract(ts*.9*(.6+m)+m*7.),br=.42*ph,bd=length(z);if(m>.5&&k>.1&&bd<br){v=bd>br-px.x*3.?.95:.62;if(ph>.86)v=-1.;}}}'
+'else if(t<16.5){float w=.5*sqrt(max(0.,1.-q.x*q.x))*(1.-q.x*.3);if(abs(q.y)<w)v=abs(q.y)<px.y*.55?.95:abs(q.y)>w-px.y*.9?.1:q.y>0.?.68:.4;}'
+'else if(t<17.5){vec2 a=(q-vec2(-.34,-.62))/vec2(.42,.33);bool h=dot(a,a)<1.,m=q.x>-.06&&q.x<.12&&q.y>-.6&&q.y<.95,b=q.x>=.0&&q.x<.72&&q.y<.95-(q.x)*.75&&q.y>.5-(q.x)*.85;if(h||m||b){v=.55;if(h&&a.x<-.1&&a.y>.1||b&&q.y>.8-q.x*.75)v=1.;if(h&&a.y<-.45)v=.35;}}'
// 18 vento
+'else if(t<18.5){float S=p<0.?-1.:1.;for(int b=0;b<4;b++){float B=float(b),u=fract((S*an-ts*(7.+B*1.5)+B*4.4+s)/6.28318),l=.3+.22*h1(B+s),R=.95-.2*B-(1.-u/l)*.2;if(u<l&&abs(r-R)<px.x*.4+.05*u/l){v=.42+u/l*.58;al=.35+.65*u/l;}}al*=min(1.,f*6.)*min(1.,i*3.);ad=.3;}'
// 19 portal que engole
+'else if(t<19.5){float g=min(1.,f*6.)*min(1.,i*6.);r/=max(g,.01);float a=an+1.7/(r+.25)+ts*(p<0.?-3.:3.);n=nz(vec2(cos(a),sin(a))*r*3.4+s);if(r<.4)o=C.rgb*.07;else if(r<.4+px.x*2.)v=.98;else if(r<1.&&n>(r-.4)*1.35+.08){v=(1.05-r)*1.5*n+.12;al=(.95-r*.45)*(.55+.45*step(.62,n));}}'
+'else{bool b=abs(q.x)<.3&&abs(q.y)<.9||abs(q.y)<.3&&abs(q.x)<.9,c=abs(q.x)<.3-px.x&&abs(q.y)<.9-px.y||abs(q.y)<.3-px.y&&abs(q.x)<.9-px.x;if(b)v=c?(q.x+q.y<.1?.62:.95):.08;al=min(1.,f*9.)*min(1.,i*3.5);}'
+'}else if(t<30.5){if(t<25.5){'
// 21 brilho de 4 pontas (p=5: estrela de 5)
+'if(t<21.5){float z=sin(min(1.,f)*3.1416);if(p>4.5){float k=abs(fract((an-1.5708)/1.25664+.5)-.5)*2.,R=mix(.95,.42,1.-k)*z;R=mix(.42,.95,pow(1.-k,1.3))*z;if(r<R)v=r>R-px.x*1.2?.12:q.y>-.05?.95:.6;}else{r/=max(z,.05);if(abs(q.x*q.y)/(z*z+.01)*14.<1.-r)v=1.1-r*.9;}}'
+'else if(t<22.5){float y=q.y+.35,w=y<0.?sqrt(max(0.,.3364-y*y)):.58*pow(max(0.,1.-y/1.25),.8);if(abs(q.x)<w)v=abs(q.x)>w-px.x*.9||y<-.44?.15:q.x<-.12&&y<.3&&y>-.2?.98:.5;}'
+'else if(t<23.5){v=q.y>.3?.95:q.x<0.?.6:.42;}'
+'else if(t<24.5){float k=pow(max(0.,1.-r),2.)+(mod(id.x+id.y,2.)-.5)*.08;k=floor(k*7.)/7.;if(k>0.){o=mix(C.rgb,D.rgb,k*.6);al=k*(1.-smoothstep(.3,1.,f));ad=1.;}}'
// 25 setas subindo
+'else{float u=fract((q.y+abs(q.x)*.75)*.95-ts*1.8);if(abs(q.x)<.82&&u<.42){v=u<.12?.15:u<.3?.6:.95;al=(1.-abs(q.y))*1.6*min(1.,f*8.)*min(1.,i*3.);}}'
// 26 rastro de arma
+'}else if(t<26.5){float u=q.x*.5+.5,y=q.y*.5+.5,m=1.-pow(u,.7)*.98;n=nz(vec2(q.x*5.-ts*9.+s,y*5.));if(y>m*(.65+n*.5)&&u>n*.25){v=y>.84?1.:.2+y*.62+(n-.5)*.3;al=(.1+.9*y*y)*(.35+.65*u);ad=.2;}}'
+'else if(t<27.5){vec2 a=q-vec2(0.,.18);bool h=dot(a*vec2(1.12,1.3),a*vec2(1.12,1.3))<.8||abs(q.x)<.5&&q.y>-.92&&q.y<0.;if(h){vec2 e=vec2(abs(q.x)-.4,q.y-.1);v=.92;if(q.y<-.25&&q.x>.0)v=.62;if(dot(e,e)<.062||abs(q.x)<.12&&q.y<-.18&&q.y>-.42||q.y<-.6&&fract(q.x*2.6)<.28)o=C.rgb*.12;}al=min(1.,f*8.)*min(1.,i*3.);}'
// 28 rachadura com brasa dentro
+'else if(t<28.5){float P=p>0.?p:7.,k=an*P/6.28318+s*3.,c=mod(floor(k),P),z=fract(k)-.5+(nz(vec2(r*6.,c*3.+s))-.5)*.75,R=(.6+.38*h1(c+s))*min(1.,f*8.),d=abs(z)*6.28318/P*r;if(r<R&&d<px.x*.5+.06*(1.-r/R)){o=C.rgb*.14;al=.8*min(1.,i*3.);if(d<px.x*.55&&f<.65){o=vec3(-1.);v=.9-f*.9;}}}'
// 29 ondas de som
+'else if(t<29.5){float w=.05*sin(an*8.+ts*20.);for(int b=0;b<3;b++){float g=clamp(f*1.5-float(b)*.24,0.,1.),R=.9*(1.-pow(1.-g,2.));if(g>0.&&g<1.&&abs(r+w-R)<px.x*(1.4-g*.7)){v=b==1?.95:.55;al=1.-g*g;}}ad=.2;}'
// 30 cometa: nucleo e cauda (p = largura/altura)
+'else{float hd=length(vec2((q.x-1.+.86/p)*p,q.y))/.82,u=clamp((q.x+1.)/(2.-.86/p),0.,1.);n=nz(vec2(q.x*p*1.5+ts*15.+s,q.y*2.6));float w=.74*pow(u,1.2)*(.55+.65*n);if(hd<1.)v=1.12-hd*hd*.85;else if(abs(q.y)<w&&n<u+.5){v=.2+.6*u*(1.-abs(q.y)/w)+.15*u;al=.45+.55*u;ad=.3;}}'
+'}else if(t<35.5){'
// 31 mira no chao
+'if(t<31.5){float R=.9*f;if(abs(r-.92)<px.x*.85&&fract(an*2.5465+ts*.7)<.62)v=.72;else if(abs(r-R)<px.x*.6)v=.9;else if(r<R){v=.5;al=.2;}else if(abs(q.x)<px.x*.7&&abs(q.y)>.72||abs(q.y)<px.y*.7&&abs(q.x)>.72)v=.72;al*=min(1.,f*9.);ad=.2;}'
+'else if(t<32.5){float R=.66+.3*h1(floor(an*1.12+s*5.)+floor(s*13.));if(r<R){float l=dot(q,vec2(-.5,.85));o=r>R-px.x*1.1?C.rgb*.4:l>.25?D.rgb:l>-.2?C.rgb:C.rgb*.68;}}'
+'else if(t<33.5){float w=.42*sqrt(max(0.,1.-q.x*q.x));if(q.x>-.55&&abs(q.y)<w&&fract(q.x*3.+abs(q.y)*2.)>.12||q.x<=-.5&&abs(q.y)<px.y*.6)v=abs(q.y)<px.y*.6?.5:q.y>0.?1.:.7;}'
+'else if(t<34.5){float c=max(.12,abs(cos(p))),x=q.x/c,R=length(vec2(x,q.y));if(R<.95)v=R>.95-px.x*1.4?.12:R>.62?.6:abs(x)<.18&&abs(q.y)<.4?.3:q.y-x>.1?1.:.75;}'
// 35 flecha (0), lanca (1), virote (2). +4 = cravada, sem a ponta
+'else{float k=p>3.5?p-4.:p,a=abs(q.y),L=k>.5&&k<1.5?.62:.5;if(q.x>L){if(p<3.5&&a<(1.-q.x)/(1.-L)*.95)v=q.y>0.?1.:.72;}else if(a<(k>1.5?.3:.2))o=q.y>0.?C.rgb*1.25:C.rgb*.75;else if(k<.5&&q.x<-.62&&a<.85&&q.x+a*.22>-.98&&q.x+a*.22<-.6)o=vec3(.95,.38,.26)*(q.y>0.?1.1:.8);else if(k>.5&&k<1.5&&q.x>.5&&a<.42)o=vec3(.95,.72,.25);}'
+'}else if(t<36.5){vec2 a=q-vec2(-.08,-.16);r=length(a);if(r<.72){float l=dot(a,vec2(-.6,.8));o=r>.72-px.x?vec3(.06):l>.32?vec3(.62,.66,.72):l>.0?vec3(.3,.32,.37):vec3(.17,.18,.22);}else if(abs(q.x-.38-q.y*.1)<.11&&q.y>.3&&q.y<.78)o=vec3(.78,.62,.42);else if(length(q-vec2(.5,.84))<.2+.1*sin(Tp*40.))v=.9;}'
// 37 raios que abrem
+'else if(t<37.5){float P=p>0.?p:9.,k=an*P/6.28318+ts*.25+s,c=abs(fract(k)-.5)*2.,L=(.5+.48*h1(mod(floor(k),P)+s))*min(1.,f*4.);if(c<.5&&r<L&&r>.1+f*.55){v=1.-r*.75;al=(1.-r*.75)*(1.-f)*.95;ad=.5;}}'
+'else if(t<38.5){float P=9.,k=fract(an*P/6.28318+s)-.5,g=min(1.,f*6.),w=px.x*.6,R=pol(q,P,s*.69813),l=abs(k)*6.28318/P*r;l=min(l,abs(R-.3-.03*cos(k*6.28)));l=min(l,abs(R-.58-.05*cos(k*6.28)));l=min(l,abs(R-.86-.06*cos(k*6.28)));if(l<w&&r<.97*g){v=.85;al=min(1.,i*4.)*.9;}}'
+'else if(t<39.5){float a=abs(q.y);if(q.x>.55&&a<(1.-q.x)/.45*.42)o=q.y>0.?C.rgb*1.1:C.rgb*.7;else if(q.x<=.55&&q.x>-.35&&a<.42)o=q.y>.12?vec3(.96):q.y>-.15?vec3(.82,.85,.9):vec3(.55,.58,.66);else if(q.x>-.5&&q.x<-.1&&a<.95+(-q.x-.5)*1.2)o=C.rgb*.85;else{n=nz(vec2(q.x*6.+ts*20.,q.y*3.));if(q.x<=-.35&&a<.5*(q.x+1.)*(.7+n)+.05)v=.4+(q.x+1.)*.8;}}'
// 40 garra: tres riscos
+'else if(t>43.5){float g=abs(fract(an*.63662+ts*.12+s)-.5);if(abs(r-.93)<px.x*.62&&g>.07)v=g<.13?.95:.55;}else if(t>42.5){float h=q.y*.5+.5,g=min(1.,f*8.)*min(1.,i*4.),w=(.62+.12*sin(q.x*5.+ts*7.+s)+.1*sin(q.x*11.-ts*9.))*g*(1.-.35*pow(abs(q.x),3.));n=nz(vec2(q.x*4.+s,q.y*5.-ts*6.));if(h<w){float k=w-h;v=k<.05+n*.09?1.:n>.66?.8:k<.42?.5:.36;al=k<.3?.96:.8;}else if(h<w+.16&&h2(id+floor(ts*9.))>.86)v=.95;}else if(t>41.5){float y=q.y,x=y>0.?q.x-mix(-.22,.42,y):q.x-.2-y*.5,w=y>0.?.34:.34*(1.+y);if(abs(x)<w)v=abs(x)>w-px.x*.9?.12:x<0.?1.:.6;}else if(t>40.5){vec2 a=vec2(abs(q.x),q.y+.05);float b=a.y>.12?1.-length(a-vec2(.44,.3))/.5:.9-(a.x*.98-a.y*.92);if(a.y<=.12)b=(a.y+.88-a.x*.98)*.8;if(b>0.){v=b<px.x*1.2?.1:q.x<-.2&&q.y>.2&&b>.3?1.:q.y<-.25?.4:.62;}al=min(1.,i*4.);}else{float k=(q.x-q.y)*.7071,c=(q.x+q.y)*.7071;c+=k*k*.22;for(int b=0;b<3;b++){float y=c-(float(b)-1.)*.42,u=k*.55+.5,w=.13*sin(clamp(u,0.,1.)*3.1416)*(1.-smoothstep(.3,1.,f));if(u>0.&&u<min(1.,f*4.)&&abs(y)<w+px.x*.2)v=1.05-abs(y)/w*.7;}}'
+'if(v<0.&&o.r<0.||al<.01)discard;if(o.r<0.){v+=(mod(id.x+id.y,2.)-.5)*.08;vec3 b=mix(C.rgb*.42,vec3(.97,.95,.9),Pp);o=v<.2?b:v<.46?C.rgb:v<.72?mix(C.rgb,D.rgb,.5):v<.93?D.rgb:mix(D.rgb,vec3(1.),.55*step(.45,dot(D.rgb,vec3(.33))));}'
+'al*=C.a;float g=Fg.a>0.?1.-smoothstep(Fg.a*.35,Fg.a,1./gl_FragCoord.w):1.;if(Em>0.){if(D.a<.01)discard;gl_FragColor=vec4(o*o*(al*D.a*Em*g*1.7),0.);}else{if(D.a>.05)o*=Lx;gl_FragColor=vec4(min(o,vec3(1.))*al,al*(1.-ad))*g;}}';
var VS='attribute vec3 p;attribute vec2 t;attribute vec4 c;attribute vec4 d;attribute vec4 k;attribute vec2 n;uniform vec4 V;uniform mat4 Pm;uniform float Md;varying vec2 T;varying vec4 C,D,K;varying vec2 N;void main(){T=t;C=c;D=d;K=k;N=n;gl_Position=Md>.5?Pm*vec4(p,1.):vec4(p.xy*V.xy+V.zw,0.,1.);}';
var gl,pg,L={},vb,ib,F=new Float32Array(CAP*4*ST),U=new Uint32Array(F.buffer),IX=new Uint16Array(CAP*6),ROW=new Int16Array(CAP),NR=1100,CNT=new Int32Array(NR+1),MQ=new Int32Array(NR),MC=new Int32Array(NR),Z16=new Float32Array(16),nada=()=>{},E;
var X,FP,cel=.06,vis=null,R0=[1,0,0],U0=[0,1,0],mE=1;
function cor(c,a){return((a<0?0:a>1?255:a*255|0)<<24|(c&255)<<16|(c>>8&255)<<8|c>>16&255)>>>0}
// quadrado cru: centro, meio eixo U, meio eixo V (V aponta pra cima do desenho)
function bota(t,cx,cy,cz,ux,uy,uz,vx,vy,vz,w,h,ce,c,d,al,f,s,p,row){if(E.n>=E.max||al<=.01||!(w>0&&h>0))return;var o=E.n*4*ST,mn=MN[t],nx=Math.max(w>=h?mn:Math.max(3,mn*w/h),Math.min(112,w/ce))|0,ny=Math.max(h>=w?mn:Math.max(3,mn*h/w),Math.min(112,h/ce))|0;nx|=1;ny|=1;if(al>1)al=1;var c1=cor(c,al),d1=cor(d,EM[t]*mE);
 for(var i=0;i<4;i++){var a=i&1?1:-1,b=i&2?-1:1;F[o]=cx+a*ux+b*vx;F[o+1]=cy+a*uy+b*vy;F[o+2]=cz+a*uz+b*vz;F[o+3]=a;F[o+4]=b;U[o+5]=c1;U[o+6]=d1;F[o+7]=t;F[o+8]=f;F[o+9]=s||0;F[o+10]=p||0;F[o+11]=nx;F[o+12]=ny;o+=ST}
 ROW[E.n++]=row<0?0:row>=NR?NR-1:row|0}
function fora(x,y,m){return vis&&(x<vis[0]-m||x>vis[2]+m||y<vis[1]-m||y>vis[3]+m)}
// apaga o que esta colado na camera e corta o que esta longe ou atras. devolve o alfa
function perto3(x,h,y,w,al){var dx=x-FP.x,dy=h-FP.h,dz=y-FP.z,ds=Math.hypot(dx,dy,dz);if(E.semf)return ds<.1?0:al;if(ds>FP.fog)return 0;if(dx*Math.sin(FP.yaw)+dz*Math.cos(FP.yaw)<-w)return 0;var k=(ds-.45-Math.min(1.3,w*.3))/1.1;return k<=0?0:k<1?al*k:al}
var cel3=(x,y,w)=>Math.max(.013,Math.hypot(x-FP.x,y-FP.z)*.0055,w/105);
function pe(t,x,y,alt,w,h,rot,c,d,al,f,s,p,pr){t=TP[t];var ca=rot?Math.cos(rot):1,sa=rot?Math.sin(rot):0,a=w/2,b=h/2;if(E.f3){al=perto3(x,alt,y,w,al==null?1:al);if(al<=0)return;var g=Math.max(.25,Math.hypot(x-FP.x,y-FP.z)),k0=Math.min(.35,g*.2)*(pr==null||pr>0?1:-.6);x-=(x-FP.x)/g*k0;y-=(y-FP.z)/g*k0;h=Math.abs(h);bota(t,x,alt,y,(R0[0]*ca-U0[0]*sa)*a,(R0[1]*ca-U0[1]*sa)*a,(R0[2]*ca-U0[2]*sa)*a,(R0[0]*sa+U0[0]*ca)*b,(R0[1]*sa+U0[1]*ca)*b,(R0[2]*sa+U0[2]*ca)*b,w,h,cel3(x,y,Math.max(w,h)),c,d,al,f,s,p,0);return}
 if(fora(x,y-alt*.9,w+h))return;bota(t,x,y+.35-alt*.9,0,ca*a,sa*a,0,sa*b,-ca*b,0,w,h,cel,c,d,al==null?1:al,f,s,p,(y+(pr==null?.5:pr))*2+1)}
function chao(t,x,y,w,h,rot,c,d,al,f,s,p){t=TP[t];var ca=rot?Math.cos(rot):1,sa=rot?Math.sin(rot):0,a=w/2;if(E.f3){al=perto3(x,0,y,w*.6,al==null?1:al);if(al<=0)return;h=Math.min(w,h/.8);var b=h/2;bota(t,x,.04+(E.n%40)*.0012,y,ca*a,0,sa*a,sa*b,0,-ca*b,w,h,cel3(x,y,w),c,d,al,f,s,p,0);return}
 if(fora(x,y,w))return;b=h/2;bota(t,x,y+.35,0,a,0,0,0,-b,0,w,h,cel,c,d,al==null?1:al,f,s+(rot||0)*0,p,0)}
function fita(t,x,y,h1,x2,y2,h2,lg,c,d,al,f,s,p){t=TP[t];if(E.f3){var dx=x2-x,dh=h2-h1,dz=y2-y,vx=FP.x-(x+x2)/2,vy=FP.h-(h1+h2)/2,vz=FP.z-(y+y2)/2,nx=dh*vz-dz*vy,ny=dz*vx-dx*vz,nz=dx*vy-dh*vx,l=Math.hypot(nx,ny,nz)||1,D=Math.hypot(dx,dh,dz)+.001,k=lg/l;if(Math.hypot(vx,vy,vz)>FP.fog)return;bota(t,(x+x2)/2,(h1+h2)/2,(y+y2)/2,dx/2,dh/2,dz/2,-nx*k,-ny*k,-nz*k,D,lg*2,cel3((x+x2)/2,(y+y2)/2,D),c,d,al==null?1:al,f,s,p==null?D/lg:p,0);return}
 var a=y+.35-h1*.9,b=y2+.35-h2*.9;dx=x2-x;dz=b-a;D=Math.hypot(dx,dz)+.001;if(fora((x+x2)/2,(a+b)/2,D/2+1))return;k=lg/D;bota(t,(x+x2)/2,(a+b)/2,0,dx/2,dz/2,0,dz*k,-dx*k,0,D,lg*2,cel,c,d,al==null?1:al,f,s,p==null?D/lg:p,(Math.max(y,y2)+.5)*2+1)}
function plano(t,x,y,alt,an,rx,ry,tl,c,d,al,f,s,p){t=TP[t];var ca=Math.cos(an),sa=Math.sin(an),ct=Math.cos(tl||0),st=Math.sin(tl||0);if(E.f3){al=perto3(x,alt,y,rx*.7,al==null?1:al);if(al<=0)return;bota(t,x,alt,y,ca*rx,0,sa*rx,sa*ry*ct,st*ry,-ca*ry*ct,rx*2,Math.abs(ry)*2,cel3(x,y,rx),c,d,al,f,s,p,0);return}
 if(fora(x,y-alt*.9,rx+ry))return;bota(t,x,y+.35-alt*.9,0,ca*rx,sa*rx*.86,0,sa*ry*ct,-ca*ry*ct*.86-st*ry*.9,0,rx*2,Math.abs(ry)*2,cel,c,d,al==null?1:al,f,s,p,(y+.6)*2+1)}
// quatro pontos soltos (rastro): A,B = ponta, C,D = lado da mao. u0,u1 = trecho da fita
function tira(ax,ay,az,bx,by,bz,cx,cy,cz,dx,dy,dz,u0,u1,len,wid,c,d,al,s,row){if(E.n>=E.max+90||E.n>=CAP)return;var o=E.n*4*ST,ce=E.f3?Math.max(.02,len/90):cel,nx=Math.max(9,Math.min(112,len/ce))|1,ny=Math.max(5,Math.min(48,wid/ce))|1,c1=cor(c,al),d1=cor(d,.55*mE),P=[ax,ay,az,bx,by,bz,cx,cy,cz,dx,dy,dz];for(var i=0;i<4;i++){var j=i*3;F[o]=P[j];if(E.f3){F[o+1]=P[j+2];F[o+2]=P[j+1]}else{F[o+1]=P[j+1]-P[j+2]*.9;F[o+2]=0}F[o+3]=(i&1?u1:u0)*2-1;F[o+4]=i&2?-1:1;U[o+5]=c1;U[o+6]=d1;F[o+7]=TP.rastro;F[o+8]=0;F[o+9]=s;F[o+10]=0;F[o+11]=nx;F[o+12]=ny;o+=ST}ROW[E.n++]=row<0?0:row>=NR?NR-1:row|0}
E=R.EFX={ok:0,n:0,max:420,f3:0,T:0,nr:0,TP:TP,pe,chao,fita,plano,pinta:nada,brilho:nada,
 rc:new Int32Array(NR),rq:new Int32Array(NR),r0:new Int32Array(NR),r1:new Int32Array(NR),
 // um quadro novo. v = view, vb = caixa visivel, t = tempo, em = forca do brilho, q = qualidade
 comeca:function(v,vb,t,em,q){E.nn=E.n;X=R.GFX;FP=X.fp;E.n=0;E.nr=0;E.T=t;E.f3=0;mE=em;E.leve=em<.5;vis=vb;cel=Math.max(.05,2.1/v.s);E.max=[150,280,420][q]||150;MQ.fill(0);MC.fill(0);E.mk=0},
 fp3:function(){E.f3=1;var y=FP.yaw,p=FP.pitch;R0[0]=-Math.cos(y);R0[1]=0;R0[2]=Math.sin(y);U0[0]=-Math.sin(y)*Math.sin(p);U0[1]=Math.cos(p);U0[2]=-Math.cos(y)*Math.sin(p)},
 marca:function(r,nq,nc){if(r<NR){for(var i=E.mk;i<=r;i++){MQ[i]=nq;MC[i]=nc}E.mk=r+1}},
 // arruma por fileira e devolve os trechos. nq,nc = fim do lote comum
 ordena:function(nq,nc){var n=E.n,i,r,k=0;for(i=E.mk;i<NR;i++){MQ[i]=nq;MC[i]=nc}if(!E.mk){for(i=0;i<NR;i++){MQ[i]=nq;MC[i]=nc}}CNT.fill(0);for(i=0;i<n;i++)CNT[ROW[i]+1]++;for(r=0;r<NR;r++)CNT[r+1]+=CNT[r];
  for(i=0;i<n;i++){var j=CNT[ROW[i]]++*6,b=i*4;IX[j]=b;IX[j+1]=b+1;IX[j+2]=IX[j+3]=b+2;IX[j+4]=b+1;IX[j+5]=b+3}
  E.nr=0;var a=0;for(r=0;r<NR&&a<n;r++){var z=CNT[r];if(z<=a)continue;k=E.nr;if(k&&E.rq[k-1]===MQ[r]&&E.rc[k-1]===MC[r])E.r1[k-1]=z;else{E.rq[k]=MQ[r];E.rc[k]=MC[r];E.r0[k]=a;E.r1[k]=z;E.nr++}a=z}sobe();return E.nr},
 init:function(g){gl=g;try{var m=(t,c)=>{var o=gl.createShader(t);gl.shaderSource(o,c);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o};pg=gl.createProgram();gl.attachShader(pg,m(gl.VERTEX_SHADER,VS));gl.attachShader(pg,m(gl.FRAGMENT_SHADER,'#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n'+FS));['p','t','c','d','k','n'].forEach((a,i)=>gl.bindAttribLocation(pg,i,a));gl.linkProgram(pg);if(!gl.getProgramParameter(pg,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(pg));['V','Pm','Md','Tp','Em','Pp','Lx','Fg'].forEach(n=>L[n]=gl.getUniformLocation(pg,n));vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,F.byteLength,gl.DYNAMIC_DRAW);ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,IX.byteLength,gl.DYNAMIC_DRAW);E.ok=1}catch(e){E.ok=0;E.err=e.message;if(R.console)console.error('efeitos '+e.message)}},
 // pinta os quadrados [a,b). V = escala do mapa; M = matriz da primeira pessoa (ou null); em>0 = passada do brilho
 lote:function(a,b,V,M,em,fog){if(!E.ok||b<=a)return;gl.useProgram(pg);gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);for(var i=0;i<6;i++){gl.enableVertexAttribArray(i);var z=AT[i];gl.vertexAttribPointer(i,z[0],z[1]?gl.UNSIGNED_BYTE:gl.FLOAT,!!z[1],ST*4,z[2])}
  gl.uniform4fv(L.V,V||UM1);gl.uniform1f(L.Md,M?1:0);gl.uniformMatrix4fv(L.Pm,false,M||Z16);gl.uniform1f(L.Tp,E.T%97);gl.uniform1f(L.Em,em||0);gl.uniform1f(L.Pp,R.PAPEL&&PAPEL.on?1:0);var m=X.post.amb;gl.uniform1f(L.Lx,M?1:Math.max(1,Math.min(1.45,.86/Math.max(.2,m[0],m[1],m[2]))));if(fog)gl.uniform4f(L.Fg,fog[0],fog[1],fog[2],fog[3]);else gl.uniform4f(L.Fg,0,0,0,0);gl.drawElements(gl.TRIANGLES,(b-a)*6,gl.UNSIGNED_SHORT,a*12);gl.disableVertexAttribArray(4);gl.disableVertexAttribArray(5)}};
var AT=[[3,0,0],[2,0,12],[4,1,20],[4,1,24],[4,0,28],[2,0,44]],UM1=new Float32Array([1,1,0,0]);
function sobe(){if(!E.ok)return;gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferSubData(gl.ARRAY_BUFFER,0,F.subarray(0,E.n*4*ST));gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferSubData(gl.ELEMENT_ARRAY_BUFFER,0,IX.subarray(0,E.n*6))}
// primeira pessoa: os cartazes e fitas antigos (X.cart, X.q3) viram pecas deste lote
var CT={star_06:'estrela',star_09:'estrela',ring:'anel',glow:'luz',runa:'runa',cube:'cubo',twirl_03:'vento',drop:'gota',smoke_08:'fumaca',smoke_04:'fumaca',flame_05:'chama',flame_06:'chama',shard:'cristal',leaf:'folha',note:'nota',spark:'brilho4',star4:'brilho4',skull:'caveira',feather:'pena',splat:'poca'};
E.cart=function(sp,x,h,z,w,hh,rot,c,al){var t=CT[sp];if(!E.ok||!E.f3||!t)return 0;var a=mist(c),d=t==='gota'&&c<0x101020?0xb88aff:a;E.semf=1;if(t==='luz')al*=.7;if(t==='cristal'){w*=.6;hh*=1.5}pe(t,x,z,h,w,hh,rot||0,c,d,al,t==='anel'?.72:t==='runa'||t==='poca'?.5:t==='chama'?.3:t==='luz'?.1:.18,(x*3.7+z*1.3)%5,t==='runa'?5:t==='brilho4'&&sp==='star4'?5:0,0);E.semf=0;return 1};
E.q3=function(P,c,al){if(!E.ok||!E.f3)return 0;var dx=P[3]-P[0],dy=P[4]-P[1],dz=P[5]-P[2],vx=(P[0]-P[6])/2,vy=(P[1]-P[7])/2,vz=(P[2]-P[8])/2,D=Math.hypot(dx,dy,dz)+.001,w=Math.hypot(vx,vy,vz)+.001;bota(TP.feixe,(P[0]+P[9])/2,(P[1]+P[10])/2,(P[2]+P[11])/2,dx/2,dy/2,dz/2,vx,vy,vz,D,w*2,Math.max(.02,cel3((P[0]+P[3])/2,(P[2]+P[5])/2,D)),c,mist(c),al,.5,P[0]%3,D/w,0);return 1};
// golpe visto pelos olhos: meia-lua num plano tombado perto da camera. s = {x,z,h,ya,r,tl,a0,a1,c,t,T}
E.arco3=function(s){if(!E.ok||!E.f3)return 0;E.semf=1;if(Math.hypot(s.x-FP.x,s.z-FP.z)<.7){var cp=Math.cos(FP.pitch),D=1.55,sg=s.a1<s.a0?-1:1;pe('corte',FP.x+Math.sin(FP.yaw)*cp*D,FP.z+Math.cos(FP.yaw)*cp*D,FP.h+Math.sin(FP.pitch)*D-.12,2.1,2.1*sg,-1.571+s.tl,s.c,mist(s.c),.9,Math.min(.98,s.t/s.T*.8+.15),s.tl*3+5,1.35,0);E.semf=0;return 1}plano('corte',s.x,s.z,s.h,1.5708-s.ya,s.r*1.08,s.a1<s.a0?-s.r*1.08:s.r*1.08,Math.PI-s.tl,s.c,mist(s.c),1,Math.min(.98,s.t/s.T*.85+.12),s.tl*3+5,Math.abs(s.a1-s.a0)/2);E.semf=0;return 1};
// ---------- rastro de arma ----------
var RT=[],NP=9,VID=.13;
R.RASTRO={ponto:function(id,x,y,z,c,lg,bx,by,bz){var r=null,i,l=null;for(i=0;i<RT.length;i++){if(RT[i].id===id){r=RT[i];break}if(!l&&(RT[i].id==null||E.T-RT[i].u>.3))l=RT[i]}if(!r){if(l)r=l;else if(RT.length<26){r={P:new Float32Array(NP*7),n:0};RT.push(r)}else return;r.id=id;r.n=0}
  var P=r.P,d=r.n?Math.hypot(x-P[0],y-P[1],z-P[2]):9;if(E.T-r.u>.09||r.n&&d>3.2)r.n=0;r.u=E.T;r.c=c;r.lg=lg||.5;if(r.n&&d<.015)return;for(i=Math.min(r.n,NP-1)*7+6;i>=7;i--)P[i]=P[i-7];P[0]=x;P[1]=y;P[2]=z;var b=bx!=null;P[3]=b?bx:x;P[4]=b?by:y;P[5]=b?bz:z;P[6]=E.T;r.b=b;r.n=Math.min(NP,r.n+1)},
 desenha:function(){for(var k=0;k<RT.length;k++){var r=RT[k],P=r.P,n=0,i,L0=0;if(r.id==null)continue;while(n<r.n&&E.T-P[n*7+6]<VID)n++;if(n<3){if(!n||E.T-r.u>VID)r.id=null;continue}for(i=1;i<n;i++)L0+=Math.hypot(P[i*7]-P[i*7-7],P[i*7+1]-P[i*7-6],P[i*7+2]-P[i*7-5]);if(L0<.12)continue;
   // corta em 2 pedacos por trecho, com curva
   var N=(n-1)*2,a=[0,0,0,0,0,0],b=[0,0,0,0,0,0],lg=r.lg,al=.92*Math.max(0,1-Math.max(0,E.T-r.u)/VID),d=mist(r.c);pt(P,0,n,a,r);for(i=1;i<=N;i++){pt(P,i/2,n,b,r);tira(b[0],b[1],b[2],a[0],a[1],a[2],b[3],b[4],b[5],a[3],a[4],a[5],1-i/N,1-(i-1)/N,L0,lg,r.c,d,al,k*.37,(a[1]+.6)*2+1);var z=a;a=b;b=z}}}};
function mist(c){var f=(v)=>Math.min(255,v+(255-v)*.72|0);return f(c>>16&255)<<16|f(c>>8&255)<<8|f(c&255)}
function pt(P,u,n,o,r){var i=Math.min(n-1,u|0),f=u-i,j,A=Math.max(0,i-1)*7,B=i*7,C=Math.min(n-1,i+1)*7,D=Math.min(n-1,i+2)*7,f2=f*f,f3=f2*f;for(j=0;j<6;j++)o[j]=f<=0?P[B+j]:.5*(2*P[B+j]+(P[C+j]-P[A+j])*f+(2*P[A+j]-5*P[B+j]+4*P[C+j]-P[D+j])*f2+(3*P[B+j]-P[A+j]-3*P[C+j]+P[D+j])*f3);
 if(r.b){for(j=0;j<3;j++)o[j+3]=o[j]+(o[j+3]-o[j])*Math.min(1,r.lg)}else{var dx=P[A]-P[C],dy=(P[A+1]-P[C+1])-(P[A+2]-P[C+2])*.9,l=Math.hypot(dx,dy)||1;o[3]=o[0]+dy/l*r.lg;o[4]=o[1]-dx/l*r.lg;o[5]=o[2]}}
})(typeof window!=='undefined'?window:globalThis);
// ===========================================================================
// RECEITAS: cada golpe, projetil e habilidade montado com as pecas acima.
// k = porte: 0 tropa comum (1 a 4 quadrados), 1 heroi/super/chefe, 2 ultimate.
// ===========================================================================
(function(R){'use strict';
var E=R.EFX,P=E.pe,G=E.chao,L=E.fita,A=E.plano,TAU=6.28318,EL=R.SKILLS.EL,S=Math.sin,C=Math.cos,mx=Math.max,mn=Math.min;for(var k0 in EL)EL[k0].k=k0;
var h=n=>{var v=Math.sin(n*127.1+3.7)*43758.5453;return v-Math.floor(v)},ent=(f,a,b)=>f<a?0:f>b?1:(f-a)/(b-a),ee=u=>1-Math.pow(1-(u<0?0:u>1?1:u),3),env=(f,a,b)=>mn(1,f/a)*mn(1,(1-f)/b);
var TERRA=0xb79a72,TC=0xe8d6b0,VD=0x5fe06a,VDC=0xeaffe0,BR=0xffffff,OURO=0xffd23f,OC=0xfff3b0,CINZA=0x8d8791;
// pedacos que saltam e caem
function salta(t,x,y,r,f,s,n,al,w,c,d,p){if(E.leve)n=n*.75|0||1;for(var u=0;u<n;u++){var a=u*2.4+s*7,v=.45+.6*h(u+s),e=ee(f*1.1)*r*v,hh=.35+(al*(.7+.6*h(u*3+s)))*4*f*(1-f)+(1-f)*.2,z=w*(.7+.5*h(u+s*2))*(1-f*.55);P(t,x+C(a)*e,y+S(a)*e*.8,mx(.08,hh),z,t==='folha'||t==='pena'?z*.55:z,t==='gota'?0:a+f*7*(u&1?1:-1),u&1?c:d,u&1?d:c,1,f*.9+.05,u+s,p||0)}}
// brasa, bolha, nota: sobem devagar
function sobe(t,x,y,r,f,s,n,al,w,c,d,p){for(var u=0;u<n;u++){var a=u*2.4+s*5,g=(f*1.25+h(u+s)*.35),i=1-g;if(i<=0)continue;var e=r*(.25+.6*h(u*2+s)),z=w*(.6+.6*h(u+s))*mn(1,i*2.2);P(t,x+C(a)*e+S(g*7+u)*.12,y+S(a)*e*.75,.2+al*g,z,z,t==='cubo'?g*5+u:t==='nota'?S(g*8+u)*.3:0,c,d,1,t==='brilho4'?mn(.95,g):f,u+s,p||0)}}
var po=(x,y,r,f,s,c)=>P('fumaca',x,y,.25+f*.5,r*(.8+f*.7),r*(.65+f*.5),0,c||TERRA,TC,.85,f,s,0);
// assinatura do elemento num impacto de raio r
var ASS={
 fogo:(x,y,r,f,s,k,c,d)=>{var n=[1,4,7][k],u,a,q;for(u=0;u<n;u++){a=u/n*TAU+s*3;q=n<2?0:.3+.45*h(u+s);P('chama',x+C(a)*r*q,y+S(a)*r*q*.75,.5*r+.15,(.75+.3*h(u))*r*(k?.8:1),(1.3+.6*h(u+s))*r*(k?.85:1),0,c,d,1,mn(1,f*1.05+h(u+s)*.12),s+u,0)}sobe('cubo',x,y,r,f,s,[2,4,7][k],1.8,.13,c,d)},
 gelo:(x,y,r,f,s,k,c,d)=>{var n=[2,5,8][k],u,a;if(f<.6)for(u=0;u<n;u++){a=u/n*TAU+s;var g=ee(f*5);P('cristal',x+C(a)*r*.55,y+S(a)*r*.42,.35*r*g,.34*r*g,1.15*r*g*(.7+.5*h(u+s)),C(a)*.55,c,d,1,f*.9,u+s,0)}salta('cristal',x,y,r*1.3,f,s,[2,4,8][k],1,.2+.08*r,c,d)},
 veneno:(x,y,r,f,s,k,c,d)=>{G('poca',x,y,r*1.9,r*1.45,0,c,d,.9,f,s,0);sobe('gota',x,y,r,f,s,[2,4,7][k],1.3,.24,c,d)},
 raio:(x,y,r,f,s,k,c,d)=>{var n=[2,4,6][k],u,a,l;if(f<.75)for(u=0;u<n;u++){a=u/n*TAU+s*9+Math.floor(f*6)*1.3;l=r*(.8+.6*h(u+s+Math.floor(f*6)));L('raio',x,y,.5,x+C(a)*l,y+S(a)*l*.8,.05+.5*h(u),.28+.1*r,c,d,1,f,s+u)}salta('cubo',x,y,r*1.2,f,s,[1,3,5][k],1.1,.11,c,d)},
 luz:(x,y,r,f,s,k,c,d)=>{P('raios',x,y,.7,r*2.5,r*2.5,0,c,d,.8,f,s,k?11:7,-.5);sobe('brilho4',x,y,r,f,s,[2,4,8][k],1.6,.42,c,d)},
 sombra:(x,y,r,f,s,k,c,d)=>{var i=1-f;P('portal',x,y,.6,r*1.7*(.4+i),r*1.7*(.4+i),0,c,0xd9a8ff,.85,.15+f*.8,s,1,-.4);for(var u=0;u<[1,3,5][k];u++){var a=u*2.1+s*5+f*3;P('fumaca',x+C(a)*r*i,y+S(a)*r*i*.75,.3+f*.9,r*.6,r*.55,0,0x5a2d92,d,.85,f,s+u,0)}if(k)P('caveira',x,y,.9+f*1.5,.62+.2*k,.62+.2*k,0,0xc9a8ee,0xf4e8ff,1,f,s,0)},
 natureza:(x,y,r,f,s,k,c,d)=>{P('espinho',x,y,.42*r,1.5*r,1.05*r,0,c,d,1,f*.95,s,[4,6,8][k]);salta('folha',x,y,r*1.3,f,s,[2,5,8][k],1.5,.34,c,d)},
 agua:(x,y,r,f,s,k,c,d)=>{G('anel',x,y,r*2.1,r*1.6,0,c,d,.9,f,s,0);salta('gota',x,y,r*1.15,f,s,[3,6,10][k],1.6,.26,c,d)},
 terra:(x,y,r,f,s,k,c,d)=>{po(x,y,r*1.1,f,s);if(k)po(x+r*.7,y+.1,r*.9,f,s+2),po(x-r*.7,y+.1,r*.9,f,s+4);salta('pedra',x,y,r*1.2,f,s,[2,5,8][k],1.5,.3+.06*r,c,d)},
 vento:(x,y,r,f,s,k,c,d)=>{A('vento',x,y,.35,s,r*1.25,r*1.25,0,c,d,.95,f,s,1);if(k)A('vento',x,y,1,s+2,r*.8,r*.8,0,c,d,.9,f,s+3,1);salta('pena',x,y,r*1.2,f,s,[1,3,6][k],1.7,.42,c,d)},
 som:(x,y,r,f,s,k,c,d)=>{G('som',x,y,r*2.4,r*1.9,0,c,d,1,f,s,0);sobe('nota',x,y,r,f,s,[1,3,6][k],1.9,.5,c,d)},
 arcano:(x,y,r,f,s,k,c,d)=>{G('runa',x,y,r*2,r*1.55,0,c,d,.95,f,s,k?5:3);sobe('brilho4',x,y,r,f,s,[2,4,7][k],1.7,.45,c,d,5)},
 aco:(x,y,r,f,s,k,c,d)=>{var n=[3,6,9][k],u,a;for(u=0;u<n;u++){a=u/n*TAU+s*4;var e=r*(.3+ee(f)*1.1);L('estocada',x+C(a)*e*.45,y+S(a)*e*.36,.6,x+C(a)*e,y+S(a)*e*.8,.6+.5*h(u+s)-f*.4,.1+.03*r,u&1?0xffc24a:c,d,1,f,s+u)}},
 sangue:(x,y,r,f,s,k,c,d)=>{P('garra',x,y,.8,r*1.6,r*1.6,s*2,c,d,1,f,s,0);salta('gota',x,y,r,f,s,[2,5,8][k],1.3,.22,c,d)}};
// raio grande = mais pecas espalhadas, nunca peca gigante em cima dos bonecos
function assina(e,x,y,r,f,s,k){var F=ASS[e.k]||ASS.arcano;if(r<=1.5){F(x,y,r,f,s,k,e.c,e.d);return}var n=mn(E.leve?4:6,Math.round(r*1.5)),u,a;F(x,y,1.35,f,s,k?1:0,e.c,e.d);for(u=0;u<n;u++){a=u/n*TAU+s;var g=f*1.25-.12*h(u+s)-.1;if(g>0&&g<1)F(x+C(a)*r*.68,y+S(a)*r*.54,1.05,g,s+u*1.7,0,e.c,e.d)}}
// clarao curto + anel + marca do elemento
function bate(e,x,y,r,f,s,k){var i=1-f;if(f<.4)P('estrela',x,y,.65,r*(1.5+k*.25),r*(1.5+k*.25),0,e.c,e.d,1,f*2.4,s,k?7:5);if(k)G('anel',x,y,r*2.5,r*1.95,0,e.c,e.d,.95,f,s,0);assina(e,x,y,r*(k?.9:.8),f,s,k)}
E.assina=assina;E.bate=bate;E.po=po;
// que formato o tiro de cada elemento tem
var TIRO={gelo:'cristal',natureza:'folha',som:'nota',terra:'pedra',vento:'pena',agua:'gota',veneno:'gota',sangue:'gota',arcano:'brilho4',sombra:'caveira'};
function voa(e,x,y,z,a,w,s,k){var l=w*(k?2.4:2);L('cometa',x-C(a)*l,y-S(a)*l,z,x+C(a)*w*.5,y+S(a)*w*.5,z,w*.5,e.c,e.k==='sombra'?0xe2b8ff:e.d,1,.5,s);var t=TIRO[e.k];if(t&&k)P(t,x+C(a)*.1,y+S(a)*.1,z,w*(t==='cristal'?.5:.95),w*(t==='cristal'?1.5:t==='folha'||t==='pena'?.55:.95),t==='gota'||t==='cristal'?a+1.5708:t==='nota'||t==='caveira'?0:a+(t==='pedra'||t==='brilho4'?E.T*7:0),e.c,e.k==='sombra'?0xf4e8ff:e.d,1,.5,s,0,.6)}
// ---------- habilidade simples da tropa ----------
E.s1=function(e,f){var g=e.E,c=g.c,d=g.d,x=e.x,y=e.y,X=e.x2,Y=e.y2,i=1-f,r=e.r||1,s=e.sd||(e.sd=Math.random()*9),u,a;switch(e.p){
 case'guarda':P('escudo',x,y,.75,1.15+f*.2,1.3+f*.2,0,0x6a9ac8,0xcfe4f8,.34,f,s,0);break;
 case'casca':g.k==='gelo'?P('gelo',x,y,.95,1.7,2.1,0,c,d,.9,f,s,0):P('escudo',x,y,.85,1.9,2.1,0,c,d,1,f,s,0);sobe('cubo',x,y,.8,f,s,3,1.5,.13,c,d);break;
 case'folego':case'conserto':sobe(e.p==='folego'?'cruz':'brilho4',x,y,.7,f,s,3,1.9,.46,e.p==='folego'?VD:OURO,e.p==='folego'?VDC:OC);break;
 case'curaum':case'bencao':case'animo':var q=e.p==='animo'?[0xff8a2a,OC]:e.p==='bencao'?[0x7fc4ff,BR]:[VD,VDC],u0=ee(f*2.2);if(f<.5)L('cometa',x+(X-x)*mx(0,u0-.35),y+(Y-y)*mx(0,u0-.35),1.1+S(u0*3.1)*.5,x+(X-x)*u0,y+(Y-y)*u0,1.1+S(u0*3.1)*.6,.2,q[0],q[1],1,.5,s);if(f>.25){var z=ent(f,.25,1);G('anel',X,Y,1.9,1.45,0,q[0],q[1],.9,z,s,0);e.p==='bencao'?P('escudo',X,Y,.85,1.7,1.9,0,q[0],q[1],.95,z,s,0):e.p==='animo'?P('seta',X,Y,1,1,1.6,0,q[0],q[1],1,z,s,0):sobe('cruz',X,Y,.55,z,s,2,1.5,.5,q[0],q[1])}break;
 case'golpe':P('corte',X-C(e.a)*.5,Y-S(e.a)*.5,.85,2.3,2.3,e.a,c,d,1,f,s,1.35);if(f>.2&&f<.8)P('estrela',X,Y,.8,1.1,1.1,0,c,d,1,ent(f,.2,.8),s,5);break;
 case'suga':P('garra',X,Y,.85,1.4,1.4,0,0xd42a2a,0xffb0a0,1,mn(1,f*1.4),s,0);for(u=0;u<3;u++){a=ent(f,.1+u*.12,.65+u*.12);if(a>0&&a<1)P('gota',X+(x-X)*a,Y+(y-Y)*a,.8+S(a*3.1)*.7,.24,.24,0,0xd42a2a,0xffb0a0,1,.5,u,0)}break;
 case'giro1':A('corte',x,y,.6,s,r*1.15,r*1.15,0,c,d,1,f,s,3.13);break;
 case'pancada':G('racha',x,y,r*1.8,r*1.4,0,c,d,.9,f,s,7);G('anel',x,y,r*2.1,r*1.6,0,c,d,.8,f,s,0);if(g.k==='terra')po(x-.5,y+.1,.8,f,s),po(x+.6,y,.7,f,s+3);else salta('cubo',x,y,r*.9,f,s,3,1,.13,c,d);break;
 case'atravessa':case'estocada':case'bote':L('estocada',x,y,.75,X,Y,.75,e.p==='estocada'?.24:.32,c,d,1,f,s);if(e.p==='bote'&&f>.25)P('garra',X,Y,.8,1.4,1.4,0,c,d,1,ent(f,.25,1),s,0);if(e.p==='atravessa'&&f>.15)P('corte',(x+X)/2,(y+Y)/2,.75,1.7,1.7,e.a+.5,c,d,.9,ent(f,.15,1),s,1.2);break;
 case'cadeia3':for(u=1;u<e.pts.length;u++){var p0=e.pts[u-1],p1=e.pts[u];L('raio',p0[0],p0[1],.7,p1[0],p1[1],.7,.34,c,d,1,f,s+u);P('estrela',p1[0],p1[1],.7,.9,.9,0,c,d,1,f,s+u,5)}break;
 case'poca':G('poca',X,Y,r*2,r*1.6,0,c,d,.85,f,s,0);sobe('gota',X,Y,r,(f*3)%1,s+Math.floor(f*3),2,.9,.2,c,d);break;
 case'prende1':u=g.k;if(u==='gelo')P('gelo',X,Y,.75,1.5,1.7,0,c,d,.9,f,s,0);else if(u==='natureza'||u==='terra')P('espinho',X,Y,.55,1.7,1.25,0,c,d,1,f,s,6);else if(u==='veneno'||u==='aco')P('teia',X,Y,.75,1.7,1.7,0,c,BR,.95,f,s,0);else{G('runa',X,Y,1.9,1.45,0,c,d,.9,f,s,3);P('escudo',X,Y,.8,1.5,1.7,0,c,d,.7,f,s,0)}break;
 case'baforada':var q2=g.k==='fogo'||g.k==='sombra'?'chama':/veneno|terra|gelo|vento|agua/.test(g.k)?'fumaca':'cometa';for(u=0;u<4;u++){a=.5+(u*.75+f*1.1);var t=q2;P(t,x+C(e.a)*a,y+S(e.a)*a,.75,(.55+u*.24),(.6+u*.26),t==='chama'?e.a+1.5708:t==='cometa'?e.a:0,g.k==='gelo'?0xcff2ff:c,d,1,mn(.98,f*.8+u*.06),s+u,1)}break;
 case'estouro':P('explosao',x,y,.6,r*1.7,r*1.7,0,c,d,1,f,s,0);assina(g,x,y,r*.7,f,s,0);break;
 case'vira':G('runa',x,y,2.2,1.7,0,0x6ab8ff,BR,.95,f,s,3);P('seta',x,y,1,1,1.7,0,0x4aa4ff,BR,1,f,s,0);break;
 case'moeda':P('moeda',x,y,.6+S(f*3.1)*1.5,.5,.5,0,OURO,OC,1,f,s,f*14);if(f>.7)P('brilho4',x,y,.7,.8,.8,0,OURO,BR,1,ent(f,.7,1),s,0);break}};
// ---------- golpes, tiros de arma e explosao comum ----------
var SMK={smoke_08:TERRA};
E.fx=function(e,f){var x=e.x,y=e.y,i=1-f,r=e.r||1,s=e.sd||(e.sd=Math.random()*9),u,a,z;switch(e.k){
 case's1':E.s1(e,f);break;case'sk':return E.sk?E.sk(e,f):0;case'mg':return E.mg?E.mg(e,f):0;
 case'zz':y-=E.f3?0:.35;L('raio',x,y,e.h,e.x2,e.y2-(E.f3?0:.35),e.h2,e.w||.3,e.c,e.d||BR,1,f*.5,s);break;
 case'fita':case'im9':case'imp':case'ond':case'imp0':case'orb3':case'nada':case'rn3':if(E.f3)return 0;y-=.35;z=e.s||1;if(e.k==='fita')L('feixe',x,y,e.h,e.x2,e.y2-.35,e.h2,mx(.05,e.w),e.c,BR,i,.5,s);else if(e.k==='rn3')G('runa',x,y,r*2,r*1.6,0,e.c,BR,.9,f,s,5);else if(e.k==='nada')P('portal',x,y,e.h,r*3.2,r*3.2,0,0x8a4aff,0xe2c8ff,1,.5,s,1);else P(e.k==='ond'?'som':e.k==='imp0'?'cubo':e.k==='orb3'?'explosao':'estrela',x,y,e.h,z*(e.k==='orb3'?2:1.5),z*(e.k==='orb3'?2:1.5),0,e.c,e.d||BR,1,e.k==='orb3'?.27:f*.7,s,0);break;
 case'est':P('estrela',x,y+.5,.75,r*.95,r*.95,0,e.c||0xffb84a,0xfff6d8,1,f*.8,s,5,.6);break;
 case'cut':P('corte',x-C(e.a)*.35,y-S(e.a)*.35,.8,1.6,1.6,e.a,0xb8c8dc,BR,.95,f,s,1.2);break;
 case'thrust':L('estocada',x+C(e.a)*.3,y+S(e.a)*.3,.8,x+C(e.a)*r*1.05,y+S(e.a)*r*1.05,.8,.24,0xb8c8dc,BR,.95,f,s);break;
 case'spin':A('corte',x,y,.7,s,r,r,0,0x9fb0c4,0xe4ecf4,.7,.25+f*.75,s,3.13);break;
 case'miss':L('estocada',x-.5,y,.9,x+.5,y,1.1,.12,0xdfe8f0,BR,.7,f,s);break;
 case'pool':G('poca',x,y,r*2,r*1.55,0,0x7fd12e,0xe0ff9a,.85,f,s,0);sobe('gota',x,y,r*.8,f,s,3,1.2,.22,0x7fd12e,0xe0ff9a);break;
 case'smk':P('fumaca',x+f*.3,y+.4,.4+f*1.7,.7+f*.9,.7+f*.8,0,0x4a4248,0,.6*i,f,s,0);break;
 case'po':if(E.f3)r*=.6;P('fumaca',x,y,.15+f*.55,r*(.62+f*.75),r*(.42+f*.5),0,e.c||TERRA,TC,(E.f3?.5:.72)*mn(1,i*1.8),f,s,0,.2);break;
 case'fire':for(u=0;u<4;u++){a=(u+.7+f)*r/5;P('chama',x+C(e.a)*a,y+S(e.a)*a,.7,.5+u*.24,.75+u*.3,e.a+1.5708,0xff7a1f,0xffe25a,1,mn(.95,.15+f*.7+u*.05),s+u,0)}break;
 case'zap':L('raio',x,y,.7,e.x2,e.y2,.7,.42,0x5ad0ff,0xf2fbff,1,f,s);P('estrela',e.x2,e.y2,.7,1.2,1.2,0,0x5ad0ff,BR,1,f,s,6);break;
 case'beam':L('feixe',x,y,.8,e.x2,e.y2,.6,.26,0xffb02e,OC,1,f,s);P('estrela',e.x2,e.y2,.6,1.3,1.3,0,0xffb02e,OC,1,f,s,7);break;
 case'ring':G('anel',x,y,r*2.1,r*1.6,0,e.c,0xffffff,.9,f,s,0);if(e.c===0x7dff9a)sobe('cruz',x,y,r*.8,f,s,4,1.8,.44,VD,VDC);else if(e.c===0xffd9a0){G('racha',x,y,r*1.6,r*1.25,0,0xa9743f,0xffd9a0,.8,f,s,6);salta('pedra',x,y,r*.8,f,s,3,1,.24,0x9a7a52,0xd8bc90)}break;
 case'boom':P('explosao',x,y,.3+r*.25,mn(r,1.5)*1.9,mn(r,1.5)*1.9,0,0xff7a1f,0xffe25a,1,f,s,0);if(r>1.9)for(u=0;u<4;u++){a=u*1.571+s;z=f*1.25-.1-.1*h(u+s);if(z>0&&z<1)P('explosao',x+C(a)*r*.6,y+S(a)*r*.45,.5,1.7,1.7,0,0xff7a1f,0xffe25a,1,z,s+u,0)}G('anel',x,y,r*2.4,r*1.85,0,0xffb04a,OC,.85,f,s,0);salta('cubo',x,y,r*1.2,f,s,r>2?6:3,1.4,.16,0xff7a1f,0xffe25a);if(r>2)salta('pedra',x,y,r*1.1,f,s+2,4,1.8,.26,0x7a6a5e,0xb8a48c);break;
 case'rain':z=(1-f)*7;if(E.f3)L('flecha',x+(1-f)*1.4+.12,y,z+1.05,x+(1-f)*1.4-.08,y,z,.085,0x9a6a3a,0xe8eef4,1,.5,s,0);else P('flecha',x+(1-f)*1.4,y,z+.5,1.5,.34,1.77,0x9a6a3a,0xe8eef4,1,f,s,0);L('estocada',x+(1-f)*1.4+.5,y,z+3,x+(1-f)*1.4,y,z+.7,.1,0xdfe8f0,BR,.7,.25,s);break;
 case'bolt':for(u=0;u<2;u++)L('raio',x+S(s+u)*2.4,y,17,x,y,0,.8-u*.3,0xffe26a,BR,1,f*.8,s+u*3);P('estrela',x,y,.5,3.4,3.4,0,0xffe26a,BR,1,f,s,8);G('racha',x,y,3.6,2.8,0,0xffb02e,OC,.9,f,s,8);G('anel',x,y,5,3.9,0,0xffe26a,BR,.9,f,s,0);break;
 case'cf':L('estocada',x-C(e.a)*r*.55,y-S(e.a)*r*.55+.5,.8,x+C(e.a)*r*.75,y+S(e.a)*r*.75+.5,.8,.34,0xc8d8ea,BR,1,f*.8,s);P('estrela',x,y+.5,.8,r*.6,r*.6,0,0xc8d8ea,BR,1,f,s,6);break;
 case'fle':z=mn(1,f*1.4);a=Math.atan2(e.y2-y,e.x2-x);L('estocada',x,y,0,x+(e.x2-x)*z,y+(e.y2-y)*z,0,.14,0xe8dcb8,BR,.8,.3,s);P('flecha',x+(e.x2-x)*z,y+(e.y2-y)*z,0,1.5,.34,a,0x9a6a3a,0xe8eef4,1,f,s,0);break;
 case'colu':var c0=(e.E||EL.luz);P('pilar',x,y,5.6,r*1.9,11.4,0,c0.c,c0.d,.9,f,s,0,-.3);G('runa',x,y,r*3.2,r*2.5,0,c0.c,c0.d,.95,f,s,5);sobe('brilho4',x,y,r,(f*2)%1,s+Math.floor(f*2),6,3.4,.5,c0.c,c0.d);break;
 case'gir':A('vento',x,y,mx(.1,(e.h||0)),s+f*5,r*1.1,r*1.1,0,0xa8f0dc,BR,.95,mn(.9,f+.15),s,1);break;
 case'bol':P('escudo',x,y,r*.35,r*1.1,r*1.1,0,0x3a9ae8,0xd8f4ff,1,.45,s,0);sobe('gota',x,y,r*.4,(E.T*1.3)%1,1,4,r*.7,.2,0x6ac4ff,BR);break;
 case'esp':P('espinho',x,y,r*1.3,r*3.4,r*3.6,0,e.c,0xd8c8a8,1,f,s,5);G('racha',x,y,r*4,r*3,0,e.c,0xd8c8a8,.8,mn(.9,f),s,8);break;
 case'bom':P('bomba',e.v.x+r*.4,e.v.y,1.5*r+1,.85,.85,S(E.T*20)*.12,0xff7a1f,0xffe25a,1,f,s,0,.8);break;
 case'fnm':if(!E.f3)P('caveira',x,y,.4+f*1.3,.6*mn(1,f*8),.6*mn(1,f*8),0,0xc8bcd4,0xf4eef8,.85,f,s,0,1);break;
 default:return 0}return 1};
// chama solta (tocha, corpo pegando fogo). y ja vem na altura da tela; by,bo = pe do dono na primeira pessoa
E.chama=function(x,y,w,k,al,by,bo){var H0=0;if(E.f3){H0=by==null?w*.35:mx(.1,(by-y)/.9+w*.3);y=by==null?y:by-(bo||0)}else y-=.35-w*.25;P('chama',x,y+(E.f3?0:w*.05),H0,w*.85,w*1.15,0,0xff7a1f,0xffe25a,al==null?1:al,(E.T*.35+k*.37)%.3+.2,k*.7,0,.45)};
// particula solta com simbolo do elemento
var SPR={cube:'cubo',shard:'cristal',drop:'gota',spark:'brilho4',star4:'brilho4',skull:'caveira',leaf:'folha',note:'nota',feather:'pena'};
E.pt=function(p,c){var t=SPR[p.sp]||'cubo',w=p.s*(t==='cubo'?.55:1.15),d=mist2(c);P(t,p.x,p.y,mx(.05,p.z),t==='cristal'?w*.5:w,t==='folha'||t==='pena'?w*.55:t==='cristal'?w*1.2:w,t==='gota'||t==='nota'||t==='caveira'?0:p.r+p.z*2,c,d,mn(1,p.l*3),.5,p.r,t==='brilho4'&&p.sp==='star4'?5:0,.2)};
function mist2(c){var f=v=>mn(255,v+(255-v)*.6|0);return f(c>>16&255)<<16|f(c>>8&255)<<8|f(c&255)}
// ---------- projeteis ----------
// flecha, lanca e foguete vistos de dentro da batalha: a haste aponta pra onde voa de verdade, no tamanho certo.
// colada na camera ela some, senao vira um poste na frente do olho
function vara(p,x,y,a,cp,lg,c,tp,h0){var FP=R.GFX.fp,ca=C(a),sa=S(a),l=cp/2,h=h0!=null?h0:p.hv!=null?p.hv:1.02,inc=p.vz!=null&&p.v?mx(-.75,mn(.75,p.vz/p.v))*l:0,dd=E.f3?Math.hypot(x-FP.x,y-FP.z,h-FP.h):9,al=mn(1,mx(0,(dd-.75)/.9));if(al<=0)return;
 L(tp===3?'foguete':'flecha',x-ca*l,y-sa*l,h-inc,x+ca*l,y+sa*l,h+inc,lg,c,tp===3?0xffd35a:0xe8eef4,al,.5,p.sd,tp===3?0:tp);if(dd>1.8)L('estocada',x-ca*(l+cp*.9),y-sa*(l+cp*.9),h-inc*2.6,x-ca*l*.6,y-sa*l*.6,h-inc*.6,lg*.4,0xe8e0cc,BR,.4*al,.28,p.sd)}
E.proj=function(p,x,y,z){var a=p.vx!=null&&p.vy!=null&&(p.vx||p.vy)?Math.atan2(p.vy,p.vx):p.tx!=null?Math.atan2(p.ty-p.y,p.tx-p.x):0,s=p.sd||(p.sd=Math.random()*9),T=E.T,ca=C(a),sa=S(a),e,H=p.hv!=null?p.hv:.85;switch(p.k){
 case'arrow':if(E.f3){vara(p,x,y,a,1.05,.085,0x9a6a3a,0);break}vara(p,x,y,a,1.25,.24,0x9a6a3a,0);break;
 case'spear':case'lance':var w=p.k==='lance'?2.5:1.7;if(E.f3){vara(p,x,y,a,p.k==='lance'?2.1:1.6,p.k==='lance'?.13:.1,0x8a5a2b,1);break}vara(p,x,y,a,w,w*.17,0x8a5a2b,1);break;
 case'bullet':L('cometa',x-ca*.9,y-sa*.9,H,x+ca*.15,y+sa*.15,H,.13,0xffb02e,OC,1,.5,s);break;
 case'star':P('estrela',x,y,H,.85,.85,T*22,0xb9c4d0,BR,1,.12,.3,4);A('vento',x,y,H,T*9,.5,.5,0,0xb9c4d0,BR,.8,.4,s,1);break;
 case'orb':voa(EL.agua,x,y,.85,a,.5,s,0);break;case'ice':voa(EL.gelo,x,y,H,a,.55,s,1);break;
 case'light':voa(EL.luz,x,y,H,a,.4,s,0);break;
 case'sun':P('raios',x,y,1,3.2,3.2,T,0xffa22e,OC,.8,.3,s,9,-.3);voa(EL.fogo,x,y,1,a,1.15,s,0);break;
 case'venom':P('gota',x,y,.6+z,.62,.62,S(T*9)*.4,0x8ad63a,0xe0ff9a,1,.5,s,0);P('gota',x-ca*.4,y-sa*.4,.5+z,.3,.3,0,0x8ad63a,0xe0ff9a,.9,.5,s,0);break;
 case'bola':e=EL[p.el];voa(e,x,y,(p.hv!=null?p.hv:.85+z),a,p.mini?.4:p.ex>2?.8:.62,s,p.mini?0:1);break;
 case'skp':e=EL[p.el];var b=p.big||1;voa(e,x,y,.85,a,.62*b,s,b>1?1:0);if(b>1.2){A('anel',x-ca*.7,y-sa*.7,.85,a,.35*b,.8*b,1.3,e.c,e.d,.7,(T*3+s)%1,s,0);assina(e,x-ca*.9,y-sa*.9,.55*b,(T*2.4+s)%1,s,0)}break;
 case'skw':e=EL[p.el];b=p.big||1;for(var u=0;u<3;u++)A('corte',x-ca*(2.2*b+u*.55),y-sa*(2.2*b+u*.55),.5+.2*u,a,2.6*b,2.6*b,.25,e.c,e.d,1-u*.28,.3+u*.05,s+u,1.05);for(u=0;u<5;u++){var o=(u-2)*.95*b;assina(e,x-sa*o-ca*.4*(u&1),y+ca*o-sa*.4*(u&1),.7,(T*2.6+u*.31)%1,s+u,0)}break;
 case'nade':P('bomba',x,y,.35+z,.8,.8,T*6,0xff7a1f,0xffe25a,1,.5,s,0);P('fumaca',x-ca*.3,y,.75+z,.4,.4,0,CINZA,0,.7,.55,s,0);break;
 case'rock':P('pedra',x,y,.4+z,1.15,1.15,T*7,0x8f8a86,0xc8c2ba,1,.5,s,0);break;
 case'rocket':a=p.tx!=null?Math.atan2(p.ty-p.sy,p.tx-p.sx):a;if(E.f3){vara(p,x,y,a,1,.17,0xd8443a,3,.5+z);break}P('foguete',x,y,.5+z,1.45,.6,a,0xd8443a,0xffd35a,1,.5,s,0);P('fumaca',x-C(a)*1,y-S(a)*1,.5+z,.6,.6,0,CINZA,0,.7,(T*2+s)%1*.6+.2,s,0);break;
 case'twister':for(u=0;u<5;u++)A('vento',x+S(T*5+u)*.12*u,y,.2+u*.75,T*4+u,.55+u*.34,.55+u*.34,0,0xd8c49a,0xfff4dc,.95,.4,s+u,1);po(x,y,1.1,(T*2)%1*.6+.1,s,0xcdb58c);break;
 default:return 0}return 1};
// ---------- objetos das habilidades (g.O): o que vai em volta de cada um ----------
var NQ=()=>{},porte=c=>c.g3?2:c.sup?1:0,cs=e=>e.k==='sombra'?0xe2b8ff:e.d;
// area no chao que fica um tempo. u = 0 a 1 da entrada/saida
function area(e,x,y,r,t,l,s,k){var f=mn(1,t*4)<1?t*4*.2:l-t<.4?1-(l-t)*.45:.5,g=(t*1.1)%1,q=s+Math.floor(t*1.1),n=[2,4,6][k],u,a,c=e.c,d=e.d,w=2*r,b=w*.8,cx=(u)=>x+C(u*2.4+s)*r*(.3+.5*h(u+s)),cy=(u)=>y+S(u*2.4+s)*r*.75*(.3+.5*h(u+s));switch(e.k){
 case'fogo':G('racha',x,y,w,b,0,c,d,.9,mn(f,.6),s,9);for(u=0;u<n+1;u++)P('chama',cx(u),cy(u),.55,.7,1.3,0,c,d,1,(t*.9+u*.37)%1,s+u,0);sobe('cubo',x,y,r,g,q,n,2,.13,c,d);break;
 case'gelo':G('runa',x,y,w,b,0,c,d,.8,f,s,6);for(u=0;u<n+1;u++)P('cristal',cx(u),cy(u),.5,.42,1.2,C(u*2.4+s)*.4,c,d,1,mn(f,.7),u,0);sobe('brilho4',x,y,r,1-g,q,n,2,.34,c,d);break;
 case'veneno':G('poca',x,y,w*1.05,b*1.05,0,c,d,.8,f,s,0);sobe('gota',x,y,r,g,q,n+1,1.2,.26,c,d);if(k)P('fumaca',cx(1),cy(1),.6+g,1.1,.9,0,c,d,.6,g,q,0);break;
 case'raio':G('runa',x,y,w,b,0,c,d,.8,f,s,4);for(u=0;u<n;u++){a=Math.floor(t*9+u*3);L('raio',x+C(a*2.4)*r*.85,y+S(a*2.4)*r*.65,.1,x+C(a*4.1+u)*r*.8,y+S(a*4.1+u)*r*.6,.1+.8*h(a),.3,c,d,1,(t*9+u*.3)%1*.7,s+u)}break;
 case'luz':G('runa',x,y,w,b,0,c,d,.9,f,s,8);P('pilar',x,y,2.4,r*1.4,5,0,c,d,.35,.35,s,0,-.6);sobe('brilho4',x,y,r,g,q,n+2,2.4,.4,c,d);break;
 case'sombra':G('portal',x,y,w,b,0,c,0xe2b8ff,.75,f,s,1);for(u=0;u<n;u++)P('fumaca',cx(u),cy(u),.4+((g+u*.3)%1)*1.2,.9,.75,0,0x5a2d92,d,.7,(g+u*.3)%1,u+s,0);break;
 case'natureza':G('anel',x,y,w,b,0,c,d,.6,.5,s,0);for(u=0;u<n+1;u++)P('espinho',cx(u),cy(u),.4,1,.95,0,c,d,1,mn(f,.7),u+s,4);sobe('folha',x,y,r,g,q,n,1.8,.32,c,d);break;
 case'agua':G('poca',x,y,w*1.05,b*1.05,0,c,d,.65,f,s,0);G('anel',x,y,w,b,0,c,d,.6,g*.7+.3,q,0);salta('gota',x,y,r*.8,g,q,n,1,.24,c,d);break;
 case'terra':G('racha',x,y,w,b,0,c,d,.9,mn(f,.6),s,10);salta('pedra',x,y,r*.8,g,q,n+1,1.1,.32,c,d);po(cx(1),cy(1),1,g,q);break;
 case'vento':A('vento',x,y,.2,t*2,r,r*.95,0,c,d,.95,f,s,1);A('vento',x,y,.9,-t,r*.7,r*.65,0,c,d,.9,f,s+2,1);sobe('pena',x,y,r,g,q,n,2,.4,c,d);break;
 case'som':G('som',x,y,w*1.05,b*1.05,0,c,d,1,g,q,0);sobe('nota',x,y,r,g,q,n+1,2,.46,c,d);break;
 case'aco':G('mira',x,y,w,b,0,c,d,.8,.5,s,0);for(u=0;u<n;u++){a=(t*1.6+u*.29)%1;L('estocada',cx(u),cy(u),1.6-a*1.4,cx(u),cy(u),.05,.16,c,d,1,a*.8,u)}break;
 case'sangue':G('poca',x,y,w*1.05,b*1.05,0,c,d,.75,f,s,0);sobe('gota',x,y,r,g,q,n+1,1.6,.24,c,d);break;
 default:G('runa',x,y,w,b,0,c,d,.95,f,s,5);G('runa',x,y,w*.55,b*.55,0,c,d,.8,f,s,-3);sobe('brilho4',x,y,r,g,q,n+1,2,.4,c,d,5)}}
E.area=area;
// jorro (bafo): do ponto pra frente, com o jeito do elemento
function jorra(e,x,y,z,m,L0,t,ga,s,k){var c=e.c,d=e.d,ca=C(m),sa=S(m),n=[4,6,8][k],u,f,w,X,Y;switch(e.k){
 case'raio':for(u=0;u<2+(k>0);u++)L('raio',x,y,z,x+ca*L0-sa*(u-1)*1.1,y+sa*L0+ca*(u-1)*1.1,.4,.5,c,d,ga,(t*4+u*.3)%1*.6,s+u);break;
 case'luz':case'agua':case'arcano':L('feixe',x,y,z,x+ca*L0,y+sa*L0,.35,.42+.1*k,c,d,ga,.5,s);salta(e.k==='agua'?'gota':'brilho4',x+ca*L0,y+sa*L0,1.1,(t*2.4)%1,s+Math.floor(t*2.4),3+k,1.2,.3,c,d);break;
 case'som':for(u=0;u<n;u++){f=(t*1.7+u/n)%1;A('som',x+ca*f*L0,y+sa*f*L0,z*(1-f*.4),m,.25+f*.4,.4+f*1.2,1.35,c,d,ga*(1-f*f),.45,s+u,0)}break;
 case'vento':for(u=0;u<n;u++){f=(t*1.9+u/n)%1;A('vento',x+ca*f*L0,y+sa*f*L0,z*(1-f*.5),m+t*3,.35+f*1.1,.35+f*1.1,.5,c,d,ga,.3+f*.6,s+u,1)}break;
 default:for(u=0;u<n;u++){f=(t*1.9+u/n)%1;if(t<f*.45)continue;w=S(u*9.1+t*3)*f*.95;X=x+ca*(.4+f*L0)-sa*w;Y=y+sa*(.4+f*L0)+ca*w;e.k==='fogo'||e.k==='sombra'?P('chama',X,Y,z*(1-f*.55),.55+f*1.15,.85+f*1.35,m+1.5708,c,cs(e),ga,.12+f*.75,s+u,0):P('fumaca',X,Y,z*(1-f*.5),.5+f*1.3,.45+f*1.15,0,e.k==='gelo'?0xd4f2ff:c,d,ga*.9,.05+f*.8,s+u,0);if(u%2===0&&k)P(e.k==='gelo'?'cristal':e.k==='natureza'?'folha':e.k==='terra'?'pedra':'cubo',X+w*.4,Y,z*(1-f*.3)+.3,.26,.3,t*8+u,c,d,ga,.5,u,0)}}}
E.k2=1;
E.obj=function(o,x,y,z,a,p,t,k,e){E.k2=o.u==='cai'&&o.f1!=null&&!/espinho|estaca|gelo|iceberg|flecha|lanca/.test(o.n)?mx(0,1-o.f1*7):1;var c=e.c,d=cs(e),K=o.C,q=porte(K),s=o.sd||(o.sd=Math.random()*9),m=1.5708-a,sx=S(a),sy=C(a),l=o.l,u,f,w,T=E.T;switch(o.u){
 case'voa':case'esp':case'seg':w=mn(.42,.2*k+.04);L('cometa',x-sx*w*(q?5.5:4.2),y-sy*w*(q?5.5:4.2),z,x+sx*w*1.2,y+sy*w*1.2,z,w,c,d,.95,.5,s);if(K.p==='reto'&&q){f=(t*4+s)%1;A('anel',x-sx*(.4+f),y-sy*(.4+f),z,m,.12+.2*f,.35*k+.5*f,1.35,c,d,.9,f*.8,s,0)}if(o.u==='seg'&&q)P('brilho4',x-sx*.5+S(t*20)*.3,y-sy*.5,z+C(t*20)*.3,.4,.4,0,c,d,1,.5,s,0);break;
 case'bum':A('corte',x,y,z,m+p*-1+1.3,k*.95,-k*.95,.15,c,d,.95,.36,s,1.5);A('vento',x,y,z,-p,k*.7,-k*.7,.1,c,d,.7,.4,s,1);break;
 case'qui':L('cometa',x-sx*1.3*k,y-sy*1.3*k,z+.15,x+sx*.2,y+sy*.2,z,.32*k,c,d,.95,.5,s);break;
 case'pas':for(u=-1;u<2;u++)L('estocada',x-sx*3.4-sy*u*.8,y-sy*3.4+sx*u*.8,z+.2*u*u,x-sx*.4-sy*u*.8,y-sy*.4+sx*u*.8,z,.16,c,d,.85,(t*3+u*.3+1)%1*.5,s+u);if(q||o.t%.4<.2)assina(e,x-sx*1.5,y-sy*1.5,.7+.3*q,(t*2.6)%1,s+Math.floor(t*2.6),q?1:0);break;
 case'fan':f=t/l;L('estocada',x-sx*.9*k,y-sy*.9*k,z,x+sx*.4*k,y+sy*.4*k,z,.3*k,c,d,.8,f,s);if(K.p==='some')P('corte',x,y,z,2*k,2*k,m+f*2,c,d,1,f,s,1.3);break;
 case'cai':f=o.f1==null?mn(1,t/o.T):1;if(f<1){w=o.rr*(o.um?1.6:2);if(o.mk||q)G('mira',o.x,o.y,w,w*.8,0,K.t===1?0xff4a3a:c,K.t===1?0xffd0c0:d,.85,f,s,0);u=(o.big?3.4:1.9)*mx(.6,k*.6);L(K.e==='raio'?'raio':'cometa',x+.12*u,y,z+u+.6,x,y,z+.1,(o.big?.62:.34)*mx(.7,k*.45),c,d,1,.45,s);if(o.big)for(u=0;u<4;u++)P(e.k==='fogo'||e.k==='sombra'||e.k==='luz'?'chama':e.k==='terra'?'pedra':'brilho4',x+S(u*2+t*14)*.5*k*.5,y,z+.6+u*.7,1.1-u*.16,1.5-u*.2,0,c,d,.95,.3+u*.12,s+u,0)}break;
 case'cre':case'mur':f=t/.55;if(f<1){G('racha',x,y,1.3*mx(1,k*.7),1*mx(1,k*.7),0,c,d,.85,f,s,6);if(!(Math.floor(s*7)%2)||q)salta(e.k==='natureza'?'folha':e.k==='gelo'?'cristal':e.k==='agua'?'gota':'pedra',x,y,.7*k,f,s,q?3:2,1.2,.24,e.k==='fogo'?0x7a4a3a:c,d);if(e.k==='fogo'&&q)P('chama',x,y,.7,.8,1.5,0,c,d,1,f,s,0)}if(o.u==='mur'&&t<l-.3)L('feixe',x-sy*.55,y+sx*.55,.06,x+sy*.55,y-sx*.55,.06,.1,c,d,.75,.5,s);break;
 case'gol':if(o.mor){f=t/o.T;if(f<1.6)G('mira',o.x1,o.y1,3,2.4,0,c,d,.8,mn(.98,f*.62),s,0);break}f=ent(t/o.T,.3,1.7);if(f>0&&f<1){var R1=mx(1.5,k*.95);A('corte',o.x1-S(o.a)*R1*.75,o.y1-C(o.a)*R1*.75,1+.15*k,1.5708-o.a,R1,R1,1.35,c,d,1,f,s,1.5);if(q)A('corte',o.x1-S(o.a)*R1*.75,o.y1-C(o.a)*R1*.75,1,1.5708-o.a+.3,R1*.72,R1*.72,1.15,d,BR,.9,mn(1,f*1.25),s+2,1.4)}break;
 case'gir':w=o.ra+.75*k*.8;x=o.cx||x;y=o.cy||y;f=mn(1,t*6)*mn(1,(l-t)*6);A('corte',x,y,.8,m+1.35,w,-w,.12,c,d,f,.38,s,1.42);A('corte',x,y,1,m+4.5,w*.85,-w*.85,-.12,c,d,.85*f,.4,s+3,1.2);G('anel',x,y,w*2,w*1.55,0,c,d,.6*f,.35+.3*((t*3)%1),s,0);if(q)salta(TIRO[e.k]||'cubo',x,y,w*.9,(t*2.4)%1,s+Math.floor(t*2.4),4,1,.26,c,d);break;
 case'orb':case'mas':if(o.cas||o.sob){P('brilho4',x,y,z,.5,.5,0,c,d,1,(t*2+s)%1,s,0);break}L('cometa',x-sx*.95,y-sy*.95,z,x+sx*.15,y+sy*.15,z,.2+.05*q,c,d,.8,.5,s);break;
 case'tor':G('runa',x,y,2.1,1.65,0,c,d,.75,mn(.5,t*.5),s,q?6:4);if(o.ti){f=(o.t-((o.tq||0)));if(o.tv!==o.ti){o.tv=o.ti;o.tq=o.t}f=(o.t-o.tq)*5;if(f>0&&f<1)P('estrela',x+sx*.6,y+sy*.6,1.2,1.1,1.1,0,c,d,1,f,s,6)}break;
 case'min':if(z<.05){f=(t*1.4+s)%1;G('mira',x,y,1.5,1.2,0,K.t===1?0xff4a3a:c,d,o.pa!=null?1:.65,o.pa!=null?.9:f*.6,s,0);if(o.pa!=null)P('estrela',x,y,.5,1.6,1.6,0,c,d,1,.2,s,6)}else L('cometa',x-.1,y,z+.8,x,y,z,.18,c,d,.8,.5,s);break;
 case'ond':var N=o.C.n;if(o.i0===(N/2|0)){w=mx(1.5,N*.6*(o.C.sz||1));f=mn(1,t*5)*mn(1,(l-t)*4);for(u=0;u<(q?3:2);u++)A('corte',x-sx*(w*.82+u*.5),y-sy*(w*.82+u*.5),.3+.22*u,m,w*1.15,w*1.15,.25,c,d,f*(1-u*.25),.34+u*.05,s+u,1.1)}if(q||o.i0%2===0)assina(e,x-sx*.4,y-sy*.4,.55,(t*2.2+o.i0*.37)%1,s+Math.floor(t*2.2+o.i0*.37),0);break;
 case'rol':f=(t*2.6)%1;po(x-sx*.7,y-sy*.7,1.1+.2*q,f*.8,s+Math.floor(t*2.6),e.k==='terra'||!q?TERRA:c);if(e.k==='fogo')P('chama',x-sx*.5,y-sy*.5,.9*k,1.3*k,1.6*k,0,c,d,1,.3+.2*f,s,0,.6);else if(q)salta(TIRO[e.k]||'cubo',x-sx*.4,y-sy*.4,.9,f,s+Math.floor(t*2.6),3,1.1,.26,c,d);break;
 case'bom':f=t/l;G('mira',x,y,2*o.rr*.9,1.5*o.rr*.9,0,K.t===1?0xff4a3a:c,d,.85,f,s,0);if((t*(5+f*18)|0)%2)P('brilho4',x,y,z+.45*k,.8,.8,0,OURO,BR,1,.5,s,0,.8);break;
 case'cor':f=t/l;var pp=K.p;if(pp==='cura'||pp==='milagre'||pp==='renasce'){if(f<.15&&pp!=='cura')P('pilar',x,y,2.6,1.5,5.6,0,c,d,.7,f*6,s,0,-.5);G('anel',x,y,1.7,1.3,0,VD,VDC,.85,(f*1.4)%1,s,0);sobe('cruz',x,y,.6,(f*1.3)%1,s,pp==='cura'?2:3,1.8,.42,VD,VDC)}else if(pp==='escudo')P('escudo',x,y,.9,1.9,2.1,0,c,d,.95,f,s,0);else if(pp==='anima'||pp==='gigante'){G('anel',x,y,1.9,1.5,0,0xff5a2a,OC,.8,(f*2)%1,s,0);P('seta',x,y,1.1,1,1.8,0,0xff5a2a,OC,.95,f,s,0)}else if(pp==='pressa'){A('vento',x,y,.15,t*6,.85,.85,0,c,BR,.95,f,s,1);P('seta',x,y,.9,.8,1.4,0,0x4ae0d0,BR,.8,f,s,0)}else sobe('brilho4',x,y,.6,(f*1.6)%1,s,2,1.6,.4,c,d);break;
 case'erg':f=mn(1,t*5)*mn(1,(l-t)*8);for(u=0;u<(q?4:3);u++)A(e.k==='vento'||e.k==='agua'||e.k==='natureza'?'vento':'anel',x,y,.1+z*(u+.3)/3.4,t*8+u,.45+u*.17,.45+u*.17,0,c,d,.85*f,e.k==='vento'||e.k==='agua'||e.k==='natureza'?.5:(t*1.6+u*.25)%1*.7+.1,s+u,1);G('runa',x,y,1.9,1.5,0,c,d,.8*f,.5,s,3);break;
 case'rel':f=mn(1,t*4)*mn(1,(l-t)*4);w=o.r*2;G('runa',x,y,w,w*.8,0,c,d,.95,t<.25?t*.8:l-t<.3?1-(l-t)*.6:.5,s,12);G('runa',x,y,w*.6,w*.48,0,c,d,.8*f,.5,s,-6);L('feixe',x,y,.1,x+C(t*5)*o.r*.8,y+S(t*5)*o.r*.64,.1,.12,d,BR,f,.5,s);L('feixe',x,y,.1,x+C(-t*1.6)*o.r*.5,y+S(-t*1.6)*o.r*.4,.1,.15,c,d,f,.5,s+1);for(u=0;u<6;u++)P('brilho4',x+C(u*1.05)*o.r*.95,y+S(u*1.05)*o.r*.76,.5+.2*S(t*3+u),.5,.5,0,c,d,f,.5,u,0);break;
 case'cam':area(e,x,y,o.r,t,l,s,q);break;
 case'noi':f=mn(1,t*3)*mn(1,(l-t)*3);R.GFX.q('shade',x,y,o.r*2.7,o.r*2.3,0,0xffffff,f);G('portal',x,y,o.r*2.1,o.r*1.7,0,c,d,.6*f,.5,s,1);G('runa',x,y,o.r*2,o.r*1.6,0,c,d,.8*f,.5,s,-7);for(u=0;u<7;u++){var g1=(t*.45+u*.143)%1;P(u%3?'fumaca':'caveira',x+C(u*2.4+t*.4)*o.r*.75,y+S(u*2.4+t*.4)*o.r*.58,.3+g1*2.4,u%3?1.2:.9,u%3?1:.9,0,u%3?0x4a2478:0xb89ad8,u%3?0x2a1040:0xf4e8ff,.9*f,g1,s+u,0)}break;
 case'sug':f=mn(1,t*4)*mn(1,(l-t)*5);w=o.r*1.45;G('portal',x,y,w*1.1,w*.88,0,c,d,.8,t<.2?t*.8:l-t<.2?1-(l-t)*.8:.5,s,1);G('anel',x,y,o.r*2.1,o.r*1.68,0,c,d,.4*f,1-(t*1.4)%1*.85,s,0);for(u=0;u<(q?10:6);u++){var g2=1-(t*1.1+u*.137)%1,aa=u*.9+g2*4;L('cometa',x+C(aa+.35)*o.r*g2*1.12,y+S(aa+.35)*o.r*g2*.9,.3+g2*.6,x+C(aa)*o.r*g2,y+S(aa)*o.r*g2*.8,.3+g2*.5,.13,c,d,f,.5,u)}break;
 case'baf':for(u=0;u<o.q;u++)jorra(e,x,y,1.3,1.5708-(o.a+(u-(o.q-1)/2)*.75+S(t*9)*.12),4.3,t,mn(1,t*8)*mn(1,(l-t)*7),s+u,q);break;
 case'las':E.k2=.6;if(o.len==null)break;f=mn(1,t*8)*mn(1,(l-t)*7);w=K.t&&K.i!=null?1.25:1.2;var ex=x+sx*o.len,ey=y+sy*o.len;if(e.k==='raio')for(u=0;u<2;u++)L('raio',x+sx*.6,y+sy*.6,w,ex,ey,.35,.5+.15*q,c,d,f,.2,s+u*3);else L('feixe',x+sx*.6,y+sy*.6,w,ex,ey,.35,(K.n>2?.17:.26+.08*q)*f+.02,c,d,1,.5,s);P('estrela',ex,ey,.4,1.5+.4*q,1.5+.4*q,T*3,c,d,f,.2+.1*S(t*40),s,7);assina(e,ex,ey,.7,(t*3)%1,s+Math.floor(t*3),0);if(q){var g3=(t*3)%1;A('anel',x+sx*(.6+g3*2),y+sy*(.6+g3*2),w,m,.15,.6+.4*g3,1.35,c,d,.8*f,g3,s,0)}break;
 case'elo':var I=mn(o.pts.length-1,t/.09+.3),fa=mx(0,1-mx(0,t-o.L*.09-.15)/.4),i;for(i=1;i<=Math.ceil(I);i++){var p0=o.pts[i-1],p1=o.pts[i];if(!p1)break;f=mn(1,I-i+1);var qx=p0[0]+(p1[0]-p0[0])*f,qy=p0[1]+(p1[1]-p0[1])*f;L(e.k==='raio'||e.k==='arcano'?'raio':/sombra|natureza|veneno|sangue/.test(e.k)?'cometa':'feixe',p0[0],p0[1],1,qx,qy,1,e.k==='raio'?.42:.2,c,d,fa,e.k==='raio'?.25:.5,s+i);if(f>=1)P('estrela',p1[0],p1[1],1,1.15,1.15,0,c,d,fa,mn(.9,(I-i)*.3),s+i,6)}break;
 case'car':po(x-sx*.5,y-sy*.5,.9,(t*3+s)%1*.8,s+Math.floor(t*3),TERRA);if(q||o.i0%2===0)L('estocada',x-sx*1.6,y-sy*1.6,.8,x-sx*.2,y-sy*.2,.8,.2,c,d,.7,(t*3)%1*.5,s);break;
 case'moe':P('brilho4',x,y,z,.6,.6,0,OURO,BR,1,(t*3)%1,s,0);break}return NQ};
// ---------- soltura, impacto, onda, nascer, sumir, risco ----------
// explosao: ate 1.5 uma bola so; maior que isso vira uma roda de bolas menores
function w9(x,y,r,f,s,c,d){var z=mn(r,1.35)*1.9,u,a,n=r>1.6?mn(6,Math.round(r*1.8)):0;P('explosao',x,y,.4+z*.14,z,z,0,c,d,1,f,s,0);for(u=0;u<n;u++){a=u/n*TAU+s;var g=f*1.3-.08-.14*h(u+s);if(g>0&&g<1)P('explosao',x+C(a)*r*.62,y+S(a)*r*.48,.55,1.9,1.9,0,c,d,1,g,s+u,0)}}
E.mg=function(e,f){var g=e.E,c=g.c,d=cs(g),x=e.x,y=e.y,r=e.r||1,i=1-f,s=e.sd||(e.sd=Math.random()*9),u,k=e.h?2:r>1.75?1:0;switch(e.p){
 case'sol':P('estrela',x,y,.9,r*1.7,r*1.7,0,c,d,1,f,s,e.h?8:5);if(e.h)G('anel',x,y,r*2.4,r*1.9,0,c,d,.85,f,s,0);if(e.h){P('raios',x,y,1,r*3,r*3,0,c,d,.85,f,s,11,-.5);assina(g,x,y,r*.8,f,s,1)}break;
 case'pou':if((g.k==='fogo'||g.k==='luz'&&k)&&r<2.2)w9(x,y,r*.85,f,s,c,d);bate(g,x,y,r,f,s,k);break;
 case'imp':P('explosao',x,y,.7,mn(r,1.6)*1.6,mn(r,1.6)*1.6,0,c,d,1,f,s,0);G('racha',x,y,r*2.6,r*2.1,0,c,d,.95,f,s,10);G('anel',x,y,r*3.3,r*2.6,0,c,d,.95,f,s,0);for(u=0;u<4;u++)po(x+C(u*1.6+s)*r*.95,y+S(u*1.6+s)*r*.72,1.3,f,s+u);if(r>3)for(u=0;u<5;u++)L('estocada',x+C(u*1.257+s)*r*.4,y+S(u*1.257+s)*r*.32,.3,x+C(u*1.257+s)*r*1.15,y+S(u*1.257+s)*r*.9,.8,.22,c,d,1,f,s+u);break;
 case'ond':G('anel',x,y,r*2.05,r*1.62,0,c,d,.95,f,s,0);if(f>.12)G('anel',x,y,r*1.6,r*1.28,0,d,BR,.7,ent(f,.12,1),s+3,0);sobe(TIRO[g.k]&&g.k!=='sombra'?TIRO[g.k]:'brilho4',x,y,r*.75,f,s,e.h?9:5,1.9,.38,c,d);if(e.h)P('pilar',x,y,3.2,r*.34,7,0,c,d,.7,f,s,0,-.5);break;
 case'nas':G('runa',x,y,r*2.4,r*1.9,0,c,d,.95,f,s,3);P('pilar',x,y,1.6,r*1.15,3.6,0,c,d,.75,f,s,0,.3);sobe('cubo',x,y,r*.7,f,s,3,2,.14,c,d);break;
 case'fum':for(u=0;u<3;u++)P('fumaca',x+C(u*2.1+s)*r*.45,y+S(u*2.1+s)*r*.3,.5+u*.4+f*.6,r*1.25,r*1.1,0,u&1?c:0x6a6078,d,.9,mn(1,f*.9+u*.05),s+u,0);A('vento',x,y,.3,s,r*1.05,r*1.05,0,c,d,.9,f,s,1);break;
 case'ris':var a=Math.atan2(e.y2-y,e.x2-x);L('estocada',x,y,.8,e.x2,e.y2,.8,.5*r,c,d,1,f,s);for(u=-1;u<2;u+=2)L('estocada',x-S(a)*u*.5,y+C(a)*u*.5,.7,e.x2-S(a)*u*.5,e.y2+C(a)*u*.5,.7,.13,c,d,.85,mn(1,f+.15),s+u);assina(g,x+(e.x2-x)*.55,y+(e.y2-y)*.55,.8,f,s,k?1:0);P('estrela',e.x2,e.y2,.8,1.4,1.4,0,c,d,1,f,s,6);break;
 default:return 0}return 1};
// preparo: circulo e energia juntando. h3 = ultimate
E.pre=function(x,y,r,f,e,h3,s){var c=e.c,d=cs(e),w=mn(h3?7:4.6,r*(h3?8.5:5.4)),u;G('runa',x,y,w,w*.78,0,c,d,.8,mn(.8,f*.9+.02),s,h3?6:e.k==='fogo'||e.k==='sangue'?3:e.k==='gelo'?6:e.k==='terra'?4:5);if(h3){G('runa',x,y,w*.62,w*.48,0,c,d,.85,mn(.8,f),s,-4);G('anel',x,y,w*1.6,w*1.25,0,c,d,.8,mx(.35,1-f*.7),s,0);P('pilar',x,y,3.4,1.1+f,7.4,0,c,d,.55*f,.4,s,0,-.6)}for(u=0;u<(h3?9:4);u++){var g=1-(f*1.8+u*.21)%1,a=u*2.4+s+g*2;P('cubo',x+C(a)*w*.45*g,y+S(a)*w*.35*g,.3+(1-g)*r*2.6,E.f3?.09:.16,E.f3?.09:.16,a,c,d,mn(1,g*3),.5,u,0)}};
// forma e material dos objetos solidos (balde, espada, boneco...): o ob11 do game.js pergunta por nome e caixa
var OBJ={};[['e','','maca pato lua planeta olho coco ovo cerebro novelo sapo abelha dado0 siri coral cogumelo borboleta corvo morcego peixe boneco lobo gato cacho banana frasco lampada'],['c','','disco tambor balde lata panela prato pires bau0 caneca xicara barril relogio argola roda sino engrenagem luva0'],['','metal','espada adaga foice machado clava tridente ferrao virote ancora parafuso bigorna chave cutelo arpao lamina lama0 corrente grade espora ima escudo martelo balanca'],['','madeira','tronco arvore bananeira escada cadeira trono navio caixa bengala pincel lapis moldura alaude estante raiz'],['','pano','livro papel carta faixa bandeira travesseiro saco luva mala sandalia placa'],['','pedra','tijolo torre lapide estatua servidor terra']].forEach(a=>a[2].split(' ').forEach(n=>OBJ[n]={t:a[0],m:a[1]}));
E.molda=function(n,b){var o=OBJ[n],m=mn(b.w,b.h,b.d),M=mx(b.w,b.h,b.d);if(!o)return b;if(o.t==='e'&&m>.16){b.t='e';b.q=m>.4?2.5:3}else if(o.t==='c'&&Math.abs(b.w-b.d)<.12&&b.h<M*1.7){b.t='c';b.r=.06}if(o.m&&!b.e&&m>.1)b.m=o.m;return b};
// ---------- padroes de sempre (torres, moeda, chefe antigo): um visual pra cada ----------
E.sk=function(e,f){var g=e.E,c=g.c,d=cs(g),x=e.x,y=e.y,X=e.x2==null?x:e.x2,Y=e.y2==null?y:e.y2,r=e.r||2,i=1-f,s=e.sd||(e.sd=Math.random()*9),k=e.h?1:0,T=E.T,u,a=e.a||0,z,q,o,l=e.L;switch(e.p){
 case'some':case'nasce':P('brilho4',x,y,.7+f*.5,r*.7,r*.7,0,c,d,1,f,s,0);sobe('brilho4',x,y,r*.3,f,s,2,1.2,.36,c,d);if(e.p==='nasce')G('anel',x,y,2.2,1.7,0,c,d,.9,f,s,0);break;
 case'renasce':P('pilar',x,y,3,1.8,6.6,0,OURO,OC,.8,f,s,0);G('runa',x,y,3,2.4,0,OURO,OC,.9,f,s,6);sobe('cruz',x,y,.8,f,s,3,2.2,.5,OURO,BR);break;
 case'converte':G('som',x,y,r*2,r*1.6,0,0xff7ab8,BR,1,f,s,0);sobe('coracao',x,y,r*.4,f,s,4,2,.55,0xff4a7a,0xffd0dc);break;
 case'corte':A('corte',x,y,.9,a,r*1.05,r*1.05,.25,c,d,1,f,s,1.35);if(f>.12)A('corte',x,y,.7,a,r*.8,r*.8,-.2,d,BR,.85,ent(f,.12,1),s+2,1.2);assina(g,x+C(a)*r*.7,y+S(a)*r*.6,r*.4,f,s,0);break;
 case'investida':q=E.mg({p:'ris',x:x,y:y,x2:X,y2:Y,r:1.2,E:g,sd:s},f);for(u=0;u<3;u++)po(x+(X-x)*(u+.5)/3,y+(Y-y)*(u+.5)/3,1,f,s+u);break;
 case'salto':G('mira',X,Y,r*2,r*1.6,0,c,d,.9,f,s,0);L('cometa',x+(X-x)*mx(0,f-.3),y+(Y-y)*mx(0,f-.3),S(mx(0,f-.3)*3.1)*2,x+(X-x)*f,y+(Y-y)*f,S(f*3.1)*2+.4,.4,c,d,.8,.5,s);break;
 case'impacto':E.mg({p:'imp',x:x,y:y,r:r*.85,E:g,sd:s},f);break;
 case'explosao':w9(X,Y,r*.9,f,s,c,d);bate(g,X,Y,r*.8,f,s,1);break;
 case'giro':for(u=0;u<2;u++)A('corte',x,y,.6+u*.5,T*13+u*3.1,r,r,u?.15:-.1,c,d,env(f,.1,.25),.4,s+u,1.5);G('anel',x,y,r*2.1,r*1.7,0,c,d,.7,(f*3)%1,s,0);break;
 case'disparo':case'leque':case'onda':case'diluvio':E.mg({p:'sol',x:x+C(a)*.7,y:y+S(a)*.7,r:1.3,h:k,E:g,sd:s},f);break;
 case'chuva':G('runa',X,Y,r*2,r*1.6,0,c,d,.85,f,s,5);for(u=0;u<8;u++){o=(f*3+u*.125)%1;z=X+C(u*2.4+s)*r*(.25+.6*h(u));q=Y+S(u*2.4+s)*r*.75*(.25+.6*h(u));if(o<.8)L(g.k==='raio'?'raio':'cometa',z+.5*(1-o),q,(1-o/.8)*7+1.2,z,q,(1-o/.8)*7,.24,c,d,1,.45,s+u);else assina(g,z,q,.7,(o-.8)*5,s+u,0)}break;
 case'cadeia':for(u=1;u<e.pts.length;u++){z=e.pts[u-1];q=e.pts[u];L('raio',z[0],z[1],.8,q[0],q[1],.8,.42,c,d,1,f*.8,s+u);P('estrela',q[0],q[1],.8,1.2,1.2,0,c,d,1,f,s+u,6)}break;
 case'feixe':L('feixe',x,y,.95,X,Y,.6,.36+.14*k,c,d,1,f,s);P('estrela',X,Y,.6,2,2,T,c,d,1,f,s,7);assina(g,X,Y,.9,f,s,k);if(k)A('anel',x+C(a)*(1+f*3),y+S(a)*(1+f*3),.9,a,.2,.9,1.35,c,d,.9,f,s,0);break;
 case'zona':area(g,X,Y,r,f*l,l,s,k);break;
 case'puxao':case'buraco':z=env(f,.15,.2);G('portal',X,Y,r*1.5,r*1.2,0,c,d,.85,.5*z,s,1);for(u=0;u<8;u++){o=1-(T*1.3+u*.137)%1;q=u*.8+o*4;L('cometa',X+C(q+.35)*r*o*1.1,Y+S(q+.35)*r*o*.88,.4,X+C(q)*r*o,Y+S(q)*r*o*.8,.4,.14,c,d,z,.5,u)}break;
 case'meteoro':G('mira',X,Y,r*2,r*1.6,0,0xff4a3a,0xffd0c0,.95,f,s,0);L('cometa',X+i*5+1.4,Y,i*15+4,X+i*5,Y,i*15+.5,1.1,c,d,1,.5,s);P(g.k==='terra'||g.k==='fogo'?'pedra':'explosao',X+i*5,Y,i*15+.6,1.9,1.9,T*6,g.k==='fogo'?0x6a4038:c,d,1,.27,2,0,1);break;
 case'execucao':P('corte',X,Y,1,3*(1+.2*k),3*(1+.2*k),.8,c,d,1,f,s,1.4);P('corte',X,Y,1,3*(1+.2*k),3*(1+.2*k),3.94,d,BR,1,mx(.05,f-.1),s+2,1.4);P('caveira',X,Y,1.9+f*1.2,1.1,1.1,0,c,0xf4e8ff,1,f,s,0,1);break;
 case'dreno':G('anel',x,y,r*2*i+.6,r*1.6*i+.5,0,c,d,.9,.5,s,0);for(u=0;u<7;u++){q=u*.9+s;L('cometa',x+C(q+f)*r*(i+.12),y+S(q+f)*r*.8*(i+.12),.8,x+C(q+f)*r*i,y+S(q+f)*r*.8*i,.8,.18,0xd42a2a,0xffb0a0,1,.5,u)}break;
 case'atordoar':G('racha',x+C(a),y+S(a),r*2,r*1.6,0,c,d,.95,f,s,9);G('anel',x+C(a),y+S(a),r*2.2,r*1.75,0,c,d,.9,f,s,0);assina(g,x+C(a),y+S(a),r*.75,f,s,k);sobe('brilho4',x+C(a),y+S(a),r*.6,f,s+3,4,2,.5,0xffb82e,OC,5);break;
 case'prender':z=mn(.7,f);for(u=0;u<8;u++){q=u*.785+s;P(g.k==='gelo'?'cristal':'espinho',X+C(q)*r*.75,Y+S(q)*r*.6,.65,g.k==='gelo'?.5:1.1,1.5,C(q)*.2,c,d,1,f,s+u,3)}G(g.k==='veneno'||g.k==='aco'?'teia':'runa',X,Y,r*2,r*1.6,0,c,d,.8,z,s,4);break;
 case'grito':G('som',x,y,r*2,r*1.6,0,c,d,1,f,s,0);A('som',x,y,1.2,s,r*.6,r*.6,0,c,d,.9,mn(1,f*1.3),s,0);break;
 case'cura':case'milagre':q=e.p==='milagre';G('runa',x,y,r*1.6,r*1.28,0,VD,VDC,.8,f,s,6);G('anel',x,y,r*2,r*1.6,0,VD,VDC,.9,f,s,0);sobe('cruz',x,y,r*.75,f,s,q?12:6,2.2,.52,VD,VDC);if(q)P('pilar',x,y,4.6,2.6,9.6,0,c,d,.8,f,s,0,-.3);break;
 case'escudo':G('anel',x,y,r*2,r*1.6,0,c,d,.9,f,s,0);P('escudo',x,y,1.2,r*1.1,r*1.1,0,c,d,.7,f,s,0);break;
 case'furia':case'veloz':q=e.p==='furia'?0xff4a2a:0x3ad8c8;G('anel',x,y,r*2,r*1.6,0,q,OC,.95,f,s,0);for(u=0;u<5;u++)P('seta',x+C(u*2.4+s)*r*(.25+.5*h(u)),y+S(u*2.4+s)*r*.75*(.25+.5*h(u)),1.1+f*.8,.8,1.5,0,q,OC,1,f,s+u,0);break;
 case'invocar':case'exercito':G('runa',x,y,r*2.2,r*1.75,0,c,d,.95,f,s,e.p==='exercito'?8:5);P('pilar',x,y,2.4,1.6,5,0,c,d,.7,f,s,0,-.3);sobe('cubo',x,y,r*.8,f,s,6,2.4,.16,c,d);break;
 case'cataclismo':G('runa',X,Y,r*2,r*1.6,0,c,d,.95,mn(.8,f),s,8);G('runa',X,Y,r*1.2,r*.96,0,c,d,.9,mn(.8,f),s,-5);G('mira',X,Y,r*2.1,r*1.7,0,0xff4a3a,0xffd0c0,.8,f,s,0);P('pilar',X,Y,5,.6+f*2.4,10.4,0,c,d,.75,mn(.7,f),s,0,-.3);for(u=0;u<9;u++){o=1-(f*1.7+u*.11)%1;q=u*2.4+o*3;P('cubo',X+C(q)*r*o,Y+S(q)*r*.8*o,.4+(1-o)*2.6,.2,.2,q,c,d,1,.5,u,0)}break;
 case'queda':P('pilar',x,y,4.4,r*.9,9.2,0,c,d,.85,f,s,0,-.2);if(g.k==='raio')L('raio',x+S(s)*2,y,12,x,y,0,.6,c,d,1,f*.8,s);bate(g,x,y,r*.75,f,s,k);break;
 case'tempestade':z=env(f,.08,.08);G('runa',X,Y,r*2,r*1.6,0,c,d,.6*z,.5,s,7);for(u=0;u<4;u++)P('fumaca',X+C(u*1.6+T*.5)*r*.5,Y+S(u*1.6+T*.5)*r*.3,8.5,3.6,2,0,g.k==='fogo'?0x5a3a34:0x59627a,c,.8*z,.3,s+u,0,2);if((T*5|0)%3===0)L('raio',X+S(T*9)*r*.5,Y,8,X+S(T*17)*r*.6,Y+C(T*13)*r*.4,0,.4,c,d,z*.9,(T*5)%1,s+(T*5|0));break;
 case'tempo':E.obj({u:'rel',r:r,l:l,sd:s,C:{g3:k,sup:1}},x,y,0,0,0,f*l,1,g);break;
 case'avatar':P('pilar',x,y,5,3,10.4,0,c,d,.85,f,s,0,-.4);G('anel',x,y,8,6.4,0,c,d,.95,f,s,0);G('runa',x,y,5.4,4.3,0,c,d,.95,f,s,6);P('raios',x,y,1.4,5,5,0,c,d,.8,f,s,11,-.5);sobe('cubo',x,y,2,f,s,8,3.4,.18,c,d);break;
 case'eclipse':z=env(f,.08,.08);R.GFX.q('shade',x,y,r*2.8,r*2.3,0,0xffffff,.8*z);G('portal',x,y,r*2,r*1.6,0,c,0xe2b8ff,.6*z,.5,s,-1);G('runa',x,y,r*2,r*1.6,0,c,0xe2b8ff,.8*z,.5,s,-7);P('portal',x,y,7.6,3.6,3.6,0,0xb060ff,0xf0d8ff,z,.5,s,1,1);for(u=0;u<6;u++){o=(T*.5+u*.17)%1;P(u%3?'fumaca':'caveira',x+C(u*2.4)*r*.7,y+S(u*2.4)*r*.55,.3+o*2.2,1,.9,0,u%3?0x4a2478:0xb89ad8,u%3?0x2a1040:0xf4e8ff,.9*z,o,s+u,0)}break;
 case'julgamento':G('mira',x,y,r*2*ee(f*2),r*1.6*ee(f*2),0,c,d,.85,.3+f*.6,s,0);P('brilho4',x,y,3.8,2.6,2.6,0,c,d,1,f,s,5,.8);P('raios',x,y,3.8,3.4,3.4,0,c,d,.8,f,s,9,.6);break;
 case'reviver':G('runa',x,y,r*2,r*1.6,0,c,d,.95,f,s,8);P('pilar',x,y,5,3,10.4,0,c,d,.85,f,s,0,-.3);sobe('cruz',x,y,r*.6,f,s,8,3,.55,OURO,BR);P('raios',x,y,1.6,5,5,0,c,d,.8,f,s,11,-.4);break;
 default:return 0}return 1};
// objeto de energia desenhado em pixel no lugar do bloquinho. devolve 1 se desenhou
var FM={chama:1,foguinho:1,fogueira:1,raio:1,orbe:1,bolha:1,estrela:1,nota:1,gelo:1,lasca:1,iceberg:1,floco:1,neve:1,pedra:1,terra:1,folha:1,petala:1,pena:1,gota:1,tinta:1,espinho:1,estaca:1,redemoinho:1,fumaca:1,nuvem:1,caveira:1,moeda:1,flecha:1,virote:1,lanca:1,foguete:1,teia:1,coracao:1,sol:1,garra:1,runa:1,semente:1,areia:1,onda:1,bala:1};
E.forma=function(n,el,x,y,z,ya,p,ro,k){if(!FM[n])return 0;k*=E.k2;if(k<.12)return 1;var e=EL[el]||EL.arcano,c=e.c,d=cs(e),T=E.T,s=(x*3.1+y*1.7)%7,cp=C(p),dx=S(ya)*cp,dy=C(ya)*cp,dz=-S(p),m=E.f3?0:Math.atan2(dy-dz*.9,dx),w,pr=.55;switch(n){
 case'chama':case'foguinho':case'fogueira':P('chama',x,y,z+.38*k,1*k,1.55*k,0,0xff7a1f,0xffe25a,1,.3,s*0+k,0,pr);break;
 case'raio':P('bolt',x,y,z+.25*k,.95*k,1.7*k,m?C(m)*.3:0,0xffc21e,0xfff6b0,1,.5,1,0,pr);break;
 case'orbe':P('explosao',x,y,z,1.15*k,1.15*k,0,c,d,1,.27+.03*S(T*9),2,0,pr);break;
 case'bolha':P('escudo',x,y,z,1.15*k,1.15*k,0,c,d,1,.45,1,0,pr);break;
 case'estrela':P('brilho4',x,y,z,1.25*k,1.25*k,S(T*4)*.3,c===0x5aa8ff?OURO:c,d,1,.5,1,5,pr);break;
 case'nota':P('nota',x,y,z,1.15*k,1.15*k,S(T*7+x)*.22,c,d,1,.5,1,0,pr);break;
 case'gelo':case'lasca':P('cristal',x,y,z,.52*k,1.65*k,m+1.5708,n==='gelo'?0x7fd8ff:c,n==='gelo'?BR:d,1,.5,1,0,pr);break;
 case'iceberg':P('gelo',x,y,z+.1*k,1.5*k,1.9*k,0,0x7fd8ff,BR,1,.5,1,0,pr);break;
 case'floco':P('estrela',x,y,z,1.15*k,1.15*k,T*1.5,0x7fd8ff,BR,1,.12,0,6,pr);break;
 case'neve':P('pedra',x,y,z,1.1*k,1.1*k,T*5,0xd4eaf6,BR,1,.5,1,0,pr);break;
 case'pedra':case'terra':case'areia':case'semente':w=n==='semente'?.7:1.15;P('pedra',x,y,z,w*k,w*k,ro+(p?p*.6:0),n==='semente'?0x8a6a3a:n==='pedra'?0x9a8c7c:0xa9743f,n==='pedra'?0xd4c8b8:0xe8c48a,1,.5,k,0,pr);break;
 case'folha':case'petala':P('folha',x,y,z,1.15*k,.62*k,m+S(T*6+x)*.35,n==='petala'?0xff8ac8:0x5fc24a,n==='petala'?0xffe0f0:0xd4ff8a,1,.5,1,0,pr);break;
 case'pena':P('pena',x,y,z,1.4*k,.6*k,m+S(T*5+x)*.25,c,d,1,.5,1,0,pr);break;
 case'gota':case'tinta':P('gota',x,y,z,.85*k,1*k,p>.6?0:m+1.5708,n==='tinta'?0x34386a:c,n==='tinta'?0x9aa4ff:d,1,.5,1,0,pr);break;
 case'espinho':case'estaca':w=n==='estaca'?[0x8a5a30,0xe0b484]:el==='natureza'||el==='veneno'?[0x4a9a3a,0xc8ff7a]:[c,d];if(p<-.5)P('espinho',x,y,z+.55*k,1.25*k,1.7*k,0,w[0],w[1],1,.5,x,3,pr);else P('cristal',x,y,z,.42*k,1.5*k,m+1.5708,w[0],w[1],1,.5,1,0,pr);break;
 case'redemoinho':for(w=0;w<3;w++)A('vento',x,y,z+(w-.7)*.55*k,T*6+w,(.35+w*.22)*k,(.35+w*.22)*k,0,c,d,1,.4,w,1);break;
 case'fumaca':case'nuvem':P('fumaca',x,y,z,1.5*k,1.15*k,0,n==='nuvem'?0xc4d0e4:c,n==='nuvem'?BR:d,.95,.3,1,0,pr);break;
 case'caveira':P('caveira',x,y,z,1.15*k,1.15*k,ro*.5,0xd4c4e8,BR,1,.5,1,0,pr);break;
 case'moeda':P('moeda',x,y,z,.95*k,.95*k,0,OURO,OC,1,.5,1,ya*2+T*6,pr);break;
 case'flecha':case'virote':case'lanca':w=n==='lanca'?1.05*k:.85*k;L('flecha',x-dx*w,y-dy*w,z-dz*w,x+dx*w,y+dy*w,z+dz*w,n==='lanca'?.22*k:.19*k,0x9a6a3a,0xe8eef4,1,.5,1,n==='lanca'?1:n==='virote'?2:0);break;
 case'foguete':L('foguete',x-dx*.95*k,y-dy*.95*k,z-dz*.95*k,x+dx*.75*k,y+dy*.75*k,z+dz*.75*k,.36*k,0xd8443a,0xffd35a,1,.5,1,0);break;
 case'teia':if(z<.6)G('teia',x,y,1.7*k,1.35*k,0,0xc8d0dc,BR,.9,.5,1,0);else P('teia',x,y,z,1.4*k,1.4*k,T,0xc8d0dc,BR,.95,.5,1,0,pr);break;
 case'coracao':w=1+.12*S(T*9);P('coracao',x,y,z,1.05*k*w,1*k*w,0,0xf03a5a,0xffc0cc,1,.5,1,0,pr);break;
 case'sol':k=mn(k,2.7);P('raios',x,y,z,2.1*k,2.1*k,T,0xffa22e,OC,.9,.22,1,9,-.1);P('explosao',x,y,z,1.2*k,1.2*k,0,0xff8a1e,OC,1,.25,2,0,pr);break;
 case'garra':P('garra',x,y,z,1.4*k,1.4*k,m,c,d,1,.3,1,0,pr);break;
 case'bala':P('bomba',x,y,z,1.05*k,1.05*k,S(T*4+x)*.3,0xff7a1f,0xffe25a,1,.5,1,0,pr);break;
 case'onda':P('onda',x,y,z+.25*k,2*k,1.7*k,0,0x2f8fe0,0xd8f6ff,1,.5,x,0,pr);break;
 case'runa':P('runa',x,y,z,1.25*k,1.25*k,0,c,d,1,.5,1,4,pr);break}return 1};
})(typeof window!=='undefined'?window:globalThis);
