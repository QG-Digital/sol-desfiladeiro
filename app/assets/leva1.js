// 14.6: trinta herois (371 a 400). nome|classe|elemento|v|raridade|bonus|frase|corpo  e, embaixo, as quatro habilidades.
// bonus: dX=dano da classe X, hX=vida da classe X, ou um modificador do exercito
(function(R){'use strict';
var T=`Cobrador|S|sombra|5|3|dS.5|Puxa, executa e já vai no próximo|hum c1=#23232e c2=#23232e hair=#1c1a20
Cabo do Guarda-Chuva|fisga bengala -g|O cabo torto pega no pescoço. Se tu tá perto, passa direto e cai atrás.
Ninguém Viu|oculta fumaca|Some no meio do povo e respira.
Volta Aqui|vaivem fumaca -a|Ele vai. A dívida volta.
Nome no Caderno|executa carta 4|Riscou o nome, acabou. E a página já vira pro próximo.
Caranguejeiro|P|agua|2|2|dP.5|Prende, puxa e salva quem tá longe|hum c1=#6b5a44 c2=#4a5a4a sk=#8a5a3a hair=#2a1f1a
Laço na Toca|colo corrente|Prende, dá dois puxões e vai lá buscar com a mão.
Balaio|lanterna bau|Joga o balaio pro amigo e puxa ele de volta.
Varre Mangue|onda corrente 3 -x|A corda passa baixo e traz todo mundo junto.
Cerca de Estaca|cerca estaca -pg > campo lama -g|Cinco estacas no chão. Saiu, atolou.
Guincheiro|T|aco|1|1|hT.4|O gancho traz ele e o inimigo|hum c1=#f2a01c c2=#2e3a4e hair=#3a2a22
Gancho do Guincho|meio ancora|Prende e os dois se encontram no meio do caminho.
Lataria|*dor casca placa|Amassou? É pra isso que serve.
Pisca Alerta|estoura roda -g > estoura roda -g > estoura roda -g|Três batidas no chão, cada uma mais longe.
Reboque Até o Fim|persegue ancora -j > estoura lasca -a|O gancho vai atrás do carro certo. Quem tá na frente voa.
Sósia|S|arcano|5|3|crit.1|Aparece nas costas, e em dobro|hum c1=#f2ecdf c2=#2a2434 hair=#2a2434 adaga:p
Já Tô Atrás|costas adaga -s|Some daqui, aparece ali. A facada vale por três.
Presente Estranho|minas caixa 2 -m|Abriu a caixa, saiu correndo.
Troco|reto adaga -gd|Uma faca de longe, que atrasa e abre a guarda.
Dois de Mim|duble m:c374 1 > anel adaga 8 -m|Qual dos dois é ele? Bate no errado pra ver.
Sombreiro|S|sombra|6|3|dS.6|A sombra dele bate junto|hum c1=#2c2c3a c2=#1c1c26 hair=#e8e4ee
Recorte|reto lamina -s|A lâmina sai dele. E sai da sombra também.
Deixa a Sombra|sombra fumaca|Larga a sombra ali e ela copia cada golpe.
Roda Escura|gira lamina -g|Os dois giram, e quem ficou no meio não anda.
Conta da Sombra|sombra fumaca > marca lamina > leque lamina 5 -s|Marca um. Dois segundos depois chega a conta de tudo.
Cozinheira|S|aco|2|3|aspd.12|Joga a faca e vai buscar girando|hum c1=#fbf7ee c2=#c8323a sk=#8a5638 hair=#1c1416
Faca que Quica|quica cutelo 3 -s|Corta um, pula no outro, e no outro.
Cadê Minha Faca|apanha cutelo 3|Joga três no chão e vai pegar. Cada uma vira uma volta.
Próximo Pedido|*mata pressa pires|Saiu um prato, a cozinha acelera.
Rodízio Completo|espiral cutelo 16 -s > apanha cutelo 4 > anel cutelo 14 -s|Serve todo mundo ao mesmo tempo.
Goleador|E|vento|5|2|dE.5|Chuta um e derruba a fila|hum c1=#f4d02a c2=#2f6fd0 sk=#8a5a3a hair=#1c1614
Lançamento|sonda bola|A bola acha primeiro. Ele chega logo depois.
Tabela|acode bola|Toca pro companheiro e aparece do lado, com escudo.
Carrinho|racha terra 3 -g|De sola. O juiz não viu.
Bicicleta|chute bola -j > estoura bola|Pega um de primeira e ele leva o resto junto.
Estilingueira|A|natureza|5|3|boss.35|Rola, atira e gruda na parede|hum c1=#4f7a3a c2=#8a5a34 sk=#a86c44 hair=#4a2a1c
Rola e Solta|rolinho semente|Cambalhota de lado e a pedrada seguinte dói mais.
Três na Lata|*3 prata pedra|A cada 3 tiros, um que conta pela vida toda do grandão.
Contra o Muro|parede pedra|Empurra. Bateu na parede, ficou.
Recreio|oculta folha > anima semente > rolinho semente > rolinho semente|Some, enche o bolso e sai cambalhotando.
Baterista|A|som|6|3|dA.6|Quatro batidas, e a quarta decide|hum c1=#8a1f3a c2=#1c1c26 hair=#e8a03a
Baqueta Saltadora|quica nota 4|Cada pulo soa mais alto que o outro.
Prato Longe|reto disco -p|Atravessa a fila toda e quem escuta para.
Bumbo Escondido|minas tambor 3 -g|Pisou, tremeu.
Um, Dois, Três, Quatro|quatro nota 4 > estoura tambor -a|Conta em voz alta. No quatro, acabou a música.
DJ|A|som|5|3|dA.5|Um disco que cruza o mapa inteiro|hum c1=#2a2a3a c2=#8a3fe0 hair=#ff4fa8
Troca o Lado|*4 segue disco 3 -q|A cada 4 ataques vira o disco e ele sai caçando.
Mau Contato|reto raio -g|O fio soltou. Alguém levou choque.
Caixa no Chão|minas caixa 3 -p|Encostou na caixa, grudou no chão.
Drop Final|pressa disco > missil disco -q|Espera... espera... e quanto mais longe, mais forte cai.
Colecionador|B|arcano|1|2|dB.5|Cada um que cai deixa ele mais forte|hum c1=#8a6a3a c2=#4a3a5a hair=#c8b8a0 martelo:Y big=1.25
Mais Um pro Álbum|acumula moeda|Só vale se for ele que derrubar. Aí cola no álbum.
Pó de Museu|bafo areia -g|Mil anos de poeira na cara. Ninguém anda.
Vidro Quebrado|campo vidro -d|A vitrine caiu e a armadura deles foi junto.
Acervo Completo|gigante coroa > aura moeda -v > acumula moeda|Fecha o álbum, cresce e puxa vida de quem tá perto.
Maratonista|E|sangue|4|2|hE.5|Perde a vida toda e não cai|hum c1=#d8323a c2=#1c2a4a sk=#7a4a30 hair=#1c1614
Gole d'Água|cura gota 2|Pega o copinho no posto e segue.
Vento Contra|onda pena 3 -g|Quem corre atrás dele cansa.
Tiro de Cem|corre sandalia -s > gira sandalia|Dispara e corta a fila de ponta a ponta.
Não Para na Linha|imortal coracao -u > anima coracao > corre sandalia -s > gira sandalia -s|A perna já foi. A cabeça não deixa cair.
Parteira|C|luz|2|3|life2.1|No círculo dela ninguém morre|hum c1=#dfe8f4 c2=#8a4a6a sk=#7a4a30 hair=#2a1f22
Respira e Conta|segue estrela 3|Um, dois, três, e cada um acerta um.
Casa Quente|aura flor -c|Água quente, pano limpo e todo mundo melhora.
Mão Firme|*3 prata estrela|A cada 3 ataques, um toque que nem grandão aguenta.
Hoje Só Nasce|imortal flor > cura coracao > milagre flor|Fecha a roda. Aqui dentro a vida não acaba.
Enxadrista|P|arcano|3|3|summ.4|As peças andam sozinhas|hum c1=#f2ecdf c2=#1c1a24 hair=#6a4a3a
Peão Avança|soldado peao 2|Põe a peça no campo. Ela sabe o que fazer.
Roque|troca torre|Troca de lugar com quem ameaça o rei.
Cavalo em L|quica cavalo 3 -a|Pula por cima de todo mundo e cai onde ninguém olhou.
Xeque-Mate|muro torre 6 -e > soldado peao 4 > juizo coroa|Fecha as torres, avança os peões e escolhe as oito peças certas.
Imitador|E|raio|4|3|cdr.12|Rouba a ultimate dos outros|hum c1=#c84a2a c2=#3a4a7a hair=#2a2a34
Fita de Palco|racha faixa 2 -g|Duas fitas cruzadas batem e seguram.
Cara de Um|golpe garra -v|Faz a cara do ferido e fica com a vida dele.
Focinho do Outro|agarra faixa -j|Pega no colarinho e chega junto.
A Tua Fica Melhor em Mim|imita carta|Viu uma vez, já sabe fazer.
Papagaio|C|vento|4|2|heal.35|Vai no ombro de quem luta|bird c1=#3fae4a c2=#ffd23f
Pena Teimosa|segue pena 2 -g|Vai, erra, faz a curva e acerta.
No Ombro|gruda pena|Sobe em quem bate forte e fica dando palpite.
Louro Quer Carinho|cura coracao 4|Repete tanto que o ferido levanta só pra calar ele.
Repete Comigo|gruda pena > leque pena 7 -p > cura coracao > leque pena 7 -p|Grita a mesma coisa sete vezes. Ninguém se mexe.
Malabarista|A|fogo|4|2|cash.3|Pega de volta e bate mais forte|hum c1=#e8452a c2=#2a4a8a hair=#ff9a2a
Clava no Ar|malabar clava -s|Vai girando e volta. Pegou, a próxima vem com raiva.
Olha o Ritmo|*mata pressa clava|Caiu um, acelera.
Abre a Roda|onda clava 3 -e|Afasta o povo que o número é grande.
Sete no Ar|malabar clava 3 -s > passa clava 3 -s > malabar clava 3 -s|Joga tudo, cruza o mapa e ainda pega de volta.
Ferramenteiro|A|aco|3|3|dA.4|Cinco ferramentas, uma de cada vez|hum c1=#3a5a8a c2=#5a4a3a hair=#5a3a22
Próxima Ferramenta|arma chave|Lança, ímã, maçarico, serra e besta. Nessa ordem.
Parafuso Solto|leque parafuso 5 -d|Joga o pote inteiro.
Aperta Aqui|*5 torre besta|A cada 5 ataques monta uma torreta.
Usa Tudo|arma ima 5|As cinco de uma vez. O chão que lute.
Porteiro|T|terra|1|1|base.35|Fecha a porta na cara da horda|hum c1=#4a5a7a c2=#2a3044 hair=#2a2220
Interfone|reto porta -g|Só um minutinho.
Pode Deixar|acode porta|Chega do lado de quem apanha e entra na frente.
Porta Fechada|escudao porta|Segura a porta. O que vem, bate nela.
Ninguém Sobe|escudao porta > brota porta 2 -j > muro porta 5 -e|Fecha todas de uma vez e a rua inteira pula.
Guarda-Costas|T|luz|6|2|hT.5|Aparece do lado de quem vai morrer|hum c1=#1c1c24 c2=#1c1c24 sk=#6a4230 hair=#1a1416
Óculos Escuros|*3 orbita escudo 2|A cada 3 ataques dois escudos rodam em volta.
Pra Trás de Mim|escudo escudo|Abre os braços e cobre a turma.
Comigo Primeiro|provoca mao|Passa por eles e todo mundo vem atrás dele.
Cliente em Risco|acode escudo > provoca mao|Em qualquer canto do mapa: ele some e aparece na frente do tiro.
Sucuri|B|agua|1|2|hB.5|Engole e cresce de verdade|snake c1=#5a7a2a c2=#e8d86a eye=o
Bote de Baixo|brota dente 1 -j|A água nem mexeu.
Silvo|bafo fumaca -m|Não precisa nem morder.
Volta Apertada|*4 cerca cobra -p|A cada 4 ataques se enrola em quem tá perto.
Engole Inteiro|come mordida > come mordida > racha dente 6 -j|Um. Dois. E continua com fome.
Tratorista|T|terra|1|2|base.4|Quando ele arranca, sai da frente|hum c1=#d8a01c c2=#4a5a3a hair=#4a3022 big=1.25
Entulho|segue pedra 1 -g|Uma pedra vai atrás de ti. Devagar. Mas vai.
Cabine Blindada|*dor casca placa j|Riscou a pintura, levou.
Rolo no Chão|estoura terra -g|O chão afunda e ninguém corre direito.
Sai da Frente|trator roda -j > racha terra 6 -g|Pé no fundo. Não tem freio. Nunca teve.
Escafandrista|T|agua|0|2|thorn.1|Chega puxado e segura todo mundo|hum c1=#c8923a c2=#3a5a6a hair=#3a2a22
Mangueira de Ar|agarra corrente -a|Gruda no inimigo e vai puxado até ele.
Água Fria|aura bolha -g|Em volta dele é fundo do mar.
Pressão|*dor estoura bolha|Apertou demais, estourou.
Até o Teto|estoura bolha -p > campo bolha -g > estoura bolha -p|Enche a sala inteira. Ninguém se mexe até esvaziar.
Padeira|M|fogo|2|2|dM.4|O golem dela é de massa|hum c1=#fbf0dc c2=#d8743a hair=#e8b860
Pão Quente|segue pao 1 -q|Saiu agora. Segura!
Boca do Forno|bafo chama -q|Abre a porta e o calor vem de uma vez.
Fornada Boa|*4 estoura pao -a|A cada 4 ataques sai uma que deixa tonto.
Golem de Massa|parrudo m:c189 1 > estoura chama -qa > anel pao 10 -q|Deixou crescer demais. Agora ele tem braço.
Professor|M|arcano|1|3|dM.5|Cada nota baixa deixa ele mais forte|hum c1=#5a3a6a c2=#2a2a3a hair=#c8c0b8
Prova Surpresa|estuda livro|Reprovou, ele aprende mais um pouco.
Dicionário na Cabeça|queda livro -a|Setecentas páginas, capa dura.
Sala Fechada|cerca livro -p|Ninguém sai até tocar o sinal.
Zero Bem Redondo|cerca livro -p > queda livro > castigo livro|Quanto menos tu sabe, mais dói.
Roçadeira|E|natureza|4|2|dE.4|Três passadas e o mato some|hum c1=#d8c89a c2=#5a6a3a sk=#a06a44 hair=#3a2418 foice:g
Três Passadas|tres foice|Uma, duas, e a terceira joga pro alto.
Mato Alto|estoura folha -a|Bate no chão e levanta tudo.
Caneleira|*dor casca folha|Bateu, ela já tava coberta.
Capina Geral|anima foice > tres foice -s > leque foice 5 -s > castigo foice|Afia, abre caminho e termina o serviço.
Costureira|S|aco|4|2|dS.4|Se um cai, ela já tá no próximo|hum c1=#c84a8a c2=#4a3a6a hair=#6a3a2a
Ponto Corrido|costura agulha 5|Fura um. Caiu? Já tá no outro.
Dedal|escudao escudo|Dedo protegido, trabalho tranquilo.
Nó Cego|elo novelo 3 -a|A linha passa por três e aperta.
Fecha a Costura|leque agulha 9 -d > cerca agulha -g > costura agulha 7|Alfineta tudo, fecha em volta e passa o ponto.
Boto|S|agua|6|3|usp.15|Some na onda e volta com o cardume|hum c1=#f8f4ee c2=#f8f4ee sk=#f0a0b0 hair=#f0a0b0
Nado Ligeiro|corre onda -s|Passa por dentro da fila e molha todo mundo.
Beijo de Rio|*3 prata gota|A cada 3 ataques, um que o grandão sente.
Pulo do Boto|poleiro onda -g|No ar ninguém pega. Na volta, espirra.
Isca Grande|isca peixe -j > onda onda 5 -e|Grudou a isca em ti. Agora corre.
Maquinista|C|aco|3|3|rate.12|Abre túnel pra tropa passar|hum c1=#2f4a6a c2=#3a3a44 hair=#8a8078
Vagão Engatado|reto roda -a|Bate no primeiro e no segundo já para.
Marmita|cura caneca 3|Deixa pronta. Quem precisar, pega.
Túnel|trilho roda|Entra aqui, sai lá na frente. Parede? Que parede?
Parada Geral|tempo sino > trilho roda > passa roda 3 -e|Puxa o apito e a estação inteira congela.
Carpideira|M|sombra|2|2|dM.35|Chora tão alto que a horda foge|hum c1=#1e1a26 c2=#2a2434 sk=#d8b090 hair=#3a3240
Choro Alto|onda gota 3 -m|Quem escuta dá meia-volta.
Leva Tua Alma|aura caveira -v|Encosta nela e o frio entra.
Corvo Fofoqueiro|*4 quica corvo 3 -g|A cada 4 ataques um corvo sai contando pra todo mundo.
Revoada no Velório|oculta fumaca > trator corvo > noite corvo -m|Some no véu, cai no meio deles e o céu fica preto.`;
R.LEVA=(R.LEVA||[]).concat([[371,T]]);
})(typeof window!=='undefined'?window:globalThis);
