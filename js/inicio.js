// INÍCIO: liga o 3D, define contas usadas em todo o jogo e carrega os outros arquivos na ordem certa.
const $=i=>document.getElementById(i),T=window.THREE,cv=$('cv');
const fail=t=>{$('menu').className='over';$('mt').textContent=t;$('dif').hidden=true};
let R=null;
if(!T||!window.CORPO)fail('Não consegui carregar o 3D. Recarregue a página.');
else try{R=new T.WebGLRenderer({canvas:cv,antialias:true})}catch(e){fail('Este navegador está sem suporte a 3D (WebGL).')}
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches, touch=matchMedia('(pointer:coarse)').matches;
const rnd=(a=0,b=1)=>a+Math.random()*(b-a),lerp=(a,b,t)=>a+(b-a)*t,cl=(v,a,b)=>Math.min(b,Math.max(a,v)),ch=p=>Math.random()<p;
const gau=()=>(rnd()+rnd()+rnd()+rnd()-2)*1.73;
const sm=t=>{t=cl(t,0,1);return t*t*(3-2*t)};
// A ordem importa: cada arquivo usa coisas criadas nos anteriores.
const ARQUIVOS=['estadio','animacao','som','fisica','regras','interface','meia','desafio','online','vitrine','principal'];
const CP=window.CORPO;let MK;
if(R){

for(const a of ARQUIVOS){const l=document.createElement('link');l.rel='preload';l.as='script';l.href='js/'+a+'.js';document.head.append(l)}
(async()=>{
MK=await new Promise(ok=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0);ok([g.getImageData(0,0,1024,1024).data,g.getImageData(1024,0,1024,1024).data])};i.src='data:image/png;base64,'+CP.MASK});
for(const a of ARQUIVOS)await new Promise((ok,erro)=>{const s=document.createElement('script');s.src='js/'+a+'.js';s.onload=ok;s.onerror=erro;document.body.append(s)});
})().catch(()=>fail('Não consegui carregar o jogo. Recarregue a página.'))}
