// PRINCIPAL: câmera, desenho de cada quadro, qualidade dos gráficos e início do jogo. É o último a carregar.
let clock=0;const cam={fov:42,p:new T.Vector3(0,1.7,16),l:new T.Vector3(0,1.2,0),roll:0},bootT={v:9};
// ---------- desenho
function frame(dt){if(G.ph!=='menu')VITRINE.fora();if(G.ph==='meia')return MEIA.frame(dt);
 const menu=G.ph==='menu'||G.ph==='over',rp=G.ph==='replay',pt=G.ph==='party',def=!G.me&&!menu,fp=def&&!rp&&!pt&&!(G.ph==='result'&&G.resT>.38),me3=G.me&&(rp||pt)&&!menu;
 gkR.root.visible=!def&&!(G.ph==='over'&&G.won!==null);gkB.root.visible=def&&!fp;SH.forEach(q=>q.h.root.visible=def&&q.h===sht&&!pt||G.ph==='over'&&G.won===false);AZ.forEach(q=>q.h.root.visible=me3&&q===G.az||G.ph==='over'&&G.won);ref.root.visible=!fp;
 let f=null,kp=null;if(rp){f=rec[Math.min(G.ri,rec.length-1)];Object.assign(G.me?kR:kB,f.k);B.p.fromArray(f.p);B.v.fromArray(f.v);ball.quaternion.fromArray(f.b);bulge=f.n?{...f.n}:null;if(bulge)netw(0)}
 kR.draw();kB.draw();
 const an=f?f.a:anim();if(def&&!pt)kp=kicker(sht,ST[G.q.k],an,opts());else if(me3&&rp)kp=kicker(G.az.h,ST[G.az.k],an,opts());
 pista.forEach(m=>m.visible=false);
 if(W.on&&!menu&&!pt){const L=G.me?SH:AZ,y=salto(an.tt),yw=Math.atan2(-W.U[0],-W.U[1]);for(let i=0;i<W.n;i++){const q=L[i].h,e=(i-(W.n-1)/2)*.5;q.root.visible=true;barreira(q,i,W.c[0]+W.R[0]*e,W.c[1]+W.R[1]*e,yw,y)}
  if(G.me&&(G.ph==='aim'||G.ph==='run')&&G.diff<2){const o={g:FG,ax:G.cv*AX,low:G.aim.y<.34},v=14+12*(G.ph==='run'?cl(G.pow,.5,1):.66),jp=W.jump;W.jump=!o.low;const c=cruza(G.aim.x,o.low?.11:G.aim.y,v,o);W.jump=jp;G.livre=!c.bate;pista.forEach((m,i)=>{const q=voo(G.aim.x,o.low?.11:G.aim.y,v,o,(i+1)/16*Math.min(.8,c.k+.14));m.visible=true;m.position.set(q.x,q.y,q.z);m.scale.setScalar(.7+i*.07);m.material.color.set(c.bate?0xff6b5e:0xffffff)})}}
 if(pt){if(G.me)party(G.az.h,G.az.cel,G.t,G.az.cel==='joelho'?1:.4,10.2,.35);else party(gkB,'pula',G.t,kB.x*.6,1.2,.1)}
 taca.visible=papel.visible=G.ph==='over'&&G.champ;if(G.champ&&G.ph==='over'){chuva();taca.position.set(0,0,5.7);taca.rotation.y=clock*.5}
 if(G.ph==='over'&&G.won!==null)(G.won?AZ:SH).forEach((q,i)=>party(q.h,G.won?['aviao','joelho'].includes(q.cel)?'pula':q.cel:['soco','calmo','danca','pula','soco'][i],clock+i*.37,(i-2)*1.15,4.2-(i%2)*.8,0));
 const hb=['result','party'].includes(G.ph)?Math.min(1,G.resT/.15+(pt?1:0)):G.ph==='over'&&G.won!==null?1:0,az=G.ph==='over'?G.won:G.joy===1;
 crowd.forEach((g,i)=>{const on=(i===0)===az?hb:0,u=g.userData.u;u.tm.value=calm?0:clock;u.up.value+=((hb?(on?1:0):.1)-u.up.value)*.12});
 ball.position.copy(B.p);trail.forEach((m,i)=>{m.visible=!rp&&B.live&&!B.done;m.position.copy(B.p).addScaledVector(B.v,-.011*(i+1))});
 ret.visible=G.ph==='aim'||G.ph==='run';ret.scale.setScalar(W.on?1.35:1);if(G.chip)ret.position.set(0,1.4,.02);else ret.position.set(G.aim.x+(ret.sx||0),G.aim.y+(ret.sy||0),.02);
 ret.m.color.set(G.chip?0xffffff:G.diff<2&&(W.on?G.livre&&Math.abs(G.aim.x)<3.5&&G.aim.y<2.3:safe(G.aim))?0x4dff9a:0xffd166);const as=C.aspect;let fov=def?42:menu?42:35,roll=0;
 if(G.ph==='over'){cam.p.set(Math.sin(clock*.3)*.8,1.7,11.5);cam.l.set(0,.15,3);fov=40}
 else if(menu)fov=VITRINE.frame(dt)
 else if(rp&&W.on&&an.tt<B.T*.58){const a=loc(-W.side*1.9,11+5.6-sm((an.tt+.5)/1.2)*1.2);cam.p.set(a[0],2.5,a[1]);cam.l.set(lerp(B.p.x,0,.55),1.1,lerp(B.p.z,0,.55));fov=34}
 else if(rp){if(an.tt<.13){const sx=-(G.me?ST[G.az.k]:ST[G.q.k]).m;cam.p.set(sx*5.6,1.15,12.4);cam.l.set(kp.x*.6,.98,lerp(kp.z,11.5,.3));fov=36}else{const sx=Math.sign(B.tx||1);cam.p.set(-sx*2.1,1.05,-3.7);cam.l.set(sx*.9,1.15,2.2);fov=58}}
 else if(pt){const h=G.me?G.az.h:gkB;cam.p.set(h.root.position.x*.5+1.2,1.25,G.me?16.4:6.6);cam.l.set(h.root.position.x*.8,1.15,h.root.position.z);fov=34}
 else if(!def&&W.on){const u=G.ph==='aim'?0:G.ph==='run'?sm(G.rt/1.2):1,st=ST[G.az.k],q=path(st,G.ph==='aim'?0:G.ph==='run'?G.rt/1.2:1),sw=calm?0:Math.sin(q.s*st.n*Math.PI),a=loc(cl(q.x*.3,-.9,.9)*(1-u*.4),lerp(16.4,12.9,u)),f=B.live?sm((G.t-G.contact)/.8):0;cam.p.set(a[0],1.74+Math.abs(sw)*.04*(G.ph==='run'),a[1]);cam.l.set(0,lerp(lerp(-.95,.2,u),1.1,f),0);fov=lerp(lerp(31,25,u),17,f)}
 else if(!def){const u=G.ph==='aim'?0:G.ph==='run'?sm(G.rt/1.2):1,bob=calm?0:Math.sin(G.rt*11)*.03*(G.ph==='run');const st=ST[G.az.k],q=path(st,G.ph==='aim'?0:G.ph==='run'?G.rt/1.2:1),sw=calm?0:Math.sin(q.s*st.n*Math.PI);cam.p.set(cl(q.x*.42,-1.3,1.3)*(1-u*.3)+(st.roll||0)*sw*.5,1.7+Math.abs(sw)*(.03+st.bob*.5)*(G.ph==='run'),lerp(16,12.5,u));cam.l.set(0,lerp(.35,1.0,u),0);if(G.ph==='result')cam.p.z-=sm(G.resT)*1.5}
 else if(fp){const k=kB;cam.p.set(k.x+Math.sin(k.th)*.72,k.py+Math.max(.1,Math.cos(k.th)*.8),.5);roll=calm?0:k.th*.55;
  if(W.on){const f=B.live?sm((G.t-G.contact)/(B.T*.95)):0,d=Math.hypot(kp.x-SP.x,kp.z-SP.z);fov=lerp(19+d*.9,46,f);if(!B.live||B.p.z>3){cam.l.set(lerp(lerp(SP.x,kp.x,.35),B.p.x,f),lerp(.95,B.p.y,f*.7),B.live?B.p.z:SP.z)}else cam.l.z=3}
  else{const f=B.live?sm((G.t-G.contact)/.22):0;fov=lerp(26+Math.abs(kp.x)*(as<1.3?4.2:3),52,f);if(B.p.z>3)cam.l.set(lerp(kp.x*.55,B.p.x,f),lerp(1,B.p.y,f*.8),lerp(12,B.p.z,f));else cam.l.z=3}}
 else{cam.p.set(-2.2,1.5,9.2);cam.l.set(0,1.1,0)}
 fov=Math.min(88,2*Math.atan(Math.tan(fov*Math.PI/360)*Math.max(1,(def?.8:1.25)/as))*180/Math.PI);C.fov=fov;C.updateProjectionMatrix();
 C.position.copy(cam.p);C.lookAt(cam.l);C.rotateZ(roll);
 const bt=G.me&&!menu?G.t-(G.contact||9):9;bota(G.me&&G.ph!=='aim'&&!menu&&!rp&&!pt?bt:9,G.az?ST[G.az.k].m:-1);
 const hf=Math.tan(fov*Math.PI/360);gl.forEach(g=>{const s=g.userData.s;g.visible=fp;const k=kB.k,nx=-G.dv.x/3.35,ny=(G.dv.y-1.2)/1.15,d=.9,y=hf*d,w=Math.min(y*as,y*1.5);
  g.scale.setScalar(hf*2.1);g.position.set(s*w*.42+nx*w*.2+(kB.mid?-s*w*.2*k:nx*w*.35*k),-y*.62+ny*y*.14+k*y*(.35+ny*.3),-d);g.rotation.z=-nx*(.25+k*.7)-s*.12})}
function size(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);C.aspect=w/h}
addEventListener('resize',size);size();
let lt=0,run=true;let fa=16,fc=0,ft=0,leve=false,pr=1;
const graf=l=>{leve=l;sun.castShadow=!l;S.environment=l?null:AMB;S.traverse(o=>{if(o.isMesh&&o.material&&!Array.isArray(o.material))o.material.needsUpdate=true;else if(Array.isArray(o.material))o.material.forEach(m=>m.needsUpdate=true)});pr=l?Math.min(devicePixelRatio,.85):Math.min(devicePixelRatio,1.5);R.setPixelRatio(pr);size();fc=0;fa=16};
for(const q of document.querySelectorAll('[name=g]')){q.onchange=()=>{graf(q.value==='1');keep('graf',leve)};if((keep('graf')?'1':'0')===q.value)q.checked=true}graf(!!keep('graf'));
// na página inicial, quando a rolagem tampa o estádio, ele não precisa ser desenhado
const coberto=()=>G.ph==='menu'&&!$('menu').hidden&&$('menu').scrollTop>$('capa').offsetHeight;
const loop=t=>{if(!run)return;const rd=t-lt;if(rd<900&&!document.hidden){fa+=(rd-fa)*(rd>60?.2:.06);ft+=rd;if((++fc>45||ft>1800&&fc>5)&&fa>21){ft=0;if(pr>.62){pr=Math.max(.6,pr*.78);R.setPixelRatio(pr);size();fc=0}else if(!leve&&fa>26){graf(true);pr=.6;R.setPixelRatio(pr);size();$('g1').checked=true}}}const dt=Math.min(.3,(t-lt)/1000||0);lt=t;for(let e=dt;e>1e-4;e-=1/60)step(Math.min(e,1/60));if(!coberto()){frame(dt);R.render(S,C)}requestAnimationFrame(loop)};
$('j1').disabled=$('j2').disabled=$('j3').disabled=false;$('times').innerHTML=TM.map(q=>`<li><i style="background:${q.c}"></i>${q.n}</li>`).join('');
window.penalti={human,S,R,kicker,party,place,G,B,kR,kB,TM,rival,bracket,end,get K(){return K},set K(v){K=v},SH,AZ,ST,C,W,SP,DF,falta,pronto,anda,pula,cruza,get rec(){return rec},scoop,feint,step,frame,press,release,jump,begin,stop(){run=false},render(){frame(0);R.render(S,C)}};
rival(1);{const m=(keep('copa')||{}).f||keep('fmt');modo=MODOS[m]?m:'pen'}home();
const boots=d=>{if(d&&d.h){K=d.K||null;G.inCup=!!d.c;G.fkm=!!d.fk;G.sp=d.sp;G.rv=d.rv;G.rd=d.rd;G.lim=d.lim;G.fs=d.fs;G.mix=d.mix;G.diff=d.diff;const r=$('d'+d.diff);if(r)r.checked=true;begin(d.h,d.o,d.oa)}requestAnimationFrame(loop)};
const hot=window.claude?.hot;hot?.snapshot?.(()=>G.ph==='menu'||G.ph==='over'||DIA.on||ON.on?{}:{h:G.h,diff:G.diff,o:G.ord,oa:G.oa,c:G.inCup,K,fk:G.fkm,sp:G.sp,rv:G.rv,rd:G.rd,lim:G.lim,fs:G.fs,mix:G.mix});
hot?.ready?hot.ready(boots):boots(hot?.data);
