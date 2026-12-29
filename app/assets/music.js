// Musica feita por codigo: alaude, flauta, baixo, colchao e tambor. Nada de arquivo de audio.
(function(R){'use strict';
var TH={ // tom, escala, acordes (graus), andamento, batida, timbre da voz principal
 menu:{r:62,s:[0,2,4,5,7,9,11],p:[0,4,5,3,0,4,3,4],b:84,d:0,l:'flauta',k:11},
 deserto:{r:62,s:[0,1,4,5,7,8,10],p:[0,0,1,0,0,6,1,0],b:104,d:3,l:'palheta',k:21},
 pedreira:{r:57,s:[0,2,3,5,7,9,10],p:[0,6,3,0,0,6,4,0],b:100,d:1,l:'alaude',k:32},
 floresta:{r:67,s:[0,2,4,5,7,9,10],p:[0,6,3,0,4,6,3,0],b:112,d:2,l:'flauta',k:43},
 calabouco:{r:52,s:[0,2,3,5,7,8,10],p:[0,5,6,0,3,5,4,4],b:84,d:1,l:'palheta',k:54},
 gelo:{r:64,s:[0,2,3,5,7,8,10],p:[0,2,5,6,0,3,5,6],b:80,d:0,l:'sino',k:65},
 vulcao:{r:50,s:[0,1,3,5,7,8,10],p:[0,1,0,6,0,1,5,6],b:116,d:4,l:'palheta',k:76},
 pantano:{r:55,s:[0,2,3,5,7,9,10],p:[0,3,0,6,0,3,4,0],b:92,d:2,l:'alaude',k:87},
 ruinas:{r:60,s:[0,2,3,5,7,8,10],p:[0,5,2,6,0,5,3,4],b:90,d:1,l:'flauta',k:98},
 cerejeira:{r:62,s:[0,2,3,7,8,12,14],p:[0,1,0,3,0,1,2,0],b:88,d:0,l:'alaude',k:131},
 outono:{r:57,s:[0,2,3,5,7,9,10],p:[0,3,6,2,0,3,4,4],b:94,d:2,l:'alaude',k:142},
 praia:{r:65,s:[0,2,4,5,7,9,11],p:[0,3,4,3,0,5,3,4],b:108,d:2,l:'palheta',k:153},
 bosque:{r:64,s:[0,2,4,6,7,9,11],p:[0,1,0,4,0,1,5,4],b:86,d:0,l:'sino',k:164},
 gruta:{r:59,s:[0,2,3,5,7,8,11],p:[0,3,5,4,0,5,3,4],b:78,d:1,l:'sino',k:175},
 cemiterio:{r:50,s:[0,2,3,5,7,8,11],p:[0,5,3,4,0,1,4,0],b:76,d:0,l:'flauta',k:186},
 savana:{r:60,s:[0,2,4,5,7,9,10],p:[0,6,0,3,0,6,3,4],b:118,d:3,l:'flauta',k:197},
 templo:{r:67,s:[0,2,4,6,7,9,11],p:[0,4,5,1,0,2,3,4],b:82,d:1,l:'flauta',k:208},
 chefe:{r:50,s:[0,2,3,5,7,8,11],p:[0,0,5,4,0,3,5,4],b:138,d:5,l:'metal',k:109},
 eclipse:{r:48,s:[0,1,3,5,6,8,10],p:[0,1,0,4,0,5,1,4],b:146,d:5,l:'metal',k:120}};
var DR=[ // 16 passos: tambor grave, estalo, chocalho
 ['x.......x.......','................','....o.......o...'],['x.....x.x.......','....o.......o...','o.o.o.o.o.o.o.o.'],['x..x..x.x..x..x.','......o.......o.','o.ooo.ooo.ooo.oo'],['x...x..x..x.x...','..o...o...o...oo','o.o.o.o.o.o.o.o.'],['x..x..x.x..x.xx.','....o..o....o...','oooooooooooooooo'],['x.xxx.xxx.xxx.xx','....x.......x..x','ooxoooxoooxoooxo']];
function rng(s){return function(){s=(s*1103515245+12345)&0x7fffffff;return s/0x7fffffff}}
var RY=[[0,4,6,8,12],[0,3,6,8,12,14],[0,2,4,8,10,12],[0,6,8,14],[0,4,8,10,12,14],[0,8,12]];
// melodia: pergunta e resposta, com nota do acorde no tempo forte
function compose(t){if(t.m)return t.m;var q=rng(t.k*7919),m=[],mot=[];for(var i=0;i<2;i++){var a=RY[q()*RY.length|0],c=[];a.forEach(function(st,j){c.push([st,(q()*3|0)-1])});mot.push(c)}
 var last=4;for(var bar=0;bar<12;bar++){var sec=bar/4|0,ch=t.p[bar%8],mo=mot[bar%2],o=[],hi=sec===1?3:0;mo.forEach(function(n,j){var d;if(n[0]%8===0){var c=[ch,ch+2,ch+4,ch+7],b=99;c.forEach(function(x){for(var k=-7;k<=7;k+=7)if(Math.abs(x+k-last-hi*(j===0&&bar%4===0?1:0))<Math.abs(b-last))b=x+k});d=b}else d=last+(n[1]||1);if(d>11)d-=2;if(d<0)d+=2;last=d;var nx=mo[j+1]?mo[j+1][0]:16;o.push([n[0],d,nx-n[0]])});if(bar%4===3){o=[o[0],[8,ch+(bar===11?0:2),8]].filter(Boolean);last=ch+(bar===11?0:2)}m.push(o)}return t.m=m}
function Player(ac,out){this.ac=ac;this.nm=null;this.st=0;this.nt=0;var g=this.g=ac.createGain();g.gain.value=.0001;var c=ac.createDynamicsCompressor();c.threshold.value=-20;c.ratio.value=4;g.connect(c);c.connect(out);
 var dl=ac.createDelay(1),fb=ac.createGain(),wet=ac.createGain(),lp=ac.createBiquadFilter();dl.delayTime.value=.29;fb.gain.value=.34;wet.gain.value=.24;lp.type='lowpass';lp.frequency.value=2200;this.sd=ac.createGain();this.sd.connect(dl);dl.connect(lp);lp.connect(fb);fb.connect(dl);lp.connect(wet);wet.connect(g);
 var sr=ac.sampleRate,b=this.nz=ac.createBuffer(1,sr*.5,sr),d=b.getChannelData(0),q=rng(99),i;for(i=0;i<d.length;i++)d[i]=q()*2-1;
 // corda dedilhada de verdade (Karplus-Strong), uma nota so, tocada em varias alturas
 var N=Math.round(sr/220),L=Math.round(sr*2.2),k=this.ks=ac.createBuffer(1,L,sr),x=k.getChannelData(0),pv=0;for(i=0;i<N;i++){pv=pv*.45+(q()*2-1)*.55;x[i]=pv}for(i=N;i<L;i++)x[i]=(x[i-N]+x[i-N>0?i-N-1:0])*.4985;var pk=0;for(i=0;i<L;i++)pk=Math.max(pk,Math.abs(x[i]));for(i=0;i<L;i++)x[i]*=.9/pk*Math.min(1,(L-i)/(sr*.2));this.kf=sr/(N+.5)}
var P=Player.prototype,hz=function(m){return 440*Math.pow(2,(m-69)/12)};
P.note=function(t,d){var o=Math.floor(d/7),i=((d%7)+7)%7;return t.r+t.s[i]+12*o};
P.pluck=function(w,m,v,len){var a=this.ac,s=a.createBufferSource(),g=a.createGain();s.buffer=this.ks;s.playbackRate.value=hz(m)/this.kf;g.gain.setValueAtTime(v,w);g.gain.setTargetAtTime(.0001,w+(len||1),.12);s.connect(g);g.connect(this.g);g.connect(this.sd);s.start(w);s.stop(w+(len||1)+.6)};
P.osc=function(w,m,v,len,ty,f,at,vib){var a=this.ac,o=a.createOscillator(),g=a.createGain(),l=a.createBiquadFilter();o.type=ty;o.frequency.value=hz(m);l.type='lowpass';l.frequency.value=f;g.gain.setValueAtTime(.0001,w);g.gain.linearRampToValueAtTime(v,w+at);g.gain.setValueAtTime(v,Math.max(w+at,w+len*.75));g.gain.linearRampToValueAtTime(.0001,w+len);if(vib){var q=a.createOscillator(),k=a.createGain();q.frequency.value=5.2;k.gain.setValueAtTime(0,w);k.gain.linearRampToValueAtTime(hz(m)*.008,w+Math.min(len,.4));q.connect(k);k.connect(o.frequency);q.start(w);q.stop(w+len)}o.connect(l);l.connect(g);g.connect(this.g);if(vib||ty==='sine')g.connect(this.sd);o.start(w);o.stop(w+len+.02)};
P.lead=function(k,w,m,len,v){if(k==='alaude')this.pluck(w,m,.34*v,len);else if(k==='flauta')this.osc(w,m+12,.085*v,len*.96,'triangle',3200,.05,1);else if(k==='palheta')this.osc(w,m,.05*v,len*.9,'square',1300,.04,1);else if(k==='sino'){this.osc(w,m+12,.08*v,Math.max(.7,len),'sine',6000,.005);this.osc(w,m+31,.022*v,.45,'sine',9000,.003)}else{this.osc(w,m,.055*v,len*.92,'sawtooth',1500,.03,1);this.osc(w,m-12,.04*v,len*.92,'sawtooth',900,.03)}};
P.drum=function(w,k,v){var a=this.ac,g=a.createGain();g.connect(this.g);if(k===0){var o=a.createOscillator();o.frequency.setValueAtTime(120,w);o.frequency.exponentialRampToValueAtTime(48,w+.16);g.gain.setValueAtTime(.34*v,w);g.gain.exponentialRampToValueAtTime(.0001,w+.3);o.connect(g);o.start(w);o.stop(w+.32);return}var s=a.createBufferSource(),f=a.createBiquadFilter();s.buffer=this.nz;f.type=k===1?'bandpass':'highpass';f.frequency.value=k===1?1500:6500;g.gain.setValueAtTime((k===1?.16:.035)*v,w);g.gain.exponentialRampToValueAtTime(.0001,w+(k===1?.13:.05));s.connect(f);f.connect(g);s.start(w,(w*7.3)%.3);s.stop(w+.16)};
P.step=function(t,n,w){var s16=60/t.b/4,bar=Math.floor(n/16),st=n%16,B=bar%16,ch=t.p[bar%8],self=this,cp=compose(t),hv=t.d===5,i;
 if(st===0){for(i=0;i<(this.lite?1:3);i++)this.osc(w,this.note(t,ch+i*2)-(i===0?12:0),hv?.022:.02,s16*16,'sawtooth',hv?700:520,s16*3);if(!hv)this.pluck(w,this.note(t,ch)-24,.42,s16*7);}
 if(!hv&&st===8)this.pluck(w,this.note(t,ch+(bar%2?4:0))-24,.32,s16*6);if(hv&&st%2===0)this.osc(w,this.note(t,ch)-(st%8===6?12:24),.1,s16*1.7,'sawtooth',420,.008);
 // dedilhado
 var ar=t.b<95?[0,2,4,6,8,10,12,14]:[0,3,6,8,11,14];if(!hv||B>7){var ix=ar.indexOf(st);if(ix>=0){var c=[0,4,7,9,7,4,2,4][(ix+bar%2)%8];this.pluck(w,this.note(t,ch+c)-(t.r>60?12:0),(B>11?.2:.14)*(st%8===0?1.2:1),s16*4)}}
 if(B<12&&bar>=(t.b<90?2:1))cp[B].forEach(function(o){if(o[0]===st)self.lead(t.l,w,self.note(t,o[1])+(t.r<56?12:0),o[2]*s16,1)});
 if(bar>0||hv)for(i=0;i<3;i++){var c2=DR[t.d][i][st];if(c2!=='.'&&!(B===15&&i===2))this.drum(w,i,c2==='x'?1:.75)}
 if(B%8===7&&st>11&&t.d)this.drum(w,1,.5+(st-11)*.12)};
P.play=function(nm){if(this.nm===nm)return;var self=this,a=this.ac;if(this.nm&&!this.sw){this.sw=1;var v=this.lv||.0001;this.g.gain.setTargetAtTime(.0001,a.currentTime,.25);setTimeout(function(){self.sw=0;self.nm=self.want;self.st=0;self.nt=a.currentTime+.1;self.g.gain.setTargetAtTime(self.lv||.0001,a.currentTime,.3)},900);this.want=nm;return}this.want=nm;if(!this.sw){this.nm=nm;this.st=0;this.nt=a.currentTime+.1}};
P.vol=function(v){this.lv=v;this.g.gain.setTargetAtTime(Math.max(.0001,v),this.ac.currentTime,.2)};
P.tick=function(){var a=this.ac;if(a.state!=='running'||!this.nm||!(this.lv>0)||this.sw)return;if(this.nt<a.currentTime-.2)this.nt=a.currentTime+.08;var t=TH[this.nm];while(this.nt<a.currentTime+.45){this.step(t,this.st++,this.nt);this.nt+=60/t.b/4}};
R.MUS={Player:Player,TH:TH,compose:compose,byTheme:['deserto','pedreira','floresta','calabouco','gelo','vulcao','pantano','ruinas','cerejeira','outono','praia','bosque','gruta','cemiterio','savana','templo']};
})(typeof window!=='undefined'?window:globalThis);
