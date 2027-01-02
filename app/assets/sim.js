(function(R){'use strict';
var N=2700,DT=1/20,CS=1.5,MA=R.MAPS,CHR=R.CHARS,KIT=R.SKILLS.KIT,PRI=R.SKILLS.PR;
// ---------- conteúdo ----------
var UN={ // tropas: dano, ataques/s, alcance, vida, velocidade
 guerreiro:{n:'Guerreiro',d:5,as:1.2,rg:1.15,hp:30,sp:5,tx:'Segura a linha no braço'},
 arqueiro:{n:'Arqueiro',d:4,as:1.15,rg:11,hp:12,sp:4.6,tx:'Acerta 2 de cada vez'},
 granadeiro:{n:'Granadeiro',d:7,as:.65,rg:8.5,hp:14,sp:4.2,tx:'Explode e joga pra trás'},
 valquiria:{n:'Valquíria',d:6.5,as:1,rg:1.7,hp:34,sp:5,tx:'Gira e corta quem tá em volta'},
 metralha:{n:'Besteiro',d:2.6,as:5.5,rg:9,hp:13,sp:4.2,tx:'Besta de repetição, rajada em leque'},
 maga:{n:'Maga',d:7,as:.85,rg:9.5,hp:12,sp:4.2,tx:'Fogo de longe, que respinga em quem tá do lado'},
 chamas:{n:'Cuspidor de Fogo',d:2.6,as:6,rg:4.2,hp:20,sp:4.4,tx:'Queima e continua queimando'},
 ninja:{n:'Ninja',d:3,as:1.35,rg:8,hp:14,sp:6.5,tx:'Estrela que fura 6 bichos'},
 bombinha:{n:'Bombinha',d:30,as:5,rg:1.2,hp:10,sp:7,tx:'Corre, abraça e explode'},
 choque:{n:'Runista',d:3.2,as:.6,rg:6.5,hp:15,sp:4.4,tx:'Raio que paralisa em cadeia'}};
var AT={cura:{d:2.4,as:.8,rg:7,hp:18,sp:4.5,tx:'Cura os amigos e atira luz'},gelo:{d:3.4,as:.8,rg:8.5,hp:15,sp:4.3,tx:'Congela e deixa lento'},veneno:{d:2.6,as:.8,rg:7,hp:17,sp:4.4,tx:'Poça de veneno que corrói'},lanca:{d:6,as:.95,rg:2.6,hp:24,sp:5.2,tx:'Espeta em linha, fura a fila'},tanque:{d:4.6,as:1,rg:1.2,hp:46,sp:4.5,tx:'Aguenta pancada e segura a linha'},espada:{d:8,as:1.25,rg:1.3,hp:28,sp:5.2,tx:'Corta de perto, um de cada vez'},veloz:{d:6.2,as:1.7,rg:1.15,hp:18,sp:6.8,tx:'Chega rápido e bate rápido'},mago:{d:7,as:.85,rg:9.5,hp:12,sp:4.2,tx:'Magia de longe, que respinga do lado'}};
for(var _k in UN){AT[_k]=AT[_k]||UN[_k];UN[_k].at=_k==='maga'?'mago':_k;UN[_k].t=1}
var TM=[0,1,1.2,1.45,1.75,2.1,2.6];
var OR={ // bichos: vida, velocidade, dano, tamanho, dinheiro, dano na base
 orc:{n:'Orc',hp:1,sp:2.5,d:1,r:.44,c:1,b:1},
 pivete:{n:'Pivete',hp:.55,sp:4.6,d:.7,r:.34,c:.8,b:1,lv:3},
 lanceiro:{n:'Lanceiro',hp:1.1,sp:2.3,d:1.1,r:.44,c:1.5,b:1,rg:5.5,lv:5},
 escudeiro:{n:'Escudeiro',hp:2.2,sp:2.1,d:1,r:.5,c:2,b:1,sh:.45,lv:7},
 bruto:{n:'Bruto',hp:9,sp:1.9,d:4,r:.78,c:9,b:2,lv:4},
 grandao:{n:'Orcão',hp:26,sp:1.5,d:8,r:1.1,c:28,b:4,lv:9},
 xama:{n:'Xamã',hp:3,sp:2,d:1,r:.5,c:5,b:1,heal:1,lv:11},
 elite:{n:'Elite',hp:14,sp:2.6,d:6,r:.7,c:16,b:3,lv:13},
 chefe:{n:'Chefão',hp:130,sp:1.15,d:22,r:1.9,c:160,b:12}};
var ROLE={norm:'orc',fast:'pivete',range:'lanceiro',tank:'escudeiro',big:'bruto',heal:'xama',boss:'chefe'},POOL={norm:[],fast:[],range:[],tank:[],big:[],heal:[],boss:[]},HEC=[];
var RK={};[[1,'63 45 299 303'],[2,'20 38 74 91 92 110 146 200 271 286 9 253 296 318 319'],[3,'234 264 277 164 322 293 274 64 30 31 192 156 189 262 281 298 301 306 320'],[4,'235 237 238 218 285 287 254 310 206 116 260 240 241'],[5,'236 239 242 243 244 273 309 329 284 288 290']].forEach(function(q){q[1].split(' ').forEach(function(i){RK[i]=q[0]})});
var TA={valquiria:2,granadeiro:2,metralha:2,ninja:2,choque:2,chamas:2};for(_k in TA){UN[_k].t=2}
CHR.forEach(function(c0,i){var c=Object.assign({},c0,{t:RK[i]||c0.t}),a=AT[c.at],v=.88+c.v*.04,k='c'+i;UN[k]={n:c.n,at:c.at,t:c.t,l:c.l,d:a.d*TM[c.t]*v,cl:c.cl,as:a.as*(1.12-c.v*.03),rg:a.rg*(c.big&&a.rg<3?1.15:1),hp:a.hp*TM[c.t]*(2-v)*(c.big?1.5:1),sp:a.sp*(c.big?.86:1),r:c.big?.56:.44,tx:a.tx,c:i};
 var o=OR[ROLE[c.role]],e={};for(var q in o)e[q]=o[q];e.n=c.n;e.c0=i;e.role=ROLE[c.role];e.at=c.at;e.tr=c0.t;if(c.role==='range'){e.rg=a.rg>3?Math.min(6.5,a.rg*.7):5}if(c.role==='heal')e.heal=1;delete e.lv;OR['e'+i]=e;if(c.fus||c.nv)delete UN[k];else POOL[c.role].push(i);if(c.h)HEC.push(i)});
// maquinas de cerco (so do inimigo): alcance enorme, quase sem vida, miram quem fica atras.
// m modelo, s visual, rg alcance, cd recarga, T tempo da pedra no ar, ar raio, f parte da vida que tira, nt tiros
var CER={cer_osso:{n:'Catapulta de Ossos',m:'cat',s:'osso',rg:17,cd:4.6,T:1.5,ar:2.9,f:.66,el:'sombra'},cer_gelo:{n:'Catapulta de Gelo',m:'cat',s:'gelo',rg:17,cd:4.8,T:1.5,ar:3,f:.55,el:'gelo'},
 cer_brejo:{n:'Trabuco do Brejo',m:'tra',s:'brejo',rg:21,cd:6,T:2,ar:3.5,f:.5,el:'veneno'},cer_ruina:{n:'Trabuco da Ruína',m:'tra',s:'ruina',rg:22,cd:6.4,T:2.1,ar:3.6,f:.75,el:'terra'},
 cer_ferro:{n:'Balista de Ferro',m:'bal',s:'ferro',rg:18,cd:3.8,T:.5,ar:1,f:1.2,el:'aco',reta:1},cer_espinho:{n:'Balista de Espinho',m:'bal',s:'espinho',rg:18,cd:4,T:.5,ar:1.1,f:1,el:'natureza',reta:1},
 cer_bronze:{n:'Morteiro de Bronze',m:'mor',s:'bronze',rg:16,cd:5.2,T:1.3,ar:2.1,f:.42,nt:3,el:'aco'},cer_lava:{n:'Morteiro de Lava',m:'mor',s:'lava',rg:16,cd:5.4,T:1.3,ar:2.2,f:.36,nt:3,el:'fogo'}},
 CERZ=[['cer_osso','cer_ferro'],['cer_brejo','cer_espinho'],['cer_bronze','cer_ruina'],['cer_gelo','cer_ruina'],['cer_lava','cer_bronze'],['cer_ferro','cer_osso'],['cer_espinho','cer_brejo']],
 // quem fica atras vale mais como alvo
 ATRAS={mago:4,choque:4,gelo:4,chamas:3.5,veneno:3.5,cura:3.2,arqueiro:3,metralha:3,granadeiro:3,ninja:1.5,lanca:1};
for(var _c in CER)OR[_c]={n:CER[_c].n,hp:.95,sp:2.25,d:2.2,r:.74,c:12,b:2,rg:CER[_c].rg,cerco:CER[_c],lv:6,role:'cerco'};
for(_c in CER){KIT[_c]={e:CER[_c].el,k:[{p:'reto',n:'Tiro de cerco',x:'',t:'Pedra que cai de longe em quem fica atrás.',cd:9,ps:0,v:0,st:[{p:'reto',o:'pedra',n:1,f:'e',n0:0}],e:CER[_c].el,k:'Q',ev:[],pt:''}],st:0,v:0,pas:null,nv:1};R.SKILLS.SPEC[_c]='ram cerco='+CER[_c].m+' skin='+CER[_c].s}
OR.obreiro={n:'Construtor',hp:5,sp:3,d:1,r:.46,c:12,b:1,lv:5,role:'obreiro'};
var CASA={couro:['Tenda de Couro','sangue'],madeira:['Casa de Madeira','natureza'],pedra:['Posto de Pedra','terra'],coral:['Gruta de Coral','agua'],mata:['Toca da Mata','natureza'],colmeia:['Colmeia','veneno'],gelo:['Iglu','gelo'],fogo:['Fornalha','fogo'],osso:['Cripta de Ossos','sombra'],arcana:['Torre Arcana','arcano'],ferro:['Oficina de Ferro','aco']};
for(_c in CASA)OR['casa_'+_c]={n:CASA[_c][0],hp:34,sp:0,d:0,r:1.3,c:30,b:0,rg:.01,casa:_c,lv:5,role:'casa'};
OR.mestre={n:'Construtor de Torres',hp:6,sp:3.1,d:1,r:.48,c:14,b:1,lv:8,role:'obreiro'};
for(_c in CASA){OR['mirante_'+_c]={n:'Torre '+{couro:'de Ossos e Couro',madeira:'de Madeira',pedra:'de Pedra',coral:'de Coral',mata:'Viva',colmeia:'de Cera',gelo:'de Gelo',fogo:'de Lava',osso:'de Ossos',arcana:'Arcana',ferro:'de Ferro'}[_c],hp:20,sp:0,d:0,r:1,c:24,b:0,rg:.01,torre:_c,lv:8,role:'casa'};OR['vila_'+_c]={n:'Casinha',hp:7,sp:0,d:0,r:.95,c:8,b:0,rg:.01,deco:1,vila:_c,lv:8,role:'casa'}}
['cerca','fogueira','poco','barris','totem','varal'].forEach(d=>{OR['deco_'+d]={n:'Enfeite',hp:2,sp:0,d:0,r:.5,c:2,b:0,rg:.01,deco:1,lv:8,role:'casa'}});
OR.obreiro.el='terra';['obreiro','mestre'].concat(Object.keys(OR).filter(k=>OR[k].role==='casa')).forEach(k=>{var q0=OR[k].casa||OR[k].torre||OR[k].vila,e=q0?CASA[q0][1]:'terra';KIT[k]={e:e,k:[{p:'reto',n:OR[k].casa?'Porta aberta':'Martelada',x:'',t:OR[k].casa?'Solta gente deles até tu derrubar.':'Levanta e conserta a casa.',cd:9,ps:0,v:0,st:[{p:'reto',o:'pedra',n:1,f:'e',n0:0}],e:e,k:'Q',ev:[],pt:''}],st:0,v:0,pas:null,nv:1};R.SKILLS.SPEC[k]=OR[k].role==='casa'?'casa tipo='+(q0||k.slice(5))+(OR[k].torre?' f=torre':OR[k].vila?' f=vila':OR[k].deco?' f=deco':''):k==='mestre'?'hum orc=1 mad=1 sk=@ c1=#4a6a9a c2=#3a2a20 martelo:G mochila:g elmo:g ombros:Y':'hum orc=1 mad=1 sk=@ short=1 c1=#e0a030 c2=#4a3526 martelo:G mochila:n elmo:Y'});
for(_k in OR)OR[_k].role=OR[_k].role||_k;
var RAR=[{n:'Comum',c:'#b9c0c7',b:.17},{n:'Incomum',c:'#7bd05a',b:.29},{n:'Raro',c:'#4db2ff',b:.5},{n:'Épico',c:'#c77dff',b:.85},{n:'Lendário',c:'#ffb02e',b:1.5},{n:'Mítico',c:'#ff5a4d',b:2.6}];
var SK={ // skills
 flechas:{n:'Chuva de Flechas',r:0,cd:32,tx:'48 flechas em cima da maior multidão'},
 bombas:{n:'Rasante do Dragão',r:0,cd:50,tx:'O dragão passa cuspindo 7 bolas de fogo'},
 meteoros:{n:'Meteoros',r:0,cd:42,tx:'4 meteoros que deixam cratera'},
 vento:{n:'Vendaval',r:1,cd:35,tx:'Derruba a horda; caído leva dano em dobro'},
 raio:{n:'Relâmpago',r:1,cd:40,tx:'Raios que paralisam'},
 tronco:{n:'Tronco',r:1,cd:22,tx:'Rola morro acima esmagando tudo'},
 gelo:{n:'Nevasca',r:2,cd:45,tx:'Congela todos; congelado leva dano em dobro'},
 tornado:{n:'Redemoinho',r:3,cd:48,tx:'Puxa a horda pro meio e tritura'},
 clones:{n:'Reforço',r:4,cd:55,tx:'30 guerreiros de uma vez'},
 solar:{n:'Explosão Solar',r:5,cd:60,tx:'A Sol acende e o desfiladeiro queima'}};
var HE={ // heróis: andam no campo e dão bônus pro exército
 sol:{n:'Sol',r:4,base:'maga',m:9,tx:'A original. Cajado solar e orbes gigantes'}};
// cada heroi tem uma presenca: um bonus que so vale com ele em campo. f mexe nos modificadores
var PS={sol:['Magos com +40% de dano',m=>m.cd.M*=1.4],'Sol Vocaloid':['Cura vale 60% mais',m=>m.heal*=1.6],'Sol Claude':['Toda habilidade volta 15% antes',m=>m.cdr*=.85],'Sol do Site QG':['Torres com +40% de dano',m=>m.tdmg*=1.4],'Sol Muse':['Atiradores com +50% de dano',m=>m.cd.A*=1.5],'Sol Manus':['Invocados com +70% de força',m=>m.summ*=1.7],'Super Sol':['Todo mundo com +50% de dano e de vida',m=>{m.dmg*=1.5;m.hp*=1.5}],Pião:['Espadachins com +50% de dano',m=>m.cd.E*=1.5],Faroleira:['Torres alcançam 25% mais longe',m=>m.trg*=1.25],Saci:['Tropas andam 20% mais rápido',m=>m.usp*=1.2],Iara:['Cura vale 40% mais',m=>m.heal*=1.4],Titereiro:['Invocados com +50% de força',m=>m.summ*=1.5],'Onça-Cabocla':['Ligeiros com +50% de dano e +20% de vida',m=>{m.cd.S*=1.5;m.ch.S*=1.2}],Capoeirista:['Tropas atacam 10% mais rápido',m=>m.aspd*=1.1],Cangaceira:['+10% de chance de dano triplo',m=>m.crit+=.1],'Boitatá':['Magos com +60% de dano',m=>m.cd.M*=1.6],Cuca:['Venenosos com +70% de dano',m=>m.cd.V*=1.7],Relojoeira:['Toda habilidade volta 12% antes',m=>m.cdr*=.88],Maestro:['Animadores e curandeiros com +60% de vida',m=>{m.ch.I*=1.6;m.ch.C*=1.6}],Mapinguari:['Brutos com +60% de vida',m=>m.ch.B*=1.6],'Mula sem Cabeça':['Lanceiros e brutos com +40% de dano',m=>{m.cd.L*=1.4;m.cd.B*=1.4}],Vaqueiro:['+25% de dinheiro',m=>m.cash*=1.25],'Guardião de Barro':['Castelo com +40% de vida',m=>m.base*=1.4],Curupira:['Armadilheiros com +60% de dano',m=>m.cd.P*=1.6],Jangadeiro:['Lanceiros com +50% de dano',m=>m.cd.L*=1.5],Pipeira:['Atiradores com +50% de dano',m=>m.cd.A*=1.5],Benzedeira:['8% das tropas voltam ao cair',m=>m.life2+=.08],'Rei Guardião':['Tanques com +50% de vida',m=>m.ch.T*=1.5],'Rainha Aranha':['Venenosos e armadilheiros com +60% de dano',m=>{m.cd.V*=1.6;m.cd.P*=1.6}],Arquimago:['+12% de chance de dano triplo',m=>m.crit+=.12],Paladina:['Castelo se conserta 1% por segundo',m=>m.regen+=.01],'Assassino Sombrio':['Ligeiros com +60% de dano',m=>m.cd.S*=1.6],'Druida Ancião':['Cada morte cura quem tá perto',m=>m.vamp+=.05],'Mestra Ferreira':['Torres com +80% de vida e +20% de dano',m=>{m.thp*=1.8;m.tdmg*=1.2}],'Capitã Pirata':['+30% de dinheiro',m=>m.cash*=1.3],Necromante:['10% das tropas voltam ao cair',m=>m.life2+=.1],'Monge do Vento':['Tropas atacam 12% mais rápido',m=>m.aspd*=1.12],'Golem Rei':['Castelo com +50% de vida',m=>m.base*=1.5],'Fada Rainha':['+12% de tropas por segundo',m=>m.rate*=1.12],'Dragão Ancião':['Dragões e brutos com +50% de dano',m=>{m.cd.D*=1.5;m.cd.B*=1.5}]};
var HR={Pião:0,Vaqueiro:0,Jangadeiro:0,Capoeirista:1,Pipeira:1,Benzedeira:1,Cangaceira:1,Maestro:1,Titereiro:2,Cuca:2,Curupira:2,Mapinguari:2,'Guardião de Barro':2,Relojoeira:2,Saci:3,Iara:3,'Onça-Cabocla':3,Faroleira:3,'Mula sem Cabeça':3,'Boitatá':4,'Rainha Aranha':0,'Druida Ancião':0,'Golem Rei':0,'Capitã Pirata':0,'Rei Guardião':1,'Mestra Ferreira':1,'Monge do Vento':1,'Assassino Sombrio':1,Arquimago:2,Paladina:2,Necromante:2,'Fada Rainha':3,'Dragão Ancião':4},HM=[6,6.5,7.5,8.5,10,14];
var TX20={"Pião": "Gira com dois machados até virar vento", "Faroleira": "O facho dela atravessa o mapa", "Saci": "Some no redemoinho e bate no ar", "Iara": "Canta e o inimigo muda de lado", "Titereiro": "Faz inimigo bater em inimigo", "Onça-Cabocla": "Morde, cura e vira onça", "Capoeirista": "Desvia na ginga e devolve", "Cangaceira": "Passa por doze numa noite", "Boitatá": "Deixa fogo por onde passa", "Cuca": "Poção que vira sapo", "Relojoeira": "Para o tempo e conserta a tropa", "Maestro": "Três notas e um acorde", "Mapinguari": "Engole um, cospe nos outros", "Mula sem Cabeça": "Atropela a fila pegando fogo", "Vaqueiro": "Laça a horda e solta a boiada", "Guardião de Barro": "Quebra e se remonta", "Curupira": "Pegada falsa que explode", "Jangadeiro": "Arpão que puxa, rede que prende", "Pipeira": "Pipa com cerol que cruza o mapa", "Benzedeira": "Traz de volta quem caiu"};
var HX={'Sol Vocaloid':[5,'cura',15,'Canta e o exército levanta'],'Sol Claude':[5,'lanca',15,'Pensa antes, fura a fila depois'],'Sol do Site QG':[4,'valquiria',10,'De social e martelo na mão'],'Sol Muse':[4,'arqueiro',10,'Arco dourado e inspiração'],'Sol Manus':[4,'choque',10,'Cartas de luz em cadeia'],'Super Sol':[5,'mago',20,'As seis Sols numa só']};
HEC.forEach(function(i,j){var x=HX[CHR[i].n],c=CHR[i],N0=R.NOVOS&&R.NOVOS[c.n],q=x?x[0]:N0?N0.r:HR[c.n];HE['c'+i]={n:c.n,r:q,base:c.at,m:HM[q],tx:x?x[3]:(N0?N0.tx:TX20[c.n])||AT[c.at].tx,sol:!!x,fus:c.fus?1:0};if(c.fus)HE['c'+i].m=20});HE.sol.base='mago';for(_k in HE){var _p=PS[_k==='sol'?'sol':HE[_k].n]||R.NOVOS[HE[_k].n].ps;HE[_k].ps=_p[0];HE[_k].pf=_p[1]}
var TO={ // torres
 flecheira:{n:'Torre Flecheira',r:0,cd:.45,rg:19,d:1.2,k:'arrow'},
 balista:{n:'Balista',r:0,cd:2.6,rg:24,d:9,k:'bolt'},
 pedreira:{n:'Catapulta',r:0,cd:3.4,rg:24,d:11,k:'rock',ar:2.4},
 canhao:{n:'Canhão',r:1,cd:2.4,rg:21,d:16,k:'rock',ar:2},
 morteiro:{n:'Morteiro',r:2,cd:3.8,rg:32,d:30,k:'rock',ar:3.2},
 foguetes:{n:'Fogos do Alquimista',r:3,cd:.7,rg:26,d:12,k:'rock',ar:1.6},
 farol:{n:'Farol Solar',r:5,cd:.25,rg:26,d:12,k:'beam'}};
var UP={ // coroas
 dano:{n:'Tropas mais fortes',m:1e9,p:l=>Math.ceil(9*Math.pow(1.27,l)),f:l=>Math.pow(1.2,l),tx:'x'},
 vida:{n:'Tropas mais duras',m:1e9,p:l=>Math.ceil(8*Math.pow(1.27,l)),f:l=>Math.pow(1.2,l),tx:'x'},
 cash:{n:'Mais dinheiro',m:1e9,p:l=>Math.ceil(12*Math.pow(1.25,l)),f:l=>Math.pow(1.13,l),tx:'x'},
 rate:{n:'Mais tropas',m:10,p:l=>12+l*7,f:l=>1+.06*l,tx:'x'},
 aspd:{n:'Ataque rápido',m:10,p:l=>10+l*7,f:l=>1+.05*l,tx:'x'},
 move:{n:'Pernas ligeiras',m:6,p:l=>10+l*5,f:l=>1+.1*l,tx:'x'},
 base:{n:'Castelo reforçado',m:1e9,p:l=>Math.ceil(8*Math.pow(1.24,l)),f:l=>Math.round(240*Math.pow(1.15,l)),tx:'vida '},
 slot:{n:'Vaga de tropa',m:4,p:l=>[20,130,230,500][l],f:l=>3+l,tx:'vagas '},
 cdr:{n:'Skill mais rápida',m:12,p:l=>10+l*6,f:l=>1-.03*l,tx:'x'},
 offt:{n:'Tempo fora do jogo',m:8,p:l=>10+l*5,f:l=>2+l,tx:'horas '},
 offg:{n:'Ganho fora do jogo',m:1e9,p:l=>Math.ceil(10*Math.pow(1.3,l)),f:l=>Math.pow(1.2,l),tx:'x'}};
var ZO=[{n:'Caverna dos Orcs',g:'#c99a5b',w:'#8d5a37',o:'#6fae3e'},{n:'Brejo Verde',g:'#8fa05a',w:'#4d5b38',o:'#4fa07a'},{n:'Serra Vermelha',g:'#cf8157',w:'#873f35',o:'#c98b3a'},{n:'Pico Gelado',g:'#c9d8e0',w:'#65809a',o:'#6f9fd0'},{n:'Terra Queimada',g:'#7d5a52',w:'#3d2a30',o:'#d65a35'},{n:'Mata das Bruxas',g:'#8a7a9c',w:'#4a3b63',o:'#a05fc0'},{n:'Dunas do Fim',g:'#e6c47a',w:'#a9793f',o:'#b8a23a'}];
// ---------- torres que o jogador coloca ----------
var TW={
 flecheira:{n:'Flecheira',c:.18,u:1,rg:9,cd:.7,d:1.1,e:'vento',tx:'Barata e rápida. Um arqueiro que não cansa',sp:['julgamento','Chuva Certeira']},
 barricada:{n:'Barricada',c:.12,u:1,rg:3.4,cd:1,d:0,hp:3.2,e:'aco',tx:'Segura a horda e espeta quem bate nela',sp:['grito','Muro de Lanças']},
 balista:{n:'Balista',c:.3,u:2,rg:12,cd:2.2,d:4.5,e:'aco',tx:'Lança que atravessa a fila inteira',sp:['julgamento','Mil Lanças']},
 fogo:{n:'Torre de Fogo',c:.4,u:3,rg:7,cd:.9,d:2.1,e:'fogo',tx:'Bola de fogo que atravessa e queima',sp:['meteoro','Meteoro']},
 gelo:{n:'Torre de Gelo',c:.42,u:4,rg:7.5,cd:1.1,d:1,e:'gelo',tx:'Deixa a horda lenta',sp:['prender','Prisão de Gelo']},
 catapulta:{n:'Catapulta',c:.45,u:5,rg:13,cd:3,d:6,ar:2.3,e:'terra',tx:'Pedra em área, de longe',sp:['meteoro','Pedregulho']},
 veneno:{n:'Torre de Veneno',c:.5,u:6,rg:8,cd:1.7,d:2,ar:2.3,e:'veneno',tx:'Poça que corrói e deixa lento',sp:['zona','Pântano']},
 cura:{n:'Torre da Cura',c:.42,u:7,rg:6.5,cd:2.6,d:0,e:'luz',tx:'Cura tropa em volta e conserta o castelo',sp:['milagre','Milagre']},
 ouro:{n:'Casa do Ouro',c:.55,u:8,rg:0,cd:4,d:0,e:'luz',tx:'Não atira. Rende dinheiro a fase toda',sp:['ouro','Baú Cheio']},
 raio:{n:'Torre do Trovão',c:.75,u:9,rg:8,cd:1.5,d:3.4,e:'raio',tx:'Raio que pula de um pro outro',sp:['tempestade','Tempestade']},
 canhao:{n:'Canhão',c:.8,u:10,rg:10,cd:2.2,d:8,ar:2.1,e:'fogo',tx:'Tiro pesado que joga longe',sp:['meteoro','Tiro de Festim']},
 tambor:{n:'Tambor de Guerra',c:.55,u:11,rg:7,cd:3,d:0,e:'sangue',tx:'Tropa em volta bate mais forte',sp:['furiaT','Toque de Guerra']},
 vento:{n:'Moinho de Vento',c:.9,u:12,rg:8,cd:2.6,d:2.4,e:'vento',tx:'Sopra a horda pra trás',sp:['puxao','Olho do Furacão']},
 ossos:{n:'Torre dos Ossos',c:.7,u:13,rg:9,cd:5,d:2.2,e:'sombra',tx:'Levanta esqueletos que lutam por ti',sp:['ossos','Cemitério']},
 morteiro:{n:'Morteiro',c:1.2,u:14,rg:19,cd:3.6,d:14,ar:3,e:'fogo',tx:'Alcance enorme e estrago enorme',sp:['meteoro','Bomba Real']},
 foguetes:{n:'Fogos do Alquimista',c:1.4,u:16,rg:12,cd:.65,d:5.4,ar:1.6,e:'fogo',tx:'Rojão sem parar',sp:['tempestade','Noite de São João']},
 arcano:{n:'Prisma Arcano',c:1.7,u:18,rg:11,cd:1.3,d:6,e:'arcano',tx:'Raio reto que atravessa tudo',sp:['tempestade','Mil Runas']},
 farol:{n:'Farol Solar',c:2.2,u:20,rg:14,cd:.3,d:2.6,e:'luz',tx:'Queima sem parar com luz do sol',sp:['tempestade','Meio-Dia']},
 dragao:{n:'Estátua do Dragão',c:3,u:22,rg:10,cd:1.6,d:11,e:'fogo',tx:'Acorda e cospe um rio de fogo',sp:['meteoro','Ira do Dragão']},
 // ---------- 14.2: vinte torres depois do dragao, cada uma com o seu jeito ----------
 serra:{n:'Torre da Serra',c:3.2,u:23,rg:9,cd:1.7,d:11,e:'aco',tx:'Lança uma serra que vai, volta e corta nos dois caminhos',sp:['bumerangue','Serras Gêmeas']},
 abelhas:{n:'Colmeia',c:3.4,u:24,rg:9,cd:.8,d:7,e:'veneno',tx:'Abelhas picam vários de uma vez e deixam veneno',sp:['zona','Enxame']},
 ima:{n:'Torre do Ímã',c:3.5,u:25,rg:10,cd:2.8,d:13,e:'raio',tx:'Junta os bichos num bolo só e dá o choque',sp:['puxao','Ferro Velho']},
 vulcao:{n:'Vulcão',c:3.8,u:26,rg:11,cd:2.6,d:13,e:'fogo',tx:'Cospe pedras de lava pra todo lado, e o chão fica queimando',sp:['tempestade','Erupção']},
 mare:{n:'Fonte da Maré',c:4,u:27,rg:9,cd:2.6,d:22,e:'agua',tx:'Onda larga que arrasta a fila pra trás',sp:['diluvio','Maré Cheia']},
 quartel:{n:'Quartel',c:4.2,u:28,rg:10,cd:6,d:3.4,hp:1.6,e:'aco',tx:'Manda guardas pra segurar o caminho',sp:['quartel','Convocação']},
 teia:{n:'Torre da Aranha',c:4.3,u:29,rg:9,cd:2.4,d:16,e:'natureza',tx:'Teia que gruda no chão quem pisar',sp:['prender','Casulo']},
 sino:{n:'Sino Sagrado',c:4.5,u:30,rg:6.5,cd:3,d:11,e:'som',tx:'Cada badalada atinge e atordoa todo mundo em volta',sp:['eclipse','Missa do Galo']},
 arpao:{n:'Arpão',c:4.7,u:31,rg:14,cd:2.6,d:95,e:'aco',tx:'Fisga o mais forte e puxa pra perto da torre',sp:['execucao','Pescaria Grande']},
 minas:{n:'Toca das Minas',c:4.9,u:32,rg:9,cd:1.5,d:34,e:'terra',tx:'Espalha minas no caminho, que estouram na pisada',sp:['minas','Campo Minado']},
 espelho:{n:'Torre dos Espelhos',c:5.1,u:33,rg:11,cd:1.4,d:14,e:'luz',tx:'Raio que rebate de um em um e fica mais forte a cada rebatida',sp:['feixe','Luz Inteira']},
 sangue:{n:'Fonte de Sangue',c:5.3,u:34,rg:7,cd:1.6,d:9,e:'sangue',tx:'Suga a vida da horda e passa pra tua tropa',sp:['dreno','Sede']},
 planta:{n:'Planta Carnívora',c:5.6,u:35,rg:6.5,cd:2.4,d:30,e:'natureza',tx:'Engole um bicho inteiro. Chefe ela só morde',sp:['zona','Jardim Faminto']},
 relogio:{n:'Torre do Relógio',c:5.9,u:36,rg:9,cd:2,d:5.5,e:'arcano',tx:'O tempo passa devagar pra quem chega perto',sp:['tempo','Meia-Noite']},
 balao:{n:'Balão de Bombas',c:6.2,u:37,rg:13,cd:3,d:30,e:'fogo',tx:'Solta uma fileira de bombas por cima da horda',sp:['meteoro','Bomba Gorda']},
 golem:{n:'Punho do Golem',c:6.5,u:38,rg:9,cd:2.6,d:60,hp:1.8,e:'terra',tx:'Soca o chão, e as pedras sobem jogando todo mundo pro alto',sp:['cataclismo','Terremoto']},
 estrela:{n:'Observatório',c:6.9,u:39,rg:45,cd:3.4,d:40,ar:2.4,e:'arcano',tx:'Acha o mais forte em qualquer canto do mapa e derruba uma estrela nele',sp:['julgamento','Chuva de Estrelas']},
 vazio:{n:'Portal do Vazio',c:7.3,u:40,rg:10,cd:4.5,d:10,e:'sombra',tx:'Abre um buraco negro que puxa e mastiga',sp:['buraco','Fim de Tudo']},
 fenix:{n:'Ninho da Fênix',c:7.8,u:41,rg:12,cd:3,d:42,e:'fogo',tx:'A ave voa por cima da horda e deixa um rastro de fogo',sp:['diluvio','Voo da Fênix']},
 sol:{n:'Templo da Sol',c:8.5,u:42,rg:11,cd:.32,d:15,e:'luz',tx:'Dois raios de sol girando sem parar em volta da torre',sp:['eclipse','Sol do Meio-Dia']}};
// cada regiao nova adianta 4 fases, e o que ja abriu fica aberto pra sempre
var tLib=S=>{var v=Math.max(S.tl||0,tBest(S)+4*S.zone);if(v>(S.tl||0))S.tl=v;return v};
var ATQ={
 serra:(g,a)=>{var o=(X,Y,s)=>g.shot({k:'skp',el:'aco',x:X,y:Y,vx:a.ux*14*s,vy:a.uy*14*s,d:a.d,l:.68,pi:999,rr:1.05,tm:1,own:PH,big:1.7,fly:1});o(a.x,a.y,1);g.Z.push({t:.7,fn:()=>o(a.x+a.ux*9.5,a.y+a.uy*9.5,-1)})},
 abelhas:(g,a)=>{var L=[],m=Math.min(9,4+(a.lv/3|0));g.areaT(1,a.q.x,a.q.y,a.rg,j=>{L.push(j)});for(var n=0;n<m&&L.length;n++){var j=L.splice(Math.random()*L.length|0,1)[0];g.ev({e:'s1',p:'poca',el:'veneno',x:a.x,y:a.y,x2:g.x[j],y2:g.y[j],r:.7});g.elh(PH,j,'veneno',a.d)}g.ev({e:'abelha',x:a.x,y:a.y-.8,x2:a.tx,y2:a.ty})},
 ima:(g,a)=>{g.ev({e:'sk',p:'puxao',el:'raio',x:a.x,y:a.y,x2:a.tx,y2:a.ty,r:4.2});g.areaT(1,a.tx,a.ty,4.2,j=>{if(g.r[j]<1.5){g.kx[j]+=(a.tx-g.x[j])*2.6;g.ky[j]+=(a.ty-g.y[j])*2.6}g.stn(j,.4)});g.Z.push({t:.34,fn:()=>{g.sboom(PH,1,a.tx,a.ty,2.2,a.d,'raio',0);g.ev({e:'sk',p:'impacto',el:'raio',x:a.tx,y:a.ty,r:2.2})}})},
 vulcao:(g,a)=>{for(let n=0;n<Math.min(7,4+(a.lv/5|0));n++){let X=a.tx+(n?Math.random()*7-3.5:0),Y=a.ty+(n?Math.random()*6-3:0);if(g.sample(X,Y)>-.3)continue;g.shot({k:'rock',x:a.x,y:a.y,sx:a.x,sy:a.y,tx:X,ty:Y,T:.6+n*.09,l:.6+n*.09,d:a.d*.7,ar:1.5,kb:2});for(let z=1;z<4;z++)g.Z.push({t:.6+n*.09+z*.5,fn:()=>{if(z===1)g.ev({e:'s1',p:'poca',el:'fogo',x:X,y:Y,x2:X,y2:Y,r:1.4});g.sboom(PH,1,X,Y,1.4,a.d*.25,'fogo',0)}})}},
 mare:(g,a)=>{g.ev({e:'sk',p:'onda',el:'agua',x:a.x,y:a.y+1,a:Math.atan2(a.uy,a.ux)});g.shot({k:'skw',el:'agua',x:a.x,y:a.y+1,vx:a.ux*10,vy:a.uy*10,d:a.d,l:.95,pi:999,rr:2.8,tm:1,own:PH,kb:15,big:2})},
 quartel:(g,a)=>g.guardas(a.q.x,a.q.y,Math.min(4,2+(a.lv/5|0)),a.d),
 teia:(g,a)=>{g.ev({e:'sk',p:'prender',el:'natureza',x:a.x,y:a.y,x2:a.tx,y2:a.ty,r:2.6,l:1.4});g.areaT(1,a.tx,a.ty,2.6,j=>{g.stn(j,1.4);g.slow[j]=3;g.elh(PH,j,'natureza',a.d)})},
 sino:(g,a)=>{var r=a.rg;g.ev({e:'sk',p:'grito',el:'som',x:a.q.x,y:a.q.y,r:r,h:1});g.areaT(1,a.q.x,a.q.y,r,j=>{g.stn(j,.8);g.elh(PH,j,'som',a.d)})},
 arpao:(g,a)=>{var b=-1;g.areaT(1,a.q.x,a.q.y,a.rg,j=>{if(b<0||g.mh[j]>g.mh[b])b=j});if(b<0)return;var X=g.x[b],Y=g.y[b],l=Math.hypot(X-a.q.x,Y-a.q.y)||1;g.ev({e:'arpao',x:a.x,y:a.y-.5,x2:X,y2:Y});g.elh(PH,b,'aco',a.d);if(g.t[b]&&g.r[b]<1.5&&l>3){var f=Math.min(5,l-2.4)*(g.r[b]>.7?2.2:3.6);g.kx[b]+=(a.q.x-X)/l*f;g.ky[b]+=(a.q.y-Y)/l*f;g.stn(b,.7)}},
 minas:(g,a)=>{for(var n=0;n<2;n++){var X=a.tx+(Math.random()-.5)*5,Y=a.ty+(Math.random()-.5)*4;if(g.sample(X,Y)>-.5){X=a.tx;Y=a.ty}if(g.M.length<34)g.M.push({t:2,x:X,y:Y,l:22,d:a.d,el:'terra',own:PH})}g.ev({e:'s1',p:'estouro',el:'terra',x:a.x,y:a.y,r:1})},
 espelho:(g,a)=>{var c=a.j,se={},px=a.x,py=a.y-.8,k=1,n,m=Math.min(9,4+(a.lv/4|0));for(n=0;n<m&&c>=0;n++){se[c]=1;var X=g.x[c],Y=g.y[c];g.ev({e:'sk',p:'cadeia',el:'luz',x:px,y:py,pts:[[px,py],[X,Y]]});g.sx=px;g.sy=py;g.elh(PH,c,'luz',a.d*k);k*=1.25;px=X;py=Y;var b=-1,bd=1e9;g.areaT(1,X,Y,5,(j,q)=>{if(!se[j]&&q<bd){bd=q;b=j}});c=b}},
 sangue:(g,a)=>{var n=0,h=0;g.ev({e:'sk',p:'dreno',el:'sangue',x:a.q.x,y:a.q.y,r:a.rg*.8});g.areaT(1,a.q.x,a.q.y,a.rg,j=>{if(n++<14){g.elh(PH,j,'sangue',a.d);h++}});if(h)g.areaT(2,a.q.x,a.q.y,a.rg+2,i=>{if(g.hp[i]<g.mh[i])g.hp[i]=Math.min(g.mh[i],g.hp[i]+g.mh[i]*.012*Math.min(10,h))})},
 planta:(g,a)=>{var b=-1;g.areaT(1,a.q.x,a.q.y,a.rg,j=>{if(!g.gl[j]&&(b<0||(g.r[j]<.9)>(g.r[b]<.9)||(g.r[j]<.9)===(g.r[b]<.9)&&g.hp[j]>g.hp[b]))b=j});if(b<0)return;var pq=g.r[b]<.9&&g.sl[b]<10;g.sx=a.q.x;g.sy=a.q.y;g.ev({e:'s1',p:'bote',el:'natureza',x:a.x,y:a.y-.4,x2:g.x[b],y2:g.y[b],a:Math.atan2(g.y[b]-a.y,g.x[b]-a.x)});g.ev({e:'nhac',x:g.x[b],y:g.y[b]});g.elh(PH,b,'natureza',pq?Math.max(a.d,Math.min(g.hp[b]*1.05,a.d*6)):a.d)},
 relogio:(g,a)=>{g.ev({e:'relo',x:a.q.x,y:a.q.y,r:a.rg});g.areaT(1,a.q.x,a.q.y,a.rg,j=>{g.slow[j]=2.4;if(g.cd[j]<.8)g.cd[j]+=.5;g.elh(PH,j,'arcano',a.d)})},
 balao:(g,a)=>{for(let n=0;n<Math.min(8,5+(a.lv/5|0));n++){let k=-2+n,X=a.tx+a.ux*k*1.5,Y=a.ty+a.uy*k*1.5;if(g.sample(X,Y)>-.2)continue;g.shot({k:'rock',x:X,y:Y-.1,sx:X-a.ux*.6,sy:Y-a.uy*.6,tx:X,ty:Y,T:.45+n*.13,l:.45+n*.13,d:a.d,ar:1.7,kb:5})}},
 golem:(g,a)=>{var sn={};for(let n=1;n<=Math.min(8,5+(a.lv/5|0));n++)g.Z.push({t:n*.09,fn:()=>{var X=a.x+a.ux*n*1.35,Y=a.y+a.uy*n*1.35;if(g.sample(X,Y)>0)return;g.ev({e:'sk',p:'impacto',el:'terra',x:X,y:Y,r:1.3});g.sx=X-a.ux;g.sy=Y-a.uy;g.areaT(1,X,Y,1.35,j=>{if(!sn[j]){sn[j]=1;g.elh(PH,j,'terra',a.d);if(g.t[j]&&g.r[j]<.9){g.tkd=2;g.launch(j,.9)}}})}})},
 estrela:(g,a)=>{var b=-1,i;for(i=0;i<g.top;i++)if(g.t[i]===1&&!g.gl[i]&&g.sample(g.x[i],g.y[i])<0&&(b<0||g.hp[i]>g.hp[b]))b=i;if(b<0)return;var X=g.x[b],Y=g.y[b];g.ev({e:'sk',p:'queda',el:'arcano',x:X,y:Y,r:2.4});g.Z.push({t:.12,fn:()=>{g.sboom(PH,1,X,Y,2.4,a.d,'arcano',4);g.ev({e:'sk',p:'impacto',el:'arcano',x:X,y:Y,r:2.4,h:1})}})},
 vazio:(g,a)=>{g.ev({e:'sk',p:'buraco',el:'sombra',x:a.x,y:a.y,x2:a.tx,y2:a.ty,r:3.4,l:2.4});for(let n=0;n<7;n++)g.Z.push({t:.1+n*.33,fn:()=>{g.sx=a.tx;g.sy=a.ty;g.areaT(1,a.tx,a.ty,3.4,j=>{if(g.r[j]<1.5){g.kx[j]+=(a.tx-g.x[j])*1.6;g.ky[j]+=(a.ty-g.y[j])*1.6}g.elh(PH,j,'sombra',a.d)})}})},
 fenix:(g,a)=>{g.ev({e:'fenix',x:a.x,y:a.y,a:Math.atan2(a.uy,a.ux)});g.shot({k:'skw',el:'fogo',x:a.x,y:a.y,vx:a.ux*13,vy:a.uy*13,d:a.d,l:1,pi:999,rr:1.9,tm:1,own:PH,kb:2,big:2});for(let n=1;n<7;n++){let X=a.x+a.ux*n*2,Y=a.y+a.uy*n*2;if(g.sample(X,Y)>-.2)break;for(let z=1;z<5;z++)g.Z.push({t:n*.15+z*.5,fn:()=>{if(z===1)g.ev({e:'s1',p:'poca',el:'fogo',x:X,y:Y,x2:X,y2:Y,r:1.3});g.sboom(PH,1,X,Y,1.3,a.d*.16,'fogo',0)}})}},
 sol:(g,a)=>{var A=a.q.m=(a.q.m||0)+.42,z,n,sn={};for(z=0;z<2;z++){var cx=Math.cos(A+z*3.1416),cy=Math.sin(A+z*3.1416);g.ev({e:'sk',p:'feixe',el:'luz',x:a.x,y:a.y+.8,x2:a.x+cx*a.rg,y2:a.y+.8+cy*a.rg,a:A+z*3.1416,r:a.rg});g.sx=a.x;g.sy=a.y;for(n=1;n<a.rg;n+=1)g.areaT(1,a.x+cx*n,a.y+.8+cy*n,1,j=>{if(!sn[j]){sn[j]=1;g.elh(PH,j,'luz',a.d)}})}}};
var TMAX=1e9;for(var tk in TW)KIT['tw_'+tk]={e:TW[tk].e,k:[0,1,2,3].map(()=>({p:TW[tk].sp[0],n:TW[tk].sp[1],e:TW[tk].e,cd:16}))};
var CLS=R.SKILLS.CL;
var tUnit=S=>cnt(S.level)*orcCash(S,S.level)*1.15;
var tBest=S=>Math.max.apply(0,S.zb);
var tCap=S=>Math.min(16,4+Math.floor(tBest(S)/3)+S.zone);
var tPrice=(S,k)=>Math.max(12,TW[k].c*tUnit(S));
var tUp=(S,t)=>Math.max(8,TW[t.k].c*.42*Math.pow(1.36,t.lv-1)*tUnit(S));
// ---------- save ----------
function fresh(){return{v:2,nk:1,nv:{},cards:start(),seen:{},fix:null,fixT:null,tw:[],world:1,rw:0,dif:null,novo:{},hist:[],thH:[],thN:null,heat:0,souls:0,ts:0,tree:{},rel:{},relN:0,relO:null,frag:0,intro:0,ms:{},mst:{},mus:2,loss:0,q0:0,cash:0,run:0,crowns:0,tc:0,pres:0,gems:200,zone:0,zb:[1,0,0,0,0,0,0],level:1,units:[{k:'guerreiro',lv:1}],offer:null,rr:1,up:{},path:{},skills:{flechas:{lv:1,n:0}},seq:['flechas'],heroes:{},heq:[],towers:{},teq:[],ss:{skills:1,heroes:1,towers:1},sum:0,auto:false,q:null,last:Date.now(),kills:0,boost:0,bcd:0,mute:0,gore:2}}
function start(){var o={};['guerreiro','arqueiro','maga'].forEach(k=>o[k]={lv:1,n:0});return o}
var SPD=.5,FIRST=['valquiria','granadeiro','metralha','ninja','choque','chamas','bombinha'];
// dificuldade: vida e dano da horda, almas, coroas
var DF=[{n:'Fácil',x:'Pra curtir a história e ver o sangue voar',hp:.8,dm:.75,g:1,b:.8,s:.8,c:.9,k:'pivete'},{n:'Normal',x:'A horda morde. Tu vai perder umas e voltar mais forte',hp:1.7,dm:1.5,g:1.03,b:1.3,s:1,c:1,k:'orc'},{n:'Difícil',x:'Cada torre conta. 50% mais almas',hp:2.3,dm:1.9,g:1.05,b:1.9,s:1.5,c:1.3,k:'grandao'},{n:'Impossível',x:'O Eclipse riu quando leu isso. O dobro de almas',hp:3.3,dm:2.6,g:1.075,b:2.6,s:2,c:1.8,k:'eclipse'}],dfOf=S=>DF[S.dif==null?1:S.dif];
function fixSave(S){if(S.v<2||!S.cards||!Object.keys(S.cards).length){S.v=2;S.cards=start();if(S.heroes.sol&&S.heroes.sol.lv===1&&!S.heroes.sol.n){delete S.heroes.sol;S.heq=S.heq.filter(k=>k!=='sol')}S.seen=S.seen||{};S.fix=null}S.units.forEach(u=>{if(!UN[u.k])u.k='guerreiro';if(!S.cards[u.k])S.cards[u.k]={lv:1,n:0}});if(!S.nk)converte(S);S.heq=S.heq.filter(k=>HE[k]);for(var oh in S.heroes)if(!HE[oh]){S.gems+=100*S.heroes[oh].lv;delete S.heroes[oh]}if(!S.tw)S.tw=[];if(!S.rw&&S.level>1)S.rw=S.level-1;if((S.rmax||1)<S.level)S.rmax=S.level;if(S.towers&&Object.keys(S.towers).length){for(var ot in S.towers)S.gems+=100*S.towers[ot].lv}S.towers={};S.teq=[];delete S.boost;delete S.bcd;['cash','run','crowns','gems'].forEach(k=>{if(!isFinite(S[k]))S[k]=0});return S}
var up=(S,k)=>UP[k].f(S.up[k]||0);
var SLP=[0,30,300,2600,22000,2e5,1.8e6];
// FORCA E PRECO SAO DO PERSONAGEM: categoria manda, e o corpo dele (dano e vida) ajusta
var FR=[0,1,2.7,7,19,54,160],PB=[0,4,11,130,1400,14000,140000],PF={},HI=8;
(function(){var G0=UN.guerreiro,b=Math.sqrt(G0.d*G0.as*G0.hp);for(var k in UN){var u=UN[k],t=TM[u.t]*(/^c/.test(k)&&u.c!=null?1:1/TM[u.t]),p=Math.sqrt(u.d*u.as*u.hp)/b/t;PF[k]=k==='bombinha'?1:Math.max(.75,Math.min(1.5,Math.sqrt(p)))}})();
var pb=k=>PB[UN[k].t]*PF[k],hireP=k=>k==='guerreiro'?0:Math.round(pb(k)*HI);
// nivel guardado de cada um. 0 = nunca foi contratado nesta corrida
function lvOf(S,k){for(var i=0;i<S.units.length;i++)if(S.units[i].k===k)return S.units[i].lv;return S.nv&&S.nv[k]||0}
var custo=(S,k)=>lvOf(S,k)?0:hireP(k);
function entra(S,k){var l=lvOf(S,k),p=l?0:hireP(k);if(S.cash<p*.99999)return 0;S.cash=Math.max(0,S.cash-p);l=l||1;(S.nv=S.nv||{})[k]=l;(S.mlv=S.mlv||{})[k]=Math.max(S.mlv[k]||0,l);return l}
function swap(S,i,k){var u=S.units[i];if(!u||!S.cards[k]||S.units.some(q=>q.k===k))return false;var l=entra(S,k);if(!l)return false;S.nv[u.k]=u.lv;u.k=k;u.lv=l;touch();return true}
// save antigo: o que ja foi gasto em cada vaga vira nivel no preco novo; o que sobra volta em dinheiro
function converte(S){var O=[0,60,600,5200,45000,4e5,3.6e6],us=[];S.nv={};S.units.forEach((u,i)=>{var inv=O[i]+(i?O[i]*.16:4)*(Math.pow(PRG,u.lv-1)-1)/(PRG-1),k=u.k;
  if(hireP(k)>inv){var l=Object.keys(S.cards).filter(c=>UN[c]&&hireP(c)<=inv&&!us.some(q=>q.k===c)&&!S.units.some(q=>q.k===c)).sort((a,b)=>UN[b].t-UN[a].t||PF[b]-PF[a]);if(l[0])k=l[0];else inv=hireP(k)}
  var r=inv-hireP(k),n=Math.max(0,Math.floor(Math.log(r*(PRG-1)/pb(k)+1)/Math.log(PRG)+1e-6));r-=pb(k)*(Math.pow(PRG,n)-1)/(PRG-1);us.push({k:k,lv:1+n});S.nv[k]=1+n;S.cash+=Math.max(0,r)});S.units=us;S.offer=null;S.nk=1;S.avn=1}
var star=lv=>Math.floor(lv/25);
var PRG=1.1;
function price(u){return pb(u.k)*Math.pow(PRG,u.lv-1)}
function priceN(u,i,n){return price(u,i)*(Math.pow(PRG,n)-1)/(PRG-1)}
function maxN(S,i){var u=S.units[i],p=price(u,i);return Math.max(0,Math.floor(Math.log(S.cash*(PRG-1)/p+1)/Math.log(PRG)+1e-9))}
function bonus(S){var b=1;[['heroes',HE],['skills',SK]].forEach(function(q){for(var k in S[q[0]])b+=RAR[q[1][k].r].b*(1+.25*(S[q[0]][k].lv-1))*.6});return b}
function uDmg(S,i){var u=S.units[i];return kDmg(S,u.k,u.lv,i)}
function kDmg(S,k,lv,i){var u={k:k,lv:lv};return FR[UN[k].t]*Math.pow(1.5,star(u.lv))*Math.pow(1.6,S.path[u.k]||0)*(1+.2*((S.cards[u.k]||{lv:1}).lv-1))*bonus(S)*EVD[evo(S,u.k)]*mods(S).dmg*(mods(S).ud[i]||1)}
// EVOLUCAO: 3 degraus por personagem, pra sempre. pede nivel e gemas
var EVR=[{lv:25,g:60},{lv:60,g:180},{lv:110,g:450}],EVQ=[{lv:2,g:150},{lv:3,g:400},{lv:5,g:900}],EVD=[1,1.35,1.8,2.5],EVH=[1,1.35,1.85,2.6];
var evo=(S,k)=>S.evo&&S.evo[k]||0;
function evoAt(S,k){if(HE[k])return S.heroes[k]?S.heroes[k].lv:0;var m=S.mlv&&S.mlv[k]||0;S.units.forEach(u=>{if(u.k===k)m=Math.max(m,u.lv)});return m}
function evoNext(S,k){var s=evo(S,k);if(s>2)return null;var r=(HE[k]?EVQ:EVR)[s],l=evoAt(S,k);return{s:s+1,lv:r.lv,g:r.g,at:l,ok:l>=r.lv&&S.gems>=r.g&&(HE[k]?!!S.heroes[k]:!!S.cards[k])}}
function evolve(S,k){var n=evoNext(S,k);if(!n||!n.ok)return false;S.gems-=n.g;(S.evo=S.evo||{})[k]=n.s;touch();return true}
function uRate(S,i){var u=S.units[i];return (.43+.42*S.units.length)/S.units.length*(1+.035*(u.lv-1))*up(S,'rate')*mods(S).rate}
var pathP=l=>Math.round(12*Math.pow(1.38,l));
function buy(S,i,n){n=n||1;if(n==='max')n=maxN(S,i);if(n<1)return false;var p=priceN(S.units[i],i,n);if(S.cash<p*.99999)return false;S.cash=Math.max(0,S.cash-p);S.units[i].lv+=n;(S.nv=S.nv||{})[S.units[i].k]=S.units[i].lv;S.mlv=S.mlv||{};S.mlv[S.units[i].k]=Math.max(S.mlv[S.units[i].k]||0,S.units[i].lv);return true}
function mkOffer(S){var l=Object.keys(S.cards).filter(k=>UN[k]&&!S.units.some(u=>u.k===k)),c=l.filter(k=>custo(S,k)<=S.cash).sort((a,b)=>UN[b].t-UN[a].t||Math.random()-.5).slice(0,8),o=[];while(o.length<3&&c.length)o.push(c.splice(Math.random()*Math.min(4,c.length)|0,1)[0]);l=l.filter(k=>o.indexOf(k)<0).sort((a,b)=>custo(S,a)-custo(S,b));while(o.length<3&&l.length)o.push(l.shift());S.offer=o}
function openSlot(S){var i=S.units.length;if(i>=up(S,'slot')||S.offer||S.cash<SLP[i])return false;S.cash-=SLP[i];S.rr=1;mkOffer(S);return true}
function pick(S,k){var l=entra(S,k);if(!l)return false;S.units.push({k:k,lv:l});S.offer=null;touch();return true}
function crownsFor(S){return S.level<10&&(S.rmax||1)<10||(S.rw||0)<5?0:Math.floor(Math.min(1,(S.rw||0)/9)*16*Math.pow(1.105,Math.max(S.level,S.rmax||1)-10)*Math.pow(1.45,zi(S))*dfOf(S).c)}
function zi(S){return(S.ecl?6:S.zone)+7*(S.world-1)}
// CARTAS (valem ate o prestigio)
var CA={
 fio:{n:'Fio Afiado',r:0,x:'Tropas +30% de dano',f:m=>m.dmg*=1.3},couro:{n:'Couro Grosso',r:0,x:'Tropas +35% de vida',f:m=>m.hp*=1.35},bolsa:{n:'Bolsa Furada',r:0,x:'+35% de dinheiro',f:m=>m.cash*=1.35},corneta:{n:'Corneta',r:0,x:'+12% de tropas por segundo',f:m=>m.rate*=1.12},cafe:{n:'Café Forte',r:0,x:'Ataque 12% mais rápido',f:m=>m.aspd*=1.12},
 pedreiro:{n:'Pedreiro',r:0,x:'Torres +40% de dano',f:m=>m.tdmg*=1.4},argamassa:{n:'Argamassa',r:0,x:'Torres +60% de vida, castelo +20%',f:m=>{m.thp*=1.6;m.base*=1.2}},mirante:{n:'Mirante',r:0,x:'Torres enxergam 12% mais longe',max:4,f:m=>m.trg*=1.12},largada:{n:'Largada',r:0,x:'Fase começa com 8 tropas a mais',f:m=>m.start+=8},
 critico:{n:'Olho Vivo',r:1,x:'+8% de chance de dano triplo',max:8,f:m=>m.crit+=.08},polvora:{n:'Ponta de Pólvora',r:1,x:'Tiros têm +12% de chance de explodir',max:6,f:m=>m.boom+=.12},brasa:{n:'Brasa Eterna',r:1,x:'Fogo +60%',f:m=>m.el.fogo*=1.6},geada:{n:'Geada',r:1,x:'Gelo +60% e congela em dobro',f:m=>{m.el.gelo*=1.6;m.ice+=1}},peconha:{n:'Peçonha',r:1,x:'Veneno +60%',f:m=>m.el.veneno*=1.6},trovoada:{n:'Trovoada',r:1,x:'Raio +60% e pula em mais 3',f:m=>{m.el.raio*=1.6;m.chain+=3}},
 sede:{n:'Sede de Sangue',r:1,x:'Cada morte cura 5% de quem tá perto',max:5,f:m=>m.vamp+=.05},escudos:{n:'Escudo de Saída',r:1,x:'Tropa sai com +25% de escudo',max:8,f:m=>m.shld+=.25},caca:{n:'Caçador de Chefe',r:1,x:'+60% de dano em chefe e gigante',f:m=>m.boss*=1.6},general:{n:'Voz de General',r:1,x:'Skills do comandante +70% e voltam 10% antes',f:m=>{m.cmd*=1.7;m.ccd*=.9}},treino:{n:'Treino Pesado',r:1,x:'Skills das tropas voltam 15% mais rápido',max:6,f:m=>m.cdr*=.85},espinho:{n:'Castelo de Espinhos',r:1,x:'Quem bate no castelo apanha de volta',max:6,f:m=>m.thorn+=1},reparo:{n:'Mestre de Obras',r:1,x:'Castelo se conserta 1% por segundo',max:4,f:m=>m.regen+=.01},
 heroi:{n:'Lenda Viva',r:2,x:'Heróis +60% e voltam em metade do tempo',f:m=>{m.hero*=1.6;m.hcd*=.6}},ultimo:{n:'Último Suspiro',r:2,x:'Tropa que cai explode',max:5,f:m=>m.last+=1},gato:{n:'Sete Vidas',r:2,x:'12% de chance da tropa voltar ao cair',max:4,f:m=>m.life2+=.12},carrasco:{n:'Carrasco',r:2,x:'Inimigo com menos de 10% de vida morre na hora',max:3,f:m=>m.exec+=.1},invoca:{n:'Dois Pelo Preço de Um',r:2,x:'Invocados +100% de força',f:m=>m.summ*=2},ouro:{n:'Nariz de Ouro',r:2,x:'Bicho dourado aparece bem mais',max:3,f:m=>m.gold+=1},areia:{n:'Areia no Olho',r:2,x:'Golpe tem 15% de chance de deixar lento',max:4,f:m=>m.slowp+=.15},
 vidro:{n:'Canhão de Vidro',r:3,x:'Dano x2, mas vida das tropas pela metade',max:3,f:m=>{m.dmg*=2;m.hp*=.5}},pacto:{n:'Pacto Sombrio',r:3,x:'Dano +80%, castelo com 30% a menos',max:3,f:m=>{m.dmg*=1.8;m.base*=.7}},ganancia:{n:'Ganância',r:3,x:'Dinheiro x2, inimigo +20% de vida',max:4,f:m=>{m.cash*=2;m.ehp*=1.2}},ceifa:{n:'Ceifa',r:3,x:'Almas +50%',max:5,f:m=>m.souls*=1.5},
 sol:{n:'Raio do Meio-Dia',r:4,x:'Tudo +50%: dano, vida e dinheiro',f:m=>{m.dmg*=1.5;m.hp*=1.5;m.cash*=1.5}},segunda:{n:'Segunda Chance',r:4,x:'Uma vez por fase o castelo volta com 40%',max:1,f:m=>m.rev=1},colosso:{n:'Exército de Colossos',r:4,x:'Tropas 40% menos, cada uma 2,4x mais forte',max:2,f:m=>{m.rate*=.6;m.dmg*=2.4;m.hp*=2.4;m.big+=1}}};
function rollCards(S,n){var o=[],K=Object.keys(CA),W=[46,30,15,7,2.6];while(o.length<n){var r=Math.random()*W.reduce((a,b)=>a+b),q=0;while(r>W[q])r-=W[q++];var l=K.filter(k=>CA[k].r===q&&o.indexOf(k)<0&&!(CA[k].max&&(S.rel[k]||0)>=CA[k].max));if(l.length)o.push(l[Math.random()*l.length|0])}return o}
function pend(S){return Math.max(0,Math.floor(((S.rmax||1)-1)/5)-S.relN)}
function pickCard(S,k){if(!pend(S)||!S.relO||S.relO.indexOf(k)<0)return false;S.rel[k]=(S.rel[k]||0)+1;S.relN++;S.relO=null;touch();return true}
// COMBOS: mesma familia ou mesmo elemento entre as tropas em campo
var FB={'Palco da Sol':['Ataque +25%',m=>m.aspd*=1.25],'Feira Real':['Dinheiro +40%',m=>m.cash*=1.4],'Biblioteca Arcana':['Skills voltam 25% antes',m=>m.cdr*=.75],'Ateliê dos Sonhos':['+15% de crítico',m=>m.crit+=.15],'Floresta Viva':['Cada morte cura 8% em volta',m=>m.vamp+=.08],'Reino Divino':['Castelo se conserta 1,5%/s',m=>m.regen+=.015],'Abismo Marinho':['20% de chance de deixar lento',m=>m.slowp+=.2],'Forja Real':['Torres +60%',m=>{m.tdmg*=1.6;m.thp*=1.4}],'Deserto Nômade':['+25% de tropas',m=>m.rate*=1.25],'Santuário Espiritual':['20% voltam ao cair',m=>m.life2+=.2],'Elemental':['Todo elemento +40%',m=>{for(var e in m.el)m.el[e]*=1.4}],'Legião Sombria':['Tropa que cai explode',m=>m.last+=2],'Gelo Eterno':['Horda 12% mais lenta',m=>m.espd*=.88],'Dragões Antigos':['+80% em chefe e gigante',m=>m.boss*=1.8],'Mercenários':['+50% de dinheiro',m=>m.cash*=1.5],'Hordas':['Tropas +40% de vida',m=>m.hp*=1.4],'Heróis':['Heróis +80%',m=>m.hero*=1.8],'Guarda do Castelo':['Castelo +50% de vida',m=>m.base*=1.5]};
var famOf=k=>UN[k].l||'Guarda do Castelo';
function combos(S){var F={},E={},o=[];S.units.forEach((u,i)=>{var a=famOf(u.k),e=KIT[u.k].e;(F[a]=F[a]||[]).push(i);(E[e]=E[e]||[]).push(i)});for(var a in F)if(F[a].length>1)o.push({t:'f',n:a,c:F[a].length,i:F[a],x:'Vida +'+[0,0,30,70,120,180,250,330][Math.min(7,F[a].length)]+'%'+(F[a].length>2?' e '+FB[a][0].toLowerCase():'. Com 3: '+FB[a][0].toLowerCase())});for(var e in E)if(E[e].length>1)o.push({t:'e',n:R.SKILLS.EL[e].n,e:e,c:E[e].length,i:E[e],x:'Dano +'+[0,0,30,70,120,180,250,330][Math.min(7,E[e].length)]+'%'});return o}
// ARVORE DO SOL: comprada com almas, sem teto
var TR={furia:{n:'Fúria',x:'dano das tropas',g:1.12,i:'espada',a:0},casca:{n:'Casca',x:'vida das tropas',g:1.12,i:'escudo',a:1},ganancia:{n:'Colheita',x:'dinheiro',g:1.12,i:'coroa',a:2},torre:{n:'Arquitetura',x:'dano das torres',g:1.14,i:'torre',a:3},muralha:{n:'Muralha',x:'vida do castelo e das torres',g:1.13,i:'muro',a:4},heroi:{n:'Coração de Herói',x:'força dos heróis',g:1.14,i:'coracao',a:5},comando:{n:'Comando',x:'dano das skills do comandante',g:1.14,i:'solar',a:6},alma:{n:'Lanterna',x:'almas ganhas',g:1.07,i:'alma',a:7}};
var TU={arranque:{n:'Arranque',x:'Depois do prestígio, começa em 30% do teu recorde',c:60,need:8},vinganca:{n:'Vingança',x:'Cada derrota seguida dá +15% de dano na próxima, até 5x',c:150,need:16},tesouro:{n:'Mapa do Tesouro',x:'Bicho dourado aparece o dobro',c:400,need:26},mao:{n:'Mão Cheia',x:'Cartas aparecem 4 por vez',c:1200,need:40},fenix:{n:'Fênix',x:'Uma vez por fase o castelo volta com 40%',c:4000,need:60}};
var trLv=S=>{var n=0;for(var k in TR)n+=S.tree[k]||0;return n};
var trP=(k,l)=>Math.ceil((k==='alma'?6:4)*Math.pow(k==='alma'?1.34:1.3,l));
function buyTree(S,k){if(TU[k]){if(S.tree[k]||trLv(S)<TU[k].need||S.souls<TU[k].c)return false;S.souls-=TU[k].c;S.tree[k]=1;touch();return true}var l=S.tree[k]||0,p=trP(k,l);if(S.souls<p)return false;S.souls-=p;S.tree[k]=l+1;touch();return true}
// LEI DE CADA MUNDO
var LAW=[{n:'Mundo de Origem',x:'Sem regra especial',f:m=>{}},{n:'Pele de Pedra',x:'Inimigos +25% de vida, almas +30%',f:m=>{m.ehp*=1.25;m.souls*=1.3}},{n:'Vento nas Costas',x:'Todo mundo corre 20% mais',f:m=>{m.espd*=1.2;m.usp*=1.2}},{n:'Mundo Faminto',x:'Inimigos +30% de dano, dinheiro +40%',f:m=>{m.edmg*=1.3;m.cash*=1.4}},{n:'Terra dos Gigantes',x:'Bem mais brutamontes, cada um vale o dobro',f:m=>{m.gig=1;m.boss*=1.2}},{n:'Febre do Ouro',x:'Dourado aparece mais, torres 20% mais fracas',f:m=>{m.gold+=1;m.tdmg*=.8}}];
var lawOf=S=>S.world===1?LAW[0]:LAW[1+(S.world-2)%(LAW.length-1)];
var MC=null,MCs=null;function touch(){MC=null}
function mods(S){if(MC&&MCs===S)return MC;var m={dmg:1,hp:1,cash:1,rate:1,aspd:1,tdmg:1,thp:1,trg:1,base:1,hero:1,hcd:1,cmd:1,ccd:1,cdr:1,souls:1,summ:1,boss:1,ehp:1,edmg:1,espd:1,usp:1,crit:0,boom:0,vamp:0,shld:0,last:0,life2:0,exec:0,slowp:0,thorn:0,regen:0,chain:0,ice:0,gold:0,start:0,rev:0,big:0,gig:0,heal:1,cd:{},ch:{},el:{},ud:S.units.map(()=>1),uh:S.units.map(()=>1)};for(var e in R.SKILLS.EL)m.el[e]=1;for(e in R.SKILLS.CN)m.cd[e]=m.ch[e]=1;(S.ecl===2&&S.heroes[FUS]&&S.heq.indexOf(FUS)<0?S.heq.concat(FUS):S.heq).forEach(k=>HE[k]&&HE[k].pf(m));
 for(var k in S.rel)if(CA[k])for(var i=0;i<S.rel[k];i++)CA[k].f(m);
 combos(S).forEach(c=>{var b=1+[0,0,.3,.7,1.2,1.8,2.5,3.3][Math.min(7,c.c)];c.i.forEach(i=>{if(c.t==='f')m.uh[i]*=b;else m.ud[i]*=b});if(c.t==='f'&&c.c>2)FB[c.n][1](m)});
 var T=q=>Math.pow(TR[q].g,S.tree[q]||0);m.dmg*=T('furia');m.hp*=T('casca');m.cash*=T('ganancia');m.tdmg*=T('torre');m.thp*=T('muralha');m.base*=T('muralha');m.hero*=T('heroi');m.cmd*=T('comando');m.souls*=T('alma');if(S.tree.vinganca)m.dmg*=1+.15*Math.min(5,S.loss||0);if(S.tree.tesouro)m.gold+=1;if(S.tree.fenix)m.rev=Math.max(m.rev,1);
 m.dmg*=up(S,'dano');m.hp*=up(S,'vida');var w=Math.pow(1.6,S.world-1);m.dmg*=w;m.hp*=w;m.cash*=w;lawOf(S).f(m);S.units.forEach((u,i)=>{var c=CLS[u.k];m.ud[i]*=m.cd[c]||1;m.uh[i]*=m.ch[c]||1});var ht=S.world>1?S.heat||0:0;var df=dfOf(S);m.ehp*=Math.pow(1.08,ht)*df.hp;m.edmg*=Math.pow(1.07,ht)*df.dm;m.souls*=df.s;m.cash*=1+.03*ht;m.souls*=1+.04*ht;MC=m;MCs=S;return m}
var capT=S=>{var z=Math.max.apply(0,S.zb);return Math.min(6,2+S.zone+(z>=5)+(z>=12)+(z>=18))};
function newCard(S,ca){var f=FIRST.filter(k=>!S.cards[k])[0],k0,ct=capT(S),al=ct>2&&Object.keys(S.cards).filter(k=>UN[k]&&UN[k].t===ct).length<2?Object.keys(UN).filter(k=>UN[k].c!=null&&UN[k].t===ct&&!S.cards[k]):[];if(al.length)k0=al[Math.random()*al.length|0];else if(f)k0=f;else if(ca){var q=[];for(var r in ca)ca[r].forEach(e=>{var c=e.replace(/^e(?=\d)/,'c');if(/^c\d/.test(c)&&UN[c]&&!S.cards[c]&&UN[c].t<=2+S.zone)q.push(c)});if(q.length)k0=q[Math.random()*q.length|0]}if(k0){S.cards[k0]={lv:1,n:0};S.novo[k0]=1;return k0}var l=Object.keys(UN).filter(k=>UN[k].c!=null&&!S.cards[k]&&UN[k].t<=2+S.zone+Math.floor(Math.max.apply(0,S.zb)/6));if(!l.length)return null;var k=l[Math.random()*l.length|0];S.cards[k]={lv:1,n:0};S.novo[k]=1;return k}
function prestige(S){var c=crownsFor(S);if(!c)return 0;S.crowns+=c;S.tc+=c;S.pres++;S.cash=0;S.run=0;S.level=1;S.tw=[];S.units=[{k:'guerreiro',lv:1}];S.nv={};S.offer=null;endRun(S);return c}
function goZone(S,z){var c=crownsFor(S);S.crowns+=c;S.tc+=c;if(c)S.pres++;S.zone=z;S.cash=0;S.run=0;S.level=1;S.tw=[];S.units=[{k:'guerreiro',lv:1}];S.nv={};S.offer=null;S.fix=S.fixT=null;endRun(S);return c}
function endRun(S){S.rel={};S.rw=0;S.relN=0;S.relO=null;S.rmax=1;S.loss=0;S.q0=(S.q0||0)+1;touch();if(S.tree.arranque){S.level=Math.max(1,Math.floor(S.zb[S.zone]*.3));S.rmax=S.level;S.cash=orcCash(S,S.level)*cnt(S.level)*3}}
function buyUp(S,k){var l=S.up[k]||0;if(l>=UP[k].m)return false;var p=UP[k].p(l);if(S.crowns<p)return false;S.crowns-=p;S.up[k]=l+1;touch();return true}
function buyPath(S,k){var l=S.path[k]||0,p=pathP(l);if(S.crowns<p)return false;S.crowns-=p;S.path[k]=l+1;return true}
var sumLv=S=>1+Math.floor(Math.sqrt(S.sum/8));
function odds(S){var l=sumLv(S),w=[100,38+l*4,l>1?8+l*4:0,l>2?l*3:0,l>4?l*1.6:0,l>8?l*.7:0],t=w.reduce((a,b)=>a+b);return w.map(x=>x/t)}
var TB={skills:SK,heroes:HE,cards:{}};for(_k in UN)TB.cards[_k]={n:UN[_k].n,r:UN[_k].t-1,tx:UN[_k].tx};
var QG=20;function need(lv){return lv+1}
function summon(S,tab,n){var cost=n===10?900:100;if(S.gems<cost)return null;S.gems-=cost;var out=[];for(var i=0;i<n;i++){S.sum++;var o=odds(S),r=Math.random(),q=0;while(q<5&&r>o[q])r-=o[q++];var l;while(!(l=Object.keys(TB[tab]).filter(k=>TB[tab][k].r===q&&!TB[tab][k].fus)).length)q=q>0?q-1:5;var k=l[Math.random()*l.length|0];if(tab==='heroes'&&S.quer){if(S.heroes[S.quer]||!HE[S.quer])S.quer=null;else if(k===S.quer)S.qn=0;else if((S.qn=(S.qn||0)+1)>=QG){k=S.quer;S.qn=0}}var h=S[tab][k],nw=!h;if(nw)h=S[tab][k]={lv:1,n:0};else{h.n++;while(h.n>=need(h.lv)){h.n-=need(h.lv);h.lv++}}out.push({k:k,nw:nw,lv:h.lv})}
 return out}
var EQ={skills:'seq',heroes:'heq'};
function equip(S,tab,k){var e=S[EQ[tab]],i=e.indexOf(k);touch();if(i>=0){e.splice(i,1);return}if(e.length>=vagas(S,tab))e.shift();e.push(k)}
function buySS(S,tab){var c=S.ss[tab]===1?300:900;if(S.ss[tab]>=3||S.gems<c)return false;S.gems-=c;S.ss[tab]++;return true}
var QT=[['kill','Mate {n} bichos',1500],['level','Vença {n} fases',8],['buy','Suba {n} níveis de tropa',60],['skill','Use {n} skills',12],['sum','Invoque {n} vez',1]];
function quests(S){var d=new Date().toDateString();if(!S.q||S.q.d!==d)S.q={d:d,p:{},g:{}};return S.q}
function qadd(S,k,n){var q=quests(S);q.p[k]=(q.p[k]||0)+n}
function offline(S,now){var h=Math.min((now-S.last)/36e5,up(S,'offt'));if(h<.05)return null;var c=orcCash(S,Math.max(1,S.level-1))*1.1*3600*h*up(S,'offg');return{h:h,c:c}}
// ---------- fase ----------
var cn0=l=>Math.min(4200,84*Math.pow(1.29,l-1)),cnt=l=>Math.min(2500,Math.round(70*Math.pow(1.25,l-1))),cq=l=>cn0(l)/cnt(l);
var orcHp=(S,l)=>4.4*Math.pow(cq(l),.75)*Math.pow(1.195,l-1)*Math.pow(1.18,Math.max(0,Math.min(l,20)-8))*Math.pow(1.1,Math.max(0,l-20))*Math.pow(3.3,zi(S))*mods(S).ehp*Math.pow(dfOf(S).g,Math.min(l,20)-1);
var orcDm=(S,l)=>2.3*Math.pow(1.185,l-1)*Math.pow(1.1,Math.max(0,Math.min(l,20)-8))*Math.pow(1.05,Math.max(0,l-20))*Math.pow(2.75,zi(S))*mods(S).edmg*Math.pow(1+(dfOf(S).g-1)*.6,Math.min(l,20)-1);
function orcCash(S,l){return .45*cq(l)*Math.pow(1.16,l-1)*Math.pow(2.4,zi(S))*up(S,'cash')*mods(S).cash}
// FASES SURPRESA
var EV={noite:{n:'Noite Fechada',x:'Inimigos +25% de dano. Dinheiro +60%',c:0x6f7bd8,ic:'lua'},meteoro:{n:'Chuva de Meteoro',x:'Cai em cima de todo mundo',c:0xff7a2e,ic:'meteoros'},gigantes:{n:'Só Gigante',x:'Poucos, enormes e valiosos',c:0xb98a5a,ic:'caveira'},corrida:{n:'Estouro da Boiada',x:'Horda só de corredor',c:0xffd23f,ic:'vento'},sangue:{n:'Lua de Sangue',x:'A horda se cura ao bater. Almas em dobro',c:0xe0322a,ic:'lua'},ouro:{n:'Febre do Ouro',x:'Os dourados estão soltos. Toca neles!',c:0xffc531,ic:'coroa'},elite:{n:'Tropa de Elite',x:'Só elite, com skill na ponta da língua',c:0xc77dff,ic:'espada'},raios:{n:'Tempestade',x:'Raio cai na horda sem parar',c:0x8ad8ff,ic:'raio'},festa:{n:'Festa Junina',x:'Tudo dá o dobro de dinheiro',c:0xff8c3a,ic:'solar'}};
function evOf(S,l){if(l<4||l%5===0||S.ecl)return null;var n=Math.sin(l*57.3+zi(S)*91.7+(S.q0||0)*23.1)*43758.5;n-=Math.floor(n);if(n>.38)return null;var K=Object.keys(EV);return K[Math.floor(n/.38*K.length)]}
function soulsFor(S,g){var f=g.kills/Math.max(1,g.total);return Math.max(1,Math.floor((1.2+Math.pow(g.level,1.25)*.42)*Math.pow(1.055,Math.max(0,g.level-12))*(.25+.75*f)*Math.pow(1.5,zi(S))*mods(S).souls*(g.evn==='sangue'?2:1)))}
// MARCOS SEM FIM
var MS={kill:{n:'Bichos derrotados',b:500,k:4},win:{n:'Fases vencidas',b:10,k:2.2},boss:{n:'Chefes derrubados',b:3,k:2.2},lose:{n:'Levantar depois de cair',b:3,k:2.2},tower:{n:'Torres erguidas',b:3,k:2},gold:{n:'Dourados pegos',b:3,k:2},card:{n:'Cartas escolhidas',b:3,k:2.2},ult:{n:'Ultimates soltadas',b:50,k:3}};
var msN=(S,k)=>Math.round(MS[k].b*Math.pow(MS[k].k,S.mst[k]||0)),msG=(S,k)=>40+20*(S.mst[k]||0);
function mark(S,k,n){S.ms[k]=(S.ms[k]||0)+(n||1)}
function claimMs(S,k){if((S.ms[k]||0)<msN(S,k))return 0;var v=msG(S,k);S.gems+=v;S.mst[k]=(S.mst[k]||0)+1;return v}
// OBJETIVO: 7 fragmentos, depois o Eclipse
var GN=['Rei da Caverna','Mãe do Brejo','Senhor da Serra','Coroa de Gelo','Forja Viva','Bruxa Maior','Faraó das Dunas'];
function frags(S){var n=0;for(var i=0;i<7;i++)if(S.zb[i]>20)n++;return n}
// cada fragmento devolve uma Sol. repetida vira nivel
var SOLS=['sol','Sol do Site QG','Sol Muse','Sol Manus','Sol Vocaloid','Sol Claude','Super Sol'].map(n=>n==='sol'?n:Object.keys(HE).find(k=>HE[k].n===n));
// o setimo junta as seis: a Super Sol, que ja vem com a vaga dela
var FUS=SOLS[6],vagas=(S,tab)=>S.ss[tab]+(tab==='heroes'&&S.sup?1:0);
function giveSols(S){var n=frags(S),o=[];S.sg=S.sg||0;if(S.world>1)n=Math.max(n,7);while(S.sg<Math.min(n,7)){var k=SOLS[S.sg++];if(k===FUS&&!S.sup)S.sup=1;if(S.heroes[k])S.heroes[k].lv++;else S.heroes[k]={lv:1,n:0};if(k===FUS)S.heroes[k].lv=Math.max(S.heroes[k].lv,Math.round(SOLS.slice(0,6).reduce((a,q)=>a+(S.heroes[q]?S.heroes[q].lv:1),0)/6));if(S.heq.length<vagas(S,'heroes')&&S.heq.indexOf(k)<0)S.heq.push(k);o.push(k)}if(o.length)touch();return o}
// 1 e o Eclipse de sempre. 2 e a fase extra: a forma verdadeira, com a Super Sol em campo.
// quem ja passou da primeira e perdeu na segunda volta direto pra segunda
function startEclipse(S){if(frags(S)<7)return false;S.ecl=S.ec2?2:1;S.level=20;touch();return true}
OR.eclipse=Object.assign({},OR.chefe,{n:'O Eclipse',hp:900,sp:.85,d:34,r:2.5,role:'chefe'});
OR.eclipse2=Object.assign({},OR.chefe,{n:'Eclipse, a Forma Verdadeira',hp:4600,sp:.95,d:64,r:2.9,role:'chefe'});
OR.dourado=Object.assign({},OR.orc,{n:'Dourado',hp:16,sp:3.6,d:0,r:.5,role:'orc'});
function Game(S,opt){var g=this;g.S=S;g.ca=[];touch();g.opt=opt||{};['x','y','px','py','hp','mh','d','cd','r','sp','stun','burn','bd','down','kx','ky','rg','as','ph','slow','lx','ly','sh','fu','hs','av','at','lock','ttl','jt'].forEach(k=>g[k]=new Float32Array(N));['hp','mh','d','bd','sh'].forEach(k=>g[k]=new Float64Array(N));g.gl=new Uint8Array(N);g.ez=new Uint8Array(N);g.rv=new Uint8Array(N);g.fa=new Float32Array(N);g.kd=new Float32Array(N);g.fz=new Float32Array(N);g.mu=new Uint8Array(N);g.crb=new Uint8Array(N);g.cu=new Float32Array(N);g.cre=new Float32Array(N);g.lh=new Float64Array(N);g.hm=new Uint8Array(N);g.hr=new Uint8Array(N);g.hn=new Int16Array(N);g.ht=new Float32Array(N);g.hx=new Float32Array(N);g.hy=new Float32Array(N);g.ak=-1;g.ft=6;g.tkd=3;g.gd=new Float32Array(N);g.rgn=new Float32Array(N);g.iv=new Float32Array(N);g.by=-1;g.tk2=[0,2,2];g.M=[];g.tf=0;g.t=new Int8Array(N);g.k=new Array(N);g.f=new Int8Array(N);g.sl=new Int8Array(N);g.hit=new Uint8Array(N);g.nx=new Int16Array(N);g.an=new Uint8Array(N);g.sm=new Uint8Array(N);g.sc=new Float32Array(N*4);g.dead=[];g.tok=[0,6,6];g.ch=new Int16Array(N).fill(-1);g.free=[];g.E=[];g.P=[];g.Z=[];g.scd={};g.tcd=[0,0,0];g.top=0;g.load(S.level)}
var G=Game.prototype;
// trocou os herois: quem saiu some, quem ficou guarda o lugar, e o novo nasce logo se o antigo tava vivo
G.trocaH=function(hq){var g=this,V={},C={},ol=(g.hsg||'').split(','),vivo=0,i,q;ol.forEach((k,n)=>{if(k)C[k]=g.hcd[n]});for(i=0;i<g.top;i++)if(g.t[i]===2&&!g.sm[i]&&g.sl[i]>=10&&g.sl[i]<20){q=hq.indexOf(g.k[i]);if(q<0||V[q]!=null){vivo++;g.ev({e:'sk',p:'nasce',el:'luz',x:g.x[i],y:g.y[i]});g.kill(i)}else{V[q]=i;g.sl[i]=10+q}}for(q=0;q<hq.length;q++){g.hid[q]=V[q]!=null?V[q]:null;if(V[q]!=null||g.hsg==null)continue;if(C[hq[q]]!=null)g.hcd[q]=C[hq[q]];else if(vivo>0){vivo--;g.hcd[q]=.35}}g.hsg=hq.join()};
G.load=function(l){var g=this,S=g.S;g.level=l;S.level=l;var id=S.ecl?MA.bySize[2][(S.world*17+5)%MA.bySize[2].length]:S.fix!=null?S.fix:sortMap(S,l);if(S.ecl)S.thN=null;g.build(id);touch();g.evn=evOf(S,l);g.ecl=S.ecl|0;g.hq=g.ecl===2&&S.heroes[FUS]&&S.heq.indexOf(FUS)<0?S.heq.concat(FUS):null;g.boss=l%5===0||g.ecl;g.guard=l===20&&!g.ecl;g.revd=0;g.fur=0;g.M=[];g.tf=0;g.total=Math.round(cnt(l)*Math.min(1.35,g.map.mul)*({gigantes:.16,elite:.2,corrida:.9,noite:.9}[g.evn]||1)*(g.ecl===2?.95:g.ecl?.6:1));S.rmax=Math.max(S.rmax||1,l);g.gn=0;g.gt=12+Math.random()*20;g.left=g.total;g.out=0;g.kills=0;g.ft=4+Math.random()*3;g.t.fill(0);g.free=[];for(var i=N-2;i>=0;i--)g.free.push(i);g.top=0;g.cine=-1;g.ftc=0;g.P=[];g.Z=[];g.dead=[];g.base=g.mbase=Math.round(up(S,'base')*mods(S).base);g.acc=S.units.map(()=>0);g.oacc=0;g.time=0;g.tick=0;g.state='go';g.wait=0;g.no=0;g.nu=0;g.hid=[];g.hcd=[0,0,0,0,0];
 g.cast_=horde(zi(S),l);g.povo=R.POVOS.P[R.POVOS.qual(zi(S),l)];if(g.ecl)g.cast_.boss=[g.ecl===2?'eclipse2':'eclipse'];
 // quantas maquinas vem: cresce devagar e olha o time dele. Muito tiro atras = mais maquina
 g.cerN=0;g.cerV=0;if(l>=4&&!g.ecl&&!/gigantes|elite|corrida/.test(g.evn||'')){var fa=0;S.units.forEach(u=>{fa+=atras(u.k)>=3?1:0});fa/=Math.max(1,S.units.length);g.cerN=Math.max(l>6?2:1,Math.round((2+Math.min(9,Math.max(0,l-6)/3))*(.5+1.1*fa)*(g.povo.mais||1)))}g.cerG=g.total*.55/(g.cerN+1);g.cerP=Math.ceil(g.total*.05);var zc=CERZ[(zi(S)+(l/5|0))%CERZ.length];g.cerK=zc;g.T=[];S.tw.forEach((t,n)=>g.putTower(t,n));g.fields();g.fg=g.flow(g.dg,-1);for(i=0;i<mods(S).start;i++)g.unit(i%S.units.length,S.units[i%S.units.length].k,0,1);g.E.push({e:'load'})};
// quem vem nessa fase: 9 papeis, cada um com 1 a 3 caras diferentes dos 350
// herois que podem aparecer do lado deles. As Sols nao: elas tao presas nos cristais
var RV0=null;function RIVS(){return RV0||(RV0=HEC.filter(i=>!/^(Sol|Super Sol)( |$)/.test(CHR[i].n)&&!/^sol/.test(CHR[i].s)).map(i=>'e'+i))}
function horde(z,l){var h=(a)=>{var n=Math.sin(l*91.7+z*47.3+a*13.1)*43758.5;return n-Math.floor(n)},o={},j=0,P=R.POVOS.P[R.POVOS.qual(z,l)];for(var r in POOL){var L=P.q[r].slice(),n=r==='norm'?3:r==='boss'?1:2,q=[];if(l<3&&r!=='boss')L=L.slice(0,1);if(r==='norm'&&L.length<3&&l>2)L=L.concat(P.q.fast.concat(P.q.tank).sort((a,b)=>h(a.length+(+a.slice(1)||7))-h(b.length+(+b.slice(1)||7))).slice(0,3-L.length));if(!L.length)L=(r==='range'?P.q.fast:P.q.norm).concat(P.q.tank).slice(0,2);while(q.length<n&&L.length)q.push(L.splice(Math.floor(h(++j)*L.length),1)[0]);o[r]=q}if(P.k==='orcs'&&P.dr.length&&l>3&&l%5===0&&h(9)<.5)o.boss=['e249'];if(l%5===0&&l%25!==0&&h(77)<.2){var so=RIVS();o.boss=[so[Math.floor(h(5)*so.length)]]}return o}
function S0(S,id){return S.fixT!=null?S.fixT:S.thN!=null&&S.fix==null?S.thN:MA.theme(id,S.zone,S.level)}
// sorteio: um mapa que caiu fica fora por 30 fases; familia e ambiente tambem nao repetem em seguida
function sortMap(S,l){var s=l<3?0:l===20?1:l%10===0?3:l%5===0?2:[0,0,0,1,1,1,1,2][Math.random()*8|0],H=S.hist,rf=H.slice(-3).map(i=>MA.map(i).f),q=MA.bySize[s].filter(i=>H.indexOf(i)<0),q2=q.filter(i=>rf.indexOf(MA.map(i).f)<0);if(q2.length)q=q2;var id=q[Math.random()*q.length|0],t;H.push(id);while(H.length>30)H.shift();do{t=Math.random()*MA.TH.length|0}while(S.thH.indexOf(t)>=0);S.thH.push(t);if(S.thH.length>3)S.thH.shift();S.thN=t;return id}
G.build=function(id){var g=this,m=MA.map(id);g.map=m;m.th=S0(g.S,id);MA.entradas(m,Math.random,g.S.fix==null);m.mk=id*4+m.fl;g.W=m.W;g.H=m.H;g.GW=m.W*2;g.GH=m.H*2;g.sd=MA.raster(m);g.FS=m.s>1?2:1;g.CW=Math.ceil(m.W/CS)+1;g.CH=Math.ceil(m.H/CS)+1;g.hd=[new Int16Array(g.CW*g.CH).fill(-1),new Int16Array(g.CW*g.CH).fill(-1)];
 g.FW=Math.ceil(m.W/g.FS);g.FH=Math.ceil(m.H/g.FS);g.co=new Float32Array(g.FW*g.FH);for(var y=0;y<g.FH;y++)for(var x=0;x<g.FW;x++){var s=g.sample((x+.5)*g.FS,(y+.5)*g.FS);g.co[y*g.FW+x]=s>-.35?0:1+(s>-1.5?1.4:0)}
 g.door=[];g.gate=[];for(x=0;x<m.W;x++){if(g.sample(x+.5,m.H-1)<-.8)g.door.push(x+.5);}
 // castelo: algum chao largo longe dos portoes
 g.ent=m.ent.slice();var d0,mx,ci,FS=g.FS;
 // so valem entradas do mesmo pedaco de chao; e tem que sobrar distancia ate o castelo
 g.portoes();(function(){var bs=null;g.ent.forEach(function(e){var d=g.dij([g.cell(e.p[e.p.length>>1].x,e.p[e.p.length>>1].y)]),n=0;for(var c=0;c<d.length;c++)if(d[c]<1e5)n++;if(!bs||n>bs[0])bs=[n,d]});if(bs)g.ent=g.ent.filter(function(e){return e.p.some(function(p){return bs[1][g.cell(p.x,p.y)]<1e5})})})();
 for(;;){g.portoes();d0=g.dij(g.gate.map(p=>g.cell(p.x,p.y)));mx=0;for(ci=0;ci<d0.length;ci++)if(d0[ci]<1e5&&d0[ci]>mx)mx=d0[ci];if(mx>=[30,40,56,80][m.s]||g.ent.length<2)break;g.ent.pop()}var lim=[-4.2,-3.7,-3.2,-2.6,-2,-1.4],pk=[],q0=0;while(!pk.length&&q0<6){for(ci=0;ci<d0.length;ci++){var X=(ci%g.FW+.5)*FS,Y=((ci/g.FW|0)+.5)*FS;if(d0[ci]<1e5&&d0[ci]>mx*(q0<4?.68:.5)&&g.sample(X,Y)<lim[q0]&&X>4&&X<m.W-4&&Y<m.H-4.5&&Y>8)pk.push([X,Y,d0[ci]])}q0++}
 if(!pk.length)pk=[[g.door[g.door.length>>1]||m.W/2,m.H-5,1]];pk.sort((a,b)=>b[2]-a[2]);var pi=pk[Math.floor(((id*37+11)%97)/97*Math.max(1,pk.length*.75))];g.cx=pi[0];g.cy=pi[1];g.cc=[];for(ci=0;ci<d0.length;ci++)if(g.co[ci]&&Math.hypot((ci%g.FW+.5)*FS-g.cx,((ci/g.FW|0)+.5)*FS-g.cy)<Math.max(2,FS*1.1))g.cc.push(ci);
 g.db=g.dij(g.cc);g.gate=g.gate.filter(p=>g.db[g.cell(p.x,p.y)]<1e5);g.ent.forEach(e=>e.p=e.p.filter(p=>g.db[g.cell(p.x,p.y)]<1e5));g.ent=g.ent.filter(e=>e.p.length);g.dg=g.dij(g.gate.map(p=>g.cell(p.x,p.y)));var ds=0;g.gate.forEach(p=>ds=Math.max(ds,g.db[g.cell(p.x,p.y)]));g.rotas();m.len=ds;m.sp=Math.min(4.2,Math.max(1,ds/(m.s>1?150:120)))};
// torre so em chao normal: nada de parede, castelo, portao ou outra torre
G.canPut=function(x,y,me){var g=this;if(!(x>1&&y>1&&x<g.W-1&&y<g.H-1)||g.sample(x,y)>-1.05)return'Aqui é paredão';if(Math.hypot(x-g.cx,(y-g.cy)*1.15)<4)return'Muito perto do castelo';if(g.dg[g.cell(x,y)]<9)return'Muito perto do portão deles';for(var i=0;i<g.T.length;i++)if(g.T[i].ref!==me&&Math.hypot(g.T[i].x-x,g.T[i].y-y)<2.1)return'Já tem torre aí';return''};
G.putTower=function(t,n){var g=this,S=g.S,T=TW[t.k];if(!T)return;if(t.m!==g.map.mk||g.canPut(t.x,t.y,t)){var ok=0,i,gx=g.gate[(n*3)%g.gate.length],x=gx.x,y=gx.y,path=[],st=0;var F=g.flow(g.dij(g.cc),1);while(st++<1500){var c=g.cell(x,y);path.push([x,y]);if(g.db[c]<4)break;x+=F[c*2]*.8;y+=F[c*2+1]*.8}path.reverse();
  for(i=0;i<260&&!ok;i++){var p=path[Math.min(path.length-1,8+((n*5+i)%Math.max(6,Math.min(46,path.length*.6|0))))],a=(n*2.4+i*1.7)%6.283,r=2.2+(i%4)*.7;x=p[0]+Math.cos(a)*r;y=p[1]+Math.sin(a)*r;if(!g.canPut(x,y,t))ok=1}if(!ok)return;t.x=x;t.y=y;t.m=g.map.mk}
 var mh=150*orcDm(S,g.level)*(T.hp||1)*Math.pow(1.3,t.lv-1)*mods(S).thp/mods(S).edmg;g.T.push({ref:t,k:t.k,x:t.x,y:t.y,hp:mh,mh:mh,cd:.5+n*.13,sp:6+n,a:-9,a2:-9})};
G.buyTower=function(k,x,y){var g=this,S=g.S,p=tPrice(S,k);if(S.tw.length>=tCap(S)||S.cash<p||TW[k].u>tLib(S)||g.canPut(x,y))return false;S.cash-=p;var t={k:k,lv:1,x:x,y:y,m:g.map.mk,paid:p};S.tw.push(t);mark(S,'tower');g.putTower(t,0);g.ev({e:'sk',p:'impacto',el:TW[k].e,x:x,y:y,r:1.6});return true};
G.upTower=function(t){var g=this,S=g.S,p=tUp(S,t);if(t.lv>=TMAX||S.cash<p)return false;S.cash-=p;t.lv++;t.paid+=p;var q=g.T.find(z=>z.ref===t);if(q){q.mh*=1.3;q.hp=q.mh;g.ev({e:'sk',p:'avatar',el:TW[t.k].e,x:q.x,y:q.y})}return true};
G.sellTower=function(t){var g=this,S=g.S;S.cash+=Math.min(t.paid||0,tPrice(S,t.k)*t.lv)*.6;S.tw=S.tw.filter(z=>z!==t);g.T=g.T.filter(z=>z.ref!==t)};
G.fixTower=function(t){var g=this,S=g.S,p=tPrice(S,t.k)*.4;if(S.cash<p||g.T.some(z=>z.ref===t))return false;S.cash-=p;g.putTower(t,0);return true};
G.hitT=function(q,d,i){var g=this;q.hp-=d;q.hurt=g.time;if(q.k==='barricada'){g.sx=q.x;g.sy=q.y;g.wh='cut';g.hurt(i,g.pow()*.05*Math.pow(1.28,q.ref.lv-1))}if(q.hp<=0){g.T=g.T.filter(z=>z!==q);if(!q.ref.tmp)g.ev({e:'tdie',x:q.x,y:q.y,k:q.k})}};
var PH=N-1;
G.spawnGold=function(){var g=this;if(g.gn>5)return;for(var i=0;i<60;i++){var x=2+Math.random()*(g.W-4),y=2+Math.random()*(g.H-4);if(g.sample(x,y)<-1.4&&g.dg[g.cell(x,y)]>14&&g.dg[g.cell(x,y)]<1e5&&g.db[g.cell(x,y)]>6){var j=g.add(1,'dourado',x,y,{hp:orcHp(g.S,g.level)*14,d:0,r:.52,sp:2.6*g.map.sp,rg:.1,as:1});if(j>=0){g.sm[j]=1;g.gl[j]=1;g.gn++;g.ttl[j]=0;for(var z=0;z<4;z++)g.sc[j*4+z]=1e9;g.ev({e:'goldin',x:x,y:y})}return}}};
// toque do jogador: faisca do sol onde o dedo encosta
G.tap=function(x,y){var g=this;if(g.state!=='go'||g.time-(g.tp||-9)<.08)return 0;g.tp=g.time;var d=g.pow()*.5*mods(g.S).cmd,n=0;g.sx=x;g.sy=y+.5;g.areaT(1,x,y,1.5,j=>{n++;g.wh='fire';if(g.gl[j])g.hurt(j,Math.max(d,g.mh[j]*.13),'a');else g.hurt(j,d,'a')});g.ev({e:'tap',x:x,y:y,n:n});return n};
G.towers=function(dt){var g=this,S=g.S;if(!g.T.length)return;var pw=g.pow()*.28*mods(S).tdmg,trg=mods(S).trg,mel=mods(S).el,chx=mods(S).chain;g.T.forEach(function(q){var T=TW[q.k],lv=q.ref.lv,d=T.d*pw*Math.pow(1.28,lv-1)*(mel[T.e]&&q.k!=='raio'&&q.k!=='gelo'&&q.k!=='fogo'&&q.k!=='vento'&&q.k!=='arcano'&&q.k!=='dragao'&&q.k!=='farol'&&!ATQ[q.k]?mel[T.e]:1),x=q.x,y=q.y-1.5,j,n;q.cd-=dt*(g.tf>0?1.7:1);q.sp-=dt;
  if(q.cd<=0){q.cd=T.cd*Math.max(.6,1-.03*(lv-1));var fire=()=>{q.a=g.time;g.sx=x;g.sy=y};
   if(q.k==='ouro'){var v=tUnit(S)*.009*Math.pow(1.3,lv-1);S.cash+=v;S.run+=v;fire();g.ev({e:'coin',x:x,y:y})}
   else if(q.k==='cura'){n=0;g.areaT(2,q.x,q.y,T.rg,a=>{if(g.hp[a]<g.mh[a]){n++;g.hp[a]=Math.min(g.mh[a],g.hp[a]+g.mh[a]*Math.min(.4,.1+.02*lv))}});if(Math.hypot(q.x-g.cx,q.y-g.cy)<T.rg+3&&g.base<g.mbase&&g.base>0){g.base=Math.min(g.mbase,g.base+g.mbase*(.004+.001*Math.min(20,lv)));n++}if(n){fire();g.ev({e:'sk',p:'cura',el:'luz',x:q.x,y:q.y,r:T.rg*.8})}}
   else if(q.k==='tambor'){n=0;g.areaT(2,q.x,q.y,T.rg+Math.min(3,lv*.2),a=>{g.fu[a]=3.2;n++});if(n){fire();g.ev({e:'sk',p:'grito',el:'sangue',x:q.x,y:q.y,r:T.rg*.7})}}
   else if(q.k==='barricada'){}
   else{j=g.near(1,q.x,q.y,(T.rg+Math.min(3,lv*.15))*trg);if(j<0)q.cd=.25;else{fire();var tx=g.x[j],ty=g.y[j],L=Math.hypot(tx-x,ty-y)||1,ux=(tx-x)/L,uy=(ty-y)/L;
    switch(q.k){case'flecheira':for(n=0;n<Math.min(6,1+(lv/3|0));n++){var jj=n?g.near(1,tx+Math.random()*4-2,ty+Math.random()*4-2,4):j;if(jj>=0)g.shot({k:'arrow',x:x,y:y,h:jj,tx:g.x[jj],ty:g.y[jj],v:30,d:d,l:1.1})}break;
     case'balista':g.shot({k:'lance',x:x,y:y,vx:ux*28,vy:uy*28,d:d,l:.7,pi:60,rr:.75,fly:1});break;
     case'fogo':case'gelo':g.shot({k:'skp',el:T.e,x:x,y:y,vx:ux*15,vy:uy*15,d:d,l:.75,pi:9,rr:.85,tm:1,own:PH,big:1.1,fly:1});break;
     case'veneno':g.shot({k:'venom',x:x,y:y,sx:x,sy:y,tx:tx,ty:ty,T:.6,l:.6,d:d,ar:T.ar+Math.min(1.6,lv*.08),poi:1});break;
     case'catapulta':case'canhao':case'morteiro':case'foguetes':g.shot({k:q.k==='foguetes'?'rocket':'rock',x:x,y:y,sx:x,sy:y,tx:tx,ty:ty,T:.7,l:.7,d:d,ar:T.ar+Math.min(1.6,lv*.08),kb:5});break;
     case'raio':var c=j,se={},pts=[[x,y]];for(n=0;n<Math.min(16,4+lv)+chx&&c>=0;n++){se[c]=1;pts.push([g.x[c],g.y[c]]);var px=g.x[c],py=g.y[c];g.elh(PH,c,'raio',d);c=g.near(1,px+Math.random()*2-1,py+Math.random()*2-1,3.4,c);if(se[c])c=-1}g.ev({e:'sk',p:'cadeia',el:'raio',x:x,y:y,pts:pts});break;
     case'vento':g.shot({k:'skw',el:'vento',x:x,y:y+1,vx:ux*11,vy:uy*11,d:d,l:.75,pi:999,rr:2,tm:1,own:PH,kb:12,big:1.4});break;
     case'arcano':case'dragao':var R=T.rg+1,w=q.k==='dragao'?1.5:.7,sn={};g.ev({e:'sk',p:'feixe',el:T.e,x:x,y:y+.5,x2:x+ux*R,y2:y+uy*R,a:Math.atan2(uy,ux),r:R,h:q.k==='dragao'});for(n=.5;n<=R;n+=.9)g.areaT(1,x+ux*n,y+uy*n,w,a=>{if(!sn[a]){sn[a]=1;g.elh(PH,a,T.e,d)}});break;
     case'farol':g.ev({e:'beam',x:x,y:y-.8,x2:tx,y2:ty});g.sboom(PH,1,tx,ty,1.2,d,'luz',0);break;
     case'ossos':g.bones(q.x,q.y,Math.min(4,1+(lv/4|0)),lv,d*mods(S).summ);break;
     default:if(ATQ[q.k])ATQ[q.k](g,{q:q,j:j,x:x,y:y,tx:tx,ty:ty,ux:ux,uy:uy,d:q.k==='quartel'?d*mods(S).summ:d,lv:lv,rg:Math.min(16,(T.rg+Math.min(3,lv*.15))*trg)})}}}}
  // poder especial a partir do nivel 5
  if(lv>=5&&q.sp<=0){q.sp=1;var p=T.sp[0];if(p==='ouro'){v=tUnit(S)*.05*Math.pow(1.3,lv-5);S.cash+=v;S.run+=v;g.ev({e:'coin',x:x,y:y,big:1});q.sp=20;q.a2=g.time}else if(p==='ossos'){if(g.near(1,q.x,q.y,T.rg+3)>=0){g.bones(q.x,q.y,5,lv,pw*Math.pow(1.28,lv-1));q.sp=22;q.a2=g.time}}else if(p==='quartel'){if(g.near(1,q.x,q.y,T.rg+4)>=0){g.guardas(q.x,q.y,5,pw*T.d*1.5*Math.pow(1.28,lv-1)*mods(S).summ);q.sp=24;q.a2=g.time}}else if(p==='furiaT'){n=0;g.areaT(2,q.x,q.y,T.rg+3,a=>{g.fu[a]=7;g.hs[a]=7;g.sh[a]=Math.max(g.sh[a],g.mh[a]*.3);n++});if(n>2){q.sp=20;q.a2=g.time;g.ev({e:'sk',p:'furia',el:'sangue',x:q.x,y:q.y,r:T.rg+2,h:1})}}else{j=g.near(1,q.x,q.y,T.rg+1);if(j>=0||p==='milagre'){g.t[PH]=2;g.k[PH]='tw_'+q.k;g.x[PH]=q.x;g.y[PH]=q.y;g.r[PH]=.5;g.sl[PH]=0;g.d[PH]=Math.max(d,pw*2*Math.pow(1.28,lv-1))*.9;g.fu[PH]=g.av[PH]=0;g.mh[PH]=g.hp[PH]=1;g.rg[PH]=T.rg;g.sm[PH]=1;if(g.skill(PH,1,j)){q.sp=16;q.a2=g.time}g.t[PH]=0}}}})};
var SKEL=CHR.findIndex(c=>c.n==='Esqueleto');
// guarda do quartel: fica pouco tempo e segura o caminho
G.guardas=function(x,y,n,d){var g=this,c=0,i;for(i=0;i<g.top;i++)if(g.t[i]===2&&g.k[i]==='guerreiro'&&g.ttl[i]>0&&g.sm[i])c++;for(i=0;i<n&&c<24;i++,c++){var a=Math.random()*6.283,X=x+Math.cos(a)*1.6,Y=y+1+Math.sin(a)*1.2;if(g.sample(X,Y)>-.4){X=x;Y=y+1.1}var j=g.add(2,'guerreiro',X,Y,{hp:d*16+8,d:d*1.5,r:.42,sp:4*g.map.sp,rg:1.3,as:1.2,sl:0});if(j<0)return;g.sm[j]=1;g.ttl[j]=18;for(var z=0;z<4;z++)g.sc[j*4+z]=1e9;g.ev({e:'sk',p:'nasce',el:'aco',x:X,y:Y})}};
G.bones=function(x,y,n,lv,d){var g=this;for(var i=0;i<n;i++){var a=Math.random()*6.283,X=x+Math.cos(a)*1.5,Y=y+Math.sin(a)*1.3;if(g.sample(X,Y)>-.4){X=x;Y=y+1.1}var j=g.add(2,'c'+SKEL,X,Y,{hp:d*9+5,d:d*1.6,r:.42,sp:4.6*g.map.sp,rg:1.2,as:1.1,sl:0});if(j<0)return;g.sm[j]=1;g.ttl[j]=16;for(var z=0;z<4;z++)g.sc[j*4+z]=1e9;g.ev({e:'sk',p:'nasce',el:'sombra',x:X,y:Y})}};
G.cell=function(x,y){var a=x/this.FS|0,b=y/this.FS|0;a=a<0?0:a>=this.FW?this.FW-1:a;b=b<0?0:b>=this.FH?this.FH-1:b;return b*this.FW+a};
G.sample=function(x,y){var a=x*2|0,b=y*2|0,w=this.GW,h=this.GH;a=a<0?0:a>=w?w-1:a;b=b<0?0:b>=h?h-1:b;return this.sd[b*w+a]};
// menor caminho com monte (cada celula entra uma vez so, aguenta mapa gigante)
G.dij=function(seed,off,extra){var g=this,W=g.FW,H=g.FH,n=W*H,D=new Float32Array(n).fill(1e6),hi=[],hv=[],co=g.co,fs=g.FS;
 function push(i,v){var k=hi.length;hi.push(i);hv.push(v);while(k){var p=k-1>>1;if(hv[p]<=v)break;hi[k]=hi[p];hv[k]=hv[p];k=p}hi[k]=i;hv[k]=v}
 for(var a=0;a<seed.length;a++){var c=seed[a],v=off?off[a]:0;if(co[c]&&v<D[c]){D[c]=v;push(c,v)}}
 while(hi.length){var i=hi[0],d=hv[0],li=hi.pop(),lv=hv.pop(),m=hi.length;if(m){var k=0;for(;;){var q=k*2+1;if(q>=m)break;if(q+1<m&&hv[q+1]<hv[q])q++;if(hv[q]>=lv)break;hi[k]=hi[q];hv[k]=hv[q];k=q}hi[k]=li;hv[k]=lv}
  if(d>D[i]+1e-4)continue;var x=i%W,y=i/W|0;for(var b=-1;b<2;b++){var yy=y+b;if(yy<0||yy>=H)continue;for(var e=-1;e<2;e++){var xx=x+e;if((!b&&!e)||xx<0||xx>=W)continue;var j=yy*W+xx;if(!co[j]||(b&&e&&(!co[y*W+xx]||!co[yy*W+x])))continue;var nd=d+(co[j]+(extra?extra[j]:0))*(b&&e?1.414:1)*fs;if(nd<D[j]-1e-4){D[j]=nd;push(j,nd)}}}}
 return D};
G.flow=function(D,def){var g=this,W=g.FW,H=g.FH,co=g.co,F=new Float32Array(W*H*2);for(var y=0;y<H;y++)for(var x=0;x<W;x++){var i=y*W+x,fx=0,fy=0,op=co[i]>0,m=op?D[i]:1e5,bw=0,bx=0,by=0;for(var a=-1;a<2;a++)for(var e=-1;e<2;e++){var u=x+a,v=y+e;if((!a&&!e)||u<0||v<0||u>=W||v>=H)continue;var j=v*W+u;if(co[j]&&D[j]<m&&!(op&&a&&e&&(!co[y*W+u]||!co[v*W+x]))){var w=(m-D[j])/(a&&e?1.414:1);if(op){fx+=a*w;fy+=e*w}if(w>bw){bw=w;bx=a;by=e}}}
 // celula de parede: volta pro vizinho aberto. aberta: mistura o melhor vizinho com a media, pra nunca zerar
 if(bw>0){var l=Math.hypot(fx,fy)||1,k=Math.hypot(bx,by);var dt=(fx*bx+fy*by)/l/k;fx=fx/l*.55+bx/k;fy=fy/l*.55+by/k;l=Math.hypot(fx,fy);if(dt<.55){fx=bx/k;fy=by/k;l=1}F[i*2]=fx/l;F[i*2+1]=fy/l}else if(op)F[i*2+1]=def}return F};
G.fields=function(){var g=this,n=g.FW*g.FH,ex=new Float32Array(n),i,sd=[],of=[],see=new Uint8Array(n),k=.32/(g.FS*g.FS);
 for(i=0;i<g.top;i++)if(g.t[i]===1&&!OR[g.k[i]].deco){var c=g.cell(g.x[i],g.y[i]);ex[c]+=k*g.r[i]*2;if(!see[c]&&g.dg[c]>5){see[c]=1;sd.push(c);of.push(g.db[c]*.12)}}
 g.fo=g.flow(g.dij(g.cc,null,ex),1);if(!sd.length){sd=g.gate.map(p=>g.cell(p.x,p.y));of=null}g.fsub=g.flow(g.dij(sd,of),0)};
G.add=function(t,k,x,y,o){var g=this,i=g.free.pop();if(i===undefined)return -1;if(i>=g.top)g.top=i+1;g.t[i]=t;g.k[i]=k;(g.bn||(g.bn=[]))[i]=g.time;g.x[i]=g.px[i]=x;g.y[i]=g.py[i]=y;g.hp[i]=g.mh[i]=g.lh[i]=o.hp;g.mu[i]=g.crb[i]=0;g.cu[i]=g.cre[i]=0;g.d[i]=o.d;g.cd[i]=Math.random()*.5;g.r[i]=o.r;g.sp[i]=o.sp;g.rg[i]=o.rg;g.as[i]=o.as;g.stun[i]=g.burn[i]=g.slow[i]=g.down[i]=g.kx[i]=g.ky[i]=0;g.f[i]=1;g.sl[i]=o.sl==null?-1:o.sl;g.hit[i]=0;g.ch[i]=-1;g.ez[i]=o.ez||0;g.rv[i]=0;g.kd[i]=g.fz[i]=0;g.fa[i]=t===1?0:Math.PI;g.sh[i]=g.fu[i]=g.hs[i]=g.av[i]=g.lock[i]=g.ttl[i]=g.jt[i]=0;g.an[i]=0;g.at[i]=-9;g.sm[i]=0;g.gl[i]=0;g.gd[i]=g.rgn[i]=g.iv[i]=0;g.lx[i]=g.ly[i]=0;var hr=g.sl[i]>=10,cm=hr?.42:t===2?1:g.r[i]>1.5?.42:g.r[i]>.6?1:1.9,Kt=KIT[k];if(Kt&&Kt.k.length===1)cm=1;for(var q=0;q<4;q++)g.sc[i*4+q]=g.time+(Kt&&Kt.k[q]?Kt.k[q].cd:20)*cm*(hr?.15:.15+Math.random()*.6);g.ph[i]=Math.random()*6;g.hm[i]=g.hr[i]=0;g.ht[i]=0;if(t===1)g.no++;else g.nu++;return i};
function cashOf(g,i){var r=g.r[i];return r>1.5?160:r>1?28:r>.77?9:r>.66?16:OR[g.k[i]].c}
G.kill=function(i){var g=this;if(!g.t[i])return;if(g.t[i]===1)g.no--;else g.nu--;g.t[i]=0;g.free.push(i)};
G.ev=function(e){if(this.E.length<500)this.E.push(e)};
G.hurt=function(i,d,src){var g=this,zn=g.zn|0,fk=g.fk;g.zn=g.fk=0;if(!g.t[i])return;if(i===g.cine)d*=.55;if(g.t[i]===1){var m=mods(g.S);if(g.down[i]>0)d*=2;if(m.crit&&Math.random()<m.crit){d*=3;g.cr=1}if(g.r[i]>.7)d*=m.boss;if(m.slowp&&Math.random()<m.slowp)g.slow[i]=Math.max(g.slow[i],1.5);if(m.exec&&g.r[i]<1.5&&g.hp[i]-d<g.mh[i]*m.exec)d=g.hp[i]+g.sh[i]+1;var o=OR[g.k[i]];if(o.sh&&src==='r')d*=o.sh}if(g.gd[i]>0){var kt=KIT[g.k[i]],by=g.by;if(kt.st==='guarda')d*=1-kt.v/100;else if(kt.st==='esquiva'){if(src!=='b'&&Math.random()*100<kt.v){if(Math.random()<.4)g.ev({e:'miss',x:g.x[i],y:g.y[i]});return}}else if(kt.st==='espinho'&&by>=0&&g.t[by]&&src==null){g.by=-1;g.hurt(by,d*kt.v/100,'a');g.by=by;if(!g.t[i])return}}if(g.fur)d*=1+g.fur;if(g.av[i]>0)d*=.6;if(g.sh[i]>0&&src!=='b'){var ab=Math.min(d,g.sh[i]);g.sh[i]-=ab;d-=ab;if(d<=0){g.hit[i]=2;return}}
 var cab=0;if(zn){if(zn===1)cab=1,d*=2;else if(zn!==4){d*=zn===3?.85:.75;if(zn!==3&&g.r[i]<1.5)g.slow[i]=Math.max(g.slow[i],zn===5?.5:.8)}}else if((src==null||src==='r')&&d>0&&corpo(g.k[i])&&Math.random()<(src==='r'?.14:.07)){cab=1;d*=src==='r'?2:1.7}if(g.iv[i]>0&&d>=g.hp[i])d=Math.max(0,g.hp[i]*.5);g.hp[i]-=d;g.lh[i]-=d;g.hit[i]=3;if(g.hp[i]>0){var fl=fk==='arrow'||fk==='spear'||fk==='star'?1:0;if(cab||fl)g.ev({e:'crava',i:i,cab:cab,z:zn,k:fk,s:fl,x:g.x[i],y:g.y[i],sx:g.sx,sy:g.sy,r:g.r[i]});if(src!=='b')g.parte(i,d,src,zn);if(src!=='b'&&d>g.mh[i]*(g.r[i]>.6?.3:.17)&&g.r[i]<1.2&&!(g.kd[i]>0)&&Math.random()<.3+(g.ak>=0&&g.t[g.ak]?.12*g.ez[g.ak]+(g.r[g.ak]>.9?.4:0):0))g.launch(i);if(Math.random()<.3)g.ev({e:'hit',x:g.x[i],y:g.y[i],o:g.t[i]===1});return}
 if(g.ez[i]>=3&&CLS[g.k[i]]==='T'&&!g.rv[i]){g.rv[i]=1;g.hp[i]=g.mh[i]*.35;g.iv[i]=1;g.ev({e:'s1',p:'casca',el:'luz',x:g.x[i],y:g.y[i],i:i});return}
 var sx=g.sx,sy=g.sy,dx=g.x[i]-sx,dy=g.y[i]-sy,dl=Math.hypot(dx,dy)||1;if(src==='b'){dx=dy=0}else{dx/=dl;dy/=dl}var dev={e:'die',i:i,z:g.ez[i],fa:g.fa[i],kd:g.kd[i],x:g.x[i],y:g.y[i],k:g.k[i],o:g.t[i]===1,r:g.r[i],dx:dx,dy:dy,f:g.f[i],w:src==='b'?(g.slow[i]>0?'venom':'fire'):g.wh||(src==='r'?'shot':'cut'),ov:-g.hp[i]>g.mh[i]*.9,cab:cab};g.fatal(i,dev,src);g.ev(dev);
 if(g.gl[i]){var gv=orcCash(g.S,g.level)*cnt(g.level)*.22;g.S.cash+=gv;g.S.run+=gv;g.S.gems+=3;mark(g.S,'gold');g.ev({e:'gold',x:g.x[i],y:g.y[i],c:gv});g.gn=0;g.kill(i);return}if(g.t[i]===2&&!g.dying){var ml=mods(g.S);if(ml.last&&g.sl[i]<10){g.dying=1;var bx=g.x[i],by=g.y[i],bd0=g.mh[i]*.12*ml.last;g.Z.push({t:.05,fn:()=>g.sboom(PH,1,bx,by,1.9,bd0,'fogo',3)});g.ev({e:'boom',x:bx,y:by,r:1.7});g.dying=0}if(ml.life2&&!g.sm[i]&&g.sl[i]<10&&Math.random()<ml.life2){var sk=g.sl[i],kk2=g.k[i];g.Z.push({t:.6,fn:()=>{if(g.S.units[sk]&&g.nu<900){var u9=g.S.units[sk],z=g.unit(sk,kk2,0,u9.k===kk2?1:kDmg(g.S,kk2,lvOf(g.S,kk2)||1,sk)/uDmg(g.S,sk));if(z>=0)g.ev({e:'sk',p:'renasce',el:'luz',x:g.x[z],y:g.y[z],r:1.2})}}})}}if(g.sm[i]){if(g.hm[i]===10)g.casaCai(i);g.kill(i);return}if(g.t[i]===2&&g.sl[i]<10){if(g.dead.length>60)g.dead.shift();g.dead.push({k:g.k[i],x:g.x[i],y:g.y[i],hp:g.mh[i],d:g.d[i],r:g.r[i],sp:g.sp[i],rg:g.rg[i],as:g.as[i],sl:g.sl[i]})}
 if(g.t[i]===1){var mv=mods(g.S).vamp;if(mv&&Math.random()<.5)g.areaT(2,g.x[i],g.y[i],3,a=>{g.hp[a]=Math.min(g.mh[a],g.hp[a]+g.mh[a]*mv*2)});mark(g.S,'kill');if(g.r[i]>1.5)mark(g.S,'boss');var c=Math.pow(1.5,g.ez[i])*orcCash(g.S,g.level)*(g.evn==='noite'?1.6:g.evn==='festa'?2:g.evn==='gigantes'?3.2:g.evn==='elite'?2.4:1)*cashOf(g,i);g.S.cash+=c;g.S.run+=c;g.S.kills++;var c0=OR[g.k[i]].c0;if(c0!=null)g.S.seen[c0]=(g.S.seen[c0]||0)+1;if(g.hm[i]===10)g.casaCai(i);else g.levanta(i);if(g.rv9&&g.rv9[i]&&g.rv9[i]===g.bn[i])g.rivCai(i);if(OR[g.k[i]].cerco){dev.cr=g.tripula(i)?1:0;var cm=g.S.cerm||(g.S.cerm={});cm[g.k[i]]=(cm[g.k[i]]||0)+1}g.kills++;g.left--;qadd(g.S,'kill',1)}
 else if(g.sl[i]>=10){g.hcd[g.sl[i]-10]=8*mods(g.S).hcd}
 g.kill(i)};
var KT=1.05;
// ficou dentro da parede: volta pro chao livre mais perto
G.solta=function(i){var g=this,x=g.x[i],y=g.y[i];for(var r=.5;r<7;r+=.5)for(var a=0;a<12;a++){var u=x+Math.cos(a*.5236)*r,v=y+Math.sin(a*.5236)*r;if(u>1&&v>1&&u<g.W-1&&v<g.H-1&&g.sample(u,v)<-.5){g.x[i]=g.px[i]=u;g.y[i]=g.py[i]=v;g.kx[i]=g.ky[i]=0;return}}if(g.t[i]===2){g.x[i]=g.px[i]=g.cx;g.y[i]=g.py[i]=g.cy+2.4}};
G.launch=function(i,p){var g=this;if(g.hm[i]===10||g.tkd<1||g.gl[i]||g.fz[i]>g.time||g.sl[i]>=10&&Math.random()<.6||g.mu[i]&3&&corpo(g.k[i])===1)return;g.tkd--;var dx=g.x[i]-g.sx,dy=g.y[i]-g.sy,l=Math.hypot(dx,dy);if(l<.05){dx=Math.random()-.5;dy=g.t[i]===1?-1:1;l=Math.hypot(dx,dy)}var v=(p||1)*(9+Math.random()*8)/(1+g.r[i]*.8);g.kx[i]+=dx/l*v;g.ky[i]+=dy/l*v;g.kd[i]=KT;g.stun[i]=Math.max(g.stun[i],KT);g.lock[i]=0;g.an[i]=0;g.ev({e:'voa',x:g.x[i],y:g.y[i],i:i,dx:dx/l,dy:dy/l,r:g.r[i]})};
// finalizacao: chance pequena de o golpe que mata virar cena
var noF=k=>k==='sol'||k==='eclipse'||k==='eclipse2'||HE[k]&&HE[k].sol||OR[k]&&OR[k].c0!=null&&CHR[OR[k].c0].n.indexOf('Sol ')===0;
G.fatal=function(i,e,src){if(this.hm[i]===10)return false;var g=this,a=g.ak,S=g.S,ci=a>=0&&(a===g.cine&&g.t[a]===2||g.dueA===a+1);if(src==='b'||a<0||a===i||!g.t[a]||g.mu[a]||g.mu[i]&3||a>=PH||S.fat===2||g.t[a]===g.t[i]||g.gl[i]||g.sm[i]||noF(g.k[i])||g.fz[a]>g.time||g.kd[a]>0||e.ov&&g.r[i]<.6&&!ci)return false;var bv=g.r[i]>1.5,ba=g.r[a]>1.5,h=g.sl[a]>=10,D=Math.hypot(g.x[i]-g.x[a],g.y[i]-g.y[a]);if(D>13||g.r[a]<g.r[i]*.5&&!h&&!bv&&!ci)return false;if(ci){if(!g.fc&&(g.time<(g.ftc||18)||Math.random()>(bv?.6:.05)))return false;g.ftc=g.time+30+Math.random()*25}else{
 if(!bv&&g.time<g.ft)return false;var p=(bv?.75:h?.09:ba?.09:g.r[a]>.6?.03:.012)*(1+.8*g.ez[a]);if(g.opt.fat)p=g.opt.fat;if(Math.random()>p)return false;g.ft=g.time+3.5+Math.random()*4.5}var T=ci?1.75:1.5;e.ci=ci?1:0;g.lock[a]=T;g.stun[a]=0;g.iv[a]=T;g.fz[a]=g.time+T;g.kx[a]=g.ky[a]=0;g.fa[a]=Math.atan2(g.x[i]-g.x[a],g.y[i]-g.y[a]);g.f[a]=g.x[i]<g.x[a]?-1:1;Object.assign(e,{e:'fat',a:a,ka:g.k[a],ra:g.r[a],za:g.ez[a],xa:g.x[a],ya:g.y[a],ta:g.t[a],T:T,D:D});return true};
G.near=function(team,x,y,rg,skip){var g=this,CW=g.CW,CH=g.CH,h=g.hd[team-1],b=-1,bd=rg*rg,R=Math.ceil(rg/CS),cx=x/CS|0,cy=y/CS|0;for(var q=0;q<=R;q++){if(b>=0&&(q-1)*CS*(q-1)*CS>bd)break;for(var v=cy-q;v<=cy+q;v++){if(v<0||v>=CH)continue;var st=(v===cy-q||v===cy+q)?1:q*2||1;for(var u=cx-q;u<=cx+q;u+=st){if(u<0||u>=CW)continue;for(var j=h[v*CW+u];j>=0;j=g.nx[j]){if(j===skip||!g.t[j])continue;var dx=g.x[j]-x,dy=g.y[j]-y,rr=g.r[j]-.44,d=dx*dx+dy*dy-(rr>0?rr*2.6:0);if(g.sm[j]&&g.hm[j]===10&&g.r[j]<.97)d=d*3+4;if(d<bd){bd=d;b=j}}}}}return b};
G.wall=function(x,y,a,b){for(var i=1;i<8;i++)if(this.sample(x+(a-x)*i/8,y+(b-y)*i/8)>.2)return true;return false};
G.area=function(x,y,r,fn){var g=this,CW=g.CW,CH=g.CH,h=g.hd[0],a=Math.max(0,(x-r-1)/CS|0),b=Math.min(CW-1,(x+r+1)/CS|0),c=Math.max(0,(y-r-1)/CS|0),d=Math.min(CH-1,(y+r+1)/CS|0);for(var v=c;v<=d;v++)for(var u=a;u<=b;u++)for(var j=h[v*CW+u];j>=0;){var n=g.nx[j];if(g.t[j]===1){var q=Math.hypot(g.x[j]-x,g.y[j]-y);if(q<r+g.r[j]*.6)fn(j,q)}j=n}};
G.areaT=function(tm,x,y,r,fn){var g=this,CW=g.CW,CH=g.CH,h=g.hd[tm-1],a=Math.max(0,(x-r-1)/CS|0),b=Math.min(CW-1,(x+r+1)/CS|0),c=Math.max(0,(y-r-1)/CS|0),d=Math.min(CH-1,(y+r+1)/CS|0);for(var v=c;v<=d;v++)for(var u=a;u<=b;u++)for(var j=h[v*CW+u];j>=0;){var n=g.nx[j];if(g.t[j]===tm){var q=Math.hypot(g.x[j]-x,g.y[j]-y);if(q<r+g.r[j]*.6)fn(j,q)}j=n}};
var ELW={fogo:'fire',gelo:'ice',veneno:'venom',raio:'zap',luz:'fire',sombra:'venom',natureza:'cut',agua:'blast',terra:'blast',vento:'cut',som:'blast',arcano:'zap',aco:'cut',sangue:'cut'};
// efeito do elemento em quem apanha
G.elh=function(i,j,e,d){var g=this;if(!g.t[j])return;if(i<PH&&g.t[i])g.ak=i;if(g.t[j]===1)d*=mods(g.S).el[e]||1;var big=g.r[j]>1.5;switch(e){case'fogo':g.burn[j]=2;g.bd[j]=Math.max(g.bd[j]*(g.burn[j]>0?1:0),d*.15);break;case'gelo':var ic=g.t[j]===1?mods(g.S).ice:0;g.slow[j]=2+ic*2;if(ic&&!big&&Math.random()<.2*ic)g.stun[j]=Math.max(g.stun[j],1);break;case'veneno':g.burn[j]=3;g.bd[j]=d*.14;g.slow[j]=1;break;case'raio':case'som':if(!big&&Math.random()<.35)g.stun[j]=Math.max(g.stun[j],.45);break;case'sombra':case'sangue':if(g.t[i])g.hp[i]=Math.min(g.mh[i],g.hp[i]+Math.min(d,g.hp[j])*.12);break;case'natureza':case'agua':g.slow[j]=1.2;break;case'terra':if(!big)g.stun[j]=Math.max(g.stun[j],.25);break}g.wh=ELW[e];g.hurt(j,d,'a')};
G.stn=function(j,t){var g=this;g.stun[j]=Math.max(g.stun[j],g.r[j]>1.5?t*.2:g.r[j]>.7?t*.6:t)};
G.minion=function(i,n,f){var g=this;for(var q=0;q<n;q++){if((g.t[i]===1?g.no:g.nu)>1900)return;var a=q/n*6.283,x=g.x[i]+Math.cos(a)*1.3,y=g.y[i]+Math.sin(a)*1.1;if(g.sample(x,y)>-.3){x=g.x[i];y=g.y[i]}var j=g.add(g.t[i],g.k[i],x,y,{hp:g.mh[i]*f*(g.t[i]===2?mods(g.S).summ:1),d:g.d[i]*f*(g.t[i]===2?mods(g.S).summ:1),r:Math.min(.5,g.r[i]*.82),sp:g.sp[i]*1.1,rg:g.rg[i],as:g.as[i],sl:g.t[i]===2?Math.min(0,g.sl[i]):-1});if(j<0)return;g.sm[j]=1;g.ttl[j]=11;for(var z=0;z<4;z++)g.sc[j*4+z]=1e9;g.ev({e:'sk',p:'nasce',el:KIT[g.k[i]].e,x:x,y:y})}};
G.sboom=function(i,tm,x,y,r,d,e,kb){var g=this;g.sx=x;g.sy=y;g.areaT(tm,x,y,r,function(j,q){if(kb&&g.r[j]<1.5){var s=kb/(1+g.r[j]*g.r[j])/(q+.4);g.kx[j]+=(g.x[j]-x)*s;g.ky[j]+=(g.y[j]-y)*s}g.elh(i,j,e,d)})};
var SUP={cura:1,escudo:1,furia:1,veloz:1,milagre:1,reviver:1,invocar:1,exercito:1,avatar:1,forja:1,muralha:1,martirio:1};
G.power=function(i){return this.d[i]*(this.fu[i]>0?1.5:1)*(this.av[i]>0?2:1)*(this.mu[i]?this.ff(i):1)};
// ---------------------------------------------------------------------------
// Ferimento que vale. g.mu = partes que faltam. Gente: 1 e 2 pernas, 4 braco da arma, 8 o outro braco. Bicho: as 4 patas.
// Nada volta sozinho: so cura de verdade (20% da vida) faz crescer uma parte. Enquanto falta pedaco, ele sangra devagar.
// ---------------------------------------------------------------------------
var CP={hum:1,sol:1,golem:1,scarecrow:1,cat:2,dragon:2,wolf:2,deer:2,horse:2,turtle:2,hydra:2,beast:2,lizard:2,boar:2,mammoth:2,dino:2,mole:2,centaur:2,frog:2},CPC={};
function corpo(k){var c=CPC[k];if(c==null){var s=R.SKILLS&&R.SKILLS.SPEC[k];c=CPC[k]=s?CP[s.split(' ')[0]]||0:0}return c}
var nb4=m=>(m&1)+(m>>1&1)+(m>>2&1)+(m>>3&1);
// quanto do golpe sobra, e quanto do passo
G.ff=function(i){var m=this.mu[i],b=m&12;if(corpo(this.k[i])===2)return 1-.08*nb4(m);return(b===12?.22:b===4?.5:b===8?.85:1)*(m&3?.7:1)};
G.vv=function(i){var m=this.mu[i];if(this.cre[i]>0)return 0;if(corpo(this.k[i])===2)return[1,.66,.42,.28,.2][nb4(m)];m&=3;return m===3?.2:m?.3:1};
G.parte=function(i,d,src,zn){var g=this,k=g.k[i],cp=corpo(k),f=d/g.mh[i];if(!cp||g.S.gore===0||g.r[i]>1.5||f<.06||g.cre[i]>0||g.gl[i]||g.kd[i]>0||g.fz[i]>g.time)return;var w=g.wh,q=w==='smash'||w==='ice'||w==='zap'?.5:w==='venom'||w==='fire'?.15:zn===1||zn===4?.06:zn?.75:src==='r'?.3:src==='a'?.55:1;if(Math.random()>Math.min(.4,f*1.1)*q*(g.sl[i]>=10?.35:1))return;
 var r=Math.random();if(zn===2||zn===5)r*=.479;else if(zn===3)r=.48+r*.52;var b=cp===2?1<<(r*4|0):r<.24?1:r<.48?2:r<.78?4:8,m=g.mu[i];if(m&b||nb4(m)>=3)return;g.mu[i]=m|b;g.cu[i]=0;var dx=g.x[i]-g.sx,dy=g.y[i]-g.sy,l=Math.hypot(dx,dy)||1;if(cp===1&&b<4&&!(m&3)){g.stun[i]=Math.max(g.stun[i],.6);g.an[i]=0}g.ev({e:'perde',i:i,b:b,x:g.x[i],y:g.y[i],dx:dx/l,dy:dy/l,r:g.r[i]})};
// sangra, conta a cura que chegou e faz a parte crescer de novo
G.feri=function(i,dt){var g=this,c=g.hp[i]-g.lh[i];if(c>0)g.cu[i]+=c/g.mh[i];if(g.cre[i]>0){g.cre[i]-=dt;if(g.cre[i]<=0){g.cre[i]=0;g.mu[i]&=~g.crb[i];g.crb[i]=0}}else if(g.cu[i]>=.2){var m=g.mu[i];g.cu[i]-=.2;g.crb[i]=m&1?1:m&2?2:m&4?4:8;g.cre[i]=1.4;g.ev({e:'cresce',i:i,b:g.crb[i],x:g.x[i],y:g.y[i]})}else g.hp[i]-=g.mh[i]*.012*dt};
// solta a skill q (0 a 3) do boneco i. tg = alvo
G.skill=function(i,q,tg){var g=this,K=KIT[g.k[i]];if(!K||!g.t[i])return false;var s=K.k[q],p=s.p,e=s.e,t=g.t[i],F=t===1?2:1,x=g.x[i],y=g.y[i],hero=g.sl[i]>=10,d=g.power(i)*(hero?1:t===1?.85:.9),br=g.r[i]>.6?1.3:1;if(p==='reviver'&&!(hero&&t===2))p='milagre';if(t===1&&FBK[p])p=FBK[p];
 if(tg==null||tg<0||!g.t[tg])tg=g.near(F,x,y,Math.max(9,g.rg[i]+3));if(tg<0&&!SUP[p])return false;
 if(p==='cura'||p==='milagre'){var need=0;g.areaT(t,x,y,p==='cura'?5:8,j=>{if(g.hp[j]<g.mh[j]*.8)need++});if(!need&&!hero)return false}if(p==='reviver'&&!g.dead.length)return false;
 var tx=tg>=0?g.x[tg]:x,ty=tg>=0?g.y[tg]:y-1,L=Math.hypot(tx-x,ty-y)||1,ux=(tx-x)/L,uy=(ty-y)/L,an=Math.atan2(uy,ux),ult=q===3;
 g.an[i]=ult?3:2;g.at[i]=g.time;g.lock[i]=ult?.75:.45;if(tg>=0)g.fa[i]=Math.atan2(tx-x,ty-y),g.f[i]=tx<x?-1:1;g.sx=x;g.sy=y;
 var ev=(o)=>g.ev(Object.assign({e:'sk',p:p,el:e,x:x,y:y,x2:tx,y2:ty,a:an,t:t,h:hero||g.r[i]>1.5?1:0},o)),later=(tm,fn)=>g.Z.push({t:tm,fn:fn}),lv=t===2,hitA=(X,Y,r,m,kb)=>g.sboom(i,F,X,Y,r,d*m,e,kb),j,n;
 switch(p){
 case'corte':ev({r:2.7*br});g.areaT(F,x,y,2.7*br,(j)=>{if((g.x[j]-x)*ux+(g.y[j]-y)*uy>-.4)g.elh(i,j,e,d*2.3)});break;
 case'investida':n=0;while(n<6.5&&g.sample(x+ux*(n+.8),y+uy*(n+.8))<-.35)n+=.5;ev({r:n,x2:x+ux*n,y2:y+uy*n});g.kx[i]+=ux*n*4;g.ky[i]+=uy*n*4;var sn={};for(var z=0;z<=n;z+=.8)g.areaT(F,x+ux*z,y+uy*z,1,j=>{if(!sn[j]){sn[j]=1;g.elh(i,j,e,d*2.1)}});break;
 case'salto':n=Math.min(6,L);while(n>0&&g.sample(x+ux*n,y+uy*n)>-.4)n-=.5;n=Math.max(0,n);g.kx[i]+=ux*n*4;g.ky[i]+=uy*n*4;g.jt[i]=.42;ev({r:2.6*br,x2:x+ux*n,y2:y+uy*n});later(.38,()=>{g.ev({e:'sk',p:'impacto',el:e,x:x+ux*n,y:y+uy*n,r:2.6*br});g.sx=x+ux*n;g.sy=y+uy*n;g.areaT(F,x+ux*n,y+uy*n,2.6*br,j=>{g.stn(j,.8);g.elh(i,j,e,d*2.2)})});break;
 case'giro':ev({r:2.3*br});for(n=0;n<4;n++)later(n*.18+.05,()=>{if(g.t[i]===t){g.sx=g.x[i];g.sy=g.y[i];g.areaT(F,g.x[i],g.y[i],2.3*br,j=>g.elh(i,j,e,d*.75))}});g.lock[i]=.8;break;
 case'disparo':ev({});g.shot({k:'skp',el:e,x:x,y:y-.4,vx:ux*17,vy:uy*17,d:d*2.1,l:.85,pi:999,rr:.95,tm:F,own:i,big:1.7});break;
 case'leque':ev({});for(n=-2;n<3;n++)g.shot({k:'skp',el:e,x:x,y:y-.4,vx:Math.cos(an+n*.24)*18,vy:Math.sin(an+n*.24)*18,d:d*1.05,l:.55,pi:4,rr:.5,tm:F,own:i,big:.8});break;
 case'chuva':ev({r:3.1});for(n=0;n<3;n++)later(.25+n*.4,()=>hitA(tx,ty,3.1,.85));break;
 case'explosao':ev({r:2.9*br});later(.16,()=>hitA(tx,ty,2.9*br,2.3,5));break;
 case'cadeia':var c=tg,px=x,py=y-.5,se={},pts=[[x,y-.5]];for(n=0;n<(hero?14:7)+(t===2&&e==='raio'?mods(g.S).chain:0)&&c>=0;n++){se[c]=1;px=g.x[c];py=g.y[c];pts.push([px,py]);g.sx=x;g.sy=y;g.elh(i,c,e,d*1.35);c=g.near(F,px+Math.random()*2-1,py+Math.random()*2-1,3.6,c);if(se[c])c=-1}ev({pts:pts});break;
 case'feixe':n=0;while(n<11&&g.sample(x+ux*(n+.5),y+uy*(n+.5))<0)n+=.5;ev({r:n,x2:x+ux*n,y2:y+uy*n});sn={};for(z=.6;z<=n;z+=.9)g.areaT(F,x+ux*z,y+uy*z,.75,j=>{if(!sn[j]){sn[j]=1;g.elh(i,j,e,d*2)}});break;
 case'onda':ev({});g.shot({k:'skw',el:e,x:x,y:y,vx:ux*12,vy:uy*12,d:d*1.4,l:.75,pi:999,rr:2.2,tm:F,own:i,kb:11,big:1.5});break;
 case'zona':ev({r:2.8*br,l:4});for(n=0;n<8;n++)later(.25+n*.5,()=>hitA(tx,ty,2.8*br,.42));break;
 case'puxao':ev({r:5.5});g.areaT(F,tx,ty,5.5,(j,q)=>{if(g.r[j]<1.5){g.kx[j]+=(tx-g.x[j])*2.8;g.ky[j]+=(ty-g.y[j])*2.8}g.stn(j,.35)});later(.3,()=>hitA(tx,ty,2.6,1.3));break;
 case'meteoro':ev({r:3.5,l:.85});later(.85,()=>{hitA(tx,ty,3.5,3.7,7);g.ev({e:'sk',p:'impacto',el:e,x:tx,y:ty,r:3.5,h:1})});break;
 case'execucao':ev({});later(.12,()=>{if(g.t[tg]===F){g.sx=x;g.sy=y;g.elh(i,tg,e,d*(g.hp[tg]<g.mh[tg]*.45?8:3.2))}});break;
 case'dreno':ev({r:3.1});n=0;g.areaT(F,x,y,3.1,j=>{if(n++<8)g.elh(i,j,e,d*1.05)});if(g.t[i])g.hp[i]=Math.min(g.mh[i],g.hp[i]+g.mh[i]*.07*Math.min(6,n));break;
 case'atordoar':ev({r:2.8*br});later(.14,()=>{g.sx=x;g.sy=y;g.areaT(F,x+ux,y+uy,2.8*br,j=>{g.stn(j,1.2);g.elh(i,j,e,d*1.2)})});break;
 case'prender':ev({r:2.9,l:1.7});g.areaT(F,tx,ty,2.9,j=>{g.stn(j,1.7);g.elh(i,j,e,d*.7)});break;
 case'grito':ev({r:4.8});g.areaT(F,x,y,4.8,(j,q)=>{g.slow[j]=3.2;if(g.r[j]<1){g.kx[j]+=(g.x[j]-x)/(q+.5)*5;g.ky[j]+=(g.y[j]-y)/(q+.5)*5}g.elh(i,j,e,d*.4)});break;
 case'cura':ev({r:5});g.areaT(t,x,y,5,j=>{g.hp[j]=Math.min(g.mh[j],g.hp[j]+Math.max(g.mh[j]*.28,hero?g.mh[i]*.05:0)*(t===2?mods(g.S).heal:1))});break;
 case'escudo':ev({r:4.6});g.areaT(t,x,y,4.6,j=>{g.sh[j]=Math.max(g.sh[j],g.mh[j]*.32)});break;
 case'furia':ev({r:5});g.areaT(t,x,y,5,j=>{g.fu[j]=5});break;
 case'veloz':ev({r:5});g.areaT(t,x,y,5,j=>{g.hs[j]=5});break;
 case'invocar':ev({});g.minion(i,2,hero?.3:.45);break;
 case'cataclismo':ev({r:6*br,l:.6});later(.6,()=>{hitA(g.t[i]===t&&!lv?g.x[i]:tx,g.t[i]===t&&!lv?g.y[i]:ty,6*br,5,10);g.ev({e:'sk',p:'impacto',el:e,x:tx,y:ty,r:6*br,h:2})});break;
 case'tempestade':ev({r:7,l:3});for(n=0;n<10;n++)later(.3+n*.27,()=>{var c=g.near(F,tx+Math.random()*12-6,ty+Math.random()*12-6,5);if(c>=0){var X=g.x[c],Y=g.y[c];g.ev({e:'sk',p:'queda',el:e,x:X,y:Y,r:2});hitA(X,Y,2,2.2)}});break;
 case'avatar':ev({});if(!(g.av[i]>0)){g.r[i]*=1.45;g.mh[i]*=1.6;g.hp[i]=Math.min(g.mh[i],g.hp[i]+g.mh[i]*.5)}g.av[i]=8;break;
 case'exercito':ev({r:3});g.minion(i,6,hero?.32:.4);break;
 case'diluvio':ev({h:1});g.shot({k:'skw',el:e,x:x-ux*2,y:y-uy*2,vx:ux*11,vy:uy*11,d:d*3.4,l:1.7,pi:9999,rr:4.4,tm:F,own:i,kb:14,big:3.1});break;
 case'eclipse':ev({r:6.5,l:4.5});for(n=0;n<9;n++)later(.3+n*.48,()=>{var X=g.t[i]===t?g.x[i]:x,Y=g.t[i]===t?g.y[i]:y;g.sx=X;g.sy=Y;g.areaT(F,X,Y,6.5,j=>{g.slow[j]=1;g.elh(i,j,e,d*.85)})});break;
 case'milagre':ev({r:8});g.areaT(t,x,y,8,j=>{g.hp[j]=Math.min(g.mh[j],g.hp[j]+g.mh[j]*.6);g.sh[j]=Math.max(g.sh[j],g.mh[j]*.4)});break;
 case'julgamento':var li=[];g.areaT(F,x,y,9,j=>li.push(j));li.sort((a,b)=>g.hp[b]-g.hp[a]);ev({r:9});li.slice(0,8).forEach((j,n)=>later(.2+n*.11,()=>{if(g.t[j]===F){g.ev({e:'sk',p:'queda',el:e,x:g.x[j],y:g.y[j],r:1.1});g.sx=x;g.sy=y;g.elh(i,j,e,d*5)}}));break;
 case'tempo':ev({r:7,l:2.7});g.areaT(F,x,y,7,j=>{g.stun[j]=Math.max(g.stun[j],g.r[j]>1.5?.7:2.7)});break;
 case'converte':var cv=[];g.areaT(F,x,y,8,j=>{if(g.r[j]<.7&&!g.sm[j]&&!g.gl[j])cv.push(j)});if(!cv.length)return false;cv.sort((a,b)=>g.mh[b]-g.mh[a]);cv.slice(0,3).forEach(j=>{var o={hp:g.mh[j]*3,d:Math.max(g.d[j],d*.7),r:g.r[j],sp:Math.max(3.5,g.sp[j]),rg:g.rg[j],as:g.as[j],sl:0},X=g.x[j],Y=g.y[j],kk=g.k[j];g.kill(j);g.left--;g.kills++;g.S.kills++;var z=g.add(2,kk,X,Y,o);if(z>=0){g.sm[z]=1;g.ttl[z]=20;ev({e:'s1',p:'vira',x:X,y:Y,i:z})}});ev({r:8});break;
 case'saque':ev({p:'explosao',r:3.2});n=0;g.areaT(F,tx,ty,3.2,j=>{if(n++<14){g.ev({e:'s1',p:'moeda',el:'luz',x:g.x[j],y:g.y[j]})}});var gn=orcCash(g.S,g.level)*Math.min(14,n)*4;g.S.cash+=gn;g.S.run+=gn;later(.16,()=>hitA(tx,ty,3.2,2.2,4));break;
 case'minas':ev({r:2.2,x2:x,y2:y,p:'invocar'});for(n=0;n<4;n++){var mx=tx+(Math.random()-.5)*6,my=ty+(Math.random()-.5)*4-(lv?1.5:-1.5);if(g.sample(mx,my)>-.5){mx=tx+Math.random()-.5;my=ty+Math.random()-.5}if(g.M.length<24)g.M.push({t:t,x:mx,y:my,l:20,d:d*3,el:e,own:i})}break;
 case'forja':n=0;g.T.forEach(q=>{if(q.hp<q.mh)n++;q.hp=Math.min(q.mh,q.hp+q.mh*.35);g.ev({e:'s1',p:'conserto',el:e,x:q.x,y:q.y})});g.base=Math.min(g.mbase,g.base+g.mbase*.04);g.tf=6;ev({r:2,p:'furia'});break;
 case'buraco':ev({r:5,l:3.1});for(n=0;n<9;n++)later(.1+n*.33,()=>{g.sx=tx;g.sy=ty;g.areaT(F,tx,ty,5,j=>{if(g.r[j]<1.5){g.kx[j]+=(tx-g.x[j])*1.5;g.ky[j]+=(ty-g.y[j])*1.5}g.elh(i,j,e,d*.45)})});break;
 case'bumerangue':ev({p:'disparo'});g.shot({k:'skp',el:e,x:x,y:y-.4,vx:ux*13,vy:uy*13,d:d*1.9,l:.7,pi:999,rr:1.1,tm:F,own:i,big:1.6,fly:1});later(.72,()=>g.shot({k:'skp',el:e,x:x+ux*9.1,y:y-.4+uy*9.1,vx:-ux*13,vy:-uy*13,d:d*1.9,l:.7,pi:999,rr:1.1,tm:F,own:i,big:1.6,fly:1}));break;
 case'muralha':var mw=0;for(n=-1;n<2;n++){var wx=x+ux*3-uy*n*2.3,wy=y+uy*3+ux*n*2.3;if(g.sample(wx,wy)>-.7||Math.hypot(wx-g.cx,wy-g.cy)<3.6)continue;mw++;g.T.push({ref:{k:'barricada',lv:3,tmp:g.time+9},k:'barricada',x:wx,y:wy,hp:g.mh[i]*1.2,mh:g.mh[i]*1.2,cd:99,sp:99,a:-9,a2:-9});g.ev({e:'s1',p:'estouro',el:e,x:wx,y:wy,r:1.4})}if(!mw)return false;ev({p:'grito',r:3});break;
 case'rastro':n=0;while(n<8&&g.sample(x+ux*(n+.8),y+uy*(n+.8))<-.35)n+=.5;ev({p:'investida',r:n,x2:x+ux*n,y2:y+uy*n});g.kx[i]+=ux*n*4;g.ky[i]+=uy*n*4;for(var z2=1.4;z2<=n;z2+=2.4)(z2=>{var X=x+ux*z2,Y=y+uy*z2;ev({p:'zona',x2:X,y2:Y,r:1.7,l:3});for(var w=0;w<6;w++)later(.2+w*.5,()=>hitA(X,Y,1.7,.6))})(z2);break;
 case'martirio':ev({r:6,p:'escudo'});g.areaT(t,x,y,6,j=>{g.iv[j]=3;g.hp[j]=Math.max(g.hp[j],g.mh[j]*.25)});break;
 case'reviver':var dl=g.dead.sort((a,b)=>Math.hypot(b.x-x,b.y-y)-Math.hypot(a.x-x,a.y-y)).splice(-5);ev({r:4});dl.forEach((o,n)=>later(.25+n*.13,()=>{var j=g.add(2,o.k,o.x,o.y,o);if(j>=0){g.hp[j]=o.hp*.7;g.sh[j]=o.hp*.4;g.an[j]=3;g.at[j]=g.time;g.lock[j]=.6;g.ev({e:'sk',p:'renasce',el:e,x:o.x,y:o.y,r:1.4})}}));break}
 if(q===3&&t===2)mark(g.S,'ult');var cm=(g.ez[i]>1&&t===2?.7:1)*(hero?.42*up(g.S,'cdr')*mods(g.S).cdr:t===2?mods(g.S).cdr:g.evn==='elite'?.8:g.r[i]>1.5?.42:g.r[i]>.6?1:1.9);g.sc[i*4+q]=g.time+s.cd*cm;return true};
G.heroCast=function(h,q){var g=this,i=g.hid[h];if(i==null||g.t[i]!==2||g.sl[i]!==10+h||g.state!=='go')return 0;if(g.sc[i*4+q]>g.time)return 0;var ok=g.skill(i,q,g.near(1,g.x[i],g.y[i],12));if(ok)qadd(g.S,'skill',1);return ok?1:-1};
var FBK={converte:'dreno',saque:'leque',forja:'escudo',muralha:'escudo'};
G.auto=function(i,tg){var g=this,t=g.t[i],hero=g.sl[i]>=10,K=KIT[g.k[i]].k;if(K.length===1){if(K[0].cd&&g.sc[i*4]<=g.time&&g.tok[t]>=1&&!g.sm[i]){if(g.skill1(i,tg))g.tok[t]-=1;else g.sc[i*4]=g.time+.8+Math.random()*.6}return}
 var free=hero||t===1&&g.r[i]>1.5;for(var q=3;q>=0;q--){if(!K[q].cd||g.sc[i*4+q]>g.time)continue;var cost=q===3?2.4:1;if(!free&&g.tk2[t]<cost)return;var o1=R.SKILLS.U1[K[q].p];if(o1?g.skill1(i,tg,q):g.skill(i,q,tg)){if(!free)g.tk2[t]-=cost}else g.sc[i*4+q]=g.time+1.2;return}};
// habilidade simples: so em si, num aliado ou num espacinho. quase sem efeito na tela
G.skill1=function(i,tg,q){var g=this;if(!g.t[i])return false;var K=KIT[g.k[i]],s=K.k[q||0],p=s.p,e=s.e,v=s.v,t=g.t[i],F=3-t,x=g.x[i],y=g.y[i],M=mods(g.S),d=g.power(i)*(t===1?.9:1)*(g.sl[i]>=10?1:1),big=g.r[i]>.6,a=-1,j,n;
 var ev=o=>g.ev(Object.assign({e:'s1',p:p,el:e,x:x,y:y,i:i},o)),done=(an)=>{if(an){g.an[i]=an;g.at[i]=g.time;g.lock[i]=.3}g.sc[(i*4)+(q||0)]=g.time+s.cd*(g.ez[i]>1&&t===2?.7:1)*(t===2?M.cdr:g.evn==='elite'?.6:1.15)*(.9+Math.random()*.2);return true};
 if(p==='casca'){if(g.hp[i]>g.mh[i]*.92||g.sh[i]>0)return false;g.sh[i]=g.mh[i]*v/100;ev({});return done(0)}
 if(p==='folego'){if(g.hp[i]>g.mh[i]*.55)return false;g.rgn[i]=3;ev({});return done(0)}
 if(p==='curaum'||p==='bencao'){var lo=p==='curaum'?.8:.95;g.areaT(t,x,y,7,j=>{var f=g.hp[j]/g.mh[j];if(f<lo&&j!==i&&!(p==='bencao'&&g.sh[j]>0)){lo=f;a=j}});if(a<0)return false;if(p==='curaum')g.hp[a]=Math.min(g.mh[a],g.hp[a]+g.mh[a]*v/100*(t===2?M.heal:1));else g.sh[a]=g.mh[a]*v/100*(t===2?M.heal:1);ev({x2:g.x[a],y2:g.y[a]});return done(2)}
 if(p==='animo'){var bd=0;g.areaT(t,x,y,6,j=>{if(j!==i&&!(g.fu[j]>0)&&g.d[j]>bd&&CLS[g.k[j]]!=='I'){bd=g.d[j];a=j}});if(a<0)return false;g.fu[a]=v;ev({x2:g.x[a],y2:g.y[a]});return done(2)}
 if(p==='bote'||p==='suga'){var lh=1e999;g.areaT(F,x,y,p==='bote'?5:2.6,j=>{if(g.hp[j]<lh&&!g.gl[j]){lh=g.hp[j];tg=j}})}
 if(tg==null||tg<0||g.t[tg]!==F)tg=g.near(F,x,y,Math.max(3,g.rg[i]+1));if(tg<0)return false;
 var tx=g.x[tg],ty=g.y[tg],L=Math.hypot(tx-x,ty-y)||1,ux=(tx-x)/L,uy=(ty-y)/L,an=Math.atan2(uy,ux),f=v/10;g.fa[i]=Math.atan2(tx-x,ty-y),g.f[i]=tx<x?-1:1;g.sx=x;g.sy=y;
 switch(p){
 case'golpe':ev({x2:tx,y2:ty,a:an});g.elh(i,tg,e,d*f);return done(1);
 case'suga':ev({x2:tx,y2:ty,a:an});g.elh(i,tg,e,d*f);if(g.t[i])g.hp[i]=Math.min(g.mh[i],g.hp[i]+g.mh[i]*.25);return done(1);
 case'giro1':ev({r:1.9});g.areaT(F,x,y,1.9,j=>g.elh(i,j,e,d*f));return done(1);
 case'pancada':n=big?2.3:1.8;ev({r:n});g.areaT(F,x+ux*.5,y+uy*.5,n,j=>{g.stn(j,.7);g.elh(i,j,e,d*f)});return done(1);
 case'atravessa':case'estocada':n=0;var mxn=p==='atravessa'?4.2:3.6;while(n<mxn&&g.sample(x+ux*(n+.6),y+uy*(n+.6))<-.3)n+=.5;ev({x2:x+ux*n,y2:y+uy*n,a:an,r:n});if(p==='atravessa'){g.kx[i]+=ux*n*4;g.ky[i]+=uy*n*4}var sn={},c=0;for(var z=.3;z<=n+.4;z+=.7)g.areaT(F,x+ux*z,y+uy*z,.8,j=>{if(!sn[j]&&c<5){sn[j]=1;c++;g.elh(i,j,e,d*f)}});return done(1);
 case'bote':n=Math.max(0,L-.7);g.kx[i]+=ux*n*4;g.ky[i]+=uy*n*4;g.jt[i]=.3;ev({x2:tx,y2:ty,a:an});g.Z.push({t:.22,fn:()=>{if(g.t[tg]===F){g.sx=x;g.sy=y;g.elh(i,tg,e,d*f)}}});return done(1);
 case'tiro':g.shot({k:'skp',el:e,x:x,y:y-.4,vx:ux*20,vy:uy*20,d:d*f,l:.7,pi:3,rr:.55,tm:F,own:i,big:.6});return done(1);
 case'triplo':n=0;c={};for(z=0;z<3;z++){j=z?g.near(F,x+ux*2+Math.random()*5-2.5,y+uy*2+Math.random()*5-2.5,g.rg[i],tg):tg;if(j<0)continue;g.shot({k:'arrow',x:x,y:y-.4,h:j,tx:g.x[j],ty:g.y[j],v:24,d:d*f,l:.9,en:t===1?1:0})}return done(1);
 case'bola':case'pedrada':g.shot({k:'bola',el:e,x:x,y:y-.5,h:tg,tx:tx,ty:ty,v:p==='bola'?12:9,d:d*f,l:1.4,ex:p==='bola'?1.6:2.1,own:i,en:t===1?1:0});return done(2);
 case'cadeia3':c=tg;var se={},pts=[[x,y-.4]];for(n=0;n<3+(t===2?M.chain:0)&&c>=0;n++){se[c]=1;var px=g.x[c],py=g.y[c];pts.push([px,py-.3]);g.elh(i,c,e,d*f);c=g.near(F,px+Math.random()*2-1,py+Math.random()*2-1,3.2,c);if(se[c])c=-1}ev({pts:pts});return done(2);
 case'poca':ev({x2:tx,y2:ty,r:1.6});for(n=0;n<4;n++)g.Z.push({t:.25+n*.5,fn:()=>{g.sx=tx;g.sy=ty;g.sboom(g.t[i]===t?i:PH,F,tx,ty,1.6,d*v/100,e,0)}});return done(2);
 case'prende1':g.stn(tg,f);ev({x2:tx,y2:ty});g.elh(i,tg,e,d*1.4);return done(2);
 case'baforada':ev({a:an,r:3.8});n=0;g.areaT(F,x+ux*2,y+uy*2,1.9,j=>{if(n++<8)g.elh(i,j,e,d*f)});return done(1)}
 return false};
G.boom=function(x,y,r,d,kb){var g=this;g.sx=x;g.sy=y;g.wh='blast';g.ev({e:'boom',x:x,y:y,r:r});g.area(x,y,r,function(j,q){if(kb&&g.r[j]<1.5){var s=kb/(1+g.r[j]*g.r[j])/(q+.4);g.kx[j]+=(g.x[j]-x)*s;g.ky[j]+=(g.y[j]-y)*s-kb*.4/(1+g.r[j])}g.hurt(j,d,'a')})};
var atras=k=>{var u=UN[k]||(HE[k]&&{at:HE[k].base});return u&&ATRAS[u.at]||0};
// alvo da maquina: tropa de tras primeiro, e onde tiver mais gente junta. Colado nela, nao consegue mirar
G.alvo=function(i,x,y,rg,c){var g=this,b=-1,bs=-1e9;for(var j=0;j<g.top;j++){if(g.t[j]!==2)continue;var dx=g.x[j]-x,dy=g.y[j]-y,d=Math.sqrt(dx*dx+dy*dy);if(d>rg||d<3.4)continue;var s=(g.sl[j]>=10?1.6:0)+atras(g.k[j])*3-d*.06;if(s+9<bs)continue;var n=0;if(!c.reta)g.areaT(2,g.x[j],g.y[j],c.ar,()=>{n++});s+=Math.min(6,n)*.7;if(s>bs&&(!c.reta||!g.wall(x,y,g.x[j],g.y[j]))){bs=s;b=j}}return b};
G.pedra=function(i,tg,c){var g=this;for(var q=0;q<(c.nt||1);q++){var a=Math.random()*6.283,r=q?1+Math.random()*1.4:c.reta?0:Math.random()*.5,tx=g.x[tg]+Math.cos(a)*r,ty=g.y[tg]+Math.sin(a)*r,T=c.T+q*.22;if(g.P.length<360)g.P.push({k:'cer',ck:g.k[i],m:c.m,x:g.x[i],y:g.y[i],sx:g.x[i],sy:g.y[i],tx:tx,ty:ty,T:T,l:T+.46,alt:c.reta?.5:c.m==='tra'?8:c.m==='mor'?7:5.5,ar:c.ar,f:c.f,el:c.el,en:1,own:i,ow:i,owk:g.k[i]});g.ev({e:'cer',i:i,x:tx,y:ty,r:c.ar,T:T+.46,el:c.el,m:c.m,n:q})}};
G.pedraCai=function(p){var g=this,dm=dfOf(g.S).dm/1.5;g.ev({e:'cerx',x:p.tx,y:p.ty,r:p.ar,el:p.el,ck:p.ck});g.areaT(2,p.tx,p.ty,p.ar,(j,q)=>{var h=g.sl[j]>=10,at=atras(g.k[j]),f=p.f*dm*(h?.3:at>=3?1:.5)*(1-.35*Math.min(1,q/p.ar));g.sx=p.tx;g.sy=p.ty;g.wh='blast';if(p.el==='gelo')g.slow[j]=Math.max(g.slow[j],1.6);else if((p.el==='veneno'||p.el==='fogo')&&!h){g.burn[j]=2.5;g.bd[j]=g.mh[j]*.035*dm}if(!h&&g.r[j]<1){var s=1.6/(q+.5);g.kx[j]+=(g.x[j]-p.tx)*s;g.ky[j]+=(g.y[j]-p.ty)*s}g.hurt(j,g.mh[j]*f,'a')})};
// a maquina cai: ou a tripulacao vai junto, ou dois sobram e saem na porrada
G.tripula=function(i){var g=this,vivo=Math.random()<.5;if(vivo)for(var s=-1;s<2;s+=2){var j=g.add(1,'pivete',g.x[i]+s*.6,g.y[i]+.2,{hp:orcHp(g.S,g.level)*.4,d:orcDm(g.S,g.level)*.5,r:.32,sp:4,rg:1.2,as:.9,sl:-1});if(j>=0){g.sm[j]=1;g.ttl[j]=20;for(var z=0;z<4;z++)g.sc[j*4+z]=1e9}}return vivo};
G.shot=function(o){var a=this.ak;if(a>=0&&this.t[a]&&a<PH){o.ow=a;o.owk=this.k[a]}if(this.P.length<360){this.P.push(o);if(o.v)this.mira(o);else if(RETO[o.k]){var mj=this.mj>=0&&this.t[this.mj]?this.alto(this.mj):1.05;o.hh=o.oh=Math.max(.06,this.erroH(mj,0))}}};
var RETO={bullet:1,star:1,ice:1,lance:1};
// ninguem tem mira automatica. o tiro sai de uma mao que treme: pra um lado, pra cima ou pra baixo,
// com arco proprio, pra onde o alvo vai estar. a altura em que ele chega diz onde bateu:
// 1 cabeca, 2 perna, 3 braco, 4 peito, 5 pe. alto demais passa por cima, baixo demais finca no chao
var ALT={crab:1.5,lizard:1.75,slug:1.8,mole:1.9,frog:2.1,fish:2.2,spider:2.1,whale:2.35,scorpion:2.5,beast:2.6,cat:2.6,boar:2.6},ALC={},GRV={arrow:11,spear:12,lance:8,bola:4,light:1.5},TREME={arrow:.036,spear:.05};
function altK(k){var a=ALC[k];if(a==null){var s=R.SKILLS&&R.SKILLS.SPEC[k];a=ALC[k]=s&&ALT[s.split(' ')[0]]||2.9}return a}
G.alto=function(i){return altK(this.k[i])*this.r[i]*(this.kd[i]>0||(this.mu[i]&3)===3&&corpo(this.k[i])===1?.42:1)};
var gau=()=>(Math.random()+Math.random()+Math.random()-1.5)*2;
G.erroH=function(H,h){var e=gau()*.12;if(Math.random()<(h?.07:.17))e+=(Math.random()<.62?1:-.6)*(.15+Math.random()*.75);return H*(.31+e)};
G.mira=function(o){var g=this,j=o.h,a=o.ow!=null?o.ow:-1,tem=j>=0&&g.t[j],h=a>=0&&g.t[a]&&g.sl[a]>=10,tx=o.tx,ty=o.ty,L=Math.hypot(tx-o.x,ty-o.y)||.1,H=tem?g.alto(j):1,sp=(TREME[o.k]||.032)*(h?.4:1)*(a>=0&&g.mu[a]&12?1.6:1);o.v*=.92+Math.random()*.16;if(!o.ex)o.d*=1.2;
 if(tem){var k=(o.en?.2+Math.random()*.9:h?.85+Math.random()*.25:.5+Math.random()*.7)*L/o.v/DT;tx+=(g.x[j]-g.px[j])*k;ty+=(g.y[j]-g.py[j])*k}
 var an=Math.atan2(ty-o.y,tx-o.x)+gau()*sp*.8;L=Math.hypot(tx-o.x,ty-o.y)||.1;var T=L/o.v,gz=(GRV[o.k]||3)*(.55+Math.random()*1.1);
 o.vx=Math.cos(an)*o.v;o.vy=Math.sin(an)*o.v;o.hh=o.oh=o.z0!=null?o.z0:a>=0&&g.t[a]?g.alto(a)*.42:2.9;o.gz=gz;o.vz=((o.ex?H*.35:g.erroH(H,h))-o.hh+.5*gz*T*T)/T;
 o.rm=o.ex?L+.3+Math.random()*1.1:L+15;o.dl=L;o.tx=o.x+o.vx/o.v*L;o.ty=o.y+o.vy/o.v*L;o.l=o.rm/o.v+.1};
// onde o tiro pegou nesse corpo. 0 = passou por cima
G.zona=function(p,j){var g=this,u=p.hh/g.alto(j);if(u>1.02)return 0;if(u>.45)return 1;if(u<.07)return 5;if(u<.2)return 2;var v=Math.hypot(p.vx,p.vy)||1;return Math.abs((g.x[j]-p.x)*p.vy-(g.y[j]-p.y)*p.vx)/v>g.r[j]*.62?3:4};
G.dense=function(){var g=this,CW=g.CW,CH=g.CH,h=g.hd[0],b=null,bc=0;for(var y=2;y<CH-1;y++)for(var x=1;x<CW-1;x++){var c=0;for(var a=-1;a<2;a++)for(var e=-1;e<2;e++)for(var j=h[(y+a)*CW+x+e];j>=0;j=g.nx[j])if(g.t[j])c+=g.r[j]*g.r[j];c*=1+Math.random()*.25+y*.01;if(c>bc){bc=c;b=[(x+.5)*CS,(y+.5)*CS]}}return b};
G.pow=function(){var S=this.S,p=0;for(var i=0;i<S.units.length;i++)p+=uDmg(S,i)*5*Math.sqrt(uRate(S,i));return p};
// ataque de uma tropa
// quem o jogador ta olhando luta em sequencia: dois golpes rapidos e um que fecha com tudo.
// o estrago por segundo e quase o mesmo do ataque comum, so que contado em tres
G.combo=function(i,j){var g=this,c=g.cb9||(g.cb9={i:-1,n:0,t:-9});c.n=c.i===i&&g.time-c.t<1?(c.n+1)%3:0;c.i=i;c.t=g.time;g.cd[i]=c.n<2?.24:.7;return Math.max(.3,g.as[i]*.37)*(c.n<2?1:1.8)};
G.comboFim=function(i,j,rg){var g=this,c=g.cb9;if(rg<3&&j>=0&&g.t[j]===1){var L=[];if(c.n===2)g.areaT(1,g.x[j],g.y[j],1.5,q=>{if(g.r[q]<.95&&!g.gl[q]&&L.length<5)L.push(q)});else if(g.r[j]<1.5)g.stun[j]=Math.max(g.stun[j],.25);g.sx=g.x[i];g.sy=g.y[i];L.forEach(q=>{g.tkd=3;g.launch(q,1)})}g.ev({e:'combo',i:i,n:c.n,x:j>=0?g.x[j]:g.x[i],y:j>=0?g.y[j]:g.y[i],m:rg<3?1:0})};
G.attack=function(i,j,k,d){var g=this;g.mj=j;var x=g.x[i],y=g.y[i],tx=g.x[j],ty=g.y[j],L=Math.hypot(tx-x,ty-y)||1,big=g.sl[i]>=10;g.fa[i]=Math.atan2(tx-x,ty-y),g.f[i]=tx<x?-1:1;g.sx=x;g.sy=y;g.wh=k==='choque'?'zap':0;var e3=g.ez[i]>=3;if(e3&&Math.random()<.15)d*=3;
 switch(k){
 case'guerreiro':case'tanque':case'espada':case'veloz':g.by=i;g.hurt(j,d);g.by=-1;if(!g.t[i])return;if(e3&&!big)g.area(tx,ty,1.5,q=>{if(q!==j)g.hurt(q,d*.5)});g.ev({e:'cut',x:(x+tx)/2,y:(y+ty)/2,a:Math.atan2(ty-y,tx-x)});if(big)g.area(tx,ty,1.6,q=>g.hurt(q,d*.5));break;
 case'valquiria':g.ev({e:'spin',x:x,y:y,r:big?3:1.9});g.area(x,y,big?3:1.9,q=>g.hurt(q,d));break;
 case'arqueiro':var n=(big?5:2)+(e3?2:0),l=j;for(var q=0;q<n;q++){var jj=q?g.near(1,x+(Math.random()*6-3),y-Math.random()*3-2,g.rg[i],l):j;if(jj<0)continue;g.shot({k:'arrow',x:x,y:y-.4,h:jj,tx:g.x[jj],ty:g.y[jj],v:26,d:d,l:.8})}break;
 case'granadeiro':g.shot({k:'nade',x:x,y:y,sx:x,sy:y,tx:tx,ty:ty,T:.6,l:.6,d:d,ar:big?3:1.9,kb:big?9:6});break;
 case'metralha':var a=Math.atan2(ty-y,tx-x)+(Math.random()-.5)*.35;g.shot({k:'bullet',x:x,y:y-.3,vx:Math.cos(a)*30,vy:Math.sin(a)*30,d:d,l:.32,pi:1,rr:.3});break;
 case'mago':g.shot({k:'bola',el:KIT[g.k[i]].e,x:x,y:y-.4,h:j,tx:tx,ty:ty,v:15,d:d*(big?1.6:1),l:1,ex:(big?1.7:.95)*(e3?1.5:1),own:i,mini:1});break;
 case'maga':g.shot({k:big?'sun':'orb',x:x,y:y-.5,vx:(tx-x)/L*9,vy:(ty-y)/L*9,d:d*(big?.45:.4),l:big?1.7:1.2,pi:99,rr:big?1.6:.9,tk:.12});break;
 case'chamas':g.ev({e:'fire',x:x,y:y-.2,a:Math.atan2(ty-y,tx-x),r:g.rg[i]});var A=(tx-x)/L,Bb=(ty-y)/L,nn=0;g.area(x+A*g.rg[i]*.55,y+Bb*g.rg[i]*.55,g.rg[i]*.5,q=>{if(nn++<(big?14:6)){g.burn[q]=2.5;g.bd[q]=d*1.6;g.hurt(q,d)}});break;
 case'ninja':g.shot({k:'star',x:x,y:y-.3,vx:(tx-x)/L*22,vy:(ty-y)/L*22,d:d,l:.55,pi:big?20:6,rr:.45});break;
 case'cura':g.shot({k:'light',x:x,y:y-.4,h:j,tx:tx,ty:ty,v:18,d:d*(big?3:1.6),l:.9});break;
 case'gelo':g.shot({k:'ice',x:x,y:y-.4,vx:(tx-x)/L*13,vy:(ty-y)/L*13,d:d,l:.85,pi:big?14:4,rr:.6,ice:1});break;
 case'veneno':g.shot({k:'venom',x:x,y:y,sx:x,sy:y,tx:tx,ty:ty,T:.5,l:.5,d:d,ar:big?3.4:2.1,poi:1});break;
 case'lanca':g.ev({e:'thrust',x:x,y:y,a:Math.atan2(ty-y,tx-x),r:g.rg[i]*(big?1.7:1.15)});for(var z=.6,sn={};z<g.rg[i]*(big?1.7:1.15);z+=.7)g.area(x+(tx-x)/L*z,y+(ty-y)/L*z,big?.9:.45,q=>{if(!sn[q]){sn[q]=1;g.hurt(q,d)}});break;
 case'bombinha':g.boom(x,y,2.6,d,5);if(!big){g.kill(i)}break;
 case'choque':var c=j,seen={},px=x,py=y-.5;for(q=0;q<(big?14:5)&&c>=0;q++){seen[c]=1;var cx=g.x[c],cy=g.y[c];g.ev({e:'zap',x:px,y:py,x2:cx,y2:cy});g.stun[c]=Math.max(g.stun[c],g.r[c]>1.5?.15:.8);px=cx;py=cy;g.hurt(c,d);c=g.near(1,px+Math.random()*2-1,py+Math.random()*2-1.4,3,c);if(seen[c])c=-1}break}};
G.cast=function(k){var g=this,W=g.W,H=g.H,S=g.S,s=S.skills[k];if(!s||g.scd[k]>0||g.state!=='go'||!g.no)return false;var P=g.pow()*Math.pow(1.22,s.lv-1)*mods(S).cmd,c=g.dense();if(!c)return false;g.scd[k]=SK[k].cd*up(S,'cdr')*mods(S).ccd;g.sx=c[0];qadd(S,'skill',1);var i;
 var Z=(t,o)=>g.Z.push(Object.assign({t:t,x:c[0],y:c[1]},o));
 if(k==='flechas')for(i=0;i<48;i++)Z((i/16|0)*.5+Math.random()*.35,{k:'rain',d:P*.5,x:c[0]+(Math.random()-.5)*8,y:c[1]+(Math.random()-.5)*8,r:.9});
 if(k==='bombas'){g.ev({e:'plane',x:c[0],y:c[1]});for(i=0;i<7;i++)Z(.5+i*.14,{k:'bomb',d:P*1.5,x:c[0]+(Math.random()-.5)*2,y:c[1]+8-i*3,r:2.5})}
 if(k==='meteoros')for(i=0;i<4;i++)Z(.3+i*.35,{k:'meteor',d:P*2.2,x:c[0]+(Math.random()-.5)*9,y:c[1]+(Math.random()-.5)*9,r:3.4});
 if(k==='vento'){g.ev({e:'gale'});g.all(1,j=>{if(g.r[j]<1.5){g.ky[j]-=16+Math.random()*6;g.kx[j]+=Math.random()*6-3}g.down[j]=3.5;g.stun[j]=g.r[j]<1.5?2.4:.6})}
 if(k==='raio')for(i=0;i<3+s.lv;i++)Z(i*.22,{k:'bolt',d:P*2,re:1,r:2.4});
 if(k==='tronco')g.shot({k:'log',x:c[0],y:Math.min(H-2,c[1]+12),vx:0,vy:-15,d:P*1.6,l:4,pi:1e4,rr:0});
 if(k==='gelo'){g.wh='ice';g.sx=c[0];g.sy=c[1];g.ev({e:'frost'});g.all(1,j=>{g.stun[j]=g.r[j]<1.5?3.5:1.2;g.down[j]=3.5;g.hurt(j,P*.25,'a')})}
 if(k==='tornado')g.shot({k:'twister',x:c[0],y:c[1],vx:0,vy:-.8,d:P*.22,l:5,pi:1e6,rr:5});
 if(k==='clones'){var cl=0;S.units.forEach((u,j)=>{if(uDmg(S,j)>uDmg(S,cl))cl=j});for(i=0;i<30;i++)g.unit(cl,'guerreiro',0,2)}
 if(k==='solar'){g.ev({e:'solar'});for(i=0;i<6;i++)Z(.35+i*.3,{k:'sunwave',d:P*.9})}
 g.ev({e:'cast',k:k});return true};
G.all=function(t,f){for(var i=0;i<this.top;i++)if(this.t[i]===t)f(i)};
G.unit=function(s,k,y,m){var g=this,S=g.S,u=UN[k],p=uDmg(S,s)*(m||1),M0=mods(S),eh=EVH[evo(S,k)]/Math.pow(EVD[evo(S,k)],.92),z;z=g.add(2,k,g.cx+Math.random()*2.4-1.2,g.cy+2.2+Math.random()*.5,{hp:eh*u.hp*Math.pow(p/M0.dmg/(M0.ud[s]||1),.92)*M0.hp*(M0.uh[s]||1)*Math.pow(M0.dmg*(M0.ud[s]||1),.35),d:u.d*p,ez:evo(S,k),r:(u.r||.42)*(1+M0.big*.22)*(1+.05*evo(S,k)),sp:u.sp*g.map.sp*up(S,'move')*M0.usp,rg:u.rg,as:u.as*up(S,'aspd')*M0.aspd,sl:s});if(z>=0&&M0.shld)g.sh[z]=g.mh[z]*M0.shld;return z};
G.orc=function(k,as){var g=this,o0=OR[k],o=as?Object.assign({},OR[as],{rg:0}):o0,l=g.level,bs=o.r>1.5,np=g.nasce(bs),x=np.x,y0=np.y;if(bs){for(var bn=0;bn<60&&(bn<22||g.dg[g.cell(x,y0)]<11);bn++){var bc=g.cell(x,y0)*2;x+=g.fo[bc]*.4;y0+=g.fo[bc+1]*.4}}var ez=0,ep=bs?.5:l>5||zi(g.S)?.03+Math.min(.22,l*.006+zi(g.S)*.03):0;if(k!=='eclipse'&&k!=='eclipse2'&&Math.random()<ep){ez=1;if(l+zi(g.S)*8>14&&Math.random()<.3)ez=2;if(l+zi(g.S)*8>26&&Math.random()<.25)ez=3}return g.add(1,k,x+Math.random()*.6-.3,y0,{ez:ez,hp:(bs?1+.12*ez:Math.pow(1.5,ez))*orcHp(g.S,l)*o.hp*(bs?(g.guard?2.2:1):1)*(g.evn==='gigantes'?2.2:1),d:orcDm(g.S,l)*o.d*(bs?1:Math.pow(1.22,ez))*(g.evn==='noite'?1.25:1),r:o.r*(1+.06*ez)*(bs&&g.guard?1.15:1),sp:o.sp*(.9+Math.random()*.25)*(1+Math.min(.5,l*.012))*g.map.sp*mods(g.S).espd,rg:o.rg||1.05+o.r*.6,as:.9})};
G.step=function(){var g=this,CW=g.CW,CH=g.CH,W=g.W,H=g.H,S=g.S,i,j,q,dt=DT;g.time+=dt;g.tick++;
 if(g.state!=='go'){g.wait-=dt;if(g.wait<=0){g.load(S.ecl?20:g.next);return}}
 var go=g.state==='go';g.tok[1]=Math.min(3,g.tok[1]+dt*3.2);g.tok[2]=Math.min(3,g.tok[2]+dt*4.6);g.tk2[1]=Math.min(2.5,g.tk2[1]+dt*1.3);g.tk2[2]=Math.min(2.5,g.tk2[2]+dt*1.5);if(g.tf>0)g.tf-=dt;for(var mi=g.M.length-1;mi>=0;mi--){var mn=g.M[mi];mn.l-=dt;if((g.tick+mi)%4===0&&g.near(3-mn.t,mn.x,mn.y,1.1)>=0){g.ev({e:'s1',p:'estouro',el:mn.el,x:mn.x,y:mn.y,r:2.2});g.sboom(g.t[mn.own]===mn.t?mn.own:PH,3-mn.t,mn.x,mn.y,2.2,mn.d,mn.el,4);g.areaT(3-mn.t,mn.x,mn.y,2.2,j=>g.stn(j,.9));mn.l=0}if(mn.l<=0)g.M.splice(mi,1)}
 // bichos entrando
 if(go&&g.out<g.total){g.oacc+=dt*Math.min(60,Math.max(6,g.total/(20+g.level*1.6)));var cap=(g.opt.cap||1200)*[1,1.1,1.3,1.5][g.map.s];while(g.oacc>=1&&g.out<g.total){g.oacc--;if(g.no>=cap){g.oacc=0;break}g.out++;var k='norm',l=g.level,r=Math.random();
  if(g.evn==='gigantes')r=r<.3?.015:.03;else if(g.evn==='elite')r=.005;else if(g.evn==='corrida')r=.3;else if(mods(S).gig&&r>.4&&r<.5)r=.03;
  if(g.evn==='elite')k='elite';else if(g.evn==='gigantes')k=r<.02?'grandao':'big';else if(g.evn==='corrida')k='fast';else if(g.boss&&g.out===Math.ceil(g.total*(g.ecl===2?.1:g.ecl?.35:.6))){k='boss'}
  else if(l>=13&&r<.012)k='elite';else if(l>=9&&r<.022)k='grandao';else if(l>=4&&r<.055)k='big';else if(l>=11&&r<.075)k='heal';else if(l>=7&&r<.17)k='tank';else if(l>=5&&r<.28)k='range';else if(l>=3&&r<.42)k='fast';
  if(g.cerN>0&&g.out>=g.cerP&&k!=='boss'){var vc=0;for(var q9=0;q9<g.top;q9++)if(g.t[q9]===1&&OR[g.k[q9]].cerco)vc++;if(vc<7){k=g.cerK[Math.random()<.6?0:1];g.cerN--;g.cerP=g.out+Math.ceil(g.cerG);if(!g.cerV){g.cerV=1;g.ev({e:'cerv',k:k})}}}if(g.obN>0&&g.out>=g.obP&&k!=='boss'&&k.indexOf('cer_')){k='obreiro';g.obN--;g.obP=g.out+Math.ceil(g.total*.07)}else if(g.toN>0&&g.out>=g.toP&&k!=='boss'&&k.indexOf('cer_')){k='mestre';g.toN--;g.toP=g.out+Math.ceil(g.total*.22)}if(g.rivL&&g.rivL.length&&g.out>=g.rivP&&k!=='boss'){g.rivP=g.out+Math.ceil(g.total*.2);g.rivNasce(g.rivL.shift())}
  var Q=g.cast_[k];if(k==='elite')Q=g.cast_.fast.concat(g.cast_.tank);if(k==='grandao')Q=g.cast_.big;var kk0=Q?Q[Math.random()*Q.length|0]:k;var bi0=g.orc(kk0,k==='elite'?'elite':k==='grandao'?'grandao':Q&&k!=='range'&&k!=='boss'&&k!=='heal'&&OR[kk0].role!==ROLE[k]?ROLE[k]:0);if(k==='boss')g.ev({e:'boss',k:kk0,g:g.guard?1:0,i:bi0});if(bi0<0){g.out--;break}g.guia(bi0,k==='boss',k);}}
 // tropas entrando (acima do teto elas viram tropa mais forte, pra não travar o celular)
 if(go){var tot=0;for(i=0;i<S.units.length;i++)tot+=uRate(S,i);var mx=[6,7,9,11][g.map.s],b=Math.max(1,tot/mx);while(g.acc.length<S.units.length)g.acc.push(0);for(i=0;i<S.units.length;i++){g.acc[i]+=uRate(S,i)/b*dt;while(g.acc[i]>=1){g.acc[i]--;if(g.nu<Math.min(150,g.opt.ucap||150)*[1,1.2,1.5,1.8][g.map.s])g.unit(i,S.units[i].k,0,b)}}
  var hq=g.hq||S.heq;if(g.hsg!==hq.join())g.trocaH(hq);for(i=0;i<hq.length;i++){var hi=g.hid[i];if(hi!=null&&g.t[hi]===2&&g.sl[hi]===10+i&&g.k[hi]===hq[i])continue;g.hcd[i]-=dt;if(g.hcd[i]<=0){var h=HE[hq[i]],u=AT[h.base],p=0;for(q=0;q<S.units.length;q++)p=Math.max(p,uDmg(S,q));var hz=evo(S,hq[i]);p*=EVD[hz]*h.m*.5*Math.pow(1.2,S.heroes[hq[i]].lv-1)*mods(S).hero*(g.ecl===2&&hq[i]===FUS?2.2:1);g.hid[i]=g.add(2,hq[i],g.cx,g.cy+2.4,{hp:u.hp*Math.pow(p,.92)*4,d:u.d*p,r:.62,sp:u.sp*.95*g.map.sp,rg:u.rg*1.1,as:u.as*up(S,'aspd'),sl:10+i,ez:hz});g.ev({e:'hero',k:hq[i]})}}}
 // grades
 g.hd[0].fill(-1);g.hd[1].fill(-1);while(g.top>0&&!g.t[g.top-1])g.top--;
 for(i=0;i<g.top;i++)if(g.t[i]){q=(Math.min(CH-1,Math.max(0,g.y[i]/CS|0)))*CW+Math.min(CW-1,Math.max(0,g.x[i]/CS|0));var hh=g.hd[g.t[i]-1];g.nx[i]=hh[q];hh[q]=i}
 if(g.tick%(g.map.s>1?30:20)===0)g.fields();else if(g.q9.length&&g.tick%2)g.rota1();
 // agendados das skills
 for(i=g.Z.length-1;i>=0;i--){var z=g.Z[i];z.t-=dt;if(z.t>0)continue;if(z.fn){g.Z.splice(i,1);z.fn();continue}g.sx=z.x||0;g.sy=(z.y||0)+1;g.wh={rain:'shot',bolt:'zap',sunwave:'fire'}[z.k]||'blast';g.Z.splice(i,1);if(z.re){var c=g.dense();if(c){z.x=c[0]+Math.random()*4-2;z.y=c[1]+Math.random()*4-2}}g.ev({e:z.k,x:z.x,y:z.y,r:z.r});
  if(z.k==='sunwave')g.all(1,j=>{g.burn[j]=2;g.bd[j]=z.d*.2;g.hurt(j,z.d,'a')});else if(z.k==='bolt')g.area(z.x,z.y,z.r,j=>{g.stun[j]=1.2;g.hurt(j,z.d,'a')});else if(z.k==='rain')g.area(z.x,z.y,z.r,j=>g.hurt(j,z.d,'r'));else g.boom(z.x,z.y,z.r,z.d,7)}
 if(g.O&&g.O.length)g.feit(dt);if(!g.O)return;
 if(g.tick%10===0&&go)g.comando();
 // agentes
 g.tkd=Math.min(4,g.tkd+dt*5);for(i=0;i<g.top;i++){var t=g.t[i];if(!t)continue;g.ak=i;if(g.kd[i]>0)g.kd[i]-=dt;if((g.tick+i)%10===0&&g.sample(g.x[i],g.y[i])>.25)g.solta(i);var x=g.x[i],y=g.y[i];g.px[i]=x;g.py[i]=y;if(g.hit[i])g.hit[i]--;if(g.down[i]>0)g.down[i]-=dt;if(g.fu[i]>0)g.fu[i]-=dt;if(g.hs[i]>0)g.hs[i]-=dt;if(g.jt[i]>0)g.jt[i]-=dt;if(g.gd[i]>0)g.gd[i]-=dt;if(g.iv[i]>0)g.iv[i]-=dt;if(g.rgn[i]>0){g.rgn[i]-=dt;g.hp[i]=Math.min(g.mh[i],g.hp[i]+g.mh[i]*KIT[g.k[i]].k[0].v/300*dt)}if((g.tick+i)%10===0&&KIT[g.k[i]].st&&g.near(3-t,x,y,4.5)>=0){if(!(g.gd[i]>0))g.ev({e:'s1',p:'guarda',el:KIT[g.k[i]].e,x:x,y:y,i:i});g.gd[i]=1.1}if(g.ttl[i]>0&&(g.ttl[i]-=dt)<=0){g.ev({e:'sk',p:'some',el:KIT[g.k[i]].e,x:x,y:y});g.kill(i);continue}if(g.av[i]>0&&(g.av[i]-=dt)<=0){g.r[i]/=1.45;g.mh[i]/=1.6;g.hp[i]=Math.min(g.hp[i],g.mh[i])}
  if(g.mu[i])g.feri(i,dt);if(g.burn[i]>0){g.burn[i]-=dt;g.hp[i]-=g.bd[i]*dt}g.lh[i]=g.hp[i];if(g.hp[i]<=0){g.hurt(i,1,'b');continue}
  var vx=0,vy=0,stop=false,hm=g.hm[i];if(hm&&(g.tick+i)%4===0||(g.tick+i)%10===3)g.pensa(i,t,x,y);hm=g.hm[i];
  if(g.stun[i]>0)g.stun[i]-=dt;else if(g.med[i]>0){g.med[i]-=dt;var mF=t===1?g.fo:g.fsub,mI=g.cell(x,y)*2;vx=-mF[mI]*g.sp[i]*1.25;vy=-mF[mI+1]*g.sp[i]*1.25;stop=true;g.fa[i]=Math.atan2(vx,vy)}else if(g.lock[i]>0)g.lock[i]-=dt;else{
   g.cd[i]-=dt*(g.hs[i]>0?1.4:1);var rg=g.rg[i],kk=g.k[i],tg=-1;
   if(hm===1||hm===4||hm===10){stop=hm===10;if(hm===4&&g.martela(i,x,y))stop=true}else if(g.gl[i]){stop=false;if(g.dg[g.cell(x,y)]<4){g.gn--;g.ev({e:'goldout',x:x,y:y});g.kill(i);continue}}else if(t===1){var cq=OR[kk].cerco;if(g.cd[i]<=0||(g.tick+i)%5===0||g.sl[i]===1){tg=cq?((g.tick+i)%5===0||g.cd[i]<=0?g.alvo(i,x,y,rg,cq):g.ca[i]):g.escolhe(i,1,x,y,rg,hm);if(cq)g.ca[i]=tg;g.sl[i]=tg>=0?1:0}
    if(cq&&tg>=0){stop=true;if(g.t[tg]===2&&g.cd[i]<=0){g.cd[i]=cq.cd*(.9+Math.random()*.2);g.an[i]=1;g.at[i]=g.time;g.fa[i]=Math.atan2(g.x[tg]-x,g.y[tg]-y);g.f[i]=g.x[tg]<x?-1:1;g.pedra(i,tg,cq)}}else if(tg>=0){stop=g.dg[g.cell(x,y)]>7;if(stop){g.auto(i,tg);if(g.lock[i]>0)tg=-1}if(tg>=0&&g.t[tg]!==2)tg=-1;if(tg>=0){if(g.cd[i]<=0){g.cd[i]=1/g.as[i];g.an[i]=1;g.at[i]=g.time;g.fa[i]=Math.atan2(g.x[tg]-x,g.y[tg]-y);g.f[i]=g.x[tg]<x?-1:1;if(rg>3)g.shot({k:'spear',x:x,y:y-.3,h:tg,tx:g.x[tg],ty:g.y[tg],v:14,d:g.d[i]*(g.mu[i]?g.ff(i):1),l:1,en:1});else{if(g.r[i]>1){g.ev({e:'slam',x:g.x[tg],y:g.y[tg],r:g.r[i]*1.4});g.all(2,j=>{if(Math.hypot(g.x[j]-g.x[tg],g.y[j]-g.y[tg])<g.r[i]*1.4&&j!==tg)g.hurt(j,g.d[i]*.6*(g.mu[i]?g.ff(i):1))})}g.sx=x;g.sy=y;g.wh=g.r[i]>1?'blast':0;g.by=i;g.hurt(tg,g.power(i));g.by=-1;g.conta(i,tg);if(g.evn==='sangue'&&g.t[i])g.hp[i]=Math.min(g.mh[i],g.hp[i]+g.mh[i]*.12)}}}}
    if(OR[kk].heal&&(g.tick+i)%20===0&&KIT[kk].k.length===1)g.auto(i,-1);
   }else{var bk=HE[kk]&&g.sl[i]>=10?HE[kk].base:UN[kk]?UN[kk].at:rg>3?'arqueiro':'espada';if(g.cd[i]<=0||(g.tick+i)%5===0){tg=g.escolhe(i,2,x,y,rg,hm);if(tg>=0&&rg>2&&bk!=='arqueiro'&&bk!=='granadeiro'&&g.wall(x,y,g.x[tg],g.y[tg]))tg=-1;stop=tg>=0;g.ph[i]=stop?-1:Math.abs(g.ph[i]);if(stop||bk==='cura'){g.auto(i,tg);if(g.lock[i]>0||stop&&g.t[tg]!==1)continue}if(stop&&g.cd[i]<=0){g.cd[i]=1/g.as[i];var cbm=i===g.cine?g.combo(i,tg):1;if(g.time-g.at[i]>(i===g.cine?.2:.3)){g.an[i]=1;g.at[i]=g.time}g.attack(i,tg,bk,g.power(i)*cbm);if(i===g.cine&&g.t[i])g.comboFim(i,tg,rg);if(!g.t[i])continue;g.conta(i,tg)}}else stop=g.ph[i]<0}
   if(t===1&&!stop&&!g.gl[i]&&g.lock[i]<=0&&hm!==1&&hm!==4){var tq=null,td=1e9;for(j=0;j<g.T.length;j++){var qq=g.T[j],di=Math.hypot(qq.x-x,qq.y-y)-g.r[i];if(di<(rg>3?rg:qq.k==='barricada'?2.3:1.55)&&di<td){td=di;tq=qq}}var cd2=Math.hypot(g.cx-x,(g.cy-y)*1.1)-g.r[i];if(!tq&&cd2<(rg>3?rg*.8:3.1))tq=1;if(tq){stop=true;if(g.cd[i]<=0){g.cd[i]=1/g.as[i];g.an[i]=1;g.at[i]=g.time;var qx=tq===1?g.cx:tq.x,qy=tq===1?g.cy:tq.y;g.fa[i]=Math.atan2(qx-x,qy-y);g.f[i]=qx<x?-1:1;if(rg>3)g.ev({e:'zing',x:x,y:y-.4,x2:qx,y2:qy-1});if(tq===1){if(go){var bd2=g.r[i]>1.5?14:g.r[i]>1?5:g.r[i]>.6?2.5:1;bd2*=dfOf(S).b;g.base-=bd2;if(mods(S).thorn){g.sx=g.cx;g.sy=g.cy;g.wh='cut';g.hurt(i,g.pow()*.35*mods(S).thorn,'a')}g.ev({e:'leak',x:qx+Math.random()*3-1.5,y:qy-Math.random()*1.5,b:bd2})}}else g.hitT(tq,g.power(i),i);if(!g.t[i])continue}}}
   var mv9=hm&&hm!==10&&(!stop||hm===6||hm===1)?g.mente(i,t,x,y,hm):0;if(mv9){var s9=g.sp[i]*mv9.s*(g.slow[i]>0?.45:1)*(g.hs[i]>0?1.45:1)*(g.mu[i]?g.vv(i):1);if(g.slow[i]>0)g.slow[i]-=dt;vx=mv9.x*s9;vy=mv9.y*s9;if(hm!==6&&Math.abs(vx)+Math.abs(vy)>.3){g.fa[i]=Math.atan2(vx,vy);if(Math.abs(vx)>.4)g.f[i]=vx<0?-1:1}if(mv9.s<.05)stop=true}else if(!stop){if(t===1&&g.pz[i]>g.time&&!g.gl[i]){g.fa[i]+=Math.sin(g.time*5+i)*.12;vx=vy=0}else{var F=g.gl[i]?g.fg:t===1?g.vai(i,x,y):g.fsub,fc=g.cell(x,y),fi=fc*2,s=g.sp[i]*(g.slow[i]>0?.45:1)*(g.hs[i]>0?1.45:1)*(g.gd[i]>0&&KIT[g.k[i]].st==='guarda'?.6:1)*(g.mu[i]?g.vv(i):1);if(g.slow[i]>0)g.slow[i]-=dt;vx=F[fi]*s;vy=F[fi+1]*s;if(g.sample(x,y)<-1.5){var la=Math.sin(i*2.399)*.55*s;vx-=F[fi+1]*la;vy+=F[fi]*la}if(t===2&&g.dg[fc]<7&&!g.nearGate)vx=vy=0;if(Math.abs(vx)>.4)g.f[i]=vx<0?-1:1;if(Math.abs(vx)+Math.abs(vy)>.3)g.fa[i]=Math.atan2(vx,vy)}}}
  if(!stop&&(g.tick+i)%40===0){if(Math.abs(x-g.lx[i])+Math.abs(y-g.ly[i])<.6&&g.stun[i]<=0){var wa=Math.random()*6.283;g.kx[i]+=Math.cos(wa)*7*g.map.sp;g.ky[i]+=Math.sin(wa)*7*g.map.sp}g.lx[i]=x;g.ly[i]=y}
  vx+=g.kx[i];vy+=g.ky[i];g.kx[i]*=.8;g.ky[i]*=.8;
  // empurra-empurra
  var ox=0,oy=0,ri=g.r[i],a0=Math.max(0,(x-1.1)/CS|0),a1=Math.min(CW-1,(x+1.1)/CS|0),b0=Math.max(0,(y-1.1)/CS|0),b1=Math.min(CH-1,(y+1.1)/CS|0),nn=0;
  for(var v=b0;v<=b1;v++)for(var w=a0;w<=a1;w++)for(var tm=0;tm<2;tm++)for(j=g.hd[tm][v*CW+w];j>=0&&nn<26;j=g.nx[j]){if(j===i||!g.t[j])continue;nn++;var dx=x-g.x[j],dy=y-g.y[j],R=ri+g.r[j]*(tm+1===t?(t===1?.78:.86):1),d2=dx*dx+dy*dy;if(d2<R*R){var d=Math.sqrt(d2)||.01,m=(R-d)/d*.5*(g.r[j]*g.r[j]*2/(ri*ri+g.r[j]*g.r[j]));ox+=dx*m;oy+=dy*m+(d2<.0002?.02:0)}}
  var om=Math.hypot(ox,oy);if(om>.45){ox*=.45/om;oy*=.45/om}
  x+=vx*dt+ox*.7;y+=vy*dt+oy*.7;
  var s0=g.sample(x,y)+Math.min(1,ri*.8);if(s0>0){var e=.5,gx=g.sample(x+e,y)-g.sample(x-e,y),gy=g.sample(x,y+e)-g.sample(x,y-e),gl=Math.hypot(gx,gy)||1;x-=gx/gl*Math.min(s0,.8);y-=gy/gl*Math.min(s0,.8)}
  var ex=x-g.cx,ey=(y-g.cy-.2)*1.15,el2=Math.hypot(ex,ey);if(el2<2.15){el2=el2||.1;x=g.cx+ex/el2*2.15;y=g.cy+.2+ey/el2*2.15/1.15}for(j=0;j<g.T.length;j++){ex=x-g.T[j].x;ey=y-g.T[j].y;el2=Math.hypot(ex,ey);if(el2<.95+ri*.5){el2=el2||.1;x=g.T[j].x+ex/el2*(.95+ri*.5);y=g.T[j].y+ey/el2*(.95+ri*.5)}}
  if(y<.4)y=.4;if(x<1)x=1;if(x>W-1)x=W-1;if(t===2&&y>H-.8)y=H-.8;
  if(y>H-1)y=H-1;
  if(g.fz[i]>g.time)continue;if(hm===10){x=g.hx[i];y=g.hy[i];g.kx[i]=g.ky[i]=0}g.x[i]=x;g.y[i]=y}g.ak=-1;
 // projéteis
 for(i=g.P.length-1;i>=0;i--){var p=g.P[i];g.ak=p.ow>=0&&g.t[p.ow]&&g.k[p.ow]===p.owk?p.ow:-1;p.ox=p.x;p.oy=p.y;p.l-=dt;g.sx=p.k==='log'?p.x:p.x-(p.vx||0)*.1;g.sy=p.y-(p.vy||0)*.1;if(p.v){g.sx=p.x*2-p.tx;g.sy=p.y*2-p.ty}g.wh=p.ice?'ice':p.k==='log'||p.k==='twister'?'blast':p.k==='orb'||p.k==='sun'?'fire':p.poi?'venom':'shot';var dead=p.l<=0;
  if(p.v){var tm2=p.en?2:1,ms=dt/3,z9=0;j=-1;p.oh=p.hh;for(q=0;q<3&&j<0&&p.rm>0&&p.hh>0;q++){p.x+=p.vx*ms;p.y+=p.vy*ms;p.rm-=p.v*ms;p.dl-=p.v*ms;p.hh+=p.vz*ms;p.vz-=p.gz*ms;j=g.near(tm2,p.x,p.y,p.ex?.6:.52);if(j>=0&&!p.ex&&!(z9=g.zona(p,j)))j=-1}if(p.hh<0)p.hh=0;
   if(j>=0||p.hh<=0||p.rm<=0||dead||p.dl<-.6&&g.sample(p.x,p.y)>.3){dead=true;if(p.ex){if(!p.mini||j<0)g.ev({e:'s1',p:'estouro',el:p.el,x:p.x,y:p.y,r:p.ex});g.sboom(g.t[p.own]===3-tm2?p.own:PH,tm2,p.x,p.y,p.ex,p.d,p.el,p.mini?0:2)}else if(j>=0){g.zn=z9;g.fk=p.k;g.hurt(j,p.d,'r');g.zn=g.fk=0;if(tm2===1&&mods(S).boom&&Math.random()<mods(S).boom){g.ev({e:'boom',x:p.x,y:p.y,r:1.6});g.sboom(PH,1,p.x,p.y,1.7,p.d*.8,'fogo',2)}}else g.ev({e:'finca',k:p.k,el:p.el,x:p.x,y:p.y,h:p.hh,a:Math.atan2(p.vy,p.vx),i:p.vz/p.v})}}
  else if(p.T){var f=Math.max(0,1-p.l/p.T);p.x=p.sx+(p.tx-p.sx)*f;p.y=p.sy+(p.ty-p.sy)*f;p.z=Math.sin(Math.max(0,Math.min(1,f))*3.14)*(p.alt||3);if(dead){if(p.k==='cer')g.pedraCai(p);else if(p.poi){g.ev({e:'pool',x:p.tx,y:p.ty,r:p.ar});g.area(p.tx,p.ty,p.ar,j=>{g.burn[j]=3;g.bd[j]=p.d*1.3;g.slow[j]=1;g.hurt(j,p.d,'a')})}else g.boom(p.tx,p.ty,p.ar,p.d,p.kb)}}
  else{p.x+=p.vx*dt;p.y+=p.vy*dt;
   if(p.k==='log'){g.all(1,j=>{if(Math.abs(g.y[j]-p.y)<1.1&&Math.abs(g.x[j]-p.x)<24&&!(p.s=p.s||{})[j]){p.s[j]=1;g.ky[j]-=8;g.hurt(j,p.d,'a')}});if(p.y<1)dead=true}
   else if(p.k==='twister'){g.area(p.x,p.y,p.rr,(j,q)=>{if(g.r[j]<1.5){var s=5/(q+.8);g.kx[j]+=(p.x-g.x[j])*s*.3-(p.y-g.y[j])*.5;g.ky[j]+=(p.y-g.y[j])*s*.3+(p.x-g.x[j])*.5}if((g.tick+j)%5===0)g.hurt(j,p.d,'a')})}
   else if(p.tk){p.n=(p.n||0)-dt;if(p.n<=0){p.n=p.tk;g.area(p.x,p.y,p.rr,j=>g.hurt(j,p.d,'a'))}}
   else if(p.tm){p.s=p.s||{};g.areaT(p.tm,p.x,p.y,p.rr,j=>{if(p.pi>0&&!p.s[j]){p.s[j]=1;p.pi--;if(p.kb&&g.r[j]<1.5){g.kx[j]+=p.vx*p.kb*.07;g.ky[j]+=p.vy*p.kb*.07}g.sx=p.x-p.vx*.1;g.sy=p.y-p.vy*.1;g.elh(p.own,j,p.el,p.d)}});if(p.pi<=0)dead=true}
   else{p.s=p.s||{};g.area(p.x,p.y,p.rr,j=>{if(p.pi>0&&!p.s[j]){p.s[j]=1;p.pi--;if(p.ice){g.slow[j]=2.2;if(Math.random()<.25&&g.r[j]<1.5)g.stun[j]=Math.max(g.stun[j],.7)}if(p.hh!=null){var z8=p.pi>=20?4:g.zona(p,j);if(!z8){p.pi++;return}g.zn=z8;g.fk=p.k}g.hurt(j,p.d,'r');g.zn=g.fk=0}});if(p.pi<=0)dead=true}
   if(p.k!=='log'&&p.k!=='twister'&&p.k!=='skw'&&!p.fly&&g.sample(p.x,p.y)>.3)dead=true}
  if(dead)g.P.splice(i,1)}g.ak=-1;
 if(go){g.towers(dt);if(g.tick%10===0&&g.T.some(q=>q.ref.tmp&&g.time>q.ref.tmp))g.T=g.T.filter(q=>!(q.ref.tmp&&g.time>q.ref.tmp))}
 if(go){var Mo=mods(S),lm=[200,240,330,420][g.map.s];if(g.time>lm){if(!g.fur)g.ev({e:'furia'});g.fur=.01+(g.time-lm)/60}if(Mo.regen&&g.base>0)g.base=Math.min(g.mbase,g.base+g.mbase*Mo.regen*dt/SPD);
  g.gt-=dt*(1+Mo.gold*.9);if(g.gt<=0){g.gt=g.evn==='ouro'?4+Math.random()*4:55+Math.random()*50;if(g.level>2)g.spawnGold()}
  if(g.evn==='meteoro'&&g.tick%44===0){var mc=Math.random()<.65?g.dense():null,ox=mc?mc[0]+Math.random()*8-4:g.cx+Math.random()*20-10,oy=mc?mc[1]+Math.random()*8-4:g.cy-Math.random()*24;if(g.sample(ox,oy)<-.5){var md=orcHp(S,g.level)*5;g.Z.push({t:.9,k:'meteor',d:0,x:ox,y:oy,r:3.2,ev:1});g.Z.push({t:.92,fn:()=>{g.sboom(PH,1,ox,oy,3.2,md,'fogo',8);g.areaT(2,ox,oy,3.2,a=>{g.wh='blast';g.hurt(a,g.mh[a]*.45,'a')})}})}}
  if(g.evn==='raios'&&g.tick%16===0){var rc=g.near(1,Math.random()*W,Math.random()*H,14);if(rc>=0){var rx=g.x[rc],ry=g.y[rc];g.ev({e:'bolt',x:rx,y:ry});g.sx=rx;g.sy=ry+1;g.sboom(PH,1,rx,ry,1.8,orcHp(S,g.level)*2.2,'raio',0)}}}
 for(k in g.scd)if(g.scd[k]>0)g.scd[k]-=dt;
 if(S.auto&&go&&g.tick%10===0&&g.no>12)for(i=0;i<S.seq.length;i++)if(!(g.scd[S.seq[i]]>0)&&g.cast(S.seq[i]))break;
 if(go){if(g.base<=0&&mods(S).rev&&!g.revd){g.revd=1;g.base=g.mbase*.4;g.ev({e:'fenix',x:g.cx,y:g.cy});g.sboom(PH,1,g.cx,g.cy,9,g.pow()*14,'luz',14)}
  if(g.base<=0){g.base=0;g.state='lose';g.wait=1.8;var so=soulsFor(S,g);S.souls+=so;S.ts+=so;S.loss=(S.loss||0)+1;S.heat=Math.max(0,(S.heat||0)-4);mark(S,'lose');touch();if(g.ecl){S.ecl=0;g.next=Math.max(1,g.level-1)}else g.next=Math.max(1,g.level-1);g.ev({e:'lose',s:so,ec:g.ecl})}
  else if(g.left<=0&&g.out>=g.total&&g.state==='go'){var bn=orcCash(S,g.level)*g.total*.35;S.cash+=bn;S.run+=bn;g.state='win';g.wait=1.3;g.next=g.level+1;S.loss=0;S.rw=(S.rw||0)+1;if(S.world>1&&g.level>7&&g.base>g.mbase*.7)S.heat=(S.heat||0)+1;mark(S,'win');touch();if(g.ecl===1){S.ecl=2;S.ec2=1;S.gems+=100;S.level=g.next=20;g.wait=1.6;g.ev({e:'casca'});return}if(g.ecl){S.rw=9;S.ec2=0;var cw=Math.floor(crownsFor(S)*2+40),sw=Math.floor(soulsFor(S,g)*3);S.ecl=0;S.world++;S.crowns+=cw;S.tc+=cw;S.souls+=sw;S.ts+=sw;S.gems+=500;S.zb=[1,0,0,0,0,0,0];S.zone=0;S.cash=0;S.run=0;S.tw=[];S.units=[{k:'guerreiro',lv:1}];S.nv={};S.offer=null;S.fix=S.fixT=null;S.level=1;endRun(S);g.next=S.level;g.wait=1.6;S.level=g.next;g.ev({e:'world',c:cw,s:sw});return}qadd(S,'level',1);var ge=0;if(g.level+1>S.zb[S.zone]){S.zb[S.zone]=g.level+1;if(g.level===20)g.ev({e:'frag',z:S.zone,n:frags(S)});ge=g.boss?40:12}else if(g.boss)ge=5;S.gems+=ge;var nc=ge>=12?newCard(S,g.cast_):null;if(S.zb[S.zone]>=20&&S.zone<6&&!S.zb[S.zone+1]){S.zb[S.zone+1]=1;g.ev({e:'zone'})}S.level=g.next;g.ev({e:'win',c:bn,g:ge,card:nc})}}};
function fmt(n){if(!(n<1e300))return'∞';if(n<1000)return n<10&&n%1>.05?n.toFixed(1):String(Math.floor(n));var i=0;while(n>=999.5){n/=1000;i++}var u=['','K','M','B','T'][i];if(u===undefined){i-=5;u=String.fromCharCode(97+(i/26|0)%26)+String.fromCharCode(97+i%26)}return(n<10?n.toFixed(2):n<100?n.toFixed(1):n.toFixed(0))+u}
R.SIM={CASA,QG,CER,ATRAS,atras,swap,lvOf,custo,hireP,kDmg,FR,PB,PF,SPD,KT,evo,evoNext,evolve,EVR,EVQ,EVD,EVH,SOLS,RIVS,FUS,vagas,giveSols,noF,DF,dfOf,CLS,goZone,CA,FB,TR,TU,EV,MS,LAW,GN,famOf,combos,mods,touch,rollCards,pend,pickCard,trLv,trP,buyTree,lawOf,zi,evOf,soulsFor,msN,msG,mark,claimMs,frags,startEclipse,orcHp,orcDm,orcCash,TW,TMAX,tPrice,tUp,tCap,tBest,tLib,KIT,DT,CHR,AT,HX,POOL,newCard,fixSave,horde,UN,OR,SK,HE,TO,UP,ZO,RAR,TB,EQ,QT,SLP,Game,fresh,price,priceN,maxN,buy,mkOffer,openSlot,pick,uDmg,uRate,bonus,up,crownsFor,prestige,buyUp,buyPath,pathP,summon,sumLv,odds,need,equip,buySS,quests,qadd,offline,cnt,fmt,star};
})(typeof window!=='undefined'?window:globalThis);
