// ONLINE: pênaltis, faltas ou jogo completo contra um amigo, cada um no seu aparelho.
// Fica isolado aqui: os outros arquivos só perguntam ON.on e chamam os ganchos nos pontos da cobrança.
// Na tela de cada um, ele é o Azul e o amigo é o Vermelho. Quem abre a sala bate primeiro.
// Quem defende é o juiz do lance: o aparelho dele recebe o chute, vê se o pulo chegou e avisa o resultado.
// Quem bate vê a bola sair na hora; perto da barreira e do gol ela desacelera até o resultado chegar.
const ON=(()=>{
// ---------- carteiro: leva as mensagens de um aparelho para o outro
// É o banco do Firebase (Realtime Database). As regras de lá só abrem salas/CÓDIGO, e cada mensagem precisa de t, de e p.
// A mensagem vai em texto (j), porque o banco não guarda listas vazias e o placar tem listas.
// Cada um só ouve o que chegou depois de entrar, e apaga a mensagem do amigo depois de ler. Quem criou a sala apaga a sala ao sair.
// A biblioteca do Firebase só é baixada quando alguém abre uma sala: quem não joga online não carrega nada a mais.
const FB='https://www.gstatic.com/firebasejs/12.7.0/',BANCO='https://na-pele-do-craque-default-rtdb.firebaseio.com';
let fb=null;
const firebase=()=>fb||(fb=Promise.all([import(FB+'firebase-app.js'),import(FB+'firebase-database.js')]).then(([a,d])=>({d,db:d.getDatabase(a.initializeApp({databaseURL:BANCO}))})).catch(e=>{fb=null;throw e}));
const CARTEIRO={abre(s,eu,rec,erro){let d=null,db=null,ref=null,off=[],vivo=true;const antes=[];
 const manda=o=>{if(!ref)return void antes.push(o);d.push(ref,{t:o.t,de:o.de,p:o.p,j:JSON.stringify(o)}).catch(()=>{})};
 firebase().then(f=>{if(!vivo)return;d=f.d;db=f.db;const r=d.ref(db,'salas/'+s+'/m');
  // espera conectar: aí o relógio já está acertado com o do servidor, e "depois de entrar" vale para os dois aparelhos
  off.push(d.onValue(d.ref(db,'.info/connected'),q=>{if(!q.val()||ref||!vivo)return;const ini=d.push(r).key;ref=r;
   off.push(d.onChildAdded(d.query(r,d.orderByKey(),d.startAt(ini)),q=>{const v=q.val();if(!v||v.de===eu)return;d.remove(q.ref).catch(()=>{});let o=null;try{o=JSON.parse(v.j)}catch(e){}if(o)rec(o)},()=>vivo&&erro()));
   antes.splice(0).forEach(manda)}))}).catch(()=>vivo&&erro());
 return{manda,fecha(apaga){vivo=false;off.forEach(f=>f());off=[];if(apaga&&d)d.remove(d.ref(db,'salas/'+s)).catch(()=>{})}}}};

const NOME={pen:'Disputa de pênaltis',fal:'Disputa de faltas',mix:'Jogo completo: faltas e, se empatar, pênaltis'};
const LANCE=new Set(['muro','corre','mira','para','chute','pulo','passou','fim']);
let on=false,host=true,sala='',eu='',amigo=null,visto=0,canal=null,bate=0,tenta=0,modo_='pen';
let seq=0,meu=-1,dele=-1,fila=[],acabou=false,rev={eu:false,ele:false},primeira=true,sumiu=false;
// estado do lance atual
let muroOk=false,dica='',P=null,V=null,enviado='',tEnvio=0,tMira=0,parado=0;

const letras=n=>{const a='ABCDEFGHJKMNPQRSTUVWXYZ23456789',r=new Uint32Array(n);crypto.getRandomValues(r);return[...r].map(x=>a[x%a.length]).join('')};
const papel=()=>{try{const o=JSON.parse(sessionStorage.getItem('penaltis-sala'));return o&&o.s===sala?o.p:null}catch(e){return null}};
const guarda=p=>{try{p?sessionStorage.setItem('penaltis-sala',JSON.stringify({s:sala,p})):sessionStorage.removeItem('penaltis-sala')}catch(e){}};
const endereco=()=>location.origin+location.pathname+'?sala='+sala;
const limpa=()=>{if(location.search)history.replaceState(null,'',location.pathname+location.hash)};
const manda=(t,o={})=>{if(canal)canal.manda({n:seq,...o,t,de:eu,p:host?'h':'c'})};

// ---------- telas fora do jogo (usam a mesma abertura do fim de jogo)
function tela(t,p,go,fgo,alt,falt){$('menu').hidden=false;$('menu').className='over';$('acao').hidden=false;$('dif').hidden=true;$('mjr').hidden=true;$('diat').hidden=!p;$('diat').textContent=p||'';$('mt').textContent=t;
 $('go').hidden=!go;if(go){$('go').textContent=go;act.go=fgo}$('alt').textContent=alt;act.alt=falt}
const aviso=(h,p)=>{$('onh').textContent=h;$('onp').textContent=p||'';$('onl').hidden=false};
const semAviso=()=>{$('onl').hidden=true;sumiu=false};

// quem cria a sala espera aqui, com o link para mandar
function espera(){home();tela('Chame um amigo',`${NOME[modo_]}.\nMande este link para ele:\n${endereco()}\nA partida começa assim que ele entrar.`,navigator.share&&touch?'Compartilhar o link':'Copiar o link',compartilha,'Cancelar',sai)}
async function compartilha(){const u=endereco();if(navigator.share&&touch){try{await navigator.share({title:'Na Pele do Craque',text:'Vem jogar comigo no Na Pele do Craque',url:u})}catch(e){}return}
 let ok=false;try{await navigator.clipboard.writeText(u);ok=true}catch(e){const a=document.createElement('textarea');a.value=u;a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();try{ok=document.execCommand('copy')}catch(e){}a.remove()}
 if(ok&&!amigo)$('go').textContent='Copiado! Agora é só mandar'}
// quem chega pelo link vê o convite primeiro: o toque no botão também libera o som
function convite(c){sala=c;const p=papel();tela(p?'Voltar para a partida':'Seu amigo te chamou',p?'':'Uma partida online, cada um no seu aparelho.',p?'Voltar':'Entrar na partida',()=>entra(c),'Agora não',()=>{sala='';limpa();home()})}

// ---------- entrar e sair da sala
function semRede(){if(on&&!acabou)return aviso('Sem conexão','Não consegui falar com o servidor do jogo. Confira a internet.');tela('Sem conexão','Não consegui falar com o servidor do jogo. Confira a internet e tente de novo.',null,null,'Início',sai)}
function abre(){fecha(true);eu=letras(8);canal=CARTEIRO.abre(sala,eu,recebe,semRede);visto=Date.now();bate=setInterval(pulso,1000)}
function cria(m){fecha();modo_=m;sala=letras(5);host=true;guarda('h');history.replaceState(null,'','?sala='+sala);abre();espera()}
function entra(c){sala=c;const p=papel();host=p==='h';if(!p)guarda('c');abre();const t=p?'volta':'entra';let n=0;
 tela('Entrando na sala…','',null,null,'Início',sai);
 const vai=()=>{if(amigo)return clearInterval(tenta);manda(t);n++;if(n===4&&host)espera();if(n===7&&!host)tela('Não encontrei seu amigo','Confira se ele ainda está com o jogo aberto. Vou continuar tentando.',null,null,'Início',sai)};
 tenta=setInterval(vai,1000);vai()}
function fecha(manter){clearInterval(bate);clearInterval(tenta);if(canal)canal.fecha(host&&!manter);canal=null;amigo=null;on=false;fila=[];P=V=null;B.cego=false;semAviso();if(!manter){guarda(null);limpa();sala=''}}
// o aviso de saída precisa de um instante para chegar antes de o canal fechar
function sai(){if(canal){if(amigo)manda('sai');const c=canal,h=host;canal=null;setTimeout(()=>c.fecha(h),1500)}
 if(on&&!acabou){tip('');show();for(const k of['who','power','moves','hold','dive','ef','bm'])$(k).hidden=true;B.live=false;B.p.set(0,-5,0);B.v.set(0,0,0);lugar(null);cv.className=''}
 fecha();home()}
addEventListener('pagehide',()=>{if(canal)manda('tchau')});
// sinal de vida a cada segundo; sem notícia por 5 segundos, o amigo saiu
// sem o amigo por perto, não manda nada: o banco não fica juntando mensagens que ninguém vai ler
function pulso(){if(amigo&&Date.now()-visto<10000)manda('oi');if(amigo&&on&&!acabou&&Date.now()-visto>5000&&!sumiu){sumiu=true;aviso('Seu amigo saiu','Esperando ele voltar. Se ele abrir o link de novo, a partida continua.')}}

// ---------- começo da partida e volta de quem caiu
const espelho=e=>({...e,h:[e.h[1],e.h[0]],fs:e.fs&&[e.fs[1],e.fs[0]]});
function inicia(){const e={modo:modo_,fkm:modo_!=='pen',mix:modo_==='mix',lim:modo_==='mix'?3:5,sp:pontos(),h:[[],[]],fs:null,seq:seq+1};manda('estado',{para:amigo,est:espelho(e)});adota(e)}
// quem ficou manda como está o placar, e os dois recomeçam a cobrança que estava no meio
function retoma(){if(!on||acabou){if(host)inicia();else manda('estado',{para:amigo,est:null});return}
 const e={modo:modo_,fkm:G.fkm,mix:G.mix,lim:G.lim,sp:G.sp,h:G.h.map(a=>[...a]),fs:G.fs,seq:seq+1};manda('estado',{para:amigo,est:espelho(e)});adota(e)}
function adota(e){on=true;modo_=e.modo;acabou=false;rev={eu:false,ele:false};seq=e.seq;meu=dele=seq-1;fila=fila.filter(m=>m.n>=seq);semAviso();clearInterval(tenta);
 Object.assign(G,{inCup:false,fkm:e.fkm,mix:e.mix,lim:e.lim,fs:e.fs,sp:e.sp,diff:1,rv:1,rd:0});$('onl').hidden=true;begin(e.h)}

// ---------- mensagens que chegam
function recebe(m){if(!m||m.de===eu||m.p===(host?'h':'c'))return;const t=m.t,ag=Date.now();
 if(t==='entra'||t==='volta'){if(m.de===amigo)return;if(t==='entra'&&amigo&&ag-visto<5000)return manda('cheia',{para:m.de});amigo=m.de;visto=ag;semAviso();return retoma()}
 if(m.para&&m.para!==eu)return;
 if(t==='cheia')return tela('Essa sala está cheia','Já tem dois jogadores nela. Peça um link novo ao seu amigo.',null,null,'Início',sai);
 if(t==='estado'){amigo=m.de;visto=ag;if(m.est)adota(m.est);else if(host)inicia();return}
 if(m.de!==amigo)return;visto=ag;if(sumiu&&t!=='sai'&&t!=='tchau')semAviso();
 if(t==='pronto'){dele=Math.max(dele,m.n);return segue()}
 if(t==='revanche'){rev.ele=true;if(acabou&&!rev.eu){$('diat').hidden=false;$('diat').textContent='Seu amigo quer jogar de novo.'}if(host&&rev.eu&&acabou)inicia();return}
 if(t==='sai'){amigo=null;if(acabou){$('mt').textContent='Seu amigo saiu';$('diat').hidden=true;$('go').hidden=true}else if(on){sumiu=true;aviso('Seu amigo saiu da partida','A partida acabou aqui.')}return}
 if(t==='tchau'){visto=0;return}
 if(LANCE.has(t)&&on){if(m.n<seq)return;if(m.n>seq)return void fila.push(m);lance(m)}}
// o que acontece durante a cobrança
function lance(m){const t=m.t;
 if(G.me){
  if(t==='muro'){W.off=m.off;W.jump=m.jump;setW();kR.bx=m.bx;if(m.pronto&&!muroOk){muroOk=true;tip(dica)}}
  else if(t==='pulo'){if(!B.done)P=m}
  else if(t==='passou')B.wp=true;
  else if(t==='fim'){V=m;V.ag=Date.now()}}
 else{
  if(t==='corre'&&G.ph==='ready'){G.ph='drun';G.t=0;G.contact=G.run;mira(m.x);tip('')}
  else if(t==='mira')mira(m.x);
  else if(t==='para')G.fr=.45;
  else if(t==='chute')G.chute=m}}
// o corpo de quem bate acompanha a mira dele
const mira=x=>{G.side=Math.abs(x)<.75?0:Math.sign(x)};
const goleiro=k=>({x:k.x,bx:k.bx,py:k.py,th:k.th,k:k.k,u:k.u,mid:k.mid,on:k.on,ty:k.ty,eth:k.eth,ex:k.ex,ey:k.ey,sx:k.sx,dur:k.dur,t:k.t,hang:k.hang,vy:k.vy});

// ---------- ganchos chamados pelas regras
// quem bate agora: o dono da sala nas cobranças pares
const vez=()=>!on||host;
function turno(){B.cego=false;P=V=null;parado=0;enviado='';G.chute=null;
 if(G.me){G.kg={side:0,read:false,feint:false,at:99};muroOk=!W.on;if(W.on){W.jump=true;W.off=0;setW();dica=$('tip').textContent;tip('Seu amigo está arrumando a barreira')}}
 else{Object.assign(G,{side:0,scoop:false,nerv:false,lie:false,stut:0,run:1.2,tell:.45,swap:false});if(!W.on)tip('Seu amigo vai bater')}
 const f=fila.filter(m=>m.n===seq);fila=fila.filter(m=>m.n>seq);for(const m of f)lance(m)}
const pode=()=>muroOk;
function corre(){G.kg={side:0,read:false,feint:false,at:99};tMira=Date.now();manda('corre',{x:G.aim.x})}
const para=()=>manda('para');
function chute(x,y,v,o){B.cego=true;V=null;manda('chute',{x,y,v,o,chip:!!G.chip})}
// do lado de quem defende: a bola sai quando o chute chega; até lá o batedor espera no último passo
function chutou(){const c=G.chute;if(!c){G.t=G.contact;return}G.chute=null;G.scoop=!!c.chip;shoot(c.x,c.y,c.v,c.o||{});if(kB.on){kB.hang=G.scoop?0:kB.t+B.T;assist();pulo()}}
// o pulo vai sem o tempo: do outro lado ele começa contado a partir do contato
const pulo=()=>{const k=kB;manda('pulo',{at:G.clickT,k:{on:true,sx:k.sx,ex:k.ex,ey:k.ey,eth:k.eth,mid:k.mid,ty:k.ty,dur:k.dur,hang:k.hang}})};
const passou=()=>{if(!G.me)manda('passou')};
function veredito(goal,why){if(!G.me)manda('fim',{goal,why,p:B.p.toArray(),v:B.v.toArray(),in:!!B.in,k:goleiro(kB)})}
// onde a bola precisa do resultado: na barreira, enquanto não passou, e na linha do goleiro
const falta=()=>W.on&&!B.wp?DW-((B.p.x-SP.x)*W.U[0]+(B.p.z-SP.z)*W.U[1]):B.p.z-.35;
// no último terço de segundo antes desse ponto o lance entra em câmera lenta, e volta ao normal quando o resultado chega
function ritmo(dt){if(!(G.me&&B.cego&&B.live&&!B.done)||V)return dt;const d=falta(),vel=W.on&&!B.wp?B.v.x*W.U[0]+B.v.z*W.U[1]:-B.v.z;
 if(d<=0){parado+=dt;if(parado>1.5&&parado-dt<=1.5)tip('Esperando o lance chegar…');return 0}return dt*Math.max(.15,Math.min(1,d/Math.max(1,vel)/.3))}
function pre(dt){const ag=Date.now();
 if(G.me){
  if(G.ph==='run'&&ag-tMira>100){tMira=ag;manda('mira',{x:G.aim.x})}
  const rel=G.ph==='run'?G.rt-1.2:G.ph==='flight'?G.t-G.contact:null;
  if(P&&rel!==null&&rel>=P.at){if(!kR.on){kR.t=rel-P.at;kR.vy=0}Object.assign(kR,P.k);P=null}
  if(V&&B.cego){const d=V.why==='wall'?falta():V.why==='save'?B.p.z-.35:B.p.z;if(d<=0||ag-V.ag>1500)aplica()}}
 else{
  if(G.ph==='drun'&&G.fr>0){G.fr-=dt;G.t-=dt*.94}
  if(W.on&&!kB.on&&['muro','ready','drun','flight'].includes(G.ph)){const s=[W.off,W.jump,kB.bx.toFixed(2),G.ph!=='muro'].join();if(s!==enviado&&ag-tEnvio>80){enviado=s;tEnvio=ag;manda('muro',{off:W.off,jump:W.jump,bx:kB.bx,pronto:G.ph!=='muro'})}}}}
// o resultado chegou: a bola e o goleiro ficam como estavam na tela do amigo
function aplica(){const v=V;V=null;P=null;if(parado>1.5)tip('');B.p.fromArray(v.p);B.v.fromArray(v.v);B.in=v.in;B.wp=true;Object.assign(kR,v.k);B.cego=false;finish(v.goal,v.why)}

// fim da cobrança: cada um avisa que terminou, e a próxima só começa quando os dois estão prontos
function proximo(){G.ph='espera';meu=seq;manda('pronto',{n:seq});if(dele<seq)tip('Esperando seu amigo…');segue()}
function segue(){if(G.ph!=='espera'||meu<seq||dele<seq)return;seq++;tip('');decided()?acaba():turn()}
function acaba(){const a=sum(G.h[0]),b=sum(G.h[1]);
 if(G.mix&&G.fkm&&a===b){G.fs=[a,b];G.fkm=false;G.lim=5;begin(null);show('EMPATE!','A decisão vai para os pênaltis.');return}
 end();acabou=true;const F=G.fs,pl=F?`${F[0]} a ${F[1]} (${a} a ${b} nos pênaltis)`:`${a} a ${b}`;
 tela(G.won?`Você venceu! ${pl}`:`Seu amigo venceu: ${pl}`,rev.ele?'Seu amigo quer jogar de novo.':'','Jogar de novo',revanche,'Sair',sai);if(!amigo){$('go').hidden=true;$('mt').textContent='Seu amigo saiu'}$('go').focus()}
function revanche(){if(rev.eu)return;rev.eu=true;manda('revanche');$('go').textContent='Esperando seu amigo…';if(host&&rev.ele)inicia()}

// a página inicial: o botão novo e o link de convite
function menu(){$('go').hidden=false;if(primeira){primeira=false;const s=new URLSearchParams(location.search).get('sala');if(s&&/^[A-Z0-9]{5}$/.test(s))convite(s)}}
$('j3').onclick=()=>{wake();$('j3').blur();cria(modo)};
$('ons').onclick=sai;
return{get on(){return on},get host(){return host},vez,turno,pode,corre,para,chute,chutou,pulo,passou,veredito,ritmo,pre,proximo,acaba,menu,cria,sai}})();
