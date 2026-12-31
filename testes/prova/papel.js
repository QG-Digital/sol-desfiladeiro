// folha do papel 2.5D ao vivo: node prova/papel.js saida.png '<lista json ou nomes separados por |>' [S] [colunas] [opcoes json]
const {chromium}=require('/home/claude/t/node_modules/playwright'),fs=require('fs');
(async()=>{const [out,lst,S,cols,op]=process.argv.slice(2);let L;try{L=JSON.parse(lst)}catch(e){L=lst.split('|').map(s=>s.trim())}
const E=require('child_process').execSync('ls -d /opt/pw-browsers/chromium-*/chrome-linux*/chrome').toString().trim().split('\n')[0];
const b=await chromium.launch({executablePath:E,args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});
const p=await b.newPage({viewport:{width:1200,height:900}}),er=[];p.on('pageerror',e=>er.push((e.stack||e).slice(0,600)));p.on('console',m=>/error|invalid|warn/i.test(m.text())&&!/ERR_FILE_NOT_FOUND|GPU stall/.test(m.text())&&er.push(m.text().slice(0,300)));
await p.goto('file://'+__dirname+'/papel.html');const r=await p.evaluate(([L,o])=>{try{const r=folha(L,o);r.err=C3.err;return r}catch(e){return{err:e.stack}}},[L,Object.assign({S:+S||300,cols:+cols||5},op?JSON.parse(op):{})]);
if(r.w){const h=await p.$('#c');fs.writeFileSync(out,Buffer.from((await h.evaluate(c=>c.toDataURL())).split(',')[1],'base64'))}console.log(JSON.stringify(r));if(er.length)console.log('ERROS',er.slice(0,5).join('\n'));await b.close()})();
