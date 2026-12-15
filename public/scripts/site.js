(() => {
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
  // Reveal third-party marks only after successful loading; local editorial art remains visible on failure.
  document.querySelectorAll('[data-logo-image]').forEach(img=>{
    const frame=img.closest('[data-employer-logo]');
    const sync=()=>{if(frame)frame.hidden=!(img.complete&&img.naturalWidth>0)};
    img.addEventListener('load',sync);img.addEventListener('error',sync);sync();
  });
  const root=document.documentElement, reduced=matchMedia('(prefers-reduced-motion: reduce)'), fine=matchMedia('(pointer:fine)');
  const themeButton=$('[data-theme-toggle]');
  function syncTheme(){themeButton?.setAttribute('aria-label',root.dataset.theme==='light'?'Switch to dark theme':'Switch to light theme');}
  syncTheme();themeButton?.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='light'?'dark':'light';try{localStorage.setItem('portfolio-theme',root.dataset.theme)}catch{}syncTheme()});
  const header=$('[data-header]'), progress=$('[data-progress]'), menu=$('#mobile-nav'), toggle=$('[data-menu-toggle]');
  function closeMenu(restore=false){menu?.classList.remove('is-open');toggle?.setAttribute('aria-expanded','false');toggle?.setAttribute('aria-label','Open navigation');if(restore)toggle?.focus();}
  toggle?.addEventListener('click',()=>{if(menu?.classList.contains('is-open'))closeMenu();else{menu?.classList.add('is-open');toggle.setAttribute('aria-expanded','true');toggle.setAttribute('aria-label','Close navigation')}});
  $$('a',menu||document).forEach(a=>a.addEventListener('click',()=>closeMenu()));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu?.classList.contains('is-open'))closeMenu(true)});
  matchMedia('(min-width:1281px)').addEventListener('change',()=>closeMenu());
  const art=$('[data-hero-art]'), motion=$('[data-parallax]');let scheduled=false,artVisible=true;
  function scrollUpdate(){scheduled=false;const y=window.scrollY,range=document.documentElement.scrollHeight-window.innerHeight;header?.classList.toggle('is-scrolled',y>96);if(progress)progress.style.transform=`scaleX(${range>0?Math.min(1,y/range):0})`;if(motion){motion.style.setProperty('--py',!reduced.matches&&fine.matches&&artVisible?`${Math.min(12,Math.max(0,y*.035))}px`:'0px')}
    if($('[data-hero]')){let active='top';for(const id of ['about','experience','expertise','recognition','linkedin','contact']){const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<160)active=id;}
      $$('[data-nav]').forEach(a=>{const href=a.getAttribute('href');const match=href===`/#${active}`||href===`#${active}`;if(match)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});}}
  function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(scrollUpdate)}}
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});schedule();
  if(art&&motion){if('IntersectionObserver'in window){new IntersectionObserver(([e])=>{artVisible=e.isIntersecting;art.classList.toggle('is-visible',artVisible);schedule()}).observe(art)}else art.classList.add('is-visible');let pending=false,x=0,y=0;art.addEventListener('pointermove',e=>{if(reduced.matches||!fine.matches)return;const r=art.getBoundingClientRect();x=((e.clientX-r.left)/r.width-.5)*20;y=((e.clientY-r.top)/r.height-.5)*20;if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;motion.style.setProperty('--mx',`${x}px`);motion.style.setProperty('--my',`${y}px`)})}});art.addEventListener('pointerleave',()=>{motion.style.setProperty('--mx','0px');motion.style.setProperty('--my','0px')});}
  if(!reduced.matches&&'IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){e.target.classList.add('revealed');observer.unobserve(e.target)}}},{threshold:.07});$$('[data-reveal]').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('reveal-pending');observer.observe(el)}});reduced.addEventListener('change',()=>{if(reduced.matches){$$('.reveal-pending').forEach(e=>e.classList.add('revealed'));observer.disconnect()}})}
  const dialog=$('[data-command]'), input=$('[data-command-input]'), items=$$('[data-command-item]'), empty=$('[data-command-empty]');let previous=null,index=0;
  function visible(){return items.filter(a=>!a.hidden)}
  function highlight(i){const list=visible();index=list.length?((i%list.length)+list.length)%list.length:0;items.forEach(a=>a.removeAttribute('data-selected'));if(list[index])list[index].dataset.selected='true';}
  function filter(){const q=(input?.value||'').trim().toLowerCase();items.forEach(a=>a.hidden=!a.textContent.toLowerCase().includes(q));if(empty)empty.hidden=visible().length>0;highlight(0)}
  function openCommand(){if(!dialog||dialog.open)return;previous=document.activeElement;closeMenu();dialog.showModal();input.value='';filter();input.focus()}
  $$('[data-command-open]').forEach(b=>b.addEventListener('click',openCommand));$('[data-command-close]')?.addEventListener('click',()=>dialog?.close());dialog?.addEventListener('close',()=>{if(previous instanceof HTMLElement)previous.focus()});input?.addEventListener('input',filter);
  document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!e.altKey){e.preventDefault();dialog?.open?dialog.close():openCommand()}});
  dialog?.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();dialog.close();return}if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();highlight(index+(e.key==='ArrowDown'?1:-1));visible()[index]?.scrollIntoView({block:'nearest'})}else if(e.key==='Enter'&&document.activeElement===input){e.preventDefault();visible()[index]?.click()}});
  items.forEach(a=>a.addEventListener('click',()=>dialog?.close()));
  $$('[data-architecture]').forEach(container=>{const buttons=$$('[data-layer]',container),panels=$$('[data-layer-panel]',container);function select(key){buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.layer===key)));panels.forEach(p=>p.hidden=p.dataset.layerPanel!==key)}buttons.forEach(b=>b.addEventListener('click',()=>select(b.dataset.layer)));select('0')});
  $$('[data-toolbox]').forEach(container=>{
    const buttons=$$('[data-category]',container),cards=$$('[data-tool]',container),status=$('[data-status]',container),count=$('[data-tool-count]',container),emptyState=$('[data-tool-empty]',container),more=$('[data-tool-more]',container);let category='All',expanded=false;
    function update(){const matches=cards.filter(c=>(category==='All'||c.dataset.categoryValue===category)&&(status.value==='All'||c.dataset.statusValue===status.value));const shown=expanded?matches:matches.slice(0,9);cards.forEach(c=>c.hidden=!shown.includes(c));count.textContent=`Showing ${shown.length} of ${matches.length} ${matches.length===1?'technology':'technologies'}`;emptyState.hidden=matches.length>0;if(more){more.hidden=matches.length<=9;more.textContent=expanded?'Show fewer technologies':`Show all ${matches.length} technologies`;more.setAttribute('aria-expanded',String(expanded))}buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===category)))}
    buttons.forEach(b=>b.addEventListener('click',()=>{category=b.dataset.category;expanded=false;update()}));status?.addEventListener('change',()=>{expanded=false;update()});more?.addEventListener('click',()=>{expanded=!expanded;update();if(!expanded)container.scrollIntoView({block:'start'})});$$('[data-tool-jump]').forEach(a=>a.addEventListener('click',()=>{category=a.dataset.toolJump;status.value='All';expanded=false;update()}));update()
  });
  // Animate the panel's layout height, not just its text. Keep native details
  // semantics, keyboard activation and the no-JS fallback.
  $$('[data-responsibilities]').forEach(details=>{
    const summary=$('summary',details), panel=$('[data-responsibility-panel]',details);
    if(!summary||!panel||typeof panel.animate!=='function')return;
    let animation=null, desired=details.open;
    function settle(){
      if(animation){animation.onfinish=null;animation.cancel();animation=null}
      details.open=desired;
      panel.style.removeProperty('height');
      delete details.dataset.expanded;
      schedule();
    }
    details.addEventListener('toggle',()=>{if(!animation)desired=details.open});
    summary.addEventListener('click',event=>{
      if(event.defaultPrevented)return;
      event.preventDefault();
      const wasOpen=animation?desired:details.open;
      const start=details.open?panel.getBoundingClientRect().height:0;
      desired=!wasOpen;
      if(animation){animation.onfinish=null;animation.cancel();animation=null}
      if(reduced.matches){settle();return}
      const startScroll=window.scrollY;
      details.open=true;
      panel.style.removeProperty('height');
      const end=desired?panel.getBoundingClientRect().height:0;
      details.dataset.expanded=String(desired);
      panel.style.height=start+'px';
      if(Math.abs(start-end)<1){settle();return}
      const next=panel.animate([{height:start+'px'},{height:end+'px'}],{
        duration:360,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'
      });
      animation=next;
      next.onfinish=()=>{
        if(animation!==next)return;
        const opening=desired;
        settle();
        // Scroll only after the layout settles, and never fight manual scrolling.
        if(!opening||reduced.matches||Math.abs(window.scrollY-startScroll)>24)return;
        const bounds=summary.getBoundingClientRect(), headerBottom=header?.getBoundingClientRect().bottom??0;
        const needed=Math.max(0,Math.min(panel.getBoundingClientRect().bottom-innerHeight+16,bounds.top-headerBottom-20));
        if(bounds.top<headerBottom+8)summary.scrollIntoView({behavior:'smooth',block:'start'});
        else if(needed>1)window.scrollBy({top:needed,behavior:'smooth'});
      };
    });
    reduced.addEventListener('change',()=>{if(reduced.matches&&animation)settle()});
  });
  const status=$('[data-action-status]'),fallback=$('[data-copy-fallback]'),copyValue=$('[data-copy-value]');
  function notify(text){if(status)status.textContent=text}
  async function copy(text,label){if(fallback)fallback.hidden=true;try{if(!navigator.clipboard)throw Error('Clipboard unavailable');await navigator.clipboard.writeText(text);notify(`${label} copied.`)}catch{if(fallback&&copyValue){fallback.hidden=false;copyValue.value=text;copyValue.focus();copyValue.select()}notify(`Copy ${label.toLowerCase()} manually using the selected text.`)}}
  $$('[data-share]').forEach(b=>b.addEventListener('click',async()=>{const url=$('link[rel=canonical]')?.href||`${location.origin}/`;if(navigator.share){try{await navigator.share({title:'Bhuvan Goyal | Portfolio',url});notify('Share completed.');return}catch(e){if(e.name==='AbortError')return}}await copy(url,'Portfolio link')}));
})();
