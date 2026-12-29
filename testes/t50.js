// tela de troca: nivel de cada um, preco, sem dinheiro nao entra, save antigo com aviso
const {chromium}=require('/home/claude/t/node_modules/playwright');
(async()=>{const E=require('child_process').execSync('ls -d /opt/pw-browsers/chromium-*/chrome-linux*/chrome').toString().trim().split('\n')[0];const b=await chromium.launch({executablePath:E,args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});const er=[];const c=await b.newContext({viewport:{width:360,height:740}});
const p=await c.newPage();p.on('pageerror',e=>er.push(e.stack));const U='file://'+__dirname+'/.../app/assets/index.html';
await p.addInitScript(()=>{if(!localStorage.getItem('solDesf'))localStorage.setItem('solDesf',JSON.stringify({v:2,intro:1,dif:1,level:9,rmax:9,rw:8,relN:1,cash:9000,crowns:0,gems:50,last:Date.now(),up:{},path:{},skills:{flechas:{lv:1,n:0}},heroes:{},zb:[8,0,0,0,0,0,0],cards:Object.fromEntries(['guerreiro','arqueiro','maga','valquiria','granadeiro','metralha','ninja','c3','c249','c236','c9','c6'].map(k=>[k,{lv:1,n:0}])),units:[{k:'guerreiro',lv:25},{k:'arqueiro',lv:12}],offer:null}))});
await p.goto(U);await p.waitForTimeout(3500);await p.mouse.click(180,600);await p.waitForTimeout(1800);const n=[];const sh=async()=>{const f='/tmp/n'+n.length+'.png';await p.screenshot({path:f});n.push(f)};await sh();
await p.evaluate(()=>{const o=document.querySelector('#box #ok');if(o)o.click()});await p.waitForTimeout(600);await p.evaluate(()=>{const o=document.querySelector('#mod.on #ok');if(o)o.click()});await p.waitForTimeout(300);
const rows=()=>p.evaluate(()=>[...document.querySelectorAll('#rows .row')].map(r=>r.innerText.replace(/\n/g,' | ')));console.log(await rows());
await p.evaluate(()=>document.querySelector('[data-sw="0"]').click());await p.waitForTimeout(600);await sh();
console.log('caro sem dinheiro:',await p.evaluate(()=>{document.querySelector('#box [data-k="c249"]').click();return[document.getElementById('mod').classList.contains('on'),__t.S.units[0].k]}));await p.waitForTimeout(300);
await p.evaluate(()=>document.querySelector('#box [data-k="valquiria"]').click());await p.waitForTimeout(900);console.log(await rows());await sh();
await p.evaluate(()=>document.querySelector('[data-sw="0"]').click());await p.waitForTimeout(500);await sh();
await p.evaluate(()=>document.querySelector('#box [data-k="guerreiro"]').click());await p.waitForTimeout(500);console.log(await rows());
await p.evaluate(()=>document.querySelector('[data-n]')&&document.querySelector('[data-n]').click());await p.waitForTimeout(600);await sh();
await p.evaluate(()=>document.querySelector('#box [data-k]').click());await p.waitForTimeout(500);console.log(await rows());
await p.evaluate(()=>{const t=[...document.querySelectorAll('#tabs button')];t[3].click()});await p.waitForTimeout(700);await sh();
await p.reload();await p.waitForTimeout(3000);console.log('depois de reabrir',await p.evaluate(()=>[__t.S.units.map(u=>u.k+u.lv),__t.S.nv,__t.S.nk,__t.S.avn]));
console.log('erros',er.slice(0,3));await b.close();require('child_process').execSync('python3 -c "from PIL import Image;import sys;L=[Image.open(f).convert(\'RGB\') for f in sys.argv[1:]];o=Image.new(\'RGB\',(360*len(L),740));[o.paste(i,(360*k,0)) for k,i in enumerate(L)];o.save(\'/tmp/nv.png\')" '+n.join(' '))})()
