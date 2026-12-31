// le as fichas das levas e entrega pros outros arquivos: personagem, habilidades, bonus e frase
(function(R){'use strict';
var RO={T:'tank',S:'fast',M:'range',C:'heal',I:'norm',V:'range',P:'range',B:'big',E:'norm',L:'norm',A:'range'};
var NC={T:'Tanques',E:'Espadachins',L:'Lanceiros',S:'Ligeiros',A:'Atiradores',M:'Magos',C:'Curandeiros',V:'Venenosos',P:'Armadilheiros',B:'Brutos',D:'Dragões',G:'Máquinas de cerco',I:'Animadores'};
var TX={crit:'+{p}% de chance de dano triplo',aspd:'Tropas atacam {p}% mais rápido',boss:'+{p}% de dano em grandão e chefe',cash:'+{p}% de dinheiro',life2:'{p}% das tropas voltam ao cair',summ:'Invocados com +{p}% de força',cdr:'Toda habilidade volta {p}% antes',heal:'Cura vale {p}% mais',base:'Castelo com +{p}% de vida',thorn:'Quem bate na tropa leva {p}% de volta',usp:'Tropas andam {p}% mais rápido',rate:'+{p}% de tropas por segundo',tdmg:'Torres com +{p}% de dano',thp:'Torres com +{p}% de vida',hp:'Todo mundo com +{p}% de vida',dmg:'Todo mundo com +{p}% de dano',vamp:'Cada morte cura quem tá perto',regen:'Castelo se conserta sozinho',trg:'Torres alcançam {p}% mais longe',souls:'+{p}% de almas'};
var SOMA={crit:1,life2:1,thorn:1,vamp:1,regen:1};
function bonus(b){var m=b.match(/^([a-z]+2?)([A-Z]?)(\.\d+)$/),v=+m[3],p=Math.round(v*100),k=m[1];if(m[2])return[NC[m[2]]+' com +'+p+'% de '+(k==='d'?'dano':'vida'),function(M){M[k==='d'?'cd':'ch'][m[2]]*=1+v}];if(!TX[k])throw new Error('bonus '+b);return[TX[k].replace('{p}',p),function(M){if(SOMA[k])M[k]+=v;else if(k==='cdr')M.cdr*=1-v;else M[k]*=1+v}]}
R.NOVOS={};R.MAISKIT='';
(R.LEVA||[]).forEach(function(q){var L=q[1].trim().split('\n'),n=q[0];for(var i=0;i<L.length;i+=5,n++){var a=L[i].split('|');if(n!==R.CHARS.length)throw new Error('ordem '+a[0]+' '+n+' '+R.CHARS.length);
 R.CHARS.push({n:a[0],l:'Heróis',t:6,at:'maga',role:RO[a[1]],big:/big=/.test(a[7])?1:0,h:1,v:+a[3],s:a[7],e:a[2],nv:1,k0:a[1]});R.NOVOS[a[0]]={i:n,r:+a[4],ps:bonus(a[5]),tx:a[6],cl:a[1],e:a[2]};R.MAISKIT+='\n#'+n+'\n'+L.slice(i+1,i+5).join('\n')}});
})(typeof window!=='undefined'?window:globalThis);
