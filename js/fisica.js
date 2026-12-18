// FÍSICA: voo e quique da bola, trave, rede, barreira e alcance do goleiro.
// ---------- goleiro
const RCH=1.25;
class Keeper{constructor(h){this.h=h;this.reset()}
 reset(){this.x=this.bx=0;this.py=.86;this.th=0;this.t=0;this.on=false;this.mid=false;this.k=0;this.vy=0;this.clock=rnd(0,9);this.hang=0;this.tell=0;this.u=0}
 dive(tx,ty,dur){if(this.on)return;this.on=true;this.t=0;this.dur=dur;this.sx=this.x;this.target(tx,ty)}
 target(tx,ty){this.mid=false;this.ty=ty;const dx=tx-this.sx;
  if(Math.abs(dx)<.75){this.mid=true;this.ex=this.sx+dx*.6;this.ey=ty>1.9?1.1:.86;this.eth=dx*.35;return}
  const s=Math.sign(dx),a=Math.min(Math.atan2(Math.abs(dx),ty-.86),1.62);this.eth=s*a;
  let px=tx-Math.sin(this.eth)*RCH;if((px-this.sx)*s<0)px=this.sx;this.ex=px;this.ey=Math.max(.28,ty-Math.cos(a)*RCH)}
 step(dt){this.clock+=dt;
  if(!this.on){const w=Math.sin(this.clock*3.1);this.x=this.bx+w*.13*(1-Math.abs(this.tell))+this.tell*.3;this.th=this.tell*.2;this.py=.84+Math.abs(Math.sin(this.clock*6))*.035;return}
  this.t+=dt;const u=this.u=cl(this.t/this.dur,0,1),e=this.k=1-(1-u)**1.8;
  if(u<1){this.x=lerp(this.sx,this.ex,e);this.py=lerp(.84,this.ey,e);this.th=lerp(0,this.eth,e)}
  else if(this.t>this.hang){const g=this.mid?.8:.2;if(this.py>g){this.vy-=9.8*dt;this.py=Math.max(g,this.py+this.vy*dt)}if(!this.mid){this.th+=(Math.sign(this.eth)*1.57-this.th)*Math.min(1,dt*6);this.x+=Math.sign(this.eth)*dt*Math.max(0,.6-(this.t-this.dur))}}}
 dist(x,y){if(this.mid||!this.on){const lo=.1,hi=this.on?1.95:1.7;return Math.hypot(x-this.x,y-cl(y,lo,hi))-.14}
  const r=lerp(.75,RCH,this.k),dx=Math.sin(this.th),dy=Math.cos(this.th),q=cl((x-this.x)*dx+(y-this.py)*dy,-.55,r);return Math.hypot(x-this.x-dx*q,y-this.py-dy*q)}
 draw(){const h=this.h,k=this.k,w=Math.sin(this.clock*3.1),li=1-Math.abs(this.tell),H=this.py+.03,c=cl((H-L3)/Math.cos(.28)/(L1+L2),.5,.999),jo=Math.acos(c);h.root.position.set(this.x,this.py+(this.on&&!this.mid?.06:.03),.3);h.root.rotation.z=-this.th;
  if(!this.on)h.pose({lx:jo,rx:jo,le:jo*2,re:jo*2,lf:0,rf:0,lz:.28,rz:.28,Lz:.72+.07*w,Rz:.72-.07*w,Lx:-.38-.06*Math.sin(this.clock*6),Rx:-.38+.05*Math.sin(this.clock*6+.6),Le:.7,Re:.64,lean:.3,hx:-.12,py:0,px:0,pr:.05*w*li,sr:-.03*w*li,sy:.05*w*li});
  else if(this.mid){const up=this.ty>1.2?2.7:.35;h.pose({lx:.4,rx:.4,le:.8,re:.8,lz:.3,rz:.3,Lz:lerp(.75,up,k),Rz:lerp(.75,up,k),Lx:-.4,Rx:-.4})}
  else{const s=this.eth>0;h.pose({lx:lerp(.5,s?-.1:.7,k),rx:lerp(.5,s?.7:-.1,k),le:lerp(.95,s?.25:1.1,k),re:lerp(.95,s?1.1:.25,k),lz:.15,rz:.15,Lz:lerp(.75,2.95,k),Rz:lerp(.75,2.95,k),Le:.1,Re:.1,Lx:-.15,Rx:-.15})}}}
const kR=new Keeper(gkR),kB=new Keeper(gkB);
// ---------- falta e barreira
// falta: SP é o ponto da bola; as corridas são calculadas na marca do pênalti e giradas para cá
const SP={x:0,z:11,r:11,th:0},W={on:false,n:0,off:0,jump:true,U:[0,-1],R:[1,0],c:[0,0],side:1},DW=9.15,FG=12.5,AX=13;
const loc=(x,z)=>{const c=Math.cos(SP.th),q=Math.sin(SP.th),d=z-11;return[SP.x+x*c+d*q,SP.z-x*q+d*c]};
const setW=()=>{W.c=[SP.x+W.U[0]*DW+W.R[0]*W.off,SP.z+W.U[1]*DW+W.R[1]*W.off]};
const salto=t=>{const q=t-.06;return W.jump&&q>0?Math.max(0,2.75*q-4.9*q*q):0};
// posição da bola na fração k do voo, sem simular
const voo=(x,y,v,o,k)=>{const T_=Math.hypot(x-SP.x,SP.z)/v,t=k*T_;return{T:T_,x:lerp(SP.x,x,k)-.5*(o.ax||0)*T_*T_*k*(1-k),y:o.low?.11:lerp(.11,y,k)+.5*(o.g||9.8)*T_*T_*k*(1-k),z:SP.z*(1-k),t}};
// passa pela barreira? lado: distância lateral ao centro; alt: altura em que cruza
const cruza=(x,y,v,o)=>{let a=0,b=1;for(let i=0;i<18;i++){const m=(a+b)/2,q=voo(x,y,v,o,m);((q.x-SP.x)*W.U[0]+(q.z-SP.z)*W.U[1]<DW)?a=m:b=m}const q=voo(x,y,v,o,a),l=(q.x-W.c[0])*W.R[0]+(q.z-W.c[1])*W.R[1],j=salto(q.t),w=W.n*.25+.11;return{l,y:q.y,j,k:a,bate:Math.abs(l)<w&&q.y<1.88+j&&q.y>j-.1,em:Math.abs(l)<w,folga:q.y-1.88-j,fora:Math.abs(l)-w}};
// ---------- bola
const B={p:new T.Vector3(0,.11,11),v:new T.Vector3(),live:false,done:false};
function physics(dt){const p=B.p,v=B.v,n=Math.max(1,Math.ceil(dt/.004)),h=dt/n;for(let i=0;i<n;i++){const z0=p.z,x0=p.x,fv=!B.done;v.y-=(fv&&B.g||9.8)*h;if(fv)v.x+=(B.ax||0)*h;p.addScaledVector(v,h);
 if(W.on&&fv&&!B.wp&&!B.cego&&(p.x-SP.x)*W.U[0]+(p.z-SP.z)*W.U[1]>=DW){B.wp=true;const l=(p.x-W.c[0])*W.R[0]+(p.z-W.c[1])*W.R[1],j=salto(G.t-G.contact);if(Math.abs(l)<W.n*.25+.11&&p.y<1.88+j&&p.y>j-.1){sfx('hit');const d=v.x*W.U[0]+v.z*W.U[1];v.x-=W.U[0]*d*1.4;v.z-=W.U[1]*d*1.4;v.multiplyScalar(.55);v.y=rnd(1,4);v.x+=rnd(-3,3);finish(false,'wall')}else if(ON.on)ON.passou()}
 if(p.y<.11){p.y=.11;v.y=Math.abs(v.y)*.5;if(!(fv&&B.low)){v.x*=.985;v.z*=.985}if(v.y<.3)v.y=0}
 const K=G.me?kR:kB;
 if(!B.done&&!B.cego&&z0>.35&&p.z<=.35){const inG=Math.abs(p.x)<3.75&&p.y<2.55;if(inG&&K.dist(p.x,p.y)<(G.me?G.D.kr:.43)){sfx('hit');const s=Math.sign(p.x-K.x)||1;v.set(s*rnd(1,4),rnd(1,3.5),rnd(3,7));finish(false,'save')}}
 if(!B.done&&!B.cego&&z0>0&&p.z<=0){const ax=Math.abs(p.x),dp=p.y<2.5?Math.abs(ax-3.66):9,db=ax<3.72?Math.abs(p.y-2.44):9,d=Math.min(dp,db),ins=ax<3.66&&p.y<2.44;
  if(d<.165){sfx('post');if(ins&&d>.07){if(dp<db)v.x=-Math.sign(p.x)*rnd(2,5);else v.y=-rnd(2,5);B.in=true;finish(true)}else{p.z=.05;v.z=rnd(4,9);if(dp<db)v.x=Math.sign(p.x)*rnd(-4,2);else v.y=rnd(-2,4);finish(false,'post')}}
  else if(ins){B.in=true;finish(true)}else{B.in=false;finish(false,'out')}}
 if(B.done&&B.in&&G.h[G.me?0:1].at(-1)===1){const bz=-1.85+cl(p.y/2.4,0,1)*.85;if(p.z<bz){if(!bulge)sfx('net');if(!bulge)bulge={x:p.x,y:p.y,t:0,a:Math.min(.55,-v.z*.022)};p.z=bz;v.z=Math.abs(v.z)*.07;v.x*=.25;v.y*=.3}if(Math.abs(p.x)>3.5){p.x=Math.sign(p.x)*3.5;v.x*=-.2}if(p.y>2.3&&p.z<-.1){p.y=2.3;v.y=-.5}}
 else if(p.z<-7.8&&z0>=-7.8&&p.y<1){p.z=-7.75;v.z*=-.35}}
 ball.rotation.x+=v.z*dt*5;ball.rotation.y+=v.x*dt*3}
function netw(dt){if(bulge){bulge.t+=dt;const s=bulge.a*Math.exp(-bulge.t*2.2)*Math.cos(bulge.t*9)+bulge.a*.35*Math.min(1,bulge.t*8),q=back.attributes.position;for(let i=0;i<q.count;i++){const x=b0[i*3],y=b0[i*3+1];q.array[i*3+2]=b0[i*3+2]-Math.max(0,s)*Math.exp(-((x-bulge.x)**2+(y-bulge.y)**2)*1.6)}q.needsUpdate=true}}
