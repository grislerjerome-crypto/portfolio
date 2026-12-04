'use strict';
/* Native portfolio title reveal: same glyph alphabet, 18 frames and 38ms cadence.
   Wrappers preserve line breaks, gradient styling and a stable accessible name. */
const GLY="ABCDEF0123456789@#%&*<>/\\";
const prefersReduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function glitchReveal(el){
  const text=el.textContent; const reduced=prefersReduced();
  if(reduced){el.classList.add("glitch");return;}
  el.classList.add("glitch");
  let frame=0;const total=18;
  const iv=setInterval(()=>{
    frame++;
    if(frame>=total||prefersReduced()){el.textContent=text;clearInterval(iv);return;}
    const keep=Math.floor(text.length*frame/total);
    let out="";for(let i=0;i<text.length;i++){out+= i<keep ? text[i] : (text[i]===" "?" ":GLY[(Math.random()*GLY.length)|0]);}
    el.textContent=out;
  },38);
}
async function setupSampleTitles(){
  await document.fonts.ready;
  document.querySelectorAll('h2:not(#dialog-title):not(#explorer-title)').forEach(el=>el.dataset.scramble='');
  const io=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){glitchReveal(entry.target.querySelector('.scramble-ink'));io.unobserve(entry.target);}
  }),{threshold:.4});
  document.querySelectorAll('[data-scramble]').forEach(el=>{
    const text=el.textContent;
    if(!el.hasAttribute('aria-hidden'))el.setAttribute('aria-label',text);
    el.classList.add('scramble-shell');
    el.innerHTML='<span class="scramble-reserve" aria-hidden="true">'+esc(text)+'</span><span class="scramble-ink" aria-hidden="true">'+esc(text)+'</span>';
    io.observe(el);
  });
}
setupSampleTitles();
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LIVE_STORES=[
{name:'Patches.co',domain:'patches.co',url:'https://www.patches.co/us/',image:'patches-co.png'},
{name:'Waldom EMEA',domain:'waldomemea.com',url:'https://www.waldomemea.com/en/',image:'waldom-emea.png'},
{name:'Beacon Lighting',domain:'beaconlighting.com.au',url:'https://www.beaconlighting.com.au/',image:'beacon-lighting.png'},
{name:'Skin by Brownlee & Co.',domain:'skinbybrownleeandco.com',url:'https://www.skinbybrownleeandco.com/',image:'../selected-media/skin-by-brownlee-co-online-store-v1.webp'},
{name:'Premium Trends Shop',domain:'premiumtrendsshop.store',url:'https://premiumtrendsshop.store/',image:'../selected-media/premium-trends-shop-online-store-v1.webp'},
{name:'PUR Golf',domain:'pur.golf',url:'https://pur.golf/',image:'../selected-media/pur-golf-online-store-v1.webp'},
{name:'Pembrook Apparel',domain:'pembrookapparel.com',url:'https://www.pembrookapparel.com/',image:'../selected-media/pembrook-apparel-online-store-v1.webp'},
{name:'Ashdene',domain:'ashdene.com.au',url:'https://ashdene.com.au/',image:'../selected-media/ashdene-online-store-v1.webp'},
{name:'Liberty O2',domain:'liberty-o2.com',url:'https://liberty-o2.com/',image:'../selected-media/liberty-o2-online-store-v1.webp'},
{name:'Lovevian',domain:'lovevian.com',url:'https://www.lovevian.com/',image:'../selected-media/lovevian-online-store-v1.webp'},
{name:'Naturezway',domain:'naturezway.com',url:'https://naturezway.com/',image:'../selected-media/naturezway-online-store-v1.webp'},
{name:'The Lighting Gallery',domain:'thelightinggallery.co.uk',url:'https://www.thelightinggallery.co.uk/',image:'../selected-media/the-lighting-gallery-online-store-v1.webp'},
{name:'Bondi Meal Prep',domain:'bondimealprep.com.au',url:'https://bondimealprep.com.au/',image:'bondi-meal-prep.png'},
{name:'SoleVana',domain:'getsolevana.com',url:'https://getsolevana.com/',image:'solevana.png'},
{name:'Mercedesz Lajos',domain:'mercedesz-lajos.myshopify.com',url:'https://mercedesz-lajos.myshopify.com/',image:'../selected-media/mercedesz-lajos-online-store-v1.webp'},
{name:'Stepwell',domain:'stepwellsocks.com',url:'https://www.stepwellsocks.com/',image:'stepwell-socks.png'},
{name:'Beautify Skincare',domain:'beautifyskincare.com.au',url:'https://www.beautifyskincare.com.au/',image:'beautify-skincare.png'},
{name:'Redeemed Pickleball',domain:'redeemedpickleball.com',url:'https://redeemedpickleball.com/',image:'redeemed-pickleball.png'},
{name:'Coalition LA',domain:'coalitionla.com',url:'https://coalitionla.com/',image:'../selected-media/coalition-la-workspace-v1.webp'},
{name:'HAOMA',domain:'haomaearth.com',url:'https://haomaearth.com/',image:'haoma-v1.webp'}
];
// Replace each empty image path and alt with your own sample when ready.
const SAMPLE_PLACEHOLDERS=[
  {key:'meta-ads',title:'Meta Ads',image:'',alt:''},
  {key:'google-ads',title:'Google Ads',image:'',alt:''},
  {key:'klaviyo',title:'Klaviyo',image:'',alt:''},
  {key:'live-chats-emails',title:'Live Chats/Emails',image:'',alt:''},
  {key:'ai-media-image-generation',title:'AI Media/Image Generation',image:'',alt:''},
  {key:'creatives',title:'Creatives',image:'',alt:''}
];
const placeholderGrid=document.createElement('div');
placeholderGrid.className='sample-placeholder-grid';
placeholderGrid.innerHTML=SAMPLE_PLACEHOLDERS.map(s=>'<section class="category-section sample-placeholder" data-category="'+s.key+'" aria-labelledby="sample-'+s.key+'"><div class="sample-placeholder-frame"'+(s.image?'':' role="img" aria-label="'+esc(s.title)+': sample pending"')+'>'+(s.image?'<img src="'+esc(s.image)+'" alt="'+esc(s.alt)+'" loading="lazy">':'<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="4" y="5" width="24" height="22" rx="3"/><circle cx="12" cy="12" r="2"/><path d="m5 24 8-8 5 5 4-4 6 6"/></svg>')+'</div><div class="sample-placeholder-copy"><h2 id="sample-'+s.key+'">'+esc(s.title)+'</h2>'+(s.image?'':'<p>Sample coming soon</p>')+'</div></section>').join('');
$('#library > [data-category="websites"]').before(placeholderGrid);
const ROLES=[
{title:'Meta Ads',tag:'CAMPAIGN CONCEPT',logo:'canva.svg',intro:'A clear offer, a focused audience and a testable creative brief.',rows:[['Offer','Everyday essentials'],['Creative test','Product vs. routine'],['Status','Proposed, not launched']],steps:[['Define the test','Compare a product-led still with a daily-routine short video. Keep offer and landing page consistent.'],['Structure the campaign','Use a sales objective only after purchase-event QA. Separate prospecting from consent-aware remarketing and exclude recent purchasers where appropriate.'],['Review before launch','Check rights to creative, destination consistency, budget approval, tracking consent and mobile landing-page quality.'],['Evaluate honestly','Review spend, purchases and attribution windows together. Treat low-volume differences as inconclusive, not proof of lift.']],deliverable:'Proposed brief: two creative angles, one offer, a landing-page checklist and a test log. No campaign spend or performance is claimed.',extra:'ads'},
{title:'Store Management',tag:'OPERATING CHECKLIST',logo:'shopify.svg',intro:'A daily opening routine that turns scattered checks into owned actions.',rows:[['Open','Payments & storefront'],['Prioritize','Orders & exceptions'],['Close','Owner + next review']],steps:[['Open the store','Check navigation, product availability, payment status and a test checkout in an approved test environment.'],['Triage the queue','Review unfulfilled orders, payment holds, low stock and unresolved support conversations.'],['Assign and record','Give each exception an owner, priority and next review time. Do not bypass fraud or payment holds.'],['Close the shift','Handoff unresolved items with evidence and dependencies. Report changes, not just activity.']],deliverable:'Sample handoff: DEMO-104, address incomplete, fulfillment on hold, support owner to confirm details through a verified customer channel before release.'},
{title:'Customer Support',tag:'RESPONSE WORKSPACE',logo:'zendesk.svg',intro:'One order question, adapted for calls, email and live chat.',rows:[['Channels','Call · email · chat'],['Tools','Zendesk / Shopify Inbox'],['Rule','Verify before promising']],steps:[['Acknowledge and verify','Confirm identity using the store’s approved process. Never request a full card number or password.'],['Investigate','Check the order record and carrier scan history. Separate confirmed facts from estimated dates.'],['Resolve or escalate','Explain the next action, agree a follow-up window and route exceptions to the right owner.'],['Document and follow up','Log the issue, action and next checkpoint. Close only after the outcome is confirmed.']],deliverable:'Generic response demonstration, not a connected helpdesk. Tool examples: Zendesk for tickets, Shopify Inbox for chat and an approved business phone tool for calls. No response-time achievement is asserted.',extra:'support'},
{title:'Product Listings',tag:'CATALOG SAMPLE',logo:'shopify.svg',intro:'A product record with useful copy, consistent variants and publish checks.',rows:[['Product','Everyday tote'],['SKU','DEMO-TOTE-SAND'],['Variants','Sand / Ink']],steps:[['Build the source record','Record product title, material, dimensions, supplier SKU and approved photography. Do not invent claims or certifications.'],['Write the listing','Everyday Tote: a roomy cotton carryall for daily essentials. Sample specifications: 38 × 42 cm, two handles, unlined.'],['Map variants','DEMO-TOTE-SAND and DEMO-TOTE-INK use unique SKUs and image associations. Verify inventory tracking and tax settings.'],['Preview before publishing','Check mobile copy, image alt text, search snippet, collection assignment and variant pricing. Save as draft until approved.']],deliverable:'Synthetic product record: title, two variant SKUs, approved-spec checklist, image alt text and draft publication status.'},
{title:'Inventory',tag:'REPLENISHMENT WORKFLOW',logo:'shopify.svg',intro:'Separate on-hand stock from what can actually be sold.',rows:[['On hand','24 units'],['Committed / safety','8 / 5 units'],['Sellable buffer','11 units']],steps:[['Reconcile quantities','Synthetic example: 24 on hand minus 8 committed minus 5 safety units leaves an 11-unit operating buffer. This is a planning buffer, not a replacement for Shopify inventory states.'],['Check demand and lead time','Compare the buffer with expected demand over supplier lead time. Verify inbound stock dates rather than assuming an open purchase order is available.'],['Request replenishment','Draft a purchase request with SKU, quantity, supplier, lead time and approver. Do not issue a purchase without authorization.'],['Receive and audit','Match received quantity and condition to the purchase order. Investigate discrepancies before adjusting the stock record.']],deliverable:'Sample alert: DEMO-TOTE-SAND requires a replenishment review. Proposed owner: inventory coordinator. Evidence: stock snapshot, demand estimate and supplier confirmation.'},
{title:'Order Fulfillment',tag:'RELEASE CHECKLIST',logo:'shopify.svg',intro:'Move an order from paid to dispatched without skipping the checks.',rows:[['DEMO-105','Paid / unfulfilled'],['Gate','Address + risk review'],['Closeout','Tracking + dispatch scan']],steps:[['Validate release','Confirm payment capture, address completeness, inventory availability and any fraud-review hold.'],['Pick and pack','Match SKU and quantity to the picking list. Record substitutions only after approval. Inspect and pack for the product type.'],['Dispatch','Choose an approved carrier service, verify the shipping label and attach tracking to the correct fulfillment.'],['Confirm the handoff','A label is not proof of dispatch. Check carrier acceptance and notify the customer with the confirmed tracking link.']],deliverable:'Sample release record: DEMO-105, two tote units, address verified, warehouse owner assigned, dispatch scan still required.'},
{title:'Returns/Refunds',tag:'POLICY DECISION PATH',logo:'shopify.svg',intro:'A fair, documented return path with approval before money moves.',rows:[['DEMO-R07','Wrong size'],['Assessment','Policy + condition'],['Refund','Approval required']],steps:[['Check eligibility','Verify the order, item, request date and published return policy. Statutory rights can override store policy.'],['Offer the approved route','Explain eligible exchange or return options and any authorized label process. Do not promise a refund before review.'],['Inspect receipt','Log received quantity and condition. Route damaged, missing or disputed items to the decision owner.'],['Process and reconcile','An authorized person approves the refund to the original payment method. Record the transaction reference and communicate the provider’s expected timing.']],deliverable:'Synthetic RMA: DEMO-R07, size issue, inspection pending, no refund processed. Store-specific policy and jurisdiction must be confirmed.'},
{title:'Email Lifecycle',tag:'CONSENT-AWARE FLOW',logo:'mailchimp.svg',intro:'A welcome journey with useful timing and explicit exit rules.',rows:[['Entry','Confirmed subscriber'],['Sequence','Welcome → discovery'],['Exit','Purchase / opt-out']],steps:[['Check permission','Enter only eligible subscribed contacts. Honor suppression, regional consent rules and email preferences.'],['Send the welcome','Introduce the brand and set expectations. Avoid sending a discount unless the offer is approved.'],['Wait and branch','After the agreed delay, check for a purchase and active consent. Exit buyers from prospect messaging; send product discovery only to eligible non-buyers.'],['Monitor and hand off','Review delivery failures and unsubscribes. Tag flow version and keep a human owner for exceptions.']],deliverable:'Proposed welcome sequence: sign-up → consent check → welcome → wait → purchase/suppression check → discovery or exit. Not a deployed campaign.'},
{title:'Analytics/Reporting',tag:'SYNTHETIC REPORT',logo:'shopify.svg',intro:'Make the calculation visible, then separate evidence from interpretation.',rows:[['Sessions','3,000'],['Orders','120'],['Order / session rate','4.00%']],steps:[['Validate the inputs','Use the same date range, store timezone and definition for sessions and orders. Remove test transactions from business reporting.'],['Calculate transparently','This synthetic sample divides 120 orders by 3,000 sessions and multiplies by 100. The result is 4.00%, an order/session ratio, not a verified Shopify conversion metric.'],['Investigate the context','Review source mix, device, refunds and tracking gaps before explaining a change. Correlation is not causation.'],['Hand off a decision','Include the question, calculation, limitation, recommended check and owner in the weekly report.']],deliverable:'Sample recommendation: inspect mobile product-page friction before changing traffic spend. This invented dataset is not a client result.',extra:'analytics'}
];
const SLIDES=[{title:'01 / Storefront',img:'assets/storefront.svg',alt:'Original Form and Field storefront illustration with tote product hero and collection cards',copy:'A quiet hero, a single shopping action and collection-first navigation. The product stays ahead of the promotion.',detail:'Design rationale: use a clear value proposition, one primary shopping action and a scannable collection hierarchy. For a Shopify implementation, build editable sections and verify theme keyboard access, contrast and mobile layout.'},{title:'02 / Collection',img:'assets/collection.svg',alt:'Original Form and Field collection illustration showing three tote colors and filter controls',copy:'Visible category context and a consistent product grid make browsing easier to compare.',detail:'Design rationale: consistent product ratios and visible filter labels support comparison. In a real theme, verify filter state, empty results, variant availability and focus after updates. The controls in this illustration are not a functioning store.'},{title:'03 / Product detail',img:'assets/product.svg',alt:'Original Form and Field product-page illustration with tote details and size choice',copy:'Keep materials, variants and delivery information close to the purchase decision.',detail:'Design rationale: show price, variant selection, product specifications and shipping policy together. Real implementation would verify unavailable variants, quantity limits and add-to-cart feedback. This is an original concept, not a Shopify screenshot or client build.'}];
const WEBSITES=[
{title:'THREADLAB',tag:'STARTER STOREFRONT',img:'starter-ecom-homepage.png',desc:'A simple product showcase and digital business profile.',links:[['Open storefront','https://threadlab.agentrome.site']]},
{title:'APPAREL LAB',tag:'PREMIUM ECOMMERCE',img:'apparel-lab-storefront.png',desc:'Storefront, customer area and admin dashboard experiences.',links:[['Storefront','https://apparel.agentrome.site/'],['Customer','https://apparel.agentrome.site/customer-login'],['Admin','https://apparel.agentrome.site/admin-login']]},
{title:'The Threshold',tag:'RENTAL FUNNEL',img:'airbnb-funnel-homepage.png',desc:'An immersive property journey with interactive rooms.',links:[['Explore the build','../airbnb/']]},
{title:'Limone Sanctuary',tag:'PRODUCT FUNNEL',img:'lemonjuice-funnel-homepage.png',desc:'Flavor discovery and a six bottle crate builder.',links:[['Explore the build','../lemonjuice/']]},
{title:'Lumen Grid',tag:'SOLAR FUNNEL',img:'solar-funnel-homepage.png',desc:'System discovery, savings context and a custom blueprint.',links:[['Explore the build','../solar/']]},
{title:'Villa Tala',tag:'HOSPITALITY FUNNEL',img:'villa-tala-funnel-homepage.png',desc:'An island stay journey with a custom reservation builder.',links:[['Explore the build','../villatala/']]},
{title:'DivineSpace CRM',tag:'CRM PRODUCT COLLECTION',img:'crm-portfolio-preview.png',desc:'Two existing interactive CRM demos for different stages of growth.',links:[['Overview','../crm/'],['Simple CRM','../crm/simple/'],['Enterprise CRM','../crm/complex/']]}
];
const LANES=[{id:'DEMO-S01',label:'Shipment tracking',title:'Inbound stock, in transit',status:'ETA confirmation needed',origin:'Supplier → warehouse',owner:'Logistics coordinator',steps:[['Verify the event','Read the latest carrier scan and timestamp. Distinguish a planned ETA from a confirmed appointment.'],['Coordinate receiving','Ask the warehouse to confirm unloading capacity and required documentation. Record the appointment owner.'],['Close with evidence','Match received units to the packing list. File receipt confirmation and flag any discrepancy.']],output:'Handoff record: latest scan, confirmed appointment, receiving contact and quantity check.'},{id:'DEMO-S02',label:'Delivery exception',title:'A stalled carrier handoff',status:'Exception open',origin:'Warehouse → customer',owner:'Carrier liaison',steps:[['Confirm the exception','Synthetic case: tracking has no acceptance scan after the expected pickup. Check warehouse dispatch evidence first.'],['Escalate with context','Send the carrier the shipment reference, pickup window and handoff evidence. Assign a response checkpoint without promising a delivery date.'],['Update and resolve','Tell support what is confirmed and what remains under investigation. Close after a valid scan, proof of delivery or an approved replacement decision.']],output:'Exception log: suspected missed pickup, carrier case owner, evidence link and next checkpoint.'},{id:'DEMO-S03',label:'Supplier coordination',title:'Partial purchase order',status:'Quantity variance',origin:'Supplier → receiving',owner:'Purchasing coordinator',steps:[['Reconcile the receipt','Synthetic PO-008 expects 100 units; receiving counts 92. Record the 8-unit shortfall with packing-list and condition evidence.'],['Ask for a decision','Request the supplier’s shipment reconciliation and proposed balance delivery or credit. Route the response to the purchasing approver.'],['Update the plan','Revise expected inbound stock only after confirmation. Reconcile the invoice against approved received quantities and agreed adjustments.']],output:'Supplier follow-up: PO-008, expected 100, received 92, balance 8, resolution pending approval.'}];
const dialog=$('#detail-dialog');let opener=null;
function openDetail(html){opener=document.activeElement;const bar=$('.dialog-bar');bar.querySelectorAll(':scope > :not(#dialog-close)').forEach(el=>el.remove());$('#dialog-content').innerHTML=html;const title=$('#gallery-title')||$('#dialog-title');if(title){bar.prepend(title);dialog.setAttribute('aria-labelledby',title.id);}dialog.showModal();document.body.classList.add('modal-open');$('#dialog-close').focus();}
function closeDetail(){dialog.close();}
// Keep sequential keyboard focus inside the detail even at its final control.
dialog.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const focusable=[...dialog.querySelectorAll('button:not([disabled]),a[href],select,input,summary,[tabindex="0"]')].filter(el=>el.getClientRects().length);const first=focusable[0],last=focusable[focusable.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}});
$('#dialog-close').addEventListener('click',closeDetail);dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');if(opener&&opener.isConnected)opener.focus();});dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDetail();}});
const stepsHTML=steps=>'<ol class="steps">'+steps.map(s=>'<li><strong>'+esc(s[0])+'</strong>'+esc(s[1])+'</li>').join('')+'</ol>';
// One timer; independent pause reasons prevent hover/focus races.
const STORE_INTERVAL=3000;
const storeShell=$('.live-store-showcase');
const storeMotion=matchMedia('(prefers-reduced-motion: reduce)');
let storeIndex=0,storeTimer=null,storeHovered=false,storeFocused=false,storeVisible=false;
let storeUserPaused=storeMotion.matches;
let storeAnimations=[];
$('#store-dots').innerHTML=LIVE_STORES.map((s,i)=>'<button type="button" data-store="'+i+'" aria-label="Show '+esc(s.name)+'" aria-pressed="'+(i===0)+'"></button>').join('');
function renderStore(){
  const s=LIVE_STORES[storeIndex];
  const count=String(storeIndex+1).padStart(2,'0')+' / '+String(LIVE_STORES.length).padStart(2,'0');
  $('#store-index').textContent=count;
  $('#store-counter').textContent=count;
  $('#store-title').textContent=s.name;
  $('#store-domain').textContent='Open website · '+s.domain;
  $('#store-domain').href=s.url;
  $('#store-image-link').href=s.url;
  $('#store-image-link').setAttribute('aria-label','Visit '+s.name+' (opens in a new tab)');
  $('#store-browser-label').textContent=s.domain;
  $('#store-image').src='assets/live-stores/'+s.image;
  $('#store-image').alt=s.name+(s.image.startsWith('../selected-media/')?' Online Store overview':' homepage screenshot');
  for(const [side,offset] of [['prev',-1],['next',1]]){
    const adjacent=LIVE_STORES[(storeIndex+offset+LIVE_STORES.length)%LIVE_STORES.length];
    $('#store-'+side+'-image').src='assets/live-stores/'+adjacent.image;
    $('#store-'+side+'-name').textContent=adjacent.name;
    $('#store-preview-'+side).setAttribute('aria-label',(offset<0?'Previous':'Next')+' store: '+adjacent.name);
  }
  document.querySelectorAll('[data-store]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===storeIndex)));
}
function scheduleStore(){
  clearTimeout(storeTimer);storeTimer=null;
  $('#store-pause').textContent=storeUserPaused?'Resume autoplay':'Pause autoplay';
  $('#store-pause').setAttribute('aria-pressed',String(storeUserPaused));
  if(storeUserPaused||storeHovered||storeFocused||!storeVisible||document.hidden||storeShell.closest('[hidden]'))return;
  storeTimer=setTimeout(()=>changeStore(1,false),STORE_INTERVAL);
}
function changeStore(delta,manual=true){
  storeAnimations.forEach(a=>a.cancel());storeAnimations=[];
  storeIndex=(storeIndex+delta+LIVE_STORES.length)%LIVE_STORES.length;
  renderStore();
  if(!storeMotion.matches){
    const direction=delta<0?-1:1;
    const card=$('#store-image-link');
    const resting=getComputedStyle(card).transform;
    storeAnimations.push(card.animate([
      {transform:'translateX('+direction*12+'%) translateZ(-180px) rotateY('+direction*-18+'deg) rotateZ('+direction*2+'deg)',opacity:.35},
      {transform:resting,opacity:1}
    ],{duration:650,easing:'cubic-bezier(.2,.75,.2,1)'}));
    for(const side of ['prev','next']){
      const preview=$('#store-preview-'+side);
      storeAnimations.push(preview.animate([{opacity:.2,filter:'brightness(.4)'},{opacity:1,filter:getComputedStyle(preview).filter}],{duration:700,easing:'ease-out'}));
    }
  }
  if(manual)$('#store-announcement').textContent=LIVE_STORES[storeIndex].name+', store '+(storeIndex+1)+' of '+LIVE_STORES.length;
  scheduleStore();
}
for(const side of ['prev','next'])for(const id of ['#store-'+side,'#store-preview-'+side])$(id).addEventListener('click',()=>changeStore(side==='prev'?-1:1));
document.querySelectorAll('[data-store]').forEach(b=>b.addEventListener('click',()=>changeStore(Number(b.dataset.store)-storeIndex)));
$('#store-pause').addEventListener('click',()=>{storeUserPaused=!storeUserPaused;scheduleStore();});
storeShell.addEventListener('keydown',e=>{
  const delta={ArrowLeft:-1,ArrowRight:1,Home:-storeIndex,End:LIVE_STORES.length-1-storeIndex}[e.key];
  if(delta===undefined||e.altKey||e.ctrlKey||e.metaKey)return;
  e.preventDefault();changeStore(delta);
});
storeShell.addEventListener('mouseenter',()=>{storeHovered=true;scheduleStore();});
storeShell.addEventListener('mouseleave',()=>{storeHovered=false;scheduleStore();});
storeShell.addEventListener('focusin',()=>{storeFocused=true;scheduleStore();});
storeShell.addEventListener('focusout',e=>{storeFocused=storeShell.contains(e.relatedTarget);scheduleStore();});
document.addEventListener('visibilitychange',scheduleStore);
storeMotion.addEventListener('change',e=>{if(e.matches){storeUserPaused=true;storeAnimations.forEach(a=>a.cancel());}scheduleStore();});
new IntersectionObserver(entries=>{storeVisible=entries[0].isIntersecting;scheduleStore();},{threshold:0}).observe(storeShell);
new MutationObserver(scheduleStore).observe(storeShell.closest('[data-category]'),{attributes:true,attributeFilter:['hidden']});
renderStore();scheduleStore();
$('#role-grid').innerHTML=ROLES.map((r,i)=>'<article class="role-card" data-role="'+esc(r.title)+'"><div class="role-top">'+(r.logo!=='mailchimp.svg'?'<img src="../assets/tool-logos/'+r.logo+'" alt="'+(r.logo==='zendesk.svg'?'Zendesk':r.logo==='canva.svg'?'Canva':'Shopify')+' logo" width="22" height="22" loading="lazy">':'<span>EMAIL</span>')+'</div><div class="role-body"><span class="badge">Sample data</span><h3>'+esc(r.title)+'</h3><p>'+esc(r.intro)+'</p><div class="role-artifact">'+r.rows.map(row=>'<div class="artifact-row"><span>'+esc(row[0])+'</span><b>'+esc(row[1])+'</b></div>').join('')+'</div><button class="text-link role-open" type="button" data-index="'+i+'">'+(r.extra==='support'?'Try the response demo':'Inspect the sample')+'</button></div></article>').join('');
const SUPPORT={email:'Subject: An update on your order\n\nHi there,\n\nThanks for reaching out. I understand you would like an update on your delivery. Once your order is verified, I will check the latest carrier information and explain the next step. If the scan history needs investigation, I will raise it with our fulfillment team and agree a follow-up time with you.\n\nThank you for your patience.',chat:'Hi! I can help check your delivery. Please use our secure order-verification process first. I will review the latest tracking update and explain what is confirmed. If we need the carrier to investigate, I will keep the ticket open and confirm the next update with you.',call:'Opening: Thanks for calling. I understand you are checking on a delivery.\nVerify: Follow the approved identity-check process.\nInvestigate: Ask permission to review the order and tracking.\nExplain: Share only confirmed information, not an unverified ETA.\nClose: Summarize the next action, owner and agreed follow-up window.'};
function openRole(index){const r=ROLES[index];let extra='';if(r.extra==='support')extra='<label for="support-channel">Choose a support channel</label><select id="support-channel"><option value="email">Email response</option><option value="chat">Live chat response</option><option value="call">Call guide</option></select><div class="support-reply" id="support-reply" aria-live="polite"></div>';if(r.extra==='ads')extra='<div class="deliverable"><strong>Proposed creative A / Product-led still</strong><p>Headline: Make room for your everyday.<br>Body: A simple carryall for your daily essentials. Explore the Form & Field collection.<br>CTA: Shop now.<br>Visual: original tote illustration with a clean product crop. Fictional brand, not a live ad.</p><img class="expanded-image" src="assets/ad-concept.svg" alt="Original proposed Form and Field tote ad creative, concept only"></div>';if(r.extra==='analytics')extra='<label for="report-dataset">Inspect a synthetic reporting period</label><select id="report-dataset"><option value="0">Sample A: 3,000 sessions / 120 orders</option><option value="1">Sample B: 2,500 sessions / 85 orders</option></select><div class="support-reply" id="report-result" aria-live="polite"></div>';openDetail('<span class="badge">Sample data</span><h2 id="dialog-title">'+esc(r.title)+'</h2><p>'+esc(r.intro)+'</p>'+extra+stepsHTML(r.steps)+'<div class="deliverable"><strong>Deliverable & boundary</strong><p>'+esc(r.deliverable)+'</p></div>');if(r.extra==='support'){const update=()=>$('#support-reply').textContent=SUPPORT[$('#support-channel').value];$('#support-channel').addEventListener('change',update);update();}if(r.extra==='analytics'){const update=()=>{const d=$('#report-dataset').value==='0'?[120,3000]:[85,2500];$('#report-result').textContent=d[0]+' orders ÷ '+d[1].toLocaleString()+' sessions × 100 = '+(d[0]/d[1]*100).toFixed(2)+'% order/session ratio. Synthetic data, not a measured client result.';};$('#report-dataset').addEventListener('change',update);update();}}
document.querySelectorAll('.role-open').forEach(b=>b.addEventListener('click',()=>openRole(Number(b.dataset.index))));
let slide=0;function renderSlide(){const s=SLIDES[slide];$('#design-image').src=s.img;$('#design-image').alt=s.alt;$('#slide-copy').innerHTML='<h4>'+esc(s.title)+'</h4>';$('#design-counter').textContent=String(slide+1).padStart(2,'0')+' / '+String(SLIDES.length).padStart(2,'0');}function moveSlide(d){slide=(slide+d+SLIDES.length)%SLIDES.length;renderSlide();}$('#design-prev').addEventListener('click',()=>moveSlide(-1));$('#design-next').addEventListener('click',()=>moveSlide(1));$('#design-stage').addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();moveSlide(e.key==='ArrowRight'?1:-1);}});$('#design-expand').addEventListener('click',()=>{const s=SLIDES[slide];openDetail('<span class="badge">Design concept</span><h2 id="dialog-title">Shopify Web Design: '+esc(s.title)+'</h2><img class="expanded-image" src="'+s.img+'" alt="'+esc(s.alt)+'"><p>'+esc(s.copy)+'</p><p>'+esc(s.detail)+'</p><div class="deliverable">Fictional Form & Field design concept, not a client store.</div>');});renderSlide();
$('#website-grid').innerHTML=WEBSITES.map(w=>'<article class="website-card"><a href="'+esc(w.links[0][1])+'" target="_blank" rel="noopener" aria-label="Open '+esc(w.title)+'"><img src="../'+w.img+'" alt="'+esc(w.title)+' existing portfolio website preview" loading="lazy" width="600" height="400"></a><div class="website-copy"><span class="badge">'+w.tag+'</span><h3>'+esc(w.title)+'</h3><p>'+esc(w.desc)+'</p>'+w.links.map(l=>'<a class="text-link" href="'+esc(l[1])+'" target="_blank" rel="noopener">'+esc(l[0])+'</a>').join('')+'</div></article>').join('');
$('#lane-buttons').innerHTML=LANES.map((l,i)=>'<button type="button" data-lane="'+i+'" aria-pressed="'+(i===0)+'">'+esc(l.label)+'</button>').join('');function renderLane(i){const l=LANES[i];document.querySelectorAll('[data-lane]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.lane)===i)));$('#shipment-detail').innerHTML='<div class="shipment-summary"><span class="badge">'+l.id+'</span><h4>'+l.title+'</h4><p>'+l.origin+'</p><dl><dt>Status</dt><dd>'+l.status+'</dd><dt>Owner</dt><dd>'+l.owner+'</dd></dl><details><summary>Workflow details</summary>'+stepsHTML(l.steps)+'<p>'+l.output+'</p></details></div>';}document.querySelectorAll('[data-lane]').forEach(b=>b.addEventListener('click',()=>renderLane(Number(b.dataset.lane))));renderLane(0);
document.querySelectorAll('#library > nav [data-filter]').forEach(b=>b.addEventListener('click',()=>{const key=b.dataset.filter;document.querySelectorAll('#library > nav [data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));document.querySelectorAll('.category-section[data-category]').forEach(s=>s.hidden=key!=='all'&&s.dataset.category!==key);placeholderGrid.hidden=![...placeholderGrid.children].some(s=>!s.hidden);$('#filter-status').textContent=key==='all'?'Showing all sample categories.':'Showing '+b.textContent+'.';}));
