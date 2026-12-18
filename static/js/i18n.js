(async()=>{
  if(!document.documentElement.lang.startsWith('bn'))return;
  try{
    const response=await fetch('/i18n/bn.json',{cache:'force-cache'});
    if(!response.ok)return;
    const dictionary=await response.json();
    const normalize=value=>String(value||'').replace(/\s+/g,' ').trim();
    const candidates=document.querySelectorAll('h1,h2,h3,h4,p,li,summary,a,button,label,small,strong,span');
    candidates.forEach(el=>{
      if(el.closest('.global-header,.inquiry-form,.language-switch,.cinematic-intro'))return;
      if(el.querySelector('img,svg,input,textarea,select'))return;
      const original=normalize(el.textContent);
      if(dictionary[original])el.textContent=dictionary[original];
    });
    document.querySelectorAll('[data-i18n]').forEach(el=>{const value=el.dataset.i18n;if(dictionary[value])el.textContent=dictionary[value];});
  }catch(error){console.warn('11HOPES language dictionary unavailable',error);}
})();
