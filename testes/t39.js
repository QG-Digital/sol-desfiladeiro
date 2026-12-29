// 10.0: partida de verdade na visao do personagem: quantas cenas, quanto dura, e fotos dos golpes comuns
const {chromium}=require('/home/claude/t/node_modules/playwright');
(async()=>{const E=require('child_process').execSync('ls -d /opt/pw-browsers/chromium-*/chrome-linux*/chrome').toString().trim().split('\n')[0];const b=await chromium.launch({executablePath:E,args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});const er=[];
const FT=process.argv[2]==='foto',p=await b.newPage({viewport:FT?{width:240,height:420}:{width:60,height:104}});p.on('pageerror',e=>er.push(e.stack));await p.addInitScript(()=>{window.__nosplash=1});await p.goto('file://'+__dirname+'/../app/assets/index.html');await p.waitForTimeout(1500);
const cs=[['guerreiro',0],['c267',0],['c79',0],['c249',0],['maga',0],['c337',1],['c341',1]];
const setup=(me,hero,z)=>{window.__hold=true;document.getElementById('mod').classList.remove('on');const {S,g}=__t;__t.fpSai();S.gq=z?2:1;S.cards[me]=S.cards[me]||{lv:1,n:0};S.units=[{k:hero?'guerreiro':me,lv:40}];S.heroes=hero?{[me]:{lv:2,n:0}}:{};S.heq=hero?[me]:[];S.up={base:14,dano:2};S.level=6;S.fix=7;S.dif=1;SIM.touch();g.load(6);__t.setQ();__t.events();for(let i=0;i<400;i++){g.step();g.E.length=0}__t.fpLiga();for(let j=0;j<g.top;j++)if(g.t[j]===2&&g.k[j]===me){__t.fpPega(j);break}window.__q={fat:0,luta:0,golpe:0,fora:0,q:0,troca:0,ms:0};window.__me=me;window.__l={}};
const passo=()=>{const {S,g}=__t,q=window.__q,l=window.__l,F=__t.FPV();if(F.i<0||g.k[F.i]!==window.__me)for(let j=0;j<g.top;j++)if(g.t[j]===2&&g.k[j]===window.__me&&F.i!==j){__t.fpPega(j);q.troca++;break}F.rdt=1/30;const d=__t.cnTempo(1/30);q.ac=(q.ac||0)+(__t.cena9on()?0:d*.5);while(q.ac>.05){g.step();q.ac-=.05}const t=performance.now();__t.events();__t.draw(d*.5,1);q.ms+=performance.now()-t;GFX.work(2);const G=__t.FTA()[F.i];if(G&&G.v&&G!==l.f){l.f=G;G.viv!=null?q.luta++:q.fat++}if(__t.CNA()&&__t.CNA()!==l.c){l.c=__t.CNA();q.golpe++}if(F.fo)q.fora++;q.q++;const m=document.getElementById('mod');if(m.classList.contains('on'))m.classList.remove('on')};
await p.evaluate(`window.__setup=${setup};window.__passo=${passo}`);
if(FT){await p.evaluate(()=>document.head.insertAdjacentHTML('beforeend','<style>.hud,#msg,.toast,#fpb,#fpn{display:none!important}</style>'));let n=0;const fs=require('fs');fs.rmSync('gf',{recursive:true,force:true});fs.mkdirSync('gf');for(const [me,h] of [['guerreiro',0],['c267',0],['c79',0],['c343',1]]){await p.evaluate(([a,b])=>__setup(a,b,1),[me,h]);let c=0,k=0;while(c<8&&k<420){k++;const v=await p.evaluate(()=>{__passo();const F=__t.FPV();return F.i>=0&&!F.fo&&F.gt>.12&&F.gt<.22&&F.hj>=0});if(v){await p.screenshot({path:`gf/${n}_${c++}.png`});for(let z=0;z<12;z++)await p.evaluate(()=>__passo())}}n++}
require('child_process').execSync(`python3 -c "
from PIL import Image,os
" 2>/dev/null; python3 -c "
from PIL import Image
import glob
o=Image.new('RGB',(240*8,420*4))
for f in glob.glob('gf/*.png'):
  a,b=f[3:-4].split('_');o.paste(Image.open(f).convert('RGB'),(int(b)*240,int(a)*420))
o.thumbnail((2000,2000));o.save('w.png')"`)}
else for(const [me,h] of cs){await p.evaluate(([a,b])=>__setup(a,b,0),[me,h]);for(let i=0;i<+(process.argv[2]||30);i++)await p.evaluate(()=>{for(let k=0;k<100;k++)__passo()});console.log(me,await p.evaluate(()=>{const q=__q,s=q.q/30;return `em ${s}s: ${q.fat} fatalities, ${q.luta} lutas com quem aguenta, ${q.golpe} golpes de area, cena ${(q.fora/q.q*100).toFixed(0)}% do tempo, ${(q.ms/q.q).toFixed(1)} ms por quadro, trocou ${q.troca}`}))}
console.log(er.slice(0,3));await b.close()})()
