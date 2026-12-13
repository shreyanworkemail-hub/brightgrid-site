const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const posts = await fetch('https://brightgrid.co.in/media/flagship/posts.json',{cache:'no-store'}).then(r=>r.json());
const p = posts.find(x=>x.n===N);
const setv=(el,v)=>{const proto=el.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(proto,'value').set.call(el,v); el.dispatchEvent(new Event('input',{bubbles:true})); el.dispatchEvent(new Event('change',{bubbles:true}));};
for(let i=0;i<40 && ![...document.querySelectorAll('button,a')].some(b=>/^\+? ?New post$/.test(b.innerText.trim()));i++) await sleep(250);
[...document.querySelectorAll('button,a')].find(b=>/^\+? ?New post$/.test(b.innerText.trim())).click();
for(let i=0;i<30 && !document.querySelector('textarea[placeholder^="Write a caption"]');i++) await sleep(200);
const typeName = p.kind==='reel'?'Reel':(p.images.length>1?'Carousel':'Post');
[...document.querySelectorAll('button')].find(b=>b.innerText.startsWith(typeName+'\n')).click(); await sleep(500);
const inp=document.querySelector('input[type=file]');
const dt=new DataTransfer();
const files = p.kind==='reel'?[p.video]:p.images;
for (const f of files){const b=await fetch('https://brightgrid.co.in/media/flagship/'+f).then(r=>r.blob()); dt.items.add(new File([b],f,{type:p.kind==='reel'?'video/mp4':'image/jpeg'}));}
inp.files=dt.files; inp.dispatchEvent(new Event('change',{bubbles:true}));
await sleep(2000);
setv(document.querySelector('textarea[placeholder^="Write a caption"]'), p.caption);
setv(document.querySelector('input[type=date]'), p.iso.slice(0,10));
setv(document.querySelector('input[type=time]'), p.iso.slice(11,16));
let b; for(let i=0;i<120;i++){ b=[...document.querySelectorAll('button')].find(x=>x.innerText.trim()==='Schedule'); if(b && !b.disabled && !/Uploading|Checking|Processing/.test(document.body.innerText)) break; await sleep(1000);}
const info=(document.body.innerText.match(/(Item \d+|Video|Photo) · [^\n]*/g)||[]).length;
const failed=/Failed to fetch|failed/i.test(document.body.innerText);
const ok = b && !b.disabled && !failed && info >= (p.kind==='reel'?1:files.length);
if(ok){ b.click(); for(let i=0;i<30 && location.pathname!=='/creator/schedule';i++) await sleep(500); }
return JSON.stringify({N, ok, failed, info, want:files.length, path:location.pathname});