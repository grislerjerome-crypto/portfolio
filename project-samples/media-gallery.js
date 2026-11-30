'use strict';
(() => {
  const creatives=PORTFOLIO_MEDIA.filter(x=>x.category==='creatives');
  const section=document.querySelector('[data-category="creatives"]');
  section.classList.remove('sample-placeholder');
  section.classList.add('media-section');
  const videos=creatives.filter(x=>x.type==='video');
  const images=creatives.filter(x=>x.type==='image');
  section.innerHTML='<div class="section-caption"><span>IMAGE & VIDEO CREATIVES</span></div><h2 id="sample-creatives">Creatives</h2><p>Product videos and ecommerce social graphics. Selected supplied work, not campaign performance results.</p><div class="media-video-grid">'+videos.map(x=>'<article class="media-card"><video controls playsinline preload="none" poster="'+esc(x.poster)+'" aria-label="'+esc(x.title)+'"><source src="'+esc(x.derivative)+'" type="video/mp4">Your browser does not support video playback.</video><div><h3>'+esc(x.title)+'</h3><p>Silent portfolio edit. Product features and playtime footage.</p></div></article>').join('')+'</div><h3 class="media-subtitle">Social graphics</h3><p>Original small format exports. Open a graphic to inspect it.</p><div class="media-image-grid">'+images.map(x=>'<button class="media-thumb" type="button" data-media="'+x.id+'"><img src="'+esc(x.derivative)+'" alt="'+esc(x.title)+' social graphic" loading="lazy" width="160" height="160"><span>'+esc(x.title)+'</span><small>View graphic ↗</small></button>').join('')+'</div>';
  let activeImage=0;
  function showImage(index,initial=true){
    activeImage=(index+images.length)%images.length;const x=images[activeImage];
    const html='<h2 id="dialog-title">'+esc(x.title)+'</h2><img class="media-full" src="'+esc(x.derivative)+'" alt="'+esc(x.title)+' social graphic"><p>Original supplied graphic. Small format export.</p><div class="media-lightbox-controls"><button type="button" id="media-prev" aria-label="Previous graphic">← Previous</button><span>'+(activeImage+1)+' / '+images.length+'</span><button type="button" id="media-next" aria-label="Next graphic">Next →</button></div>';
    if(initial)openDetail(html);else document.querySelector('#dialog-content').innerHTML=html;
    document.querySelector('#media-prev').onclick=()=>{showImage(activeImage-1,false);document.querySelector('#media-prev').focus();};
    document.querySelector('#media-next').onclick=()=>{showImage(activeImage+1,false);document.querySelector('#media-next').focus();};
  }
  section.querySelectorAll('[data-media]').forEach(b=>b.onclick=()=>showImage(images.findIndex(x=>x.id===Number(b.dataset.media))));
  const view=document.createElement('button');view.type='button';view.className='store-workspace-button';view.id='store-workspace';
  document.querySelector('.live-store-copy').append(view);
  let selected=null;
  function syncStore(){selected=PORTFOLIO_MEDIA.find(x=>x.store===document.querySelector('#store-title').textContent);view.hidden=!selected;view.textContent='View theme workspace ↗';}
  new MutationObserver(syncStore).observe(document.querySelector('#store-title'),{childList:true,characterData:true,subtree:true});syncStore();
  view.onclick=()=>{if(!selected)return;openDetail('<span class="badge">Supplied workspace screenshot</span><h2 id="dialog-title">'+esc(selected.title)+'</h2><img class="expanded-image" src="'+esc(selected.derivative)+'" alt="'+esc(selected.title)+' with private interface details removed"><p>A selected theme workspace view. Account navigation and private details are cropped or covered.</p>');};
  // Filtering must stop playback, including native fullscreen/PiP where supported.
  document.querySelectorAll('#library > nav [data-filter]').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.filter!=='all'&&b.dataset.filter!=='creatives')section.querySelectorAll('video').forEach(v=>v.pause());}));
})();
