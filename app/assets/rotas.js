// Entradas e caminhos: a horda chega em bandos, por lados diferentes, cada bando com a sua rota.
// O objetivo e um so (o castelo), mas tem quem corte caminho, quem de a volta e quem se perca.
(function(R){'use strict';
var M=R.SIM,G=M.Game.prototype;
function ponto(e,f){var h=e.l==='e'||e.l==='d';return{x:e.x+(h?0:f),y:e.y+(h?f:0)}}
G.portoes=function(){var g=this;g.gate=[];g.ent.forEach(function(e,i){e.i=i;e.p=[];for(var f=-3;f<=3;f+=1){var p=ponto(e,f);if(p.x>.5&&p.y>.3&&p.x<g.W-.5&&p.y<g.H-.5&&g.co[g.cell(p.x,p.y)]&&g.sample(p.x,p.y)<-.5){p.e=i;e.p.push(p);g.gate.push(p)}}});g.ent=g.ent.filter(function(e){return e.p.length})};
// campos de caminho feitos aos poucos, um por passo, pra nao travar ao abrir o mapa
G.rotas=function(){var g=this,n=g.x.length;if(!g.rt){g.rt=new Uint8Array(n);g.wp=new Int8Array(n);g.wn=new Uint8Array(n);g.wt=new Float32Array(n);g.pz=new Float32Array(n);g.sx9=new Float32Array(n);g.sy9=new Float32Array(n);g.sn9=new Uint8Array(n)}g.fv=[];g.fw=[];g.dw=[];g.wpt=[];g.bnd=null;g.at9=null;g.att=0;g.pen=new Float32Array(g.FW*g.FH);g.q9=[];
 var nv=[2,3,3,4][g.map.s],nw=[2,3,4,5][g.map.s],i,t=0;for(i=0;i<nv;i++)g.q9.push(['v',i]);
 // pontos de quem se perde: becos e cantos longe do castelo
 while(g.wpt.length<nw&&t++<400){var x=3+Math.random()*(g.W-6),y=4+Math.random()*(g.H-9),c=g.cell(x,y);if(g.sample(x,y)<-1.6&&g.db[c]<1e5&&g.db[c]>14&&g.dg[c]>9&&g.wpt.every(function(p){return Math.hypot(p[0]-x,p[1]-y)>Math.min(g.W,g.H)*.22})){g.wpt.push([x,y]);g.q9.push(['w',g.wpt.length-1])}}};
G.rota1=function(){var g=this,q=g.q9.shift(),n=g.FW*g.FH,i;if(!q)return;if(q[0]==='w'){var p=g.wpt[q[1]],d=g.dij([g.cell(p[0],p[1])]);g.dw[q[1]]=d;g.fw[q[1]]=g.flow(d,1);return}
 // cada rota nova foge de onde as outras ja passam
 var ex=new Float32Array(n),sx=Math.random()*99,FW=g.FW;for(i=0;i<n;i++)if(g.co[i]){var u=(i%FW)*g.FS/9,v=(i/FW|0)*g.FS/9;ex[i]=g.pen[i]+Math.max(0,Math.sin(u*1.7+sx)*Math.cos(v*1.3+sx*1.7))*(q[1]?1.6:.5)}
 var F=g.flow(g.dij(g.cc,null,ex),1);g.fv[q[1]]=F;g.ent.forEach(function(e){var p=e.p[e.p.length>>1],x=p.x,y=p.y,st=0;while(st++<1400){var c=g.cell(x,y);if(g.db[c]<9)break;if(g.dg[c]>5){var a=c%FW,b=c/FW|0,r=g.FS>1?1:3;for(var i=-r;i<=r;i++)for(var j=-r;j<=r;j++){var A=a+i,Bb=b+j;if(A>=0&&Bb>=0&&A<FW&&Bb<g.FH)g.pen[Bb*FW+A]=Math.max(g.pen[Bb*FW+A],1.5+q[1]*1.1)}}var f=c*2;x+=F[f]*g.FS*.7;y+=F[f+1]*g.FS*.7;if(!F[f]&&!F[f+1])break}})};
// que lados atacam agora
G.mare=function(){var g=this,n=g.ent.length,k=1+(Math.random()*Math.min(n,g.level<3?2:3)|0),L=g.ent.map(function(e){return e.i}).sort(function(){return Math.random()-.5});if(n>1&&g.at9&&L[0]===g.at9[0])L.push(L.shift());if(g.risco&&Math.random()<.75){L.sort(function(a,b){return(g.risco[a]||0)-(g.risco[b]||0)});k=Math.min(k,2)}g.at9=L.slice(0,k);g.att=g.time+7+Math.random()*7;g.ev({e:'porta',l:g.at9.map(function(i){var e=g.entI(i);return{x:e.x,y:e.y,l:e.l}})})};
G.entI=function(i){return this.ent.find(function(e){return e.i===i})||this.ent[0]};
G.bando=function(){var g=this,r=Math.random();if(!g.at9||g.time>g.att)g.mare();g.bnd={n:3+(Math.random()*7|0)+Math.min(8,g.level>>2),e:Math.random()<.88?g.at9[Math.random()*g.at9.length|0]:g.ent[Math.random()*g.ent.length|0].i,v:Math.random()*Math.max(1,g.fv.length)|0,p:g.level>1&&r<.2?1:0}};
// onde nasce e que rota pega. b=chefe
G.nasce=function(b){var g=this,e,p;if(b){e=g.ent[Math.random()*g.ent.length|0];p=e.p[e.p.length>>1]}else{if(!g.bnd||g.bnd.n--<=0)g.bando();e=g.entI(g.bnd.e);p=e.p[Math.random()*e.p.length|0]}var q=e.l==='e'?[1,0]:e.l==='d'?[-1,0]:e.l==='b'?[0,-1]:[0,1],k=Math.random()*1.4;return{x:p.x+q[0]*k+(q[1]?Math.random()*.6-.3:0),y:p.y+q[1]*k+(q[0]?Math.random()*.6-.3:0)}};
G.guia=function(i,b,k){var g=this,B=g.bnd;if(i<0)return;g.wp[i]=-1;g.wn[i]=0;g.sn9[i]=0;g.sx9[i]=-99;g.wt[i]=0;g.pz[i]=0;if(b||!B){g.rt[i]=0;return}var fast=/tank|heal/.test(k)?0:1,r=Math.random();g.rt[i]=!fast&&r<.6?0:r<.85?B.v:Math.random()*Math.max(1,g.fv.length)|0;if(g.fw.length&&(B.p?Math.random()<.8:g.level>1&&Math.random()<.07)){g.wp[i]=B.p?(B.w=B.w==null?Math.random()*g.fw.length|0:B.w):Math.random()*g.fw.length|0;g.wt[i]=g.time+38}};
// emperrou num canto: vai pro chao livre mais perto que leva ao castelo
G.desentala=function(i,x,y){var g=this,b=null,q,w;for(q=-6;q<=6;q++)for(w=-6;w<=6;w++){var X=x+q*.6,Y=y+w*.6;if(X<1.4||Y<1||X>g.W-1.4||Y>g.H-1.4||g.sample(X,Y)>-1.6)continue;var c=g.cell(X,Y),v=g.db[c]+Math.hypot(q,w)*1.5;if(g.db[c]<1e5&&(!b||v<b[0]))b=[v,X,Y]}if(b){g.x[i]=g.px[i]=b[1];g.y[i]=g.py[i]=b[2];g.fz[i]=g.time+.05}g.sn9[i]=0};
// caminho deste bicho agora
G.vai=function(i,x,y){var g=this,w=g.wp[i];if(g.hr[i]&64&&g.cp.esquiva&&w<0&&g.sn9[i]<2&&g.db[g.cell(x,y)]>9)return g.cp.esquiva.F;if((g.tick+i)%40===7){if(Math.abs(x-g.sx9[i])+Math.abs(y-g.sy9[i])<1.2&&g.db[g.cell(x,y)]>10&&!(g.pz[i]>g.time-1)){var n=++g.sn9[i];if(n===2){g.rt[i]=0;g.wp[i]=-1}if(n>4)g.desentala(i,x,y)}else g.sn9[i]=0;g.sx9[i]=x;g.sy9[i]=y}
 if(g.sm[i]||g.sn9[i]>1)return g.fo;if(w>=0){var F=g.fw[w];if(!F||g.time>g.wt[i]){g.wp[i]=-1}else{if((g.tick+i)%6===0){var c=g.cell(x,y);if(g.dw[w][c]<2.6+Math.random()*2){g.pz[i]=g.time+.5+Math.random()*.9;g.wn[i]++;g.wp[i]=g.wn[i]<2&&Math.random()<.4?(w+1+(Math.random()*(g.fw.length-1)|0))%g.fw.length:-1;if(Math.random()<.4)g.ev({e:'perdido',x:x,y:y,i:i})}else if(g.db[c]<11)g.wp[i]=-1}return F}}return g.rt[i]&&g.fv[g.rt[i]]||g.fv[0]&&(i&3)?g.fv[g.rt[i]]||g.fo:g.fo};
})(typeof window!=='undefined'?window:globalThis);
