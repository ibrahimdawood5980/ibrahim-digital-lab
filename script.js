import * as THREE from 'three';
const canvas=document.querySelector('#world');
const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
renderer.setSize(innerWidth,innerHeight);
renderer.setClearColor(0x000000,0);
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(42,innerWidth/innerHeight,.1,100);
camera.position.z=12;
const count=95,positions=new Float32Array(count*3),sizes=new Float32Array(count);
for(let i=0;i<count;i++){positions[i*3]=(Math.random()-.5)*20;positions[i*3+1]=(Math.random()-.5)*12;positions[i*3+2]=(Math.random()-.5)*8;sizes[i]=Math.random()*.035+.012;}
const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.BufferAttribute(positions,3));
const material=new THREE.PointsMaterial({color:0xb4ff39,size:.045,transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false});
const dust=new THREE.Points(geometry,material);scene.add(dust);
const glow=new THREE.PointLight(0x9cff00,2.4,30);glow.position.set(0,1,4);scene.add(glow);
let tx=0,ty=0,sx=0,sy=0,scroll=0;
addEventListener('pointermove',e=>{tx=(e.clientX/innerWidth-.5)*.22;ty=(e.clientY/innerHeight-.5)*-.14;},{passive:true});
addEventListener('scroll',()=>{scroll=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight);},{passive:true});
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
document.querySelector('.menu')?.addEventListener('click',()=>document.querySelector('.topnav')?.classList.toggle('open'));
document.querySelectorAll('.topnav a,.rail a').forEach(a=>a.addEventListener('click',()=>document.querySelector('.topnav')?.classList.remove('open')));
const clock=new THREE.Clock();
function animate(){requestAnimationFrame(animate);const t=clock.getElapsedTime();sx+=(tx-sx)*.035;sy+=(ty-sy)*.035;camera.position.x=sx;camera.position.y=sy-scroll*.18;camera.lookAt(sx*.25,sy*.2,0);dust.rotation.y=t*.012;dust.rotation.x=Math.sin(t*.12)*.025;glow.intensity=2.1+Math.sin(t*.8)*.35;renderer.render(scene,camera);}
animate();
const sections=[...document.querySelectorAll('main section')],links=[...document.querySelectorAll('.topnav a,.rail>a')];
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle('selected',a.getAttribute('href')==='#'+e.target.id));links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id));}}),{threshold:.45});
sections.forEach(s=>observer.observe(s));
