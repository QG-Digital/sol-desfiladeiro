// Atualizacao de dentro do jogo (14.4). O lado do Android (Atual.java) le o versao.json
// do GitHub. Sem internet ele so fica quieto e o jogo segue normal.
(function(){
var P=window.SolApp,V=P?P.versao().split('|'):['0',''],cod=+V[0],novo=null,man=0,ult=-1e9,falta=1,fase='',J=()=>window.JOGO,$=q=>document.querySelector(q);
var mb=n=>(n/1048576).toFixed(1).replace('.',',')+' MB';
var ERR={internet:'A internet caiu no meio. Teu jogo continua igual, é só tentar de novo.',arquivo:'O arquivo não veio certo, então não instalei. Tenta de novo daqui a pouco.',permissao:'Não consegui abrir as configurações do celular.',espaco:'Falta espaço no celular. Libera um pouco e tenta de novo.',cancelou:'Tudo bem, não instalei nada. Quando quiser, é só tocar em Atualizar.',instalar:'O celular não deixou instalar. Teu jogo continua igual, tenta de novo.'};
function procura(m){if(!P)return;man=man||m;ult=performance.now();P.procura()}
function certo(o){return o&&Number.isInteger(o.codigo)&&typeof o.nome==='string'&&typeof o.apk==='string'&&/^[0-9a-f]{64}$/i.test(o.sha256)&&o.tamanho>0}
function jan(t,ps,bs){var b=J().modal('<h2></h2>');b.querySelector('h2').textContent=t;ps.forEach(p=>{if(typeof p==='string'){var e=document.createElement('p');e.textContent=p;b.append(e)}else b.append(p)});bs.forEach(q=>{var e=document.createElement('button');e.className='buy '+q[1];e.textContent=q[0];if(q[3])e.id=q[3];e.onclick=q[2];b.append(e)});return b}
function sai(){if(fase==='permissao')P.desiste();fase='';J().close();J().pausa()}
function mostra(){if(!novo)return;var u=document.createElement('ul');u.className='nov';(Array.isArray(novo.novidades)?novo.novidades:[]).slice(0,8).forEach(t=>{var l=document.createElement('li');l.textContent=t;u.append(l)});
 jan('Versão '+novo.nome,[u,'Tu tá na '+V[1]+'. São '+mb(novo.tamanho)+' e teu progresso continua.'],[['Atualizar','k',vai],['Depois','',sai,'atn']])}
function vai(){J().save();fase='baixa';var d=document.createElement('div');d.className='pgr';d.innerHTML='<i></i><span>0%</span>';jan('Baixando',[d,'Pode deixar o jogo aberto.'],[]);P.baixa(novo.apk,novo.sha256,novo.codigo,novo.tamanho)}
window.ATU={nome:V[1],manual:()=>{if(novo)mostra();else{J().toast('Procurando...');procura(1)}},
 veio:function(t){var o=null,m=man;man=0;try{o=t&&JSON.parse(t)}catch(e){}falta=!certo(o);
  if(falta){if(m)J().toast('Sem internet agora');return}
  novo=o.codigo>cod?o:null;$('#atu').hidden=!novo;if(m)novo?mostra():J().toast('Tu já tá na última versão')},
 anda:function(a,t){var p=Math.max(0,Math.min(100,Math.round(a/(t||a)*100))),e=$('#box .pgr');if(e){e.firstChild.style.width=p+'%';e.lastChild.textContent=p+'%'}},
 permissao:function(){fase='permissao';jan('Falta um toque',['O Android pede pra tu liberar o jogo pra instalar atualização. É só na primeira vez.','Liga a chavinha "Permitir desta fonte" e volta pro jogo.'],[['Abrir configurações','k',()=>P.abrePermissao()],['Depois','',sai,'atn']])},
 instala:function(){fase='instala';J().save();jan('Quase lá',['O celular vai perguntar se pode atualizar. Toca em Atualizar.','O jogo fecha pra trocar de versão. Depois é só abrir de novo.'],[['Voltar pro jogo','',()=>{P.desiste();sai()},'atn']])},
 erro:function(k){fase='';jan(k==='cancelou'?'Ficou pra depois':'Não deu',[ERR[k]||ERR.instalar],[['Tentar de novo','k',vai],['Voltar pro jogo','',sai,'atn']])}};
$('#atu').onclick=mostra;
if(P){procura();var de=()=>{if(!document.hidden&&!novo&&performance.now()-ult>(falta?2e4:18e5))procura()};window.addEventListener('online',()=>{ult=-1e9;de()});document.addEventListener('visibilitychange',de);setInterval(de,6e4)}
})();
