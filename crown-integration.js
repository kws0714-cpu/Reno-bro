/* RENO PRO 4.9: add Crown Master to existing V4.8 trade navigation. */
(()=>{
  const href='./crown-molding-v2.html';
  const title='크라운 몰딩 · 정밀 각도';
  const id='crown-master';
  const item={id,symbol:'∠',name:title,sub:'Crown molding · 마이터 · 베벨 · 걸레받이 · 다각형 · 아치'};
  const head=document.querySelector('main>header>small');
  const menu=document.getElementById('menu');
  const home=document.getElementById('home');
  const attach=()=>{
    try{
      if(typeof trades41==='undefined'||typeof tools41==='undefined'||typeof renderTrades41!=='function'||!menu)throw Error('navigation changed');
      const wood=trades41.find(t=>t.id==='wood');
      if(!wood)throw Error('wood menu missing');
      tools41[id]=item;
      if(!wood.ids.includes(id))wood.ids.unshift(id);
      if(!wood.desc.includes('몰딩'))wood.desc='몰딩 · '+wood.desc;
      menu.addEventListener('click',e=>{const b=e.target.closest('[data-id="'+id+'"]');if(b){e.preventDefault();e.stopImmediatePropagation();location.assign(href);}},true);
      renderTrades41();
    }catch(err){
      // Preserve all prior functionality if the original navigation changes.
      if(!home)return;
      const link=document.createElement('a');link.href=href;link.className='tile';link.style.cssText='min-height:0;text-decoration:none;margin:10px 0;';link.textContent=title+' →';home.prepend(link);
    }
    if(head&&head.textContent.includes('V4.8'))head.textContent=head.textContent.replace('V4.8','V4.9');
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',attach,{once:true});else attach();
})();
