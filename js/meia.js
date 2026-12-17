// MEIA: modo em primeira pessoa no meio-campo. Receber, olhar em volta e achar o passe.
// Fica isolado aqui dentro: o resto do jogo só chama MEIA.menu, MEIA.step e MEIA.frame.
const MEIA=(()=>{
// ---------- ajustes
// n: defensores; press: segundos até o marcador chegar; re: reação ao passe; v: velocidade; tr: intervalo para trocar a marcação; er: erro do passe; aj: ajuda na mira; gd: tempo do mergulho do goleiro; ch: erro do chute; gk: leitura do goleiro
const DM=[{n:6,press:3.3,re:.46,v:5.7,tr:1,er:.008,aj:.5,gd:.62,ch:.8,gk:.5,ap:.85},{n:7,press:2.9,re:.42,v:5.75,tr:.7,er:.012,aj:0,gd:.54,ch:1,gk:.65,ap:1.3},{n:7,press:2.5,re:.35,v:6,tr:.5,er:.016,aj:0,gd:.48,ch:1.2,gk:.75,ap:1.6}];
const JOGADAS=5,ATRITO=3.2,CHEGA=9.5,SEG=.2,CARGA=.9,FORTE=.75,ELEV=33*Math.PI/180,VC=6.9,OLHO=1.68,PROT=1.25;
const VIS=62,J={ph:'fora'};// fase: olha, dominio, voo, chute, fim, replay, painel
const eu={x:0,z:37,a:0,p:-.06},ang=a=>Math.atan2(Math.sin(a),Math.cos(a)),dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
let PT=[],D=DM[1],A=[],aneis=null,carga=-1,tipo='passe',travado=false,visto=0,mx=.5,my=.5;

// ---------- corpo em movimento
// O jogador só anda para onde o quadril aponta (ou de costas), então o pé de apoio não escorrega.
const novo=(q,x,z,hip,o)=>({h:q.h,st:ST[q.k],q,x,z,hip,s:0,f:rnd(),kt:9,K:null,gz:0,re:false,ac:0,ol:hip,tx:x,tz:z,pace:3,prox:0,solto:0,...o});
function mover(a,dt,tx,tz,vmax,para=true){
 const dx=tx-a.x,dz=tz-a.z,d=Math.hypot(dx,dz),des=Math.atan2(dx,dz),olho=Math.atan2(B.p.x-a.x,B.p.z-a.z);let quer=para?Math.min(vmax,Math.max(0,d-.15)*2.2):vmax,alvo=des;
 const costas=quer<2.6&&d<4&&Math.abs(ang(olho-des))>1.9;if(Math.abs(a.s)<.7)a.re=costas;else if(a.re&&!costas)quer=0;
 if(quer<.25){quer=0;alvo=olho}else if(a.re)alvo=des+Math.PI;
 const er=ang(alvo-a.hip),v=Math.abs(a.s),giro=cl(er*7,-1,1)*Math.min(6.5,9/Math.max(.9,v));
 const dh=Math.abs(giro*dt)>Math.abs(er)?er:giro*dt;a.hip=ang(a.hip+dh);
 const meta=(a.re?-1:1)*quer*(Math.abs(er)>1.35?.12:Math.max(.25,Math.cos(er))),dv=meta-a.s,lim=(Math.abs(meta)<v?9:6.2)*dt,ds=cl(dv,-lim,lim);
 a.s+=ds;a.ac+=((ds/dt||0)-a.ac)*Math.min(1,dt*8);
 a.x+=Math.sin(a.hip)*a.s*dt;a.z+=Math.cos(a.hip)*a.s*dt;
 a.f+=(a.s*dt+(v<.8?Math.abs(dh)*.14:0))/(2*passo(Math.abs(a.s)));a.gi=Math.abs(dh)/dt||0;a.gz+=((dh/dt||0)-a.gz)*Math.min(1,dt*7);
 a.kt+=dt;a.ol=olho}
const passo=v=>v<2?lerp(.3,.78,v/2):v<4.5?lerp(.78,1.3,(v-2)/2.5):Math.min(1.75,lerp(1.3,1.68,(v-4.5)/2.5));
const marcha=(v,st)=>{const u=cl(v/6.5,0,1),sl=passo(v);return{sl,d:Math.min(.62,.44/sl),heel:lerp(.1,Math.max(.36,st.heel*1.15),u),kn:lerp(.02,.05+st.kn*.7,u),bob:lerp(.008,.022+st.bob*.4,u),h:lerp(.965,.925,u),lean:lerp(.04,.1+st.lean*.55,u),arm:[st.arm[0]*lerp(.35,1,u),st.arm[1],lerp(.5,st.arm[2],u)]}};
const TOQUE={w:.3,kn:.6,f:.12,op:.75,le:.1,arm:.6},BOTE={w:.35,kn:.7,f:.95,op:.35,le:-.05,arm:1.2};
// corpo inclina para dentro da curva; parado, o peso troca de perna. Quando um toque começa de repente, a pose anterior se desfaz aos poucos, sem pulo
function desenha(a,o){const v=Math.abs(o.s),g=marcha(v,a.st),W=gait(o.f*2*g.sl,g).P,ph=a.q.name.length*1.7,m=a.st.m,y=calm?0:Math.sin(clock*1.1+ph),y2=calm?0:Math.sin(clock*1.9+ph),cv=cl((o.gz||0)*v*.018,-.2,.2)*m;W.lean+=cl(o.ac*.018,-.14,.12);
 const I={...E0,lx:.2,rx:.12,le:.36,re:.3,lf:0,rf:0,lz:.13,rz:.13,Lz:.26,Rz:.24,Lx:.02,Rx:-.06,Le:.8,Re:.65,lean:.13+y2*.015,py:.06*y,px:.035*y,pr:.03*y,sr:-.02*y,sy:-.05*y,hx:-.05};I.Y=ground(I)-.01;
 let P=mix(I,W,sm(Math.max(v/.7,(o.gi||0)/3)));P.pr-=cv*.5;P.sr-=cv;P.px+=cv*.25;P=golpe(P,o.kt,o.K);
 if(a.du!==undefined&&o.kt<a.du-.02&&a.dp){a.of={};for(const k in P)a.of[k]=(a.dp[k]||0)-(P[k]||0);a.oc=clock}
 a.du=o.kt;if(a.of){const k=1-sm(Math.abs(clock-a.oc)/.17);if(k>0)for(const i in a.of)P[i]=(P[i]||0)+a.of[i]*k;else a.of=null}a.dp=P;
 place(a.h,P,o.x,o.z,o.hip,0,0,a.st.m);
 const q=cl(ang(o.ol-o.hip),-1.5,1.5),t=o.kt>-.3&&o.kt<.4?0:cl(q*.45,-.55,.55);a.h.twist(t);const k=cl(q-t*.15,-1.15,1.15)/2;a.h.bo[3].rotateY(k);a.h.bo[4].rotateY(k)}

// ---------- bola e previsão
function rola(p,v,dt){if(p.y>.111||v.y>0)v.y-=9.8*dt;p.x+=v.x*dt;p.y+=v.y*dt;p.z+=v.z*dt;
 if(p.y<=.11){p.y=.11;if(v.y<-1.2){v.y*=-.38;v.x*=.5;v.z*=.5}else{v.y=0;const s=Math.hypot(v.x,v.z),k=s?Math.max(0,s-ATRITO*dt)/s:0;v.x*=k;v.z*=k}}}
const caminho=(p,v)=>{const a={x:p.x,y:p.y,z:p.z},b={x:v.x,y:v.y,z:v.z},l=[];for(let t=0;t<4;t+=1/30){l.push({x:a.x,y:a.y,z:a.z,t});rola(a,b,1/30)}return l};
// primeiro ponto do caminho da bola a que o jogador chega a tempo
const chega=(a,l,atraso,vmax,de=0)=>{const vx=Math.sin(a.hip)*a.s,vz=Math.cos(a.hip)*a.s;for(const q of l){if(q.t<de||q.y>1.55)continue;const t=q.t-de,n=Math.min(t,.3),d=Math.hypot(q.x-a.x-vx*n,q.z-a.z-vz*n)-.6;if(d<=vmax*Math.max(0,t-atraso-.12))return q}return null};
const forca=(de,x,z)=>{const dx=x-de.x,dz=z-de.z,d=Math.max(1,Math.hypot(dx,dz)),s=Math.sqrt(CHEGA*CHEGA+2*ATRITO*d);return{x:dx/d*s,y:0,z:dz/d*s,T:(s-CHEGA)/ATRITO}};
const alto=(de,x,z)=>{const dx=x-de.x,dz=z-de.z,d=Math.max(1,Math.hypot(dx,dz)),s=Math.sqrt(d*9.8/Math.sin(2*ELEV)),c=s*Math.cos(ELEV);return{x:dx/d*c,y:s*Math.sin(ELEV),z:dz/d*c,T:2*s*Math.sin(ELEV)/9.8}};
const ideal=(a,fn)=>{let T=.8,x=a.x,z=a.z;for(let i=0;i<5;i++){const t=Math.min(Math.abs(a.s)*Math.min(T,2),Math.hypot(a.tx-a.x,a.tz-a.z))*Math.sign(a.s);x=a.x+Math.sin(a.hip)*t;z=a.z+Math.cos(a.hip)*t;T=fn(B.p,x,z).T}return{x:cl(x,-32,32),z:Math.max(7,z)}};
// livre: existe um passe que chega nele antes de qualquer marcador
const passe=a=>{for(const fn of[forca,alto]){const i=ideal(a,fn),l=caminho(B.p,fn(B.p,i.x,i.z)),q=chega(a,l,.4,5.9);if(q&&!A.some(m=>{if(!m.adv||m.tonto>0)return false;const k=chega(m,l,D.re,D.v);return k&&k.t<q.t+.1}))return{fn,...i}}return null},livre=a=>!!passe(a);

// ---------- reforços: os times têm 5 bonecos; aqui cada lado joga com até 7. Criados só quando o modo começa
let maisA=null,maisR=[],quemR=null;
function elenco(){
 if(!maisA)maisA=[{k:'regua',n:'8',name:'Tuca Compasso',cel:'calmo',c:{skin:0xc98d62,hair:0x1c1410,boots:0xf4f4f4}},{k:'breque',n:'2',name:'Zeca Ladeira',cel:'soco',c:{skin:0x5b3724,hs:'curly',w:.97,boots:0x58d68d}}].map(q=>({...q,h:human({...BL,...q.c,num:q.n,nome:q.name.split(' ').pop(),c2:0xffffff})}));
 if(quemR!==SH[0].h){quemR=SH[0].h;for(const q of maisR)gone(q.h);const t=G.tm,kit={shirt:t.c,shorts:t.s,socks:t.c,nc:t.lt?'#15201a':'#fff',c2:t.s2||t.s,pat:t.p||''};
  maisR=[{k:'trator',n:'3',name:'Muro',c:{skin:0x8d5a3b,hs:'bald',beard:1,w:1.14,tall:1.04,boots:0x15171a}},{k:'osmar',n:'4',name:'Cadeado',c:{skin:0xf0c19b,hair:0x3a2416,tall:1.03,boots:0xf4f4f4}}].map(q=>({...q,h:human({...kit,...q.c,num:q.n,nome:q.name})}))}}
const todos=()=>[...AZ,...SH,...(maisA||[]),...maisR],mistura=l=>{l=[...l];for(let i=l.length-1;i;i--){const j=Math.random()*(i+1)|0;[l[i],l[j]]=[l[j],l[i]]}return l};

// ---------- começo da jogada
// partida: PT guarda o resultado de cada uma das 5 jogadas, sempre contra o mesmo time
function comeca(){keep('fmt','meia');keep('jogou',1);G.inCup=G.fkm=false;G.champ=false;G.won=null;PT=[];rival(1+(Math.random()*15|0),Math.random()*4|0);jogada()}
const unica=()=>{PT=[];jogada()};
const placar=()=>{if(DIA.on)return DIA.placar();$('score').className='mm';$('score').hidden=false;$('na').textContent='Azul';$('nb').textContent=G.tm.n;$('sa').textContent=PT.filter(r=>r==='gol').length;$('da').innerHTML=Array.from({length:JOGADAS},(_,i)=>`<span class="${PT[i]?PT[i]==='gol'?'g':'m':''}"></span>`).join('')};
function jogada(){
 elenco(); D=DM[G.diff];lugar(null);Object.assign(G,{ph:'meia',me:true,chip:false,joy:0});const c=sun.shadow.camera;Object.assign(c,{left:-30,right:30,top:26,bottom:-26});c.updateProjectionMatrix();sun.target.position.set(0,0,24);sun.position.set(-20,21.25,36.5);
 FILA.forEach(m=>m.visible=false);if(!aneis)aneis=[0,1,2,3,4,5].map(()=>{const m=mesh(new T.RingGeometry(.95,1.3,40),new T.MeshBasicMaterial({transparent:true,depthWrite:false,fog:false}),0,.03,0);m.rotation.x=-Math.PI/2;m.visible=false;return m});
 DIA.sorte();const s=ch(.5)?1:-1,o=mistura([...AZ,...maisA]),r=mistura([...SH,...maisR]);Object.assign(eu,{x:rnd(-4,4),z:37,a:0,p:-.12});const pz=50,px=eu.x-s*rnd(3,6);
 const C1=(i,k,x,z)=>novo(o[i],x,z,Math.atan2(eu.x-x,eu.z-z),{papel:k,ali:1}),M1=(i,x,z)=>novo(r[i],x,z,Math.atan2(eu.x-x,eu.z-z),{adv:1});
 const m=novo(o[6],eu.x,eu.z,Math.PI,{papel:'meia',ali:1});
 A=[C1(0,'passador',px,pz),C1(1,'apoio',eu.x+s*10,34+rnd(-2,2)),C1(2,'ponta',-s*rnd(16,21),rnd(24,29)),C1(3,'frente',-s*rnd(1,6),rnd(17,20)),C1(4,'ala',s*rnd(15,20),rnd(21,26)),C1(5,'dupla',s*rnd(2,7),rnd(19,23)),
  // um aperta, um ou dois na frente da área e a última linha de quatro
  M1(0,eu.x+rnd(-3,3),24),M1(1,rnd(-4,4),21),M1(2,-s*4,14),M1(3,s*4,14),M1(4,-s*13,16),M1(5,s*13,16),...(D.n>6?[M1(6,s*rnd(5,8),21)]:[]),m];
 // m é sempre o jogador que você controla; bola é quem está com ela
 Object.assign(J,{ph:'olha',t:0,s,m,bola:A[0],rec:[],fotos:[],t0:clock,prot:0,usou:false,alvo:null,res:null,passe:null,bt:9,ab:Math.PI,tr:0,inf:rnd(2,3.2),quem:['frente','dupla','ponta','ala'][Math.random()*4|0],pausa:false,fov:VIS,gol:false,atk:false,deu:null,toques:0,gl:0,imune:0,pr:A[6],cob:null,k:{}});
 for(const a of outros())destino(a);
 kR.reset();bulge=null;back.attributes.position.array.set(b0);back.attributes.position.needsUpdate=true;B.v.set(0,0,0);B.live=B.done=false;A[0].s=2;gruda(A[0]);carga=-1;
 for(const k of['menu','cup'])$(k).hidden=true;$('mjr').hidden=true;for(const k of['who','power','moves','hold','dive','ef','bm'])$(k).hidden=true;$('mj').hidden=false;$('mjz').hidden=true;for(const k of['mjp','mjt','mjw'])$(k).hidden=!touch;painel();show();cv.className='live';bedv(1);
 DIA.pronta();mx=my=.5;placar();const aj=touch?'Arraste para olhar. Segure Passe para ir por cima':'Mouse: olhar. W A S D: conduzir. Clique: passe. Segure: por cima. Botão direito: chute';tip(DIA.on?DIA.rot()+(visto>2?'':'. '+aj):PT.length?PT.length===JOGADAS-1?'Última jogada':`Jogada ${PT.length+1} de ${JOGADAS}`:visto>2?'Primeira jogada':aj);visto++;trava();sfx('whistle')}
const painel=()=>{const p=tipo==='chute'?carga/FORTE:(carga-SEG)/CARGA;$('mjs').disabled=J.usou;$('mjf').hidden=carga<0||tipo==='passe'&&carga<SEG;$('mjb').style.width=cl(p,0,1)*100+'%';$('mjb').className=tipo==='chute'&&p>1?'x':''};

// ---------- companheiros e marcadores
const outros=()=>A.filter(a=>a.ali&&a!==J.m&&(J.atk||a.papel!=='passador')),advs=()=>A.filter(m=>m.adv),gol=a=>Math.hypot(a.x,a.z);
// última linha: onde a defesa está segurando o ataque
const linha=()=>{const l=advs().map(m=>m.z).sort((a,b)=>a-b);return(l[0]+l[1])/2};
const lado=a=>a.papel==='ponta'||a.papel==='frente'?-J.s:J.s,fora=a=>a.papel==='ponta'||a.papel==='ala',avante=a=>fora(a)||a.papel==='frente'||a.papel==='dupla';
const zona=a=>{const s=lado(a),b=B.p;if(!J.atk)return a.papel==='apoio'?[eu.x+J.s*rnd(7,14),rnd(27,36)]:fora(a)?[s*rnd(13,23),rnd(16,28)]:a.papel==='dupla'?[s*rnd(0,9),rnd(17,27)]:[s*rnd(-2,9),rnd(13,22)];
 return a.papel==='apoio'?[b.x+J.s*rnd(6,11),Math.max(12,b.z+rnd(-5,3))]:fora(a)?[s*rnd(8,20),Math.max(7,b.z-rnd(0,10))]:a.papel==='frente'?[s*rnd(-2,8),Math.max(7,b.z-rnd(5,12))]:a.papel==='dupla'?[b.x*.3+s*rnd(1,9),Math.max(8,b.z-rnd(1,8))]:a.papel==='meia'?[b.x+rnd(-6,6),Math.max(17,b.z+rnd(3,8))]:[b.x-J.s*rnd(5,10),Math.max(15,b.z+rnd(2,8))]};
function destino(a){let x,z,i=0;do{[x,z]=zona(a)}while(i++<8&&Math.hypot(x-a.x,z-a.z)<5);a.tx=cl(x,-30,30);a.pace=J.atk?rnd(4.4,6.2):a.papel==='apoio'?rnd(3,5):rnd(4.2,6.4);a.prox=J.t+rnd(1,1.9);
 // atacantes esperam na linha da defesa e, de vez em quando, disparam nas costas dela
 if(avante(a)){const l=linha();if(J.atk&&a.z<l+5&&ch(.24)){z=Math.max(6,l-rnd(4,7));a.tx*=.6;a.pace=VC;a.prox=J.t+1.7}else z=Math.max(z,l+.3)}a.tz=z}
function corre(a,dt){// companheiro sem a bola
 if(a.papel==='passador'&&!J.atk){mover(a,dt,a.tx,a.tz,2.5);return}
 if(!J.atk&&avante(a)&&J.t>J.inf+(a.papel===J.quem?0:9)&&!a.inf){a.inf=1;a.tx=fora(a)?lado(a)*rnd(6,10):cl(a.x+(a.x>0?-1:1)*rnd(3,8),-9,9);a.tz=rnd(7,9.5);a.pace=VC;a.prox=J.t+2.6}
 if(J.t>a.prox||Math.hypot(a.tx-a.x,a.tz-a.z)<.6)destino(a);mover(a,dt,a.tx,a.tz,a.pace)}
// um na cobertura, entre você e o gol; os outros pegam primeiro quem está mais perigoso. Sempre sobra alguém livre
function marca(){const e=J.m,g=gol(e)||1,q=Math.min(6,g*.4),cx=e.x-e.x/g*q,cz=e.z-e.z/g*q,l=advs().filter(m=>m!==J.pr),c=m=>Math.hypot(m.x-cx,m.z-cz)+(gol(m)>g?6:0)+(m.tonto>0?9:0)-(m===J.cob?1.5:0);
 J.cob=l.reduce((x,y)=>c(y)<c(x)?y:x);J.cob.alvo=null;const livres=l.filter(m=>m!==J.cob),risco=a=>-gol(a)*.05+a.solto*.35+(a.inf&&!J.atk?.5:0)+(avante(a)?.5:0);
 const al=outros().sort((x,y)=>risco(y)-risco(x));for(const a of al){if(!livres.length)break;let b=0,k=1e9;livres.forEach((m,i)=>{const n=dist(m,a)+(m.z>a.z+2?3:0)-(m.alvo===a?2:0);if(n<k){k=n;b=i}});livres.splice(b,1)[0].alvo=a}
 for(const m of livres)m.alvo=null}
function fecha(m,dt){const e=J.m,a=m.alvo;
 if(m===J.cob||!a||a===e){const g=gol(e)||1,q=Math.min(m===J.cob?5.5:9,g*.4),s=m===J.cob?0:(m.x>e.x?2.5:-2.5);return mover(m,dt,e.x-e.x/g*q+s,Math.max(3,e.z-e.z/g*q),D.v)}
 const x=a.x+Math.sin(a.hip)*a.s*.2,z=a.z+Math.cos(a.hip)*a.s*.2,dx=B.p.x-x,dz=B.p.z-z,l=Math.hypot(dx,dz)||1,g=Math.hypot(x,z)||1,fr=cl((32-a.z)/12,0,1),k=lerp(1.4,.5,fr),y=fr*1.15+.6*cl((l-14)/14,0,1);// perto do gol marca por dentro; longe da bola, dá um pouco de espaço
 mover(m,dt,x+dx/l*k-x/g*y,Math.max(2.5,Math.min(z+dz/l*k-z/g*y,Math.max(5,B.p.z-2.5))),D.v)}
// escolhe quem aperta você: o mais perto, com preferência para quem está entre você e o gol
function pressao(){const e=J.m,c=m=>dist(m,e)+(gol(m)>gol(e)?2:0)+(m.tonto>0?9:0);J.pr=advs().reduce((x,y)=>c(y)<c(x)?y:x)}
const separa=()=>{for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){const a=A[i],b=A[j],d=dist(a,b);if(d<.75&&d>.01){const k=(.75-d)/2/d,x=(a.x-b.x)*k,z=(a.z-b.z)*k;if(a!==J.m){a.x+=x;a.z+=z}if(b!==J.m){b.x-=x;b.z-=z}}}};
const gruda=a=>{const k=.5+.22*Math.abs(Math.sin(a.f*Math.PI*2));B.p.set(a.x+Math.sin(a.hip)*k,.11,a.z+Math.cos(a.hip)*k);B.v.set(Math.sin(a.hip)*a.s,0,Math.cos(a.hip)*a.s)};

// ---------- passe
const mira=()=>{const c=Math.cos(eu.p),dy=Math.sin(eu.p),k=dy<-.02?Math.min(48,OLHO/-dy*c):48;return{x:eu.x+Math.sin(eu.a)*k,z:eu.z-Math.cos(eu.a)*k}};
const aperta=t=>{if(J.ph==='dominio'&&!J.pausa&&carga<0){carga=0;tipo=t}};
const solta=t=>{if(carga<0||t!==tipo)return;const c=carga;carga=-1;painel();if(J.ph==='dominio'&&!J.pausa)t==='chute'?chuta(c):passa(c)};
const perto=()=>Math.min(...advs().filter(m=>!(m.tonto>0)).map(m=>dist(m,J.m)));
function passa(c){const porcima=c>=SEG,m=mira(),fn=porcima?alto:forca;let x=m.x,z=m.z;
 if(porcima){const d=7+33*cl((c-SEG)/CARGA,0,1);x=eu.x+Math.sin(eu.a)*d;z=eu.z-Math.cos(eu.a)*d}
 if(D.aj){let b=4.5,q=null;for(const a of outros()){const i=ideal(a,fn),k=Math.min(Math.hypot(i.x-x,i.z-z),Math.hypot(a.x-x,a.z-z));if(k<b){b=k;q=i}}if(q){x=lerp(x,q.x,D.aj);z=lerp(z,q.z,D.aj)}}
 const e=gau()*D.er*(perto()<2?1.8:1),dx=x-B.p.x,dz=z-B.p.z;x=B.p.x+dx*Math.cos(e)-dz*Math.sin(e);z=B.p.z+dx*Math.sin(e)+dz*Math.cos(e);
 foto();const v=fn(B.p,x,z);B.v.set(v.x,v.y,v.z);J.passe={porcima};J.ph='voo';J.tv=0;J.np=0;J.bola=null;J.deu=J.m;J.atk=true;J.toques++;J.trocou=false;J.cam=caminho(B.p,B.v);for(const a of A)if(a.ali)a.prox=Math.max(a.prox,J.t+1.6);pe(v);planeja();sfx('kick');tip('')}
const pe=v=>{J.bt=-.06;J.m.kt=0;J.m.K=J.ph==='voo'&&!J.passe.porcima?chapa(J.m.st.kick):J.m.st.kick;J.m.hip=Math.atan2(v.x,v.z)};
// guarda quem estava livre em cada passe (ou no desarme) para o replay
const foto=()=>{J.fotos.push({c:clock,l:outros().map(a=>[A.indexOf(a),livre(a)])})};
function planeja(){const l=J.cam,de=J.tv;let b=null;for(const a of A){a.vai=null;if(a===J.deu)continue;const at=a.adv?Math.max(0,D.re-de):Math.max(0,.4-de);a.vai=chega(a,l,at,a.adv?D.v:5.9,de);if(a.ali&&a.vai&&(!b||a.vai.t<b.vai.t))b=a}
 if(J.trocou){b=J.m;b.vai=b.vai||l[l.length-1]}
 if(!b){let k=1e9;const f=l[l.length-1];for(const a of A)if(a.ali&&a!==J.deu&&dist(a,f)<k){k=dist(a,f);b=a}b.vai=f}J.alvo=b;J.np=J.tv+.12}
function proteger(){if(J.ph!=='dominio'||J.usou||J.pausa)return;J.usou=true;J.prot=PROT;J.chega=Math.max(J.chega,J.t+PROT+.3);painel()}
// você passa a ser outro jogador: a câmera desliza até os olhos dele
function vira(a){if(J.m===a)return;J.m=a;J.bt=9;J.gx=eu.x;J.gz=eu.z;const g=Math.atan2(-a.x,a.z);J.ga=g+cl(ang(eu.a-g),-.2,.2);if(calm){J.gl=0;eu.a=J.ga;eu.p=-.15}else J.gl=1}
function domina(a){// a bola chegou em você
 vira(a);J.atk=true;J.ph='dominio';J.bola=a;a.K=TOQUE;a.kt=-.05;toca('chute',.28,{r:1.2});J.usou=false;J.prot=0;J.imune=.7;J.ab=Math.atan2(B.p.x-a.x,B.p.z-a.z);pressao();J.chega=J.t+D.press*rnd(.8,1);J.tr=0;for(const b of outros())if(b.prox<J.t+.3)destino(b);painel();bedv(gol(a)<24?1.35:1.1)}

// ---------- chute: vai para onde você olha; força pelo tempo segurado, e força demais sobe
function chuta(c){const p=c/FORTE,ca=Math.cos(eu.a);tip('');if(ca<.15){const v=forca(B.p,eu.x+Math.sin(eu.a)*40,eu.z-ca*40);foto();B.v.set(v.x,v.y,v.z);J.passe={};J.ph='voo';J.tv=0;J.bola=null;J.deu=J.m;J.atk=true;J.trocou=false;J.cam=caminho(B.p,B.v);pe(v);planeja();sfx('kick');return}
 let x=cl(eu.x+Math.tan(eu.a)*eu.z,-40,40),y=OLHO+Math.tan(eu.p)/ca*eu.z;const d=Math.hypot(x-B.p.x,B.p.z),sg=(.08+.016*d)*(perto()<1.8?1.5:1)*(1+.07*Math.abs(J.m.s))*D.ch;
 x+=gau()*sg;y=Math.max(.11,y+gau()*sg*.6+Math.max(0,p-1)*rnd(2,6));const v=14+12*Math.min(1,p),Tv=d/v;B.v.set((x-B.p.x)/Tv,(y-.11)/Tv+4.9*Tv,-B.p.z/Tv);J.ph='chute';J.bola=null;J.ts=0;J.fin=J.m;J.tt=Tv;J.bloq=new Set();pe(B.v);
 const le=ch(.55+D.gk*.6+Math.max(0,Tv-.8)),q=Math.max(rnd(.14,.22),Tv-.9);J.dv=[le?cl(x*rnd(.88,1)+gau()*(Tv>1?.1:.25),-3.4,3.4):-Math.sign(x||1)*rnd(1,2.6),cl(y,.2,2.3),q];kR.hang=Math.max(0,Tv-q);sfx('kick')}
function finaliza(dt){const p=B.p,v=B.v,z0=p.z;J.ts+=dt;if(!kR.on&&J.ts>J.dv[2])kR.dive(J.dv[0],J.dv[1],D.gd);v.y-=9.8*dt;p.addScaledVector(v,dt);if(p.y<.11){p.y=.11;v.y=Math.abs(v.y)*.5}
 if(J.ph!=='chute')return;if(J.ts>3||z0<=0)return acaba('perdeu','PRA FORA!','O chute não achou o gol.',0);
 for(const m of advs())if(!J.bloq.has(m)&&dist(m,p)<.5&&p.y<1.8){J.bloq.add(m);if(ch(.75)){sfx('hit');v.set(rnd(-5,5),rnd(2,5),rnd(2,6));return acaba('travado','TRAVADO!','O marcador entrou na frente do chute.',0)}}
 if(z0>.35&&p.z<=.35&&Math.abs(p.x)<3.75&&p.y<2.55&&kR.dist(p.x,p.y)<.4){sfx('hit');v.set(Math.sign(p.x-kR.x||1)*rnd(1,4),rnd(1,3),rnd(3,6));return acaba('defesa','O GOLEIRO PEGOU!',Math.abs(p.x)<1.6?'Ele estava no caminho. Procure o canto.':'Foi buscar no canto!',1)}
 if(z0>0&&p.z<=0){const ax=Math.abs(p.x),dp=p.y<2.5?Math.abs(ax-3.66):9,db=ax<3.72?Math.abs(p.y-2.44):9;if(Math.min(dp,db)<.12){sfx('post');p.z=.05;v.z=rnd(4,8);v.x*=-.4;return acaba('trave','NA TRAVE!','Faltaram centímetros.',1)}
  if(ax<3.66&&p.y<2.44){J.gol=true;return acaba('gol','GOL!',J.toques>1?'A jogada toda passou pelos seus pés.':J.toques?'Passou, recebeu e guardou.':'Direto do meio para a rede.',2)}return acaba('perdeu','PRA FORA!',ax>3.66?'Passou ao lado do gol.':'Passou por cima do gol.',0)}}
function rede(dt){const p=B.p,v=B.v;if(J.gol){const bz=-1.85+cl(p.y/2.4,0,1)*.85;if(p.z<bz){if(!bulge){sfx('net');bulge={x:p.x,y:p.y,t:0,a:Math.min(.55,-v.z*.022)}}p.z=bz;v.z=Math.abs(v.z)*.07;v.x*=.25;v.y*=.3}if(Math.abs(p.x)>3.5){p.x=Math.sign(p.x)*3.5;v.x*=-.2}}else if(p.z<-7.7){p.z=-7.7;v.z*=-.3}}

// ---------- fim da jogada
function acaba(res,h,p,bom){if(PT.length<JOGADAS)PT.push(res);if(DIA.on)DIA.marca(res==='gol');placar();J.res=res;J.ph='fim';J.tf=0;J.bom=bom;J.fimc=clock;show(h,p);tip('');carga=-1;painel();G.joy=bom?1:0;sfx(bom===2?'cheer':'ooh');bedv(bom===2?1.3:.9)}
function recebe(a){if(a.ali)return domina(a);J.bola=a;a.K=TOQUE;a.kt=-.05;toca('chute',.3,{r:1.15});acaba('interceptado','INTERCEPTADO!',J.tv<.35?'O marcador estava na frente.':J.passe.porcima?'A bola ficou tempo demais no ar.':'O marcador cortou o caminho.',0)}
function tomaram(m){foto();m.K=BOTE;m.kt=-.1;J.bola=m;toca('chute',.6);acaba('desarmado','DESARMADO!','A marcação chegou antes.',0)}

// ---------- você com a bola
function posse(dt){const e=J.m,k=J.k,fr=(k.f||0)-(k.t||0),ld=(k.d||0)-(k.e||0),m=J.pr,d=dist(m,e),pr=J.prot>0;J.imune-=dt;
 if(fr||ld){const l=Math.hypot(fr,ld),s=Math.sin(eu.a),c=Math.cos(eu.a),x=(s*fr+c*ld)/l,z=(-c*fr+s*ld)/l;mover(e,dt,e.x+x*4,e.z+z*4,carga>=0?3.6:pr?4.2:5.15,false)}else mover(e,dt,e.x,e.z,0);
 for(const a of A)if(a.ali&&a!==e)corre(a,dt);for(const q of advs())if(q!==m){if(q.tonto>0)q.tonto-=dt;fecha(q,dt)}
 if(pr&&(J.prot-=dt)<=0&&d<2.2){m.tonto=.7}
 if(Math.abs(e.s)>2.5)J.chega-=dt*.35;const falta=Math.max(.12,J.chega-J.t);
 if(m.tonto>0){m.tonto-=dt;mover(m,dt,m.x+Math.sin(m.hip),m.z+Math.cos(m.hip),1,false)}
 else if(pr&&d<1.5){mover(m,dt,m.x,m.z,1);if(d<1.15){m.x=e.x+(m.x-e.x)/d*1.15;m.z=e.z+(m.z-e.z)/d*1.15}}
 else mover(m,dt,e.x+Math.sin(e.hip)*e.s*.15,e.z+Math.cos(e.hip)*e.s*.15,cl((d-.9)/falta,1.4,D.v+(J.atk?.4:1)),false);
 // a bola vai à frente de quem corre; parado, acompanha o olhar; protegendo, fica do lado oposto ao marcador
 const v=Math.abs(e.s),al=pr&&d<4?Math.atan2(e.x-m.x,e.z-m.z):v>1?e.hip:Math.PI-eu.a,r=.75+Math.max(0,v-1)*(.16+.24*Math.abs(Math.sin(e.f*Math.PI)));J.ab+=ang(al-J.ab)*Math.min(1,dt*9);B.p.set(e.x+Math.sin(J.ab)*r,.11,e.z+Math.cos(J.ab)*r);B.v.set(Math.sin(e.hip)*e.s,0,Math.cos(e.hip)*e.s);
 if(carga>=0){carga+=dt;painel()}
 const p=B.p;if(Math.hypot(p.x-kR.x,p.z-.3)<1.15){sfx('hit');J.bola=null;B.v.set(0,0,0);return acaba('defesa','O GOLEIRO PEGOU!','Ele saiu nos seus pés.',1)}
 if(p.z<0||Math.abs(p.x)>34.1||p.z>58){J.bola=null;if(p.z<0&&Math.abs(p.x)<3.6){J.gol=true;J.fin=e;return acaba('gol','GOL!','Entrou com bola e tudo.',2)}return acaba('fora','PRA FORA!','A bola saiu pela linha.',0)}
 if(J.imune<=0&&!pr)for(const q of advs())if(!(q.tonto>0)&&dist(q,e)<.95)return tomaram(q);
 if((J.tp2=(J.tp2||0)-dt)<=0){J.tp2=.4;if(!pr){const a=J.pr;pressao();if(J.pr!==a){J.chega=Math.max(J.chega,J.t+.45);marca()}}}}

// ---------- passo do jogo
function step(dt){if(J.pausa||J.ph==='painel'){if(J.ph==='painel')clock+=dt;return}clock+=dt;
 if(J.ph==='replay')return passoReplay(dt);
 J.t+=dt;J.bt+=dt;const livreOlhar=()=>J.ph==='olha'||J.ph==='dominio'||J.ph==='voo'&&J.trocou;
 if(!travado&&!touch&&livreOlhar()){const b=q=>q<.1?(q-.1)/.1:q>.9?(q-.9)/.1:0;eu.a+=b(mx)*dt*2.6;eu.p=cl(eu.p-b(my)*dt*1.2,-1.1,.5)}
 for(const a of outros()){const c=advs().some(m=>m!==J.pr&&dist(m,a)<3.2);a.solto=Math.max(0,a.solto+(c?-dt*1.5:dt))}
 if((J.tr-=dt)<=0&&J.ph!=='fim'&&J.ph!=='chute'){marca();J.tr=D.tr*rnd(.8,1.2)}
 if(J.ph==='olha'){const a=A[0],a1=J.pr;for(const b of A)if(b.ali&&b!==J.m)corre(b,dt);for(const m of advs())if(m!==a1)fecha(m,dt);
  if(J.bola){a.tx=eu.x;a.tz=eu.z;if(J.t>.4&&a.kt>1){a.kt=-.3;a.K=chapa(a.st.kick)}gruda(a);if(J.t>.4&&a.kt>=0&&a.kt<1){J.bola=null;const d=dist(B.p,eu),s=Math.sqrt(36+2*ATRITO*d);B.v.set((eu.x-B.p.x)/d*s,0,(eu.z-B.p.z)/d*s);toca('chute',.6);a.tx=a.x+J.s*3;a.tz=46}}
  else rola(B.p,B.v,dt);
  const d=dist(a1,eu);mover(a1,dt,eu.x+(a1.x-eu.x)/d*9,eu.z+(a1.z-eu.z)/d*9,3.4);J.m.kt+=dt;J.m.hip=Math.PI-eu.a;
  if(!J.bola&&dist(B.p,eu)<.95){J.ph='dominio';J.bola=J.m;J.chega=J.t+D.press;J.ab=Math.atan2(B.p.x-eu.x,B.p.z-eu.z);toca('chute',.28,{r:1.2});J.m.K=TOQUE;J.m.kt=-.05;if(PT.length)tip('')}}
 else if(J.ph==='dominio')posse(dt);
 else if(J.ph==='voo'){J.tv+=dt;rola(B.p,B.v,dt);if(J.tv>J.np)planeja();if(!J.trocou&&J.tv>.16){const v=J.alvo.vai,r=Math.min(9,...advs().map(m=>m.vai?m.vai.t:9));if(v.t-J.tv<.3&&r>v.t-.05){J.trocou=true;vira(J.alvo)}}
  for(const a of A){if(a.tonto>0)a.tonto-=dt;if(a.ali){if(a===J.alvo&&a.vai)mover(a,dt,a.vai.x,a.vai.z,6.2,dist(a,a.vai)<1.2);else if(a===J.deu&&J.tv<.4)mover(a,dt,a.x,a.z,0);else corre(a,dt)}else if(J.tv<D.re)mover(a,dt,a.x+Math.sin(a.hip)*a.s,a.z+Math.cos(a.hip)*a.s,Math.max(1,Math.abs(a.s)));else if(a.vai)mover(a,dt,a.vai.x,a.vai.z,D.v,false);else if(a===J.pr)mover(a,dt,J.alvo.x-J.alvo.x/gol(J.alvo)*2,J.alvo.z-J.alvo.z/gol(J.alvo)*2,D.v);else fecha(a,dt)}
  let q=null,b=9;for(const a of A){if(a===J.deu&&J.tv<.8||a.tonto>0)continue;const d=dist(a,B.p),r=a.adv?(J.tv<D.re?.42:.72):.85;if(d<r&&B.p.y<(a.adv?1.75:1.85)&&d<b){b=d;q=a}}
  const p=B.p;if(q)recebe(q);else if(p.z<1.3&&p.z>-.2&&Math.abs(p.x)<3.9&&p.y<2.6){sfx('hit');B.v.set(0,0,0);acaba('interceptado','FICOU COM O GOLEIRO!','Passe forte demais.',0)}else if(Math.abs(p.x)>34.1||p.z<-.1||p.z>58)acaba('fora','PRA FORA!','Ninguém chegou na bola.',0);else if(J.tv>6)acaba('fora','BOLA PERDIDA!','Ninguém chegou na bola.',0)}
 else{if(J.ph==='chute'||['gol','defesa','trave','perdeu','travado'].includes(J.res)){finaliza(dt);rede(dt)}else if(J.bola)gruda(J.bola);else rola(B.p,B.v,dt);
  for(const a of A){if(J.gol&&a===J.fin)continue;mover(a,dt,a.x+Math.sin(a.hip)*3,a.z+Math.cos(a.hip)*3,J.ph==='chute'?3.5:a===J.m?1.2:2.4,false)}
  if(J.ph==='fim'&&(J.tf+=dt)>(J.gol?3.8:1.7))abreReplay()}
 const ui=livreOlhar();if($('mj').hidden===ui)$('mj').hidden=!ui;
 J.gl=Math.max(0,J.gl-dt/.4);const gk=sm(1-J.gl);eu.x=J.gl?lerp(J.gx,J.m.x,gk):J.m.x;eu.z=J.gl?lerp(J.gz,J.m.z,gk):J.m.z;
 if(J.gl){const k=Math.min(1,dt*9);eu.a+=ang(J.ga-eu.a)*k;eu.p+=(-.15-eu.p)*k}
 separa();kR.bx+=(cl(B.p.x*.16,-2,2)-kR.bx)*Math.min(1,dt*3);kR.step(dt);netw(dt);
 ball.rotation.x+=B.v.z*dt*5;ball.rotation.z-=B.v.x*dt*5;
 // sem a bola para jogar, os olhos acompanham o lance
 if(!ui&&!(J.ph==='voo'&&J.tv<.12)){const k=Math.min(1,dt*(J.ph==='voo'?11:6)),d=dist(B.p,eu);eu.a+=ang(Math.atan2(B.p.x-eu.x,-(B.p.z-eu.z))-eu.a)*k;eu.p+=(Math.max(-.5,Math.atan2(Math.min(B.p.y,6)*.7+.4-OLHO,d))-eu.p)*k;J.fov+=(cl(64-d*1.1,26,VIS)-J.fov)*Math.min(1,dt*3)}else J.fov+=(VIS+Math.min(5,Math.abs(J.m.s))-J.fov)*Math.min(1,dt*6);
 J.rec.push({c:clock,a:A.map(a=>({x:a.x,z:a.z,hip:a.hip,s:a.s,f:a.f,kt:a.kt,K:a.K,ac:a.ac,ol:a.ol,gi:a.gi,gz:a.gz})),b:B.p.toArray(),q:ball.quaternion.toArray(),k:{x:kR.x,py:kR.py,th:kR.th,k:kR.k,mid:kR.mid,on:kR.on,ty:kR.ty,eth:kR.eth},n:bulge&&{...bulge}})}

// ---------- replay visto de cima: para em cada passe e mostra quem estava livre
// no replay já se sabe quando vem o toque, então o jogador arma a perna antes dele
const arma=r=>A.forEach((_,i)=>{let n=null;for(let j=r.length-2;j>=0;j--){const a=r[j].a[i],b=r[j+1].a[i];if(b.kt<a.kt-.02&&b.kt>-.2&&b.K!==TOQUE)n={c:r[j+1].c-b.kt,K:b.K,h:b.hip};if(n){const t=r[j].c-n.c;if(t<-.31||a.kt<.3)n=null;else if(a.kt>=.3){a.kt=t;a.K=n.K;a.hip+=ang(n.h-a.hip)*sm((t+.31)/.29)}}}});
function abreReplay(){show();J.ph='replay';const lim=J.fimc+(J.gol?.9:.5),p0=J.fotos[0]?.c??J.fimc,ini=Math.max(J.rec[0].c,p0-1.8,J.fimc-16);J.rec=J.rec.filter(q=>q.c>=ini&&q.c<=lim);J.fotos=J.fotos.filter(f=>f.c>=ini);arma(J.rec);J.ri=0;J.fi=0;J.foco=null;J.rc=J.rec[0].c;J.par=0;J.rt=0;tip(touch?'Replay. Em verde, quem estava livre. Toque para pular':'Replay. Em verde, quem estava livre. Clique para pular')}
function passoReplay(dt){J.rt+=dt;if(J.par>0){J.par-=dt;return}const f=J.fotos[J.fi];if(f&&J.rc>=f.c){J.fi++;J.par=.9;J.foto=f;return}
 const r=J.rec,fi=r[r.length-1].c;J.rc+=dt*(J.rc<fi-2.6?1.5:.85);while(J.ri<r.length-2&&r[J.ri+1].c<=J.rc)J.ri++;if(J.rc>fi+.4)segue()}
const TIT={interceptado:'Passe interceptado',fora:'Bola para fora',desarmado:'Desarmado',travado:'Chute travado',gol:'Gol',defesa:'Defesa do goleiro',trave:'Na trave',perdeu:'Chute para fora'};
// acabou o replay: próxima jogada direto, ou o resultado da partida
function segue(){if(DIA.on)return DIA.segue();if(PT.length<JOGADAS)return jogada();
 const n=PT.filter(r=>r==='gol').length;$('mja').hidden=true;J.ph='painel';tip('');show();if(document.pointerLockElement)document.exitPointerLock();$('mj').hidden=$('score').hidden=true;cv.className='';$('menu').hidden=false;$('menu').className='over';$('acao').hidden=false;$('dif').hidden=false;$('alt').hidden=false;
 $('mt').textContent=n===JOGADAS?'Cinco gols em cinco jogadas!':n?`${['','Um gol','Dois gols','Três gols','Quatro gols'][n]} em cinco jogadas`:'Nenhum gol desta vez';
 $('mjr').hidden=false;$('mjr').innerHTML=PT.map(r=>`<li class="${r==='gol'?'g':''}">${TIT[r]}</li>`).join('');
 $('go').textContent='Jogar de novo';act.go=comeca;$('alt').textContent='Início';act.alt=home;$('go').focus();sfx('whistle')}

// ---------- desenho
function frame(dt=0){const rp=J.ph==='replay'||J.ph==='painel',r=J.rec;let f=null,g=null,k=0;
 if(rp){f=r[J.ri];g=r[Math.min(J.ri+1,r.length-1)];k=g.c>f.c?cl((J.rc-f.c)/(g.c-f.c),0,1):0;Object.assign(kR,f.k);B.p.fromArray(f.b).lerp(new T.Vector3().fromArray(g.b),k);ball.quaternion.fromArray(f.q);bulge=f.n?{...f.n}:null;if(bulge)netw(0)}
 for(const q of todos())q.h.root.visible=false;gkB.root.visible=ref.root.visible=ret.visible=taca.visible=papel.visible=cal.visible=false;gl.forEach(m=>m.visible=false);pista.forEach(m=>m.visible=false);gkR.root.visible=true;kR.draw();
 // câmera
 const as=C.aspect,festa=!rp&&J.gol&&J.ph==='fim'&&J.tf>1;let fov;
 if(rp){// de cima, enquadrando quem importa
  const pass=J.fotos.some(q=>J.rc>q.c-1.2&&J.rc<q.c+.15),l=[[B.p.x,B.p.z]];f.a.forEach((a,i)=>{if(A[i].adv&&pass)return;if(Math.hypot(a.x-B.p.x,a.z-B.p.z)<(pass?24:8))l.push([a.x,a.z])});if(!pass&&B.p.z<24)l.push([0,0]);
  const X=l.map(q=>q[0]),Z=l.map(q=>q[1]),x0=Math.min(...X),x1=Math.max(...X),z0=Math.min(...Z),z1=Math.max(...Z),al=Math.max((x1-x0)/as,z1-z0,13)+6,c=J.foco||(J.foco={x:(x0+x1)/2,z:(z0+z1)/2,al}),q=Math.min(1,dt*2.2);
  c.x+=((x0+x1)/2-c.x)*q;c.z+=((z0+z1)/2-c.z)*q;c.al+=(al-c.al)*q;const y=c.al/2/Math.tan(20*Math.PI/180);C.position.set(c.x,y*.94,c.z+y*.36);C.lookAt(c.x,0,c.z);fov=40}
 else if(festa){const a=J.fin,q=J.tf*.25;C.position.set(a.x+Math.sin(q)*4.6,1.35,a.z-Math.cos(q)*4.6);C.lookAt(a.x,1.1,a.z);fov=44}
 else{const pr=J.ph==='dominio'&&J.prot>0&&!calm?Math.sin(cl(J.prot/PROT,0,1)*Math.PI):0,y=OLHO-pr*.14+(calm?0:Math.sin(clock*1.7)*.008+Math.sin(J.m.f*Math.PI*4)*.02*Math.min(1,Math.abs(J.m.s)/4)),c=Math.cos(eu.p);C.position.set(eu.x,y,eu.z);C.lookAt(eu.x+Math.sin(eu.a)*c,y+Math.sin(eu.p),eu.z-Math.cos(eu.a)*c);C.rotateZ(pr*.05);fov=2*Math.atan(Math.tan(J.fov*Math.PI/360)*Math.max(1,1.1/as))*180/Math.PI}
 C.fov=Math.min(88,fov);C.updateProjectionMatrix();
 // jogadores: quem está às costas da câmera não é desenhado
 const fx=Math.sin(eu.a),fz=-Math.cos(eu.a),ui=J.ph==='dominio';
 A.forEach((a,i)=>{let o=a;if(rp){const p=f.a[i],n=g.a[i];o={...p,x:lerp(p.x,n.x,k),z:lerp(p.z,n.z,k),f:lerp(p.f,n.f,k),hip:p.hip+ang(n.hip-p.hip)*k,kt:n.kt>p.kt&&n.kt-p.kt<.1?lerp(p.kt,n.kt,k):p.kt}}
  else if(festa){if(a.adv&&dist(a,J.fin)<4)return}else{const dx=a.x-eu.x,dz=a.z-eu.z,d=Math.hypot(dx,dz);if(dx*fx+dz*fz<0&&d>4||d<.9&&(a===J.m||!ui)||a===J.m&&J.gl<.35)return}
  a.h.root.visible=true;a.h.root.scale.setScalar(rp?1.4:1);a.h.yaw.children[0].castShadow=rp||Math.hypot(a.x-eu.x,a.z-eu.z)<24;if(festa&&a===J.fin){party(a.h,a.q.cel==='aviao'||a.q.cel==='joelho'?'pula':a.q.cel,J.tf-.6,a.x,a.z,Math.PI);return}
  a.h.root.rotation.z=0;desenha(a,o);if(rp)a.h.root.position.y*=1.4});
 ball.position.copy(B.p);ball.scale.setScalar(rp?2.4:1);trail.forEach((m,i)=>{m.visible=!rp&&(J.ph==='voo'||J.ph==='chute');m.position.copy(B.p).addScaledVector(B.v,-.011*(i+1))});
 const q=J.foto,mostra=J.ph==='replay'&&q&&(J.par>0||J.rc<q.c+.4);aneis.forEach((m,i)=>{const e=mostra&&q.l[i];m.visible=!!e;if(e){const a=A[e[0]].h.root.position;m.position.set(a.x,.03,a.z);m.material.color.set(e[1]?0x4dff9a:0xffffff);m.material.opacity=e[1]?.95:.35}});
 {const h=Math.atan(Math.tan(C.fov*Math.PI/360)*as),r=ang(Math.atan2(B.p.x-eu.x,eu.z-B.p.z)-eu.a),v=!rp&&!festa&&(J.ph==='olha'||J.ph==='voo'||J.ph==='fim')&&Math.abs(r)>h*.96,e=$('mja');if(e.hidden===v)e.hidden=!v;if(v){e.style.left=50+Math.sin(r)*44+'%';e.style.top=50-Math.cos(r)*38+'%';e.style.transform=`translate(-50%,-50%) rotate(${r}rad)`}}
 const hb=J.ph==='fim'&&J.bom?Math.min(1,J.tf/.15)*(J.gol?1:.45):0;crowd.forEach((q,i)=>{const u=q.userData.u;u.tm.value=calm?0:clock;u.up.value+=((hb?(i===0?hb:0):.1)-u.up.value)*.12});
 bota(!rp&&!festa&&!J.gl?J.bt:9,J.m.st.m)}

// ---------- controles
function trava(){if(touch||!cv.requestPointerLock)return;try{cv.requestPointerLock()?.catch?.(()=>{})}catch(e){}}
const ativo=()=>G.ph==='meia'&&J.ph!=='painel',jogando=()=>ativo()&&J.ph!=='replay'&&!J.pausa;
const larga=()=>{carga=-1;J.k={};if(ativo())painel()};
const pausa=()=>{if(!ativo()||J.pausa)return;J.pausa=true;larga();$('mjz').hidden=false;cv.className='';if(document.pointerLockElement)document.exitPointerLock();$('mjc').focus()};
const volta=()=>{$('mjz').hidden=true;J.pausa=false;cv.className='live';trava()};
document.addEventListener('pointerlockchange',()=>{const t=document.pointerLockElement===cv;if(travado&&!t)pausa();travado=t;mx=my=.5});
let dedo=null;
cv.addEventListener('pointermove',e=>{if(!jogando())return;mx=e.clientX/innerWidth;my=e.clientY/innerHeight;let dx=e.movementX,dy=e.movementY,k=.0022;if(e.pointerType==='touch'){if(!dedo||dedo.id!==e.pointerId)return;dx=e.clientX-dedo.x;dy=e.clientY-dedo.y;dedo.x=e.clientX;dedo.y=e.clientY;k*=2.4}
 if(J.ph==='olha'||J.ph==='dominio'||J.ph==='voo'&&J.trocou){eu.a=ang(eu.a+cl(dx,-400,400)*k);if(J.gl)J.ga+=cl(dx,-400,400)*k;eu.p=cl(eu.p-cl(dy,-400,400)*k,-1.1,.5)}});
const BT={0:'passe',2:'chute'};
cv.addEventListener('mousedown',e=>{if(!ativo()||J.pausa||!jogando())return;if(BT[e.button])aperta(BT[e.button])});
cv.addEventListener('pointerdown',e=>{if(!ativo()||J.pausa)return;if(J.ph==='replay'){if(J.rt>.25)segue();return}if(e.pointerType==='touch'){dedo={id:e.pointerId,x:e.clientX,y:e.clientY};return}if(!travado)trava()});
addEventListener('mouseup',e=>{if(ativo()&&BT[e.button])solta(BT[e.button])});
for(const k of['pointerup','pointercancel'])addEventListener(k,e=>{if(dedo?.id===e.pointerId)dedo=null});
const TEC={KeyW:'f',ArrowUp:'f',KeyS:'t',ArrowDown:'t',KeyA:'e',ArrowLeft:'e',KeyD:'d',ArrowRight:'d'};
addEventListener('keydown',e=>{if(!ativo())return;if(TEC[e.code]&&!J.pausa){J.k[TEC[e.code]]=1;e.preventDefault()}if(e.repeat)return;if(e.code==='Escape')J.pausa?volta():pausa();if(e.code==='KeyF')aperta('chute');if(e.code==='Space'&&!J.pausa){e.preventDefault();J.ph==='replay'?J.rt>.25&&segue():proteger()}});
addEventListener('keyup',e=>{if(TEC[e.code]&&J.k)delete J.k[TEC[e.code]];if(e.code==='KeyF'&&ativo())solta('chute')});
addEventListener('blur',larga);
const botao=(id,a,s)=>{const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();a()});if(s)for(const k of['pointerup','pointercancel'])b.addEventListener(k,s);b.addEventListener('contextmenu',e=>e.preventDefault())};
botao('mjs',proteger);botao('mjp',()=>aperta('passe'),()=>solta('passe'));botao('mjt',()=>aperta('chute'),()=>solta('chute'));botao('mjw',()=>J.k.f=1,()=>delete J.k.f);
$('mjc').onclick=volta;$('mjq').onclick=()=>home();

// ---------- menu
function sai(){PT=[];$('score').className='';$('score').hidden=$('mjr').hidden=true;J.ph='fora';J.pausa=false;carga=-1;$('mja').hidden=$('mj').hidden=$('mjz').hidden=true;if(aneis)aneis.forEach(m=>m.visible=false);FILA.forEach(m=>m.visible=true);ball.scale.setScalar(1);for(const q of todos()){q.h.root.scale.setScalar(1);q.h.yaw.children[0].castShadow=true}for(const q of[...(maisA||[]),...maisR])q.h.root.visible=false;kR.reset();bulge=null;back.attributes.position.array.set(b0);back.attributes.position.needsUpdate=true;B.p.set(0,.11,11);B.v.set(0,0,0);show();tip('');lugar(null);if(document.pointerLockElement)document.exitPointerLock()}
function menu(){if(J.ph!=='fora')sai()}
for(const q of document.querySelectorAll('[name=f]'))q.addEventListener('change',()=>home());
return{unica,menu,step,frame,J,eu,DM,get A(){return A},jogada,comeca,aperta,solta,passa,chuta,proteger,outros,ideal,livre,passe,forca,alto,perto}})();
