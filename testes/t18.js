// finalizacoes quadro a quadro: node t18.js saida.png kind,atacante,vitima ...
const {chromium}=require('/home/claude/t/node_modules/playwright');
(async()=>{const E=require('child_process').execSync('ls -d /opt/pw-browsers/chromium-*/chrome-linux*/chrome').toString().trim().split('\n')[0];const b=await chromium.launch({executablePath:E,args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});const er=[];
const p=await b.newPage({viewport:{width:260,height:300}});p.on('pageerror',e=>er.push(e.stack));p.on('console',m=>!/GPU stall/.test(m.text())&&er.push(m.text()));await p.addInitScript(()=>{window.__nosplash=1;window.CAMF=1;window.TH=2});
await p.goto('file://'+__dirname+'/../app/assets/index.html');await p.waitForTimeout(1500);await p.evaluate(()=>{window.__hold=true;document.getElementById('mod').classList.remove('on');document.head.insertAdjacentHTML('beforeend','<style>#pan{display:none!important}#view>*:not(canvas#cv){display:none!important}.toast{display:none!important}</style>')});
let n=0;const R=process.argv.slice(3);for(const s of R){const [k,a,v,dd]=s.split(',');await p.evaluate(([k,a,v,dd])=>{const {S,g,cam}=__t;S.gq=2;__t.setQ();S.fix=7;S.fixT=+(window.TH||0);S.gore=2;S.fat=0;__t.fzOff&&__t.fzOff();S.fol=0;SIM.touch();g.load(6);g.E.length=0;g.E.push({e:'load'});__t.events();for(let i=0;i<g.top;i++)g.t[i]=0;g.out=g.total;window.__fk=k;
 const ix=n=>{const z=n.split('~');let q=z[0];if(!SIM.UN[q]&&!SIM.OR[q]&&!SIM.HE[q])q='c'+CHARS.findIndex(c=>c.n===q.replace(/_/g,' '));return[q,+(z[1]||0)]};const A=ix(a),V=ix(v);if(/^c\d/.test(V[0]))V[0]='e'+V[0].slice(1);
 const x=g.cx-1,y=g.cy+3.6;const i=g.add(2,A[0],x,y,{hp:1e9,d:1,r:A[2]||.62,sp:0,rg:1,as:1,sl:window.CAMF?10:0,ez:A[1]});g.bn[i]=-9;g.lock[i]=9;const D=+(dd||1.4);const j=g.add(1,V[0],x+D,y+.1,{hp:10,d:1,r:.6,sp:0,rg:1,as:1,ez:V[1]});g.bn[j]=-9;g.lock[j]=9;g.px[j]=g.x[j];g.fa[i]=1.3;g.fa[j]=-1.3;cam.x=x+D/2;cam.y=y-1;cam.z=260/(D>3?11:7.5);__t.clampCam();for(let q=0;q<4;q++)__t.loop1(.05);
 const e={e:'fat',i:j,z:V[1],fa:g.fa[j],kd:0,x:g.x[j],y:g.y[j],k:V[0],o:1,r:.6,dx:1,dy:0,f:1,w:'cut',a:i,ka:A[0],ra:.62,za:A[1],xa:x,ya:y,ta:2,T:1.5,D};g.kill(j);g.fz[i]=99;cam.f=!!window.CAMF;__t.fatal(e)},[k,a,v,dd]);
for(const u of [.1,.17,.17,.17,.17,.2,.5]){await p.evaluate(d=>{window.LG=(window.LG||'')+(__t.FZ()?__t.FZ().t.toFixed(1)+':'+__t.cam.z.toFixed(0)+' ':'- ');const n=Math.round(d*1.5/.025);for(let i=0;i<n;i++){__t.FZ()&&__t.fzStep(.05);__t.loop1(.05)}},u);await p.screenshot({path:`F${String(n++).padStart(3,'0')}.png`,clip:{x:0,y:30,width:260,height:240}})}}
console.log(await p.evaluate(()=>LG));console.log(er.slice(0,4));await b.close();require('child_process').execSync(`python3 -c "
from PIL import Image
o=Image.new('RGB',(1820,${R.length*240}))
for i in range(${n}): o.paste(Image.open('F%03d.png'%i).convert('RGB'),(i%7*260,i//7*240))
o.save('${process.argv[2]}')"`)})()
