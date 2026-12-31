// 14.5: vinte herois novos (351 a 370). nv = heroi que so o jogador usa (fica fora da horda).
(function(R){'use strict';
var L=[
['Pião','E','aco',3,'hum c1=#2f7fd0 c2=#3a3048 machado:g'],
['Faroleira','M','luz',2,'hum c1=#f2b81c c2=#24405e hair=#d8d2c8'],
['Saci','S','vento',5,'hum c1=#d02a26 c2=#d02a26 sk=#5a3626 hair=#1c1416'],
['Iara','M','agua',3,'hum c1=#12a08c c2=#0d5f6a sk=#b8784e hair=#123a34 long=1'],
['Titereiro','P','arcano',4,'hum c1=#6a2f6e c2=#2c2438 hair=#3a2a2a'],
['Onça-Cabocla','S','sangue',4,'hum c1=#d8902e c2=#5a3420 sk=#9a5f3a hair=#1e1512 garras:#f2e8d0'],
['Capoeirista','S','terra',6,'hum c1=#f4efe4 c2=#f4efe4 sk=#6e4229 hair=#1a1314'],
['Cangaceira','S','aco',2,'hum c1=#a8703e c2=#7a4a2a sk=#b57a50 hair=#2a1a16 adaga:g'],
['Boitatá','M','fogo',3,'snake c1=#e8531a c2=#ffd34a eye=y'],
['Cuca','V','veneno',1,'hum c1=#4a2a5e c2=#2a3a22 sk=#8aa84e hair=#e8e0d0 frasco:l'],
['Relojoeira','M','arcano',4,'hum c1=#8a4a2e c2=#2e3a4e hair=#c8662e'],
['Maestro','I','som',5,'hum c1=#1c1c28 c2=#1c1c28 hair=#e8e4dc'],
['Mapinguari','B','natureza',1,'hum c1=#7a4a2a c2=#4a2c1a sk=#6a4228 hair=#7a4a2a big=1.45'],
['Mula sem Cabeça','B','fogo',3,'horse c1=#4a2c22 c2=o mane=o faiscas:o'],
['Vaqueiro','P','terra',2,'hum c1=#a4622c c2=#7a4622 sk=#a8714a hair=#2a1c16'],
['Guardião de Barro','T','terra',1,'golem c1=#b5653a c2=#7a3a22 core=y eye=y'],
['Curupira','S','natureza',5,'hum c1=#4f8a34 c2=#3a5a24 sk=#7a4a2c hair=#f0561a lanca:n'],
['Jangadeiro','L','agua',2,'hum c1=#e8e2d0 c2=#3f7fa8 sk=#8a5634 hair=#241a18 lanca:g'],
['Pipeira','A','vento',5,'hum c1=#e0408a c2=#2e5aa0 sk=#a86c44 hair=#2a1a1c'],
['Benzedeira','C','luz',2,'hum c1=#f2eee4 c2=#7a9ac0 sk=#8f5c3c hair=#ece8e0']];
var RO={T:'tank',S:'fast',M:'range',C:'heal',I:'norm',V:'range',P:'range',B:'big',E:'norm',L:'norm',A:'range'};
L.forEach(function(a){R.CHARS.push({n:a[0],l:'Heróis',t:6,at:'maga',role:RO[a[1]],big:a[0]==='Mapinguari'||a[0]==='Guardião de Barro'?1:0,h:1,v:a[3],s:a[4],e:a[2],nv:1,k0:a[1]})});
})(typeof window!=='undefined'?window:globalThis);
