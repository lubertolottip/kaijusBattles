const $=i=>document.getElementById(i);
if(!window.THREE)$('msg').textContent='No se pudo cargar el 3D: necesitas internet.';
const R=new THREE.WebGLRenderer({canvas:$('c'),antialias:true}),S=new THREE.Scene(),C=new THREE.PerspectiveCamera(50,1,.1,100);
S.background=new THREE.Color('#a9c6dd');S.fog=new THREE.Fog('#a9c6dd',30,95);
S.add(new THREE.HemisphereLight('#dceaff','#5a4a2a',.95));
const sun=new THREE.DirectionalLight('#ffe2b0',1.1);sun.position.set(4,10,6);S.add(sun);
const skinTex=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#777';x.fillRect(0,0,256,256);
for(let i=0;i<1400;i++){const v=80+Math.random()*160|0;x.fillStyle=`rgb(${v},${v},${v})`;x.beginPath();x.arc(Math.random()*256,Math.random()*256,2+Math.random()*5,0,7);x.fill()}
const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,2);return t})();
const M=c=>new THREE.MeshStandardMaterial({color:c,roughness:.75,metalness:.05,bumpMap:skinTex,bumpScale:.07,roughnessMap:skinTex});
function mesh(p,geo,c,x,y,z,sx=1,sy=1,sz=1){const m=new THREE.Mesh(geo,M(c));m.position.set(x,y,z);m.scale.set(sx,sy,sz);p.add(m);return m}
const ball=new THREE.SphereGeometry(1,16,12),cone=new THREE.ConeGeometry(1,1,8),cyl=new THREE.CylinderGeometry(1,1,1,10);
mesh(S,new THREE.CircleGeometry(2000,48),'#8a9a3f',0,0,0).rotation.x=-Math.PI/2;
const patches=[[-9,-5,3],[-7,6,3],[0,-9,3.2],[1,7,3],[8,-5,3],[9,6,3],[0,0,2.2]];
for(let i=0;i<30;i++){const t=i*2.4,d=13+i*1.5;patches.push([Math.cos(t)*d,Math.sin(t)*d,3+i%3])}
const wind={value:0};
{const blade=new THREE.PlaneGeometry(.12,1,1,4),v=blade.attributes.position;
for(let i=0;i<v.count;i++){const t=v.getY(i)+.5;v.setX(i,v.getX(i)*(1-t*.9));v.setZ(i,t*t*.3);v.setY(i,t)}blade.computeVertexNormals();
const mat=new THREE.MeshLambertMaterial({side:THREE.DoubleSide});
mat.onBeforeCompile=sh=>{sh.uniforms.wt=wind;sh.vertexShader='uniform float wt;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.x+=sin(wt+instanceMatrix[3][0]*.7+instanceMatrix[3][2]*.5)*position.y*position.y*.18;')};
const N=28000,tuft=new THREE.InstancedMesh(blade,mat,N),o=new THREE.Object3D(),col=new THREE.Color();tuft.frustumCulled=false;
for(let i=0;i<N;i++){let x,z,h;if(i<24000){const[px,pz,q]=patches[i%patches.length],t=Math.random()*6.28,d=Math.sqrt(Math.random())*q;x=px+Math.cos(t)*d;z=pz+Math.sin(t)*d;h=1.3+Math.random()*1.2}else{x=Math.random()*80-40;z=Math.random()*80-40;h=.25+Math.random()*.3}
o.position.set(x,0,z);o.scale.set(1,h,1);o.rotation.set(Math.random()*.3-.15,Math.random()*6.28,Math.random()*.3-.15);o.updateMatrix();tuft.setMatrixAt(i,o.matrix);
tuft.setColorAt(i,col.setHSL(.13+Math.random()*.13,.45+Math.random()*.2,.25+Math.random()*.22))}S.add(tuft)}
// Cada dinosaurio mira hacia +x
function abanix(){const g=new THREE.Group(),k='#23252b';
mesh(g,ball,k,0,1.8,0,1.1,.8,.7);mesh(g,ball,k,.9,2.6,0,.45,.8,.45);mesh(g,ball,k,1.5,3.2,0,.8,.5,.5);
for(const z of[-.4,.4]){mesh(g,cyl,k,0,.8,z,.22,1.6,.22);mesh(g,cone,'#f4ead2',.3,.12,z,.15,.5,.15).rotation.z=-1.57;mesh(g,ball,'#ff2a2a',1.8,3.4,z,.13,.13,.13);mesh(g,cone,'#ffffff',1.9,2.75,z*.6,.09,.35,.09).rotation.x=3.14}
for(let i=0;i<5;i++){mesh(g,cone,'#000000',.6-i*.45,2.65-Math.abs(i-1)*.05,0,.18,.8,.18);mesh(g,ball,k,-1-i*.35,1.7-i*.08,0,.45-i*.06,.4-i*.05,.4-i*.05)}
for(const a of[-1,0,1])mesh(g,cone,'#000000',-2.7,1.4+a*.3,a*.25,.12,.7,.12).rotation.z=1.57+a*.5;
return g}
function cuerno(){const g=new THREE.Group(),k='#b8362f';
mesh(g,ball,k,0,1.5,0,1.6,.9,.9);mesh(g,ball,k,1.7,1.5,0,.7,.65,.65);mesh(g,cone,k,-2,1.4,0,.5,1.6,.5).rotation.z=1.57;
for(const z of[-.55,.55]){for(const x of[-.8,.8])mesh(g,cyl,k,x,.5,z,.28,1,.28);mesh(g,cone,'#f4ead2',1.8,2.3,z*.7,.18,1,.18);mesh(g,ball,'#ffe14d',2.3,1.7,z*.7,.12,.12,.12)}
for(let i=0;i<4;i++)mesh(g,cone,'#ffb02e',.8-i*.55,2.5,0,.25,.7,.25);
return g}
const A=abanix(),CF=cuerno();let B=CF;S.add(A,CF);
// Detalles estilo anime: brillo en los ojos, cejas, panza y rayas
for(const z of[-.4,.4]){mesh(A,ball,'#ffffff',1.92,3.46,z*1.15,.05,.05,.05);mesh(A,ball,'#000000',1.75,3.56,z*1.1,.28,.06,.08).rotation.z=-.35;
for(let i=0;i<3;i++)mesh(A,ball,'#c4122f',.45-i*.4,1.95,z*1.7,.07,.38,.06).rotation.z=.4;
mesh(CF,ball,'#ffffff',2.4,1.76,z*1.05,.05,.05,.05);mesh(CF,ball,'#4a0f10',2.27,1.88,z,.26,.06,.08).rotation.z=-.35;
for(let i=0;i<3;i++)mesh(CF,ball,'#ffb02e',.6-i*.6,1.8,z*2.2,.08,.45,.06).rotation.z=.4}
mesh(A,ball,'#6d7080',.15,1.4,0,.95,.5,.62);mesh(CF,ball,'#f0b08a',.1,1.12,0,1.35,.55,.8);
for(const z of[-.3,.3])for(let i=0;i<6;i++){mesh(A,cone,'#e9e0c8',1.65+i*.11,2.9,z,.035,.17,.035).rotation.x=3.14;mesh(CF,cone,'#e9e0c8',1.9+i*.08,1.12,z*1.3,.035,.16,.035).rotation.x=3.14}
const tail=A.children.filter(m=>m.position.x<-.9).map(m=>({m,z:m.position.z,d:-m.position.x-.9}));
let amb=0,was=false,seen=false,yaw=0,pitch=0,lx=0,ly=0,look=false;
A.visible=false;C.fov=70;
S.add(C);for(const s of[-1,1]){mesh(C,ball,'#23252b',s*.42,-.68,-1.3,.17,.12,.25);for(let i=-1;i<2;i++){const g=mesh(C,cone,'#f4ead2',s*.42+i*.1,-.6,-1.55,.04,.3,.04);g.rotation.x=-1.25}}
function aim(e){const q=$('joy2').getBoundingClientRect(),f=v=>Math.max(-1,Math.min(1,v/40));lx=f(e.clientX-q.left-50);ly=f(e.clientY-q.top-50);$('knob2').style.transform=`translate(${lx*28}px,${ly*28}px)`}
$('joy2').onpointerdown=e=>{look=true;$('joy2').setPointerCapture(e.pointerId);aim(e)};$('joy2').onpointermove=e=>look&&aim(e);
$('joy2').onpointerup=$('joy2').onpointercancel=()=>{look=false;lx=ly=0;$('knob2').style.transform=''};
const inGrass=()=>patches.some(([x,z,q])=>Math.hypot(A.position.x-x,A.position.z-z)<q);
const hidden=()=>!busy&&!seen&&A.position.y<.1&&inGrass();
function camo(h){if(h===was)return;was=h;if(h)rustle();A.traverse(m=>{if(m.material){m.material.transparent=true;m.material.opacity=h?.4:1}});if(h)say('Estás camuflado: los rivales no te ven.')}
let third=false;
$('vw').onclick=()=>{third=!third;A.visible=third;C.children.forEach(m=>m.visible=!third);$('vw').textContent=third?'Ver en primera persona':'Ver en tercera persona'};
for(const z of[-.4,.4])for(const t of[-.17,0,.17])mesh(A,cone,'#ffffff',.6,.2,z+t,.14,.75,.14).rotation.z=-1.57;
for(const z of[-.55,.55])for(const x of[-.8,.8])for(const t of[-.18,0,.18])mesh(CF,cone,'#f4ead2',x+.35,.1,z+t,.08,.35,.08).rotation.z=-1.57;
for(const z of[-.66,.66]){mesh(A,new THREE.TorusGeometry(.35,.09,8,16,2.5),'#ffffff',.35,.45,z);mesh(A,cone,'#ffffff',.7,.3,z,.09,.34,.09).rotation.x=3.14}
const legs=[A,CF].map(g=>{g.userData={p:g.position.clone(),ph:0};return g.children.filter(m=>m.position.y<1).map(m=>({m,x:m.position.x,y:m.position.y,s:Math.sign(m.position.z*(g===CF?m.position.x:1))}))});
function walk(){[A,CF].forEach((g,i)=>{const u=g.userData,moved=Math.hypot(g.position.x-u.p.x,g.position.z-u.p.z)>.005;u.ph=moved&&g.position.y<.5?u.ph+.25:0;u.p.copy(g.position);if(i==0&&moved&&g.position.y<.1&&Math.floor(u.ph/Math.PI)!==Math.floor((u.ph-.25)/Math.PI))stepSound();legs[i].forEach(o=>{const s=Math.sin(u.ph)*o.s;o.m.position.x=o.x+s*.4;o.m.position.y=o.y+Math.max(0,s)*.25})})}
const spine=A.children.filter(m=>m.position.y>=1).map(m=>({m,x:m.position.x,z:m.position.z}));
let bend=0,lastYaw=0;
function curve(){const t=Math.max(-.05,Math.min(.05,yaw-lastYaw));lastYaw=yaw;bend+=(t-bend)*.15;if(!busy)spine.forEach(o=>o.m.position.z=o.z-bend*3.5*o.x*o.x)}
const far=()=>Math.random()*140-70;
for(let i=0;i<260;i++){const x=far(),z=far(),s=.4+Math.random()*.8;if(Math.hypot(x,z)>7)for(const[dx,h]of[[0,1],[.7,.7],[-.6,.8]])mesh(S,ball,i%2?'#3c6b2f':'#557f33',x+dx*s,s*h*.6,z,s*h,s*h,s*h)}
// Dinosaurios inventados que pasean por la llanura: color, tamaño, cuello, adorno
const herd=[];
for(let i=0;i<18;i++){const g=new THREE.Group(),c=['#2c6fb0','#e8a02c','#7a4fa3','#3f9c8f','#d96a8b','#8c7b4a'][i%6],n=.4+i%3*.7;
mesh(g,ball,c,0,1.5,0,1.3,.75,.7);mesh(g,cyl,c,1.1,1.6+n/2,0,.25,n+.5,.25);mesh(g,ball,c,1.4,1.9+n,0,.55,.4,.4);mesh(g,cone,c,-1.8,1.4,0,.4,1.6,.4).rotation.z=1.57;
for(const z of[-.45,.45]){mesh(g,ball,'#d8a21b',1.82,2.03+n,z*.68,.08,.08,.05);mesh(g,ball,'#0a0a0a',1.89,2.03+n,z*.72,.02,.07,.02);mesh(g,ball,c,1.76,2.13+n,z*.66,.18,.07,.1).rotation.z=-.2;
for(let k=0;k<3;k++)mesh(g,ball,'#fff1c4',.5-k*.5,1.7,z*1.45,.08,.3,.07).rotation.z=.4;
for(const x of[-.7,.7]){mesh(g,cyl,c,x,.6,z,.2,1.2,.2);mesh(g,ball,'#f4ead2',x+.2,.08,z,.18,.09,.14)}}
mesh(g,ball,'#f4ead2',.1,1.2,0,1.05,.45,.62);
if(i%3==0)for(let k=0;k<4;k++)mesh(g,ball,'#f4ead2',.6-k*.4,2.3,0,.18,.45,.08);
if(i%3==1)mesh(g,cone,'#f4ead2',1.6,2.4+n,0,.12,.7,.12);
if(i%3==2)for(const z of[-1,1])mesh(g,ball,c,0,1.9,z*.9,.8,.08,.8).rotation.x=z*-.5;
g.scale.setScalar(.6+i%4*.25);g.position.set(far()*.6,0,far()*.6);S.add(g);herd.push({g,t:Math.random()*6.28})}
const foes=[CF,...herd.map(h=>h.g)];foes.forEach(g=>g.userData.hp=100);
// Voltragón: kaiju de rayos, un dragón-crustáceo de seis patas con cristales
const V=new THREE.Group(),vc='#24506b';
mesh(V,ball,vc,0,2.2,0,2,.9,1.1);mesh(V,ball,vc,2.1,3,0,.9,1,.7);mesh(V,ball,vc,3,3.6,0,.9,.55,.65);
for(const z of[-1,1]){for(const x of[-1.3,0,1.3]){mesh(V,cyl,vc,x,.9,z*1.1,.25,1.9,.25);mesh(V,cone,'#f5e663',x+.3,.12,z*1.1,.18,.6,.18).rotation.z=-1.57}
mesh(V,ball,'#fff45c',3.7,3.8,z*.4,.14,.14,.14);mesh(V,cone,'#7df3ff',3,4.7,z*.5,.14,1.7,.14).rotation.x=z*.5}
for(let i=0;i<6;i++)mesh(V,cone,'#7df3ff',1.3-i*.55,3.3+Math.sin(i*.8)*.2,0,.28,1.5-i*.1,.28).rotation.z=.35;
for(let i=0;i<5;i++)mesh(V,ball,vc,-2-i*.6,2.1-i*.2,0,.65-i*.09,.45-i*.05,.5-i*.07);
V.scale.setScalar(4.2);V.position.set(24,0,-22);V.userData={hp:1200,max:1200,reach:11,gain:500};S.add(V);foes.push(V);
const bolts=[];
function lightning(){const p=A.position,d=Math.hypot(p.x-V.position.x,p.z-V.position.z);$('vboss').hidden=V.userData.hp<=0||d>48;$('vbn').textContent=V.userData.hp;$('vbm').value=V.userData.hp;if(V.userData.ridden||V.userData.hp<=0||d>38||hidden())return;
V.rotation.y=Math.atan2(V.position.z-p.z,p.x-V.position.x);const hx=p.x+Math.random()*5-2.5,hz=p.z+Math.random()*5-2.5;
const ring=mesh(S,new THREE.CylinderGeometry(3.2,3.2,.1,28),'#ffe600',hx,.1,hz);say('¡VOLTRAGÓN GIGANTE invoca un rayo! ¡Sal del círculo amarillo!');tone(75,1100,1,.18);
setTimeout(()=>{S.remove(ring);const pts=[new THREE.Vector3(hx,22,hz)];for(let i=1;i<9;i++)pts.push(new THREE.Vector3(hx+(Math.random()-.5)*3,22-i*2.6,hz+(Math.random()-.5)*3));pts.push(new THREE.Vector3(hx,.2,hz));const geo=new THREE.BufferGeometry().setFromPoints(pts),bolt=new THREE.Line(geo,new THREE.LineBasicMaterial({color:'#e8fbff'}));const glow=new THREE.PointLight('#65eaff',5,18);glow.position.set(hx,5,hz);S.add(bolt,glow);setTimeout(()=>{S.remove(bolt,glow);geo.dispose()},420);noise(.9,1100,.9);
if(Math.hypot(A.position.x-hx,A.position.z-hz)<3.5&&a>0){a=Math.max(0,a-32);hud();say('¡El rayo gigante te alcanzó: -32!');if(!a)end()}},1250)}
setInterval(lightning,4000);
// Águila MAX: águila gigante, jefe volador
const E=new THREE.Group(),eb='#4a2f1d',ew='#f3eee0',eg='#f2b21b';
const wings=[-1,1].map(k=>{const w=new THREE.Group();mesh(w,ball,eb,0,0,k*1.9,1,.16,1.9);for(let i=0;i<5;i++)mesh(w,cone,eb,-.7+i*.35,0,k*(3.9-Math.abs(i-2)*.15),.2,1.6,.08).rotation.x=k*1.57;w.position.set(0,2.4,k*.4);E.add(w);return w});
mesh(E,ball,eb,0,2,0,1.6,.9,.8);mesh(E,ball,ew,1.5,2.8,0,.7,.7,.6);mesh(E,cone,eg,2.4,2.7,0,.28,1,.28).rotation.z=-1.9;
for(const z of[-1,1]){mesh(E,ball,eg,2,3,z*.38,.13,.13,.1);mesh(E,ball,'#111111',2.1,3,z*.43,.05,.07,.05);mesh(E,cyl,eg,0,.7,z*.4,.15,1.4,.15);for(const t of[-.2,0,.2])mesh(E,cone,'#222222',.4,.12,z*.4+t,.08,.6,.08).rotation.z=-1.57}
for(let i=-2;i<3;i++)mesh(E,ball,ew,-2,1.9,i*.3,1,.1,.18).rotation.y=i*.2;
E.scale.setScalar(1.8);E.position.set(-24,9,-20);E.userData={hp:480,max:480,reach:4,gain:300};S.add(E);foes.push(E);
let mode='fly',clock=0,tx=0,tz=0,ring=null,flap=0;
function bird(){const u=E.userData,q=E.position,p=A.position,d=Math.hypot(q.x-p.x,q.z-p.z),near=u.hp>0&&d<32;
$('boss').hidden=!near;$('bm').value=u.hp;$('bn').textContent=u.hp;
flap+=.12;if(u.ridden){$('boss').hidden=true;const w=fly?Math.sin(flap)*.45:0;wings[0].rotation.x=w;wings[1].rotation.x=-w;return}const lift=Math.sin(flap)*(mode==='rest'?.08:.45);wings[0].rotation.x=lift;wings[1].rotation.x=-lift;
if(ring&&(u.hp<=0||mode!=='dive')){S.remove(ring);ring=null}
if(u.hp<=0){q.y=Math.max(0,q.y-.3);mode='fly';clock=0;return}
clock++;
if(mode==='fly'){q.y+=(9-q.y)*.04;const t=clock*.012;q.x+=(Math.cos(t)*14+(near?p.x:-20)-q.x)*.012;q.z+=(Math.sin(t)*14+(near?p.z:-16)-q.z)*.012;E.rotation.y=-t-1.57;
if(clock>330&&near&&!hidden()){mode='dive';clock=0;tx=p.x;tz=p.z;ring=mesh(S,new THREE.CylinderGeometry(3,3,.08,24),'#ff3b30',tx,.12,tz);say('¡Águila MAX cae en picada! Sal del círculo rojo.');tone(1400,500,.8,.15,'square')}}
else if(mode==='dive'){E.rotation.y=Math.atan2(q.z-tz,tx-q.x);if(clock>45){q.x+=(tx-q.x)*.14;q.z+=(tz-q.z)*.14;q.y=Math.max(0,q.y-.45)}
if(q.y<=0){mode='rest';clock=0;noise(.6,600,.8);if(Math.hypot(p.x-tx,p.z-tz)<3&&a>0){a=Math.max(0,a-28);hud();say('¡La picada te golpeó: -28!');if(!a)end()}else say('¡Fallo! Águila MAX está en el suelo: atácalo.')}}
else{if(clock>240){mode='fly';clock=0}}}
const engaged=g=>!g.userData.ridden&&g.userData.hp>0&&(g===CF||g.userData.hp<(g.userData.max||100));
const gait=herd.map(({g})=>({g,p:g.position.clone(),ph:0,l:g.children.filter(m=>m.position.y<1).map(m=>({m,x:m.position.x,y:m.position.y,s:Math.sign(m.position.x*m.position.z)}))}));
function step(){gait.forEach(u=>{const q=u.g.position,d=Math.hypot(q.x-u.p.x,q.z-u.p.z);u.ph=d>.005&&d<1?u.ph+.18:0;u.p.copy(q);u.l.forEach(o=>{const s=Math.sin(u.ph)*o.s;o.m.position.x=o.x+s*.35;o.m.position.y=o.y+Math.max(0,s)*.25})})}
function pick(){const d=g=>Math.hypot(g.position.x-A.position.x,g.position.z-A.position.z)-(g.userData.reach||0);B=foes.filter(g=>g.userData.hp>0&&!g.userData.ridden).sort((x,y)=>d(x)-d(y))[0]||CF;r=B.userData.hp;hud()}
function die(g){if(g.dead)return;g.dead=true;const gain=g.userData.gain||(g===CF?50:20);coins+=gain;save();g.userData.hp=0;g.rotation.z=1.4;say(`¡Victoria! Ganas ${gain} monedas.`);setTimeout(()=>{g.dead=false;g.userData.hp=g.userData.max||100;g.rotation.z=0;g.position.set(far()*.6,0,far()*.6)},20000)}
function roam(){step();herd.forEach(h=>{const p=h.g.position;if(h.g.userData.ridden||h.g.userData.hp<=0||h.g===B&&engaged(B))return;if(Math.random()<.01)h.t+=Math.random()*2-1;if(Math.hypot(p.x,p.z)>65)h.t=Math.atan2(p.z,-p.x);p.x+=Math.cos(h.t)*.03;p.z-=Math.sin(h.t)*.03;h.g.rotation.y=h.t})}
let coins=0,dino=0,owned=[0],maxA=100,bonus=0;
try{const d=JSON.parse(localStorage.getItem('abanix'));if(d){coins=d.c;owned=d.o;dino=d.d}}catch(e){}
const shop=[{n:'Abanix',p:0,c:'#23252b',hp:100,b:0},{n:'Frondario',p:60,c:'#2f8f5b',hp:120,b:2},{n:'Rocadón',p:120,c:'#2c6fb0',hp:160,b:4},{n:'Brasarón',p:200,c:'#d35400',hp:150,b:9},{n:'Voltragón mini',p:500,c:'#24506b',hp:220,b:14},{n:'Águila MAX mini',p:800,c:'#4a2f1d',hp:240,b:16}];
const skin=[...A.children,...C.children].filter(m=>m.material.color.getHexString()==='23252b');
const extra=shop.map(()=>{const g=new THREE.Group();A.add(g);return g});
for(let i=0;i<5;i++){mesh(extra[1],ball,'#8fd14f',1.3-i*.3,3.75-i*.2,0,.14,.55,.1).rotation.z=.5;mesh(extra[2],ball,'#aab4be',.6-i*.45,2.5,0,.28,.3,.75)}
mesh(extra[2],cone,'#f4ead2',2.25,3.75,0,.18,.9,.18).rotation.z=-.5;
for(let i=0;i<6;i++)mesh(extra[3],cone,i%2?'#ffd21f':'#ff5a1f',1.3-i*.45,3.5-i*.3,0,.2,1,.12).rotation.z=.6;
let store=null;
const mini=V.clone();mini.position.set(0,0,0);mini.rotation.set(0,0,0);mini.scale.set(.75,.75,.75);
mini.traverse(m=>{if(m.material)m.material=m.material.clone()});extra[4].add(mini);
legs[0].push(...mini.children.filter(m=>m.position.y<1).map(m=>({m,x:m.position.x,y:m.position.y,s:Math.sign(m.position.z)*(Math.abs(m.position.x)<.8?-1:1)})));
const hawk=E.clone();hawk.position.set(0,.3,0);hawk.rotation.set(0,0,0);hawk.scale.set(.8,.8,.8);
hawk.traverse(m=>{if(m.material)m.material=m.material.clone()});extra[5].add(hawk);legs[0].push(...hawk.children.filter(m=>m.position.y<1.6&&m.geometry!==ball&&Math.abs(m.position.x)<.6&&Math.abs(m.position.z)<.7).map(m=>({m,x:m.position.x,y:m.position.y,s:Math.sign(m.position.z)})));
let fly=false;
function setFly(v){fly=v&&(human?mount===E:dino==5);$('fly').textContent=fly?'⬇️ Aterrizar':'🦅 Volar'}
$('fly').onclick=()=>setFly(!fly);addEventListener('keydown',e=>{if(e.key.toLowerCase()==='f')setFly(!fly)});
function feathers(){const g=new THREE.Group();for(const k of[-1,0,1]){const f=new THREE.Group();mesh(f,ball,'#f3eee0',0,0,0,.65,.05,.2);mesh(f,ball,'#4a2f1d',.5,.02,0,.28,.06,.13);mesh(f,ball,'#f2b21b',-.2,.04,0,.75,.03,.025);f.position.set(k?-.3:.2,k*.15,k*.7);f.rotation.y=-k*.15;g.add(f)}
g.rotation.y=Math.atan2(A.position.z-B.position.z,B.position.x-A.position.x);S.add(g);return g}
// Humano jinete
let human=false,mount=null;
const P1=new THREE.Group();A.add(P1);
mesh(P1,ball,'#e0ac7e',0,3,0,.35,.38,.35);mesh(P1,ball,'#3b2314',-.05,3.22,0,.38,.25,.38);mesh(P1,ball,'#c0392b',0,2.1,0,.35,.65,.45);
for(const z of[-1,1]){mesh(P1,ball,'#111111',.32,3.05,z*.13,.05,.05,.05);mesh(P1,cyl,'#e0ac7e',.1,2.2,z*.55,.11,.9,.11).rotation.z=.5;mesh(P1,cyl,'#2c3e6b',0,1,z*.2,.15,1.4,.15)}
function dress(){const q=kind();bs.forEach((x,j)=>{x.hidden=human&&!mount;if(x.textContent!==NAMES[q][j])x.textContent=NAMES[q][j]});A.children.forEach(m=>m.visible=human?m===P1:m!==P1&&(extra.includes(m)?m===extra[dino]:dino<4));C.children.forEach(m=>m.visible=!third&&!human);$('fly').hidden=!(human?mount===E:dino==5)}
function ride(){if(busy)return;if(mount){mount.userData.ridden=false;mount.position.y=0;mount=null;setFly(false);A.position.x+=3;A.position.y=0;$('mt').textContent='🐎 Montar';return say('Te bajaste.')}
if(!human)return say('Primero pulsa Ser humano.');
const d=g=>Math.hypot(g.position.x-A.position.x,g.position.z-A.position.z)-(g.userData.reach||0);
const m=foes.filter(g=>g.userData.hp>0).sort((x,y)=>d(x)-d(y))[0];if(!m||d(m)>5)return say('Acércate más a un kaiju para montarlo.');
mount=m;m.userData.ridden=true;m.userData.seat=m===V?5.5:m===E?3.8:m===CF?1.1:2.2*m.scale.x-1;$('mt').textContent='⬇️ Bajar';say('¡Estás montando un kaiju!')}
$('mt').onclick=ride;$('hu').onclick=()=>{if(busy)return;if(human&&mount)ride();human=!human;setFly(false);$('hu').textContent=human?'🦖 Ser kaiju':'🧑 Ser humano'};
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(k==='e')ride();if(k==='h')$('hu').onclick()});
const NAMES=[['Morder','Veneno','Coletazo','Embestir','Salto crítico','Zarpazo'],['Mordisco de savia','Lluvia de hojas (cura)','Latigazo de liana','Estampida verde','Caída del árbol','Garra espina'],['Cabezazo','Lanzar roca','Mazazo','Cornada','Terremoto','Pisotón'],['Mordida ardiente','Bola de fuego','Cola de llamas','Carga de brasas','Meteoro','Garra de magma'],['Mordida eléctrica','Rayo','Cola chispeante','Carga de trueno','Tormenta','Garra voltaica'],['Picotazo','Ráfaga de plumas','Aletazo','Embestida aérea','Picada','Garra rapaz']];
const kind=()=>!human?dino:mount===V?4:mount===E?5:mount===CF?3:2;
function save(){const d={c:coins,o:[...owned],d:dino};try{localStorage.setItem('abanix',JSON.stringify(d))}catch(e){}if(store)store.set(d).catch(()=>say('No se pudo guardar tu progreso.'))}
function equip(i){const s=shop[i];
a=Math.max(1,Math.round(a/maxA*s.hp));maxA=s.hp;bonus=s.b;dino=i;skin.forEach(m=>m.material.color.set(s.c));extra.forEach((g,j)=>g.visible=j===i);$('fly').hidden=i!==5;setFly(false);A.children.forEach(m=>{if(!extra.includes(m))m.visible=i<4});save();hud();draw()}
function draw(){$('shop').replaceChildren(...shop.map((s,i)=>{const b=document.createElement('button'),has=owned.includes(i);b.textContent=`${s.n}: vida ${s.hp}, ataque +${s.b}. ${i===dino?'En uso':has?'Usar':s.p+' monedas'}`;b.onclick=()=>{if(busy)return;if(!has){if(coins<s.p)return say(`Te faltan ${s.p-coins} monedas.`);coins-=s.p;owned.push(i)}equip(i);say(`Ahora eres ${s.n}.`)};return b}))}
$('sh').onclick=()=>{$('shop').hidden=!$('shop').hidden;draw()};
let ac,mute=false;
const wake=()=>{ac||=new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()};
addEventListener('pointerdown',wake);addEventListener('keydown',wake);
$('mu').onclick=()=>{mute=!mute;$('mu').textContent=mute?'🔇 Silencio':'🔊 Sonido'};
function noise(dur,freq,vol,delay=0,soft=false){if(!ac||mute)return;const n=ac.sampleRate*dur|0,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(soft?Math.sin(Math.PI*i/n):(1-i/n)**2);const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;f.type='lowpass';f.frequency.value=freq;g.gain.value=vol;s.connect(f);f.connect(g);g.connect(ac.destination);s.start(ac.currentTime+delay)}
function tone(a,b,dur,vol,type='sawtooth'){if(!ac||mute)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+dur)}
let lastStep=0;
const stepSound=()=>{const t=Date.now();if(t-lastStep<380)return;lastStep=t;if(inGrass())noise(.35,1500,.07,0,true);else noise(.12,250,.4)};
let lastRustle=0;
const rustle=()=>{const t=Date.now();if(t-lastRustle<1500)return;lastRustle=t;noise(.7,1800,.1,0,true)};
function attackSound(k){if(k==1){noise(.45,1800,.35);tone(700,150,.4,.12,'sine')}else if(k==2){noise(.35,900,.6)}else{tone(160,55,.45,.25);noise(.15,2500,.5,.2)}}
function claw(){const q=C.children.map(m=>[m,m.position.clone()]);let i=0;const id=setInterval(()=>{const s=Math.sin(++i/16*Math.PI);q.forEach(([m,o])=>m.position.set(o.x*(1-s*.85),o.y+s*.35,o.z-s*.5));if(i==16)clearInterval(id)},25)}
function whip(done){let i=0;const id=setInterval(()=>{const s=Math.sin(++i/24*Math.PI*2);tail.forEach(o=>o.m.position.z=o.z+s*o.d*o.d*.55);if(i==8)done();if(i==24)clearInterval(id)},25)}
let a,r,wa=0,wr=0,cd=0,busy=false,over=false,jx=0,jy=0,held=false,vy=0,shots=[],marks=[];
const bs=[...document.querySelectorAll('[data-k]')],rnd=(x,y)=>x+Math.floor(Math.random()*(y-x+1));
const dist=()=>Math.hypot(B.position.x-A.position.x,B.position.z-A.position.z)-(B.userData.reach||0);
const say=t=>$('msg').textContent=t;
function hud(){$('sc').textContent=`🪙 ${coins} monedas. Atacas al dinosaurio más cercano.`;$('hp').textContent=`❤️ ${shop[dino].n} ${a} | ❤️ Rival ${r}`}
function lock(v){busy=v;bs.forEach(b=>b.disabled=v||over)}
function clamp(p){const d=Math.hypot(p.x,p.z);}
function face(o,t){o.rotation.y=Math.atan2(o.position.z-t.position.z,t.position.x-o.position.x)}
function mark(g,c,s){marks.push([g,mesh(g,ball,c,rnd(-5,5)/10,g===B?2.3:2.5,.55,s,s,s*.5)])}
function reset(){clearInterval(venom);a=r=100;cd=0;seen=false;yaw=0;pitch=0;over=false;marks.forEach(([g,m])=>g.remove(m));marks=[];A.position.set(-4,0,0);B.position.set(4,0,0);B.rotation.z=0;$('again').hidden=true;lock(false);hud()}
function end(){if(!a){$('dead').hidden=false;setTimeout(()=>$('dead').hidden=true,2500);if(mount){mount.userData.ridden=false;mount.position.y=0;mount=null;$('mt').textContent='🐎 Montar';setFly(false)}a=maxA;seen=false;A.position.set(0,0,0);say('Te derrotaron: vuelves con la vida llena.')}else if(!r&&B.userData.hp<=0&&!B.rotation.z)die(B);hud();lock(false)}
function lunge(o,t,done){const s=o.position.clone(),e=t.position.clone().lerp(s,Math.min(1,2.8/(dist()||1)));e.y=0;
let i=0;const id=setInterval(()=>{i++;o.position.lerpVectors(s,e,i/10);if(i==10){clearInterval(id);done(()=>{o.position.copy(s);o.position.y=0})}},25)}
function counter(){if(B===E&&r)return lock(false);if(!r){die(B);hud();return lock(false)}setTimeout(()=>{if(dist()>6){say('¡El rival embiste y falla!');return lock(false)}
lunge(B,A,back=>{if(over)return back();const h=rnd(18,30);a=Math.max(0,a-h);mark(A,'#e01f26',.2);hud();say(`El rival te quita ${h}.`);setTimeout(()=>{back();a?lock(false):end()},250)})},500)}
let venom;
function poison(){const t=B;let n=0;const id=setInterval(()=>{if(t.userData.hp<=0||++n>3)return clearInterval(id);t.userData.hp=Math.max(0,t.userData.hp-2);if(t===B){r=t.userData.hp;hud()}say('El daño continuo le quita 2 más.');if(!t.userData.hp)die(t)},1000)}
function hit(d,c,s){d+=amb+shop[kind()].b;r=Math.max(0,r-d);B.userData.hp=r;mark(B,c,s);hud();say(amb?`¡Emboscada! Quitas ${d} de energía.`:`Quitas ${d} de energía.`)}
bs.forEach(b=>b.onclick=()=>{if(busy)return;if(human&&!mount){say('A pie no puedes pelear: monta un kaiju.');return}pick();const k=+b.dataset.k,d=dist();if(B===E&&E.position.y>3&&k!==1){say('Águila MAX está volando: usa el ataque a distancia o espera su picada.');return}
if((k==0||k==2||k==5)&&d>4||k==4&&d>6)return say('Estás muy lejos: acércate.');
if(k==4){if(cd>0)return say(`Ataque especial: faltan ${cd} ataques.`);cd=3}else if(cd)cd--;
amb=hidden()?10:0;lock(true);attackSound(k);face(A,B);yaw=A.rotation.y;
if(k==1){const m=kind()==5?feathers():mesh(S,ball,['#9b3fd1','#8fd14f','#7d8894','#ff5a1f','#7df3ff','#f3eee0'][kind()],0,0,0,.3,.3,.3),p=A.localToWorld(new THREE.Vector3(2.2,2.9,0));
shots.push({m,p,t:0,done(){S.remove(m);hit(rnd(...[[8,32],[10,18],[28,42],[16,28],[25,35],[26,38]][kind()]),['#9b3fd1','#8fd14f','#7d8894','#ff5a1f','#7df3ff','#f3eee0'][kind()],.45);if(kind()==0||kind()==3)poison();if(kind()==1){a=Math.min(maxA,a+15);hud();say('Las hojas te curan 15 de vida.')}counter()}})}
else{if(k==5)claw();if(k==4)vy=.35;lunge(A,B,back=>{const g=[[15,22],0,[12,25],[14,22],[30,40],[14,24]][k];const fin=()=>{hit(rnd(...g),k==0?'#ffffff':'#ff1f1f',k==4?.35:.2);setTimeout(()=>{back();face(A,B);counter()},500)};if(k==2){A.rotation.y+=3.14;whip(fin)}else fin()})}});
$('again').onclick=()=>{if(wa==3||wr==3)wa=wr=0;reset()};
const jump=()=>{if((A.position.y<=0||dino==5&&A.position.y<9)&&!over)vy=.3};$('jp').onclick=jump;
$('fs').onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>say('Abre el archivo en tu navegador para usar pantalla completa.'))};
const keys={};addEventListener('keydown',e=>{keys[e.key.length==1?e.key.toLowerCase():e.key]=1;if(e.key.startsWith('Arrow'))e.preventDefault();if(e.key==' '){e.preventDefault();jump()}});addEventListener('keyup',e=>keys[e.key.length==1?e.key.toLowerCase():e.key]=0);
function stick(e){const q=$('joy').getBoundingClientRect(),f=v=>Math.max(-1,Math.min(1,v/40));jx=f(e.clientX-q.left-50);jy=f(e.clientY-q.top-50);$('knob').style.transform=`translate(${jx*28}px,${jy*28}px)`}
$('joy').onpointerdown=e=>{held=true;$('joy').setPointerCapture(e.pointerId);stick(e)};$('joy').onpointermove=e=>held&&stick(e);
$('joy').onpointerup=$('joy').onpointercancel=()=>{held=false;jx=jy=0;$('knob').style.transform=''};
setInterval(()=>{if(r>0&&r<100){r=B.userData.hp=Math.min(100,r+6);hud()}},6000);
let prev=[];
function loop(){requestAnimationFrame(loop);
const p=[...(navigator.getGamepads?.()||[])].find(g=>g);let x=jx+(keys.d||0)-(keys.a||0),z=jy+(keys.s||0)+(keys.ArrowDown||0)-(keys.w||0)-(keys.ArrowUp||0);
if(p){if(Math.abs(p.axes[0])>.2)x=p.axes[0];if(Math.abs(p.axes[1])>.2)z=p.axes[1];
p.buttons.slice(0,7).forEach((q,i)=>{if(q.pressed&&!prev[i])i?bs[i-1].click():jump();prev[i]=q.pressed})}
if(p&&Math.abs(p.axes[2]||0)>.2)yaw-=p.axes[2]*.045;
yaw-=(lx+(keys.ArrowRight||0)-(keys.ArrowLeft||0))*.045;pitch=Math.max(-.6,Math.min(.6,pitch-ly*.03));
if(!busy){const c=Math.cos(yaw),n=Math.sin(yaw);A.position.x+=(-c*z+n*x)*.12;A.position.z+=(n*z+c*x)*.12;clamp(A.position);A.rotation.y=yaw;if(engaged(B))face(B,A);
const d=dist();if(!busy){if(!inGrass())seen=false;camo(hidden())}if(engaged(B)&&d>3.6&&d<25&&!hidden()){B.position.x+=(A.position.x-B.position.x)/d*.035;B.position.z+=(A.position.z-B.position.z)/d*.035}}
if(fly){vy=0;A.position.y+=(7-A.position.y)*.08}
vy-=dino==5?.009:.018;A.position.y=Math.max(0,A.position.y+vy);if(!A.position.y)vy=0;
dress();
if(mount){vy=0;const base=fly?7:0;mount.position.set(A.position.x,mount.position.y+(base-mount.position.y)*.1,A.position.z);mount.rotation.y=yaw;mount.rotation.z=0;A.position.y=mount.position.y+mount.userData.seat}
shots=shots.filter(s=>{s.t+=.05;s.m.position.lerpVectors(s.p,B.position.clone().setY(B.position.y+2),Math.min(1,s.t));if(s.t<1)return true;s.done()});
const w=$('c').clientWidth,h=$('c').clientHeight;if($('c').width!=w||$('c').height!=h){R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix()}
wind.value+=.035;if(dino==5){const h=extra[5].children[0],t=performance.now(),air=A.position.y>.2,moving=Math.hypot(x,z)>.2,f=air?Math.sin(t*(moving?.014:.01))*.8:Math.sin(t*.003)*.06;const fold=h.userData.fold=(h.userData.fold??1)+((air?0:1)-(h.userData.fold??1))*.15;
[-1,1].forEach((k,i)=>{const w=h.children[i];w.rotation.x=air?-k*f:0;w.rotation.y=-k*1.5*fold;w.scale.set(1-.4*fold,1,1-.35*fold);w.position.set(-.2*fold,2.4,k*(.4+.45*fold))});
h.position.y=.3+(air?-Math.sin(t*(moving?.014:.01))*.35:0);h.rotation.z+=((air&&moving?-.3:0)-h.rotation.z)*.1;h.rotation.x+=((air?(lx+x*.6)*.35:0)-h.rotation.x)*.1}
walk();curve();roam();bird();
const P=A.position,c=Math.cos(yaw),n=Math.sin(yaw);
if(third){const D=mount===V?24:11;C.position.set(P.x-c*D,P.y+D*.4,P.z+n*D);C.lookAt(P.x+c*3,P.y+2+pitch*8,P.z-n*3)}else{C.position.set(P.x,P.y+3+Math.sin(A.userData.ph*2)*.08,P.z);C.lookAt(P.x+c*8,P.y+2.2+pitch*8,P.z-n*8)}
R.render(S,C)}
reset();equip(dino);loop();
(async()=>{try{const db=await window.claude?.use('db'),user=await window.claude?.use('user');if(!db||!user)return;
const ref=db.doc('data/users/'+await user.id()+'/save'),start=coins,snap=await ref.get();
if(snap.exists){const d=snap.data();coins=d.c+(coins-start);owned=[...new Set([...d.o,...owned])];dino=d.d}
store=ref;equip(dino)}catch(e){say('No se pudo cargar tu progreso guardado.')}})();


// --- MODO SUPERVIVENCIA DE KAIJUS ---
const survivalPanel=document.createElement('section');
survivalPanel.id='survival';
survivalPanel.innerHTML='<div class="meterline"><span>🍖 Hambre</span><meter id="foodMeter" min="0" max="100" value="100"></meter><b id="foodNum">100</b></div><div class="meterline"><span>💧 Agua</span><meter id="waterMeter" min="0" max="100" value="100"></meter><b id="waterNum">100</b></div><div class="meterline"><span>✨ Evolución</span><meter id="xpMeter" min="0" max="100" value="0"></meter><b id="xpNum">0</b></div><div id="stage">Kaiju pequeño · Nivel 1</div><p id="survivalHint">Explora: los cristales verdes dan alimento y energía; los charcos azules dan agua.</p>';
$('c').before(survivalPanel);
let food=100,water=100,growth=0,growthLevel=0;
const growthNames=['Kaiju pequeño','Kaiju joven','Kaiju adulto','Kaiju titán'];
const foodNodes=[],waterNodes=[];
function makeFood(x,z){
 const g=new THREE.Group();
 const core=mesh(g,new THREE.OctahedronGeometry(.65,0),'#79f04b',0,1,0,.8,1.2,.8);
 const glow=new THREE.PointLight('#83ff4b',1.5,7);glow.position.y=1;g.add(glow);
 g.position.set(x,0,z);S.add(g);foodNodes.push({g,active:true,core});
}
function makeWater(x,z){
 const g=new THREE.Group();
 const pool=mesh(g,new THREE.CylinderGeometry(2.1,2.1,.08,24),'#32bce8',0,.06,0);
 pool.material.transparent=true;pool.material.opacity=.72;
 const edge=mesh(g,new THREE.TorusGeometry(2.1,.09,8,24),'#a5f4ff',0,.12,0);edge.rotation.x=Math.PI/2;
 g.position.set(x,0,z);S.add(g);waterNodes.push({g,active:true});
}
[[-12,-4],[12,9],[5,-16],[-22,13],[25,-8],[0,22],[31,15],[-30,-18]].forEach(p=>makeFood(p[0],p[1]));
[[-16,20],[18,-25],[32,2],[-32,4]].forEach(p=>makeWater(p[0],p[1]));
function setStage(){
 const next=growth<100?0:growth<250?1:growth<500?2:3;
 if(next!==growthLevel){
  growthLevel=next;
  const old=maxA;
  maxA=100+growthLevel*35;
  a=Math.min(maxA,a+(maxA-old));
  A.scale.setScalar(1+growthLevel*.18);
  say('¡Tu kaiju ha crecido! Ahora es '+growthNames[growthLevel]+'.');
  hud();
 }
 $('stage').textContent=growthNames[growthLevel]+' · Nivel '+(growthLevel+1);
 $('xpMeter').value=growthLevel===3?100:(growth-(growthLevel===0?0:growthLevel===1?100:250));
 $('xpMeter').max=growthLevel===0?100:growthLevel===1?150:growthLevel===2?250:100;
 $('xpNum').textContent=growthLevel===3?'MAX':Math.max(0,Math.round(growth));
}
function survivalHud(){
 $('foodMeter').value=food;$('foodNum').textContent=Math.round(food);
 $('waterMeter').value=water;$('waterNum').textContent=Math.round(water);
}
function collectNode(node,type){
 node.active=false;node.g.visible=false;
 if(type==='food'){
  food=Math.min(100,food+38);growth=Math.min(500,growth+35);
  say('¡Encontraste alimento y energía! Tu kaiju está creciendo.');
 }else{
  water=Math.min(100,water+45);
  say('¡Tu kaiju bebió agua fresca!');
 }
 setStage();survivalHud();
 setTimeout(()=>{node.g.visible=true;node.active=true},18000);
}
setInterval(()=>{
 if(over)return;
 food=Math.max(0,food-.22);water=Math.max(0,water-.32);
 if(food===0||water===0){
  a=Math.max(1,a-.7);hud();
  if(food===0&&water===0)say('Busca alimento y agua para recuperar fuerzas.');
  else if(food===0)say('Tienes hambre: busca cristales verdes.');
  else say('Tienes sed: busca un charco azul.');
 }
 const p=A.position;
 foodNodes.forEach(n=>{if(n.active&&Math.hypot(p.x-n.g.position.x,p.z-n.g.position.z)<2.4)collectNode(n,'food')});
 waterNodes.forEach(n=>{if(n.active&&Math.hypot(p.x-n.g.position.x,p.z-n.g.position.z)<3.2)collectNode(n,'water')});
 survivalHud();
},1000);
survivalHud();setStage();
