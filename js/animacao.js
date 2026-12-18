// ANIMAÇÃO: corpo dos jogadores, estilos de corrida e chute (ST), comemorações, luvas, chuteira, bola, mira e taça.
// ---------- bonecos
const cap=(r,l)=>new T.CapsuleGeometry(r,l,4,12);
const un=(t,K)=>new K(Uint8Array.from(atob(t),c=>c.charCodeAt(0)).buffer);
const XP=un(CP.P,Int16Array),XN=un(CP.N,Int8Array),XI=un(CP.I,Uint16Array),XB=un(CP.B,Uint8Array),XW=un(CP.W,Uint8Array),XH=un(CP.H,Uint8Array),XA=un(CP.AO,Uint8Array),XU=un(CP.UV,Float32Array),VN=CP.n;
const PT=Object.fromEntries(CP.parts.map(q=>[q[0],q])),ORD=['cabeca','braco','perna','camisa','camisa2','calcao','meiao','meiao2','chut','manga','luva'];
const aUV=new T.BufferAttribute(XU,2),aB=new T.BufferAttribute(XB,4),aW=new T.BufferAttribute(XW,4,true),aC=new T.BufferAttribute(new Uint8Array(VN*3).map((_,i)=>{const a=XA[i/3|0]/255;return 255*(.28+.72*Math.pow(a,1.15))}),3,true),aI=new T.BufferAttribute(XI,1);
const GV=[];function corpo(v){return GV[v]||(GV[v]=(()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(Float32Array.from(XP.subarray(v*VN*3,(v+1)*VN*3),x=>x/16000),3));g.setAttribute('normal',new T.BufferAttribute(XN.slice(v*VN*3,(v+1)*VN*3),3,true));g.setAttribute('uv',aUV);g.setAttribute('skinIndex',aB);g.setAttribute('skinWeight',aW);g.setAttribute('color',aC);g.setIndex(aI);return g})())}
const vest=(v,gk)=>{const b=corpo(v),k=gk?'gk':'pl';if(b[k])return b[k];const g=new T.BufferGeometry();for(const a in b.attributes)g.setAttribute(a,b.attributes[a]);g.setIndex(aI);ORD.forEach((n,i)=>{if(gk?n==='braco':n==='manga'||n==='luva')return;g.addGroup(PT[n][1],PT[n][2],i)});g.boundingSphere=new T.Sphere(new T.Vector3(0,.9,0),2);b[k]=g;return g};
// ---------- bonecos distantes e sombra de contato
// De longe, o boneco usa uma malha simplificada: pontos muito próximos viram um só. A diferença não chega a um pixel ou dois
let PERTO=13;const LONGE={};function simples(v,gk){const k=v+(gk?'g':'p');if(LONGE[k])return LONGE[k];const b=vest(v,gk),pos=b.attributes.position,uv=b.attributes.uv,ix=[],g=new T.BufferGeometry();for(const a in b.attributes)g.setAttribute(a,b.attributes[a]);
 for(const q of b.groups){const cz=[2,3,4,5].includes(q.materialIndex)?.015:.027,m=new Map(),rep=i=>{const c=[pos.getX(i)/cz,pos.getY(i)/cz,pos.getZ(i)/cz,uv.getX(i)/.08,uv.getY(i)/.08].map(Math.round).join();if(!m.has(c))m.set(c,i);return m.get(c)},s=ix.length;for(let t=q.start;t<q.start+q.count;t+=3){const A=rep(XI[t]),B=rep(XI[t+1]),D=rep(XI[t+2]);if(A!==B&&B!==D&&A!==D)ix.push(A,B,D)}g.addGroup(s,ix.length-s,q.materialIndex)}
 g.setIndex(ix);g.boundingSphere=b.boundingSphere;return LONGE[k]=g}
const CORPOS=new Set(),contato=(()=>{const t=tex(64,64,g=>{const l=g.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,'#04140ad0');l.addColorStop(.45,'#04140a70');l.addColorStop(1,'#04140a00');g.fillStyle=l;g.fillRect(0,0,64,64)}),g=new T.PlaneGeometry(1,1);g.rotateX(-Math.PI/2);const m=new T.InstancedMesh(g,new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,opacity:.8}),28);m.frustumCulled=false;m.renderOrder=1;S.add(m);return m})();
const M4=new T.Matrix4();S.onBeforeRender=(_,c,cam)=>{let n=0;const por=(x,z,a,b)=>{if(n<28)contato.setMatrixAt(n++,M4.makeScale(a,1,b).setPosition(x,.016,z))},tg=Math.tan(cam.fov*Math.PI/360)*2;
 for(const h of CORPOS){const r=h.root;if(!r.visible||r.parent!==S)continue;const p=r.position,d=Math.hypot(p.x-cam.position.x,p.y-cam.position.y,p.z-cam.position.z);h.me.geometry=d*tg>PERTO?simples(h.v,h.gk):vest(h.v,h.gk);const s=r.scale.x;por(p.x,p.z,1.05*s,.8*s)}
 const bp=ball.position;if(ball.visible&&bp.y<1.6&&bp.y>-1){const k=.5*(1-bp.y*.4)*ball.scale.x;por(bp.x,bp.z,k,k)}contato.count=n;contato.instanceMatrix.needsUpdate=true};
// pele: cor + sobrancelha, boca, barba e raiz do cabelo
const skT={};function pele(skin,hair,beard,bald){const key=[skin,hair,beard,bald].join();if(skT[key])return skT[key];const c=new T.Color(skin).convertLinearToSRGB(),h=new T.Color(hair).convertLinearToSRGB(),r0=c.r*255,g0=c.g*255,b0=c.b*255,hr=h.r*200,hg=h.g*200,hb=h.b*200,lum=(r0+g0+b0)/3,[a,b]=MK,Z=512,o=new ImageData(Z,Z),d=o.data,lr=lerp(r0,lum>150?196:120,.55),lg=lerp(g0,lum>150?105:62,.55),lb=lerp(b0,lum>150?98:58,.55),bs=bald?.22:.8;
 for(let y=0;y<Z;y++)for(let x=0;x<Z;x++){const i=(y*1024*2+x*2)*4,q=(y*Z+x)*4,n=((x*7919+y*104729)%97/97-.5)*5;let R=r0+n,G=g0+n,B=b0+n;const ch=b[i+2]/255*.2,li=a[i+1]/255,hs=Math.max(a[i]/255*.9,b[i]/255*bs,a[i+2]/255*beard);R+=(Math.min(255,r0*1.08)-R)*ch;G-=G*ch*.35;B-=B*ch*.35;const ey=b[i+1]/255*.22;R*=1-ey;G*=1-ey;B*=1-ey;R+=(lr-R)*li;G+=(lg-G)*li;B+=(lb-B)*li;d[q]=R+(hr-R)*hs;d[q+1]=G+(hg-G)*hs;d[q+2]=B+(hb-B)*hs;d[q+3]=255}
 const t=tex(Z,Z,g=>g.putImageData(o,0,0));return skT[key]=t}
const olho=tex(256,128,g=>{g.fillStyle='#e6e0d8';g.fillRect(0,0,256,128);for(const[r,c]of[[18,'#20130b'],[15.5,'#5a3820'],[7.5,'#050404']]){g.fillStyle=c;g.beginPath();g.arc(128,64,r,0,7);g.fill()}g.fillStyle='#ffffffd0';g.beginPath();g.arc(133,58,2.6,0,7);g.fill()}),olhoM=new T.MeshStandardMaterial({map:olho,roughness:.2}),olhoG=new T.SphereGeometry(1,18,12);
const fio=tex(128,128,(g,w)=>{g.fillStyle='#b8b8b8';g.fillRect(0,0,w,w);for(let i=0;i<900;i++){g.strokeStyle=ch(.5)?'#ffffff55':'#00000055';g.beginPath();const x=rnd(0,w),y=rnd(0,w);g.moveTo(x,y);g.lineTo(x+rnd(-5,5),y+rnd(8,26));g.stroke()}});fio.wrapS=fio.wrapT=T.RepeatWrapping;
const hairG={};function cabelo(v,st){const key=v+st;if(hairG[key])return hairG[key];const g0=corpo(v).attributes,o=CP.J[v][4],map={},pos=[],uv=[],ix=[],nn=new T.Vector3(),q=new T.Vector3(),[,a,n]=PT.cabeca;
 const thick=(i)=>{const m=XH[i]/255;if(m<.03)return -1;const x=g0.position.getX(i),y=g0.position.getY(i)-o[1],z=g0.position.getZ(i)-o[2],e=Math.sqrt(m);if(st==='mohawk')return Math.abs(x)<.034?e*.05*(1-Math.pow(Math.abs(x)/.036,3)):-1;if(st==='curly')return e*(.027+.011*Math.sin(x*190+Math.sin(z*150)*2)*Math.cos(y*170+z*160));if(st==='side')return e*(.013+.012*sm((z+.02)/.1)+.004*Math.sin(x*220+z*90));return e*(.0055+.0015*Math.sin(x*300)*Math.sin(z*260))};
 for(let t=a;t<a+n;t+=3){const T3=[XI[t],XI[t+1],XI[t+2]],h=T3.map(thick);if(h.some(k=>k<0))continue;T3.forEach((i,k)=>{if(map[i]===undefined){map[i]=pos.length/3;q.fromBufferAttribute(g0.position,i);nn.fromBufferAttribute(g0.normal,i).normalize();if(st==='mohawk')nn.set(nn.x*.25,nn.y+.35,nn.z*.8).normalize();q.addScaledVector(nn,h[k]+.0008);pos.push(q.x-o[0],q.y-o[1],q.z-o[2]);uv.push(Math.atan2(q.x,q.z-o[2])*1.6,(q.y-o[1])*9)}ix.push(map[i])})}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return hairG[key]=g}
// camisa: estampa, escudo, número e nome
const escuro=c=>new T.Color(c).getHSL({}).l<.5;
function camisa(c){const cs='#'+new T.Color(c.shirt).getHexString(),c2='#'+new T.Color(c.c2??c.shorts).getHexString(),nc=c.nc||'#fff';return tex(1536,768,(g,w,h)=>{g.fillStyle=cs;g.fillRect(0,0,w,h);const M=768,p=c.pat||'';
 for(const X of[M/2,M*1.5]){g.save();g.beginPath();g.rect(X-M/2,0,M,h);g.clip();g.fillStyle=c2;
  if(p==='listras')for(let i=-4;i<=4;i++)g.fillRect(X+i*92-23,0,46,h);if(p==='faixa')g.fillRect(X-M/2,h*.27,M,92);if(p==='diagonal'){g.translate(X,h*.45);g.rotate(X<M?-.75:.75);g.fillRect(-900,-46,1800,92)}if(p==='metade')g.fillRect(X<M?X:X-M/2,0,M/2,h);if(p==='aros')for(let i=0;i<8;i++)g.fillRect(X-M/2,i*96+10,M,44);
  if(!p||p==='tom'){g.globalAlpha=.07;g.fillStyle=escuro(cs)?'#fff':'#000';for(let i=-9;i<9;i++)g.fillRect(X+i*44,0,22,h);g.globalAlpha=1}g.restore()}
 for(let i=0;i<5200;i++){g.fillStyle=ch(.5)?'#ffffff07':'#00000009';g.fillRect(rnd(0,w),rnd(0,h),rnd(1,3),rnd(3,16))}
 const Y=y=>h-(y-.55)*M,txt=(t,x,y,s,f=800)=>{g.font=`${f} ${s}px "Barlow Condensed",Impact,sans-serif`;g.textAlign='center';g.textBaseline='middle';if(p){g.lineWidth=s*.11;g.lineJoin='round';g.strokeStyle=cs;g.strokeText(t,x,y)}g.fillStyle=nc;g.fillText(t,x,y)};
 if(c.num){txt(c.num,M*1.5,Y(1.245),215);if(c.nome){const s=Math.min(58,620/c.nome.length*1.15);txt(c.nome.toUpperCase(),M*1.5,Y(1.415),s)}txt(c.num,M/2-58,Y(1.3),56);
  g.fillStyle=nc;g.beginPath();const x=M/2+72,y=Y(1.33);g.moveTo(x-19,y-20);g.lineTo(x+19,y-20);g.quadraticCurveTo(x+20,y+14,x,y+26);g.quadraticCurveTo(x-20,y+14,x-19,y-20);g.fill();g.fillStyle=cs;g.beginPath();g.arc(x,y-2,8,0,7);g.fill()}})}
const chutT=(a,b)=>tex(256,128,g=>{const A='#'+new T.Color(a).getHexString(),B=escuro(a)?'#ffffff':'#15171a';g.fillStyle=A;g.fillRect(0,0,256,128);g.fillStyle=B;g.fillRect(0,112,256,16);g.lineWidth=6;g.strokeStyle=B;for(let i=0;i<3;i++){g.beginPath();g.moveTo(92+i*17,44);g.lineTo(74+i*17,104);g.stroke()}g.lineWidth=2.5;for(let i=0;i<4;i++){g.beginPath();g.moveTo(150+i*12,30+i*8);g.lineTo(160+i*12,24+i*8);g.stroke()}});
const PA=[-1,0,1,2,3,2,2,5,6,7,8,9,10,0,0,13,14,15,16],DN=new T.Vector3(0,-1,0),J0=CP.J[0],L1=J0[13][1]-J0[15][1],L2=J0[15][1]-J0[17][1],L3=J0[17][1],EU=new T.Euler(),Q1=new T.Quaternion(),Q2=new T.Quaternion();
const eq=(q,x,y=0,z=0)=>q.setFromEuler(EU.set(x,y,z));
function human(c){
 const root=new T.Group(),yaw=new T.Group();root.add(yaw);S.add(root);
 const sk=new T.Color(c.skin),lu=sk.getHSL({}).l,dk=lu<.3,md=lu<.48,v=c.v??(c.hair===0xb9bdc2?5:(c.w||1)>1.1?(dk||md?3:4):dk?((c.w||1)<.97?6:1):md?2:0),J=CP.J[v];
 const hs=c.hs??(v===5?'side':''),hc=c.hair||0x17110d,gk=!!c.glove,vm=(o)=>new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.82,...o});
 const pl=new T.MeshStandardMaterial({vertexColors:true,map:pele(c.skin,hc,c.beard?.82:c.hs==='bald'?.3:.14,hs==='bald'?1:hs==='mohawk'?1:0),roughness:.58});
 const tr=c.trim??(c.num&&!c.far?(c.c2??c.shorts):c.shirt),fl=c.far||!c.num;
 const m={s:vm(fl?{color:c.shirt}:{map:camisa(c)}),t:vm({color:tr}),h:vm({color:c.shorts}),o:vm({color:c.socks}),o2:vm({color:tr}),b:vm({map:chutT(c.boots||0x15171a),roughness:.35}),g:vm({color:c.glove||0xffffff,roughness:.6}),mg:vm({color:c.shirt})};
 const me=new T.SkinnedMesh(vest(v,gk),[pl,pl,pl,m.s,m.t,m.h,m.o,m.o2,m.b,m.mg,m.g]),bo=J.map(()=>new T.Bone());
 PA.forEach((p,i)=>{const b=bo[i];b.position.fromArray(J[i]);if(p>=0){b.position.sub(new T.Vector3().fromArray(J[p]));bo[p].add(b)}});me.add(bo[0]);yaw.add(me);me.updateMatrixWorld(true);me.bind(new T.Skeleton(bo));me.position.set(0,-J[13][1],-J[0][2]);me.castShadow=!c.far;me.receiveShadow=!c.far;me.frustumCulled=false;
 const al=(a,b)=>new T.Quaternion().setFromUnitVectors(new T.Vector3().fromArray(J[b]).sub(new T.Vector3().fromArray(J[a])).normalize(),DN),AL={ua:[al(7,9),al(8,10)],fa:[al(9,11),al(10,12)],th:[al(13,15),al(14,16)],sh:[al(15,17),al(16,18)]};
 if(hs!=='bald'){const h=new T.Mesh(cabelo(v,['mohawk','curly','side'].includes(hs)?hs:c.far?'':hs==='band'?'side':(c.lng?'side':'')),new T.MeshStandardMaterial({color:hc,map:fio,roughness:.62,side:T.DoubleSide}));bo[4].add(h);h.castShadow=!c.far}
 if(hs==='band'){const b=new T.Mesh(new T.TorusGeometry(.0905,.009,8,40),new T.MeshStandardMaterial({color:c.c2??0xffffff,roughness:.7}));b.scale.set(.92,1.1,1.9);b.rotation.x=Math.PI/2-.16;b.position.set(0,CP.E[v][0][1]-J[4][1]+.058,.018);bo[4].add(b)}
 for(const e of CP.E[v]){const o=new T.Mesh(olhoG,olhoM);o.scale.setScalar(CP.er[v]*.985);o.position.fromArray(e).sub(new T.Vector3().fromArray(J[4]));o.rotation.y=-Math.PI/2;bo[4].add(o)}
 if(c.w)yaw.scale.set(1+(c.w-1)*.3,c.tall||1,1+(c.w-1)*.3);
 const H={m,root,yaw,bo,me,v,gk,tw:0,p:{}};if(!c.far){CORPOS.add(H);simples(v,gk)}
 H.pose=p=>{H.p=p;H.tw=0;ap()};H.twist=t=>{H.tw=t;ap()};
 // quadril e tronco mexem sozinhos: py/pr giro e queda do quadril, px/pz peso do corpo, sy/sr giro e inclinação do peito, hx cabeça, lt/rt perna virada para fora.
 // Quando o quadril se mexe, as pernas são recalculadas para os pés ficarem onde estavam
 const V1=new T.Vector3(),QP=new T.Quaternion(),b0p=bo[0].position.clone();
 const ap=()=>{const p=H.p,g=(k,d=0)=>p[k]??d,le=g('lean'),t=H.tw,hy=cl((g('lx')-g('rx'))*.1,-.16,.16),py=p.py??hy,pr=g('pr'),sy=(p.sy??-hy*.8)+t*.8,sr=g('sr'),hx=g('hx');
  eq(bo[0].quaternion,0,py,pr);QP.copy(bo[0].quaternion).invert();bo[0].position.set(b0p.x+g('px'),b0p.y,b0p.z+g('pz'));
  eq(bo[1].quaternion,le*.42,(sy-py)*.45,(sr-pr)*.5);eq(bo[2].quaternion,le*.45,(sy-py)*.55,(sr-pr)*.5);eq(bo[3].quaternion,-le*.22+hx*.45,-(sy-t*.15)*.4,-sr*.4);eq(bo[4].quaternion,-le*.38+hx*.55,-(sy-t*.15)*.6,-sr*.45);
  for(const s of[0,1]){const k=s?'L':'R',l=s?'l':'r',sg=s?-1:1,z=g(k+'z',.12),cz=cl((z-.9)*.34,0,.62);
   eq(bo[5+s].quaternion,0,0,sg*cz);eq(Q1,g(k+'x'),-sg*g(k+'t'),sg*(z-cz));bo[7+s].quaternion.copy(Q1).multiply(AL.ua[s]);
   eq(Q1,-g(k+'e',.2)-.06,0,0);bo[9+s].quaternion.copy(AL.ua[s]).invert().multiply(Q1).multiply(AL.fa[s]);
   let a=g(l+'x'),e=g(l+'e'),ab=sg*g(l+'z',.04);const gy=sg*g(l+'t');
   if(p.py!==undefined){const n=L1+L2*Math.cos(e),m=L2*Math.sin(e),y=-n*Math.cos(ab),o=V1.copy(bo[13+s].position).applyQuaternion(bo[0].quaternion).sub(bo[13+s].position);
    let X=n*Math.sin(ab)-o.x-g('px'),Y=y*Math.cos(a)-m*Math.sin(a)-o.y,Z=-y*Math.sin(a)-m*Math.cos(a)-o.z-g('pz');const c=Math.cos(gy),q=Math.sin(gy);[X,Z]=[X*c-Z*q,X*q+Z*c];
    const D=Math.min(Math.hypot(X,Y,Z),(L1+L2)*.998);e=Math.PI-Math.acos(cl((L1*L1+L2*L2-D*D)/(2*L1*L2),-1,1));const N=L1+L2*Math.cos(e);ab=Math.asin(cl(X/N,-.95,.95));a=Math.atan2(Z,-Y)+Math.atan2(L2*Math.sin(e),N*Math.cos(ab))}
   eq(Q1,0,gy,0);eq(Q2,-a,0,ab);Q1.multiply(Q2);bo[13+s].quaternion.copy(QP).multiply(Q1).multiply(AL.th[s]);eq(Q1,e,0,0);bo[15+s].quaternion.copy(AL.th[s]).invert().multiply(Q1).multiply(AL.sh[s]);
   const f=(1-sm((e-.35)/.7)*.8)*(1-sm((a-.55)/.5)*.9)*(1-sm((-a-.55)/.5)*.6);const pf=p[l+'f'];eq(Q1,pf!==undefined?cl(pf+a-e,-1.1,.85):cl((a-e)*f,-.75,.75)+sm((a-.6)/.5)*.35,0,0);bo[17+s].quaternion.copy(AL.sh[s]).invert().multiply(Q1)}};
 H.pose({});return H}
const gone=h=>{CORPOS.delete(h);h.root.removeFromParent();for(const k in h.m){h.m[k].map?.dispose();h.m[k].dispose()}h.root.traverse(o=>{if(o.isSkinnedMesh)o.skeleton.dispose()})};
const BL={shirt:0x1f63e0,shorts:0xffffff,socks:0x1f63e0},RD={shirt:0xd92b2b,shorts:0xffffff,socks:0xd92b2b};
let gkR=human({shirt:0xb01e1e,shorts:0x3a0d0d,socks:0xb01e1e,skin:0xc98d62,num:'1',glove:0xffffff});
const gkB=human({shirt:0x174cae,shorts:0x0d1f4a,socks:0x174cae,skin:0x8d5a3b,num:'1',glove:0xffffff});
const ramp=(r=.22,e=1)=>u=>{u=u**e;return(u<r?u*u/(2*r):u-r/2)/(1-r/2)},E0={Lz:.15,Rz:.15,Le:.2,Re:.2,lz:.05,rz:.05};
// m: 1 canhoto, -1 destro. p0/c: de onde vem e curva. sl: metros por passo. d: fração do passo com o pé no chão. heel: quanto o calcanhar sobe. kn: altura do joelho. bob: sobe e desce. arm:[balanço,abertura,cotovelo]
const ST={
 bomba:{m:-1,p0:[-1.1,18.6],c:[-.5,15],ez:ramp(.3,1.12),run:2.05,sl:1.32,d:.36,heel:.42,kn:.06,bob:.035,h:.925,lean:.24,arm:[.85,.22,1.5],roll:.03,idle:{Lz:.75,Rz:.75,Lx:.55,Rx:.55,Le:1.7,Re:1.7,lz:.2,rz:.2,lean:.12},kick:{w:1.2,kn:1.75,f:1.55,op:.1,le:.34,arm:1.35,j:.14}},
 regua:{m:1,p0:[4.2,13.7],c:[2.4,12.3],ez:ramp(.25),run:2,sl:.92,d:.5,heel:.16,kn:0,bob:.018,h:.95,lean:.02,arm:[.4,.28,.5],roll:.02,idle:{Lz:.1,Rz:.1,Lx:.35,Rx:.35,Le:.1,Re:.1},kick:{w:.65,kn:1,f:.8,op:.5,le:.08,arm:1.05,j:0}},
 breque:{m:-1,p0:[-2.6,15.6],c:[-2.6,12.8],ez:ramp(.15),run:1.95,sl:.6,d:.44,heel:.2,kn:.17,bob:.03,h:.935,lean:.06,arm:[.45,.6,1.6],roll:.05,idle:{Lz:.5,Rz:.5,Le:1.6,Re:1.6,bounce:1},kick:{w:.85,kn:1.4,f:1,op:.3,le:.12,arm:1.2,j:.03}},
 colher:{m:-1,p0:[-1.6,15],c:[-.6,13],ez:ramp(.2),run:2.4,sl:.74,d:.6,heel:.11,kn:0,bob:.014,h:.968,lean:-.05,arm:[.32,.1,.12],roll:.05,idle:{Lz:.1,Rz:.1,Le:.05,Re:.05,lean:-.06,lz:.1},kick:{w:.5,kn:1.1,f:.8,op:.15,le:-.1,arm:.5,j:0}},
 treme:{m:-1,p0:[-1.6,15.6],c:[-1.3,13.2],ez:u=>-.1*Math.sin(Math.PI*cl(u/.34,0,1))+(u<.3?0:ramp(.25)((u-.3)/.7)),run:2.7,sl:.58,d:.54,heel:.1,kn:.03,bob:.01,h:.945,lean:.14,arm:[.12,.04,1.35],idle:{Lz:.02,Rz:.02,Lx:-.3,Rx:-.3,Le:1.9,Re:1.9,lean:.16},kick:{w:.75,kn:1.1,f:.8,op:.1,le:.2,arm:.45,j:0}},
 foguete:{m:-1,p0:[-1.5,16],c:[-1,13.8],ez:ramp(.2,1.08),run:1.2,sl:1.34,d:.3,heel:.56,kn:.1,bob:.04,h:.915,lean:.3,arm:[1.05,.14,1.65],idle:{Lx:-.5,Rx:.5,Le:1.5,Re:1.5,lean:.25,lx:.4,le:.5,rx:-.25,re:.25},kick:{w:1.1,kn:1.7,f:1.45,op:.1,le:.3,arm:1.3,j:.12}},
 osmar:{m:-1,p0:[-.95,13.1],c:[-.6,12.4],ez:u=>u<.4?0:ramp(.3)((u-.4)/.6),run:1.2,sl:.84,d:.54,heel:.13,kn:0,bob:.014,h:.955,lean:.04,arm:[.35,.22,.4],idle:{Lz:.8,Rz:.8,Lx:.5,Rx:.5,Le:1.8,Re:1.8,lz:.1,rz:.1},kick:{w:1,kn:1.4,f:1,op:.3,le:.12,arm:1,j:0}},
 canguru:{m:-1,p0:[-2,15.1],c:[-1.4,13],ez:ramp(.15),run:1.2,sl:1.36,d:.27,heel:.34,kn:.2,bob:.1,h:.91,lean:.1,arm:[1,.4,.9],idle:{Lz:.4,Rz:.4,Le:1.2,Re:1.2,bounce:1.8},kick:{w:1,kn:1.6,f:1.3,op:.15,le:.2,arm:1.5,j:.2}},
 maestro:{m:1,p0:[3.3,14.1],c:[2.7,11.95],ez:ramp(.2),run:1.2,sl:1.08,d:.4,heel:.3,kn:.02,bob:.025,h:.935,lean:.1,arm:[.45,.7,.6],roll:-.1,idle:{Lz:.12,Rz:.12,lean:-.04},kick:{w:.95,kn:1.35,f:1.15,op:.45,le:.05,arm:1.6,j:0}},
 trator:{m:1,p0:[1.1,15],c:[.6,13.3],ez:ramp(.2),run:1.2,sl:.86,d:.4,heel:.24,kn:.2,bob:.025,h:.915,lean:.26,arm:[.85,.42,1.75],roll:.06,idle:{Lz:.45,Rz:.45,Le:1.5,Re:1.5,lz:.24,rz:.24,lean:.2},kick:{w:.95,kn:1.7,f:1.2,op:0,le:.4,arm:.95,j:.04}}};
const SH=[
 {k:'bomba',n:'9',name:'Tonhão',c:{skin:0x8d5a3b,hs:'bald',beard:1,w:1.16,tall:1.05,boots:0x15171a},v:1.2,tell:1.15},
 {k:'regua',n:'10',name:'Beto Régua',c:{skin:0xf0c19b,hair:0xd9a441,boots:0xf4f4f4},v:.95,tell:.8},
 {k:'breque',n:'11',name:'Juninho Breque',c:{skin:0xc98d62,hs:'mohawk',w:.94,tall:.95,boots:0xffd166},v:.9,tell:.65},
 {k:'colher',n:'7',name:'Dedé Colherinha',c:{skin:0x5b3724,hs:'curly',boots:0x58d68d},v:1,tell:1},
 {k:'treme',n:'5',name:'Valdir Vara-Verde',c:{skin:0xf0c19b,hair:0x3a2416,hs:'band',w:.97,tall:1.03,boots:0x15171a},v:1,tell:1.05}];for(const q of SH)q.b=q.k;
const AZ=[
 {k:'foguete',n:'7',name:'Nando Foguete',cel:'aviao',c:{skin:0x5b3724,hs:'mohawk',w:.95,boots:0xffd166}},
 {k:'osmar',n:'4',name:'Seu Osmar',cel:'calmo',c:{skin:0xf0c19b,hair:0xb9bdc2,beard:1,w:1.08,boots:0x15171a}},
 {k:'canguru',n:'11',name:'Kaio Canguru',cel:'soco',c:{skin:0xc98d62,hs:'curly',w:.95,tall:1.04,boots:0xf4f4f4}},
 {k:'maestro',n:'10',name:'Léo Maestro',cel:'danca',c:{skin:0x8d5a3b,hs:'band',boots:0xf4f4f4}},
 {k:'trator',n:'9',name:'Bira Trator',cel:'joelho',c:{skin:0xf0c19b,hs:'bald',w:1.2,tall:.98,boots:0x15171a}}];
for(const q of AZ)q.h=human({...BL,...q.c,num:q.n,nome:q.name.split(' ').pop(),c2:0xffffff});
const mix=(a,b,t)=>{const o={};for(const k of new Set([...Object.keys(a),...Object.keys(b)]))o[k]=lerp(a[k]||0,b[k]||0,t);return o};
const ground=(p)=>Math.max(...['l','r'].map(k=>L3+L1*Math.cos(p[k+'x']||0)+L2*Math.cos((p[k+'x']||0)-(p[k+'e']||0))));
const place=(h,p,x,z,yaw,roll=0,up=0,m=1)=>{let q=p;if(m<0){q={...p};for(const k of['x','z','e','f','t']){[q['L'+k],q['R'+k]]=[p['R'+k]||0,p['L'+k]||0];[q['l'+k],q['r'+k]]=[p['r'+k]||0,p['l'+k]||0]}for(const k of['py','pr','px','sy','sr'])if(p[k]!==undefined)q[k]=-p[k]}h.pose(q);const sc=h.yaw.scale.y;h.root.position.set(x,((p.Y||ground(p))+up)*sc,z);h.yaw.rotation.y=yaw;h.root.rotation.z=roll};
const BZ=(t,q)=>{const a=1-q,e=[.17*t.m,11.42];return[0,1].map(i=>a*a*t.p0[i]+2*a*q*t.c[i]+q*q*e[i])};
for(const k in ST){const t=ST[k];let L=0,a=BZ(t,0);t.T=[0];for(let i=1;i<=60;i++){const b=BZ(t,i/60);L+=Math.hypot(b[0]-a[0],b[1]-a[1]);t.T.push(L);a=b}t.L=L;t.n=L/t.sl}
// s é a fração percorrida em metros, então a velocidade do corpo e a dos pés batem
const path=(st,u)=>{const s=st.ez(cl(u,0,1)),D=s*st.L,at=d=>{if(d<=0){const a=BZ(st,0),b=BZ(st,.02),l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[a[0]+(b[0]-a[0])/l*d,a[1]+(b[1]-a[1])/l*d]}let i=1;while(i<60&&st.T[i]<d)i++;return BZ(st,(i-1+(d-st.T[i-1])/(st.T[i]-st.T[i-1]))/60)},a=at(Math.min(D,st.L)),b=at(Math.min(D,st.L-.06)+.05),c=at(Math.min(D,st.L-.06)-.05);return{x:a[0],z:a[1],dx:b[0]-c[0],dz:b[1]-c[1],s,D}};
const kf=(T_,V,t)=>{let i=0;while(i<T_.length-2&&t>T_[i+1])i++;const n=T_.length,h=T_[i+1]-T_[i],x=(t-T_[i])/h,m=k=>k===0?(V[1]-V[0])/(T_[1]-T_[0]):k===n-1?(V[n-1]-V[n-2])/(T_[n-1]-T_[n-2]):(V[k+1]-V[k-1])/(T_[k+1]-T_[k-1]),a=x*x,b=a*x;return(2*b-3*a+1)*V[i]+(b-2*a+x)*h*m(i)+(3*a-2*b)*V[i+1]+(b-a)*h*m(i+1)};
const KS=[0,.24,.56,.84,1];
// uma perna: no apoio o pé fica parado no chão; no ar o calcanhar sobe e o joelho puxa à frente. O joelho sai da distância quadril-tornozelo
function perna(f,g,Y){f-=Math.floor(f);const a=g.d*g.sl,o=-.06*Math.min(1,g.heel/.3);let X,H,pt;
 if(f<g.d){const t=f/g.d;X=a*(1-2*t);pt=t<.16?-.2*(1-t/.16):t>.55?.8*((t-.55)/.45)**1.6:0;H=pt>0?Math.sin(pt)*.12:0;if(pt>0)X+=(1-Math.cos(pt))*.12}
 else{const t=(f-g.d)/(1-g.d),A=a+.02;X=kf(KS,[-a+.036,-A*1.12,-.02,A*1.12,a],t);H=kf(KS,[.086,Math.max(.1,g.heel),g.heel*.78+g.kn,.07+g.kn*.5,0],t);pt=kf(KS,[.8,1.05,.5,-.05,-.2],t)}
 X+=o;const dy=Math.max(.2,Y-L3-H),D=Math.min(Math.hypot(X,dy),(L1+L2)*.997),k=Math.PI-Math.acos(cl((L1*L1+L2*L2-D*D)/(2*L1*L2),-1,1)),h=Math.acos(cl((L1*L1+D*D-L2*L2)/(2*L1*D),-1,1));return[Math.atan2(X,dy)+h,k,pt]}
// corrida com o corpo todo: o quadril acompanha a perna da frente e cai para o lado do pé no ar, o peito gira ao contrário e os braços vêm soltos, com o antebraço atrasado
function gait(D,g){const f=D/(2*g.sl),w=2*Math.PI,Y=L3+(L1+L2)*g.h-g.bob*Math.cos(2*w*(f-g.d/2)),l=perna(f,g,Y),q=perna(f+.5,g,Y),c=Math.cos(w*(f-.04)),c2=Math.cos(w*(f-.13)),ap=Math.cos(w*(f-g.d/2)),ex=g.arm,v=cl((g.sl-.35)/.9,.25,1),A=ex[0];
 const br=s=>{const b=s*c,b2=s*c2;return[b*A*(b>0?1.05:.8)-.06,ex[1]+.1*Math.max(0,b)*A,ex[2]*(.92-.2*b2),Math.max(0,-b)*.45*A]},a=br(1),b=br(-1);
 return{P:{lx:l[0],le:l[1],lf:l[2],rx:q[0],re:q[1],rf:q[2],Y,lz:.012,rz:.012,Lx:a[0],Rx:b[0],Lz:a[1],Rz:b[1],Le:a[2],Re:b[2],Lt:a[3],Rt:b[3],lean:g.lean+.03*v*Math.cos(2*w*(f-g.d*.8)),
  py:.2*v*c,pr:-.075*v*ap,px:-.022*ap,sy:-(.1+.16*A)*v*c2,sr:.035*v*ap,hx:.04},c}}
const over=(a,b,t)=>{const o={...a};for(const k in b)o[k]=lerp(a[k]||0,b[k],t);return o};
// chute, passe e domínio por cima da corrida, t=0 no toque. A perna chega como um chicote: quadril, coxa e só depois a canela.
// O braço do lado do apoio abre para trás e cruza na frente; o outro faz o contrário
// ângulos de coxa e joelho para o tornozelo ficar X à frente e dy abaixo do quadril
const lerpA=(a,b,t)=>a.map((x,i)=>lerp(x,b[i],t));
const dobra=(X,dy)=>{const D=Math.min(Math.hypot(X,dy),(L1+L2)*.997);return[Math.atan2(X,dy)+Math.acos(cl((L1*L1+D*D-L2*L2)/(2*L1*D),-1,1)),Math.PI-Math.acos(cl((L1*L1+L2*L2-D*D)/(2*L1*L2),-1,1))]};
const KT=[-.31,-.2,-.11,-.045,0,.06,.17,.32,.62];
function golpe(W,t,K,sc){if(!K||t<=-.31||t>=.62)return W;const s=(...V)=>kf(KT,V,t),n=sm((t+.31)/.14)*(1-sm((t-.22)/.38)),w=K.w*.76,F=K.f*(sc?.45:.9),op=K.op,q=cl(K.w,.3,1.1),A=K.arm,Y=(W.Y||ground(W))-cl(K.w,.3,1.1)*s(0,.006,.02,.032,.034,.018,0,0,0)*n,[x0,e0]=dobra(.1+op*.24,Y-.125+op*.03),le=sc?-.12:K.le,
 rx=s(-.3,-.72*w,-w,lerp(-w,x0,.6),x0,lerp(x0,F,.5),F,F*.72,.15),re=s(.8,.75*K.kn,K.kn,K.kn*.97,e0,.4,.24,.5,.35),
 P=over(W,{rx,re,rz:s(.03,.1,.14,.1,.07,.03,op*.1-.07,-.04,.03),rt:s(0,op*.3,op*.8,op*1.5,op*1.7,op*1.6,op*.9,op*.4,0),lt:.12*q,
  py:q*s(.1,.34,.5,.34,.1,-.14,-.42,-.3,0),pr:q*s(0,.08,.16,.2,.17,.12,.1,.04,0),px:q*s(0,-.025,-.055,-.085,-.095,-.08,-.05,-.02,0),
  sy:q*s(-.1,-.38,-.5,-.34,-.1,.14,.38,.26,0),sr:q*s(0,.1,.2,.25,.24,.18,.07,0,0),lean:s(.06,-.05*q,-.13*q,-.02,le*.6+.05,le,le*1.1,le*.6,.06),hx:s(.2,.34,.4,.42,.42,.38,.16,0,0),
  Lx:q*s(.2,.6,.75,.5,.1,-.4,-.85,-.6,-.1),Lz:s(.3,A*.8,A,A*.95,A*.8,A*.62,A*.45,.35,.22),Le:s(.8,.5,.35,.35,.45,.6,.8,.9,.7),Lt:s(0,0,0,0,.1,.25,.45,.3,0),
  Rx:q*s(-.2,-.5,-.6,-.35,0,.35,.65,.5,.1),Rz:s(.25,A*.35,A*.4,A*.48,A*.55,A*.6,A*.55,.35,.22),Re:s(1,1.1,1,.8,.6,.5,.5,.7,.7),Rt:0},n);
 P.rf=lerp(W.rf||0,re-rx+(.6-op*.75),n);P.Y=Y;
 // o corpo abaixou, então o pé de apoio é recalculado, e a chuteira de quem chuta nunca entra na grama
 const a=P.lx,b=a-P.le;[P.lx,P.le]=dobra(L1*Math.sin(a)+L2*Math.sin(b),L1*Math.cos(a)+L2*Math.cos(b)-((W.Y||ground(W))-Y));
 const c=P.rx,d=c-P.re,h=Y-L1*Math.cos(c)-L2*Math.cos(d),mi=L3+.012+.11*Math.max(0,Math.sin(cl(P.rf,0,1.2)))*n,u=.025,g=mi+u*Math.log(1+Math.exp(cl((h-mi)/u,-30,30)))-h;if(g>.001)[P.rx,P.re]=lerpA(dobra(L1*Math.sin(c)+L2*Math.sin(d),Y-h-g),[P.rx,P.re],1-n);return P}
// passe rasteiro: de chapa, com menos força e o pé aberto, cada um do seu jeito
const chapa=K=>({w:K.w*.62,kn:K.kn*.72,f:.5+K.f*.12,op:.75,le:K.le*.5,arm:K.arm*.75,j:0});
// a:{u progresso, tt tempo até o chute, pz pausa 0..1}, o:{sd lado, tell, scoop, nerv}
function kicker(h,st,a,o){const q=path(st,a.u),m=st.m,K=st.kick;let x=q.x,z=q.z,up=0,roll=0,P,adv=0;
 const dl=Math.atan2(-q.dx,-q.dz),tl=sm((a.tt+o.tell)/.22),kf_=K.f*(o.scoop?.45:1);
 if(a.tt>0&&a.tt<9){adv=(1-Math.exp(-a.tt*2.8))*(.5+kf_*.38);z-=adv;x-=m*adv*.12}
 // no contato o pé de apoio acabou de pisar ao lado da bola
 const G1=gait(q.D-st.L+adv+.24*st.sl,st),W=G1.P,I={...E0,lf:0,rf:0,...st.idle},bn=I.bounce||0,b1=calm?0:Math.sin(clock*1.15+st.L),b2=calm?0:Math.sin(clock*2.3);I.Y=ground(I)-.012;Object.assign(I,{py:.05*b1,px:.035*b1,pr:.03*b1,sr:-.025*b1,sy:-.04*b1,lean:(I.lean||0)+.012*b2,hx:.1});
 const w0=a.tt<-5?0:sm(Math.abs(q.D)/(.5*st.sl));P=mix(I,W,w0);up=(1-w0)*(calm?0:Math.abs(Math.sin(clock*7))*.05*bn);roll=(st.roll||0)*G1.c*w0;
 if(a.pz>0){const b=calm?0:Math.sin(clock*13),F={lx:.2+.04*b,le:.38+.08*b,lf:0,rx:-.12,re:.95+.12*b,rf:.75,lz:.04,rz:.06,Lx:-.2,Rx:.15,Lz:1.05,Rz:1.05,Le:.8,Re:.8,lean:.02};F.Y=L3+L1*Math.cos(F.lx)+L2*Math.cos(F.lx-F.le);P=mix(P,F,a.pz)}
 if(a.tt>-.32&&a.tt<9){const t=a.tt;P=golpe(P,t,K,o.scoop);roll*=1-sm((t+.31)/.18);
  if(t>0)up+=K.j*Math.sin(cl((t-.05)/.36,0,1)*Math.PI)*(o.scoop?0:1);
  const f=sm((t-.4)/.5);if(f>0){const Z={...E0,lx:.08,rx:-.06,le:.14,re:.1,lf:0,rf:0,lz:.07,rz:.09,Lz:.2,Rz:.24,Le:.45,Re:.35,lean:.05,py:0,px:.02};Z.Y=ground(Z)-.005;P=mix(P,Z,f)}}
 if(o.nerv&&a.tt<0&&!calm)x+=Math.sin(clock*47)*.014;
 if(SP.z!==11)[x,z]=loc(x,z);
 place(h,P,x,z,SP.th+Math.PI+dl*(1-tl*.8)-o.sd*.62*tl,roll-o.sd*.15*tl*(1-sm((a.tt-.4)/.4)),up,m);h.twist(-o.sd*.35*tl*(1-sm((a.tt-.3)/.3)));return{x,z}}
// um jogador da barreira, de mãos protegendo o corpo; y é a altura do pulo
const barreira=(h,i,x,z,yaw,y)=>{const a=y>0?Math.min(1,y/.2):0;place(h,{lx:.1+a*.25,rx:.1+a*.25,le:.16+a*.7,re:.16+a*.7,lz:.05,rz:.05,Lx:-.42,Rx:-.42,Lz:-.16,Rz:-.16,Le:.75+(i%2)*.1,Re:.75,lean:.06},x,z,yaw,0,y)};
const TROTE={sl:.72,d:.42,heel:.26,kn:.04,bob:.02,h:.94,lean:.16,arm:[0,0,0]};
function party(h,kind,t,x,z,face){let P,up=0,ro=0,dx=0,dz=0;const b=Math.sin(t*9);
 if(kind==='aviao'){const a=t*3.2;dx=Math.sin(a*.6)*.9;dz=t*1.5;P={...gait(t*2.1,TROTE).P,Lx:0,Rx:0,Lz:1.55,Rz:1.55,Le:.05,Re:.05,lean:.26};ro=Math.sin(a)*.35}
 else if(kind==='joelho'){const g=1-Math.exp(-t*2.2);dz=g*2.4;P={lx:.15,rx:.15,le:1.7,re:1.7,lz:.22,rz:.22,Lz:2.3,Rz:2.3,Le:.5,Re:.5,lean:-.3}}
 else if(kind==='soco'){up=Math.abs(b)*.42;P={lx:.5*Math.abs(b),rx:-.2,le:1.1*Math.abs(b),re:.9*Math.abs(b),Lz:2.95,Rz:.5,Le:.15,Re:1.6,lean:-.05}}
 else if(kind==='danca'){ro=b*.14;dx=Math.sin(t*4.5)*.25;P={lx:.25+.2*b,rx:.25-.2*b,le:.5+.35*b,re:.5-.35*b,lz:.2,rz:.2,Lx:-1-.7*b,Rx:-1+.7*b,Le:1.4,Re:1.4,Lz:.5,Rz:.5,lean:.08}}
 else if(kind==='calmo'){P={lz:.14,rz:.14,Lx:-.85,Rx:-.7,Lz:-.28,Rz:-.28,Le:1.35,Re:1.45,lean:-.08+Math.sin(t*2)*.02}}
 else{up=Math.abs(b)*.34;P={lx:.3*Math.abs(b),rx:.3*Math.abs(b),le:.8*Math.abs(b),re:.8*Math.abs(b),Lz:2.6+b*.2,Rz:2.6-b*.2,Le:.2,Re:.2}}
 place(h,P,x+dx,z+dz,face,ro,up);if(kind==='joelho')h.root.position.y=(L1+.06)*h.yaw.scale.y}
let sht=null;let rec=[];const shuffle=()=>{const a=[0,1,2,3,4];for(let i=4;i;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const ref=human({shirt:0xf2c230,shorts:0x111111,socks:0x111111,skin:0xf0c19b,lng:1});ref.pose({Lz:.1,Rz:.1,Lx:.25,Rx:.25,Le:.5,Re:.5});ref.root.position.set(-8.6,ground({}),7);ref.yaw.rotation.y=1.4;

// chuteira e luvas em primeira pessoa
const recorte=(v,ps,side,f=()=>true)=>{const g0=corpo(v).attributes,map={},pos=[],nor=[],cor=[],uv=[],ix=[],gr=[];for(const n of ps){const[,a,k]=PT[n],st=ix.length;for(let t=a;t<a+k;t+=3){const q=[XI[t],XI[t+1],XI[t+2]];if(q.some(i=>g0.position.getX(i)*side<=0||!f(g0.position.getX(i),g0.position.getY(i),g0.position.getZ(i))))continue;for(const i of q){if(map[i]===undefined){map[i]=pos.length/3;pos.push(g0.position.getX(i),g0.position.getY(i),g0.position.getZ(i));nor.push(g0.normal.getX(i),g0.normal.getY(i),g0.normal.getZ(i));uv.push(g0.uv.getX(i),g0.uv.getY(i));const c=g0.color.getX(i);cor.push(c,c,c)}ix.push(map[i])}}gr.push([st,ix.length-st])}
 const g=new T.BufferGeometry();for(const[n,a,z]of[['position',pos,3],['normal',nor,3],['color',cor,3],['uv',uv,2]])g.setAttribute(n,new T.Float32BufferAttribute(a,z));g.setIndex(ix);gr.forEach((q,i)=>g.addGroup(...q,i));return g};
const fp=o=>new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.7,...o});
const boot=new T.Group();C.add(boot);{const g=recorte(0,['chut','meiao'],-1),a=J0[18];g.translate(-a[0],-a[1],-a[2]);g.rotateY(Math.PI+.2);const P=g.attributes.position;for(let i=0;i<P.count;i++){const y=P.getY(i),z=P.getZ(i),a=-.8*(1-sm((y+.03)/.11)),c=Math.cos(a),s=Math.sin(a);P.setY(i,y*c-z*s);P.setZ(i,y*s+z*c)}g.computeVertexNormals();boot.add(new T.Mesh(g,[fp({map:chutT(0xf4f4f4),roughness:.35}),fp({color:0x1f63e0})]))}
// a sua perna no chute: vem de trás, acerta a bola, sobe cruzando na frente do corpo e some por baixo. lado: 1 canhoto, -1 destro
const BT=[-.16,-.06,0,.08,.2,.38],bota=(t,lado)=>{boot.visible=t>-.16&&t<.38;if(!boot.visible)return;const s=(...V)=>kf(BT,V,t);boot.position.set(-lado*s(.24,.17,.1,.03,-.03,.08),s(-1.05,-.78,-.56,-.42,-.36,-1.05),s(-.4,-.7,-.98,-1.16,-1.2,-.9));boot.rotation.set(s(.3,.8,1.2,1.6,1.85,1.5),lado*s(.25,.15,.05,-.1,-.25,-.1),lado*s(0,.03,.08,.16,.2,.05))};
const gl=[-1,1].map(sd=>{const s=1,g=new T.Group();C.add(g);const si=-s,hj=new T.Vector3().fromArray(J0[si>0?11:12]),fj=new T.Vector3().fromArray(J0[si>0?9:10]),ge=recorte(0,['luva','manga'],si,(x,y,z)=>new T.Vector3(x,y,z).sub(fj).dot(hj.clone().sub(fj))>-.002),P=ge.attributes.position,q=new T.Vector3();
 let tip=new T.Vector3(),bd=0,th=new T.Vector3();const n=ge.groups[0],ids=new Set();for(let i=n.start;i<n.start+n.count;i++)ids.add(ge.index.getX(i));for(const i of ids){q.fromBufferAttribute(P,i);const d=q.distanceTo(hj);if(d>bd){bd=d;tip.copy(q)}}
 const Y=tip.clone().sub(hj).normalize();bd=0;for(const i of ids){q.fromBufferAttribute(P,i).sub(hj);const h=q.dot(Y);if(h>.02&&h<.12){q.addScaledVector(Y,-h);if(q.length()>bd){bd=q.length();th.copy(q)}}}const X=th.normalize().multiplyScalar(-s),Z=new T.Vector3().crossVectors(X,Y);
 const M4=new T.Matrix4().makeBasis(X,Y,Z).transpose();ge.translate(-hj.x,-hj.y,-hj.z);ge.applyMatrix4(M4);const C3=ge.attributes.color;for(const i of ids){const y=P.getY(i);if(y<.03)C3.setXYZ(i,C3.getX(i)*.1,C3.getY(i)*.28,C3.getZ(i)*.85)}
 const me=new T.Mesh(ge,[fp({color:0xffffff,roughness:.55}),fp({color:0x174cae})]);me.rotation.x=-.25;me.scale.set(1.15*sd,1.15,1.15);g.add(me);g.userData.s=sd;return g});
// bola
const ball=new T.Group();S.add(ball);{const f=(1+5**.5)/2,n=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)},C5=[],C6=[];for(const a of[-1,1])for(const b of[-f,f]){C5.push(n([0,a,b]),n([a,b,0]),n([b,0,a]));C6.push(n([0,a/f,b]),n([a/f,b,0]),n([b,0,a/f]))}for(const a of[-1,1])for(const b of[-1,1])for(const c of[-1,1])C6.push(n([a,b,c]));
 const t=tex(1024,512,(g,w,h)=>{const o=new ImageData(w,h),d=o.data;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const p=(x/w)*6.28318,q=(y/h)*3.14159,X=-Math.cos(p)*Math.sin(q),Y=Math.cos(q),Z=Math.sin(p)*Math.sin(q);let a=-2,b=-2,k=0;for(const c of C5){const v=(X*c[0]+Y*c[1]+Z*c[2])-.0;const e=-Math.acos(Math.min(1,v))/.347;if(e>a){b=a;a=e;k=1}else if(e>b)b=e}for(const c of C6){const e=-Math.acos(Math.min(1,X*c[0]+Y*c[1]+Z*c[2]))/.406;if(e>a){b=a;a=e;k=0}else if(e>b)b=e}const m=sm((a-b)/.085),i=(y*w+x)*4,B=k?[24,27,34]:[246,246,243];for(let j=0;j<3;j++)d[i+j]=lerp(k?70:120,B[j],m);d[i+3]=255}g.putImageData(o,0,0)});
 mesh(new T.SphereGeometry(.11,40,28),new T.MeshStandardMaterial({map:t,roughness:.38}),0,0,0,ball).castShadow=true}
const trail=[...Array(9)].map((_,i)=>mesh(new T.SphereGeometry(.1*(1-i/11),10,8),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.26*(1-i/9),depthWrite:false})));
// mira
const ret=new T.Group();S.add(ret);{const m=ret.m=new T.MeshBasicMaterial({color:0xffd166,depthTest:false,transparent:true,fog:false});for(const[a,b]of[[.2,.25],[0,.045]]){const r=mesh(new T.RingGeometry(a,b,32),m,0,0,0,ret);r.renderOrder=9}}
const taca=new T.Group();S.add(taca);taca.visible=false;{const g=new T.MeshStandardMaterial({color:0xf2b92e,roughness:.22,metalness:.35,emissive:0x6b4300,emissiveIntensity:.45}),v=[[0,0],[.3,0],[.3,.09],[.12,.16],[.07,.36],[.13,.46],[.3,.62],[.4,.86],[.43,1.12],[.39,1.12],[.3,.8],[0,.62]].map(a=>new T.Vector2(...a));const c=mesh(new T.LatheGeometry(v,36),g,0,.22,0,taca);g.side=T.DoubleSide;c.castShadow=true;mesh(new T.CylinderGeometry(.36,.4,.22,36),mat(0x1b1b20,{roughness:.4}),0,.11,0,taca).castShadow=true;for(const q of[-1,1]){const a=mesh(new T.TorusGeometry(.2,.035,10,24,3.4),g,q*.4,1.08,0,taca);a.rotation.z=q>0?-1.75:1.5}}
const papel=new T.InstancedMesh(new T.PlaneGeometry(.09,.14),new T.MeshBasicMaterial({side:T.DoubleSide}),260),pp=[...Array(260)].map(()=>[rnd(-7,7),rnd(0,7),rnd(-1,9),rnd(0,6),rnd(.6,1.3)]);S.add(papel);papel.visible=false;papel.frustumCulled=false;{const c=new T.Color();pp.forEach((_,i)=>papel.setColorAt(i,c.set(['#1f63e0','#ffffff','#ffd166'][i%3])))}
const chuva=()=>{const o=new T.Object3D();pp.forEach((q,i)=>{const y=7-((clock*q[4]+q[1])%7);o.position.set(q[0]+Math.sin(clock*1.5+q[3])*.3,y,q[2]);o.rotation.set(clock*3*q[4]+q[3],q[3],clock*2);o.updateMatrix();papel.setMatrixAt(i,o.matrix)});papel.instanceMatrix.needsUpdate=true};
// ---------- em que momento do movimento o batedor está
function anim(){if(G.me){if(G.ph==='aim')return{u:0,tt:-9};if(G.ph==='run')return{u:G.rt/1.2,tt:G.rt-1.2,pz:G.fr>0?sm(Math.min(.45-G.fr,G.fr)/.1):0};return{u:1,tt:G.t-G.contact}}
 if(G.ph==='ready'||G.ph==='muro')return{u:0,tt:-9};const t=G.t,w=G.run*.72,pz=G.fr>0?sm(Math.min(.45-G.fr,G.fr)/.1):G.stut&&t>w&&t<w+G.stut?sm(Math.min(t-w,w+G.stut-t)/.1):0,e=G.stut&&t>w?w+Math.max(0,t-w-G.stut):t;return{u:cl(e/G.run,0,1),tt:t-G.contact,pz}}
const opts=()=>G.me?{sd:B.live&&!G.chip?Math.sign(B.tx||0):0,tell:.22,scoop:G.chip}:{sd:G.side*(G.lie?-1:1),tell:G.tell,scoop:G.scoop,nerv:G.nerv};
