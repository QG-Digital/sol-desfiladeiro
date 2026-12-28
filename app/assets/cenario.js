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
function build(m,th,sd){var C=R.C3,W=m.W,H=m.H,Z=P[th],hh=(a,b)=>{var n=Math.sin(a*127.1+b*311.7+m.id)*43758.5;return n-Math.floor(n)},OP=new Uint8Array((W+2)*(H+6)),op=(a,b)=>OP[(b+3)*(W+2)+a+1],u,v,i;
 for(v=-3;v<H+3;v++)for(u=-1;u<=W;u++){var uu=Math.max(0,Math.min(W-1,u)),vv=Math.max(0,Math.min(H-1,v)),k=vv*2*W*2+uu*2;OP[(v+3)*(W+2)+u+1]=(sd[k]+sd[k+1]+sd[k+W*2]+sd[k+W*2+1])/4<-.1?1:0}
 var HT=new Float32Array(W*H),ht=(a,b)=>a<0||b<0||a>=W||b>=H?(b>=H?0:Z.h):HT[b*W+a];
 for(v=0;v<H;v++)for(u=0;u<W;u++)if(!op(u,v)){var dn=1;while(dn<5&&v-dn>=0&&!op(u,v-dn))dn++;var side=(op(u-1,v)||op(u+1,v))?-.25:0,big=Math.sin(u*.31+m.id)*Math.cos(v*.27+m.id*.7);HT[v*W+u]=Math.max(.3,Math.min(Math.round((Z.h+side+big*.6+(hh(u>>1,v>>1)-.5)*.5)*4)/4,v-dn<0?9:[.3,.8,1.35,9,9][dn-1]))}
 var CK=[],LI=[],cur=null,CHR=8;
 function chunk(v0){var q=[];CK.push({y0:v0,q:q});return q}
 // guarda caixas; so depois sabe quantas sao
 function B(x,y,z,w,h,d,c,o){cur.push([x,y+h/2,z,w/2,h/2,d/2,typeof c==='string'?R.RIG.hex(c):c,o&&o.e?255:0,o&&o.f!=null?o.f:42,o&&(o.rx||o.ry||o.rz)?C.mat(o.rx||0,o.ry||0,o.rz||0):null])}
 function arvore(x,z,y,s,cs,r){B(x,y,z,.3*s,1.0*s,.3*s,'#6b4629');B(x+.05,y,z+.02,.12*s,1.0*s,.31*s,'#7d5434');var n=y+.75*s;B(x,n,z,1.7*s,.55*s,1.5*s,cs[0]);B(x-.12*s,n+.45*s,z+.05*s,1.35*s,.55*s,1.25*s,cs[1]);B(x+.45*s,n+.2*s,z+.3*s,.7*s,.5*s,.8*s,cs[1]);B(x+.1*s,n+.92*s,z,.85*s,.45*s,.8*s,cs[2]);if(r>.5)B(x-.6*s,n+.15*s,z+.35*s,.6*s,.4*s,.6*s,cs[2]);if(r>.8)for(var q=0;q<3;q++)B(x+(q-1)*.45*s,n+.35*s+q%2*.3*s,z+.72*s,.16,.16,.16,r>.9?'#ff5a4a':'#ffd35a')}
 function pinho(x,z,y,s,nv){B(x,y,z,.24*s,.6*s,.24*s,'#5a3d2a');[[1.5,.45,.4],[1.15,.45,.85],[.8,.42,1.28],[.42,.45,1.68]].forEach((q,n)=>{B(x,y+q[2]*s,z,q[0]*s,q[1]*s,q[0]*.9*s,['#24565a','#2c666a','#367678','#428688'][n]);if(nv){B(x,y+(q[2]+q[1])*s-.02,z+q[0]*.45*s-.1,q[0]*1.02*s,.12*s,.24*s,'#f4fbff');if(n===3)B(x,y+(q[2]+q[1])*s,z,.44*s,.12*s,.4*s,'#ffffff')}})}
 function seca(x,z,y,s){B(x,y,z,.22*s,1.5*s,.22*s,'#4a3b2e');B(x+.35*s,y+.95*s,z,.75*s,.13*s,.13*s,'#55452f',{rz:.5});B(x-.3*s,y+1.2*s,z,.65*s,.12*s,.12*s,'#4a3b2e',{rz:-.6});B(x-.45*s,y+.95*s,z+.05,.07,.5*s,.07,'#6f8a4a')}
 function cacto(x,z,y,s){B(x,y,z,.36*s,1.5*s,.36*s,'#4f8f3c');B(x+.38*s,y+.6*s,z,.45*s,.24*s,.26*s,'#4f8f3c');B(x+.52*s,y+.7*s,z,.24*s,.6*s,.26*s,'#5fa348');B(x-.36*s,y+.35*s,z,.42*s,.22*s,.24*s,'#457f35');B(x-.48*s,y+.42*s,z,.22*s,.5*s,.24*s,'#5fa348');B(x,y+1.5*s,z,.2*s,.12*s,.2*s,'#f28ab8')}
 function cristal(x,z,y,s,c){B(x,y,z,.3*s,1.2*s,.3*s,c,{e:1,ry:.6,rz:.12});B(x+.3*s,y,z+.1,.2*s,.75*s,.2*s,mix(c,'w',.3),{e:1,ry:.3,rz:-.35});B(x-.26*s,y,z+.12,.18*s,.6*s,.18*s,mul(c,.85),{e:1,ry:.9,rz:.4})}
 function pilar(x,z,y,s,r){B(x,y,z,.9*s,.22,.9*s,'#b8a986');var hq=(.7+r*1.3)*s;B(x,y+.2,z,.62*s,hq,.62*s,'#e3d7b6');B(x+.12*s,y+.2,z+.02,.1*s,hq,.62*s,'#c9bb95');B(x-.16*s,y+.2,z+.02,.1*s,hq,.62*s,'#c9bb95');if(r>.55)B(x,y+.2+hq,z,.95*s,.26,.95*s,'#efe5c9');else B(x+.1,y+.2+hq,z,.4*s,.16,.5*s,'#d8caa6',{rz:.2})}
 function cogu(x,z,y,s,c){B(x,y,z,.2*s,.5*s,.2*s,'#e8dcc0');B(x,y+.45*s,z,.75*s,.28*s,.7*s,c);B(x,y+.7*s,z,.45*s,.14*s,.42*s,mul(c,1.2));B(x-.18*s,y+.66*s,z+.12,.12*s,.1*s,.12*s,'#fff6e0',{e:1})}
 function barril(x,z){B(x,0,z,.6,.72,.6,'#8a5a30');B(x,.12,z,.64,.09,.64,'#4a4f58');B(x,.5,z,.64,.09,.64,'#4a4f58');B(x,.72,z,.5,.04,.5,'#b07a45')}
 function caixa(x,z,s){B(x,0,z,s,s,s,'#a87440');B(x,0,z+.01,s*1.02,.1,s*1.02,'#6b4629');B(x,s-.1,z+.01,s*1.02,.1,s*1.02,'#6b4629')}
 var cp=[['#2f6b2c','#3f8534','#58a042'],['#285a30','#357440','#4c9150'],['#4a6b22','#648a2e','#86a93e'],['#3a7a3a','#57994a','#79b85c']];
 for(var v0=0;v0<H;v0+=CHR){cur=chunk(v0);for(v=v0;v<Math.min(H,v0+CHR);v++)for(u=0;u<W;u++){var r=hh(u+31,v+17),r2=hh(v+3,u+91),x=u+.5,z=v+.5;
  if(!op(u,v)){var h=ht(u,v),hs=ht(u,v+1),he=ht(u+1,v),hw=ht(u-1,v),bl=hs<h||he<h||hw<h;var c=Z.t[(hh(u,v+5)*3)|0];c=mul(c,([.8,.92,.94,.95,.93,1,.95,.84][th])*(.95+h*.04+r*.05));cur.push([x,h,z,.5,.001,.5,c,0,8,null]);
   // lado de frente em blocos empilhados; lado leste so pra sombra
   if(hs<h){for(var y=h;y>hs+.01;){var lh=th===2||th===4||th===6?(y===h?.3:.7):.5,y1=Math.max(hs,y-lh),n=y===h?0:1+Math.min(2,((h-y)*.9+hh(u*3,Math.round(y*4)+v)*1.3)|0),cs=Z.s[n];cs=mul(cs,.92+hh(u+Math.round(y*7),v)*.16);cur.push([x,(y+y1)/2,v+1-.02,.5,(y-y1)/2,.02,cs,0,32,null]);y=y1}
    var wide=h-hs;if(op(u,v+1)&&wide>.9){
     if(th===3&&u%6===2){B(x,h*.3,v+1.02,.5,.8,.05,['#a8322a','#3a5fa8','#7a3a8a'][(u/6|0)%3]);B(x,h*.3+.3,v+1.05,.2,.24,.03,'#ffc531',{e:0});B(x,h*.3+.78,v+1.04,.66,.08,.08,'#6b4629')}
     if(th===5&&hh(u,3)>.8){B(x,0,v+1.0,.4,h,.06,'#ff6a1a',{e:1});B(x+.05,0,v+1.02,.16,h*.9,.06,'#ffd35a',{e:1})}
     if(th===5&&r>.86)B(x-.2,h*.45,v+1.0,.5,.12,.05,'#ff7a2a',{e:1});
     if(th===4&&r<.55)for(i=0;i<3;i++){var ih=.25+hh(u+i,v)*.5;B(u+.2+i*.3,h-.12-ih,v+1.03,.12,ih,.1,'#d8f3ff',{e:0})}
     if(th===6&&r<.4){B(x-.2,h*.25,v+1.02,.1,h*.7,.05,'#6f9a45');B(x+.15,h*.45,v+1.02,.09,h*.5,.05,'#84b052')}
     if(th===7&&u%5===0){B(x,0,v+1.06,.62,h-.1,.2,'#e6dabc');B(x,h-.22,v+1.08,.86,.24,.28,'#f3ead2');B(x,0,v+1.08,.8,.2,.26,'#c6b78f')}
     if(th===7&&r>.75)B(x+.25,h*.3,v+1.02,.3,h*.65,.05,'#6f8f4a');
     if(th===1&&r>.83){B(x,h*.35,v+1.0,.22,.2,.06,r2>.6?'#ffd23f':r2>.3?'#6fe0ff':'#ff6a5a',{e:1});B(x-.25,h*.55,v+1.0,.14,.13,.05,r2>.6?'#ffe27a':r2>.3?'#bff3ff':'#ff9a8a',{e:1})}
     if(th===0&&r>.9){B(x,h*.35,v+1.0,.34,.3,.05,'#e8dcc0');B(x-.07,h*.35+.12,v+1.03,.07,.08,.03,'#3a2620');B(x+.08,h*.35+.12,v+1.03,.07,.08,.03,'#3a2620')}
     if((th===3?u%8===5:u%19===11)&&(th===3||th===7||th===1)){B(x,h*.42,v+1.1,.12,.5,.12,'#6b4222');B(x,h*.42-.02,v+1.05,.24,.1,.2,'#4a4f58');LI.push([x,v+1.1-(h*.42+.5)*.9])}}}
   if(he<h)cur.push([u+1-.02,(h+he)/2,z,.02,(h-he)/2,.5,c,0,2,null]);
   // em cima do paredao
   var dn2=v>1&&!op(u,v-1)&&!op(u,v-2);
   if(dn2||v<2){if(th===2){if((u+v)%2===0&&r<.62)arvore(x+(r2-.5)*.6,z+(r-.3)*.4,h,.95+r2*.55,cp[(r2*4)|0],r2);else if(r>.9)B(x,h,z,.4,.25,.35,'#e0566a')}
    else if(th===4&&r<.12)pinho(x,z,h,1+r2*.5,1);else if(th===6){if(r<.07)seca(x,z,h,1.1+r2*.5);else if(r<.2)arvore(x,z,h-.3,.7+r2*.3,['#3a4a24','#4c6030','#66803e'],0);else if(r>.95)cogu(x,z,h,.9,r2>.5?'#b84ad0':'#5ad0c0')}
    else if(th===0){if(r<.045)cacto(x,z,h,.9+r2*.5);else if(r>.97){B(x,h,z,.7,.5,.6,'#c9784a');B(x+.2,h+.4,z,.4,.4,.4,'#e2a066')}}
    else if(th===5){if(r<.05)cristal(x,z,h,1,'#ff6a1a');else if(r<.12)B(x,h,z,.5,.6+r2*.9,.5,'#2f242b',{ry:r2});else if(r>.93)cur.push([x,h+.01,z,.42,.012,.4,0xff7a2a,255,8,null])}
    else if(th===1){if(r<.05)cristal(x,z,h,.8+r2*.5,r2>.5?'#6fe0ff':'#c98aff');else if(r>.94)B(x,h,z,.7,.4+r2*.4,.6,'#5d5a69',{ry:r2})}
    else if(th===3){if(r<.03){B(x,h,z,.5,.9,.5,'#38334b');B(x,h+.9,z,.34,.3,.34,'#8a5cff',{e:1})}else if(r>.96)B(x,h,z,.8,.3,.6,'#443e5a')}
    else if(th===7){if(r<.05)pilar(x,z,h,1,r2);else if(r<.1)arvore(x,z,h,.7,['#7a8a3a','#93a24a','#b0bb62'],0);else if(r>.95)B(x,h,z,.8,.35,.5,'#b5a57e',{ry:r2})}}}
  else{ // chao: miudezas
   var fre=op(u,v-1)&&op(u,v+1)&&op(u-1,v)&&op(u+1,v);
   if(fre&&r>.991){if(th===0)r2>.5?cacto(x,z,0,.65):(B(x,0,z,.5,.22,.36,'#efe3c4'),B(x+.25,.05,z+.05,.24,.26,.26,'#efe3c4'));else if(th===1)r2>.5?cristal(x,z,0,.5,'#6fe0ff'):B(x,0,z,.8,.45,.7,'#7b7887',{ry:r2});else if(th===2){B(x,0,z,.6,.4,.6,'#6b4629');B(x,.4,z,.5,.04,.5,'#c99a5b')}else if(th===3)r2>.5?barril(x,z):caixa(x,z,.65);else if(th===4)cristal(x,z,0,.55,'#9fe2ff');else if(th===5)B(x,0,z,.6,.6,.5,'#2f242b',{ry:r2});else if(th===6)cogu(x,z,0,.7,'#b84ad0');else pilar(x,z,0,.62,r2*.5)}
   else if(r>.93&&fre){var a=r2*.6-.3;if(th===2){B(x+a,0,z,.07,.3,.07,'#7fc04a');B(x+a+.12,0,z+.1,.07,.22,.07,'#6aa83e');B(x+a-.1,0,z+.05,.07,.25,.07,'#8fce58');if(r>.97)B(x+a,.3,z,.16,.12,.14,['#ffe27a','#f28ab8','#ffffff','#8ad0ff'][r2*4|0])}else if(th===6){B(x+a,0,z,.06,.42,.06,'#8a9a4a');B(x+a+.1,0,z,.06,.34,.06,'#75863e')}else if(th===7){B(x+a,0,z,.3,.12,.24,'#b5a57e');if(r>.96)B(x+a+.2,0,z+.1,.07,.26,.07,'#8f9f56')}else B(x+a,0,z+a,.22+r2*.14,.12+r2*.08,.2,Z.s[1+(r2*3|0)])}}}}
 var out=CK.map(c=>{var G=C.geo(c.q.length);G.tx=16;c.q.forEach(b=>C.box(G,b[9]||I3,b[0],b[1],b[2],[b[3],b[4],b[5]],b[6],b[7],0,null,b[8]));return C.up(G,{y0:c.y0,y1:c.y0+CHR,nq:c.q.length})});
 return{ck:out,li:LI,h:(x,y)=>{x|=0;y|=0;return x<0||y<0||x>=W||y>=H?0:HT[y*W+x]},op:(a,b)=>op(a|0,b|0)}}
R.CENARIO={build};
})(typeof window!=='undefined'?window:globalThis);
