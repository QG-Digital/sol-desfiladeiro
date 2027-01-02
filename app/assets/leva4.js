// 15.2: herois 461 a 490
(function(R){'use strict';
var T=`Lavadeira|C|agua|2|2|heal.35|A água dela cura um e derruba o outro|hum c1=#5ac8e0 c2=#f4f0e8 sk=#8a5636 hair=#2a1c16
Bolha de Sabão|bomba bolha 1 -a|Entrou na bolha, só sai quando estourar.
Balde que Pula|mare balde 3|Molha um inimigo, cura um amigo, e vai de novo.
Espuma no Pé|escudo bolha > pressa bolha|Todo golpe da turma sai escorregando.
Enchente do Rio|onda onda 9 -j|O rio subiu. Da cerca até a outra cerca.
Atriz|M|natureza|4|3|dM.4|Ninguém sabe qual das duas é ela|hum c1=#d84a8a c2=#4ab87a hair=#4ae0a8
Cena de Abertura|brota petala -g|Uma flor, depois outra, depois outra no mesmo lugar.
Dublê|clona m:c462 2|Uma faz a cena, a outra faz o serviço.
Rolo de Figurino|rola faixa -p|Quanto mais gente pega, mais aperta.
Cai o Pano|oculta mascara > poleiro petala > estoura petala -a|Some da cena, pula no palco e o teatro vem abaixo.
Guará|A|natureza|5|3|dA.4|De longe é lança, de perto é bicho|hum c1=#c8622a c2=#2a1c16 sk=#a86c44 hair=#c8622a
Lança de Longe|longe lanca|Quanto mais longe, mais fundo.
Armadilha no Trilho|minas dente 3 -d|Pisou? Agora ela sabe onde tu tá.
Mordida no Mato|pisca pata -s > cura folha 3|Pula, morde e volta pra lamber a turma.
Solta o Bicho|forma garra > sozinho garra -s > costas garra|A lança cai. O que pega ela não tem mais mão.
Ginasta|S|agua|6|2|usp.15|Nada encosta nela enquanto a fita roda|hum c1=#3a8ae0 c2=#ff8ac8 hair=#5ae0ff
Fita Reta|reto faixa > anima faixa|A fita estala e o próximo golpe pega em roda.
Salto Leve|neblina bolha|Dentro da fita, golpe nenhum acerta.
Passada no Tatame|corre faixa|Uma, duas, atravessou a fila.
Nota Dez|gira faixa > estoura faixa -x|Gira, gira, e puxa o ginásio inteiro pro meio.
Bicho-Papão|S|sombra|4|3|dS.5|Apaga a luz e escolhe um|hum c1=#1c1a2a c2=#2a2440 sk=#3a3454 hair=#14121c
Rastro de Escuro|trilha fumaca -d|Deixa um caminho preto e corre em cima dele.
Coberta|apara travesseiro|Bateu na coberta, não passou.
Mão Debaixo da Cama|encanto mao -m|Segurou teu pé. E tu sentiu.
Apagou a Luz|noite olho -m > costas garra -s|Ficou escuro em todo lugar. Ele já tá atrás.
Escaravelho|T|terra|1|2|hT.4|A bola cresce até ninguém segurar|beetle c1=#2a4a6a c2=#e8b030
Bola de Terra|bolao terra -j|Começa do tamanho dele. Termina do tamanho da rua.
Come o que Acha|come mordida|Engoliu, sarou, cresceu.
Chuva de Torrão|rajada pedra 9 -g|Nove torrões, e quem levou três não anda.
O Mundo nas Costas|tempo terra > bolao terra -j > estoura terra -g|Para tudo. Empurra tudo. Solta tudo.
Cortador de Cana|E|natureza|3|2|dE.4|Quanto mais machucado, mais rápido corta|hum c1=#d8c89a c2=#3a5a7a sk=#7a4a30 hair=#2a1c16
Facão no Ar|apanha cutelo 1 -g|Jogou, correu, pegou, jogou de novo.
Suor no Olho|*dor anima foice|Apanhou? Agora ele corta o dobro.
Golpe no Talo|acumula cutelo|Esse dói até em quem bate.
Ninguém Para a Safra|imortal foice -u > furia cutelo -v|Nem cerca, nem laço, nem susto. Ele só vai.
Bilboquê|M|aco|3|3|dM.45|Ela não bate. A bola bate|hum c1=#c8a03a c2=#8a3a4a hair=#e8c8a0
Vai, Bola|manda bola|A bola vai cortando e fica onde parou.
Dissonância|bate bola -g|O golpe sai da bola. Quem olhou pra ela olhou pro lugar errado.
Volta Pra Mim|escudo bola > manda bola|Roda em volta da turma e sai de novo.
Encaixou!|manda bola > bate bola -j|Puxa o cordão e todo mundo é puxado junto.
Carpinteiro|T|terra|1|2|thp.2|Trabalha no meio da briga|hum c1=#8a5a34 c2=#3a4a5a sk=#c88a60 hair=#c8622a big=1.3
Racha de Lenha|racha tronco 1 -g > brota estaca 2|Racha o chão e deixa um toco no fim.
Maçarico no Cupim|bafo chama -dq|Queimou o verniz, ficou frágil.
Obra Sem Parar|forja martelo > casca placa t|Conserta a torre apanhando.
Carneiro de Madeira|passa m:c159 1 -j > passa m:c159 1 -j|O primeiro passa. O segundo ele devolve com a testa.
Paraquedista|L|vento|3|3|boss.3|Cai do céu com a lança na frente|hum c1=#5a7a3a c2=#c8322a sk=#c88a60 hair=#3a2418
Lança Carregada|longe lanca|Segurou mais, foi mais longe.
Pulo no Peito|salta escudo -a|Cai com o escudo na tua cara.
Atrás do Escudo|escudao escudo > leque lanca 5|Nada entra pela frente. E a lança não para.
Abre o Paraquedas|rasante lanca > queda lanca -ag|Sumiu no alto. Olha pra cima.
Leiloeira|T|aco|2|2|cash.25|Dou-lhe uma, dou-lhe duas|hum c1=#4a2a6a c2=#e8b030 hair=#e8c0d8
Dou-lhe Uma|racha martelo 1 -g > estoura martelo|Bate e o chão repete a batida.
Lance Recusado|apara placa|Ninguém sobe no palco dela.
Encosta na Parede|parede martelo -a|Empurrou até achar parede. Achou.
Vendido!|onda martelo 7 -ej > bafo martelo -j|A martelada manda a fila inteira pra outra cidade.
Geóloga|E|terra|5|3|dE.5|Pega o que tem no chão e usa|hum c1=#e8dcc0 c2=#4a8a7a sk=#8a5636 hair=#f4f0e8
Três Amostras|ciclo cristal|Pedra, água ou mato. Cada uma faz uma coisa.
Terreno Fértil|cura pedra 2 > anima pedra|Ela conhece esse chão. E o chão conhece ela.
Passo na Fenda|agarra pedra|Um passo e já tá em cima de ti.
O Paredão|onda pedra 6 -e > estoura pedra -a|Se tem parede perto, tu vai conhecer ela.
Skatista|A|vento|6|2|usp.14|O pombo marca, ela passa voando|hum c1=#3a3a4a c2=#5ad0c8 sk=#c88a60 hair=#5ad0c8
Pombo na Cara|reto corvo -m|Ninguém acerta tiro com um pombo na cara.
Olho de Cima|*3 prata corvo|A cada 3 ataques o pombo escolhe um.
Ollie no Peito|parede sandalia -g|Encosta, pisa em ti e pula pra trás.
Ladeira Abaixo|corre roda > passa corvo 3 -d > corre roda|Ela por baixo, os pombos por cima.
Forrozeiro|C|som|5|2|usp.14|Puxa um por um pra dança|hum c1=#c83a3a c2=#e8c84a sk=#8a5636 hair=#1c1416
Triângulo|reto sino -c|Fere o primeiro e cura quem tá do lado.
Entrada no Salão|poleiro sandalia -j|Ninguém entrou no salão desse jeito.
Troca de Par|acode coracao|Num passo ele já tá com outro, e o outro tá com escudo.
Rala-Coxa|corre coracao > encanto coracao 4|Passa encostando, e cada um que encostou vem junto.
Bolichista|T|terra|2|2|hT.4|Ele é a bola|hum c1=#3a6ad8 c2=#e8302a sk=#d8a078 hair=#8a5a2a big=1.25
Strike|trator bola -j|Enrolou, rolou, derrubou.
Bola Pesada|casca bola e > provoca bola|Bater nele dói em quem bate.
Chama pro Jogo|provoca sandalia|Duvido. E todo mundo duvidou.
Dez Pinos|salta bola > estoura bola -g > estoura bola -g|O chão treme três vezes, cada uma mais forte.
Minhocuçu|B|terra|2|2|hB.4|Tá embaixo de ti agora|snake c1=#d8877a c2=#e8b0a0 eye=x big=1.3
Três Cabeçadas|rajada terra 3|Três, sem respirar.
Escuta o Chão|oculta terra > brota dente 1 -j|Some na terra e sobe debaixo do teu pé.
Dois Buracos|trilho terra|Abre um aqui e outro lá. A turma toda usa.
Veio Te Buscar|persegue terra > come mordida|Marcou. Não adianta correr, ela vem por baixo.
Dona do Ferro-Velho|T|aco|3|3|tdmg.15|Todo ferro obedece ela|hum c1=#8a5a3a c2=#5a6a7a sk=#a86c44 hair=#3a3a48
Lança de Sucata|reto lanca -a|O escudo também é de lata. Quebra igual.
Desce do Trator|salta roda -j > casca placa e|Pula, e a lataria vira armadura.
Fio Esticado|elo corrente 3 -a|Liga ela num amigo, e quem tá no meio leva.
Ímã de Guindaste|aura ima -x > suga ima -x|Liga o ímã e anda. Vem tudo junto.
Serralheiro|E|fogo|3|2|hE.4|Cada corte enche ele de raiva e de vida|hum c1=#5a5a6a c2=#c8622a sk=#8a5636 hair=#1c1416
Corta Tudo em Roda|gira foice -v|Mais gente em volta, mais ele se cura.
Solda o Queixo|golpe luva -a|Dois golpes, um atrás do outro.
Passa Cortando|corre lamina > corre lamina -d|Vai. E se acertou, vai de novo.
Portão de Ferro|gigante grade > aura chama -q > furia foice|Cresce do tamanho do portão. E o portão tá quente.
Jagunço|S|natureza|4|3|dS.45|Sai do mato com a faca na mão|hum c1=#8a6a3a c2=#3a4a2a sk=#8a5636 hair=#f4f0e8
Facão Brabo|acumula cutelo|O segundo golpe sai mais forte que o primeiro.
Grito de Guerra|*dor cura dente 1 > estoura dente|Apanhou, gritou, sarou.
Boleadeira|reto corrente -p|Três pedras, uma corda e ninguém mais corre.
Tocaia|oculta folha > costas cutelo -d|Ele já te viu faz tempo.
Soldador|B|fogo|2|2|hB.35|O robô esquenta e bate mais|hum c1=#c8922a c2=#4a5a6a hair=#3a2418 big=1.35
Maçarico na Cara|bafo chama -q > bafo chama -q|Dois segundos de fogo sem parar.
Chapa de Aço|casca placa f|Mais uma chapa por cima da outra.
Arpão Elétrico|leque arpao 2 -gd|Dois ferros que grudam.
Cordão de Solda|trilha chama -qg > trilha chama -qg|Uma linha de fogo cortando a fase ao meio.
Tipógrafo|M|arcano|2|3|cdr.14|Carimba um e a tinta passa pros outros|hum c1=#2a3a6a c2=#8a6ad8 sk=#5a7ac8 hair=#2a2a44
Letra de Chumbo|segue carta 2|Duas letras, sem espaço entre elas.
Ponto Final|cerca tinta -p|Acabou a frase. Acabou o caminho.
Borrão|elo tinta 5 -d|A mancha passa de um pro outro.
Edição Extra|trilho livro > elo tinta 8 -d|Abre a página aqui, fecha lá na frente. A tropa vai dentro.
Repentista|A|som|6|3|crit.1|Cada verso diferente aumenta a aposta|hum c1=#c8322a c2=#2a1c22 sk=#8a5636 hair=#2a1c16
Mote e Glosa|leque nota 3 > golpe lamina|De longe é tiro, de perto é corte.
Cala Essa Viola|apara nota|O desafio do outro nem chega nela.
Entra na Roda|corre nota > anima nota|Passa por dentro e já sai cantando mais rápido.
Dez Pés a Quadrão|espiral nota 20 -v > anel nota 12 -v|Dez versos sem respirar, atirando pra todo lado.
Búfalo do Marajó|T|gelo|1|2|hT.4|Arranca com o rio nas costas|boar c1=#3a3a44 c2=#8a8a94 eye=y big=1.35
Arranque|trator chifre -j|Baixou a cabeça. Sai.
Coice de Lama|onda lama 3 -g > onda lama 3 -g|Uma pra frente, outra pra arrastar.
Casco Frio|*3 terceira gelo -a|A cada 3 ataques mais uma camada. Na terceira, congelou.
Cheia de Inverno|missil gelo -a > campo neve -g|Joga longe. Quanto mais longe, mais fria chega.
Florista|C|luz|3|3|souls.12|O mesmo tiro cura um e derruba outro|hum c1=#2a3a2a c2=#e8dcc0 sk=#6a4230 hair=#1c1416
Rosa que Atravessa|cruza flor|Passa pelo amigo curando e chega no inimigo cortando.
Último Abraço|reto espinho -p|Os espinhos fecham um segundo depois.
Véu de Pétala|neblina petala > pressa petala|Debaixo das flores ninguém sabe quem é quem.
Coroa de Flores|cruza petala > milagre petala|Do começo ao fim do mapa, num raio só.
Sanfoneira|C|som|4|3|dC.5|Toca três e a terceira toca de novo|hum c1=#e85a8a c2=#5ac8e0 hair=#ff9ac8
Nota Aguda|queda nota|Quanto mais fraco tu tá, mais alto ela soa.
Coro da Festa|escudo nota -c > cura nota 5|Todo mundo canta junto e fica mais difícil de derrubar.
Fole Aberto|onda nota 3 -g > onda nota 3 -p|Abriu o fole, ficou lento. Fechou, ficou preso.
A Festa Inteira|onda coracao 5 > encanto coracao 6|A música pega em um, passa pro outro e vem todo mundo.
Lutador de Telecatch|B|sangue|2|3|hB.4|Guarda cada pancada pra devolver depois|hum c1=#2a5ad8 c2=#ffd23f sk=#c8906a hair=#1c1416 big=1.3
Direita e Esquerda|tres luva|Esquerda. Direita. E a direita dói mais.
Aguentou, Devolveu|devolve luva|Tudo que tu bateu nele tá nessa mão.
Bate Cabeça|suga mao -a|Pega um de cada lado e junta as testas.
Do Alto da Corda|pilao estrela|Pega o maior, pula com ele e cai em cima da plateia.
Teiú|E|fogo|3|2|hE.4|Esquentou o sangue, criou asa|lizard c1=#3a4a5a c2=#e8b030 eye=o big=1.2
Duas Mordidas|golpe mordida > golpe mordida -s|Morde, sacode, morde de novo.
Sol nas Costas|aura sol -q > pressa sol|Ficou no sol o dia inteiro. Agora tá quente.
Cuspe Quente|reto chama -d|Onde pegou, a próxima mordida dói mais.
Virou Dragão|forma chama > rasante chama -q|Sobe no muro, abre a asa e cospe no quarteirão.
Locomotiva|T|aco|0|2|hT.5|Nem depois de quebrada ela para|loco c1=#3a3a48 c2=#c8322a big=1.5
Pressão no Pistão|racha roda 1 -j|Segura, segura, segura. E solta.
Caldeira Cheia|casca barril f > estoura barril|O vapor segura a pancada e depois vaza.
Ferro no Trilho|onda lata 2 -d|Empurra um, que empurra o resto.
Sem Freio|ovo placa > trator roda -a > trator roda -a|Se quebrar no caminho, levanta e termina a viagem.
Pizzaiola|A|fogo|5|2|aspd.14|A massa vai girando e volta|hum c1=#f4f0e8 c2=#3a9a4a hair=#c8322a
Massa no Ar|malabar pizza -s|Vai abrindo fila e volta pra mão.
Fatia Extra|*3 quica pizza 4|A cada 3 ataques a pizza pula de mesa em mesa.
Farinha no Escudo|apara pao > cura pao 2|Pegou a magia no ar e fez massa.
Rodízio na Rua|pressa pizza > anima pizza > malabar pizza 3|Hoje é por conta da casa. Corre!
Empilhadeira|B|aco|1|2|hB.4|Pega três e sai arrastando|garfo c1=#e8a01c c2=#3a3a48 big=1.35
Caixa Pesada|queda caixa -g|Levanta, mira e larga.
Alarme de Ré|estoura sino -g > casca placa e|Bip, bip, bip. Sai de trás.
Passa pela Parede|rasante caixa > parede caixa -a|Parede? Ele traz a parede junto.
Três por Vez|arrasta caixa 3|Espetou três no garfo e foi embora com eles.`;
R.LEVA=(R.LEVA||[]).concat([[461,T]]);
})(typeof window!=='undefined'?window:globalThis);
