import * as THREE from 'three';
const canvas=document.querySelector('#world');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x050907);scene.fog=new THREE.Fog(0x050907,16,42);
const camera=new THREE.PerspectiveCamera(43,innerWidth/innerHeight,.1,100);camera.position.set(0,3.2,14);camera.lookAt(0,2,0);
const group=new THREE.Group();scene.add(group);
const mat=(color,rough=.55,metal=0)=>new THREE.MeshStandardMaterial({color,roughness:rough,metalness:metal});
const black=mat(0x090e0b,.3,.35),wall=mat(0x111a14,.8),floor=mat(0x101712,.22,.45),lime=new THREE.MeshStandardMaterial({color:0x9cff00,emissive:0x74ff00,emissiveIntensity:2.2}),gold=new THREE.MeshStandardMaterial({color:0xffc45c,emissive:0xff9d22,emissiveIntensity:1.1}),screen= new THREE.MeshStandardMaterial({color:0x071b13,emissive:0x092d1a,emissiveIntensity:.7});
function box(w,h,d,material,x,y,z,parent=group){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
function glowbar(x,y,z,w,h=.035,d=.04){box(w,h,d,lime,x,y,z)}
scene.add(new THREE.HemisphereLight(0x9db7a2,0x121810,1.1));const key=new THREE.DirectionalLight(0xd8f5c8,3);key.position.set(-5,10,7);key.castShadow=true;scene.add(key);
const greenLight=new THREE.PointLight(0x8cff00,32,18);greenLight.position.set(0,4,0);scene.add(greenLight);const warm=new THREE.PointLight(0xffbd68,18,14);warm.position.set(5,3,1);scene.add(warm);
box(22,.25,18,floor,0,-.15,0);box(22,8,.3,wall,0,4,-7);box(.3,8,18,wall,-11,4,0);box(.3,8,18,wall,11,4,0);
for(let i=0;i<8;i++){glowbar(0,7.4,-6.7,20,.045,.06);}
// panoramic windows + night city
for(let i=0;i<5;i++){const x=3.3+i*1.48;box(1.38,5.8,.12,mat(0x07182b,.15,.5),x,4,-6.75);box(.045,6,.08,mat(0x536c76,.3,.5),x+.7,4,-6.6);for(let j=0;j<4;j++){box(.11,.07,.03,gold,x-.5+j*.3,2.2+j*.65,-6.58)}}
box(7.7,.12,.15,mat(0x536c76),6.1,7,-6.55);
// shelf wall
for(let y of [3.5,5.5]){box(6.8,.13,.7,black,-3.7,y,-5.8);glowbar(-3.7,y-.12,-5.35,6.8,.035,.06);for(let i=0;i<11;i++){const book=box(.18,.75+(i%3)*.16,.35,mat([0x293a2b,0x4a5646,0x171f1a][i%3]),-6.7+i*.58,y+.43,-5.8);book.rotation.z=(i%2?.05:-.04)}}
for(let i=0;i<4;i++){const plant=box(.08,.65,.08,mat(0x315b28),-6+i*.65,4.3,-5.5);plant.rotation.z=.4-i*.2}
const sign=box(1.3,1.8,.12,black,-.1,5,-5.8);glowbar(-.1,5.9,-5.68,1,.04,.03); 
// neon wall lettering as canvas texture
const c=document.createElement('canvas');c.width=256;c.height=256;const ctx=c.getContext('2d');ctx.fillStyle='#050a06';ctx.fillRect(0,0,256,256);ctx.shadowColor='#9cff00';ctx.shadowBlur=22;ctx.fillStyle='#b4ff36';ctx.font='italic bold 43px Georgia';ctx.textAlign='center';['Dream','Code','Create'].forEach((t,i)=>ctx.fillText(t,128,78+i*65));const tex=new THREE.CanvasTexture(c);const signMat=new THREE.MeshBasicMaterial({map:tex});const signMesh=box(1.65,1.65,.05,signMat,1.5,4.8,-5.55);
// desk
box(6.8,.22,2.2,black,-1.2,1.65,-1.5);box(6.3,.12,2,mat(0x202a22,.25,.4),-1.2,1.78,-1.5);glowbar(-1.2,1.48,-.38,6.3,.06,.05);for(let x of [-3.8,1.4])box(.25,1.5,1.7,black,x,.85,-1.5);
// monitors with code texture
function monitor(x,y,z,w=1.7){box(w,1.15,.12,black,x,y,z);box(w-.12,1.03,.035,screen,x,y,z+.08);for(let k=0;k<6;k++){const line=box(w*.55,.018,.012,mat(k%2?0x42c879:0x8cff43,.4),x-w*.35+(k%3)*.12,y+.35-k*.13,z+.11);line.position.x=x-w*.34+(k%3)*.1}box(.12,.48,.16,black,x,y-.8,z);box(.75,.08,.45,black,x,y-1.02,z)}
monitor(-2.6,3.15,-2.5,1.75);monitor(-.65,3.15,-2.5,1.75);monitor(1.3,3.15,-2.5,1.4);
// keyboard + mouse
box(1.5,.08,.55,black,-1.3,1.92,-.15);for(let i=0;i<4;i++)for(let j=0;j<12;j++)box(.075,.025,.07,mat(0x6d8c56),-1.95+j*.12,1.98,-.35+i*.11);
// PC tower
box(.75,1.5,.9,black,2.7,2.45,-2.1);for(let y of [2.05,2.45,2.85]){const ring=new THREE.Mesh(new THREE.TorusGeometry(.22,.035,8,32),lime);ring.position.set(2.7,y,-1.62);group.add(ring)}
// chair base and seat, back
const chair=new THREE.Group();chair.position.set(2.1,0,.65);group.add(chair);const cm=mat(0x080b0a,.28,.3);const seat=box(1.15,.22,1,cm,0,1.25,0,chair);const back=box(1.1,1.65,.22,cm,0,2.15,-.38,chair);back.rotation.x=-.08;box(.12,.8,.13,lime,-.48,2.1,-.25,chair);box(.12,.8,.13,lime,.48,2.1,-.25,chair);box(.25,.18,.25,cm,0,3.08,-.38,chair);box(.1,.85,.1,cm,0,.68,0,chair);for(let i=0;i<5;i++){const a=i*Math.PI*2/5;box(.75,.08,.12,cm,Math.cos(a)*.4,.2,Math.sin(a)*.4,chair)}
// sofa at right
box(3.8,.55,1.2,mat(0x171c18),6.8,.65,-.2);box(3.8,1.15,.35,mat(0x202720),6.8,1.25,-.75);for(let x of [5.3,6.8,8.3]){box(1.15,.55,.85,mat(0x2a332b),x,1.45,-.5);box(.12,.7,.85,black,x-.6,1.05,-.45)}
// plants pots and leaves
function plant(x,z,s=1){const pot= new THREE.Mesh(new THREE.CylinderGeometry(.32*s,.24*s,.65*s,24),mat(0x303c31,.25));pot.position.set(x,.33*s,z);group.add(pot);for(let i=0;i<8;i++){const leaf=new THREE.Mesh(new THREE.ConeGeometry(.12*s,.95*s,8),mat(0x376b28));leaf.position.set(x+Math.sin(i*2.4)*.3*s,.95*s,z+Math.cos(i*2.4)*.3*s);leaf.rotation.z=Math.sin(i*2.4)*.5;group.add(leaf)}}
plant(-8,1,1.4);plant(4,-3,1);plant(9,1,1.2);plant(-4,-4,.8);
// gold globe
const globe=new THREE.Mesh(new THREE.SphereGeometry(.55,32,24),new THREE.MeshStandardMaterial({color:0x9e8545,metalness:.85,roughness:.2,wireframe:true}));globe.position.set(-6,1.2,1);group.add(globe);const globeRing=new THREE.Mesh(new THREE.TorusGeometry(.7,.025,8,64),gold);globeRing.position.copy(globe.position);globeRing.rotation.x=.7;group.add(globeRing);
// rug
const rug=box(5,.035,4,mat(0x282b25,.95),2,.02,2); 

// Wall-mounted portrait LCD: uses Ibrahim's real GitHub profile avatar.
const portraitScreen = new THREE.Group();
portraitScreen.position.set(-8.45,4.45,-6.48);
group.add(portraitScreen);
const lcdFrame = new THREE.Mesh(new THREE.BoxGeometry(2.05,2.35,.18),black);
portraitScreen.add(lcdFrame);
const lcdFace = new THREE.Mesh(new THREE.PlaneGeometry(1.78,2.08),new THREE.MeshBasicMaterial({color:0x0b160d}));
lcdFace.position.z=.105;
portraitScreen.add(lcdFace);
const edgeMat = lime;
for (const [x,y,w,h] of [[0,1.14,2.08,.045],[0,-1.14,2.08,.045],[-1.02,0,.045,2.28],[1.02,0,.045,2.28]]) {
 const edge = new THREE.Mesh(new THREE.BoxGeometry(w,h,.055),edgeMat);
 edge.position.set(x,y,.13); portraitScreen.add(edge);
}
const avatarLoader = new THREE.TextureLoader();
avatarLoader.setCrossOrigin('anonymous');
avatarLoader.load('https://avatars.githubusercontent.com/u/355444230?v=4', texture => {
 texture.colorSpace = THREE.SRGBColorSpace;
 const avatarMaterial = new THREE.MeshBasicMaterial({map:texture});
 lcdFace.material.dispose(); lcdFace.material=avatarMaterial;
}, undefined, () => {
 // Keep a clean branded LCD if GitHub's avatar CDN is temporarily unavailable.
 const fallback=document.createElement('canvas');fallback.width=512;fallback.height=600;
 const c2=fallback.getContext('2d');c2.fillStyle='#071008';c2.fillRect(0,0,512,600);
 c2.strokeStyle='#9cff00';c2.lineWidth=12;c2.strokeRect(18,18,476,564);
 c2.fillStyle='#baff36';c2.font='bold 52px Arial';c2.textAlign='center';c2.fillText('IBRAHIM',256,300);
 const fallbackTexture=new THREE.CanvasTexture(fallback);
 lcdFace.material=new THREE.MeshBasicMaterial({map:fallbackTexture});
});

// interaction: mouse parallax + scroll camera travel
let targetX=0,targetY=0,scroll=0;window.addEventListener('pointermove',e=>{targetX=(e.clientX/innerWidth-.5)*.65;targetY=(e.clientY/innerHeight-.5)*.3});window.addEventListener('scroll',()=>{scroll=window.scrollY/Math.max(1,document.body.scrollHeight-innerHeight)});const clock=new THREE.Clock();
function animate(){requestAnimationFrame(animate);const t=clock.getElapsedTime();camera.position.x+=(targetX-camera.position.x*.025)*.025;camera.position.y+=(3.2+targetY+scroll*1.4-camera.position.y)*.025;camera.position.z+=(14-scroll*2.6-camera.position.z)*.025;camera.lookAt(Math.sin(t*.15)*.15,2+scroll*1.3,0);greenLight.intensity=30+Math.sin(t*1.8)*3;globe.rotation.y=t*.22;renderer.render(scene,camera)}animate();
window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,2))});
const menu=document.querySelector('.menu'),nav=document.querySelector('.topnav');menu.addEventListener('click',()=>nav.classList.toggle('open'));document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
