// REGRAS: times, dificuldade, turnos, cobranças, placar, copa e fim de jogo.
// ---------- times: n nome, c camisa, s calção, lt camisa clara, g goleiro, e estilo do goleiro
const TM=[{n:'Azul',c:'#1f63e0',s:'#ffffff'},{n:'Vermelho',c:'#d92b2b',s:'#ffffff',g:'Nelson Porteira',e:''},
 {n:'Matagal',c:'#14602f',s:'#ffffff',p:'aros',s2:'#1f8a46',g:'Jiboia',e:'gato'},{n:'Laranjal',c:'#e8660c',s:'#1b1b1b',p:'faixa',g:'Bagaço',e:'doido'},{n:'Breu',c:'#1b1b20',s:'#1b1b20',g:'Coruja',e:'vidente'},
 {n:'Canário',c:'#f5c518',s:'#1c4f2a',p:'diagonal',lt:1,g:'Gaiola',e:'gato'},{n:'Vinhedo',c:'#6b2a8c',s:'#ffffff',p:'listras',s2:'#8a45ad',g:'Barrica',e:'muralha'},{n:'Geada',c:'#f3f5f7',s:'#20252b',lt:1,g:'Picolé',e:'vidente'},
 {n:'Rosal',c:'#e0578f',s:'#ffffff',p:'listras',g:'Espinho',e:'gato'},{n:'Barranco',c:'#6d4323',s:'#e9dcc0',p:'faixa',g:'Paredão',e:'muralha'},{n:'Litoral',c:'#0b8a80',s:'#ffffff',p:'aros',s2:'#13aa9e',g:'Siri',e:'doido'},
 {n:'Trilhos',c:'#70777f',s:'#1b1b20',p:'listras',s2:'#555c64',g:'Cancela',e:'muralha'},{n:'Limoeiro',c:'#a6d420',s:'#1b1b1b',p:'metade',s2:'#8ab814',lt:1,g:'Azedo',e:'doido'},{n:'Ourives',c:'#b98a1e',s:'#1b1b20',p:'diagonal',g:'Cofre',e:'muralha'},
 {n:'Areal',c:'#e2cfa0',s:'#6d4323',p:'faixa',lt:1,g:'Miragem',e:'vidente'},{n:'Tijolo',c:'#a5442a',s:'#f3f5f7',p:'metade',s2:'#8a341d',g:'Reboco',e:'gato'}];
const NM={bomba:['Canhão','Marretão','Zé Bomba','Patada'],regua:['Compasso','Professor Ivo','Cirilo Esquadro','Prumo'],breque:['Freio de Mão','Tico Pausa','Marcha Lenta','Semáforo'],colher:['Chico Concha','Pingo','Malandro Davi','Cacá Cobertura'],treme:['Gelatina','Nervosinho','Tremelique','Pudim'],
 foguete:['Rojão','Ligeirinho','Faísca','Bala'],osmar:['Vovô Nestor','Seu Jurandir','Tio Ademar','Capitão Lauro'],canguru:['Mola','Pipoca','Grilo','Gafanhoto'],maestro:['Canhotinha','Violino','Valsa','Poeta'],trator:['Betoneira','Rinoceronte','Jamanta','Locomotiva']};
const BH={bomba:['bomba',1.2,1.15],regua:['regua',.95,.8],breque:['breque',.9,.65],colher:['colher',1,1],treme:['treme',1,1.05],foguete:['',1.1,1],osmar:['',.95,.9],canguru:['',1,1],maestro:['regua',.95,.8],trator:['bomba',1.12,1.1]};
const SH0=SH.map(q=>({...q}));let now=-1;
const seed=n=>()=>((n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),(n^n>>>14)>>>0)/4294967296);
function rival(id,rd=0){const t=TM[id];G.tm=t;$('nb').textContent=t.n;$('game').style.setProperty('--rv',t.c);$('game').style.setProperty('--rt',t.lt?'#15201a':'#fff');if(now===id*10+rd)return;now=id*10+rd;
 for(const q of SH)if(q.h)gone(q.h);gone(gkR);const R2=seed(id*7919+13),pk=a=>a[R2()*a.length|0],kit={shirt:t.c,shorts:t.s,socks:t.c,nc:t.lt?'#15201a':'#fff',c2:t.s2||t.s,pat:t.p||''};let L;
 if(id===1)L=SH0.map(q=>({...q}));else{const st=Object.keys(NM);for(let i=9;i;i--){const j=R2()*(i+1)|0;[st[i],st[j]]=[st[j],st[i]]}const nu=['7','8','9','10','11'];
  L=st.slice(0,5).map((k,i)=>({k,b:BH[k][0],v:BH[k][1],tell:BH[k][2],n:nu[i],name:NM[k][rd],c:{skin:pk([0xf0c19b,0xc98d62,0x8d5a3b,0x5b3724]),hair:k==='osmar'?0xb9bdc2:pk([0x1c1410,0x3a2416,0xd9a441,0x8a3b1c]),hs:pk(['','bald','mohawk','curly','band']),beard:R2()<.35,w:['bomba','trator'].includes(k)?1.17:.94+R2()*.1,tall:.96+R2()*.09,boots:pk([0x15171a,0xf4f4f4,0xffd166,0x58d68d])}}))}
 for(const q of L)q.h=human({...kit,...q.c,num:q.n,nome:q.name.split(' ').slice(q.name.length>13?-1:0).join(' ')});SH.splice(0,SH.length,...L);sht=SH[0].h;
 const d=new T.Color(t.c),hs=d.getHSL({});d.setHSL(hs.h,hs.s,hs.l>.5?hs.l*.42:Math.min(.5,hs.l*1.0+.0));const gk=id===1?0xb01e1e:t.lt?0x23282e:hs.l<.2?0x9aa1a8:0xf0e6cf,lk=gk===0x9aa1a8||gk===0xf0e6cf;
 gkR=human({shirt:gk,shorts:0x23282e,socks:gk,nc:lk?'#15201a':'#fff',skin:pk([0xf0c19b,0xc98d62,0x8d5a3b,0x5b3724]),hs:id===1?'':pk(['','bald','curly','band']),beard:R2()<.4,num:'1',glove:0xffffff,w:t.e==='muralha'?1.22:t.e==='gato'?.9:1,tall:t.e==='muralha'?1.08:1});kR.h=gkR;

 fans([t.c,t.lt?'#8d8f8a':'#f2f2f0',t.s2||t.s],true,{shirt:t.c,shorts:t.s,socks:t.c})}
fans(['#1f63e0','#f2f2f0','#174cae'],false,BL);
// ---------- jogo
const DF=[{read:.05,bias:0,dur:.74,tell:.75,v:[14,17],lie:0,kr:.28,help:.7,pd:.34,sg:.08,trk:.7,bt:.75,sw:.45,ft:.22,fd:.43,fu:.5,fv:[18,20.5]},{read:.3,bias:.15,dur:.55,tell:.6,v:[16.5,20],lie:.08,kr:.34,help:.42,pd:.39,sg:.14,trk:.85,bt:.6,sw:.35,ft:.22,fd:.34,fu:.425,fv:[18.5,21.3]},{read:.4,bias:.3,dur:.5,tell:.42,v:[20,24.5],lie:.18,kr:.36,help:.25,pd:.42,sg:.17,trk:.9,bt:.42,sw:.2,ft:.22,fd:.29,fu:.385,fv:[19.6,22.6]}];
const hard=(l,e)=>{l=cl(l,0,2);const i=Math.min(1,l|0),f=l-i,a=DF[i],b=DF[i+1],o={};for(const k in a)o[k]=Array.isArray(a[k])?a[k].map((x,q)=>lerp(x,b[k][q],f)):lerp(a[k],b[k],f);
 if(e==='muralha'){o.kr+=.05;o.dur*=1.1}if(e==='gato'){o.dur*=.92;o.kr-=.02}if(e==='vidente'){o.read+=.12;o.dur*=1.05}if(e==='doido'){o.ft=.45;o.bt+=.1}return o};
const lugar=(f)=>{if(!f){Object.assign(SP,{x:0,z:11,r:11,th:0});W.on=false}else{Object.assign(SP,{x:f[0],z:f[1],r:Math.hypot(...f),th:Math.atan2(f[0],f[1])});W.on=true;W.n=SP.r<20?5:SP.r<24?4:3;W.side=f[2];W.off=0;W.jump=true;const dx=W.side*2.1-SP.x,l=Math.hypot(dx,SP.z);W.U=[dx/l,-SP.z/l];W.R=[-W.U[1],W.U[0]];setW()}
 const k=f?18:13,c=sun.shadow.camera;Object.assign(c,{left:-k,right:k,top:k,bottom:-k});c.updateProjectionMatrix();sun.target.position.set(f?SP.x*.4:0,0,f?11:6);sun.position.set(sun.target.position.x-16,17,sun.target.position.z+10);cal.visible=!!f;if(f){cal.position.set(W.c[0],.014,W.c[1]);cal.rotation.z=Math.atan2(-W.R[1],W.R[0]);cal.scale.x=W.n*.5+.3}};
const cal=new T.Mesh(new T.PlaneGeometry(1,.07),wl);cal.rotation.x=-Math.PI/2;cal.visible=false;S.add(cal);
const pontos=()=>{const a=[-30,-14,rnd(-6,6),15,31].map(g=>{const r=rnd(18.6,25),t=(g+rnd(-4,4))*Math.PI/180,z=Math.max(17.6,r*Math.cos(t)),x=r*Math.sin(t);return[x,z,Math.abs(x)>2.5?Math.sign(x):ch(.5)?1:-1]});for(let i=4;i;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pista=[...Array(16)].map(()=>{const m=mesh(new T.SphereGeometry(.055,8,6),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.85,fog:false}));m.visible=false;return m});
const G={ph:'menu',h:[[],[]],diff:1,t:0,aim:{x:0,y:1.1},dv:{x:0,y:1.1},sides:[],pow:0,keyH:{}};
const kicks=()=>G.h[0].length+G.h[1].length,sum=a=>a.reduce((x,y)=>x+y,0);
const decided=()=>{const[a,b]=G.h,n=a.length,m=b.length,x=sum(a),y=sum(b),L=G.lim||5;if(n<=L&&m<=L&&(n<L||m<L)){const ra=L-n,rb=L-m;return x>y+rb||y>x+ra}return n===m&&(L===3||x!==y)};
const safe=a=>Math.abs(a.x)<3.5&&a.y<2.28&&(Math.abs(a.x)>2.95||Math.abs(a.x)>2.4&&a.y>1.75);
const critical=()=>{const me=G.me?0:1;for(const r of[0,1]){G.h[me].push(r);const d=decided();G.h[me].pop();if(d)return true}return false};
function turn(){
 lugar(G.fkm?G.sp[Math.floor(kicks()/2)%5]:null);G.cv=0;G.wb=null;kR.reset();kB.reset();B.p.set(SP.x,.11,SP.z);B.v.set(0,0,0);B.live=B.done=B.done2=false;B.hit=null;G.t=0;G.pow=0;G.held=false;G.moved=0;G.resT=0;bulge=null;back.attributes.position.array.set(b0);back.attributes.position.needsUpdate=true;show();
 G.me=(kicks()%2===0)===ON.vez();G.crit=critical();G.cut=false;
 G.ph=G.me?'aim':W.on?'muro':'ready';if(W.on){const g=-W.side*(G.me?.85:.8);(G.me?kR:kB).x=(G.me?kR:kB).bx=g;if(G.me){W.jump=ch([.5,.6,.65][G.diff]);G.aim.x=W.side*2.6;G.aim.y=1.9}}$('ef').hidden=!(W.on&&G.me);$('bm').hidden=!(W.on&&!G.me);$('dt').textContent=W.on?'O ponto amarelo é você; o azul, o pulo':'Pule para o canto, ou fique parado';$('dive').style.bottom='';$('eu').setAttribute('visibility',W.on?'visible':'hidden');efeito();murou();cv.className='live';
 $('power').hidden=!G.me;$('hold').hidden=!(G.me&&touch);$('dive').hidden=G.me;rec=[];bedv(G.crit?1.35:1);$('who').hidden=false;$('who').className=G.me?'az':'';{const w=G.me?AZ[G.oa[G.h[0].length%5]]:SH[G.ord[G.h[1].length%5]];$('wn').textContent=w.n;$('wa').textContent=w.name;if(G.me)G.az=w}$('moves').hidden=!G.me||W.on;G.chip=G.feint=G.bite=G.swap=false;G.fr=0;G.rt=0;moves();$('pin').style.left=0;
 const sd=kicks()>=10?'Alternadas. ':'';
 tip(G.me?sd+(touch?'Arraste para mirar e segure o botão para bater':W.on?'Mire, dê efeito com Q e E, segure o clique e solte no verde':'Mire, segure o clique e solte na faixa verde'):W.on?(touch?'Arrume a defesa e toque em Pronto':'Arrume a defesa e clique quando estiver pronto'):'');
 if(G.me){G.kg=null}else{const d=G.D,r=rnd(),q=G.q=SH[G.ord[G.h[1].length%5]];sht=q.h;
  G.side=r<.43?-1:r<.86?1:0;if(q.b==='regua'&&!G.side)G.side=ch(.5)?1:-1;G.scoop=q.b==='colher'&&ch(.55);if(G.scoop)G.side=0;G.nerv=q.b==='treme'&&(G.crit||G.h[1].length>=4);
  G.stut=q.b==='breque'?rnd(.35,.6):ch(.08)?rnd(.25,.4):0;G.lie=!G.scoop&&q.k!=='bomba'&&ch(d.lie);G.tell=d.tell*q.tell;G.run=ST[q.k].run;G.clickT=null;if(W.on){G.scoop=G.lie=false;G.stut=0;G.nerv=q.b==='treme'}else kB.x=0;G.dv.x=0;G.dv.y=1.1;glove()}
 if(ON.on)ON.turno();sfx('whistle')}
const anda=d=>{if(G.ph==='muro'){W.off=cl(W.off+d*.5,-2.5,2.5);setW();cal.position.set(W.c[0],.014,W.c[1])}},pula=()=>{if(G.ph==='muro'){W.jump=!W.jump;murou()}};
const pronto=()=>{if(G.ph==='muro'&&G.t>.35){G.ph='ready';G.t=.35;$('bm').hidden=true;tip('');return true}};
function scoop(){if(G.fkm)return;if(G.me&&(G.ph==='aim'||G.ph==='run')){G.chip=!G.chip;moves()}}
function feint(){if(G.fkm||G.ph!=='run'||G.feint||G.rt<.3)return;G.feint=true;G.fr=.45;moves();const k=G.kg;if(!k.read&&k.side&&ch(G.D.bt))G.bite=.12;else if(ch(.35))k.read=true;if(ON.on)ON.para()}
function press(){if(G.ph==='aim'){if(ON.on&&!ON.pode())return;G.ph='run';G.t=G.rt=0;moves();G.held=true;G.a0={...G.aim};
  const s=G.sides,bias=s.length>1?cl(sum(s.slice(-4))/4,-.6,.6):0,r=rnd(),g=r<.12?0:ch(.5+bias*G.D.bias)?1:-1,d=G.D;
  G.kg={side:g,read:ch(d.read+(G.chips||0)*.18),feint:ch(d.ft),at:rnd(-.07,.05)};tip('');if(ON.on)ON.corre()}}
function release(){if(G.ph==='run'&&G.held)G.held=false}
function jump(){if((G.ph==='drun'||G.ph==='flight')&&!G.me&&!kB.on){G.clickT=G.t-G.contact;kB.dive(G.dv.x,G.dv.y,W.on?G.D.pd*(.85+.27*Math.abs(G.dv.x-kB.x)):G.D.pd);if(B.live){kB.hang=G.scoop?0:B.T-G.clickT;assist()}if(ON.on)ON.pulo()}}
function assist(){const h=G.D.help*(W.on?.8:1);if(kB.mid||Math.abs(B.tx-kB.sx)<.75||Math.sign(kB.eth)!==Math.sign(B.tx-kB.sx)||Math.abs(B.tx)>3.7||B.ty>2.5)return;kB.target(lerp(G.dv.x,B.tx,h),lerp(G.dv.y,B.ty,h))}
function shoot(x,y,v,o={}){const dx=x-SP.x,d=W.on?Math.hypot(dx,SP.z):Math.hypot(dx,y-.11,SP.z),t=d/v,g=o.g||9.8,ax=o.ax||0;B.g=g;B.ax=ax;B.low=!!o.low;B.wp=false;G.wb=W.on?cruza(x,y,v,o):null;B.v.set(dx/t-.5*ax*t,o.low?0:(y-.11)/t+.5*g*t,-SP.z/t);B.live=true;B.T=t;B.tx=x;B.ty=y;B.sp=v;G.ph='flight';$('power').hidden=$('hold').hidden=$('moves').hidden=$('ef').hidden=true;tip('');sfx('kick');if(ON.on&&G.me)ON.chute(x,y,v,o)}
function myFalta(){const a=G.aim,p=G.pow,over=Math.max(0,p-.85)/.15,late=Math.min(.5,G.moved*.07),sg=G.D.sg*1.55+over*.4+late,low=a.y<.34,v=14+12*p,o={g:FG,ax:G.cv*AX,low},x=a.x+ret.sx+gau()*sg,y=low?.11:Math.max(.36,a.y+ret.sy+gau()*sg*.7+over*rnd(.4,1.3));
 G.over=over;G.late=late;shoot(x,y,v,o);
 // o goleiro vê tarde por causa da barreira e, no começo, lê a bola como se não tivesse efeito
 const k=G.kg,reta=SP.x+B.v.x*B.T,er=cl((1-G.D.trk)*2,.12,.6);k.at=G.D.fd+(G.wb.em?.1:0)+Math.abs(G.cv)*.1+rnd(-.04,.05);k.tx=cl(lerp(x,reta,er)+gau()*.25,-3.4,3.4);k.ty=cl(lerp(1.1,y,.8)+gau()*.2,.15,2.4);k.dur=Math.max(G.D.fu*(.6+.24*Math.abs(k.tx-kR.x)),B.T-k.at-.04);if(!G.wb.em&&G.pow>.68)k.at+=.12}
function suaFalta(){const D=G.D,q=G.q,sd=W.side,b=q.b,T1=['cima','curva','aberto','rasteiro'];let tp=b==='bomba'?(ch(.55)?'aberto':'cima'):b==='regua'?(ch(.6)?'curva':'cima'):b==='colher'?'cima':b==='breque'?(ch(.55)?'rasteiro':'curva'):T1[Math.random()*4|0];
 const des=kB.x*-sd;if(des<.1&&ch(.6))tp='aberto';else if(des>1.5&&tp==='aberto')tp=ch(.5)?'cima':'curva';if(tp==='rasteiro'&&!W.jump&&ch(.6))tp='cima';
 let v=rnd(...D.fv)*(1+(q.v-1)*.6),x,y,o={g:FG,ax:0};
 if(tp==='cima'){x=sd*rnd(1.7,3.3);y=rnd(1.1,2.2);o.ax=rnd(-4,4);while(v>15.5&&cruza(x,y,v,o).folga<.12)v-=.4}
 else if(tp==='curva'){x=sd*rnd(2.3,3.35);y=rnd(.4,1.9);let m=0;while(m<15&&cruza(x,y,v,o).bate){m+=.5;o.ax=-sd*m}if(cruza(x,y,v,o).bate){y=rnd(1.5,2.2);while(v>15.5&&cruza(x,y,v,o).folga<.12)v-=.4}}
 else if(tp==='aberto'){x=-sd*rnd(1.3,3.3);y=ch(.5)?rnd(.4,1):rnd(1,2.1);v*=1.08;o.ax=rnd(-3,3);let m=0;while(m<15&&cruza(x,y,v,o).bate){m+=.5;o.ax=sd*m}}
 else{x=sd*rnd(1.2,3.1);y=.11;o.low=true}
 if(G.nerv&&G.crit){v*=.9}const e=ch(G.nerv?.35:.1);x+=gau()*(e?.8:.12);if(!o.low)y=Math.max(.36,y+(e?rnd(-.3,1.2):gau()*.1));G.tp=tp;shoot(x,y,v,o);if(kB.on){kB.hang=kB.t+B.T;assist()}}
function myKick(){if(W.on)return myFalta();const a=G.aim,p=G.pow,over=Math.max(0,p-.85)/.15,late=Math.min(.4,G.moved*.09),sg=G.D.sg+over*.38+late;
 if(G.chip){G.over=G.late=0;G.chips++}
 const x=G.chip?cl(gau()*.17,-.4,.4):a.x+ret.sx+gau()*sg,y=G.chip?rnd(1.2,1.65):Math.max(.11,a.y+ret.sy+gau()*sg*.7+over*rnd(.3,1)),v=G.chip?10.2:(15+18*p)*(G.feint?.94:1);G.over=G.chip?0:over;G.late=G.chip?0:late;shoot(x,y,v);
 G.sides.push(Math.abs(x)<.75?0:Math.sign(x));if(kR.on)return;const k=G.kg,d=G.D,real=Math.abs(x)<.75?0:Math.sign(x);
 const sees=k.read||(B.T>.6&&!G.chip);if(sees){k.side=real;k.at=B.T>.6&&!G.chip?.14:.07}
 const ok=k.side===real;k.tx=k.side===0?0:ok?lerp(k.side*2.6,x,G.D.trk)+gau()*.2:k.side*rnd(2.2,3);k.ty=ok?cl(lerp(1,y,.75)+gau()*.2,.15,2.35):rnd(.3,1.7);k.tx=cl(k.tx,-3.4,3.4)}
function theirKick(){if(W.on)return suaFalta();const d=G.D;const q=G.q,br=q.b==='breque';let s=G.side;G.swap=false;
 if(!G.scoop&&kB.on&&kB.t>(br?.08:G.D.sw)&&ch(br?.92:.75)){s=kB.mid?(ch(.5)?1:-1):-Math.sign(kB.eth);G.swap=true}
 let x=s?s*rnd(1.7,3.2):rnd(-.4,.4),y=ch(.6)?rnd(.15,.9):rnd(.9,2.1),v=rnd(...d.v)*q.v,out=.06;
 if(q.b==='bomba'){y=rnd(.7,2.25);if(s)x=s*rnd(1.3,2.9);out=.15}
 if(q.b==='regua'){x=s*rnd(2.6,3.35);out=.05}
 if(G.nerv){v*=.85;out=.42}
 if(G.scoop){x=rnd(-.25,.25);y=rnd(1.2,1.6);v=10.2;out=.04}
 if(ch(out)){if(G.scoop||ch(.55))y=rnd(2.65,3.4);else x=(s||1)*rnd(3.85,4.5)}else if(!G.scoop){x+=gau()*.07;y+=gau()*.06}
 shoot(x,Math.max(.11,y),v);if(kB.on){kB.hang=G.scoop?0:kB.t+B.T;if(!G.swap)assist()}}
function finish(goal,why){if(B.done)return;B.done=true;G.ph='result';G.resT=0;G.h[G.me?0:1].push(goal?1:0);hud();if(ON.on)ON.veredito(goal,why);
 const good=G.me===goal;G.joy=good?1:.35;let h,p='';
 if(W.on){const c=G.wb,ef=Math.abs(G.me?G.cv:B.ax/AX)>.4,como=B.low?'por baixo da barreira':c.em?'por cima da barreira':ef?'com efeito, por fora da barreira':'direto, sem passar pela barreira',A_=t=>t[0].toUpperCase()+t.slice(1);
  if(goal){h=G.me&&(B.low||c.em||ef)?'GOLAÇO!':'GOL!';p=G.me?A_(como)+'.':G.clickT==null?`${A_(como)}. Você não pulou.`:A_(como)+'.'}
  else if(why==='wall'){h='NA BARREIRA!';p=G.me?(B.low?'A barreira não pulou.':G.pow>.72?'Foi reta demais. Com menos força, a bola sobe e cai.':'Mire mais alto ou dê efeito para contornar.'):'A barreira segurou.'}
  else if(why==='save'){h=G.me?'PEGOU!':'DEFENDEU!';p=G.me?(c.em?'O goleiro viu a tempo e chegou.':'O goleiro estava desse lado.'):'Que defesa!'}
  else if(why==='post'){h='NA TRAVE!';p=G.me?'Faltaram centímetros.':'A trave salvou você.'}
  else{h='PRA FORA!';p=G.me?(G.over>.2?'Força demais. Solte antes da faixa vermelha.':G.late>.15?'Você mudou a mira em cima da hora.':'Passou perto.'):'Ele mandou para fora.'}}
 else if(goal){h=G.me&&G.chip?'GOLAÇO!':'GOL!';if(G.me&&G.chip)p='De cavadinha, com o goleiro no chão.';else if(G.me&&G.bite!==false)p='A paradinha derrubou o goleiro.';else if(G.me)p=kR.mid||Math.sign(kR.eth)!==Math.sign(B.tx)?'Goleiro para um lado, bola para o outro.':'Ele acertou o canto, mas não alcançou.';
  else{const c=G.clickT,hi=Math.abs(B.ty-kB.ty)>.7;p=G.scoop?(c==null?'Cavadinha, e por pouco você não alcançou.':'Cavadinha no meio! Contra ele, às vezes vale ficar parado.'):c==null?'Você não pulou.':G.swap?(G.q.b==='breque'?'Caiu na paradinha! Espere ele sair da pausa.':'Você pulou cedo e ele trocou de lado.'):Math.sign(G.dv.x)!==Math.sign(B.tx)&&Math.abs(G.dv.x)>.75?(G.lie?'O corpo dele enganou: o chute foi no outro canto.':'O chute foi no outro canto.'):c>.15?'Canto certo, mas você pulou atrasado.':hi?(B.ty>kB.ty?'Canto certo, mas a bola foi mais alta.':'Canto certo, mas a bola foi mais baixa.'):'Você chegou perto, mas a bola passou.'}}
 else if(why==='save'){h=G.me?'PEGOU!':'DEFENDEU!';p=G.me?(G.chip?'Ele ficou parado e a cavadinha virou vexame.':B.T>.6?'Faltou força: deu tempo de o goleiro reagir.':safe({x:B.tx,y:B.ty})?'Foi buscar no canto! Defesaça.':Math.abs(B.tx)<1.2?'Bateu no meio, ficou fácil para ele.':'Ele acertou o lado e chegou na bola.'):G.scoop?'Você esperou e a cavadinha morreu na sua mão.':G.nerv?'Ele tremeu e você cresceu.':'Que defesa!'}
 else if(why==='post'){h='NA TRAVE!';p=G.me?'Faltaram centímetros.':'A trave salvou você.'}
 else{h='PRA FORA!';p=G.me?(G.over>.2?'Força demais. Solte antes da faixa vermelha.':G.late>.12?'Você mudou a mira em cima da hora e perdeu precisão.':'Mirou perto demais do limite.'):G.nerv?'As pernas tremeram.':'Ele isolou.'}
 show(h,p);tip('');$('power').hidden=$('dive').hidden=$('hold').hidden=$('moves').hidden=$('who').hidden=$('ef').hidden=$('bm').hidden=true;sfx(good?'cheer':'ooh');if(!good&&goal)sfx('away');bedv(good?1.25:.9)}
const next=()=>{$('who').hidden=true;tip('');ON.on?ON.proximo():DIA.on?DIA.segue():decided()?end():turn()};
function replay(){show();if(!G.me&&G.joy!==1||!rec.length)return next();$('who').hidden=true;const c=rec.find(f=>f.a.tt>=0)||rec[0];if(!G.me)rec=rec.filter(f=>f.a.tt>-1);if(W.on)rec=rec.filter(f=>f.a.tt>-.9);G.ph='replay';G.ri=0;G.rt2=rec[0].t;tip(touch?'Replay. Toque para pular':'Replay. Clique para pular')}
const skip=()=>{if(G.ph==='party'&&G.t>.25||G.ph==='replay'&&G.t>.1){next();return true}};
const RN=['Oitavas de final','Quartas de final','Semifinal','Final'],NA=['nas oitavas','nas quartas','na semifinal','na final'];
let K=null;const LV=[[0,.2,.4,.65],[.75,1.05,1.35,1.65],[1.4,1.65,1.85,2]];
const mine=()=>K.b[K.r].find(m=>m[0]===0||m[1]===0),foe=()=>{const m=mine();return m[0]===0?m[1]:m[0]};
let modo='pen';const fmt=()=>modo;
function newCup(f){const o=[];for(let i=2;i<16;i++)o.push(i);for(let i=o.length-1;i;i--){const j=Math.random()*(i+1)|0;[o[i],o[j]]=[o[j],o[i]]}const a=o.slice(0,7),b=o.slice(7);a.splice(Math.random()*8|0,0,0);b.splice(Math.random()*8|0,0,1);const t=[...a,...b];
 K={d:G.diff,f:f||fmt(),r:0,o:'',b:[[],[],[],[]]};for(let i=0;i<16;i+=2)K.b[0].push([t[i],t[i+1],null,null])}
const fake=(p=.74)=>{const h=[[],[]];for(;;){h[0].push(+ch(p));if(fin(h))break;h[1].push(+ch(p));if(fin(h))break}return h.map(sum)};
const fin=h=>{const o=G.h,l=G.lim;G.h=h;G.lim=5;const d=decided();G.h=o;G.lim=l;return d};
const venceu=(m,q)=>m[2]!==m[3]?m[2+q]>m[3-q]:m[4+q]>m[5-q],faltas3=()=>[0,0].map(()=>+ch(.42)+ch(.42)+ch(.42));
function roll(){for(const m of K.b[K.r])if(m[2]===null){if(K.f==='pen'||K.f==='fal')[m[2],m[3]]=fake(K.f==='pen'?.74:.42);else{[m[2],m[3]]=faltas3();if(m[2]===m[3])[m[4],m[5]]=fake()}}if(K.r<3){const w=K.b[K.r].map(m=>venceu(m,0)?m[0]:m[1]);for(let i=0;i<w.length;i+=2)K.b[K.r+1].push([w[i],w[i+1],null,null])}}
function settle(a,b,pa,pb){const m=mine(),c=m[0]===0;[m[2],m[3]]=c?[a,b]:[b,a];if(pa!==undefined)[m[4],m[5]]=c?[pa,pb]:[pb,pa];roll();if(a>b||pa>pb){if(K.r===3)K.o='champ';else K.r++}else{K.o='out';K.at=K.r;while(K.r<3){K.r++;roll()}}keep('copa',K.o?null:K)}
function jogoCopa(){const f=K.f||'mix';G.inCup=true;G.fkm=f!=='pen';G.mix=f==='mix';G.lim=G.mix?3:5;G.fs=null;G.sp=pontos();keep('jogou',1);begin()}
function decisao(){G.fs=G.h.map(sum);G.fkm=false;G.lim=5;begin(null,G.ord,G.oa)}
function falta(x){if(x!==undefined)G.mix=!!x;G.lim=G.mix?3:5;G.fs=null;G.inCup=false;G.fkm=true;G.sp=pontos();G.rv=1+(Math.random()*15|0);G.rd=Math.random()*4|0;keep('jogou',1);begin()}
function friendly(){G.mix=false;G.lim=5;G.fs=null;G.inCup=G.fkm=false;keep('jogou',1);begin()}
function end(){const a=sum(G.h[0]),b=sum(G.h[1]),emp=G.mix&&G.fkm&&a===b,F=G.fs,pl=F?`${F[0]} a ${F[1]} (${a} a ${b} nos pênaltis)`:`${a} a ${b}`,w=G.won=emp?null:a>b;G.ph='over';bedv(w?1.3:.95);B.p.set(0,-5,0);B.v.set(0,0,0);B.live=false;show();$('menu').hidden=false;$('menu').className='over';$('acao').hidden=false;tip('');for(const k of['who','power','moves','hold','dive','ef','bm'])$(k).hidden=true;lugar(null);cv.className='';G.champ=false;
 if(emp){$('dif').hidden=true;$('mt').textContent=`${a} a ${b}. Vai para os pênaltis!`;$('go').textContent='Ir para os pênaltis';act.go=decisao;$('alt').textContent=G.inCup?'Sair da copa':'Início';act.alt=home}
 else if(G.inCup){F?settle(...F,a,b):settle(a,b);G.champ=K.o==='champ';$('dif').hidden=true;$('mt').textContent=G.champ?`Azul campeão! ${pl}`:w?`Azul passou: ${pl}`:`Deu ${G.tm.n}: ${pl}`;
  $('go').textContent=G.champ?'Nova copa':'Ver a chave';act.go=G.champ?()=>{newCup(K.f);keep('copa',K);bracket()}:bracket;$('alt').textContent='Início';act.alt=home;if(G.champ){sfx('cheer');setTimeout(()=>sfx('cheer'),1600)}}
 else{$('dif').hidden=false;$('mt').textContent=`${w?'Vitória do Azul':'Deu '+G.tm.n}: ${pl}`;$('go').textContent='Jogar de novo';act.go=G.fkm||G.mix?()=>falta():friendly;$('alt').textContent='Início';act.alt=home}
 $('go').focus()}
function begin(h,o,oa){if(G.inCup)rival(foe(),K.r);else G.fkm?rival(G.rv,G.rd):rival(1);G.D=G.inCup?hard(LV[K.d][K.r]*(G.fkm?(G.mix?.5:.62):G.mix?.92:1),G.tm.e):hard(G.diff,G.fkm?G.tm.e:'');G.champ=false;G.h=h||[[],[]];G.ord=o||shuffle();G.oa=oa||shuffle();G.chips=0;G.sides=[];$('menu').hidden=$('cup').hidden=true;$('score').hidden=false;hud();decided()?(ON.on?ON.acaba():end()):turn()}
// ---------- passo do jogo: o que acontece a cada instante
function step(dt){if(G.ph==='meia')return MEIA.step(dt);if(ON.on){dt=ON.ritmo(dt);ON.pre(dt)}clock+=dt;G.t+=dt;const a=['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].map(k=>G.keyH[k]||0);if(a.some(Boolean))nudge((a[0]-a[1])*dt*420,(a[2]-a[3])*dt*420);
 const tr=G.crit?.075:.02;ret.sx=Math.sin(clock*2.3)*tr+Math.sin(clock*5.1)*tr*.5;ret.sy=Math.cos(clock*2.9)*tr*.8;
 if(W.on&&G.ph==='aim'&&G.t>4&&G.t-dt<=4)tip('');
 if(W.on){const kh=k=>G.keyH[k]||0;if(G.me&&(G.ph==='aim'||G.ph==='run')){const d=kh('KeyE')-kh('KeyQ');if(d){G.cv=cl(G.cv+d*dt*1.5,-1,1);efeito()}}if(!G.me&&!kB.on){const d=kh('KeyA')-kh('KeyD');if(d)kB.bx=cl(kB.bx+d*dt*2.6,-3.1,3.1);$('eu').setAttribute('cx',-kB.bx)}if(G.ph==='muro'&&G.t>25)pronto()}
 if(G.ph==='run'){const pz=G.fr>0;if(pz)G.fr-=dt;G.rt+=dt*(pz?.06:1);if(G.held)G.pow=Math.min(1,G.rt);$('pin').style.left=G.pow*100+'%';const k=G.kg;
  if(G.rt>.5&&!kR.on&&!W.on){const to=k.read||!k.side?0:(k.feint?-1:1)*k.side;kR.tell+=(to-kR.tell)*Math.min(1,dt*9)}
  if(G.bite!==false&&!kR.on&&(G.bite-=dt)<=0)kR.dive(k.side*rnd(2.3,3),rnd(.3,1.6),G.D.dur);
  if(G.rt>=1.2){G.held=false;G.contact=G.t;myKick()}}
 else if(G.ph==='ready'){if(G.t>1.1&&!ON.on){G.ph='drun';G.t=0;G.contact=G.run+G.stut}}
 else if(G.ph==='drun'&&G.t>=G.contact)ON.on?ON.chutou():theirKick();
 if(G.ph==='flight'&&G.me&&!ON.on){const k=G.kg;if(!kR.on&&G.t-G.contact>=k.at)kR.dive(k.tx,k.ty,k.dur||G.D.dur)}
 if(G.ph==='result'){G.resT+=dt;const good=G.joy===1;if(G.resT>(good?1.25:1.7)){if(good&&!B.done2){B.done2=true;G.ph='party';G.t=0;show();$('who').hidden=false;$('wn').textContent=G.me?G.az.n:'1';$('wa').textContent=G.me?G.az.name:'Nosso goleiro';$('who').className='az'}else replay()}}
 else if(G.ph==='party'){if(G.t>2.1)replay()}
 else if(G.ph==='replay'){const f=rec[G.ri],tt=f?f.a.tt:9;G.rt2+=dt*(tt<-.3?1:tt<G.fin?(W.on?.5:.4):.6);while(G.ri<rec.length&&rec[G.ri].t<G.rt2)G.ri++;if(G.ri>=rec.length)next()}
 if(G.ph==='replay')return; kR.step(dt);kB.step(dt);if(B.live)physics(dt);
 if(['run','drun','flight'].includes(G.ph)||G.ph==='result'&&G.resT<.75){const K=G.me?kR:kB;if(B.done&&G.resT<dt*1.5)G.fin=G.t-G.contact;rec.push({t:clock,a:anim(),b:ball.quaternion.toArray(),p:B.p.toArray(),v:B.v.toArray(),k:{x:K.x,py:K.py,th:K.th,k:K.k,mid:K.mid,on:K.on,ty:K.ty,eth:K.eth},n:bulge&&{...bulge}})}
 if(G.ph!=='replay')netw(dt)}
