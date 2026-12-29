// nascimento: troca de fase dentro do passo, mapas de todo tamanho; ninguem do castelo pode aparecer dentro de parede
const P=process.argv[2]||'../app/assets';for(const f of ['chars','skills','maps','sim','rotas'])require(P+'/'+f+'.js');
const M=SIM,S=Object.assign(M.fresh(),{dif:0,units:[{k:'guerreiro',lv:5},{k:'maga',lv:5}],heroes:{sol:{lv:2,n:0}},heq:['sol'],intro:1}),g=new M.Game(S);let bad=0,n=0,wall=0,tot=0;
for(let q=0;q<150;q++){S.fix=(q*37)%600;g.state='win';g.next=2+q%9;g.wait=.01;let far=0;for(let i=0;i<120;i++){g.step();g.E.length=0;const h=g.hid[0];if(i<12&&h!=null&&g.t[h]===2&&Math.hypot(g.x[h]-g.cx,g.y[h]-g.cy)>6)far=1;if(i%10===0)for(let j=0;j<g.top;j++)if(g.t[j]===2){tot++;if(g.sample(g.x[j],g.y[j])>.3)wall++}if(g.state!=='go')g.state='go'}n++;bad+=far}
console.log(P,'fases',n,'heroi longe do castelo',bad,'tropa dentro da parede',wall,'de',tot);
