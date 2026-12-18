// INTERFACE: placar, mensagens, menu, tela da copa, botões, mouse, teclado e toque.
// ---------- telas
const dots=(id,a,o)=>{const base=Math.max(a.length,o.length)>5||(a.length===5&&o.length===5)?Math.floor((Math.max(a.length,o.length,6)-1)/5)*5:0;$(id).innerHTML=[0,1,2,3,4].slice(0,G.lim||5).map(i=>{const v=a[base+i];return`<span class="${v===1?'g':v===0?'m':''}"></span>`}).join('')};
const hud=()=>{if(DIA.on)return DIA.placar();$('na').textContent=(ON.on?'Você':'Azul')+(G.fs?` (${G.fs[0]})`:'');$('nb').textContent=(ON.on?'Amigo':G.tm.n)+(G.fs?` (${G.fs[1]})`:'');$('sa').textContent=sum(G.h[0]);$('sb').textContent=sum(G.h[1]);dots('da',G.h[0],G.h[1]);dots('db',G.h[1],G.h[0])};
const tip=t=>{$('tip').textContent=t;$('tip').className=t.startsWith('Replay')?'rp':''};
const show=(h,p)=>{const m=$('msg');m.textContent='';m.className='';if(h){const a=document.createElement('h2');a.textContent=h;const b=document.createElement('p');b.textContent=p||'';m.append(a,b);void m.offsetWidth;m.className='in'}};
const glove=()=>$('glv').setAttribute('transform',`translate(${-G.dv.x} ${-G.dv.y})`);
const moves=()=>{const c=$('mc'),p=$('mp');c.setAttribute('aria-pressed',!!G.chip);p.setAttribute('aria-pressed',!!G.feint);p.disabled=G.ph!=='run'&&!G.feint};
const efeito=()=>{$('ep').style.left=50+G.cv*50+'%'},murou=()=>{$('bj').setAttribute('aria-pressed',W.jump);$('bt').textContent=W.jump?'Barreira pula':'Barreira fica no chão'};
function bracket(){$('menu').hidden=true;$('cup').hidden=false;G.ph='menu';cv.className='';$('score').hidden=true;const done=K.o,f=done?null:TM[foe()];
 $('ct').textContent=done?`Azul caiu ${NA[K.at]}`:RN[K.r];
 const lm=K.b[3][0];$('cs').textContent=done?`Campeão: ${TM[venceu(lm,0)?lm[0]:lm[1]].n}`:`Azul contra ${f.n}. No gol deles: ${f.g}. ${K.f==='pen'?'Disputa de pênaltis.':K.f==='fal'?'São 5 faltas para cada time.':'São 3 faltas para cada time, e o empate vai para os pênaltis.'}`;
 $('br').innerHTML=RN.map((n,r)=>`<div><h2>${['Oitavas','Quartas','Semi','Final'][r]}</h2><div>${Array.from({length:8>>r},(_,i)=>{const m=K.b[r][i];return`<p class="${m&&(m[0]===0||m[1]===0)?'me':''}">${[0,1].map(q=>{if(!m)return'<span><i></i>&nbsp;</span>';const t=TM[m[q]],w=m[2]===null?'':venceu(m,q)?'w':'x';return`<span class="${w}"><i style="background:${t.c}"></i>${t.n}<b>${m[2]===null?'':m[2+q]+(m[4]===undefined?'':` (${m[4+q]})`)}</b></span>`}).join('')}</p>`}).join('')}</div></div>`).join('');
 $('cg').textContent=done?'Nova copa':'Ir para o jogo';$('cq').textContent=done?'Voltar ao início':'Sair';$('cn').hidden=!!done||!K.r;$('cg').focus({preventScroll:true});$('cup').scrollTop=0}
// página inicial: escolhe o modo, e a cena ao fundo (VITRINE) acompanha
const MODOS={pen:'Cinco cobranças para cada lado. Você bate, depois veste as luvas e defende.',fal:'Faça a bola passar pela barreira com efeito. Na defesa, quem arruma a barreira é você.',meia:'Conduza, passe e finalize contra uma defesa inteira. São cinco jogadas para fazer o máximo de gols.',mix:'Três faltas para cada time. Se empatar, a decisão vai para os pênaltis.'};
const radios=[...document.querySelectorAll('[name=f]')];let salva=null,certeza=false;
function escolhe(m){modo=m;certeza=false;radios.find(r=>r.value===m).checked=true;$('md').textContent=MODOS[m];$('j1').textContent='Jogar';$('j2').hidden=$('j3').hidden=m==='meia';const s=salva&&salva.f===m;$('j2').textContent=s?`Continuar a copa (${RN[salva.r].toLowerCase()})`:'Jogar a copa';VITRINE.mostra(m)}
// o nome do jogo passa para a barra do alto quando a capa sai da tela
$('menu').addEventListener('scroll',()=>$('menu').classList.toggle('rolou',$('menu').scrollTop>160),{passive:true});
function home(){G.ph='menu';G.inCup=false;$('cup').hidden=$('score').hidden=$('acao').hidden=true;$('menu').hidden=$('dif').hidden=false;$('menu').className='';$('menu').scrollTop=0;cv.className='';$('mt').textContent='Escolha o seu jogo';MEIA.menu();DIA.menu();salva=keep('copa');escolhe(modo);ON.menu()}
for(const r of radios)r.onchange=()=>{para();escolhe(r.value)};
$('j1').onclick=()=>{wake();$('j1').blur();modo==='meia'?MEIA.comeca():unico()};
// começar outra copa apaga a salva, então pede um segundo toque
$('j2').onclick=()=>{if(salva&&salva.f!==modo&&!certeza){certeza=true;$('j2').textContent='Apagar a copa salva?';return}wake();$('j2').blur();if(salva&&salva.f===modo){K=salva;bracket()}else nova()};
// enquanto ninguém mexe, a página vai mostrando um modo de cada vez
let vez=0;const para=()=>clearInterval(vez);if(!calm){vez=setInterval(()=>{if(G.ph!=='menu'||$('menu').hidden||salva)return para();if(document.hidden||$('menu').scrollTop>80)return;const i=radios.findIndex(r=>r.value===modo);escolhe(radios[(i+1)%4].value)},9000);for(const e of['pointerdown','keydown'])addEventListener(e,para,{once:true});$('capa').addEventListener('pointermove',para,{once:true})}
const nova=()=>{keep('fmt',fmt());newCup();keep('copa',K);bracket()},unico=()=>{const f=fmt();keep('fmt',f);f==='pen'?friendly():falta(f==='mix')}
const act={};
const wake=()=>{sound();A&&A.resume();G.diff=+document.querySelector('[name=d]:checked').value};
for(const k of['go','alt'])$(k).onclick=()=>{wake();$(k).blur();act[k]()};
$('cg').onclick=()=>{wake();$('cg').blur();if(K.o){G.diff=K.d;newCup(K.f);keep('copa',K);bracket()}else jogoCopa()};$('cq').onclick=home;$('cn').onclick=()=>{wake();modo=K.f;nova()};
// ---------- entrada
const ray=new T.Raycaster(),v2=new T.Vector2(),pl=new T.Plane(new T.Vector3(0,0,1),0),hitv=new T.Vector3();let last=null;
const bound=a=>{a.x=cl(a.x,-4.4,4.4);a.y=cl(a.y,.11,3.2)};
const nudge=(dx,dy)=>{if(G.ph==='aim'||G.ph==='run'){const k=2*Math.tan(C.fov*Math.PI/360)*Math.hypot(C.position.x,C.position.z)/innerHeight;G.aim.x+=dx*k;G.aim.y-=dy*k;bound(G.aim);if(G.ph==='run'&&G.t>.3&&!G.feint)G.moved+=Math.hypot(dx,dy)*k}
 else if(!G.me&&!kB.on){G.dv.x=cl(G.dv.x-dx*9/Math.min(innerWidth,900),-3.35,3.35);G.dv.y=cl(G.dv.y-dy*4/Math.min(innerHeight,600),.15,2.35);glove()}};
const move=e=>{const n=[e.clientX,e.clientY],t=e.pointerType==='touch';
 if(!t&&G.ph==='aim'){v2.set(n[0]/innerWidth*2-1,1-n[1]/innerHeight*2);ray.setFromCamera(v2,C);if(ray.ray.intersectPlane(pl,hitv)){G.aim.x=hitv.x;G.aim.y=hitv.y;bound(G.aim)}}
 else if(!t&&!G.me&&!kB.on&&['muro','ready','drun','flight'].includes(G.ph)){const w=Math.min(innerWidth,1000);G.dv.x=-cl((n[0]-innerWidth/2)/(w*.27),-1,1)*3.35;G.dv.y=cl(.15+(innerHeight*.8-n[1])/(innerHeight*.55)*2.2,.15,2.35);glove()}
 else if(last)nudge((n[0]-last[0])*(t?1.5:1),(n[1]-last[1])*(t?1.5:1));last=n};
cv.addEventListener('pointermove',move);
cv.addEventListener('pointerdown',e=>{if(skip()){last=null;return}last=[e.clientX,e.clientY];if(e.pointerType!=='touch'&&e.button===0){move(e);if(!pronto()){press();jump()}}});
addEventListener('pointerup',e=>{if(e.pointerType==='touch'){if(e.target===cv){jump();last=null}}else release()});
cv.addEventListener('mousedown',e=>{if(e.button===2)scoop()});addEventListener('mouseup',e=>{if(e.button===0)release()});
for(const[i,f]of[['mc',scoop],['mp',feint]]){$(i).addEventListener('pointerdown',e=>{e.preventDefault();f()});$(i).addEventListener('click',e=>{if(!e.detail)f()})}
$('hold').addEventListener('pointerdown',e=>{e.preventDefault();press()});for(const k of['pointerup','pointercancel','pointerleave'])$('hold').addEventListener(k,release);
cv.addEventListener('contextmenu',e=>e.preventDefault());$('hold').addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{if(e.target.type==='range')return;if(e.code==='KeyM'&&!e.repeat)toggle();if(!$('menu').hidden||!$('cup').hidden)return;if(e.key.startsWith('Arrow')){G.keyH[e.key]=1;e.preventDefault()}if(['KeyA','KeyD','KeyQ','KeyE'].includes(e.code))G.keyH[e.code]=1;if(!e.repeat&&G.ph==='muro'){if(e.code==='KeyQ')anda(1);if(e.code==='KeyE')anda(-1);if(e.code==='KeyW')pula()}if(!e.repeat&&e.code==='KeyQ')scoop();if(!e.repeat&&e.code==='KeyE')feint();if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();if(!e.repeat&&!skip()&&!pronto()){press();jump()}}});
const seg=(id,k,f)=>{const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();if(f)f();else G.keyH[k]=1});for(const q of['pointerup','pointercancel','pointerleave'])b.addEventListener(q,()=>delete G.keyH[k]);b.addEventListener('click',e=>{if(!e.detail&&f)f()});b.addEventListener('contextmenu',e=>e.preventDefault())};
seg('e0','KeyQ');seg('e1','KeyE');seg('v0','KeyA');seg('v1','KeyD');seg('b0','',()=>anda(1));seg('b1','',()=>anda(-1));seg('bj','',pula);seg('bp','',pronto);
cv.addEventListener('wheel',e=>{if(W.on&&G.me){G.cv=cl(G.cv-Math.sign(e.deltaY)*.15,-1,1);efeito()}},{passive:true});
addEventListener('keyup',e=>{delete G.keyH[e.key];delete G.keyH[e.code];if(e.code==='Space')release()});addEventListener('blur',release);
// ---------- textos para celular
if(touch){$('h5').textContent='Você controla sempre quem está com a bola: a cada passe certo, passa a ser quem recebeu. Arraste na tela para olhar e segure Correr para conduzir. Proteger segura a bola, uma vez com cada jogador.';$('h7').textContent='Toque em Passe para passar rasteiro; segure e solte para passar por cima. Mire no espaço à frente de quem corre. Para chutar, mire no gol e segure Chute para dar força, sem exagerar.';$('h1').textContent='Arraste na tela para mirar. Segure o botão para dar força e solte na faixa verde. A mira fica verde nos pontos mais difíceis para o goleiro (menos no Difícil).';$('h4').textContent='Use as setas para dar efeito e passe por cima, por fora ou por baixo da barreira. Força demais deixa a bola reta, e ela bate na barreira. Na defesa, arrume a barreira e o seu lugar e toque em Pronto.';for(const k of document.querySelectorAll('#ef kbd,#bm kbd'))k.remove();$('h2').textContent='Quando o corpo do batedor girar para um lado, deslize até lá e solte o dedo, sem esperar a bola sair. Cada batedor corre e bate do seu jeito: aprenda a reconhecer.';for(const k of document.querySelectorAll('#moves kbd'))k.remove();$('h3t').textContent='Cavadinha e paradinha'}
