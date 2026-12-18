/* 11HOPES V4 interactions: accessible orbit, mega menu, 3D mark, scroll reveals */
(() => {
 "use strict";
 const services = [
{"n": "01", "title": "Business Management & ERP", "slug": "business-management-erp", "tag": "Run the business from one connected view", "desc": "Connect the operational backbone of your business: finance, people, inventory, purchasing and sales. Replace disconnected spreadsheets and repeated data entry with workflows and reporting shaped around the way your team actually works.", "items": ["ERP discovery, process mapping & implementation planning", "Finance, accounting and sales workflow integration", "Inventory, purchasing and supplier records", "HR, attendance, leave and approval workflows", "Business dashboards, roles, permissions and training"]},
{"n": "02", "title": "Customer Experience & CRM", "slug": "customer-experience-crm", "tag": "Make every customer interaction count", "desc": "Build a dependable view of every lead, customer conversation and support request. CRM workflows can connect acquisition, sales follow-up and after-sales service so teams know what happened and what needs attention next.", "items": ["CRM setup and customer database design", "Lead capture, assignment and sales pipeline", "Contact history, segmentation and follow-up tasks", "Support inbox, ticketing and service workflows", "Customer journey and team performance reporting"]},
{"n": "03", "title": "E-commerce & Logistics Solutions", "slug": "ecommerce-logistics", "tag": "Connect the order to the doorstep", "desc": "Bring storefronts, orders, stock, fulfilment, delivery and returns into a more coherent workflow. The right integration reduces the gap between what customers order online and what operations can actually fulfil.", "items": ["E-commerce storefront and catalogue workflows", "Order capture, status and inventory synchronisation", "Courier, shipping and fulfilment integrations", "Shipment tracking and customer notifications", "Returns, exchanges and post-purchase workflows"]},
{"n": "04", "title": "Fintech & Payment Solutions", "slug": "fintech-payment-solutions", "tag": "Make payment journeys fit your business", "desc": "Connect checkout and payment collection to the systems that manage orders and accounts. Integrations are scoped around the provider, country, settlement process and compliance requirements; 11HOPES is not a bank or licensed payment processor.", "items": ["Payment gateway discovery and integration", "Website and app checkout flows", "Payment status, refunds and transaction references", "Order, invoice and accounting reconciliation", "Provider webhooks, API integration and error handling"]},
{"n": "05", "title": "Web & App Development", "slug": "web-app-development", "tag": "Digital experiences built to work beautifully", "desc": "Create fast, accessible and responsive websites, portals and applications around real user needs. From information architecture and UI/UX to development, testing and handover, the focus stays on usability and maintainability.", "items": ["Corporate websites, landing pages and CMS builds", "E-commerce websites and customer portals", "Custom web applications and dashboards", "Mobile app development where appropriate", "UI/UX design, accessibility, SEO and maintenance"]},
{"n": "06", "title": "Software & Product Development", "slug": "software-product-development", "tag": "Turn complex workflows into useful software", "desc": "Build custom business tools, SaaS platforms and integrations when off-the-shelf products do not fit. Work moves from discovery and prioritisation through prototyping, iterative development, testing and release planning.", "items": ["Custom business software and internal tools", "SaaS platforms and multi-user applications", "API design and third-party integrations", "Admin panels, workflow tools and automation helpers", "Product discovery, prototyping, QA and deployment guidance"]},
{"n": "07", "title": "Digital Marketing & Growth", "slug": "digital-marketing-growth", "tag": "Turn attention into measurable action", "desc": "Plan connected marketing activity around the audience, offer and business objective. Campaigns can combine organic discovery, paid media, useful content, landing-page improvements and measurement rather than chasing vanity metrics.", "items": ["Digital strategy, audience and competitor research", "Search engine optimisation and local search foundations", "Google and Meta paid campaign management", "Social media content planning and publishing", "Landing pages, lead generation and campaign reporting"]},
{"n": "08", "title": "Marketing Automation & Communication", "slug": "marketing-automation-communication", "tag": "Follow up consistently, with permission", "desc": "Connect customer communication to useful business events: enquiries, orders, appointments and support updates. Messaging flows must respect customer preferences, platform policies, approved templates and applicable consent requirements.", "items": ["WhatsApp Business Platform integration planning", "Email and SMS notification workflows", "Lead routing, reminders and follow-up sequences", "Customer segmentation and lifecycle messaging", "Template approval, opt-in records and delivery reporting"]},
{"n": "09", "title": "Creative & Media Production", "slug": "creative-media-production", "tag": "Give your brand a clear visual voice", "desc": "Create consistent visual assets and video content for websites, products and campaigns. Work can span the brief, creative direction, design, production, editing and delivery in formats your team can use.", "items": ["Brand identity, visual systems and design guidelines", "Social media posts, stories and ad creatives", "Product photography direction and product visuals", "Promotional, explainer and short-form video production", "Motion graphics, editing and campaign content"]},
{"n": "10", "title": "AI, Data & Business Intelligence", "slug": "ai-data-business-intelligence", "tag": "Turn business data into decisions", "desc": "Bring scattered information into useful reports, dashboards and carefully scoped AI-assisted workflows. Start with the decision or repetitive task to improve, define trusted data sources and keep human review where it matters.", "items": ["Data audits, source mapping and KPI definitions", "Automated business reports and interactive dashboards", "Sales, stock, finance and operations analysis", "AI-assisted drafting, classification and summarisation", "Chatbots, workflow prototypes and forecasting support"]},
{"n": "11", "title": "IT Consulting & Digital Transformation", "slug": "it-consulting-digital-transformation", "tag": "Make technology decisions with a clear roadmap", "desc": "Assess the systems, risks and processes behind your technology stack, then prioritise improvements that can be delivered in manageable stages. Transformation includes people, process, integration and adoption—not just installing new tools.", "items": ["Technology and process audits", "Digital transformation roadmap and prioritisation", "System architecture, integration and cloud planning", "Security, access and operational risk reviews", "Vendor evaluation, rollout planning and team enablement"]}
 ];
 const $=(s,root=document)=>root.querySelector(s);
 const $$=(s,root=document)=>Array.from(root.querySelectorAll(s));
 const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;

 // Sticky header state
 const header=$(".v4-header");
 const onScroll=()=>header?.classList.toggle("scrolled",window.scrollY>20);
 window.addEventListener("scroll",onScroll,{passive:true}); onScroll();

 // Responsive menu and accessible mega menu
 const nav=$(".main-nav"), toggle=$(".mobile-toggle"), group=$("[data-mega]"), trigger=$(".nav-trigger");
 toggle?.addEventListener("click",()=>{
   const open=toggle.getAttribute("aria-expanded")!=="true";
   toggle.setAttribute("aria-expanded",String(open));
   toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");
   nav?.classList.toggle("open",open);
 });
 trigger?.addEventListener("click",()=>{
   const open=group.classList.toggle("open");
   trigger.setAttribute("aria-expanded",String(open));
 });
 document.addEventListener("click",e=>{
   if(group && !group.contains(e.target)){group.classList.remove("open");trigger?.setAttribute("aria-expanded","false");}
   if(nav?.classList.contains("open") && !nav.contains(e.target) && !toggle?.contains(e.target)){
     nav.classList.remove("open");toggle?.setAttribute("aria-expanded","false");
   }
 });
 document.addEventListener("keydown",e=>{
   if(e.key==="Escape"){
     group?.classList.remove("open");trigger?.setAttribute("aria-expanded","false");
     nav?.classList.remove("open");toggle?.setAttribute("aria-expanded","false");
   }
 });

 // U-shaped service orbit: hover/focus previews, click navigates to full page.
 const nodes=$$(".orbit-node"), detail=$("#orbit-detail");
 const renderService=(s)=>{
   if(!s||!detail)return;
   $("#detail-number").textContent=`${s.n} / 11`;
   $("#detail-tag").textContent=s.tag;
   $("#detail-title").textContent=s.title;
   $("#detail-desc").textContent=s.desc;
   const list=$("#detail-items");list.replaceChildren();
   s.items.forEach(item=>{const li=document.createElement("li");li.textContent=item;list.appendChild(li);});
   $("#detail-link").href=`solutions/${s.slug}.html`;
   nodes.forEach(node=>{
     const active=node.dataset.service===s.slug;
     node.setAttribute("aria-pressed",String(active));
   });
 };
 nodes.forEach(node=>{
   const get=()=>services.find(s=>s.slug===node.dataset.service);
   node.addEventListener("pointerenter",()=>renderService(get()));
   node.addEventListener("focus",()=>renderService(get()));
   node.addEventListener("click",()=>{
     const s=get(); if(!s)return;
     const card=document.getElementById(`service-${s.slug}`);
     if(card){
       card.scrollIntoView({behavior:reduced?"auto":"smooth",block:"center"});
       card.setAttribute("tabindex","-1");
       window.setTimeout(()=>card.focus({preventScroll:true}),reduced?0:450);
     }
   });
   node.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();const s=get();if(s)window.location.href=`solutions/${s.slug}.html`;}});
 });
 renderService(services[0]);

 // Interactive 3D official logo; motion is deliberately restrained.
 const stage=$("#logo-stage"), logo=$(".hero-logo-3d");
 if(stage&&logo&&!reduced){
   stage.addEventListener("pointermove",e=>{
     const r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
     logo.style.transform=`rotateX(${7-y*13}deg) rotateY(${-7+x*18}deg) translateZ(34px)`;
   });
   stage.addEventListener("pointerleave",()=>logo.style.transform="rotateX(7deg) rotateY(-7deg) translateZ(28px)");
 }

 // Scroll reveal with alternate directions.
 const reveals=$$(".reveal");
 if("IntersectionObserver" in window && !reduced){
   const observer=new IntersectionObserver(entries=>{
     entries.forEach(entry=>{
       if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target);}
     });
   },{threshold:.12,rootMargin:"0px 0px -45px 0px"});
   reveals.forEach(el=>observer.observe(el));
 }else{reveals.forEach(el=>el.classList.add("is-visible"));}

 // Soft card spotlight follows pointer without layout shifts.
 $$(".service-card").forEach(card=>{
   card.addEventListener("pointermove",e=>{
     const r=card.getBoundingClientRect();
     card.style.setProperty("--px",`${e.clientX-r.left}px`);
     card.style.setProperty("--py",`${e.clientY-r.top}px`);
   });
 });
})();
