import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
const host=document.getElementById('horizon-scene'),canvas=document.getElementById('horizon-canvas');
if(host&&canvas&&window.WebGLRenderingContext){try{
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(38,host.clientWidth/host.clientHeight,.1,100);camera.position.z=9;
const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:devicePixelRatio<2,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.6));renderer.setSize(host.clientWidth,host.clientHeight,false);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;
const root=new THREE.Group();scene.add(root);scene.add(new THREE.AmbientLight(0xaab8d0,1.1));
const key=new THREE.PointLight(0xd6f5a0,35,25);key.position.set(4,4,5);scene.add(key);const blue=new THREE.PointLight(0x6e91ff,28,24);blue.position.set(-4,-2,3);scene.add(blue);
const chrome=new THREE.MeshPhysicalMaterial({color:0xbac4d1,metalness:.94,roughness:.18,clearcoat:1}),lime=new THREE.MeshPhysicalMaterial({color:0xcaf28d,metalness:.7,roughness:.2,emissive:0x253b12});
const knot=new THREE.Mesh(new THREE.TorusKnotGeometry(1.4,.3,220,28,2,5),chrome);root.add(knot);
const ring=new THREE.Mesh(new THREE.TorusGeometry(2.1,.018,12,180),lime);ring.rotation.set(.9,.3,.2);root.add(ring);
const ring2=new THREE.Mesh(new THREE.TorusGeometry(2.45,.012,10,180),chrome);ring2.rotation.set(.15,.9,.35);root.add(ring2);
const core=new THREE.Mesh(new THREE.IcosahedronGeometry(.62,2),new THREE.MeshPhysicalMaterial({color:0x202b3a,metalness:.9,roughness:.22}));root.add(core);
const nodes=new THREE.Group();root.add(nodes);for(let i=0;i<11;i++){const t=i/11*Math.PI*2,m=new THREE.Mesh(new THREE.SphereGeometry(.08,24,18),i%3===0?lime:chrome);m.position.set(Math.cos(t)*2.12,Math.sin(t)*1.35,Math.sin(t*2)*.35);nodes.add(m)}
const geo=new THREE.BufferGeometry(),n=520,p=new Float32Array(n*3);for(let i=0;i<n;i++){p[i*3]=(Math.random()-.5)*13;p[i*3+1]=(Math.random()-.5)*8;p[i*3+2]=(Math.random()-.5)*7}geo.setAttribute('position',new THREE.BufferAttribute(p,3));scene.add(new THREE.Points(geo,new THREE.PointsMaterial({color:0x9ba9bc,size:.013,transparent:true,opacity:.55})));
const pointer={x:0,y:0,tx:0,ty:0};host.addEventListener('pointermove',e=>{const r=host.getBoundingClientRect();pointer.tx=((e.clientX-r.left)/r.width-.5)*2;pointer.ty=((e.clientY-r.top)/r.height-.5)*2},{passive:true});
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;let raf=0,disposed=false,t=0,scroll=0;
function resize(){const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false)}
function onScroll(){const r=host.getBoundingClientRect();scroll=Math.max(0,Math.min(1,-r.top/Math.max(1,r.height)));root.scale.setScalar(1+scroll*.12);const copy=document.querySelector('.lusion-hero-content');if(copy){copy.style.transform='translate3d(0,'+(-scroll*55)+'px,0)';copy.style.opacity=String(1-scroll*.8)}}
window.addEventListener('resize',resize,{passive:true});window.addEventListener('scroll',onScroll,{passive:true});onScroll();
function draw(){if(disposed)return;pointer.x+=(pointer.tx-pointer.x)*.035;pointer.y+=(pointer.ty-pointer.y)*.035;if(!reduced){root.rotation.y=pointer.x*.2+Math.sin(t*.003)*.04;root.rotation.x=-pointer.y*.13;knot.rotation.z+=.0013;ring.rotation.z-=.0008;ring2.rotation.x+=.0005}renderer.render(scene,camera);t++;raf=requestAnimationFrame(draw)}draw();
if('IntersectionObserver'in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-in-view');io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.service-card').forEach(el=>io.observe(el))}
window.addEventListener('pagehide',()=>{disposed=true;cancelAnimationFrame(raf);renderer.dispose();geo.dispose();chrome.dispose();lime.dispose()},{once:true});
}catch(e){console.warn('11HOPES 3D scene unavailable; static hero retained.',e)}}