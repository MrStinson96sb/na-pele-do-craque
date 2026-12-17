// SOM: torcida, apito, chute, volume e botão de som. Também guarda as preferências no navegador (keep).
// ---------- som
let A=null,M=null,mute=false,vol=40,bed;
const keep=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem('penaltis-'+k));v===null?localStorage.removeItem('penaltis-'+k):localStorage.setItem('penaltis-'+k,JSON.stringify(v))}catch(e){return null}};
const volume=()=>{if(M)M.gain.setTargetAtTime(mute?0:(vol/100)**1.5,A.currentTime,.03);$('st').textContent=mute?'Som desligado':'Som ligado';$('snd').setAttribute('aria-pressed',!mute);$('snd').setAttribute('aria-label',mute?'Som desligado. Ligar':'Som ligado. Desligar');$('wv').setAttribute('d',mute||!vol?'M16 9l5 6M21 9l-5 6':'M15 9c1.6 1.7 1.6 4.3 0 6M17.5 6.5c3 3 3 8 0 11');$('vb').textContent=(mute?0:vol)+'%';$('vr').value=mute?0:vol;keep('som',{vol,mute})};
const SOM={},VOL={ambiente:.95,gol:.95,uuh:.7,chute:.95,luva:.8,trave:.6,apito:.2,rede:.5,gritos:.26};let crit=1;
const toca=(k,g=1,o={})=>{if(!A||!SOM[k])return;const s=A.createBufferSource(),v=A.createGain(),p=A.createStereoPanner?.();s.buffer=SOM[k];s.playbackRate.value=o.r||1;v.gain.value=g*VOL[k];if(p){p.pan.value=o.p||0;s.connect(v).connect(p).connect(M)}else s.connect(v).connect(M);if(o.loop){s.loop=true;s.loopStart=.1;s.loopEnd=38.5}s.start(0,o.i||(o.loop?.1:0),o.d);return v};
const torcida=()=>{if(document.hidden||mute||!SOM.gritos)return setTimeout(torcida,2000);toca('gritos',rnd(.25,1),{i:(Math.random()*8|0)*1.6,d:1.55,r:rnd(.92,1.07),p:rnd(-.9,.9)});setTimeout(torcida,rnd(900,4200))};
const sound=()=>{if(A)return;try{A=new(window.AudioContext||webkitAudioContext)();M=A.createGain();M.gain.value=0;M.connect(A.destination);volume();for(const k in VOL)fetch('som/'+k+'.mp3').then(q=>q.arrayBuffer()).then(b=>A.decodeAudioData(b)).then(b=>{SOM[k]=b;if(k==='ambiente'){bed=toca(k,1,{loop:true});bed.gain.value=0;bedv(1)}if(k==='gritos')torcida()}).catch(()=>{})}catch(e){A=null}};
const bedv=v=>{if(A&&bed)bed.gain.setTargetAtTime(v*VOL.ambiente,A.currentTime,.5)};
const sfx=k=>({kick:()=>toca('chute'),whistle:()=>toca('apito'),cheer:()=>toca('gol'),ooh:()=>toca('uuh'),post:()=>toca('trave'),hit:()=>toca('luva'),net:()=>toca('rede'),away:()=>toca('gol',.22,{p:.6,r:.94})})[k]?.();
document.addEventListener('visibilitychange',()=>{if(A)document.hidden?A.suspend():A.resume()});
const toggle=()=>{mute=!mute;if(!mute&&!vol)vol=40;volume()};
$('snd').onclick=e=>{toggle();e.detail&&$('snd').blur()};
$('vb').onclick=e=>{const o=$('vp').hidden;$('vp').hidden=!o;$('vb').setAttribute('aria-expanded',o);e.detail&&$('vb').blur()};
$('vr').oninput=()=>{vol=+$('vr').value;mute=vol===0;volume()};$('vr').onchange=()=>{sfx('hit')};
addEventListener('pointerdown',e=>{if(!e.target.closest('#vol')&&!$('vp').hidden){$('vp').hidden=true;$('vb').setAttribute('aria-expanded',false)}});
{const o=keep('som');if(o){vol=cl(+o.vol||0,0,100);mute=!!o.mute}volume()}
