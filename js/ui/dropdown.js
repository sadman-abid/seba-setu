/* One progressive-enhancement component for every single-choice select.
   The original select remains the form control and event/API source of truth. */
(() => {
  const instances = new WeakMap();
  let count = 0, opened = null;
  const selector = 'select:not([multiple])';
  const chevron = '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>';
  function upgrade(select) {
    if (instances.has(select)) return instances.get(select);
    // Shell-only renders can clone existing HTML; discard cloned presentation.
    const host = select.parentElement;
    host.querySelectorAll(':scope > .custom-select-trigger').forEach(el => el.remove());
    const trigger = document.createElement('button');
    const id = `custom-select-${++count}`;
    trigger.type = 'button';
    trigger.className = `${select.className.replace(/\bcustom-select-native\b/g, '').trim()} custom-select-trigger`;
    trigger.setAttribute('role','combobox');
    trigger.setAttribute('aria-haspopup','listbox');
    trigger.setAttribute('aria-expanded','false');
    trigger.setAttribute('aria-controls',id);
    trigger.innerHTML = `<span class="custom-select-value"></span><span class="custom-select-arrow">${chevron}</span>`;
    const value = trigger.firstElementChild;
    const menu = document.createElement('div');
    menu.className = 'custom-select-menu'; menu.id = id; menu.setAttribute('role','listbox');
    menu.hidden = true;
    select.classList.add('custom-select-native');
    select.tabIndex = -1; select.setAttribute('aria-hidden','true');
    select.after(trigger);
    if (host.classList.contains('select-wrap')) host.classList.add('has-custom-select');
    const item = {select, trigger, value, menu, active:-1, search:'', lastType:0};
    instances.set(select,item);
    function sync() {
      const text = select.selectedOptions[0]?.textContent || '';
      if (value.textContent !== text) value.textContent = text;
      const label = select.labels?.[0]?.textContent?.trim() || select.getAttribute('aria-label') || 'Select';
      const name = `${label}: ${text}`;
      if (trigger.getAttribute('aria-label') !== name) trigger.setAttribute('aria-label',name);
      if (trigger.disabled !== select.disabled) trigger.disabled = select.disabled;
      if (select.required) trigger.setAttribute('aria-required','true');
      else trigger.removeAttribute('aria-required');
    }
    item.sync = sync;
    sync();
    select.addEventListener('change',sync);
    select.addEventListener('focus',()=>trigger.focus());
    select.addEventListener('invalid',()=>trigger.focus());
    trigger.addEventListener('click', e=>{e.stopPropagation(); opened===item?close():open(item);});
    trigger.addEventListener('keydown', e=>keyboard(e,item));
    menu.addEventListener('pointerdown', e=>e.preventDefault());
    menu.addEventListener('click',e=>{e.stopPropagation(); const option=e.target.closest('[data-option-index]'); if(option) choose(item,Number(option.dataset.optionIndex));});
    return item;
  }
  function enabled(item) {return [...item.select.options].map((o,i)=>!o.disabled && !o.hidden && !o.closest('optgroup[disabled]')?i:-1).filter(i=>i>=0);}
  function activate(item,index) {
    item.active=index;
    for(const el of item.menu.children) el.classList.toggle('is-highlighted',Number(el.dataset.optionIndex)===index);
    const row=item.menu.querySelector(`[data-option-index="${index}"]`);
    if(row){item.trigger.setAttribute('aria-activedescendant',row.id);row.scrollIntoView({block:'nearest'});}
    else item.trigger.removeAttribute('aria-activedescendant');
  }
  function position(item) {
    if(!item.trigger.isConnected){close();return;}
    const r=item.trigger.getBoundingClientRect(), gap=6, margin=10;
    const availableBelow=innerHeight-r.bottom-margin-gap, availableAbove=r.top-margin-gap;
    const above=availableBelow<Math.min(220,item.menu.scrollHeight)&&availableAbove>availableBelow;
    const width=Math.min(Math.max(r.width, item.trigger.classList.contains('language-select')?132:180),innerWidth-margin*2);
    item.menu.style.width=`${width}px`;
    item.menu.style.left=`${Math.max(margin,Math.min(r.left,innerWidth-width-margin))}px`;
    item.menu.style.maxHeight=`${Math.max(44,Math.min(300,above?availableAbove:availableBelow))}px`;
    item.menu.style.top=above?'auto':`${r.bottom+gap}px`;
    item.menu.style.bottom=above?`${innerHeight-r.top+gap}px`:'auto';
  }
  function open(item) {
    if(item.select.disabled)return;
    close(); opened=item;
    item.sync(); item.menu.replaceChildren();
    [...item.select.options].forEach((option,i)=>{
      if(option.hidden)return;
      const row=document.createElement('div');row.className='custom-select-option';row.id=`${item.menu.id}-option-${i}`;
      row.dataset.optionIndex=i;row.setAttribute('role','option');row.setAttribute('aria-selected',String(option.selected));
      if(!enabled(item).includes(i))row.setAttribute('aria-disabled','true');
      const label=document.createElement('span');label.textContent=option.textContent;row.append(label);
      if(option.selected){const check=document.createElement('span');check.className='custom-select-check';check.textContent='✓';check.setAttribute('aria-hidden','true');row.append(check);}
      row.addEventListener('pointerenter',()=>{if(enabled(item).includes(i))activate(item,i);});
      item.menu.append(row);
    });
    item.trigger.setAttribute('aria-expanded','true');
    item.menu.hidden=false;document.body.append(item.menu);position(item);
    activate(item,enabled(item).includes(item.select.selectedIndex)?item.select.selectedIndex:enabled(item)[0]??-1);
  }
  function close() {
    if(!opened)return;
    const item=opened;opened=null;item.menu.hidden=true;item.menu.remove();
    item.trigger.setAttribute('aria-expanded','false');item.trigger.removeAttribute('aria-activedescendant');
  }
  function choose(item,index) {
    if(!enabled(item).includes(index))return;
    const changed=item.select.selectedIndex!==index;
    item.select.selectedIndex=index;item.sync();close();item.trigger.focus({preventScroll:true});
    if(changed){item.select.dispatchEvent(new Event('input',{bubbles:true}));item.select.dispatchEvent(new Event('change',{bubbles:true}));}
  }
  function keyboard(e,item) {
    const key=e.key, isOpen=opened===item;
    if(key==='Tab'){close();return;}
    if(key==='Escape'&&isOpen){e.preventDefault();e.stopPropagation();close();return;}
    if(['ArrowDown','ArrowUp','Home','End','Enter',' '].includes(key)){
      e.preventDefault();e.stopPropagation();
      if(!isOpen){open(item);return;}
      const opts=enabled(item);if(!opts.length)return;
      if(key==='Enter'||key===' '){choose(item,item.active);return;}
      const pos=opts.indexOf(item.active);
      activate(item,key==='Home'?opts[0]:key==='End'?opts.at(-1):opts[Math.max(0,Math.min(opts.length-1,pos+(key==='ArrowDown'?1:-1)))]);return;
    }
    if(key.length===1&&!e.ctrlKey&&!e.altKey&&!e.metaKey){
      e.preventDefault();if(!isOpen)open(item);
      const now=Date.now();item.search=now-item.lastType>650?key:item.search+key;item.lastType=now;
      const term=item.search.toLocaleLowerCase();const match=enabled(item).find(i=>item.select.options[i].textContent.trim().toLocaleLowerCase().startsWith(term));
      if(match!==undefined)activate(item,match);
    }
  }
  function refresh(){if(opened&&!opened.trigger.isConnected)close();document.querySelectorAll(selector).forEach(s=>upgrade(s).sync());}
  new MutationObserver(refresh).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['disabled','selected','required','aria-label']});
  document.addEventListener('pointerdown',e=>{if(opened&&!opened.trigger.contains(e.target)&&!opened.menu.contains(e.target))close();},true);
  window.addEventListener('resize',()=>{if(opened)position(opened);});
  window.addEventListener('scroll',e=>{if(opened&&!opened.menu.contains(e.target))position(opened);},true);
  refresh();
})();
