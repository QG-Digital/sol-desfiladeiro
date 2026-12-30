// tela de escolher o visual, opcoes, fichas e castelo no modo papel
const {chromium}=require('/home/claude/t/node_modules/playwright');
(async()=>{const E=require('child_process').execSync('ls -d /opt/pw-browsers/chromium-*/chrome-linux*/chrome').toString().trim().split('\n')[0];const b=await chromium.launch({executablePath:E,args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});const er=[];
const p=await b.newPage({viewport:{width:360,height:740},deviceScaleFactor:1.5});p.on('pageerror',e=>er.push(e.stack.slice(0,500)));await p.addInitScript(()=>{const o=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,a){if(t==='webgl')a=Object.assign({},a,{preserveDrawingBuffer:true});return o.call(this,t,a)};window.__nosplash=1});
await p.goto('file://'+__dirname+'/.../app/assets/index.html');await p.waitForTimeout(1500);const s=async n=>p.screenshot({path:'/tmp/q'+n+'.png'});
await p.evaluate(()=>{document.getElementById('mod').classList.remove('on');__t.pickModo(()=>{window.__cb=1})});await p.waitForTimeout(500);await s(0);await p.click('#dif [data-d="1"]');await p.waitForTimeout(900);
console.log('escolheu',await p.evaluate(()=>[window.__cb,PAPEL.on,JSON.parse(localStorage.getItem(Object.keys(localStorage)[0])).papel]));
await p.evaluate(()=>{const {S,g}=__t;S.level=9;S.units=['guerreiro','arqueiro','maga','c134'].map(k=>({k,lv:9}));S.heroes={sol:{lv:3,n:0},c334:{lv:2,n:0},c332:{lv:2,n:0}};S.heq=['sol','c334','c332'];S.tw=S.tw||{};SIM.touch();g.load(9)});await p.waitForTimeout(5000);await s(1);
await p.click('#cfg');await p.waitForTimeout(400);await s(2);await p.click('#o11');await p.waitForTimeout(400);console.log('volta',await p.evaluate(()=>PAPEL.on));await p.click('#o11');await p.waitForTimeout(300);await p.click('#o4');await p.waitForTimeout(300);await p.click('#tabs [data-t="her"]');await p.waitForTimeout(900);await s(3);await p.click('#tabs [data-t="tro"]').catch(()=>{});await p.waitForTimeout(900);await s(4);
await p.reload();await p.waitForTimeout(1500);console.log('depois de reabrir',await p.evaluate(()=>PAPEL.on));
console.log(er);await b.close();require('child_process').execSync(`python3 -c "
from PIL import Image
L=[Image.open('/tmp/q%d.png'%i).convert('RGB') for i in range(5)];o=Image.new('RGB',(L[0].width*5,L[0].height))
[o.paste(a,(i*a.width,0)) for i,a in enumerate(L)];o.save('/tmp/s.png')"`)})()
