// 15.1: herois 431 a 460
(function(R){'use strict';
var T=`Apicultor|C|natureza|1|2|heal.35|A urso de mel luta do lado dele|hum c1=#f4ecd0 c2=#e8a82a sk=#c8906a hair=#5a3a22
Cipó Doce|agarra raiz -p|Prende de longe e a turma vai pelo cipó.
Moita Alta|neblina folha|Nasceu mato onde não tinha. Dá pra se esconder.
Casca de Cera|escudo favo > estoura abelha -g|Segura a pancada e depois solta as abelhas.
Dona Ursa|parrudo m:c85 1 > cura favo 4|Ela gosta de mel. E não gosta de quem mexe com ele.
Catavento|C|vento|5|2|usp.16|Segura o redemoinho até a hora certa|hum c1=#bfe8f4 c2=#f4f0e8 hair=#f4f4ff
Redemoinho de Papel|onda redemoinho 2 -j|Gira, gira, e quando solta leva a fila.
Brisa Chata|segue pena 1 -g|Um ventinho de lado que não deixa andar.
Olho do Vento|escudo redemoinho > anima pena|No meio do vento é calmo. E a turma bate melhor.
Vira o Tempo|estoura redemoinho -e > milagre redemoinho|Joga todo mundo pra longe e quem ficou respira.
Porta-Bandeira|E|luz|3|2|dmg.07|Finca o mastro e vai até ele|hum c1=#e8b030 c2=#8a1f3a sk=#8a5636 hair=#1c1416
Abre-Alas|reto lanca -d|A ponta passa por todo mundo. A guarda deles fica pra trás.
Finca o Mastro|campo bandeira > agarra bandeira -j|O mastro caiu ali. Ela vai junto e quem tá no meio voa.
Passo da Porta|aura bandeira -g|Gira com a bandeira aberta e ninguém chega.
Roda da Escola|salta bandeira > cerca estaca -p|Pula no meio e fecha a roda. Ninguém desfila sem ela deixar.
Encanador|A|agua|3|3|cdr.1|De perto é chave, de longe é pressão|hum c1=#2f6ab0 c2=#c8322a sk=#d8a078 hair=#3a2418
Jato no Cano|longe gota|Passou pelo cano, saiu dobrado.
Chave de Grifo|parede chave -e|Encaixa, torce e manda embora.
Registro Aberto|pressa gota|Abriu o registro e a turma toda corre.
Troca de Ferramenta|forma chave > estoura gota -j > golpe chave -d|Guarda o cano, pega a chave. Agora é de perto.
Pedreiro|T|terra|1|2|hT.35|Bate de colher, e no fim larga o capacete|hum c1=#c8622a c2=#8a8a94 sk=#6a4228 hair=#1a1210
Duas Colheradas|*3 racha tijolo 2 -x|A cada 3 batidas o chão puxa todo mundo.
Empurra a Laje|apara tijolo > corre tijolo -ae|Segura a laje na mão. Depois empurra.
Sobe no Andaime|acode tijolo|Corre pro colega e os dois ficam atrás do muro.
Tirou o Capacete|parede tijolo -a > furia tijolo -v|Joga o sujeito pela parede e vai atrás sem proteção nenhuma.
Vaga-Lume|A|luz|5|3|dA.45|Três luzes em alguém e ele sabe pra onde ir|hum c1=#2a2a4a c2=#c8ff3a sk=#c88a60 hair=#3a2a5a
Piscou Três Vezes|*2 terceira lampada|A cada 2 ataques acende uma luz. Na terceira, estoura.
Enxame de Luz|segue lampada 6|Seis luzinhas. Se tu tá sozinho, são seis em ti.
Faísca Longa|longe lampada -a|Uma luz só, lá do outro lado da mata.
Achei Você|costas lampada > leque lampada 9|Viu a marca no escuro, já tá lá.
Dardista|A|sombra|4|3|boss.35|Cada dardo fica. Uma hora ela puxa todos|hum c1=#3a5a7a c2=#1c2434 hair=#8ac8e8
Mosca no Alvo|longe lanca|Se derrubar o primeiro, conta outra história.
Puxa Tudo|arranca lanca -g|Dez dardos entraram um por um. Saem juntos.
Alvo que Anda|torre placa 1|Deixou um alvo de sentinela. Ele também joga.
Parceria de Bar|acode placa > onda placa 4 -j|Chama o parceiro de volta e os dois entram juntos.
Violeira|C|som|3|3|dM.3|Repete o refrão e a próxima sai em dobro|hum c1=#2f8a6a c2=#e8b030 sk=#8a5636 hair=#1c1416 alaude:n
Ponteado|reto nota -g|A moda vai reta e quem ouve amolece.
Corda Amarrada|amarra corrente|Se não correr em dois segundos, fica na roda.
Cantiga de Estrada|escudo nota > pressa nota|A turma anda mais leve com viola.
Refrão em Dobro|dobra nota > reto nota -a > milagre nota|Canta de novo, mais alto, e todo mundo junto.
Sineiro|M|sombra|1|3|dM.5|Três badaladas e o mapa inteiro ouve|hum c1=#2a2a34 c2=#8a7ad0 sk=#b8b0a8 hair=#d8d4e0
Badalada|bomba sino 1|Uma, no lugar certo. Sozinho dói o dobro.
Parede de Silêncio|muro lapide 4 -d|Passou por ela, perdeu a proteção.
Nem Morto Ele Para|*morre estoura sino > chuva sino 6|Caiu, e o sino continua tocando.
Última Missa|geral sino|Três segundos puxando a corda. Não tem onde se esconder.
Ilusionista|M|arcano|5|3|dM.4|Cada passo no nada dói mais que o anterior|hum c1=#4a2a7a c2=#1c1c2a hair=#2a2434
Bolinha que Some|casca carta c > reto orbe -g|O truque segura a magia dos outros.
Lâmina de Mentira|*3 acumula espada|A cada 3 golpes, um que era de verdade.
Lenço Infinito|bafo faixa -g|Não para de sair lenço dessa manga.
Passo no Nada|pisca fumaca > pisca fumaca > pisca fumaca|Tava aqui. Agora ali. E agora atrás de ti.
Guardiã do Ipê|C|luz|3|3|hp.08|Quem ela cobre não cai|hum c1=#ffd23f c2=#f4f0e8 sk=#a86c44 hair=#ffe27a
Galho Aceso|reto folha -d|O galho estoura no primeiro e solta pétala nos outros.
Seiva Boa|cura petala 4 > pressa petala|Passa a mão no tronco e quem tá ferido levanta.
Flor que Queima|*3 segue petala 2 -q|A cada 3 ataques, duas pétalas acesas.
Ninguém Corta Aqui|imortal petala > chuva espada 9|A copa cobre a turma e as folhas caem em pé.
Grafiteiro|S|sombra|6|3|dS.45|Passa por dentro do muro e de gente|hum c1=#2a2a34 c2=#e8302a hair=#3ae0ff
Passada de Spray|corre foice > gira foice|Desliza, gira e já assinou.
Parede Inteira|onda tinta 4 -j|O mural levanta do chão.
Pela Parede|regenera tinta > pisca tinta|Muro é porta pra quem tem spray.
Assinatura por Dentro|possui tinta|Entra no cara e sai deixando a assinatura.
Poraquê|M|raio|6|2|dM.4|Encostou três vezes, apagou|hum c1=#3a4a5a c2=#ffe23a sk=#5a7a6a hair=#ffe23a
Descarga Fina|reto raio|Um fio de luz na água escura.
Três Choques|*2 terceira raio -a|Todo toque conta. No terceiro, o corpo desliga.
Nado de Raio|corre raio > pressa raio|Vira só o clarão.
Represa Viva|suga raio -a > estoura raio -a > anel raio 10|Caiu na água dele, aprendeu a nadar tarde.
Suçuarana|S|natureza|5|3|dS.45|Espera tu ficar sozinho|hum c1=#c88a4a c2=#3a2a1e sk=#c88a4a hair=#a86a34
Longe do Bando|sozinho garra -s|Tá com a turma? Arranha. Tá sozinho? Acabou.
Espinho de Mandacaru|leque espinho 3 -g|Três de uma vez, e lambe a ferida.
Salto de Pedra|salta pata|Derrubou com ele, pula de novo.
Pelo de Capim|oculta folha > sozinho garra > oculta folha > sozinho garra|Some no capim. Ataca. Some de novo.
Peão de Rodeio|E|terra|4|2|hE.4|Se o boi cair, ele continua a pé|hum c1=#c8a03a c2=#8a4a2a sk=#c8906a hair=#8a5a2a
Laço no Chifre|colo corrente -s|Laçou, puxou, derrubou.
Oito Segundos|rajada lasca 4|Quatro seguidas, e a quarta vale a fivela.
Montado no Boi|forma chifre|Subiu. Agora são dois pra derrubar.
Porteira Aberta|carga cavalo 5 -e > trator chifre -j|Abriu a porteira e a boiada inteira foi junto.
Limoeiro|M|veneno|2|2|dM.45|Cai e ainda espirra em todo mundo|hum c1=#8ad83a c2=#4a7a2a sk=#a8d85a hair=#4a8a2a
Espirro Azedo|reto limao -d|Pegou no olho, acabou a armadura.
Galho Comprido|anima limao > rajada limao 6|Por uns segundos ele alcança tudo.
Ainda Espirra|*morre estoura limao -d > trilha limao -g|Caiu, mas quem tava perto vai lembrar.
Chuva Azeda|chuva limao 9 -d > chuva limao 7 -d|Quanto mais machucado tu tá, mais arde.
Dona do Espelho|M|arcano|5|3|dM.45|Qual das duas tu acertou?|hum c1=#2a5a8a c2=#e8b030 hair=#2a2a4a
Reflexo que Marca|terceira espelho|Olhou uma vez, marcou. Olhou de novo, quebrou.
Vai e Volta|vaivem espelho|Ela vai. O reflexo fica. Depois trocam.
Corrente de Prata|elo corrente 2 -p|Demora um segundo pra perceber que tá preso.
Espelho Quebrado|duble m:c447 1 > denovo espelho > denovo espelho|Sete anos de azar, tudo em ti.
Salva-Vidas|T|agua|2|2|hT.35|Se jogou na água, ela puxa|hum c1=#f2a01c c2=#e8302a sk=#b87848 hair=#ffe08a
Apito na Cara|golpe sino -a|Ouviu o apito? Era pra ter saído.
Boia no Peito|escudao argola > estoura argola|Segura a onda no peito e depois devolve.
Nado de Resgate|agarra argola -p|A boia chega primeiro, ela chega em seguida.
Bandeira Vermelha|queda sol -ag|Hoje ninguém entra no mar.
Contadora de Causos|M|arcano|4|3|cdr.1|Conta a história e todo mundo dorme|hum c1=#c84a6a c2=#4a7a5a sk=#8a5636 hair=#d8d0c8
Roda na Calçada|gira livro -q|Conta andando em volta da fogueira.
Bem no Fim da História|queda livro|Quem ficou até o fim sentiu mais.
Causo que Rola|rola livro -g|A história vai rolando até achar quem escute.
Era Uma Vez|sono livro > queda livro|Três palavras e a turma inteira deles cochila.
Patinadora|M|gelo|5|3|dM.4|Desliza e volta pra onde a marca parar|hum c1=#8ad0f4 c2=#3a4a8a hair=#e8f4ff
Lasca do Salto|reto gelo -g|Quebra no primeiro e espalha nos de trás.
Giro Parado|gira gelo -p|No centro do giro, o chão congela.
Linha no Gelo|pisca gelo|Risca a pista e aparece na ponta do risco.
Pista Fechada|trava gelo > campo neve -g > estoura gelo -a|Congela um no meio e a pista vira armadilha.
Acendedor de Lampiões|A|fogo|4|3|aspd.12|Queima a própria chama pra andar mais|hum c1=#3a3a5a c2=#ffb02a hair=#8a6a4a
Pavio Curto|leque estaca 4 -q > arranca estaca|Finca os pavios. Depois risca o fósforo.
Chama Própria|furia fogueira|Dói nele também. Mas ele recupera batendo.
Beco Escuro|pisca fumaca > corre chama -q|Some num poste e acende no outro.
Apaga a Rua|cerca grade -p > executa lampada 3|Prendeu no escuro. Quem tava fraco, apagou.
Sapateador|A|som|5|3|dA.45|Dois toques a cada passo|hum c1=#1c1c26 c2=#e8e4ee sk=#6a4230 hair=#1a1416
Toque Duplo|*2 reto nota|A cada 2 ataques o pé bate de novo.
Linha do Salão|laser nota|Aponta o pé e risca o salão inteiro.
Passinho|rolinho sandalia|Desliza, e o próximo toque já saiu.
Solo Final|rajada nota 18|Dezoito batidas andando de costas. Sem errar uma.
Hipnotizador|P|arcano|2|3|summ.35|Olha aqui, ó. Agora não consegue sair|hum c1=#5a2a7a c2=#1c1c2a sk=#d8c8c0 hair=#1c1a24
Corredor do Sono|muro espelho 2 -a|Duas portas se abrem e quem tá no meio se cala.
Ideia Fixa|elo cerebro 4 -v|Entrou na cabeça de um. Ele cai, passa pro outro.
Plateia Obediente|mascote mao 3|Três mãozinhas que fazem o que ele manda.
Dorme Agora|trava relogio > campo relogio -g|O relógio balança. Ele não larga. Nem tu.
Seringueiro|T|natureza|1|2|regen.02|As mudas correm atrás de quem chega|hum c1=#5a7a4a c2=#8a5a34 sk=#8a5636 hair=#2a2a1c
Tapa de Galho|onda tronco 2 -e|Um galho só já empurra a fila.
Muda que Corre|minas semente 4 -g|Plantou quatro. Elas têm perninha.
Enrosca a Raiz|agarra raiz -p|Vira raiz, some no chão e prende na outra ponta.
A Mata Anda|onda raiz 7 -p > onda raiz 7 -p|Uma muralha de raiz atravessando a fase.
Vidraceira|M|luz|4|3|dM.45|O que tu joga, o vidro devolve|hum c1=#f4f0ff c2=#ffb02a sk=#6a4230 hair=#f4f0e8
Chuva de Caco|chuva vidro 7 -s|Sete caquinhos no mesmo lugar.
Vidro Temperado|apara vidro > escudo vidro|Bateu, voltou. E a turma fica atrás do vidro.
Bolha de Forno|cerca orbe -p|No meio prende. Na beirada queima.
Vitral|geral vidro -d|Cada um que ela tocou quebra na mesma hora.
Festeiro Junino|C|fogo|4|2|heal.35|Deixa a turma batendo de mais longe|hum c1=#c8622a c2=#3a6ad0 sk=#c8906a hair=#8a3a1e
Bola de Fogueira|chute bola -q > estoura fogueira -q|Chuta a brasa e ela quica lá no meio.
Fogueira Mansa|campo fogueira -c|Perto dela quem é da festa melhora.
Abraço Quentinho|escudo coracao > pressa coracao|Um abraço vale um escudo.
Viva São João|milagre fogueira > anima fogueira|Solta o balão e a turma levanta de uma vez.
Frevista|A|vento|6|2|dA.45|O tiro passa por um e pega no outro|hum c1=#ffd23f c2=#e8302a sk=#8a5636 hair=#c8322a
Dobradiça|quica bala 2 -s|Bate num e o segundo sente mais.
Ferve|pressa leque > anima leque|O frevo esquentou e ninguém mais anda devagar.
Chuva de Sombrinha|campo leque -g|Cem sombrinhas caindo no mesmo lugar.
Passo da Tesoura|rajada bala 22|Abre, fecha, abre, fecha, e não para de sair.
Juiz de Ringue|B|aco|1|3|hB.4|Chama um pro ringue e fecha a corda|hum c1=#f4f4f8 c2=#1c1c26 sk=#8a5636 hair=#1a1416 big=1.3
Falta Grave|golpe martelo|Sozinho no meio do golpe, dói em dobro.
Armário de Ferro|casca grade e|Tudo que bateu nele virou parede.
Vem Cá|onda mao 2 -x|A mão dele é do tamanho da tua ficha.
Um Contra Um|arena grade > trava martelo|Fecha o ringue. Conta até dez. Ninguém entra.
Tecelã|M|sombra|2|3|dM.4|Fio preto prende, pano preto protege|hum c1=#2a1a3a c2=#8a5ac8 hair=#1c1626
Fio Escuro|reto novelo -p|Prende o primeiro. E demora pra soltar.
Trama Podre|campo teia -d|O tapete machuca mais quem já tá ferido.
Manto|escudo teia|Por cima do manto nenhuma praga passa.
Todos no Tear|amarra novelo -g|Um fio em cada um. Quem não correr, fica.
Pastora de Cabras|S|terra|5|2|summ.35|O rebanho vai na frente|hum c1=#e8dcc0 c2=#8a5a34 sk=#8a5636 hair=#2a1c16
Duas Pedradas|leque pedra 2 -s > leque pedra 2 -v|A segunda dói mais em quem já sangra.
Chama o Rebanho|oculta pata > mascote chifre 4|Assobiou. Elas vêm.
Pula a Cerca|salta pata -s > gira pata|Cai no meio e as cabras junto.
A Serra Inteira|carga chifre 7 > costas chifre|Escolhe um, e o morro todo desce em cima.`;
R.LEVA=(R.LEVA||[]).concat([[431,T]]);
})(typeof window!=='undefined'?window:globalThis);
