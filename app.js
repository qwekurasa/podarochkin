function storyTitle(el,text){
 const row=document.createElement('span');row.className='letters';
 el.setAttribute('aria-label',text);row.setAttribute('aria-hidden','true');
 Array.from(text).forEach((ch,i)=>{
  const glyph=document.createElement('span');glyph.textContent=ch;
  if(!i||text[i-1]===' ')glyph.className='initial';
  row.append(glyph)
 });
 el.replaceChildren(row);
 const fit=()=>row.style.setProperty('--narrow',Math.min(.76,el.clientWidth*.96/Math.max(1,row.offsetWidth)));
 const observer=new ResizeObserver(fit);observer.observe(el);observer.observe(row);
}
storyTitle(document.querySelector('h1'),document.querySelector('h1').textContent);
const assemblyTitle=document.querySelector('footer summary');
storyTitle(assemblyTitle,assemblyTitle.textContent);
const $=s=>document.querySelector(s), names=['Малинка','Зимний олень','Звездопад','Лунная деревня','Изумрудная ночь'],order=[4,0,1,3,2], imgs=[], models=[],reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function paintNight(){
 const bg=$('#night'),w=document.documentElement.clientWidth,h=document.body.offsetHeight;
 let seed=873,rand=()=>((seed=seed*16807%2147483647)/2147483647);
 const d=Math.min(1.5,devicePixelRatio,7800/h,Math.sqrt(14000000/(w*h))),c=bg.getContext('2d');
 bg.style.height=h+'px';bg.width=w*d;bg.height=h*d;c.scale(d,d);
 const tile=document.createElement('canvas');tile.width=tile.height=360;
 const a=tile.getContext('2d'),im=a.createImageData(360,360);
 const thread=()=>Array.from({length:360},(_,i)=>(i%4===0?8:i%4===1?-6:0)+rand()*8-4);
 const warp=thread(),weft=thread();
 for(let y=0;y<360;y++)for(let x=0;x<360;x++){
  let k=(y*360+x)*4,v=(warp[x]+weft[y])*(.45+rand()*.65)+rand()*10-5+(rand()>.996?rand()*60:0);
  im.data[k]=10+v*.85;im.data[k+1]=30+v;im.data[k+2]=58+v*1.25;im.data[k+3]=255
 }
 a.putImageData(im,0,0);c.fillStyle=c.createPattern(tile,'repeat');c.fillRect(0,0,w,h);
 let wash=c.createRadialGradient(w*.52,h*.39,0,w*.5,h*.45,Math.max(w,h)*.69);
 wash.addColorStop(0,'#1c508329');wash.addColorStop(1,'#00081b74');c.fillStyle=wash;c.fillRect(0,0,w,h);
 function star(x,y,r){
  c.save();c.translate(x,y);c.rotate((rand()-.5)*.11);
  const n=r>17?24:12;
  let halo=c.createRadialGradient(0,0,0,0,0,r*.8);halo.addColorStop(0,'#ffe89870');halo.addColorStop(1,'#ffc15600');
  c.fillStyle=halo;c.fillRect(-r,-r,2*r,2*r);
  for(let i=0;i<n;i++){
   let l=r*(i%(n/4)===0?(i%(n/2)===0?1:1.35):.24+rand()*.6);
   c.save();c.rotate(i*2*Math.PI/n+(rand()-.5)*.095);
   c.beginPath();c.moveTo(-r*.056,0);c.lineTo(l,.1);c.lineTo(0,r*.055);c.fillStyle=i%3?'#ffe9a8':'#fff6d8';c.fill();
   c.fillStyle='#ffdf86a6';for(let j=0;j<l*1.3;j++)c.fillRect(rand()*l,rand()*2.6-1.3,.85,.85);
   c.restore()
  }
  c.restore()
 }
 const origin=bg.getBoundingClientRect().top;
 const blocked=Array.from(document.querySelectorAll('.headline,.stage>*,h2,.choose,.options:not([hidden]),details')).map(el=>el.getBoundingClientRect());
 const spots=[];
 const positions=[];
 if(w>860)positions.push([w*.79,84,38]);
 for(let i=0;i<Math.ceil(h/300);i++){
  for(let j=0;j<w/11;j++)positions.push([rand()*w,(i+rand())*300,(w<700?20:34)*(.16+.84*rand()**2)]);
 }
 for(const [x,y,r] of positions){
  const pad=r*1.3+10;
  if(y>h||x<r*.5||x>w-r*.5)continue;
  if(blocked.some(b=>x>b.left-pad&&x<b.right+pad&&y>b.top-origin-pad&&y<b.bottom-origin+pad))continue;
  if(spots.some(([X,Y,R])=>Math.hypot(X-x,Y-y)<r+R+(w<700?52:92)))continue;
  spots.push([x,y,r]);seed=Math.floor(x*195+y*210)+1;star(x,y,r)
 }
 c.fillStyle='#ffedb9a1';for(let i=0;i<w*h/1700;i++){let r=rand()**4*1.5+.25;c.fillRect(rand()*w,rand()*h,r,r)}
}
let redraw;
new ResizeObserver(()=>{cancelAnimationFrame(redraw);redraw=requestAnimationFrame(paintNight)}).observe(document.body);

function model(id,large=false){
 const el=document.createElement('canvas'),ctx=el.getContext('2d'),s=2;
 el.width=220*s;el.height=540*s;
 let m={el,ctx,s,id,a:(id%2?-.43:.43),large,hold:false};
 if(large){
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);m.x=e.clientX;m.hold=true};
 el.onpointermove=e=>{if(el.hasPointerCapture(e.pointerId)){m.a+=(e.clientX-m.x)*.021;m.x=e.clientX;draw(m)}};
 
 }
 return m
}
function draw({ctx:c,s,id,a,large}){
 const im=imgs[id];if(!im.naturalWidth)return;
 c.setTransform(s,0,0,s,110*s,270*s);c.clearRect(-150,-270,300,540);
 const tilt=large?0:[-.1,-.08,.015,.09,-.09][id];c.rotate(tilt);
 const F=im.width/354, G=im.height/500, half=39.1;
 function p(f,u,y,r=1){
 let t=a+f*Math.PI/2,x=(2*u-1)*half*r,z=half*r;
 let d=z*Math.cos(t)-x*Math.sin(t);
 return [1.12*(x*Math.cos(t)+z*Math.sin(t)),y+.206*d]
 }
 function poly(pts){c.beginPath();pts.forEach(v=>c.lineTo(...v));c.closePath()}

 const layers=[[-229,-175,1,1],[-175,-142,1,.35],[-142,-107,.35,1],[-107,107,1,1],[107,142,1,.35],[142,175,.35,1],[175,229,1,1]];
 for(const y of [-142,142])ribbon(c,id,a,y,false);
 for(let back of [true,false]){
 for(let f=0;f<4;f++){
 let light=Math.cos(a+f*Math.PI/2);
 if((light<0)!==back||Math.abs(light)<.004)continue;
 for(let [y,b,r,R] of layers){
 if(back&&y!==-229)continue;
 let pts=[p(f,0,y,r),p(f,1,y,r),p(f,1,b,R),p(f,0,b,R)];
 c.save();c.beginPath();
 for(let side of [0,1]){
 let Y=side?b:y,rad=side?R:r,n=Math.abs(Y)===229?48:1;
 for(let j=0;j<=n;j++){
 let u=side?1-j/n:j/n,dy=n===1?0:Math.sign(Y)*(-7.3*Math.pow(Math.abs(u*3-Math.floor(u*3)-.5)*2,2));
 c.lineTo(...p(f,u,Y+dy,rad))
 }}
 c.closePath();c.clip();
 if(back){let g=c.createLinearGradient(0,-242,0,-203);g.addColorStop(0,'#fff2d6');g.addColorStop(1,'#614335');c.fillStyle=g;c.fillRect(-90,-250,180,90)}
 else{
 let n=r===R?1:13;
 for(let j=0;j<n;j++){
 let k=j/n,rr=r+(R-r)*(j+.5)/n,Y=y+(b-y)*k;
 let A=p(f,0,Y,rr),B=p(f,1,Y,rr);
 c.save();c.transform(B[0]-A[0],B[1]-A[1],0,1,...A);
 let ww=77*rr;
 c.drawImage(im,(12.35+78.25*f+(78.25-ww)/2)*F,(250+Y-.4)*G,ww*F,((b-y)/n+1)*G,-.003,-.5,1.006,(b-y)/n+1.1);c.restore();
 }
 let shade=Math.max(0,.27*(1-light)+.14*Math.sin(a+f*Math.PI/2));
 let g=c.createLinearGradient(...pts[0],...pts[1]);g.addColorStop(0,'rgba(255,235,202,.24)');g.addColorStop(.045,'rgba(255,255,255,.025)');g.addColorStop(.78,'rgba(0,0,0,.03)');g.addColorStop(1,'rgba(0,0,0,.19)');
 c.fillStyle=g;c.fillRect(-90,-250,180,500);c.fillStyle='rgba(12,2,0,'+shade+')';c.fillRect(-90,-250,180,500);
 if(r!==R){let h=c.createLinearGradient(0,y,0,b);h.addColorStop(0,r===1?'#fff5cf25':'#200700c0');h.addColorStop(1,R===1?'#0002':'#200700c0');c.fillStyle=h;c.fillRect(-90,-250,180,500)}
 }
 c.strokeStyle='#ffedcd66';c.lineWidth=.85;c.stroke();c.restore()
 }
 }}
 for(const y of [-142,142])ribbon(c,id,a,y,true)
}
// Satin ribbon in the local coordinate system of the neck.
function ribbon(c,id,a,y,front){
 const C=Math.cos(a),S=Math.sin(a),gold=id===0||id===1||id===2;
 const palette=gold?['#50220b','#96511a','#d5953c','#ffe19a','#fff3c9']:['#300016','#680021','#ab0631','#ed3d56','#ff9b9e'];
 const grad=(x,y,X,Y,...stops)=>{let g=c.createLinearGradient(x,y,X,Y);stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),palette[v]));return g};
 c.save();c.translate(0,y);
 if(front){
  const r=19+5*Math.abs(Math.sin(2*a));
  c.beginPath();c.roundRect(-r,-5,r*2,12,5);c.fillStyle=grad(-r,0,r,2,0,2,3,2,1,2,0);c.fill();
 }
 let t=Math.max(0,Math.min(1,(C+.45)/.9));t=t*t*(3-2*t);
 if(front&&!t||!front&&t===1){c.restore();return}
 c.globalAlpha=front?t:1-t;
 if(Math.abs(S)>.35){
  c.save();c.scale(Math.sign(S),1);
  c.beginPath();c.roundRect(11,-4+3*C,Math.max(1,33*Math.abs(S)-10),10,3);
  c.fillStyle=grad(0,-5,0,7,0,2,3,2,1);c.fill();c.restore()
 }
 const point=(x,h,d)=>[1.12*(x*C+d*S),h+.206*(d*C-x*S)];
 const paint=(path,fill)=>{c.fillStyle=fill;c.strokeStyle=palette[0];c.lineWidth=.48;c.stroke(path);c.fill(path)};
 for(const side of (S>0?[1,-1]:[-1,1])){
  const P=(x,h,d)=>point(x*side,h*(side===1?.94:1.04),d);
  const surface=(coords,colors)=>{
   let shape=new Path2D();shape.moveTo(...P(...coords[0]));
   for(let i=1;i<coords.length;i+=3)shape.bezierCurveTo(...P(...coords[i]),...P(...coords[i+1]),...P(...coords[i+2]));
   shape.closePath();paint(shape,colors)
  };
  const G=(from,to,...stops)=>grad(...P(...from),...P(...to),...stops);
  surface([[0,1,26],[14,2,32],[17,24,44],[31,30,54],[35,33,56],[39,34,56],[42,34,56],[39,36,55],[36,38,53],[34,39,52],[34,41,52],[34,44,52],[35,47,51],[13,40,47],[18,20,37],[-4,5,26]],G([0,5,26],[34,40,52],0,1,3,2,1,3,2,1));
  surface([[0,0,24],[9,-4,19],[32,-23,14],[37,-17,19],[41,-11,24],[42,5,25],[36,9,23],[27,14,18],[10,6,22],[0,2,24]],G([19,-18,22],[19,12,22],1,3,2,0,1,3,1));
  surface([[2,1,27],[15,-4,32],[31,-11,29],[37,-15,21],[43,-2,19],[35,12,20],[2,1,27]],G([6,0,25],[39,-5,24],1,0,1,0,2));
  surface([[1,-3,27],[13,-13,36],[32,-26,19],[37,-17,19],[42,-9,24],[19,-13,36],[5,4,30],[2,3,30],[1,1,29],[1,-3,27]],G([3,0,28],[37,-18,20],1,2,3,2,1,3,2));
  surface([[2,0,29],[12,4,34],[32,5,30],[39,-4,23],[37,13,23],[15,11,26],[2,4,29],[2,3,28],[2,2,28],[2,0,29]],G([17,0,28],[17,10,28],0,2,3,1));
 }
 let [x,h]=point(0,0,29),w=6+1.6*Math.abs(C);
 c.beginPath();c.roundRect(x-w,h-7,w*2,14,4);c.fillStyle=grad(x-w,h,x+w,h+2,1,3,2,1,0);c.fill();
 c.restore()
}
function active(group,n){
 Array.from(group.children).forEach((b,j)=>b.setAttribute('aria-pressed',j===n));
}
for(const id of order){
 const im=imgs[id]=new Image(),m=model(id,true),card=document.createElement('article');
 models.push(m);card.className='card';card.append($('#template').content.cloneNode(true));
 const local=sel=>card.querySelector(sel),stage=local('.stage'),views=local('.views'),sizes=local('.sizes'),files=local('.files');
 storyTitle(local('h2'),names[id]);card.setAttribute('aria-label',names[id]);
 m.el.tabIndex=0;m.el.setAttribute('aria-label',names[id]+'. Вращение мышью, пальцем или стрелками влево и вправо');
 const toggle=local('.choose'),options=local('.options');
 options.id='formats-'+id;toggle.setAttribute('aria-controls',options.id);
 const resume=()=>{m.hold=reduced;m.until=performance.now()+2400};
 m.hold=reduced;
 m.el.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();m.a+=e.key==='ArrowRight'?.2:-.2;resume();draw(m)}};
 m.el.onlostpointercapture=resume;
 function expand(open){
  options.hidden=!open;cancelAnimationFrame(redraw);redraw=requestAnimationFrame(paintNight);toggle.setAttribute('aria-expanded',open);
  toggle.querySelector('span').textContent=open?'Свернуть':'Выбрать';
  if(!open&&m.view)view(0)
 }
 toggle.onclick=()=>{
  const opening=options.hidden;
  if(opening)document.querySelectorAll('.choose[aria-expanded=true]').forEach(other=>other.click());
  expand(opening);
  if(opening)card.scrollIntoView({block:'nearest',behavior:reduced?'instant':'smooth'})
 };
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!options.hidden){expand(false);toggle.focus()}});
 im.onload=()=>{draw(m);if(m.view===1)view(1)};im.src='art/'+id+'.webp';
 function view(n){
  m.view=n;active(views,n);stage.replaceChildren();stage.className='stage';
  if(!n){stage.append(m.el);draw(m);cancelAnimationFrame(redraw);redraw=requestAnimationFrame(paintNight);return}
  let img=new Image();img.src=im.src;img.alt=names[id]+' — развёртка';
  if(n===1&&im.naturalWidth){
   img=document.createElement('canvas');img.width=524;img.height=716;
   img.getContext('2d').drawImage(im,43,490,524,716,0,0,524,716)
  }
  img.tabIndex=0;img.setAttribute('aria-label','Увеличить или уменьшить изображение');img.className='flat';img.onclick=()=>stage.classList.toggle('zoom');
  img.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();img.click()}};
  stage.append(img);cancelAnimationFrame(redraw);redraw=requestAnimationFrame(paintNight)
 }
 const download=local('.load'),formats=['PDF','SVG','PSD','PNG','JPG'];
 let format=0,paper='A4';
 function selectFile(index){
  format=index;active(files,index);
  download.setAttribute('aria-label','Загрузить '+names[id]+' '+paper+' '+formats[index]);
 }
 for(const [index,ext] of formats.entries()){
  const button=document.createElement('button');button.textContent=ext;
  button.onclick=()=>selectFile(index);files.append(button)
 }
 download.onclick=()=>{const ext=formats[format].toLowerCase();saveFile(download,id+'-'+paper+'.'+ext,names[id]+'-'+paper+'.'+ext)};
 function size(n){
  active(sizes,n);paper=n?'A3':'A4';
  local('.info').textContent=(n?'65,6 × 65,6 × 179,8':'46,4 × 46,4 × 127,1')+' мм без хвостиков';
  selectFile(format)
 }
 for(let [group,fn] of [[views,view],[sizes,size]])Array.from(group.children).forEach((b,i)=>b.onclick=()=>fn(i));
 view(0);size(0);$('#shelf').append(card)
}
let last=0;
function tick(t){
 requestAnimationFrame(tick);if(t-last<40)return;
 let dt=Math.min(65,t-last);last=t;
 
 for(let m of models){
  if(m.view||m.hold||t<m.until)continue;
  const r=m.el.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)continue;
  m.a+=dt*.00019;draw(m)
 }}
requestAnimationFrame(tick);

const parts={"0-A3.jpg": 3, "0-A3.pdf": 3, "0-A3.png": 3, "0-A3.psd": 4, "0-A3.svg": 3, "0-A4.jpg": 2, "0-A4.pdf": 3, "0-A4.png": 2, "0-A4.psd": 2, "0-A4.svg": 2, "1-A3.jpg": 3, "1-A3.pdf": 2, "1-A3.png": 6, "1-A3.psd": 7, "1-A3.svg": 6, "1-A4.jpg": 2, "1-A4.pdf": 2, "1-A4.png": 2, "1-A4.psd": 3, "1-A4.svg": 2, "2-A3.jpg": 1, "2-A3.pdf": 1, "2-A3.png": 1, "2-A3.psd": 1, "2-A3.svg": 1, "2-A4.jpg": 1, "2-A4.pdf": 1, "2-A4.png": 1, "2-A4.psd": 1, "2-A4.svg": 1, "3-A3.jpg": 3, "3-A3.pdf": 2, "3-A3.png": 5, "3-A3.psd": 6, "3-A3.svg": 5, "3-A4.jpg": 2, "3-A4.pdf": 2, "3-A4.png": 2, "3-A4.psd": 3, "3-A4.svg": 2, "4-A3.jpg": 1, "4-A3.pdf": 1, "4-A3.png": 1, "4-A3.psd": 1, "4-A3.svg": 1, "4-A4.jpg": 1, "4-A4.pdf": 1, "4-A4.png": 1, "4-A4.psd": 1, "4-A4.svg": 1};
async function saveFile(btn,name,filename){
 if(btn.disabled)return;
 const label=btn.querySelector('span'),title=label.textContent;btn.disabled=true;label.textContent='Загрузка…';
 try{
  const chunks=await Promise.all(Array.from({length:parts[name]},async(_,i)=>{
    const res=await fetch('data/'+name+'.'+i+'.bin');
    if(!res.ok)throw Error('HTTP '+res.status);
    return res.arrayBuffer()
  }));
  const stream=new Blob(chunks).stream().pipeThrough(new DecompressionStream('deflate'));
  const file=await new Response(stream).blob(),a=document.createElement('a');
  a.download=filename;a.href=URL.createObjectURL(file);document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 }catch{alert('Не удалось скачать файл. Проверьте подключение и повторите попытку в современной версии браузера.')}
 finally{btn.disabled=false;label.textContent=title}
}
