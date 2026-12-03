'use strict';
(() => {
  const library=document.querySelector('#library');
  const groups={graphics:PORTFOLIO_MEDIA.filter(x=>x.category==='creatives'&&x.type==='image'),videos:PORTFOLIO_MEDIA.filter(x=>x.type==='video'),ads:PORTFOLIO_MEDIA.filter(x=>x.category==='meta-ads'),workspaces:PORTFOLIO_MEDIA.filter(x=>x.category==='commerce')};
  const categories=[
    {key:'stores',title:'Supported E-commerce Stores',count:LIVE_STORES.length},
    {key:'websites',title:'Website builds',count:WEBSITES.length},
    {key:'workspaces',title:'Theme workspaces',items:groups.workspaces},
    {key:'graphics',title:'Social graphics',items:groups.graphics},
    {key:'videos',title:'Product videos',items:groups.videos},
    {key:'ads',title:'Meta ads',items:groups.ads,role:0},
    {key:'automation',title:'Automations',count:PROJECTS.length},
    {key:'google-ads',title:'Google ads',count:0,empty:'No supplied Google ads work yet.'},
    {key:'klaviyo',title:'Klaviyo',count:1,role:7},
    {key:'reporting',title:'Reporting',count:1,role:8},
    {key:'listings',title:'Product listings',count:1,role:3},
    {key:'inventory',title:'Inventory',count:1,role:4},
    {key:'fulfillment',title:'Order fulfillment',count:1,role:5},
    {key:'support',title:'Customer support',count:1,role:2},
    {key:'returns',title:'Returns/refunds',count:1,role:6},
    {key:'management',title:'Store management',count:1,role:1},
    {key:'design',title:'Shopify design',count:1},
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
  const media=document.createElement('section');media.className='explorer-media';panel.append(media);library.append(panel);
  let collection=[],active=0,current='stores',page=0;
  const pageSize=6;
  function stopVideo(){dialog.querySelectorAll('video').forEach(v=>v.pause());}
  function renderMedia(){
    stopVideo();const x=collection[active];
    document.querySelector('#gallery-title').textContent=x.title;
    document.querySelector('#gallery-count').textContent=(active+1)+' / '+collection.length;
    const stage=document.querySelector('#gallery-stage');
    stage.innerHTML=x.type==='video'?'<video class="media-full" controls playsinline preload="none" poster="'+esc(x.poster)+'" aria-label="'+esc(x.title)+'"><source src="'+esc(x.derivative)+'" type="video/mp4"></video>':'<img class="media-full" src="'+esc(x.derivative)+'" alt="'+esc(x.title)+'">';
    const img=stage.querySelector('img');if(img){const fit=()=>{img.style.width='min(100%, '+img.naturalWidth+'px)';};img.addEventListener('load',fit,{once:true});if(img.complete)fit();}
    document.querySelectorAll('[data-gallery-index]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)));
    document.querySelector('[data-gallery-index="'+active+'"]').scrollIntoView({block:'nearest',inline:'nearest'});
  }
  function moveMedia(delta){active=(active+delta+collection.length)%collection.length;renderMedia();}
  function openGallery(items,index=0){
    collection=items;active=index;
    openDetail('<div class="media-detail '+(items===groups.graphics?'media-graphics':'')+'"><h2 id="dialog-title" class="sr-only">Sample gallery</h2><h3 id="gallery-title" aria-live="polite"></h3><div id="gallery-stage"></div><div class="media-lightbox-controls"><button type="button" id="media-prev" aria-label="Previous sample">←</button><span id="gallery-count" aria-live="polite"></span><button type="button" id="media-next" aria-label="Next sample">→</button></div><div class="gallery-thumbnails" aria-label="Choose sample">'+items.map((x,i)=>'<button type="button" data-gallery-index="'+i+'" aria-label="'+esc(x.title)+'" aria-pressed="false"><img src="'+esc(x.poster||x.derivative)+'" alt="" loading="lazy"></button>').join('')+'</div></div>');
    document.querySelector('#media-prev').onclick=()=>moveMedia(-1);
    document.querySelector('#media-next').onclick=()=>moveMedia(1);
    document.querySelectorAll('[data-gallery-index]').forEach(b=>b.onclick=()=>{active=Number(b.dataset.galleryIndex);renderMedia();});renderMedia();
  }
  dialog.addEventListener('close',stopVideo);
  dialog.addEventListener('keydown',e=>{if(!dialog.querySelector('.media-detail')||e.target.tagName==='VIDEO'||!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();moveMedia(e.key==='ArrowRight'?1:-1);});
  function renderPage(){
    const c=categories.find(c=>c.key===current),items=c.items;
    media.innerHTML='<div class="sample-grid">'+items.slice(page*pageSize,(page+1)*pageSize).map((x,i)=>'<button type="button" class="sample-card" data-media-index="'+(page*pageSize+i)+'" aria-label="View '+esc(x.title)+'"><span class="sample-preview"><img src="'+esc(x.poster||x.derivative)+'" alt="" loading="lazy"></span><span class="sample-title">'+esc(x.title)+'</span></button>').join('')+'</div>'+(items.length>pageSize?'<div class="explorer-pagination"><button type="button" data-page="-1" '+(page===0?'disabled':'')+'>Previous</button><span aria-live="polite">'+(page*pageSize+1)+'–'+Math.min((page+1)*pageSize,items.length)+' of '+items.length+'</span><button type="button" data-page="1" '+((page+1)*pageSize>=items.length?'disabled':'')+'>Next</button></div>':'');
    media.querySelectorAll('img').forEach(img=>{const fit=()=>{img.style.width='min(100%, '+img.naturalWidth+'px)';img.style.maxHeight=Math.min(img.naturalHeight,180)+'px';};img.onload=fit;if(img.complete)fit();});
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
    commerce.querySelector('.feature').hidden=key!=='design';document.querySelector('#role-grid').hidden=c.role===undefined;
    document.querySelectorAll('.role-card').forEach((card,i)=>card.hidden=i!==c.role);

    workflowNote.hidden=c.role===undefined;
    workflowNote.textContent=key==='klaviyo'?'Illustrative email lifecycle demo. Not a deployed Klaviyo campaign.':'Illustrative workflow demo. Not client results.';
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
  function syncStore(){selected=groups.workspaces.find(x=>x.store===document.querySelector('#store-title').textContent);view.hidden=!selected;view.textContent='View theme workspace';}
  new MutationObserver(syncStore).observe(document.querySelector('#store-title'),{childList:true,characterData:true,subtree:true});syncStore();
  view.onclick=()=>{if(selected)openGallery(groups.workspaces,groups.workspaces.indexOf(selected));};
  // Existing website descriptions and destinations belong in a deliberate detail view.
  document.querySelector('#website-grid').innerHTML=WEBSITES.map((w,i)=>'<button class="sample-card website-sample" type="button" data-website="'+i+'"><span class="sample-preview"><img src="../'+esc(w.img)+'" alt="" loading="lazy"></span><span class="sample-title">'+esc(w.title)+'</span><span class="sample-kind">'+esc(w.tag)+'</span></button>').join('');
  document.querySelectorAll('[data-website]').forEach(b=>b.onclick=()=>{const w=WEBSITES[Number(b.dataset.website)];openDetail('<h2 id="dialog-title">'+esc(w.title)+'</h2><img class="expanded-image" src="../'+esc(w.img)+'" alt="'+esc(w.title)+' website preview"><p>'+esc(w.desc)+'</p><div class="website-detail-links">'+w.links.map(l=>'<a class="text-link" href="'+esc(l[1])+'" target="_blank" rel="noopener">Open '+esc(l[0].replace(/^Open |^Explore the build$/g,'' )||'website')+'</a>').join('')+'</div>');});
  const commerce=panel.querySelector('[data-category="commerce"]');

  const workflowNote=document.createElement('p');workflowNote.className='workflow-note';commerce.prepend(workflowNote);
  const emptyState=document.createElement('p');emptyState.className='empty-state';panel.append(emptyState);
  selectCategory('stores');
})();
