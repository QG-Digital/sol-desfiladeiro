// 15.3: herois 491 a 523, a ultima leva
(function(R){'use strict';
var T=`Pimenteiro|A|fogo|3|3|dA.5|Começa ardendo pouco. No fim ninguém aguenta|hum c1=#c8281c c2=#4f9a3a sk=#c88a60 hair=#e8301c
Pimenta de Cheiro|estuda pimenta|Cada um que cai, a próxima arde mais.
Atchim|reto chama -g > estoura pimenta|Espirrou. E o espirro pegou fogo.
Asa de Galinha|rasante pimenta -q|Comeu uma tão forte que voou.
Chama a Mãe|passa m:c235 1 -qg > trilha chama -q|Ardeu demais? Ela chama alguém maior.
Enfermeira|C|luz|3|2|heal.5|Tira do próprio sangue pra dar pro outro|hum c1=#f4f8ff c2=#e83a5a sk=#8a5636 hair=#2a1c1a
Soro no Ponto|queda estrela -g|Acertou o remédio, ela também melhora.
Transfusão|cura seringa 2 > cura seringa 2|Dá o que tem. Depois vê como fica.
Silêncio, Hospital|campo sino -a|Aqui dentro ninguém grita.
Plantão Dobrado|milagre coracao > cura seringa 8|Todo mundo do mapa, ao mesmo tempo.
Banqueiro|M|sangue|1|3|dM.45|Cobra juros de quem tá em volta|hum c1=#2a2a34 c2=#8a1f2a hair=#1c1a20
Mão Aberta|leque moeda 5 -s|Cinco dedos. Quanto mais perto, mais ele pega.
Olho no Patrimônio|bomba olho 1 -g|De longe ele já viu quanto tu tem.
Penhora|vai corrente -p|Vai buscar. E traz contigo junto.
Juros Compostos|aura moeda -v > aura moeda -v > estoura caveira|Enquanto tiver alguém devendo, ele não cai.
Bocheira|M|arcano|3|3|dM.5|Espalha as bolas e depois joga todas em um|hum c1=#5a3a8a c2=#c8b8e8 hair=#f0ecff
Bola na Cancha|esferas bocha 1|Cai, fica, e espera a vez.
Arremesso|reto bocha -g|Pega o que tiver perto e joga.
Espalha a Roda|bafo bocha -ea|Abriu o jogo na marra.
Todas no Bolim|junta bocha|Cada bola que ficou na cancha vai num só.
Calceteira|M|terra|3|2|base.25|Faz a rua enquanto anda nela|hum c1=#c8742a c2=#5a5a64 sk=#a86c44 hair=#3a2418
Chuva de Paralelepípedo|rajada pedra 5|Cinco no mesmo lugar. Depois ela muda de calçada.
Levanta o Calçamento|brota pedra 1 -j|Pisou na pedra solta.
Rua Esburacada|minas tijolo 6 -g|Corre aí pra ver.
Ladeira Nova|muro tijolo 11 -e > corre pedra|Uma rua inteira de pé, e ela vai surfando em cima.
Barbeiro|S|aco|5|3|dS.45|Três cortes e o resto sai sozinho|hum c1=#f4f0e8 c2=#3a4a8a hair=#1c1a24
Navalha no Queixo|acumula lamina|De perto é mais certeiro. De longe ele pula.
Leque de Navalha|vai lamina -g|Vão em leque, voltam pro avental.
Pula a Cadeira|salta cadeira|Por cima de qualquer coisa.
Toalha Quente|oculta toalha > anel lamina 14 -s > recolhe lamina|Jogou a toalha, sumiu, e as navalhas voltam todas.
Padrinho|T|luz|1|2|hp.08|Quem ele protege, ninguém toca|hum c1=#d8a8e0 c2=#ffd23f sk=#c8906a hair=#f4d8a0 big=1.2
Benção|*3 cura estrela 4|A cada 3 abraços, todo mundo melhora.
Mão no Ombro|acode coracao|Escolheu um afilhado. O que ele faz, vale pros dois.
Brilho de Anel|bomba estrela 2 -a|Demora um segundo. E cega.
Ninguém Toca Neles|imortal coracao > escudo estrela|Dois segundos e meio de paz pra turma inteira.
Mulher-Bala|A|fogo|5|2|trg.14|Ela é o projétil|hum c1=#e8302a c2=#f4f0e8 hair=#ffd23f
Pólvora Seca|pressa bala|Os próximos segundos são só estalo.
Saiu do Canhão|salta bala -g|Derrubou alguém na queda? Sai de novo.
Bomba de Fita|marca bomba|Gruda e espera. Quanto mais baterem, maior o estouro.
Canhão Grande|reto bala -e > estoura bomba -ej|Tira qualquer um de perto dela.
Bate-Estaca|B|terra|1|2|hB.45|Fica forte com a força do outro|golem c1=#c8a01c c2=#5a5a64 eye=o big=1.35
Cabeçada de Aço|acumula martelo -g|Bateu, tirou a força de um e ficou com ela.
Terreno Aterrado|aura terra > pressa terra|No chão dele ele anda o dobro.
Estaca no Meio|muro estaca 1 -g > estoura estaca -e|Nasceu um poste onde tu ia passar.
Solo Fraco|trava martelo -dv > casca estaca t|Tira a armadura do maior e veste.
Bingueiro|P|aco|4|2|cash.25|Três cartelas, e ele escolhe qual sai|hum c1=#2a5a3a c2=#e8b030 sk=#d8a078 hair=#e8e0d8
Cartela Premiada|ciclo carta|Uma prende, uma rouba, uma congela. É só esperar a certa.
Três Pedras|leque ficha 3|Três números de uma vez.
Dado Viciado|*4 rouba dado 2|A cada 4 ataques, paga.
Bingo!|geral ficha > costas ficha|Gritou, todo mundo olhou. E ele já tá lá do outro lado.
Gambá|S|veneno|3|3|dS.45|O cheiro fica. E uma hora ele cobra|hum c1=#4a4a54 c2=#f4f4f8 sk=#8a8a94 hair=#2a2a30
Toca Aberta|oculta folha > pressa folha|Tu não viu. Mas sentiu.
Frasco Podre|campo frasco -dg|Quebrou o vidro. Ninguém quer pisar.
Hora da Conta|arranca frasco -d|Cada mordida era uma dívida. Agora é tudo junto.
Spray no Talo|rajada frasco 16 -d|Atravessa a fila toda e ele não solta o botão.
Cazumbá|E|natureza|3|3|hE.45|Quatro máscaras, quatro jeitos de brigar|hum c1=#c8442a c2=#2a8a6a sk=#8a5636 hair=#1c1416
Troca a Máscara|ciclo garra|Onça, tatu, boi e trovão. A próxima sempre é outra.
Couro de Tatu|casca casca t > regenera folha|Nessa ele só fecha os olhos e espera.
Passo de Careta|corre mascara -a|Passou raspando com a cara feia.
As Quatro Juntas|ciclo garra 4|Uma atrás da outra, sem respirar. Ninguém sabe qual é ele.
Cafeicultor|T|veneno|1|3|hT.45|Quem tá fraco ele puxa pro moinho|hum c1=#6a4a2a c2=#8a1f1f sk=#c88a60 hair=#c8b8a8 big=1.3
Saca Estourada|queda cafe -g|Cai, espalha e ninguém corre no café.
Panela no Fogo|rajada cafe 12|Não para de sair grão quente.
Vira o Saco|pilao cafe -a|Pega um, joga por cima do ombro.
Moinho|meio corrente > trava serra > estoura cafe -m|Laçou um fraco. O moinho faz o resto e os outros correm.
Zarabataneiro|A|veneno|4|3|dA.45|Segura o sopro. Quanto mais segura, mais longe|hum c1=#4a7a3a c2=#8a2a1a sk=#9a5c38 hair=#14100e
Sopro Comprido|longe virote|Encheu o peito. Sai da frente.
Veneno de Sapo|*2 terceira sapo|A cada 2 dardos uma gota. Na terceira, o corpo cobra.
Chuva de Dardo|chuva virote 8 -d|Caem juntos e o chão fica ruim.
Cipó que Pega|elo raiz 7 -p|Prende um. Quem ficar perto dele, prende também.
Topógrafo|M|arcano|2|3|dM.45|Mede, divide e risca|hum c1=#e8742a c2=#3a3a4a hair=#5a4a3a
Linha de Divisa|divide raio|Acertou, abriu em noventa graus.
Estaca de Marco|bomba estaca 2 -d|Uma agora, outra um segundo depois.
Cai o Nível|queda placa -a|Tirou a bolha do lugar.
Raio de Medição|laser raio 1 -g > laser raio 1 -g > laser raio 1|Mede de um lado ao outro. Três vezes, pra conferir.
Loira do Banheiro|M|sombra|4|3|dM.4|Não fala três vezes|hum c1=#f4f4f8 c2=#3a3a4a sk=#d8e0e4 hair=#f0e0a0
Descarga|longe fumaca|Sai devagar. Depois vem de uma vez.
Algodão no Nariz|casca fumaca c > estoura fumaca -m|Chega perto pra ver.
Pia Entupida|campo bolha -g|O chão do banheiro alagou.
Bate Três Vezes|persegue fumaca -m > costas espelho|Bateu na porta uma. Duas. Na terceira ela já tá contigo.
Demolidora|E|aco|3|2|boss.3|Atravessa a parede e depois tu|hum c1=#e85a8a c2=#3a3a4a sk=#c8906a hair=#e85a8a
Marreta Carregada|parede luva -d|Segurou o soco até a mão brilhar.
Três na Viga|*2 terceira martelo -d|A cada 2 socos uma rachadura. Na terceira, cai.
Entulho pra Trás|cartucho tijolo|O soco é em um. O estilhaço é em todos.
Tá no Cronograma|persegue luva -j > golpe luva -a|Marcou o prédio. Ninguém segura a obra.
Encosto|S|sombra|4|3|dS.45|Cai um deles, ele levanta no lugar|hum c1=#3a5a5a c2=#8affd0 sk=#a8c8c0 hair=#e8f4f0
Espada Emprestada|golpe espada -v|Era de outro. Tudo nele era de outro.
Fica Aqui Comigo|longe fumaca -a|Quanto mais tu pensa, mais ele pesa.
Névoa nos Cantos|neblina fumaca > pressa fumaca|Encostou na parede, sumiu nela.
Coroa Roubada|veste coroa > executa espada 3|Entra em quem caiu e vai direto em quem tá pra cair.
Inventora|M|raio|2|3|cdr.14|Cada invenção vem com uma melhoria|hum c1=#4a3a6a c2=#e8a01c sk=#8a5636 hair=#2a1c34
Troca de Energia|reto orbe > casca raio r|Tirou de ti, botou nela.
Campo de Força|suga ima -a|Tudo fica mais pesado aí dentro.
Raio de Solda|trilha raio -q|Passa uma vez. Depois o chão estoura sozinho.
Máquina do Tempo Ruim|persegue redemoinho -g > campo raio -a > missil raio|Ligou e não sabe desligar. Ela te segue.
Pernilongo|M|sangue|4|2|dM.35|Cada picada é dele, não tua|hum c1=#5a1f2a c2=#2a2a34 sk=#d8b8b0 hair=#e8e0e8
Picada|acumula ferrao -v|A terceira é sempre a mais funda.
Poça de Sangue|poca gota|Virou mancha no chão. Não adianta pisar.
Zumbido|anel gota 9 -g|Gasta um pouco do dele pra gastar muito do teu.
Epidemia|bomba gota 6 -d > cura gota 1|Seis picados. Um segundo depois, todos sentem, e ele sara.
Para-Raios|B|raio|2|3|hB.4|O raio cai nele primeiro|golem c1=#4a5a7a c2=#ffe23a eye=b big=1.35
Corre e Aterra|salta raio -a|Encostou, descarregou.
Mordida de Alicate|acumula chave -v|Na segunda vez no mesmo lugar, ele se recarrega.
Raio no Meu Pé|queda raio > casca raio r|Caiu perto dele? Era de propósito.
Tempestade Chamada|gigante raio > salta raio -ga > pressa raio|Pula de dentro da nuvem. As luzes da rua apagam.
Bailarino|S|vento|4|2|dS.4|Esse aí que tu acertou era a fantasia|hum c1=#2a2a3a c2=#e8c83a sk=#8a5636 hair=#1c1416
Grand Battement|prata bengala -d|Uma perna só. E a guarda foi embora.
Troca de Luz|oculta fumaca > clona m:c512 1|Apaga, acende, e tem dois.
Três em Cena|quica sandalia 3|Ele e mais dois, cada um no seu.
Pirueta sem Fim|gira bengala -j > gira bengala -j|Duas vezes. A plateia não decidiu quem olhar.
Bordadeira|A|vento|4|3|dA.45|Larga agulha no caminho e puxa tudo de volta|hum c1=#e85a8a c2=#5a2a6a sk=#a86c44 hair=#c84a8a
Duas Linhas|penas agulha 2|Uma atrás da outra, e as duas ficam no chão.
Ponto Cheio|pressa novelo > anima agulha|A mão acelera e o par dela também.
Puxa o Fio|recolhe agulha -p|Tá no meio do bordado? Não tá mais.
Chuva de Agulha|poleiro pena > penas agulha 9 > recolhe agulha|Sobe, ninguém alcança, e desce costurando.
Meteorologista|M|raio|2|3|trg.18|Acerta de onde ninguém vê ele|hum c1=#3a6ab8 c2=#e8eef4 hair=#8a8a94
Frente Fria|longe raio|Carrega, mira e atravessa a fase.
Setenta por Cento de Chance|queda raio -g|No meio dói mais. Ele avisou.
Aviso Amarelo|reto orbe -a|Quanto mais longe, mais tempo parado.
Previsão pra Hoje|bomba raio 3 -a > bomba raio 3 -a > bomba raio 3 -a|Três pancadas com trovoada. Essa ele acertou.
Varredor|L|vento|3|2|dL.5|Uma, duas, e a terceira levanta a poeira|hum c1=#f27a1c c2=#3a6a3a sk=#7a4a30 hair=#1c1416
Três Vassouradas|tres vassoura|A terceira sempre joga pro alto.
Varre Comprido|reto vassoura -d|De uma ponta à outra da calçada.
Ladeira a Pé|agarra vassoura -g|Ele sobe o morro todo dia. Tu não.
Limpa a Praça|gira vassoura -e > arena cesto|Varreu todo mundo pra fora. Ficou um.
Médium|E|arcano|4|3|crit.1|O corpo fica, o espírito vai lá resolver|hum c1=#2a3a5a c2=#e84a5a sk=#d8b098 hair=#2a2a34
Uma de Cada Lado|tres espada|Uma é desse mundo. A outra não.
Roda no Meio|golpe lamina > casca fumaca c|Quanto mais gente na mesa, mais firme ele fica.
Sai do Corpo|sombra fumaca > vaivem fumaca|Vai, faz, e volta correndo pro corpo.
Ele Falou Comigo|pisca espada > reto espada -j > golpe espada -x|Apareceu atrás da fila inteira e puxou todo mundo junto.
Formigueiro|B|terra|2|2|summ.4|Um só? Não. São mil|hum c1=#8a3a22 c2=#5a2a1a sk=#8a3a22 hair=#2a100a big=1.25
Tira um Pedaço|acumula formiga -v|Uma mordida dele, um pedaço teu.
Cerca de Terra|cerca terra|Fechou um montinho em volta de ti.
Cheiro de Doce|bafo terra -gd|Marcou. Agora o formigueiro inteiro sabe.
Sai a Rainha|parrudo m:c76 1 > mascote formiga 5|Ela sai. E ninguém briga com a mãe deles.
Miçangueira|A|luz|4|3|dA.4|As contas pegam um e respingam em todos|hum c1=#5a2a7a c2=#ffd23f sk=#a86c44 hair=#1c1a2a
Colar que Gira|*2 quica conta 3|A cada 2 ataques as contas pulam pros vizinhos.
Conta Solta|vai conta -g|Rola, para e continua rodando.
Passo Leve|pressa conta > rolinho conta|O corpo dela nem encosta em ti.
Mil Contas|dobra conta > laser raio 2 > rajada conta 12|Arrebentou o fio. Cada uma delas acende.
Alferes|L|luz|2|3|dL.45|Quanto mais briga, menos cai|hum c1=#f4f0e8 c2=#8a1f2a sk=#8a5636 hair=#2a1c16
Dois Cortes|leque lanca 2 -v > golpe lanca -j|O segundo joga pro alto.
Puxa a Linha|onda lanca 3 -x|Estica o braço e traz a tropa deles inteira.
Avanço Dourado|salta estrela > gira lanca|Cai no meio e abre a roda.
Cai de Pé|ovo estrela > queda lanca -v|Sobe, desce com a lança. Se derrubarem, ele levanta.
Ciclista|A|raio|6|2|aspd.16|Pedala tão rápido que solta faísca|hum c1=#c8ff3a c2=#2a2a34 sk=#a86c44 hair=#3ae0c8
Sete Raios|rajada raio 7|Sete, tão juntos que parece um.
Bateria no Quadro|*dor pressa raio|Apanhou, carregou.
Sobe no Muro|rasante roda|Parede também é ciclovia.
Curto Geral|estoura raio > elo raio 8 > elo raio 8|Um fio em cada um e ela passando no meio.
Pipoqueira|P|fogo|3|2|dP.5|Estoura pra todo lado|hum c1=#e8302a c2=#fff6e0 hair=#f4d8a0
Pipoca que Quica|quica pipoca 3|Quicou, quicou, estourou na tua mão.
Tampa Pesada|estoura panela -e|Empurra todo mundo. Até ela.
Milho no Chão|minas pipoca 9 -g|Não pisa. Falei.
Panelão|missil panela -q|Cai do céu e é do tamanho da praça.
Amarelinha|M|arcano|6|3|dM.4|Joga a pedrinha, pula e volta|hum c1=#ff8ac8 c2=#5ac8f0 hair=#ffb84a
Pedrinha Dá a Volta|longe pedra|Vai pra trás primeiro. Aí vem com tudo.
Achou no Chão|sorte estrela|Cada hora ela acha uma coisa diferente.
Bolha do Cochilo|sono bolha|Pisou, bocejou, dormiu.
Céu|troca estrela > pisca estrela > sono bolha|Pula até o céu e volta antes de tu entender.
Comigo-Ninguém-Pode|P|natureza|1|3|dP.45|Onde ela pisa, nasce planta brava|plant c1=#3a8a3a c2=#f4f8d8
Espinho de Vaso|brota espinho 2|Abre de um lado e do outro.
Semente Brava|torre semente 2 -s|Plantou, regou com raiva, cresceu.
Raiz no Pé|onda raiz 3 -p|Passa por todo mundo e não solta.
Jardim Furioso|suga raiz > braco raiz 5 -j|Fecha o nó, joga pro alto e as plantas enlouquecem.`;
R.LEVA=(R.LEVA||[]).concat([[491,T]]);
})(typeof window!=='undefined'?window:globalThis);
