/* RENO PRO: preserve Crown Master and add Curved Panel V3 to trade navigation. */
(()=>{
  const entries=[
    {id:'crown-master',symbol:'∠',name:'크라운 몰딩 · 정밀 각도',sub:'Crown molding · 마이터 · 베벨 · 걸레받이 · 다각형 · 아치',href:'./crown-molding-v2.html'},
    {id:'curved-panel-v3',symbol:'◠',name:'곡면 · 경사 등받이 PRO',sub:'Curved panel · 아치 분할 · 합판 전개도 · Kerf 톱날 마킹',href:'./RENO_PRO_Curved_Panel_V3_PRO.html'}
  ];
  const attach=()=>{
    const menu=document.getElementById('menu'),home=document.getElementById('home');
    try{
      if(typeof trades41==='undefined'||typeof tools41==='undefined'||typeof renderTrades41!=='function'||!menu)throw Error('navigation unavailable');
      const wood=trades41.find(t=>t.id==='wood');
      if(!wood)throw Error('wood menu missing');
      for(const item of entries)tools41[item.id]=item;
      // Crown first, existing slope tool second, curved panel immediately after.
      const ids=wood.ids.filter(id=>!entries.some(item=>item.id===id));
      ids.unshift(entries[0].id);
      const slope=ids.indexOf('slope48');
      ids.splice(slope>=0?slope+1:1,0,entries[1].id);
      wood.ids.splice(0,wood.ids.length,...ids);
      if(!wood.desc.includes('몰딩'))wood.desc='몰딩 · '+wood.desc;
      if(!wood.desc.includes('곡면'))wood.desc='곡면 · '+wood.desc;
      if(!menu.dataset.curvedIntegration){
        menu.addEventListener('click',e=>{
          const b=e.target.closest('[data-id]');
          const item=b&&entries.find(x=>x.id===b.dataset.id);
          if(item){e.preventDefault();e.stopImmediatePropagation();location.assign(item.href);}
        },true);
        menu.dataset.curvedIntegration='1';
      }
      // The original all-tools count only includes built-in modules. Correct it after each render.
      const correctAllCount=()=>{
        const all=document.querySelector('#tradeNav [data-trade="all"] .tradecount');
        if(all)all.textContent=new Set(trades41.flatMap(t=>t.ids)).size+'개';
      };
      renderTrades41();correctAllCount();
      const nav=document.getElementById('tradeNav');
      if(nav&&!nav.dataset.curvedCount&&typeof MutationObserver!=='undefined'){
        new MutationObserver(correctAllCount).observe(nav,{childList:true});
        nav.dataset.curvedCount='1';
      }
    }catch(err){
      if(!home)return;
      for(const item of entries){
        if(home.querySelector('[data-external-reno="'+item.id+'"]'))continue;
        const link=document.createElement('a');link.href=item.href;link.className='tile';link.dataset.externalReno=item.id;link.style.cssText='min-height:0;text-decoration:none;margin:10px 0;';link.textContent=item.name+' →';home.prepend(link);
      }
    }
    const head=document.querySelector('main>header>small');
    if(head)head.textContent=head.textContent.replace(/V4\.[89](?!\d)/,'V4.9.1');
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',attach,{once:true});else attach();
})();
