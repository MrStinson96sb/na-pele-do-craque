// DESAFIO DO DIA: 2 pênaltis, 1 falta e 2 jogadas do Meia, iguais para todo mundo no mesmo dia. Uma tentativa.
// Fica isolado aqui: os outros arquivos só perguntam DIA.on e chamam segue, marca, placar, rot, sorte, pronta e menu.
const DIA=(()=>{
const ITENS=['pen','pen','fal','meia','meia'],NOME={pen:'Pênalti',fal:'Falta',meia:'Ataque'},N=ITENS.length;
// dia contado pelo calendário do aparelho (vira à meia-noite local)
const hoje=()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5},data=n=>{const d=new Date(n*864e5),z=x=>String(x).padStart(2,'0');return z(d.getUTCDate())+'/'+z(d.getUTCMonth()+1)};
let on=false,st=null,i=0,azar=null;
// n: dia; r: resultados; a: item já começado. Começou e saiu, conta como perdido
const guarda=()=>keep('dia',st),le=()=>{const k=keep('dia')||st;st=k&&k.n===hoje()&&Array.isArray(k.r)?k:{n:hoje(),r:[],a:-1};return st};
// sorteio do dia: enquanto monta a cobrança, o acaso segue uma sequência que só depende da data
const sorteio=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
function sorte(q=i+1){if(!on)return;azar=azar||Math.random;Math.random=sorteio(Math.imul(st.n,7919)+q*104729)}
function pronta(){if(azar){Math.random=azar;azar=null}}
const gols=()=>st.r.reduce((a,b)=>a+b,0),rot=()=>`Desafio do dia, ${i+1} de ${N}`;
function comeca(){le();if(st.a===st.r.length&&st.r.length<N)anota(0);keep('jogou',1);G.diff=1;on=true;segue()}
function segue(){i=st.r.length;if(i>=N)return fim();st.a=i;guarda();
 try{sorte(0);const t=1+rnd(0,15)|0,n=rnd(0,4)|0;pronta();rival(t,n);const k=ITENS[i];Object.assign(G,{inCup:false,fkm:k==='fal',mix:false,lim:5,fs:null,champ:false,won:null});
  if(k==='meia'){G.h=[[],[]];return MEIA.unica()}
  sorte();Object.assign(G,{D:hard(1,G.tm.e),h:[[],[]],ord:shuffle(),oa:shuffle(),sp:pontos(),chips:0,sides:[]});$('menu').hidden=$('cup').hidden=true;placar();turn();tip(`${rot()}. ${$('tip').textContent}`)}finally{pronta()}}
function marca(v){if(st.r.length===i)anota(v)}
function anota(v){st.r.push(v?1:0);guarda();if(st.r.length===N){const s=keep('diaseq')||{};if(s.d!==st.n)keep('diaseq',{d:st.n,n:s.d===st.n-1?s.n+1:1})}}
// placar com uma bolinha para cada item; também anota o resultado de pênaltis e faltas
function placar(){if(G.ph!=='meia'&&G.h[0].length)marca(G.h[0][0]);$('score').className='mm';$('score').hidden=false;$('na').textContent='Azul';$('nb').textContent=G.tm.n;$('sa').textContent=gols();$('da').innerHTML=ITENS.map((_,k)=>`<span class="${k<st.r.length?st.r[k]?'g':'m':''}"></span>`).join('')}

// ---------- resultado
// o link vai no fim do resultado, só quando o jogo está publicado (https); ele se ajusta sozinho ao endereço do site
const link=(l=location)=>l.protocol==="https:"?`\n${l.origin}${l.pathname.replace(/index\.html$/,"")}`:"";
const dias=()=>{const s=keep('diaseq');return s&&s.d===st.n?s.n:1},texto=()=>{const g=gols(),d=dias();return`Na Pele do Craque: desafio do dia ${data(st.n)}\n${st.r.map(v=>v?'⚽':'❌').join('')}\n${g} ${g===1?'gol':'gols'} em ${N}\nSequência: ${d} ${d===1?'dia':'dias'}${link()}`};
function fim(){const s=st;home();st=s;$('menu').className='over';$('acao').hidden=false;$('dif').hidden=true;$('alt').hidden=false;const g=gols();$('mt').textContent=g===N?'Desafio perfeito!':g?`${['','Um gol','Dois gols','Três gols','Quatro gols'][g]} no desafio`:'Hoje não entrou nenhuma';
 $('mjr').hidden=$('diat').hidden=false;$('mjr').innerHTML=ITENS.map((k,q)=>`<li class="${st.r[q]?'g':''}">${NOME[k]}: ${st.r[q]?'gol':'não entrou'}</li>`).join('');const d=dias();$('diat').textContent=`${d===1?'Você jogou hoje':`Você jogou ${d} dias seguidos`}. Amanhã tem outro desafio.`;
 $('go').textContent='Copiar resultado';act.go=copia;$('alt').textContent='Início';act.alt=home;$('go').focus()}
async function copia(){const t=texto();let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch(e){const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();try{ok=document.execCommand('copy')}catch(e){}a.remove()}
 if($('diat').hidden)return;if(ok)$('go').textContent='Copiado! É só colar';else $('diat').textContent=t}

// ---------- menu: chamado sempre que a tela inicial abre
function menu(){if(on){on=false;$('score').className=''}pronta();le();$('mjr').hidden=$('diat').hidden=true;const b=$('dia'),n=st.r.length+(st.a===st.r.length?1:0);b.hidden=false;b.disabled=false;b.textContent=st.r.length>=N?'Ver o resultado de hoje':n?'Continuar o desafio':'Jogar o desafio';
 $('diab').innerHTML=ITENS.map((_,k)=>`<span class="${k<st.r.length?st.r[k]?'g':'m':''}"></span>`).join('');$('diab').setAttribute('aria-label',st.r.length?`${gols()} de ${N} gols hoje`:'Ainda não jogado hoje')}
$('dia').onclick=()=>{wake();$('dia').blur();le();st.r.length>=N?fim():comeca()};
return{get on(){return on},menu,segue,marca,placar,rot,sorte,pronta,texto,link,fim,comeca,hoje,get st(){return st}}})();
