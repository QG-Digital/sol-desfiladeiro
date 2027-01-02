// 15.0: herois 401 a 430, mesmo formato da leva 1
(function(R){'use strict';
var T=`Lenhador|E|sangue|1|3|dE.45|Três machadadas, e cada uma pega num lugar|hum c1=#b8322a c2=#3a2a3a sk=#d8a888 hair=#8a3a1e big=1.25
Madeira!|tres machado -s|Uma no tronco, uma no galho, e a terceira derruba.
Corrente do Trator|colo corrente -g|Prende o tronco e puxa de volta pra roça.
Bebe a Seiva|acumula machado -v|Cada golpe bebe um pouco do que derrubou.
Árvore Centenária|gigante tronco > furia machado -v|Cresce até bater na copa e só para quando o mato acabar.
Fumaceira|S|sombra|5|3|dS.45|Joga a fumaça e some lá dentro|hum c1=#3a4a3a c2=#1c2420 hair=#4ad88a
Cinco Faíscas|leque adaga 5 -g|Abre a mão e cinco faíscas cortam quem tá na cara.
Cortina de Fumo|neblina fumaca|A tropa não vê nada. Ela vê tudo.
Cambalhota no Quintal|rolinho adaga -s|Joga, pula pra trás e volta cortando.
Mosquito Nenhum Escapa|corre adaga -s > pisca adaga > executa adaga 2|Passa uma vez pra marcar e volta pra terminar.
Alpinista|A|terra|4|2|dA.45|Balança na corda e atira no meio do caminho|hum c1=#e8742a c2=#3a5a6a sk=#a8704a hair=#2a1a14
Picareta que Volta|vai machado -d|Vai longe, bate e volta pra mão.
Mosquetão Preso|rasante virote|Prende a corda na pedra e passa atirando por cima.
Nó de Segurança|escudo corrente|Quem tá na corda dele não cai.
Último Grampo|mira virote|Segura o fôlego, mira e solta tudo num tiro só.
Estivador|T|terra|1|1|hT.4|Carrega o navio e o inimigo junto|hum c1=#d8c49a c2=#3a4a6a sk=#7a4a30 hair=#1c1412 big=1.3
Larga o Saco|estoura saco -j|O saco bate no chão e sobe todo mundo.
De Cabeça|parede saco -e|Abaixa a testa e leva até bater na parede.
Hora da Boia|cura panela 3|Abriu a marmita, a turma inteira melhora.
Turno Dobrado|escudao saco > regenera saco > estoura saco -a|Ninguém segura quem já segurou um navio.
Esgrimista|E|aco|3|3|hE.45|Cada passo já vem com um golpe|hum c1=#f4f0e8 c2=#8a1f3a sk=#6a4230 hair=#d8d0c8
Avança e Recolhe|leque espada 3 -d|Abriu espaço? O próximo passo já é estocada.
Em Guarda|apara espada|Cruza a lâmina, espera, e devolve tudo.
Corte em Roda|gira espada -g|Gira duas vezes, uma em cada passo.
Toque de Mestre|agarra espada -a > pilao espada|Atravessa a fila, pega o melhor deles e joga no chão.
Sorveteira|M|gelo|3|3|dM.45|Derreteu? Ela congela de novo|hum c1=#fff0f6 c2=#7ac8f0 hair=#ffb0d0
Bola Dupla|reto neve -a|Vai reto, estoura e deixa todo mundo duro.
Muro de Picolé|muro iceberg 5|Cinco picolés gigantes fecham a rua.
Casquinha|ovo casca|Se cair, vira casquinha. E casquinha não morre.
Nevasca de Baunilha|campo neve -g > chuva gelo 7 -g > estoura gelo -a|O carrinho abriu. O inverno saiu.
Mensageira|A|gelo|5|2|dA.4|Entrega até do outro lado do mapa|hum c1=#2f6fd0 c2=#f4f0e8 sk=#c88a60 hair=#f4ecd8 arco:I
Maço de Cartas|leque carta 7 -g|Sete envelopes de uma vez. Todos urgentes.
Correio Ligeiro|rajada carta 8|Entrega uma atrás da outra sem olhar pra trás.
Pombo Avisa|segue pato 1 -g|O pombo acha o endereço e a tropa vai atrás.
Sedex do Fim do Mundo|missil carta -a|Cruza o mapa inteiro. Quanto mais longe, mais tempo ele fica parado.
Astrônomo|M|arcano|5|3|dM.5|Cada estrela que cai deixa ele maior|hum c1=#2a2a6a c2=#8a6ad8 sk=#d8b898 hair=#e8e4f4
Estrela que Cresce|bolao estrela|Solta pequena. Chega do tamanho de um planeta.
Chuva de Cometa|acumula estrela|Cada um que cai vira poeira no telescópio dele.
Buraco Negro de Bolso|suga planeta -g|Guardava no bolso do jaleco. Abriu sem querer.
Cai o Céu|queda planeta -a > juizo estrela > anel estrela 10 -j|Ele só apontou. O céu entendeu.
Sonâmbula|M|arcano|4|2|cdr.12|Anda dormindo entre um mundo e outro|hum c1=#e8e0f8 c2=#8a7ad0 hair=#5a4a8a
Sonho Repetido|vai lua -g|Passa por ti duas vezes, na ida e na volta do sonho.
Pé no Outro Mundo|oculta fumaca > pressa fumaca|Um passo, e ela não tá mais aqui.
Pesadelo Bobo|bafo olho -g > rolinho lua|Espanta o sonho ruim e pula pra trás.
Entre a Cama e a Lua|cerca lua -g > campo lua -g > pisca lua|Fecha a roda. De um lado é noite, do outro também.
Passista|S|som|6|3|aspd.14|Quatro lados, quatro passos, e nenhum repetido|hum c1=#d8308a c2=#ffd23f sk=#8a5636 hair=#1c1214
Samba no Pé|tres pena -s|Três passos pra três lados. Tenta acompanhar.
Rabo de Pavão|onda pena 3 -j|Abriu as penas, subiu todo mundo.
Não Para a Bateria|rajada pena 12 -s|Gira sem parar, e o mais cansado leva a pior.
Rainha da Avenida|veste coroa > pressa pena > clona m:c410 2|Pega o lugar de quem caiu e traz a ala inteira.
Churrasqueiro|M|fogo|2|2|dM.45|Três marcas na grelha e a carne estoura|hum c1=#2a2226 c2=#c8322a sk=#c88a60 hair=#3a241a
Ponto da Carne|*2 terceira fogueira -q|A cada 2 ataques marca a carne. Na terceira marca, estourou.
Chão de Brasa|campo chama -q|Virou o carvão no chão. Cuidado com o pé.
Espeto Corrido|reto espinho -a|Quem já tava pegando fogo fica tonto.
Rodízio de Brasa|quica chama 7 -q|Pula de prato em prato e ninguém levanta da mesa.
Foliã|S|sangue|5|3|dS.4|Quando solta a corda, ninguém segura|hum c1=#e8302a c2=#f4f0e8 hair=#f8f4f0
Pula no Bloco|salta osso -ad|Cai no meio do povo de cabeça.
Solta a Corda|furia dente|Perdeu o controle. Agora é ela atrás de ti.
Grito de Carnaval|onda nota 3 -e|Respira, volta a si e grita com tudo.
Achou o Par|persegue coracao -m > furia dente -v|Escolheu um no meio do bloco e vai até o fim da avenida.
Fotógrafa|A|aco|6|2|dA.5|Um clique de longe e acabou|hum c1=#5a4a6a c2=#c8a03a hair=#3a2a4a
Flash na Cara|reto lampada -g|A luz atravessa a fila inteira.
Sorria!|minas lampada 3 -p|Pisou, ficou parado pra foto.
Passo Pra Trás|parede moldura -g|O enquadramento empurra pra longe.
Foto do Ano|mira lampada|Foco. Respira. Clique.
Trapezista|S|vento|4|3|dS.45|Gancho na parede, pé na tua cara|hum c1=#2a6ad0 c2=#f4d02a hair=#e8c87a
Sobe no Trapézio|rasante faixa -a|Engancha no alto, balança e cai com os dois pés.
Meia-Lua de Ferro|golpe foice -v|A ponta do pé é onde mais dói.
Segundo Giro|acumula sandalia|O primeiro é pra medir. O segundo é de verdade.
Jaula do Picadeiro|arena grade|Fecha a jaula. Agora é só ela e tu.
Escultora|M|veneno|2|3|dM.4|Olhou pra ela, virou estátua|hum c1=#7aa88a c2=#e8dcc0 sk=#c89a78 hair=#3a5a3a
Pingo de Ácido|bomba gota 1 -d|Cai devagar e corrói o que pegar.
Chão de Barro|campo lama -pg|Barro fresco segura até pensamento.
Cinzel Ligeiro|segue pincel 3 -d|Com a guarda derretida, cada batida vale mais.
Obra-Prima|olhar estatua -d|Fica bem assim. Não mexe.
Balonista|M|fogo|3|2|trg.14|Passa por cima e larga tudo embaixo|hum c1=#c8622a c2=#3a5aa8 hair=#8a4a2a
Areia Fora|queda saco -g|Precisa subir? Joga o lastro em alguém.
Voo Rasante|rasante chama -q|Por cima do muro, com o maçarico ligado.
Maçarico Torto|bafo chama -d|O bico tá torto. Melhor ainda.
Lastro de Foguete|rajada foguete 7 -q|Sete foguetes, e o sétimo é o grandão.
Surfista|E|agua|4|2|dE.45|Pegou a onda, entra de novo|hum c1=#2ab8c8 c2=#f4d8a0 sk=#b87848 hair=#f4e0a0
Rasgada|vai onda -d|A onda faz a curva e marca quem molhou.
Três Gotas|orbita gota 3|Três rodam em volta. Encostou, estourou.
Drop de Novo|costura onda 3|Se a onda ainda tá boa, ela entra outra vez.
Tubo|suga onda -x > estoura onda -j|Chama todo mundo pra dentro do tubo. E fecha.
Feirante|T|natureza|1|1|hp.1|Apanha, come uma banana e volta|hum c1=#4a9a3a c2=#f4d02a sk=#a8704a hair=#2a1c16 big=1.3
Olha a Melancia|reto coco -g|Errou? Tem mais. Acertou? Tem mais também.
Tudo por Um Real|aura banana -d|O cheiro da xepa anda junto com ele.
Barraca Cheia|*dor casca cacho|Apertou, ele derruba a barraca em cima.
Xepa|regenera banana > pressa banana|Fim de feira. Ele come o que sobrou e nasce de novo.
Rendeira|P|sombra|3|3|dP.5|De dia faz renda, de noite vira aranha|hum c1=#f4ecf0 c2=#4a2a5a sk=#d8a888 hair=#2a1a2e
Linha Fina|reto teia -a|Prendeu no casulo, acabou a festa.
Ninhada|minas aranha 3 -d|São filhotinhos. Mordem igual gente grande.
Desce pelo Fio|some aranha 2 -d|Sobe no teto, some e desce em cima de ti.
Oito Pernas|forma aranha > mascote aranha 4 -d|Larga a agulha e mostra o resto das pernas.
Perfumista|S|sombra|6|3|dS.45|Sentiu o cheiro, já era|hum c1=#a83a8a c2=#2a1a3a sk=#b88068 hair=#f0c8e8
Borrifo|leque frasco 3 -d|Três borrifadas. Uma já bastava.
Nota de Fundo|encanto flor|O cheiro chama e o cara vem andando sozinho.
Evapora|oculta fumaca|Sobrou só o perfume.
Essência Rara|bafo petala -d > executa flor 3 > rolinho flor|Cobre tudo de perfume e quem tava fraco não sente mais nada.
Cirurgiã|E|aco|3|3|boss.3|Quatro cortes, um em cada lado certo|hum c1=#3ab8a8 c2=#f4f8f8 hair=#8a2a3a
Ponto Certo|vitais lamina|Não precisa bater forte. Precisa bater onde é.
Mão que Não Treme|apara lamina|Parou o golpe com a pinça. E devolveu.
Corte Rápido|corre lamina -s|Entrou, cortou e já lavou a mão.
Operação Completa|vitais lamina > cura coracao 5|Quatro cortes perfeitos. Quem é do time sai curado.
Bombeiro|T|agua|3|2|hT.45|Alguém chamou? Ele cai do céu|hum c1=#d8322a c2=#f4d02a sk=#c8906a hair=#3a2418 big=1.2
Mangueira Cruzada|vai redemoinho -g|Dois jatos se encontram e rodam.
Ninguém se Mexe|provoca sino|Toca a sirene e todo mundo olha pra ele.
Porta Abaixo|corre escudo -j|Dois passos pra trás e a porta já era.
Sirene no Céu|acode escudo > estoura gota -j|Em qualquer canto do mapa: escudo primeiro, queda depois.
Fogueteiro|P|fogo|2|3|cash.3|Um barril acende o outro|hum c1=#8a2a3a c2=#2a2a4a hair=#2a1c1a
Rastro de Pólvora|barris barril 3 -g|Põe em fila. Acende o primeiro e sai de perto.
Rojão Certeiro|rouba moeda 1 -q|Acerta e ainda cobra o rojão.
Chupa uma Laranja|cura cacho 1 > anima maca|Descascou, comeu, tá novo.
Festa do Padroeiro|chuva foguete 14 -q|Catorze rojões no mesmo quarteirão. A igreja mandou.
Bumba-Boi|B|natureza|4|2|hB.45|Pequeno e de longe, grande e de perto|hum c1=#2a2a34 c2=#e8302a sk=#c88a60 hair=#1c1416
Fita que Volta|malabar faixa -g|Joga a fita rodando e pega de volta no passo.
Bate o Pé|*3 prata pata|A cada 3 ataques, a batida que a terra escuta.
Pula a Fogueira|salta estrela|Por cima da fogueira e em cima de ti.
Boi Brabo|forma chifre > parede chifre -a > onda pata 4 -e|Virou o boi de verdade. Joga a praça inteira na parede.
Quitandeiro|B|terra|1|1|hB.4|Rola o barril e a barriga atrás|hum c1=#8a5a2a c2=#e8dcc0 sk=#d8a078 hair=#c8622a big=1.35
Barril de Caldo|bomba barril 2 -g|Rola, para e espera um segundo. Aí vai.
Um Golinho|casca caneca b|Molhou a garganta, aguenta mais pancada.
Barrigada|corre barril -a|Não precisa de arma quem tem barriga.
Estoura o Alambique|queda barril -e > anel caneca 10 -e|O maior de todos. Espalha o quarteirão.
Garimpeiro|A|terra|2|2|dA.45|De perto não sobra nada|hum c1=#a8743c c2=#5a4a3a sk=#a06a48 hair=#4a3a30
Espingarda de Chumbo|cartucho bala|Encosta o cano. Não tem como errar.
Pó na Cara|neblina areia -g|Levantou poeira, sumiu na poeira.
Passo de Bateia|rolinho bala > anima pedra|Desliza, recarrega e endurece.
Dinamite no Veio|reto bomba -d > cartucho bala -e|Estoura na frente e espalha atrás. Ele voa pra trás junto.
Jardineira|E|natureza|4|3|dE.4|Mil tesouradas e uma cerca viva em volta|hum c1=#3a6ad0 c2=#f4f0e8 hair=#a8d0f8
Poda|rajada lamina 8 -s|Corta, corta, corta, e a última é a que conta.
Cerca Viva|neblina folha|Fechou o canteiro. Quem tá fora não alcança quem tá dentro.
Saltinho no Canteiro|rolinho lamina|Um passinho, e a tesoura já tá aberta de novo.
Agulhas de Rosa|leque espinho 3 -g > leque espinho 5 -g > leque espinho 9 -g|Três, cinco, nove. Cada vez mais espinho.
Eletricista|P|raio|3|2|tdmg.2|Onde ele para, nasce uma torreta|hum c1=#f2c01c c2=#2a5a8a sk=#d8a078 hair=#e8b85a
Tomada Nova|torre besta 2|Duas caixinhas, dois chumbadores e pronto.
Cinco Fusíveis|leque foguete 5|Cinco juntos no mesmo lugar dói cinco vezes.
Curto-Circuito|queda raio -a|Juntou o fio errado de propósito.
Poste de Alta Tensão|torre raio 1 -a > leque foguete 9 > estoura raio -a|Isso aqui não passa na vistoria.
Confeiteiro|M|arcano|4|3|dM.45|Cada cobertura faz uma coisa|hum c1=#f8d8e8 c2=#8a4a6a sk=#8a5636 hair=#3a2a5a
Três Coberturas|ciclo tinta|Uma queima, uma cura, uma prende. Ele nunca lembra a ordem. Mas tem ordem.
Calda Quente|trilha tinta -qg|Um risco comprido de caramelo no chão.
Glacê|escudo neve|Duas camadas de glacê seguram qualquer coisa.
Bolo de Três Andares|cerca tinta -p > campo tinta -g > queda tinta -j|Primeiro andar segura, o segundo enjoa e o terceiro cai.
Vinhateira|B|natureza|2|2|hB.4|Os tentáculos dela são de parreira|hum c1=#6a2a5a c2=#4a7a3a sk=#8a5a3c hair=#3a1a2a big=1.25
Parreira Brava|braco raiz 2|Nasceu na parede. E não gosta de visita.
Pisa na Uva|salta cacho -d|Pulou, e a parreira inteira bate junto.
Puxa a Rolha|alma frasco|Tirou o espírito da garrafa. Bate nele que o dono sente.
Safra do Século|estoura cacho -j > braco raiz 5|Quanto mais gente na festa, mais galho nasce.`;
R.LEVA=(R.LEVA||[]).concat([[401,T]]);
})(typeof window!=='undefined'?window:globalThis);
