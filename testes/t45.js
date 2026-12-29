// abertura quadro a quadro. node t45.js saida.png cena:t0:t1:n ...
const {chromium}=require('/home/claude/t/node_modules/playwright');
(async()=>{const cp=require('child_process'),E=cp.execSync('ls -d /opt/pw-browsers/chromium-*/chrome-linux*/chrome').toString().trim().split('\n')[0];const b=await chromium.launch({executablePath:E,args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});const er=[],p=await b.newPage({viewport:{width:360,height:780}});p.on('pageerror',e=>er.push(e.stack));await p.addInitScript(()=>{window.__nosplash=1});await p.goto('file://'+__dirname+'/../app/assets/index.html');await p.waitForTimeout(1200);await p.evaluate(()=>{window.__hold=true;return document.fonts.load('32px Px')});
cp.execSync('mkdir -p gb;rm -f gb/*');const L=process.argv.slice(3);let r=0,mx=0;for(const a of L){const [c,t0,t1,n]=a.split(':');const N=+n;mx=Math.max(mx,N);const o=await p.evaluate(([c,t0,t1,N])=>{const o=[];let ms=0;STORY.quadro(c,0);const cv=document.querySelector('#st canvas');for(let i=0;i<N;i++){const a=performance.now();STORY.quadro(c,t0+(t1-t0)*i/Math.max(1,N-1));ms=Math.max(ms,performance.now()-a);o.push(cv.toDataURL())}return[ms,o]},[c,+t0,+t1,N]);console.log(c,'pior quadro',o[0].toFixed(1)+'ms');o[1].forEach((d,i)=>require('fs').writeFileSync(`gb/${r}_${String(i).padStart(3,'0')}.png`,Buffer.from(d.split(',')[1],'base64')));r++}
console.log(er.length?er.slice(0,3):'sem erro');await b.close();cp.execSync(`python3 -c "
from PIL import Image,glob
" 2>/dev/null || python3 -c "
from PIL import Image
import glob
F=[sorted(glob.glob(f'gb/{r}_*.png')) for r in range(${r})]
w,h=Image.open(F[0][0]).size
o=Image.new('RGB',((w+3)*max(map(len,F)),(h+3)*len(F)))
for y,R in enumerate(F):
  for x,f in enumerate(R): o.paste(Image.open(f).convert('RGB'),(x*(w+3),y*(h+3)))
o.save('${process.argv[2]}')"`)})()
