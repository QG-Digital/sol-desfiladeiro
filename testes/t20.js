// morte, parede escorrendo, rastejo, arremesso: node t20.js saida.png
const {chromium}=require('/home/claude/t/node_modules/playwright');
(async()=>{const E=require('child_process').execSync('ls -d /opt/pw-browsers/chromium-*/chrome-linux*/chrome').toString().trim().split('\n')[0];const b=await chromium.launch({executablePath:E,args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});const er=[];
const p=await b.newPage({viewport:{width:300,height:300}});p.on('pageerror',e=>er.push(e.stack));p.on('console',m=>!/GPU stall/.test(m.text())&&er.push(m.text()));await p.addInitScript(()=>{window.__nosplash=1});
await p.goto('file://'+__dirname+'/../app/assets/index.html');await p.waitForTimeout(1500);await p.evaluate(()=>{window.__hold=true;document.getElementById('mod').classList.remove('on');document.head.insertAdjacentHTML('beforeend','<style>#pan{display:none!important}#view>*:not(canvas#cv){display:none!important}.toast{display:none!important}</style>')});
let n=0;const T=process.argv[2]?process.argv[2].split(','):['parede','rasteja','cintura','decapita','fatia','garganta','fogo','voa','ossos','alma','pedra'];for(const s of T){await p.evaluate(s=>{const {S,g,cam}=__t;S.gq=2;__t.setQ();S.fix=s==='parede'?40:11;S.fixT=s==='parede'?7:2;S.gore=2;S.fol=0;SIM.touch();g.load(6);__t.events();for(let i=0;i<g.top;i++)g.t[i]=0;g.no=0;g.out=g.total;g.left=9;
 let bx=g.cx,by=g.cy-6;if(s==='parede'){const W=GFX.wm;let bd=1e9;for(let y=4;y<g.H-3;y++)for(let x=3;x<g.W-3;x++)if(!W.op(x,y)&&W.op(x,y+1)&&W.op(x,y+2)&&!W.op(x-1,y)&&!W.op(x+1,y)&&W.h(x,y)>.9){const d=Math.hypot(x-g.cx,y-g.cy);if(d<bd){bd=d;bx=x+.5;by=y+2}}}
 cam.x=bx;cam.y=by-.6;cam.z=300/9;window.VX=()=>{};const E=(k,x,o)=>Object.assign({e:'die',i:-1,z:0,fa:0,kd:0,x:bx+x,y:by,k,o:1,r:.55,dx:.7,dy:-.4,f:1,w:'cut',ov:0},o);const R0=Math.random;const fix=(v,f)=>{let c=0;Math.random=()=>{c++;return c<40?v:R0()};f();Math.random=R0};
 const z=__t;if(s==='parede'){for(let q=0;q<3;q++)z.morte(E('orc',q*1.3-1.3,{dx:(q-1)*.2,dy:-1,ov:1,w:q===1?'blast':'cut'}))}
 else if(s==='voa'){for(let q=0;q<3;q++){const i=g.add(1,['orc','lanceiro','bruto'][q],bx+q*1.4-1.4,by,{hp:100,d:1,r:.5,sp:0,rg:1,as:1});g.bn[i]=-9;g.fa[i]=.6;g.sx=bx+q*1.4-1.2;g.sy=by+1;g.tkd=4;g.launch(i,1)}}
 else if(s==='ossos'||s==='alma'||s==='pedra'||s==='fogo')fix(.3,()=>{});
 if(s==='ossos'){z.morte(E('e'+CHARS.findIndex(c=>c.n==='Esqueleto'),-1));z.morte(E('e'+CHARS.findIndex(c=>c.n==='Esqueleto Arqueiro'),1,{w:'shot'}))}
 if(s==='alma'){z.morte(E('e'+CHARS.findIndex(c=>c.n==='Cavaleiro Fantasma'),-1));z.morte(E('e'+CHARS.findIndex(c=>c.n==='Espírito da Floresta'),1))}
 if(s==='pedra'){z.morte(E('e'+CHARS.findIndex(c=>c.n==='Golem'),-1.4));z.morte(E('e'+CHARS.findIndex(c=>c.n==='Livro Andante'),.4));z.morte(E('e'+CHARS.findIndex(c=>c.n==='Aranha Viúva'),2,{ov:1}))}
 if(s==='fogo'){for(let q=0;q<3;q++){Math.random=()=>.3+q*.05;const e=E('orc',q*1.6-1.6,{w:'fire'});z.morte(e);Math.random=R0}}
 const D=z.DTH;if(D[s])for(let q=0;q<2;q++)D[s](E(q?'lanceiro':'orc',q*2-1));window.VW=[bx,by]},s);
for(const u of [.12,.2,.25,.35,.5,.8]){await p.evaluate(([u,s])=>{const n=Math.round(u/.025);for(let i=0;i<n;i++){if(s==='voa'&&i%2===0)__t.g.step();__t.g.E.length=0;__t.view.s=300/9;__t.view.x=150-VW[0]*300/9;__t.view.y=150-(VW[1]-.6)*300/9;__t.loop1(.05)}},[u,s]);await p.screenshot({path:`H${String(n++).padStart(3,'0')}.png`})}}
console.log(er.slice(0,4));await b.close();require('child_process').execSync(`python3 -c "
from PIL import Image
o=Image.new('RGB',(1800,${T.length*300}))
for i in range(${n}): o.paste(Image.open('H%03d.png'%i).convert('RGB'),(i%6*300,i//6*300))
o.crop((0,0,1800,1800)).save('h1.png');o.crop((0,1800,1800,${T.length*300})).save('h2.png')"`)})()
