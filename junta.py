# junta o codigo de quem esculpe os bonecos num texto so, pro ajudante (Worker) montar malha fora da linha do jogo
import json,os
A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'app/assets/')
L=['rig','fino','rosto','armas','hum','sols','bichos','bichos2','gente20','gente21','gente22','gente23','gente24','gente25','coisas','casa','astros','evo']
s='var window=self;\n'+'\n;\n'.join(open(A+f+'.js',encoding='utf8').read() for f in L)+r'''
;var MD={},ord=[];
onmessage=function(e){var q=e.data,r=null;try{var m=MD[q.ch];if(!m){self.NOMES=function(){return q.nm};m=q.z?EVO.build(q.sp,q.at,q.b,q.z,q.el):RIG.build(q.sp,q.at,q.b);MD[q.ch]=m;ord.push(q.ch);if(ord.length>60)delete MD[ord.shift()]}
 if(m.B.length!==q.nB)throw new Error('modelo diferente '+m.B.length+' '+q.nB);var t=FINO.monta(m,q.s,{ix:q.ix,RM:q.RM,px:q.px});if(t){r={n:t.n,nq:t.nq,cap:t.cap,s:t.s,tw:t.tw,th:t.th,fw:t.fw,fh:t.fh,col:t.col,px:t.px,vb:t.vb,ib:t.ib,tx:t.tx};postMessage({id:q.id,r:r},[t.vb,t.ib.buffer,t.tx.buffer]);return}}catch(x){postMessage({id:q.id,r:null,e:String(x&&x.stack||x).slice(0,300)});return}postMessage({id:q.id,r:null})};
postMessage({pronto:1});
'''
open(A+'obra.js','w',encoding='utf8').write('// gerado por junta.py: nao edite aqui\nwindow.OBRA_SRC='+json.dumps(s,ensure_ascii=False).replace('\u2028','\\u2028').replace('\u2029','\\u2029')+';\n')
print('obra.js',os.path.getsize(A+'obra.js'))
