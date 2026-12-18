import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { SUPABASE_URL, SUPABASE_ANON_KEY, WHATSAPP_NUMBER, CONTACT_EMAIL } from './supabase-config.php';
const configured = /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(SUPABASE_URL) && !SUPABASE_URL.includes('YOUR_') && SUPABASE_ANON_KEY && !SUPABASE_ANON_KEY.includes('YOUR_');
const supabase = configured ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth:{ persistSession:true, autoRefreshToken:true, detectSessionInUrl:true } }) : null;
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const generalMessage="Hi, I'm contacting you from the 11HOPES website. I'd like to know more about your services.";
const wa=(message=generalMessage)=>`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
const setStatus=(el,msg,type='info')=>{if(!el)return;el.textContent=msg;el.dataset.state=type;el.hidden=false};
const esc=(v)=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const path=location.pathname;
// Defer non-critical images and let the browser decode them off the main interaction path.
$$('img').forEach((img,i)=>{if(!img.closest('.hero-v4')&&!img.classList.contains('hero-logo-3d'))img.loading='lazy';img.decoding='async'});
const isRoot=path.endsWith('/index.html')||path.endsWith('/');
const prefix=(path.includes('/pages/')||path.includes('/solutions/'))?'../':'';

// World clocks are static in index.html and updated by a standalone script, so they also work when opened locally.
$('#hopes-utility-bar')?.remove();

// Native bilingual UI dictionary. Content pages can opt into these stable keys with data-i18n.
const dictionary={en:{home:'Home',account:'Account',contact:'Contact',solutions:'Solutions',about:'About us',login:'Sign in',register:'Create account',send:'Send enquiry',email:'Email address',password:'Password',name:'Full name',whatsapp:'WhatsApp',language:'Language'},bn:{home:'হোম',account:'অ্যাকাউন্ট',contact:'যোগাযোগ',solutions:'সার্ভিসসমূহ',about:'আমাদের সম্পর্কে',login:'লগইন',register:'অ্যাকাউন্ট তৈরি করুন',send:'অনুসন্ধান পাঠান',email:'ইমেইল ঠিকানা',password:'পাসওয়ার্ড',name:'পূর্ণ নাম',whatsapp:'হোয়াটসঅ্যাপ',language:'ভাষা'}};
function safeStoredLanguage(){try{return localStorage.getItem('11hopes-language')||'en'}catch{return 'en'}}
function applyLanguage(lang){
 const chosen=lang==='bn'?'bn':'en',dict=dictionary[chosen];
 document.documentElement.lang=chosen;document.documentElement.dir='ltr';
 $$('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(dict[key])el.textContent=dict[key]});
 $$('[data-i18n-placeholder]').forEach(el=>{const key=el.dataset.i18nPlaceholder;if(dict[key])el.placeholder=dict[key]});
 const navWords={Home:'home',হোম:'home',Solutions:'solutions',সার্ভিসসমূহ:'solutions','About Us':'about','About 11HOPES':'about','আমাদের সম্পর্কে':'about',Contact:'contact',যোগাযোগ:'contact',Login:'login','Sign in':'login','লগইন':'login'};
 $$('.main-nav a,.main-nav button,.site-header nav a,.site-header nav button').forEach(el=>{
  if(!el.dataset.langOriginal)el.dataset.langOriginal=el.textContent.trim();
  const cleanLabel=(el.dataset.langOriginal||el.textContent).replace(/[⌄▾▼↗]/g,'').trim();
  const key=navWords[cleanLabel]||navWords[el.textContent.replace(/[⌄▾▼↗]/g,'').trim()];
  if(key&&dict[key])el.textContent=dict[key];
 });
 const switcher=$('.nav-language-switch');if(switcher){switcher.querySelectorAll('button').forEach(b=>{const active=b.dataset.lang===chosen;b.classList.toggle('is-active',active);b.setAttribute('aria-pressed',String(active))})}
 try{localStorage.setItem('11hopes-language',chosen)}catch{}
 document.dispatchEvent(new CustomEvent('11hopes:language',{detail:{lang:chosen}}));
}
function mountLanguageSwitch(){
 const host=$('.header-tools')||$('.site-header__in')||$('.site-header .container')||$('.header-inner');if(!host||$('.nav-language-switch',host))return;
 const group=document.createElement('div');group.className='nav-language-switch';group.setAttribute('role','group');group.setAttribute('aria-label','Choose website language');
 group.innerHTML='<button type="button" data-lang="bn" aria-label="বাংলা ভাষা">BAN</button><button type="button" data-lang="en" aria-label="English language">EN</button>';
 group.addEventListener('click',e=>{const b=e.target.closest('button[data-lang]');if(b)applyLanguage(b.dataset.lang)});
 host.appendChild(group);
}
mountLanguageSwitch();
const initialLanguage=safeStoredLanguage();applyLanguage(initialLanguage);

// All ordinary WhatsApp entry points use one concise general message. Inquiry forms have a separate payload below.
$$('a[href*="wa.me/"]').forEach(a=>{a.href=wa();a.target='_blank';a.rel='noopener noreferrer';a.dataset.whatsappKind='general'});

// Save enquiry first; only then open WhatsApp with a structured, form-specific summary.
const serviceLabels={'business-management-erp':'Business Management & ERP','customer-experience-crm':'Customer Experience & CRM','ecommerce-logistics':'E-commerce & Logistics','fintech-payment-solutions':'Fintech & Payment Solutions','web-app-development':'Web & App Development','software-product-development':'Software & Product Development','digital-marketing-growth':'Digital Marketing & Growth','marketing-automation-communication':'Marketing Automation & Communication','creative-media-production':'Creative & Media Production','ai-data-business-intelligence':'AI, Data & Business Intelligence','it-consulting-digital-transformation':'IT Consulting & Digital Transformation'};
const contactForm=$('[data-contact-form]');
if(contactForm){contactForm.addEventListener('submit',async e=>{
 e.preventDefault();const f=e.currentTarget,d=Object.fromEntries(new FormData(f));const status=$('[data-status]',f);
 if(d.website)return;if(!f.reportValidity())return;
 const payload={name:d.name.trim(),email:d.email.trim(),phone:d.phone||null,company:d.company||null,service:d.service||null,message:d.message.trim(),consent:!!f.consent?.checked,source_url:location.href,language:document.documentElement.lang||'en'};
 const btn=$('button[type="submit"]',f);if(btn){btn.disabled=true;btn.dataset.original=btn.textContent;btn.textContent='Saving enquiry…'}
 try{
  if(!supabase)throw new Error('CONFIG');
  const ref=crypto.randomUUID();const {error}=await supabase.from('inquiries').insert({id:ref,...payload});if(error)throw error;const msg=['11HOPES — NEW WEBSITE ENQUIRY',`Reference: ${ref}`,'',`Name: ${payload.name}`,`Email: ${payload.email}`,`Phone / WhatsApp: ${payload.phone||'Not provided'}`,`Company: ${payload.company||'Not provided'}`,`Service: ${serviceLabels[payload.service]||'Not specified'}`,'',`Project details: ${payload.message}`,'',`Submitted from: ${location.href}`].join('\n');
  setStatus(status,'Your enquiry has been saved. WhatsApp is opening with your complete message—please press Send there.','success');f.reset();location.href=wa(msg);
 }catch(err){console.error('Enquiry submission:',err);setStatus(status,err.message==='CONFIG'?'The enquiry database is not connected yet. Please use WhatsApp or email for now.':'We could not save your enquiry. Please try again or contact us directly.', 'error')}
 finally{if(btn){btn.disabled=false;btn.textContent=btn.dataset.original||'Send enquiry'}}
 });}

// Consultation request: database insert, followed by a dedicated WhatsApp message.
const booking=$('#booking-form');if(booking)booking.addEventListener('submit',async e=>{e.preventDefault();const f=e.currentTarget;if(!f.reportValidity())return;const d=Object.fromEntries(new FormData(f));const note=$('.form-note',f);try{if(!supabase)throw new Error('CONFIG');const payload={name:d.name,email:d.email,phone:null,company:null,service:null,message:`Consultation request: ${d.details}\nPreferred date: ${d.date}\nPreferred time: ${d.time} (Bangladesh time)`,consent:!!f.consent?.checked,source_url:location.href,language:document.documentElement.lang||'en'};const ref=crypto.randomUUID();const {error}=await supabase.from('inquiries').insert({id:ref,...payload});if(error)throw error;const msg=['11HOPES — CONSULTATION REQUEST',`Reference: ${ref}`,'',`Name: ${d.name}`,`Email: ${d.email}`,`Project: ${d.details}`,`Preferred meeting: ${d.date} at ${d.time} (Bangladesh time)`].join('\n');if(note)note.textContent='Request saved. WhatsApp is opening; please press Send to deliver the details.';location.href=wa(msg)}catch(err){console.error(err);if(note)note.textContent=err.message==='CONFIG'?'The enquiry database is not connected yet. Please email or WhatsApp us directly.':'We could not save this request. Please try again.'}});

// Auth page is progressively enhanced by Supabase. No credentials are accepted without a configured backend.
if(path.endsWith('/pages/login.html')){
 const status=$('#auth-status'),form=$('#account-form'),roleUser=$('#user-role'),roleDev=$('#dev-role'),sign=$('#signin-mode'),up=$('#signup-mode'),nameWrap=$('#name-wrap');let role=new URLSearchParams(location.search).get('role')==='developer'?'developer':'user',mode='signin';
 const render=()=>{roleUser?.setAttribute('aria-pressed',String(role==='user'));roleDev?.setAttribute('aria-pressed',String(role==='developer'));sign?.setAttribute('aria-pressed',String(mode==='signin'));up?.setAttribute('aria-pressed',String(mode==='signup'));if(nameWrap)nameWrap.hidden=mode!=='signup';const title=$('#auth-title');if(title)title.textContent=mode==='signup'?'Create your '+role+' account':'Welcome back';const submit=$('#submit-label');if(submit)submit.textContent=mode==='signup'?'Create account':'Sign in securely';const p=form?.elements.password;if(p)p.autocomplete=mode==='signup'?'new-password':'current-password';};
 roleUser?.addEventListener('click',()=>{role='user';render()});roleDev?.addEventListener('click',()=>{role='developer';render()});sign?.addEventListener('click',()=>{mode='signin';render()});up?.addEventListener('click',()=>{mode='signup';render()});render();
 const profile=$('#profile'),profileCopy=$('#profile-copy'),signout=$('#signout'),google=$('#google-login'),reset=$('#reset-password'),recovery=$('#recovery-form'),apply=$('#developer-apply-form'),adminPanel=$('#admin-panel');
 async function refreshSession(){if(!supabase){setStatus(status,'Account services are not connected yet. Complete the Supabase setup to activate secure sign-in.','warning');return}const {data:{session}}=await supabase.auth.getSession();if(!session){if(profile)profile.classList.remove('active');return}const {data:prof}=await supabase.from('profiles').select('*').eq('id',session.user.id).maybeSingle();if(profile){profile.classList.add('active');const pf=$('#profile-form');if(pf){for(const k of ['full_name','phone','company','bio'])if(pf.elements[k])pf.elements[k].value=prof?.[k]||''}profileCopy.innerHTML=`Signed in as <strong>${esc(session.user.email)}</strong><br>Account: ${esc(prof?.account_type||'user')} · Developer status: ${esc(prof?.developer_status||'not applied')}`;if(signout)signout.hidden=false}const devPanel=$('#developer-apply');if(devPanel)devPanel.classList.toggle('active',prof?.account_type!=='developer'&&prof?.developer_status!=='approved');if(new URLSearchParams(location.search).get('role')==='developer'&&prof?.developer_status!=='approved')setStatus(status,'Developer access is locked. Submit an application and wait for administrator approval.','warning');const admin=session.user.app_metadata?.role==='admin';if(adminPanel)adminPanel.hidden=!admin;}
 form?.addEventListener('submit',async e=>{e.preventDefault();if(!supabase){setStatus(status,'Supabase is not configured yet. Follow SETUP-GUIDE.md to connect the secure backend.','warning');return}const d=Object.fromEntries(new FormData(form));const btn=$('#submit-label');if(btn)btn.disabled=true;try{if(mode==='signup'){const {data,error}=await supabase.auth.signUp({email:d.email,password:d.password,options:{data:{full_name:d.name,requested_account_type:role},emailRedirectTo:location.origin+prefix+'pages/login.html'}});if(error)throw error;if(role==='developer'&&data.user){/* Developer applicants verify email, sign in, then submit the application from their profile. */}setStatus(status,'Registration received. Check your email to verify the address. Developer access remains locked until an administrator approves the application.','success')}else{const {error}=await supabase.auth.signInWithPassword({email:d.email,password:d.password});if(error)throw error;setStatus(status,'Signed in successfully. Loading your profile…','success');await refreshSession()}}catch(err){setStatus(status,err.message||'Authentication failed.','error')}finally{if(btn)btn.disabled=false}});
 google?.addEventListener('click',async()=>{if(!supabase){setStatus(status,'Connect Supabase and configure Google OAuth to enable Google Login.','warning');return}const {error}=await supabase.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+prefix+'pages/login.html'}});if(error)setStatus(status,error.message,'error')});
 reset?.addEventListener('click',async()=>{if(!supabase){setStatus(status,'Connect Supabase to enable password reset.','warning');return}const email=form?.elements.email?.value;if(!email){setStatus(status,'Enter your email address first.','warning');return}const {error}=await supabase.auth.resetPasswordForEmail(email,{redirectTo:location.origin+prefix+'pages/login.html?reset=1'});setStatus(status,error?.message||'Password reset email sent. Check your inbox. ',error?'error':'success')});
 if(new URLSearchParams(location.search).get('reset')==='1'&&recovery)recovery.hidden=false;recovery?.addEventListener('submit',async e=>{e.preventDefault();if(!supabase)return;const pwd=new FormData(recovery).get('new_password');const {error}=await supabase.auth.updateUser({password:pwd});setStatus(status,error?.message||'Password updated. You can now sign in.','success');if(!error)recovery.hidden=true});
 signout?.addEventListener('click',async()=>{await supabase?.auth.signOut();if(profile)profile.classList.remove('active');setStatus(status,'You have signed out.','success');if(signout)signout.hidden=true});
 const profileForm=$('#profile-form');profileForm?.addEventListener('submit',async e=>{e.preventDefault();if(!supabase)return;const {data:{user}}=await supabase.auth.getUser();if(!user)return;const d=Object.fromEntries(new FormData(profileForm));const {error}=await supabase.from('profiles').update({full_name:d.full_name,phone:d.phone,company:d.company,bio:d.bio}).eq('id',user.id);setStatus(status,error?.message||'Profile updated.','success');await refreshSession()});
 apply?.addEventListener('submit',async e=>{e.preventDefault();if(!supabase){setStatus(status,'Connect Supabase before submitting a developer application.','warning');return}const {data:{user}}=await supabase.auth.getUser();if(!user){setStatus(status,'Please create an account and sign in first.','warning');return}const d=Object.fromEntries(new FormData(apply));const {error}=await supabase.from('developer_applications').upsert({user_id:user.id,full_name:d.full_name||user.user_metadata?.full_name||'',email:user.email,portfolio_url:d.portfolio_url,skills:d.skills,application_status:'pending'},{onConflict:'user_id'});setStatus(status,error?.message||'Developer application submitted. Access is pending admin approval.','success')});
 $('#load-applications')?.addEventListener('click',async()=>{if(!supabase)return;const {data,error}=await supabase.from('developer_applications').select('id,user_id,full_name,email,portfolio_url,skills,application_status,created_at').eq('application_status','pending').order('created_at');const list=$('#application-list');if(error){setStatus(status,error.message,'error');return}list.innerHTML=(data||[]).map(x=>`<article class="application-row"><div><strong>${esc(x.full_name)}</strong><p>${esc(x.email)} · ${esc(x.skills||'')}</p><small>${esc(x.portfolio_url||'No portfolio URL')}</small></div><button type="button" data-review="approve" data-id="${esc(x.id)}" data-user="${esc(x.user_id)}">Approve</button><button type="button" data-review="reject" data-id="${esc(x.id)}" data-user="${esc(x.user_id)}">Reject</button></article>`).join('')||'<p>No pending applications.</p>'});
 $('#application-list')?.addEventListener('click',async e=>{const b=e.target.closest('[data-review]');if(!b||!supabase)return;const {data,error}=await supabase.rpc('review_developer_application',{p_application_id:b.dataset.id,p_decision:b.dataset.review});if(error)setStatus(status,error.message,'error');else{setStatus(status,`Application ${b.dataset.review}d.`, 'success');$('#load-applications')?.click()}});
 supabase?.auth.onAuthStateChange(()=>{setTimeout(refreshSession,0)});refreshSession();
}

// Shared WhatsApp button links injected on pages which only show a contact icon or label.
$$('[data-whatsapp]').forEach(a=>{a.href=wa();a.target='_blank';a.rel='noopener noreferrer'});
