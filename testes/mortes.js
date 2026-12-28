// morte por fogo/veneno/gelo e chefe caindo, quadro a quadro
const {chromium}=require('/home/claude/t/node_modules/playwright');
(async()=>{const E=require('child_process').execSync('ls -d /opt/pw-browsers/chromium-*/chrome-linux*/chrome').toString().trim().split('\n')[0];const b=await chromium.launch({executablePath:E,args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});const er=[];
const p=await b.newPage({viewport:{width:412,height:700}});p.on('pageerror',e=>er.push(e.stack));p.on('console',m=>!/GPU stall/.test(m.text())&&er.push(m.text()));await p.addInitScript(()=>{window.__nosplash=1});
await p.goto('file://'+__dirname+'/../app/assets/index.html');await p.waitForTimeout(1500);await p.evaluate(()=>{window.__hold=true;document.getElementById('mod').classList.remove('on');document.head.insertAdjacentHTML('beforeend','<style>#view>*:not(canvas#cv){display:none!important}.toast{display:none!important}</style>');const {S,g,cam}=__t;S.fix=6;S.fixT=1;S.gore=1;S.dif=1;SIM.touch();g.load(9);g.E.length=0;__t.events();for(let i=0;i<g.top;i++)g.t[i]=0;cam.x=g.cx;cam.y=g.cy-9;cam.z=412/17;__t.clampCam();
 ['fire','venom','zap','cut'].forEach((w,i)=>g.E.push({e:'die',x:g.cx-6+i*3,y:g.cy-6,k:['e5','e9','e12','e20'][i],r:.62,dx:.15,dy:0,f:1,w,o:1}));__t.events()});
let n=0;for(let i=0;i<6;i++){await p.evaluate(()=>{for(let i=0;i<5;i++){GFX.work(99);__t.loop1(.1)}});await p.screenshot({path:`d${n++}.png`,clip:{x:0,y:60,width:412,height:300}})}
await p.evaluate(()=>{const {g}=__t;g.E.push({e:'die',x:g.cx,y:g.cy-7,k:'e34',r:1.7,dx:.2,dy:0,f:1,w:'blast',o:1});g.E.push({e:'boom',x:g.cx+4,y:g.cy-10,r:2.6});__t.events()});
for(let i=0;i<6;i++){await p.evaluate(()=>{for(let i=0;i<2;i++){GFX.work(99);__t.loop1(.06)}});await p.screenshot({path:`d${n++}.png`,clip:{x:0,y:60,width:412,height:300}})}
console.log(er.slice(0,4));await b.close()})()
