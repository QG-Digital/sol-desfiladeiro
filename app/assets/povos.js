// Povos: cada fase e de um povo so. Cada um tem gente, bicho, dragao, chefe e um jeito de atacar.
// i = numeros em chars.js (o papel de cada um vem de la). big = quem faz papel de bruto quando o povo nao tem bruto.
// foge: machucado recua pra curar. junta: chance de esperar o bando e vir de uma vez. caca: parte que vai atras de mago e arqueiro
// recua: atirador que da passo pra tras. mais: maquinas de cerco a mais. fura: ferido fica furioso. volta: chance de levantar depois de morto
(function(R){'use strict';
var P={
orcs:{n:'Clã dos Orcs',x:'Juntam o bando e vêm tudo de uma vez, com dragão vermelho',casa:'couro',foge:.6,junta:.75,caca:.1,recua:.2,i:'158 207 235 236 249 251 255 264 268 269 271 289 313 314 315 326',
 b:{norm:'orc',fast:'pivete',range:'lanceiro',tank:'escudeiro',big:'bruto',heal:'xama',boss:'chefe'}},
baile:{n:'Cordão do Baile',x:'Marcham no ritmo e levantam quem cai na dança',casa:'madeira',foge:.6,junta:.6,caca:.1,recua:.3,i:'0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 30 31 32 33 34 35 208 262 295'},
reino:{n:'Exército do Rei',x:'Escudo na frente, arqueiro atrás. Ferido volta pro sacerdote',casa:'pedra',foge:.9,junta:.7,caca:.08,recua:.7,i:'23 29 90 91 92 93 96 97 105 128 129 138 205 238 337 340',b:{fast:'e90'}},
ceu:{n:'Corte do Céu',x:'Passam por cima da linha e caem nos teus magos',casa:'pedra',foge:.6,junta:.4,caca:.35,recua:.5,i:'25 94 95 98 99 100 101 102 103 104 106 107 130 131 149 186 187 188 196 244 245'},
mar:{n:'Povo do Mar',x:'Vêm em ondas. Quando uma recua, a outra já tá chegando',casa:'coral',foge:.6,junta:.9,caca:.1,recua:.3,i:'108 109 110 111 112 113 114 115 116 117 118 119 120 121 122 125 184 185 243 270 280 290 291 292 293 307 310 344'},
mata:{n:'Mata Viva',x:'Curam uns aos outros. Mata o curandeiro primeiro',casa:'mata',foge:1,junta:.4,caca:.15,recua:.4,i:'71 72 73 74 78 79 80 82 83 84 87 88 89 240 241 242 263 277 278 281 308 311 324 342 348',b:{norm:'e267'}},
ninho:{n:'O Ninho',x:'Não recuam nunca, e a colmeia deles cospe bicho mais rápido',casa:'colmeia',foge:0,junta:.3,caca:.15,recua:0,ninho:1,i:'75 76 77 81 123 124 252 253 276 283 286 294 299 300 301 304 306 316 338',b:{big:'e316 e286'}},
feras:{n:'Bando das Feras',x:'Caçam em matilha: cercam e pegam quem ficou pra trás',casa:'couro',foge:.5,junta:.5,caca:.45,recua:0,i:'65 85 86 151 152 159 160 226 234 250 254 257 259 261 267',b:{range:'lanceiro'}},
deserto:{n:'Saqueadores do Deserto',x:'Batem e correm. Vêm por vários lados',casa:'couro',foge:.7,junta:.3,caca:.3,recua:.9,i:'144 145 146 147 148 150 153 154 155 156 157 161 239 296 297 302 303 346'},
gelo:{n:'Povo do Gelo',x:'Lentos e duros. Vêm em bloco fechado',casa:'gelo',foge:.6,junta:.8,caca:.08,recua:.3,i:'176 183 216 217 218 219 220 221 222 223 224 225 228 229 230 231 232 233'},
inferno:{n:'Filhos do Inferno',x:'Não recuam: quanto mais feridos, mais furiosos',casa:'fogo',foge:0,junta:.4,caca:.2,recua:.1,fura:1,i:'42 137 162 178 180 195 197 199 202 206 209 256 260 266 272 274 284 322 325 329 331'},
mortos:{n:'Legião dos Mortos',x:'Não têm medo, e alguns levantam de novo',casa:'osso',foge:0,junta:.4,caca:.1,recua:0,volta:.22,i:'177 198 200 213 214 215 265 273 279 287 317 318 319 320 321 327 345'},
sombras:{n:'Clã das Sombras',x:'Dão a volta e vão direto nos teus magos e arqueiros',casa:'osso',foge:.5,junta:.25,caca:.6,recua:.6,i:'141 163 164 165 166 167 168 169 170 171 172 173 174 179 210 211 212 246 247 248 258 323 330 341'},
arcano:{n:'Torre dos Magos',x:'Atiram de longe e recuam se tu chega perto',casa:'arcana',foge:.7,junta:.4,caca:.1,recua:1,i:'21 22 24 26 36 37 38 39 40 41 43 45 47 48 49 50 51 52 53 54 55 56 57 58 59 60 61 62 63 64 66 67 68 69 70 143 175 181 182 192 193 194 339'},
pedra:{n:'Filhos da Pedra',x:'Vão atrás das tuas torres',casa:'pedra',foge:0,junta:.5,caca:.1,recua:0,torre:1,i:'44 46 142 189 190 191 201 203 204 227 282 285 288 298 305 328 347',b:{range:'e303 e269',fast:'e201'}},
ferro:{n:'Exército de Ferro',x:'Muita máquina de cerco e um Construtor que conserta tudo',casa:'ferro',foge:0,junta:.6,caca:.08,recua:.2,mais:1.8,obra:1,i:'27 28 126 127 132 133 134 135 136 139 140 237 275 309 312 343',b:{norm:'e126',fast:'e180'}}};
var ZP=[['orcs','pedra','ferro'],['ninho','mar','mata'],['feras','pedra','ceu'],['gelo','reino','arcano'],['inferno','mortos','ferro'],['sombras','mata','arcano'],['deserto','baile','inferno']],K=Object.keys(P),RO=['norm','fast','range','tank','big','heal','boss'];
K.forEach(function(k){var p=P[k];p.k=k;p.q={};RO.forEach(function(r){p.q[r]=[]});p.i=p.i.split(' ').map(Number);p.i.forEach(function(i){var c=R.CHARS[i];p.q[c.role].push('e'+i)});for(var r in p.b||{})p.b[r].split(' ').forEach(function(x){p.q[r].unshift(x)});
 p.dr=p.q.big.concat(p.q.boss).filter(function(x){var s=R.SKILLS&&R.SKILLS.SPEC['c'+x.slice(1)];return s&&s.indexOf('dragon')===0})});
// que povo vem: dois em cada tres sao da regiao, o outro e visita. Nunca repete o da fase anterior
var MEM={};
function qual(z,l){var a=ZP[z%7],h=MEM[z]||(MEM[z]=[]);for(var x=h.length;x<=l;x++){var k=z===0&&x<3?'orcs':x%3===2?K[(z*5+x*7+(x/16|0))%K.length]:a[((x/3|0)*2+x%3+(z/7|0))%a.length],v=h[x-1];if(k===v&&!(z===0&&x<3))k=a[(a.indexOf(k)+1)%a.length];h[x]=k}return h[l]}
R.POVOS={P:P,K:K,qual:qual};
})(typeof window!=='undefined'?window:globalThis);
