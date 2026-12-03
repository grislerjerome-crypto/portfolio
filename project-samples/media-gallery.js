'use strict';
(() => {
  const images=PORTFOLIO_MEDIA.filter(x=>x.category==='creatives'&&x.type==='image');
  const videos=PORTFOLIO_MEDIA.filter(x=>x.type==='video');
  const ads=PORTFOLIO_MEDIA.filter(x=>x.category==='meta-ads');
  const workspaces=PORTFOLIO_MEDIA.filter(x=>x.category==='commerce');
  const library=document.querySelector('#library');
  const section=document.querySelector('[data-category="creatives"]');
  const tile=(key,title,previews)=>'<button class="browse-tile" type="button" data-browse="'+key+'"><span class="browse-preview" aria-hidden="true">'+previews.map(src=>'<img src="'+esc(src)+'" alt="" loading="lazy">').join('')+'</span><span class="browse-label">'+esc(title)+'<span aria-hidden="true">↗</span></span></button>';
  const creativeTiles=tile('graphics','Social graphics',images.slice(0,3).map(x=>x.derivative))+tile('videos','Product videos',videos.slice(0,3).map(x=>x.poster));
  section.className='category-section media-section';
  section.innerHTML='<h2 id="sample-creatives" class="sr-only">Creatives</h2><div class="browse-grid">'+creativeTiles+'</div>';
  const adSection=document.querySelector('[data-category="meta-ads"]');
  adSection.className='category-section media-section';
  adSection.innerHTML='<h2 id="sample-meta-ads" class="sr-only">Meta Ads</h2><div class="browse-grid">'+tile('meta-ads','Ad creatives',ads.slice(0,3).map(x=>x.derivative))+tile('ad-concept','Ad concept',['assets/ad-concept.svg'])+'</div>';
  const overview=document.createElement('div');overview.id='sample-overview';overview.className='browse-grid';overview.setAttribute('aria-label','Browse sample collections');
  overview.innerHTML=creativeTiles+tile('commerce','Ecommerce workflows',['assets/storefront.svg'])+tile('meta-ads','Ad creatives',ads.slice(0,3).map(x=>x.derivative))+tile('websites','Website builds',['../starter-ecom-homepage.png','../airbnb-funnel-homepage.png'])+tile('automation','Automations',['../assets/tool-logos/make-com.svg'])+tile('logistics','Logistics',['../assets/tool-logos/shopify.svg'])+tile('workspaces','Theme workspaces',workspaces.slice(0,2).map(x=>x.derivative));
  document.querySelector('#filter-status').after(overview);
  let collection=[],active=0;
  function stopVideo(){dialog.querySelectorAll('video').forEach(v=>v.pause());}
  function renderMedia(){
    stopVideo();const x=collection[active];
    document.querySelector('#gallery-title').textContent=x.title;
    document.querySelector('#gallery-count').textContent=(active+1)+' / '+collection.length;
    const stage=document.querySelector('#gallery-stage');
    stage.innerHTML=x.type==='video'?'<video class="media-full" controls playsinline preload="none" poster="'+esc(x.poster)+'" aria-label="'+esc(x.title)+'"><source src="'+esc(x.derivative)+'" type="video/mp4"></video>':'<img class="media-full" src="'+esc(x.derivative)+'" alt="'+esc(x.title)+'">';
    // Intrinsic pixels are the ceiling, never pretend enlargement adds detail.
    const img=stage.querySelector('img');if(img){const fit=()=>{img.style.width='min(100%, '+img.naturalWidth+'px)';};img.addEventListener('load',fit,{once:true});if(img.complete)fit();}
    document.querySelectorAll('[data-gallery-index]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)));
    document.querySelector('[data-gallery-index="'+active+'"]').scrollIntoView({block:'nearest',inline:'nearest'});
  }
  function moveMedia(delta){active=(active+delta+collection.length)%collection.length;renderMedia();}
  function openGallery(items,title,index=0){
    collection=items;active=index;
    openDetail('<div class="media-detail '+(items===images?'media-graphics':'')+'"><h2 id="dialog-title">'+esc(title)+'</h2><h3 id="gallery-title" aria-live="polite"></h3><div id="gallery-stage"></div><div class="media-lightbox-controls"><button type="button" id="media-prev" aria-label="Previous sample">←</button><span id="gallery-count" aria-live="polite"></span><button type="button" id="media-next" aria-label="Next sample">→</button></div><div class="gallery-thumbnails" aria-label="Choose sample">'+items.map((x,i)=>'<button type="button" data-gallery-index="'+i+'" aria-label="'+esc(x.title)+'" aria-pressed="false"><img src="'+esc(x.poster||x.derivative)+'" alt=""></button>').join('')+'</div></div>');
    document.querySelector('#media-prev').onclick=()=>moveMedia(-1);
    document.querySelector('#media-next').onclick=()=>moveMedia(1);
    document.querySelectorAll('[data-gallery-index]').forEach(b=>b.onclick=()=>{active=Number(b.dataset.galleryIndex);renderMedia();});renderMedia();
  }
  dialog.addEventListener('close',stopVideo);
  dialog.addEventListener('keydown',e=>{if(!dialog.querySelector('.media-detail')||e.target.tagName==='VIDEO'||!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();moveMedia(e.key==='ArrowRight'?1:-1);});
  function applyBrowse(key){
    const all=key==='all';overview.hidden=!all;
    document.querySelectorAll('.category-section[data-category]').forEach(s=>s.hidden=all?s.dataset.category!=='commerce':s.dataset.category!==key);
    const commerce=document.querySelector('[data-category="commerce"]');
    commerce.querySelector('.feature').hidden=all;document.querySelector('#role-grid').hidden=all;
    document.querySelector('.sample-placeholder-grid').hidden=![...document.querySelector('.sample-placeholder-grid').children].some(s=>!s.hidden);
    library.dataset.view=key;
  }
  document.querySelectorAll('#library > nav [data-filter]').forEach(b=>b.addEventListener('click',()=>applyBrowse(b.dataset.filter)));
  library.addEventListener('click',e=>{
    const b=e.target.closest('[data-browse]');if(!b)return;
    const key=b.dataset.browse;
    if(key==='graphics')return openGallery(images,'Social graphics');
    if(key==='videos')return openGallery(videos,'Product videos');
    if(key==='workspaces')return openGallery(workspaces,'Theme workspaces');
    if(key==='ad-concept')return openRole(0);
    if(key==='meta-ads')return openGallery(ads,'Ad creatives');
    document.querySelector('[data-filter="'+key+'"]').click();
    const target=document.querySelector('[data-category="'+key+'"]');target.setAttribute('tabindex','-1');target.focus({preventScroll:true});target.scrollIntoView({block:'start',behavior:'instant'});
  });
  const view=document.createElement('button');view.type='button';view.className='store-workspace-button';view.id='store-workspace';
  document.querySelector('.live-store-copy').append(view);
  let selected=null;
  function syncStore(){selected=workspaces.find(x=>x.store===document.querySelector('#store-title').textContent);view.hidden=!selected;view.textContent='View theme workspace ↗';}
  new MutationObserver(syncStore).observe(document.querySelector('#store-title'),{childList:true,characterData:true,subtree:true});syncStore();
  view.onclick=()=>{if(selected)openGallery(workspaces,'Theme workspaces',workspaces.indexOf(selected));};
  applyBrowse('all');
})();
