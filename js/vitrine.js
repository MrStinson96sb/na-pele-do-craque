// VITRINE: a cena animada que aparece atrás do menu. Cada modo tem a sua, e ela se repete.
// Só mexe no desenho: não usa nem altera o placar, a bola ou a vez do jogo. Os outros arquivos chamam VITRINE.mostra, frame e fora.
const VITRINE=(()=>{
const LUZ=R.toneMappingExposure,kV=Object.assign(Object.create(Keeper.prototype),{h:gkR}),CORTE=.22;let modo='pen',prox=null,t=0,vai=0,esc=1,on=false;
// para o menu não pesar: boneco simplificado em quase todos e sombra completa só no principal
const sombra=f=>{for(const q of[...AZ,...SH])q.h.yaw.children[0].castShadow=f(q);gkR.yaw.children[0].castShadow=f(null)},HEROI={pen:AZ[0],fal:AZ[3],meia:AZ[2],mix:AZ[2]};
const some=()=>{for(const q of[...AZ,...SH])q.h.root.visible=false;gkB.root.visible=false;papel.visible=false};
const bola=(x,y,z,giro=0)=>{ball.position.set(x,y,z);ball.rotation.set(-giro,0,giro*.2)};
const zera=()=>Object.assign(kV,{x:0,bx:0,py:.86,th:0,t:0,on:false,mid:false,k:0,vy:0,hang:0,tell:0,u:0});
// goleiro: parado até td, depois pula. Recalculado do começo em cada quadro, então a cena pode ir e voltar
const goleiro=(td,x,y,dur,hang=.1)=>{zera();kV.h=gkR;kV.clock=t;kV.step(0);if(t>td){kV.dive(x,y,dur);kV.hang=hang;for(let e=Math.min(2,t-td);e>0;e-=1/60)kV.step(Math.min(e,1/60))}kV.draw();gkR.root.visible=true};
// depois da linha a bola bate na rede e cai
const naRede=(x,y,e)=>{const z=-Math.min(1.5,e*9),q=Math.max(0,e-.17);bola(x*(1-q*.04),Math.max(.11,y-4.9*q*q),z+Math.min(.5,q*.5),e*8)};
const corre=(q,x,z,yaw,v,andou,K,kt)=>{const st=ST[q.b||q.k],sl=lerp(.5,1.4,cl(v/5.5,0,1)),g={...st,sl,d:Math.min(.6,.44/sl),heel:.12+st.heel*cl(v/5,0,1)},I={...E0,lx:.2,rx:.12,le:.36,re:.3,lf:0,rf:0,lz:.13,rz:.13,Le:.7,Re:.6,lean:.1,py:0};I.Y=ground(I)-.01;
 let P=mix(I,gait(andou,g).P,sm(v/.8));if(K)P=golpe(P,kt,K);q.h.root.visible=true;place(q.h,P,x,z,yaw,0,0,st.m)};
const CENAS={
 pen:{dur:4,f(){const tc=1.35,q=AZ[0],tt=t-tc,x=2.75,y=1.75,v=.56;some();q.h.root.visible=true;kicker(q.h,ST[q.k],{u:cl((tt+1.2)/1.2,0,1),tt,pz:0},{sd:0,tell:.22});goleiro(tc+.08,2.1,1.3,.5);
  if(tt<0)bola(0,.11,11);else if(tt<v){const k=tt/v;bola(x*k,lerp(.11,y,k)+4.9*v*v*k*(1-k),11*(1-k),tt*20)}else naRede(x,y,tt-v);
  return[2-vai*.06,.95,15.3,.1,1,3,32]}},
 fal:{dur:4.4,f(){const tc=1.35,q=AZ[3],tt=t-tc,g=[-3.2,18.5],U=[(2.1-g[0])/Math.hypot(2.1-g[0],g[1]),-g[1]/Math.hypot(2.1-g[0],g[1])],Rr=[-U[1],U[0]],x=2.85,y=1.95,o={ax:-9,g:FG},sp={...SP};some();
  Object.assign(SP,{x:g[0],z:g[1],r:Math.hypot(...g),th:Math.atan2(...g)});q.h.root.visible=true;kicker(q.h,ST[q.k],{u:cl((tt+1.2)/1.2,0,1),tt,pz:0},{sd:0,tell:.22});const T0=voo(x,y,18,o,1).T;
  const s=tt-.06,pulo=s>0?Math.max(0,2.5*s-4.9*s*s):0;for(let i=0;i<4;i++){const e=(i-1.5)*.5;SH[i].h.root.visible=true;barreira(SH[i].h,i,g[0]+U[0]*DW+Rr[0]*e,g[1]+U[1]*DW+Rr[1]*e,Math.atan2(-U[0],-U[1]),pulo)}
  goleiro(tc+T0-.5,2.15,1.5,.55);if(tt<0)bola(g[0],.11,g[1]);else if(tt<T0){const p=voo(x,y,18,o,tt/T0);bola(p.x,p.y,p.z,tt*16)}else naRede(x,y,tt-T0);Object.assign(SP,sp);
  return[-6.1+vai*.06,1.8,23.6,.1,1,6,26]}},
 meia:{dur:6,f(){const tp=1.5,tr=2.25,ts=3.35,y0=Math.PI,v=3.3;some();
  const az=20.3-v*Math.min(t,tp)-1.1*(1-Math.exp(-Math.max(0,t-tp)*2.5)),ax=-2.6,va=t<tp?v:v*.55*Math.exp(-(t-tp)*2),b=s=>[3.1-.35*Math.min(s,ts),17.5-3.2*Math.min(s,ts)-.9*(1-Math.exp(-Math.max(0,s-ts)*3))],bp=b(t),r=b(tr),pe=.5+.2*Math.abs(Math.sin(t*9));
  corre(AZ[3],ax,az,y0-cl((t-tp+.3)*3,0,1)*.5,va,20.3-az,chapa(ST.maestro.kick),t-tp);corre(AZ[2],bp[0],bp[1],y0,t<ts?3.2:1.6*Math.exp(-(t-ts)*2),17.5-bp[1],t<2.9?{w:.3,kn:.6,f:.12,op:.75,le:.1,arm:.6}:ST.canguru.kick,t<2.9?t-tr:t-ts);
  corre(SH[0],ax-1.25,az+.9,y0-.15,va+.2,21-az,null,0);const m=11.2-.8*Math.min(t,2.6);corre(SH[2],lerp(-1.2,.2,sm((t-1.5)/1.6)),m,.35+sm((t-1.5)/.8)*.5,t<2.6?.9:.2,m,null,0);corre(SH[4],5.1-.2*t,bp[1]+1.5,y0-.2,t<ts?3.2:1.2,24-bp[1],null,0);
  const x=-2.8,y=1.2,v2=.62;goleiro(ts+.12,-2.1,.9,.5);if(t<tp)bola(ax+.1,.11,az-pe,(20.3-az)*9);else if(t<tr){const k=(t-tp)/(tr-tp);bola(lerp(ax+.1,r[0],k),.11,lerp(20.3-v*tp-.5,r[1]-.5,k),t*20)}else if(t<ts){const d=.42+.35*Math.abs(Math.sin((t-tr)*5.7));bola(bp[0]-.05,.11,bp[1]-d,(17.5-bp[1])*9)}else if(t<ts+v2){const k=(t-ts)/v2,s=b(ts);bola(lerp(s[0],x,k),lerp(.11,y,k)+4.9*v2*v2*k*(1-k),(s[1]-.42)*(1-k),t*20)}else naRede(x,y,t-ts-v2);
  return[5-vai*.12,1.9,22.6-vai*.3,-.35,.95,6,29]}},
 mix:{dur:9,f(){some();[AZ[1],AZ[2],AZ[3]].forEach((q,i)=>{q.h.root.visible=true;party(q.h,['pula','soco','danca'][i],t+i*.37,(i-1)*1.35,8.2-(i%2)*.7,0)});goleiro(99,0,0,1);papel.visible=!calm;if(!calm)chuva();bola(1.35,.11,10.2);return[Math.sin(vai*.35)*1.5+.4,.85,15.2,0,1.15,6,38]}}};
// com as animações do sistema desligadas, a cena continua, mas a câmera fica parada e não há escurecimento nos cortes
const luzes=()=>{PERTO=modo==='mix'?13:3;sombra(q=>q===HEROI[modo])};
// põe a cena no espaço livre da tela: à direita no computador, em cima no celular
function frame(dt){if(!on){on=true;t=0;esc=1;luzes()}
 if(prox){esc+=dt/CORTE;if(esc>=1){modo=prox;prox=null;t=0;luzes()}}else esc=Math.max(0,esc-dt/CORTE);const c=CENAS[modo];
 t+=dt;if(t>c.dur-CORTE&&!prox){esc=1-(c.dur-t)/CORTE;if(t>=c.dur){t=0;esc=1}}
 R.toneMappingExposure=LUZ*(calm?1:1-.96*sm(cl(esc,0,1)));ball.scale.setScalar(1);vai=calm?0:t;const k=c.f(),w=innerWidth,h=innerHeight,alto=w<800;
 cam.p.set(k[0],k[1],k[2]);cam.l.set(k[3],k[4],k[5]);C.setViewOffset(w,h,alto?0:-w*.2,alto?h*.27:0,w,h);return k[6]*(alto?1.02:1)}
// saiu do menu: devolve tudo como estava
function fora(){if(!on)return;on=false;PERTO=13;sombra(()=>true);some();R.toneMappingExposure=LUZ;C.clearViewOffset()}
return{frame,fora,mostra(m){if(m===modo&&!prox)return;prox=m;if(!on)esc=1},get modo(){return prox||modo},get t(){return t},set t(v){t=v;esc=0}}})();
