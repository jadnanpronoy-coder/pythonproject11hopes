(() => {
  const toggle=document.querySelector('.mobile-menu-toggle');
  const nav=document.querySelector('#primary-navigation');
  if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('is-open');toggle.setAttribute('aria-expanded',String(open));});nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('is-open');toggle.setAttribute('aria-expanded','false');}});}
  const intro=document.querySelector('#cinematic-intro');
  if(intro){const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;let seen=false;try{seen=sessionStorage.getItem('11hopes-intro-seen')==='1';}catch(_){}const finish=()=>{intro.classList.add('is-done');try{sessionStorage.setItem('11hopes-intro-seen','1');}catch(_){}};const skip=document.querySelector('#skip-intro');skip?.addEventListener('click',finish);if(reduced||seen){finish();}else{window.setTimeout(finish,2600);}}
  document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id&&id.length>1){const target=document.querySelector(id);if(target){e.preventDefault();target.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}}}));
  // Persist the selected language without relying on an external translation widget.
  document.querySelectorAll('.language-switch a').forEach(a=>a.addEventListener('click',()=>{try{localStorage.setItem('11hopes-language',a.lang==='bn'?'bn':'en');}catch(_){}}));
})();
