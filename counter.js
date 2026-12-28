(()=>{
 if(location.origin!=='https://qwekurasa.github.io'||navigator.globalPrivacyControl||navigator.doNotTrack==='1')return;
 let id=crypto.randomUUID().replaceAll('-','');
 try{
  const k='podarochkin:visitor',saved=localStorage.getItem(k);
  if(/^[a-f0-9]{32}$/.test(saved))id=saved;else localStorage.setItem(k,id)
 }catch{}
 const count=event=>fetch('https://podarochkin-stats.vercel.app/api/stats',{
  method:'POST',body:id+':'+event,credentials:'omit',keepalive:true,referrerPolicy:'no-referrer'
 }).catch(()=>{});
 count('view');
 document.querySelector('.contact').addEventListener('click',()=>count('telegram'));
 document.querySelectorAll('.card').forEach(card=>{
  const btn=card.querySelector('.choose'),id=btn.getAttribute('aria-controls').slice(-1);
  btn.addEventListener('click',()=>{if(btn.getAttribute('aria-expanded')==='false')count('c'+id)},true);
  card.querySelector('.load').addEventListener('click',()=>count('d'+id));
  const canvas=card.querySelector('.stage canvas');
  let start;
  canvas.addEventListener('pointerdown',e=>{start=e.isPrimary&&e.button===0?e:null});
  canvas.addEventListener('pointermove',e=>{
   if(start&&Math.hypot(start.clientX-e.clientX,start.clientY-e.clientY)>6)start=null
  });
  canvas.addEventListener('pointercancel',()=>start=null);
  canvas.addEventListener('pointerup',e=>{
   if(start&&e.pointerId===start.pointerId&&Math.hypot(start.clientX-e.clientX,start.clientY-e.clientY)<=6)count('m'+id);
   start=null
  })
 })
})();