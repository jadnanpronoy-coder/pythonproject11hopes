import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
const host=document.getElementById('horizon-scene'),canvas=document.getElementById('horizon-canvas');
if(host&&canvas&&window.WebGLRenderingContext){try{
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(38,1,.1,100);camera.position.z=9;
const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:(devicePixelRatio||1)<2,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.6));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;
const root=new THREE.Group();scene.add(root);scene.add(new THREE.AmbientLight(0xdce5f2,1.2));
const key=new THREE.PointLight(0xffffff,34,25);key.position.set(4,4,5);scene.add(key);
const blue=new THREE.PointLight(0x8ba8ff,20,24);blue.position.set(-4,-2,3);scene.add(blue);
const chrome=new THREE.MeshPhysicalMaterial({color:0xe5e9ef,metalness:.9,roughness:.2,clearcoat:1});
const white=new THREE.MeshPhysicalMaterial({color:0xffffff,metalness:.42,roughness:.22,emissive:0x252525,emissiveIntensity:.12});
const knot=new THREE.Mesh(new THREE.TorusKnotGeometry(1.4,.3,220,28,2,5),chrome);root.add(knot);
const ring=new THREE.Mesh(new THREE.TorusGeometry(2.1,.018,12,180),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.9}));ring.rotation.set(.9,.3,.2);root.add(ring);
const ring2=new THREE.Mesh(new THREE.TorusGeometry(2.45,.012,10,180),new THREE.MeshBasicMaterial({color:0xdce5f2,transparent:true,opacity:.72}));ring2.rotation.set(.15,.9,.35);root.add(ring2);
root.add(new THREE.Mesh(new THREE.IcosahedronGeometry(.62,2),white));
const nodes=new THREE.Group();root.add(nodes);for(let i=0;i<11;i++){const a=i/11*Math.PI*2,n=new THREE.Mesh(new THREE.SphereGeometry(.08,24,18),white);n.position.set(Math.cos(a)*2.12,Math.sin(a)*1.35,Math.sin(a*2)*.35);nodes.add(n)}
const geo=new THREE.BufferGeometry(),count=520,pos=new Float32Array(count*3);for(let i=0;i<count;i++){pos[i*3]=(Math.random()-.5)*13;pos[i*3+1]=(Math.random()-.5)*8;pos[i*3+2]=(Math.random()-.5)*7}geo.setAttribute('position',new THREE.BufferAttribute(pos,3));scene.add(new THREE.Points(geo,new THREE.PointsMaterial({color:0xdce5f2,size:.013,transparent:true,opacity:.58})));
const pointers=new Map();let twist=null,pinch=null,idle=true,disposed=false,raf=0,scroll=0;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),angle=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x);
function resize(){const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false)}
function updateScroll(){const r=host.getBoundingClientRect();scroll=clamp(-r.top/Math.max(1,r.height),0,1);root.scale.setScalar(1+scroll*.12);const c=document.querySelector('.lusion-hero-content');if(c){c.style.transform='translate3d(0,'+(-scroll*55)+'px,0)';c.style.opacity=String(1-scroll*.8)}}
function down(e){if(e.pointerType==='mouse'&&e.button!==0)return;host.setPointerCapture?.(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});idle=false;if(pointers.size===2){const [a,b]=[...pointers.values()];twist=angle(a,b);pinch=dist(a,b)}}
function move(e){if(!pointers.has(e.pointerId))return;const old=pointers.get(e.pointerId),next={x:e.clientX,y:e.clientY},dx=next.x-old.x,dy=next.y-old.y;pointers.set(e.pointerId,next);if(pointers.size>=2){const [a,b]=[...pointers.values()],ang=angle(a,b),d=dist(a,b);if(twist!==null){let delta=ang-twist;if(delta>Math.PI)delta-=Math.PI*2;if(delta< -Math.PI)delta+=Math.PI*2;root.rotation.z+=delta}if(pinch!==null)camera.position.z=clamp(camera.position.z+(pinch-d)*.012,5.5,13);twist=ang;pinch=d;return}if(e.shiftKey)root.rotation.z+=dx*.009;else{root.rotation.y+=dx*.009;root.rotation.x+=dy*.009}}
function up(e){pointers.delete(e.pointerId);if(host.hasPointerCapture?.(e.pointerId))host.releasePointerCapture(e.pointerId);if(pointers.size<2){twist=null;pinch=null}if(!pointers.size)idle=true}
function reset(){root.rotation.set(0,0,0);camera.position.z=9}
function wheel(e){if(!e.ctrlKey)camera.position.z=clamp(camera.position.z+Math.sign(e.deltaY)*.28,5.5,13)}
host.addEventListener('pointerdown',down);host.addEventListener('pointermove',move);host.addEventListener('pointerup',up);host.addEventListener('pointercancel',up);host.addEventListener('lostpointercapture',up);host.addEventListener('wheel',wheel,{passive:true});host.addEventListener('dblclick',reset);
document.getElementById('horizon-reset')?.addEventListener('click',reset);
canvas.addEventListener('keydown',e=>{const s=e.shiftKey ? 0.12 : 0.08;if(e.key==='ArrowLeft')root.rotation.y-=s;else if(e.key==='ArrowRight')root.rotation.y+=s;else if(e.key==='ArrowUp')root.rotation.x-=s;else if(e.key==='ArrowDown')root.rotation.x+=s;else if(e.key.toLowerCase()==='z')root.rotation.z+=s;else if(e.key.toLowerCase()==='r')reset();else return;e.preventDefault()});
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;window.addEventListener('resize',resize,{passive:true});window.addEventListener('scroll',updateScroll,{passive:true});resize();updateScroll();
function draw(){if(disposed)return;if(!reduced&&idle){root.rotation.y+=.00045;knot.rotation.z+=.0007}renderer.render(scene,camera);raf=requestAnimationFrame(draw)}draw();
if('IntersectionObserver'in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-in-view');io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.service-card').forEach(el=>io.observe(el))}
window.addEventListener('pagehide',()=>{disposed=true;cancelAnimationFrame(raf);renderer.dispose();geo.dispose();chrome.dispose();white.dispose()},{once:true});
}catch(e){console.warn('11HOPES 3D scene unavailable; static hero retained.',e)}}