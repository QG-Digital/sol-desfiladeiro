# Contrato da obra: Sol Desfiladeiro 14.0 (voxel fino)

Jogo Android (WebView, WebGL1 puro, sem biblioteca, 100% offline). Pasta: `/home/claude/r`. Fontes do jogo: `/home/claude/r/app/assets`.
Meta: TODO boneco do jogo com a qualidade da "Arena das Sois" (veja `prova/ref/arena.png`, ABRA essa imagem antes de comecar):
voxel fino e arredondado, cabelo em mechas, dobra de pano, rosto em pixel art, armadura com camada, bicho com musculo. Nada de "caixote com cor".
Os antigos eram caixas (`app/assets/rig.js`). Agora cada peca pode ter forma, material e estampa e vira voxel fino sozinha.

## Regra de ouro
1. Edite SO o(s) seu(s) arquivo(s). Outros agentes estao trabalhando ao mesmo tempo na mesma pasta. Nao rode git, nao mexa no `rig.js`, `fino.js`, `corpo.js`, `game.js`. Achou defeito no motor? Descreva no relatorio final (ou contorne no seu arquivo).
2. Voce tem que OLHAR as imagens que gera (ferramenta Read no PNG) e iterar ate ficar bonito de verdade. Faca varias rodadas. Julgue como diretor de arte exigente: silhueta legivel em 60 px, cara com expressao, detalhe que conta quem e o personagem, cor bem separada, nada flutuando nem furando.
3. Sem marca, personagem ou logo de terceiros. Desenho original.
4. Codigo em JS ES6 simples, mesmo formato dos outros (IIFE, `R=window||globalThis`), comentarios curtos em portugues. Sem dependencia. Tem que rodar em node tambem (nada de DOM no construtor).
5. Arquivos temporarios seus em `/tmp/<seu-nome>/`. A maquina tem 2 processadores: nao deixe processo em segundo plano nem rode varios Chromium ao mesmo tempo.

## Como um boneco funciona
`RIG.build(spec,at,k)` le o texto (`hum c1=#4d7fc4 c2=#3a3f63 elmo:g espada escudo:r hair=n`), vira
`o={t:'hum', c1,c2,..., acc:{elmo:'g',espada:1,escudo:'r'}, id:k (chave), nm:'Nome do personagem', evo:0..3, el:elemento, em/ew:cores do elemento, mt:cor do metal da evolucao}`
e chama `MODELOS[tipo](o,at)`. Registre o seu assim: `R.MODELOS.wolf=function(o,at){...return m}`. Quem nao estiver em MODELOS usa o construtor antigo.
Cores: letra da tabela `RIG.CC` ou `#rrggbb`; use `RIG.hex(c)`, `RIG.mul(c,f)`, `RIG.mix(a,b,t)`.

O modelo: `var m=new RIG.Mk()`; `m.bn(nome,pai,x,y,z)` cria osso (posicao relativa ao pai, em unidades); pecas vao em `m.B` pelos atalhos abaixo.
Eixos: y pra cima, **z+ e a frente** do boneco, **x- e o lado L** (armL, legL ficam em x negativo), x+ o lado R (mao da arma).
Tamanho: um humanoide tem ~1.75 de altura (perna .44, tronco .54, cabeca ~.75). O jogo normaliza o tamanho na tela pela caixa do corpo, entao a proporcao e que importa.
`m.yaw` angulo da foto parada (hum .44, bicho comprido .7 a 1), `m.st` estilo do golpe (slash stab smash thrust cast bow gun throw play punch claw drum bite breath gore peck ram jump beam slam spin), `m.s` escala (mantenha a do antigo), `m.fly` altura de voo.
`m.A={h:'head',t:'torso',hw:largura da cabeca,hz:centro z da cabeca,top:topo da cabeca,ey:altura do olho,sh:altura do tronco,tw,td:largura e fundo do tronco,hc:cor do cabelo}` ancoras usadas por acessorios e pela evolucao. `m.A.orb=['cubo'|'nota',cor]` = particulas em volta.
Maximo de **24 ossos**. Nomes de osso que a animacao conhece (use estes, e so existem se fizer sentido):
root hip torso head jaw | armL foreL armR foreR wR(arma direita, pai foreR) wL(arma esquerda) esc(escudo) | legL shinL legR shinR | hair hair2 lockL lockR cape cape2 skirt | wingL wingR wing2L wing2R | tail tail2 | halo halo2 | neck, neck1..4+head1..4 (hidra) | quadrupede: qFL qFLs qFR qFRs qBL qBLs qBR qBRs (coxa e canela) | inseto: l0L l1L l2L l3L e R | polvo: t0..t7 e t0b..t7b | cap (chapeu de cogumelo) | wh0..3 (rodas) | bee0..2 | fl0..2 (bandeiras) | pl pr (portao).
Posicao dos ossos do humanoide: hip(0,lh,0) torso(0,.02,0) head(0,th+.03,0) armX(±(tw/2+.09),th-.08,0) foreX(0,-.25,0) legX(±tw*.25,.04,0) shinX(0,-lh*.5,0) wX(0,-.3,.02) esc(±.13,-.16,.08), com lh=.44 th=.54 tw=.66 td=.4.
Arma: presa no osso wR/wL, a mao fica na origem; **lamina e cano apontam pra z+**, cajado e haste em pe sobem em y+ (a lanca aponta z+).

### Pecas
`m.b(osso,x,y,z,w,h,d,cor,{rx,ry,rz,e})` caixa antiga (vira caixa de canto redondo). Novas (centro x,y,z e medidas w,h,d TOTAIS; opcoes no ultimo argumento):
- `m.el(...)` elipsoide (`q:4` = quase caixa, `q:2.6` = corpo gordinho) · `m.cx(...)` caixa redonda (`r` raio) · `m.ci(...)` cilindro/cone em pe (`k` escala do topo, 0=ponta) · `m.ca(...)` capsula em pe · `m.me(...)` meia bola (y = base) · `m.ar(n,x,y,z,w,h,d,cor,f,{})` argola deitada (f grossura 0..1)
- `m.po(n,x,y,z,w,h,d,cor,pts,{bi:1})` poligono de -.5 a .5 no plano xy com espessura d (bi = lamina afiada). Gire com ry:Math.PI/2 pra ficar no plano da frente.
- `m.tu(n,[[x,y,z,raio],...],cor,{})` tubo: chifre, mecha, cauda, tentaculo, cabo torto
- `m.es(n,[x0,x1,y0,y1,z0,z1],function(x,y,z){return cor | [cor,'material',tom] | null},{})` escultura livre, igual a arena: voce decide cubinho por cubinho (ideal pra cabelo em mechas, capa ondulada, saia pregueada, asa com pena). Tom de -1 a 1 clareia/escurece na paleta.
- `m.dl(function(s){...})` faz os dois lados, s=-1 e 1.
- Opcoes comuns: `m:'pano|pele|cabelo|metal|ouro|luz|couro|madeira|pedra|escama|folha|pena|osso|gelo|gosma|carne'` (o material ja traz textura e brilho proprios; `luz` = acende), `c2` segunda cor (sem `p` = degrade pontilhado de baixo pra cima), `p` estampa `listra listrav pinta xadrez barriga costas faixa ponta` com `pn`, `tn` tom -1..1, `r`, `k`,`kz` (afinar), `cut:1` (escava), `so:1` (so repinta o volume que ja existe: otimo pra listra, barriga, bochecha, remendo, simbolo).
- A ordem importa: peca posterior pinta por cima da anterior no mesmo osso.
- Detalhe mais fino que ~.025 some; peca fina vira 1 cubinho.
### Rosto
`m.face={n:'head',x:0,y:centro,w:largura,h:altura da area, mats:['pele'], o:'anime|heroi|mau|bola|caveira|gato|ponto|visor|nada', ex,ey,ew,eh, c:cor da iris, cl:cilio, sb:sobrancelha(0=sem), b:'sorriso|seria|brava|presas|bico|nada', my, mw, cb, blush:1, mad:1}` — ver cabecalho do `rosto.js`. O desenho e colado nos cubinhos da frente cujo material esta em `mats` (use `mats:['escama']`, `['cabelo']`(pelo), `['pedra']` etc. pra bicho). Tem 6 expressoes prontas (normal, pisca, ataque, dor, feliz, apagado) que o jogo troca sozinho. So funciona olhando pra z+ e ha uma area por boneco. Bicho com olho de lado: faca o olho com pecas (`luz`/bola preta com brilho).
`F.pinta=function(x,y,expr){return cor|null}` desenha extra por baixo (cicatriz, pintura de guerra).

## Orcamento
- Ate ~5.500 faces no nivel de perto (a folha mostra `NNNNq`), tamanho de textura ate 256x512. Chefe grande ate 8.000.
- Construir (RIG.build) < 8 ms e voxelizar < 40 ms na nossa maquina (a folha devolve T em ms, com o primeiro mais lento).
- Se usar `m.es`, mantenha a caixa justa e a funcao barata.
- `m.B` nao pode ter medida zero/NaN.

## Cada personagem e unico
Os 350 estao em `app/assets/chars.js` (`CHARS[i]={n:nome,l:lugar,at,role,big,s:spec,e:elemento}`); a chave no jogo e listada por `node prova/lista.js [tipo]` (mostra chave, nome e spec). O nome manda: olhe `o.nm`/`o.id` e de a cada um pelo menos 2 ou 3 detalhes proprios que so ele tem (tabela `ESP[nome]=function(m,o){...}`), alem da variacao automatica (semente pelo id: porte, corte de cabelo, tecido, cicatriz, padrao). Dois vizinhos nunca podem parecer o mesmo com outra cor.
Evolucao (`o.evo` 0 a 3, cores `o.em`,`o.ew`,`o.mt`): cada estagio tem que ficar claramente mais imponente (armadura com camada, chifre maior, runa acesa, asa...). Se o seu construtor desenhar a evolucao, ponha `m.evoOk=1` pra pular o enfeite generico. Chave com evolucao: `c12~3`.

## Ferramentas de prova
- `node prova/lista.js hum` — chaves, nomes e specs de um tipo (sem argumento: contagem).
- `node prova/folha.js /tmp/x/f.png 'guerreiro|c10|c10~3|hum c1=b c2=n hair=n@guerreiro' 320 6` — folha de modelos (tamanho, colunas). Aceita JSON: `'[{"k":"c10","f":9,"yaw":2.7,"ex":2}]'` (f = quadro da pose 0-1 parado 2-7 andando 8-11 golpe 12-14 magia 15-17 ultimate; yaw = giro extra; ex = expressao). Use 96 a 128 de tamanho pra ver como fica pequeno no mapa e 500+ pra ver de perto. Sempre confira de frente, de lado (`yaw:1.2`), de costas (`yaw:2.7`) e no golpe (f 9).
- A folha avisa ERROS no fim. Tem que sair limpa.

## Entrega
No fim responda em ate 25 linhas: o que fez, arquivos, folhas finais (caminhos PNG), numeros (faces, ms), o que ficou fraco e defeitos do motor que achou. Seja honesto.

## Economia (vale pra todos)
O plano tem limite de uso e ja estourou uma vez no meio do trabalho. Entao:
- Grave o arquivo CEDO e em pedacos: ele tem que estar sempre valido (rodando) e ja melhor que o antigo. Se voce for interrompido, o que esta no disco e o que vale.
- Nao releia arquivo grande inteiro, nao imprima saida longa, folhas pequenas (ate ~1600x1000) e so quando houver o que julgar. Junte varias duvidas numa folha so.
- Ordem: primeiro o basico de TODOS os tipos da sua lista, depois os detalhes unicos em lotes, por fim o polimento.
- Texto entre chamadas: quase nada. Relatorio final curto.
