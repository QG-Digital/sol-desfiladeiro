global.window=globalThis;const A=__dirname+'/../app/assets/';for(const f of ['chars','novos','leva1','leva2','leva3','leva4','leva5','levas','skills','habil','povos','rig','maps','chefes','sim'])require('vm').runInThisContext(require('fs').readFileSync(A+f+'.js','utf8'),{filename:f});
const t=process.argv[2],C={};for(const k in SKILLS.SPEC){const s=SKILLS.SPEC[k],f=s.split(' ')[0],n=(SIM.OR[k]||SIM.UN[k]||SIM.HE[k]||{}).n||'';C[f]=(C[f]||0)+1;if(t===f||t==='tudo')console.log(k,'|',n,'|',s,'|',(SKILLS.KIT[k]||{}).e||'')}
if(!t)console.log(C);
