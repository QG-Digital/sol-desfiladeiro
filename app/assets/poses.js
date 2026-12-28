// Poses extras: rastejar, cair, levantar, ajoelhar e as das finalizacoes.
(function(R){'use strict';
function H(m,fn){var P={},b=m.bone;function r(n,x,y,z){if(b[n]){var q=P[n]=P[n]||[0,0,0,0,0,0];q[0]+=x||0;q[1]+=y||0;q[2]+=z||0}}function t(n,x,y,z){if(b[n]){var q=P[n]=P[n]||[0,0,0,0,0,0];q[3]+=x||0;q[4]+=y||0;q[5]+=z||0}}var lh=b.hip?b.hip.y:.4;fn(r,t,lh,m);if(!P.g)P.g=.2;return P}
var S={};function D(n,fn){S[n]=m=>H(m,fn)}
function fur(r,a,w){r('cape',a,0,0);r('cape2',a*.6);r('hair',a*.8);r('hair2',a*.5);r('skirt',a*.2);r('wingL',0,0,w||0);r('wingR',0,0,-(w||0));r('tail',0,w||0);r('jaw',.35)}
D('parado',(r,t)=>{r('foreL',-.25);r('foreR',-.4)});
// voando de costas
D('voa1',(r,t)=>{r('armL',-1.7,0,-.7);r('armR',-1.5,0,.8);r('foreL',-.5);r('foreR',-.3);r('legL',-1.1);r('legR',-.6);r('shinL',.7);r('shinR',.3);r('torso',.45);r('head',.5);fur(r,-.5,.7);r('qFL',-.9);r('qFR',.7);r('qBL',.9);r('qBR',-.6);r('neck',.3)});
D('voa2',(r,t)=>{r('armL',-2.4,0,-.5);r('armR',-.9,0,1.1);r('foreL',-.2);r('foreR',-.8);r('legL',-.5);r('legR',-1.3);r('shinL',.2);r('shinR',1);r('torso',.3,.3);r('head',.3,-.3);fur(r,-.3,-.5);r('qFL',.8);r('qFR',-.9);r('qBL',-.5);r('qBR',.9);r('neck',-.2)});
D('deitado',(r,t)=>{r('armL',-.6,0,-1.1);r('armR',-.5,0,1.2);r('foreL',-.2);r('foreR',-.3);r('legL',-.12,0,-.15);r('legR',-.35,0,.12);r('shinR',.5);r('head',.15,.5);fur(r,0,.3);r('qFL',-.9);r('qFR',-.7);r('qBL',-.8);r('qBR',-.9)});
D('senta',(r,t,l)=>{r('torso',.5);r('head',.2);r('armL',.5,0,-.5);r('armR',.6,0,.5);r('foreL',-.2);r('foreR',-.2);r('legL',-1.2);r('legR',-1.35);r('shinL',.7);r('shinR',.9);fur(r,.1)});
D('agacha',(r,t,l)=>{t('hip',0,-l*.45,0);r('torso',.75);r('head',-.35);r('armL',-.5);r('armR',-.8);r('foreL',-.4);r('foreR',-.5);r('legL',-1.2);r('legR',-.5);r('shinL',1.5);r('shinR',1.5);fur(r,.3);r('qFL',-.6);r('qFR',-.6);r('qFLs',1);r('qFRs',1);r('neck',.3)});
// de brucos, puxando com um braco de cada vez (base ja deita o corpo)
function crawl(a){return(r,t)=>{r('torso',-.28,a*.28,a*.1);r('head',-.75,-a*.2);r('armL',a>0?-2.95:-1.75,0,-.25);r('foreL',a>0?-.15:-1.3);r('armR',a>0?-1.75:-2.95,0,.25);r('foreR',a>0?-1.3:-.15);r('legL',.1,0,-.12);r('legR',a*.1,0,.16);r('shinL',.15);r('shinR',.1);fur(r,-.05);r('neck',-.5);r('qFL',a*.9);r('qFR',-a*.9);r('jaw',.3)}}
D('rasteja1',crawl(1));D('rasteja2',crawl(-1));
D('joelhos',(r,t,l)=>{t('hip',0,-l*.52,0);r('legL',.12);r('legR',-.05);r('shinL',1.5);r('shinR',1.62);r('torso',.12);r('head',.3);r('armL',.12,0,-.12);r('armR',.1,0,.12);r('foreL',-.2);r('foreR',-.2);fur(r,.1);r('neck',.4);r('qFL',-1);r('qFR',-1);r('qFLs',1.5);r('qFRs',1.5)});
D('garganta',(r,t,l)=>{t('hip',0,-l*.5,0);r('legL',.12);r('legR',-.05);r('shinL',1.5);r('shinR',1.62);r('torso',.05,.15);r('head',-.35,.2);r('armL',-2.2,.5,.6);r('foreL',-1.7);r('armR',-2.2,-.5,-.6);r('foreR',-1.7);fur(r,.1);r('neck',-.3);r('jaw',.5)});
D('tonto1',(r,t,l)=>{r('torso',.15,.2,.12);r('head',.3,.2,.25);r('armL',-.1,0,-.2);r('armR',.15,0,.15);r('legL',-.25);r('legR',.2);r('shinL',.3);r('shinR',.15);fur(r,.1);r('neck',.25,.2)});
D('tonto2',(r,t,l)=>{r('torso',.1,-.2,-.14);r('head',.2,-.2,-.25);r('armL',.1,0,-.15);r('armR',-.1,0,.2);r('legL',.2);r('legR',-.25);r('shinL',.15);r('shinR',.3);fur(r,.12);r('neck',.2,-.2)});
D('recua',(r,t)=>{r('torso',-.45);r('head',-.4);r('armL',-.9,0,-.8);r('armR',-.8,0,.9);r('foreL',-.3);r('foreR',-.3);r('legL',-.4);r('legR',.3);fur(r,-.3,.4);r('neck',-.4);r('jaw',.6);r('qFL',-.7);r('qFR',-.5)});
D('erguido1',(r,t)=>{r('torso',.12);r('head',-.45);r('armL',-2.1,.4,.4);r('foreL',-1.3);r('armR',-2.1,-.4,-.4);r('foreR',-1.3);r('legL',-.7);r('shinL',.9);r('legR',.3);r('shinR',.3);fur(r,.05);r('jaw',.5);r('qFL',-.6);r('qFR',.5);r('qBL',.5);r('qBR',-.6)});
D('erguido2',(r,t)=>{r('torso',.05);r('head',-.35);r('armL',-2.1,.4,.4);r('foreL',-1.4);r('armR',-2.1,-.4,-.4);r('foreR',-1.4);r('legL',.35);r('shinL',.2);r('legR',-.8);r('shinR',1);fur(r,.05);r('jaw',.4);r('qFL',.5);r('qFR',-.6);r('qBL',-.6);r('qBR',.5)});
D('mole',(r,t)=>{r('torso',.3);r('head',.65);r('armL',.05,0,-.08);r('armR',.05,0,.08);r('legL',.05);r('legR',-.05);r('shinL',.15);r('shinR',.12);fur(r,.05);r('neck',.6)});
D('arco',(r,t)=>{r('torso',-.55);r('head',-.6);r('armL',.4,0,-1.2);r('armR',.4,0,1.2);r('foreL',-.4);r('foreR',-.4);r('legL',.35);r('legR',.2);r('shinL',.6);r('shinR',.5);fur(r,-.4,.6);r('neck',-.6);r('jaw',.8)});
// quem finaliza
D('pega',(r,t)=>{r('torso',.12,.35);r('armR',-1.55,.1,0);r('foreR',-.05);r('armL',.2,0,-.2);r('foreL',-.8);r('head',-.05,-.25);r('legL',-.35);r('legR',.35);r('shinR',.2);r('wR',1.3);fur(r,.15);r('neck',.3);r('jaw',.7)});
D('ergue',(r,t)=>{r('torso',-.12,.3);r('armR',-2.35,.1,.05);r('foreR',-.05);r('armL',.3,0,-.3);r('foreL',-.9);r('head',-.35,-.2);r('legL',-.25);r('legR',.3);r('shinR',.15);r('wR',1.6);fur(r,.2);r('neck',-.5);r('jaw',.2)});
D('duas',(r,t)=>{r('torso',.25);r('armR',-1.5,-.15,-.1);r('armL',-1.5,.15,.1);r('foreR',-.15);r('foreL',-.15);r('head',.0);r('legL',-.4);r('legR',.3);r('shinL',.3);r('shinR',.2);r('wR',1.4);r('wL',1.4);fur(r,.2);r('neck',.4);r('jaw',.9)});
D('arranca',(r,t)=>{r('torso',-.35);r('armR',-2.75,0,.35);r('armL',-2.75,0,-.35);r('foreR',-.1);r('foreL',-.1);r('head',-.5);r('legL',-.3);r('legR',.35);r('shinR',.2);r('wR',1.4);r('wL',1.4);fur(r,.5,.6);r('neck',-.7);r('jaw',1);r('qFL',-1.2);r('qFR',-1)});
D('prepara',(r,t,l)=>{t('hip',0,-l*.12,-.08);r('torso',-.35,-.55);r('armR',-3.0,0,-.25);r('foreR',-.55);r('armL',-2.4,.3,.2);r('foreL',-.8);r('wR',-.55);r('head',.1,.5);r('legL',-.5);r('legR',.45);r('shinL',.4);r('shinR',.35);fur(r,.1);r('neck',-.5);r('jaw',.3);r('qFL',-1.2);r('qFR',-1)});
D('desce',(r,t,l)=>{t('hip',0,-l*.28,.14);r('torso',.75,.25);r('armR',-.55,.1,0);r('foreR',0);r('armL',-.5,.1,.1);r('foreL',-.2);r('wR',.45);r('head',-.45,-.2);r('legL',-1.0);r('legR',.7);r('shinL',.9);r('shinR',.3);fur(r,.7,-.3);r('neck',.7);r('jaw',.1);r('qFL',.2);r('qFR',.2)});
D('ladoA',(r,t,l)=>{t('hip',0,-l*.1,0);r('torso',.1,-.95);r('armR',-1.5,-.7,0);r('foreR',-.6);r('armL',-1.3,.2,.4);r('foreL',-.7);r('wR',1.2,-.3);r('head',0,.8);r('legL',-.4);r('legR',.4);r('shinR',.3);fur(r,.1);r('neck',0,-.7)});
D('ladoB',(r,t,l)=>{t('hip',0,-l*.12,.1);r('torso',.18,.95);r('armR',-1.5,.9,0);r('foreR',0);r('armL',.3,0,-.7);r('foreL',-.4);r('wR',1.4,.5);r('head',0,-.75);r('legL',-.55);r('legR',.6);r('shinL',.4);fur(r,.6);r('neck',0,.8)});
D('estoca',(r,t,l)=>{t('hip',0,-l*.2,.2);r('torso',.3,.45);r('armR',-1.55,.1);r('foreR',0);r('armL',.4,0,-.2);r('foreL',-.4);r('wR',1.5);r('head',-.2,-.35);r('legL',-1.0);r('legR',.75);r('shinL',.8);r('shinR',.1);fur(r,.6);r('neck',.5);r('jaw',.4)});
D('mira',(r,t)=>{r('torso',0,-.35);r('armL',-1.55,.3);r('armR',-1.5,.1);r('foreR',-1.8);r('wL',1.5);r('wR',1.5);r('head',0,.3);r('legL',-.3);r('legR',.3);fur(r,.1)});
D('conjura',(r,t)=>{r('torso',-.18);r('armR',-2.5,0,.25);r('armL',-1.6,0,-.2);r('foreR',-.15);r('foreL',-.2);r('head',-.1);r('wR',2.1);r('legL',-.3);r('legR',.25);fur(r,.5,.6);r('neck',-.5);r('jaw',.8);r('qFL',-1);r('qFR',-.8)});
D('salta',(r,t,l)=>{r('torso',.35);r('armR',-2.9,0,.1);r('armL',-2.7,0,-.1);r('foreR',-.4);r('foreL',-.4);r('legL',-1.3);r('legR',-1.1);r('shinL',1.6);r('shinR',1.5);fur(r,-.4,.8);r('neck',-.3);r('qFL',-1.1);r('qFR',-1.1);r('qBL',.7);r('qBR',.7)});
D('vence',(r,t)=>{r('torso',-.15);r('armR',-2.9,0,.2);r('foreR',-.15);r('armL',-.2,0,-.5);r('foreL',-1.5);r('head',-.35);r('wR',.7);r('legL',-.12);r('legR',.12);fur(r,.2,.5);r('neck',-.6);r('jaw',.7);r('qFL',-.6)});
D('chuta',(r,t)=>{r('torso',-.3,.2);r('armR',.4,0,.5);r('armL',-.5,0,-.6);r('legR',-1.5);r('shinR',.1);r('legL',.1);r('head',.1);r('foreR',-.5);fur(r,-.1);r('neck',.2)});
D('morde',(r,t)=>{t('hip',0,-.03,.18);r('torso',.3);r('neck',.55);r('neck2',.4);r('head',-.35);r('jaw',.05);r('armL',-1.4,.2);r('armR',-1.4,-.2);r('foreL',-.3);r('foreR',-.3);r('legL',-.5);r('legR',.4);fur(r,.2,.3)});
D('sacode1',(r,t)=>{r('torso',-.1,.5,.15);r('neck',-.3,.6,.3);r('head',-.1,.5,.3);r('armL',-1.4,.3);r('armR',-1.4,-.3);r('legL',-.4);r('legR',.4);fur(r,.2,.4)});
D('sacode2',(r,t)=>{r('torso',-.1,-.5,-.15);r('neck',-.3,-.6,-.3);r('head',-.1,-.5,-.3);r('armL',-1.4,.3);r('armR',-1.4,-.3);r('legL',-.4);r('legR',.4);fur(r,.2,-.4)});
R.POSES=S;
})(typeof window!=='undefined'?window:globalThis);
