'use strict';
(() => {
  const library=document.querySelector('#library');
  document.querySelector('.role-card[data-role="Meta Ads"]')?.remove();
  const groups={graphics:PORTFOLIO_MEDIA.filter(x=>x.category==='creatives'&&x.type==='image'),videos:PORTFOLIO_MEDIA.filter(x=>x.type==='video'),ads:PORTFOLIO_MEDIA.filter(x=>x.category==='meta-ads'),workspaces:PORTFOLIO_MEDIA.filter(x=>x.category==='commerce')};
  const categories=[
    {key:'stores',title:'Supported E-commerce Stores',count:LIVE_STORES.length},
    {key:'websites',title:'Websites & Funnels',count:WEBSITES.length},
    {key:'workspaces',title:'Online store workspaces',items:groups.workspaces},
    {key:'graphics',title:'Social graphics',items:groups.graphics},
    {key:'videos',title:'Product videos',items:groups.videos},
    {key:'ads',title:'Meta ads',items:groups.ads},
    {key:'automation',title:'Automations',count:PROJECTS.length},
    {key:'google-ads',title:'Google Ads & Merchant Center',items:PORTFOLIO_MEDIA.filter(x=>x.category==='google-ads')},
    {key:'klaviyo',title:'Klaviyo',items:PORTFOLIO_MEDIA.filter(x=>x.category==='klaviyo')},
    {key:'reporting',title:'Reporting',items:PORTFOLIO_MEDIA.filter(x=>x.category==='reporting')},
    {key:'listings',title:'Product listings',items:PORTFOLIO_MEDIA.filter(x=>x.category==='listings')},
    {key:'inventory',title:'Inventory',items:PORTFOLIO_MEDIA.filter(x=>x.category==='inventory')},
    {key:'fulfillment',title:'Order fulfillment',count:1,role:5},
    {key:'support',title:'Customer support',count:1,role:2},
    {key:'returns',title:'Returns/refunds',count:1,role:6},
    {key:'management',title:'Store management',count:1,role:1},
    {key:'design',title:'Shopify design',items:PORTFOLIO_MEDIA.filter(x=>x.category==='design')},
    {key:'logistics',title:'Logistics',count:LANES.length}
  ];
  const nav=library.querySelector('.filters');
  nav.className='explorer-nav';nav.setAttribute('aria-label','Project categories');
  nav.innerHTML='<span class="explorer-label">EXPLORE WORK</span>'+categories.filter(c=>c.key!=='stores').map(c=>'<button type="button" data-explore="'+c.key+'" aria-pressed="false" aria-controls="explorer-content"><span>'+esc(c.title)+'</span><span class="category-count">'+(c.items?c.items.length+(c.role!==undefined?1:0):c.count)+'</span></button>').join('');
  const selectWrap=document.createElement('div');selectWrap.className='explorer-select';
  selectWrap.innerHTML='<label for="category-select">Explore work</label><select id="category-select">'+categories.map(c=>'<option value="'+c.key+'">'+esc(c.title)+' ('+(c.items?c.items.length+(c.role!==undefined?1:0):c.count)+')</option>').join('')+'</select>';
  nav.before(selectWrap);
  const channel=document.createElement('div');channel.className='store-channel';
  channel.innerHTML='<button type="button" data-explore="stores" aria-pressed="false" aria-controls="explorer-content">Supported E-commerce Stores <span class="category-count">'+LIVE_STORES.length+'</span></button>';
  library.prepend(channel);
  channel.querySelector('button').onclick=()=>selectCategory('stores');
  const panel=document.createElement('div');panel.id='explorer-content';
  const header=document.createElement('div');header.className='explorer-heading';header.innerHTML='<h2 id="explorer-title"></h2><span id="explorer-count"></span>';
  panel.append(header);
  const original=[...library.querySelectorAll('.category-section[data-category]')];
  original.forEach(s=>panel.append(s));
  library.querySelector('.sample-placeholder-grid').remove();
  const media=document.createElement('section');media.className='explorer-media';panel.insertBefore(media,original[0]);library.append(panel);
  let collection=[],active=0,current='stores',page=0;
  const pageSize=6;
  function sampleDescription(x,compact=false){
    if(x.batch==='supplied13')return '<span class="sample-description">'+esc(x.description)+'</span>';
    if(compact && x.description)return '<span class="sample-metadata"><strong>'+esc(x.client)+'</strong><span class="sample-status">'+esc(x.status)+'</span></span><span class="sample-description">'+esc(x.description)+'</span><span class="sample-provenance">View screenshot and details</span>';
    if(!x.description)return x.category==='meta-ads'?'<span class="sample-description">'+(String(x.id).startsWith('odda-draft')?'Archived ODDA draft preview. Not evidence of published delivery or results.':'Archived advertising creative. Campaign dates and performance are not supplied.')+'</span>':'';
    return '<span class="sample-metadata">'+[['Client',x.client],['Date',x.date],['Tool',x.tool],['Status',x.status]].map(([label,value])=>'<span><strong>'+label+':</strong> '+esc(value)+'</span>').join('')+'</span><span class="sample-description">'+esc(x.description)+'</span><span class="sample-fact"><strong>Key detail:</strong> '+esc(x.detail)+'</span><span class="sample-provenance">'+esc(x.provenance)+'</span>';
  }
  function stopVideo(){dialog.querySelectorAll('video').forEach(v=>v.pause());}
  function renderMedia(){
    stopVideo();const x=collection[active];
    document.querySelector('#gallery-title').textContent=x.title;
    document.querySelector('#gallery-description').innerHTML=sampleDescription(x);
    const stage=document.querySelector('#gallery-stage');
    stage.innerHTML=x.type==='video'?'<video class="media-full" controls playsinline preload="none" poster="'+esc(x.poster)+'" aria-label="'+esc(x.title)+'"><source src="'+esc(x.derivative)+'" type="video/mp4"></video>':'<img class="media-full" src="'+esc(x.derivative)+'" alt="'+esc(x.title)+'">';
    const element=stage.querySelector('.media-full');
    const fit=()=>{
      if(!element.isConnected)return;
      const width=element.naturalWidth||element.videoWidth||x.width||640;
      const height=element.naturalHeight||element.videoHeight||x.height||640;
      const ratio=width/height, mobile=innerWidth<=700, gutter=mobile?56:72, chrome=mobile?16:24;
      // Small square originals may be moderately enlarged; no new detail is implied.
      const square=ratio>=.85&&ratio<=1.18;
      const ceiling=square?Math.min(640,width*2.5):width;
      const availableHeight=Math.max(100,innerHeight-(x.description?(x.batch==='supplied13'?280:350):190));
      const paintedWidth=Math.min(ceiling,innerWidth-(mobile?8:24)-gutter-chrome,availableHeight*ratio,1540-gutter-chrome);
      dialog.style.setProperty('--media-dialog-width',Math.max(x.description?Math.min(x.batch==='supplied13'?(ratio<.85?460:640):860,innerWidth-24):0,paintedWidth+gutter+chrome)+'px');
      stage.style.height=(paintedWidth/ratio)+'px';
      dialog.dataset.mediaShape=square?'square':ratio<.85?'portrait':'wide';
    };
    element.addEventListener(x.type==='video'?'loadedmetadata':'load',fit,{once:true});
    fit();
    dialog._fitMedia=fit;
    document.querySelectorAll('[data-gallery-index]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)));
    const thumb=document.querySelector('[data-gallery-index="'+active+'"]');
    thumb.parentElement.scrollLeft=thumb.offsetLeft-thumb.parentElement.offsetLeft-thumb.parentElement.clientWidth/2+thumb.clientWidth/2;
  }
  function moveMedia(delta){active=(active+delta+collection.length)%collection.length;renderMedia();}
  function openGallery(items,index=0){
    collection=items;active=index;
    openDetail('<div class="media-detail '+(items===groups.graphics?'media-graphics':'')+'"><h2 id="dialog-title" class="sr-only">Sample gallery</h2><h3 id="gallery-title" aria-live="polite"></h3><div class="gallery-viewport"><div id="gallery-stage"></div><div class="media-lightbox-controls"><button type="button" id="media-prev" aria-label="Previous sample">←</button><button type="button" id="media-next" aria-label="Next sample">→</button></div></div><div id="gallery-description" class="gallery-description" aria-live="polite"></div><div class="gallery-thumbnails" aria-label="Choose sample">'+items.map((x,i)=>'<button type="button" data-gallery-index="'+i+'" aria-label="'+esc(x.title)+'" aria-pressed="false"><img src="'+esc(x.poster||x.derivative)+'" alt="" loading="lazy"></button>').join('')+'</div></div>');
    document.querySelector('#media-prev').onclick=()=>moveMedia(-1);
    document.querySelector('#media-next').onclick=()=>moveMedia(1);
    document.querySelectorAll('[data-gallery-index]').forEach(b=>b.onclick=()=>{active=Number(b.dataset.galleryIndex);renderMedia();});renderMedia();
  }
  dialog.addEventListener('close',()=>{stopVideo();dialog._fitMedia=null;});
  window.addEventListener('resize',()=>{if(dialog.open&&dialog._fitMedia)dialog._fitMedia();});
  dialog.addEventListener('keydown',e=>{if(!dialog.querySelector('.media-detail')||e.target.tagName==='VIDEO'||!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();moveMedia(e.key==='ArrowRight'?1:-1);});
  function renderPage(){
    const c=categories.find(c=>c.key===current),items=c.items;
    media.innerHTML='<div class="sample-grid">'+items.slice(page*pageSize,(page+1)*pageSize).map((x,i)=>'<article class="sample-card"><button type="button" class="sample-open" data-media-index="'+(page*pageSize+i)+'" aria-label="View '+esc(x.title)+'"><span class="sample-preview"><img src="'+esc(x.poster||x.derivative)+'" alt="" loading="lazy"></span><span class="sample-title">'+esc(x.title)+'</span>'+sampleDescription(x,true)+'</button></article>').join('')+'</div>'+(items.length>pageSize?'<div class="explorer-pagination"><button type="button" data-page="-1" '+(page===0?'disabled':'')+'>Previous</button><span aria-live="polite">'+(page*pageSize+1)+' to '+Math.min((page+1)*pageSize,items.length)+' of '+items.length+'</span><button type="button" data-page="1" '+((page+1)*pageSize>=items.length?'disabled':'')+'>Next</button></div>':'');
    media.querySelectorAll('img').forEach(img=>{const fit=()=>{img.style.width='min(100%, '+img.naturalWidth+'px)';img.style.maxHeight=Math.min(img.naturalHeight,180)+'px';if(items[0]?.batch==='supplied13')img.style.maxHeight='100%';};img.onload=fit;if(img.complete)fit();});
    media.querySelectorAll('[data-media-index]').forEach(b=>b.onclick=()=>openGallery(items,Number(b.dataset.mediaIndex)));
    media.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>{page+=Number(b.dataset.page);const direction=b.dataset.page;renderPage();const next=media.querySelector('[data-page="'+direction+'"]');(next.disabled?media.querySelector('[data-page]:not([disabled])'):next).focus({preventScroll:true});});
  }
  function selectCategory(key){
    current=key;page=0;const c=categories.find(c=>c.key===key);
    library.querySelectorAll('[data-explore]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.explore===key)));
    document.querySelector('#category-select').value=key;
    original.forEach(s=>s.hidden=s.dataset.category!==((key==='stores'||key==='design'||c.role!==undefined)?'commerce':key));
    const commerce=panel.querySelector('[data-category="commerce"]');
    commerce.querySelector('.live-store-showcase').hidden=key!=='stores';
    commerce.querySelector('.feature').hidden=key!=='design'||!!c.items;document.querySelector('#role-grid').hidden=c.role===undefined;
    document.querySelectorAll('.role-card').forEach(card=>card.hidden=card.dataset.role!==ROLES[c.role]?.title);

    workflowNote.hidden=c.role===undefined;
    workflowNote.textContent=c.role===undefined?'':key==='klaviyo'?'Illustrative email lifecycle demo. Not a deployed Klaviyo campaign.':'Illustrative workflow demo. Not client results.';
    emptyState.hidden=!c.empty;emptyState.textContent=c.empty||'';
    media.hidden=!c.items;if(c.items)renderPage();
    document.querySelector('#explorer-title').textContent=c.title;
    document.querySelector('#explorer-count').textContent=(c.items?c.items.length+(c.role!==undefined?1:0):c.count)+' '+(key==='stores'?'stores':'samples');
    document.querySelector('#filter-status').textContent='Showing '+c.title;
    library.dataset.view=key;
  }
  nav.querySelectorAll('button').forEach(b=>b.onclick=()=>selectCategory(b.dataset.explore));
  document.querySelector('#category-select').onchange=e=>selectCategory(e.target.value);
  const view=document.createElement('button');view.type='button';view.className='store-workspace-button';view.id='store-workspace';
  document.querySelector('.live-store-copy').append(view);
  let selected=null;
  function syncStore(){selected=groups.workspaces.find(x=>x.store===document.querySelector('#store-title').textContent);view.hidden=!selected;view.textContent='View Online store workspace';}
  new MutationObserver(syncStore).observe(document.querySelector('#store-title'),{childList:true,characterData:true,subtree:true});syncStore();
  view.onclick=()=>{if(selected)openGallery(groups.workspaces,groups.workspaces.indexOf(selected));};
  // Homepage-derived website/funnel showcases are mounted by website-showcase.js.
  const commerce=panel.querySelector('[data-category="commerce"]');

  const workflowNote=document.createElement('p');workflowNote.className='workflow-note';commerce.prepend(workflowNote);
  const emptyState=document.createElement('p');emptyState.className='empty-state';panel.append(emptyState);
selectCategory(categories.some(c=>c.key===new URLSearchParams(location.search).get('category'))?new URLSearchParams(location.search).get('category'):'stores');
})();
