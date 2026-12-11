const NUM="919376128435";
const wl=t=>"https://wa.me/"+NUM+"?text="+encodeURIComponent(t);
const $=id=>document.getElementById(id);
const ld=$("ld"),t0=Date.now();
const done=()=>{if(ld)ld.classList.add("hide");document.body.classList.add("ready")};
if(ld){addEventListener("load",()=>setTimeout(done,Math.max(0,2200-(Date.now()-t0))));setTimeout(done,6000)}else done();
const msg=wl("Hello Rushabh Enterprise, I would like to enquire about your car accessories.");
[$("enq"),$("wa")].forEach(a=>{if(a)a.href=msg});
const nv=$("nv");if($("bg")){$("bg").onclick=()=>nv.classList.toggle("open");nv.onclick=()=>nv.classList.remove("open")}
const hd=$("hd"),bar=$("bar");
addEventListener("scroll",()=>{hd.classList.toggle("sc",scrollY>20);const h=document.documentElement.scrollHeight-innerHeight;bar.style.width=(h>0?scrollY/h*100:0)+"%"},{passive:true});
function count(e){const n=+e.dataset.n,s=e.dataset.s||"";let c=0;const st=n/40;const iv=setInterval(()=>{c+=st;if(c>=n){c=n;clearInterval(iv)}e.textContent=Math.round(c)+s},60)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");const x=e.target;setTimeout(()=>{x.style.transitionDelay=""},2600);io.unobserve(x)}}),{threshold:.12});
document.querySelectorAll(".rv").forEach(e=>io.observe(e));
const io2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const x=e.target;x.classList.add("in");const b=x.querySelector("b");if(b.dataset.n)setTimeout(()=>count(b),500);io2.unobserve(x)}}),{threshold:.6});
document.querySelectorAll(".stat:not(.fix)").forEach(e=>io2.observe(e));
const EX=["jpg","jpeg","png","webp"];
const tryImg=u=>new Promise(r=>{const m=new Image();m.onload=()=>r(u);m.onerror=()=>r(null);m.src=u});
const tryVid=u=>new Promise(r=>{const v=document.createElement("video");let tm;const f=ok=>{clearTimeout(tm);r(ok)};tm=setTimeout(()=>f(false),6000);v.preload="metadata";v.onloadedmetadata=()=>f(true);v.onerror=()=>f(false);v.src=u});
async function findImgs(base,slug){const o=[];for(let i=1;i<=8;i++){let f=null;for(const x of EX){f=await tryImg(base+"images/"+slug+"/"+i+"."+x);if(f)break}if(!f)break;o.push({t:"i",u:f})}return o}
async function findVids(base,slug){const o=[];for(let i=1;i<=3;i++){const u=base+"videos/"+slug+"/"+i+".mp4";if(!(await tryVid(u)))break;o.push({t:"v",u})}return o}
window.imgFb=function(i){const e=["jpeg","png","webp"],n=+i.dataset.n||0;if(n<e.length){i.dataset.n=n+1;i.src=i.src.replace(/\.[a-z]+$/i,"."+e[n])}else i.remove()};
function initSlider(el){
 const slug=el.dataset.slug,base=el.dataset.base||"",icon=el.dataset.icon||"";
 Promise.all([findImgs(base,slug),findVids(base,slug)]).then(rs=>{
  let it=rs.flat();if(!it.length)it=[{t:"p"}];
  const sl=x=>x.t=="i"?`<div class="sl-slide"><img src="${x.u}" alt=""></div>`:x.t=="v"?`<div class="sl-slide"><video src="${x.u}" controls playsinline preload="metadata"></video></div>`:`<div class="sl-slide"><span class="ph">${icon}</span><small>Photos &amp; videos coming soon</small></div>`;
  const many=it.length>1;
  el.innerHTML=`<div class="sl-view"><div class="sl-track">${it.map(sl).join("")}</div></div>`+(many?`<button class="sl-btn sl-prev" aria-label="Previous">&#10094;</button><button class="sl-btn sl-next" aria-label="Next">&#10095;</button><div class="sl-dots">${it.map(()=>"<i></i>").join("")}</div>`:"");
  if(!many)return;
  const tr=el.querySelector(".sl-track"),ds=[...el.querySelectorAll(".sl-dots i")];let k=0;
  const go=n=>{k=(n+it.length)%it.length;tr.style.transform=`translateX(-${k*100}%)`;el.querySelectorAll("video").forEach(v=>v.pause());ds.forEach((d,j)=>d.classList.toggle("on",j==k))};
  el.querySelector(".sl-prev").onclick=()=>go(k-1);el.querySelector(".sl-next").onclick=()=>go(k+1);
  ds.forEach((d,j)=>d.onclick=()=>go(j));go(0);
  let sx=0;el.addEventListener("touchstart",e=>{sx=e.touches[0].clientX},{passive:true});
  el.addEventListener("touchend",e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)go(d<0?k+1:k-1)});
 })}
document.querySelectorAll(".slider").forEach(initSlider);
const pv=[...document.querySelectorAll(".pview")];
if(pv.length){const mv=$("mainv");const route=()=>{const h=location.hash.slice(1),p=h&&pv.find(x=>x.id===h);
 if(p){mv.hidden=true;pv.forEach(x=>x.hidden=x!==p);scrollTo(0,0)}else{mv.hidden=false;pv.forEach(x=>x.hidden=true);const t=h&&$(h);if(t)t.scrollIntoView();else if(!h)scrollTo(0,0)}};
 addEventListener("hashchange",route);route()}
