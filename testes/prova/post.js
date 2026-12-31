// imagem de divulgacao: node prova/post.js saida.png [altura 1350|1080]
const {chromium}=require('/home/claude/t/node_modules/playwright');const out=process.argv[2],H=+process.argv[3]||1350;
(async()=>{const E=require('child_process').execSync('ls -d /opt/pw-browsers/chromium-*/chrome-linux*/chrome').toString().trim().split('\n')[0];const b=await chromium.launch({executablePath:E,args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:400,height:820}}),er=[];p.on('pageerror',e=>er.push(e.stack.slice(0,500)));await p.addInitScript(()=>{window.__nosplash=1});await p.goto('file://'+__dirname+'/../app/assets/index.html');await p.waitForTimeout(1500);
await p.evaluate(()=>{window.__hold=true;window.fig=(k,o)=>{const S=o.S,m=GFX.model(k),o3=C3.mesh(k,m),K=new Float32Array(o3.nb*6+1),a=new Uint8ClampedArray(S*S*4);if(!/^(tw_|castelo)/.test(k))MOV.tabela(o3,o.c||'parado',o.u==null?.2:o.u,K,o.n||0);RIG.render(m,0,S,a,{fat:1,fill:o.f||.62,base:.9,yaw:o.y||0,K:/^(tw_|castelo)/.test(k)?undefined:K,Q:1,nv:0,ex:o.ex||0,noorb:1});const c=document.createElement('canvas');c.width=c.height=S;const im=new ImageData(a,S,S);for(let i=0;i<a.length;i+=4)if(a[i+3]&&a[i]+a[i+1]+a[i+2]===0){a[i]=22;a[i+1]=10;a[i+2]=22}c.getContext('2d').putImageData(im,0,0);return c};return document.fonts.load('40px Px')});
const u=await p.evaluate(H=>{const W=1080,q=6,al=H>1200,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');let sd=11;const R=()=>{sd=sd*16807%2147483647;return sd/2147483647};
const hz=al?800:600,sy=al?640:500,sr=al?270:230,mix=(A,B,t)=>A.map((v,i)=>v+(B[i]-v)*t),P=[[34,18,66],[104,34,92],[214,72,70],[255,158,64],[255,214,110]];
const pal=t=>{t=Math.max(0,Math.min(.9999,t))*(P.length-1);return mix(P[t|0],P[(t|0)+1],t%1)};
for(let j=0;j<hz+60;j+=q)for(let i=0;i<W;i+=q){const dx=i-540,dy=j-sy,d=Math.hypot(dx,dy*1.1),ra=Math.floor((Math.atan2(dy,dx)+.1)/6.2832*32)&1,k=Math.max(0,1-d/960),t=k*k*1.02+(ra?.07*k:0)+((i/q+j/q)&1)*.018;x.fillStyle='rgb('+pal(t).map(v=>v|0)+')';x.fillRect(i,j,q,q)}
for(let n=0;n<60;n++){const X=(R()*W/q|0)*q,Y=(R()*hz*.55/q|0)*q;if(Math.hypot(X-540,Y-sy)>430){x.fillStyle=n%4?'#e9c9ff':'#fff';x.globalAlpha=.4+R()*.5;x.fillRect(X,Y,q,q)}}x.globalAlpha=1;
for(let j=-sr;j<=sr;j+=q)for(let i=-sr;i<=sr;i+=q){const d=Math.hypot(i,j)/sr;if(d<=1){x.fillStyle=d>.93?'#ffb52e':Math.hypot(i+sr*.2,j+sr*.25)/sr<.6?'#fff7c4':'#ffdc55';x.fillRect(540+i,sy+j,q,q)}}
// paredoes do desfiladeiro
const morro=(s,y0,a,cs,w)=>{for(let i=0;i<w;i+=18){const top=y0+Math.round((i/w)**1.6*a/18)*18+((R()*3|0)*18-18);for(let j=top;j<hz+90;j+=18){const v=R(),k=j===top?1.35:.8+v*.35;x.fillStyle='rgb('+cs.map(m=>Math.min(255,m*k)|0)+')';x.fillRect(s?W-i-18:i,j,18,18)}}};
morro(0,hz-330,330,[92,44,78],470);morro(1,hz-330,330,[92,44,78],470);morro(0,hz-130,130,[120,62,62],560);morro(1,hz-130,130,[120,62,62],560);
for(let j=hz;j<H;j+=18)for(let i=0;i<W;i+=18){const v=R(),u=(j-hz)/(H-hz),l=Math.max(0,1-Math.abs(i-540)/520)*(1-u)*70;x.fillStyle='rgb('+[92-u*36+v*18+l,128-u*56+v*20+l*.8,52-u*14+v*10].map(a=>a|0)+')';x.fillRect(i,j,18,18)}
x.imageSmoothingEnabled=false;
const poe=(k,X,Y,S,o,esp)=>{const f=fig(k,Object.assign({S:S},o));x.fillStyle='rgba(18,8,24,.38)';x.beginPath();x.ellipse(X,Y-2,S*.2,S*.05,0,0,7);x.fill();x.save();x.translate(X,Y);if(esp)x.scale(-1,1);x.drawImage(f,-S/2,-S*.9);x.restore()};
const T=(k,X,Y,S,e)=>poe('tw_'+k,X,Y,S,{f:.8},e);
// torres novas no alto e na linha de frente
const h=hz;T('vazio8',74,h-196,250);T('sol8',1008,h-196,250,1);T('estrela8',212,h-120,250);T('fenix8',876,h-120,250,1);T('vulcao5',82,h+6,270);T('mare5',998,h+6,270,1);T('abelhas5',238,h+48,260);T('teia5',850,h+48,260,1);
// bolas de fogo das catapultas
const fogo=(X,Y,r,a)=>{for(let n=16;n>=0;n--){const w=r*(1-n/19),px=X-Math.cos(a)*n*r*.42,py=Y-Math.sin(a)*n*r*.42;x.globalAlpha=n?.75-n*.04:1;for(let j=-w;j<=w;j+=q)for(let i=-w;i<=w;i+=q)if(i*i+j*j<w*w*(.7+R()*.4)){x.fillStyle=n>9?'#d8402a':n>4?'#ff7a1f':n?'#ffc03a':(Math.hypot(i,j)<w*.86?(R()<.3?'#ff7a1f':R()<.35?'#7a4a3c':'#4a2a2c'):'#ffd35a');x.fillRect(Math.round((px+i)/q)*q,Math.round((py+j)/q)*q,q,q)}}x.globalAlpha=1};
fogo(300,al?420:372,30,2.45);fogo(800,al?452:392,36,.7);
// horda dos dois lados
const g=H-hz-(al?100:88),yy=f=>hz+g*f,B=[['cer_lava',70,.27,270],['orc',190,.3,210],['cer_osso',1010,.27,270],['brutamonte',892,.3,230],['c222',300,.24,200],['c43',780,.24,200],['orc',60,.52,270],['xama',176,.5,260],['atirador',1024,.52,270],['orc',906,.5,260]];
B.forEach((b,i)=>poe(b[0],b[1],yy(b[2]),b[3],{c:i%2?'golpe':'anda',u:.3+i*.11%1,n:i,ex:2,f:.66},b[1]>540));
const gl=x.createRadialGradient(540,yy(.45),40,540,yy(.45),420);gl.addColorStop(0,'rgba(255,220,110,.38)');gl.addColorStop(1,'rgba(255,200,80,0)');x.fillStyle=gl;x.fillRect(0,0,W,H);
// as Sols
const L=SIM.SOLS.filter(k=>k!=='sol'),Z=al?1:.86;
[[L[0],300,.62,430,'golpe',.45,0],[L[1],780,.62,430,'golpe',.4,1],[L[2],122,.9,440,'magia',.42,0],[L[3],948,.9,440,'magia',.42,1],[L[4],276,.97,430,'golpe',.5,0],['valquiria',780,.95,390,'parado',.3,1]].forEach((s,i)=>s[0]&&poe(s[0],s[1],yy(s[2]),s[3]*Z|0,{c:s[4],u:s[5],n:i,ex:2,f:.66},s[6]));
poe('sol',540,yy(1),(al?930:760),{c:'vence',u:.45,f:.62,y:-.1});
for(let n=0;n<46;n++){const X=(R()*W/q|0)*q,Y=(hz-200+R()*(H-hz+100)|0);x.fillStyle=n&1?'#ffd35a':'#ff8a3a';x.globalAlpha=.55+R()*.45;const s=n%5?6:12;x.fillRect(X,Y,s,s)}x.globalAlpha=1;
x.textAlign='center';const tx=(t,y,s,cor,e)=>{x.font=s+'px Px';x.fillStyle='#2a0e22';e=e||7;for(let a=0;a<16;a++)x.fillText(t,540+Math.cos(a*.3927)*e,y+Math.sin(a*.3927)*e);x.fillText(t,540+e*.4,y+e*2);x.fillStyle=cor;x.fillText(t,540,y)};
if(al){tx('SOL',196,240,'#ffc531',9);tx('DESFILADEIRO',300,128,'#fff3d6')}else{tx('SOL',150,184,'#ffc531',8);tx('DESFILADEIRO',240,108,'#fff3d6',6)}
const bh=al?128:112;x.fillStyle='#24101e';x.fillRect(0,H-bh,W,bh);x.fillStyle='#ffc531';x.fillRect(0,H-bh,W,6);x.font=(al?56:50)+'px Px';x.fillStyle='#ffc531';x.fillText('Grátis pra Android, sem anúncio',540,H-bh+(al?58:50));x.font=(al?42:38)+'px Px';x.fillStyle='#fff3d6';x.fillText('39 torres  ◆  350 personagens  ◆  joga sem internet',540,H-(al?22:20));return c.toDataURL()},H);
require('fs').writeFileSync(out,Buffer.from(u.split(',')[1],'base64'));console.log(er.slice(0,3));await b.close()})()
