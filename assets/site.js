/* Tangled in Rizz: shared script for index.html, shop.html and custom.html. Each block runs only if its page elements exist. */
/* ============ CONFIG: edit these ============ */
const CONFIG = {
  whatsapp: "919999999999",           // TODO: business WhatsApp number, country code first, digits only
  whatsappDisplay: "+91 99999 99999", // TODO: shown to visitors
  freeShippingAbove: 1999
};

/* ============ DATA (placeholder prices: edit freely) ============ */
const PRODUCTS = [
  {id:"p-grand",  name:"Grand Forever Bouquet", cat:"Bouquets", price:2999, img:"bouquet.jpg", pos:"50% 40%", badge:"Best-seller", note:"Roses, sunflowers, daisies, lavender and baby's breath in ivory and gold wrap."},
  {id:"p-sunny",  name:"Sunny Tulip Bouquet", cat:"Bouquets", price:1499, img:"bouquet-pastel.jpg", pos:"50% 50%", note:"Pink tulips, sunflowers and daisies in kraft wrap with a satin bow."},
  {id:"p-rosekc", name:"Wine Rose Keychain", cat:"Keychains", price:199, img:"rose-keychain.jpg", pos:"50% 55%", badge:"Gift under ₹200", note:"Rolled rose with a leaf on a silver ring."},
  {id:"p-cherry", name:"Cherry Pair Keychain", cat:"Keychains", price:229, img:"burgundy-set.jpg", pos:"72% 85%", note:"Two plump crochet cherries with stitched leaves."},
  {id:"p-cover",  name:"Wine Rose Phone Cover", cat:"Covers & Pouches", price:749, img:"burgundy-set.jpg", pos:"28% 50%", note:"Made to fit your phone model. Tell us which one at checkout."},
  {id:"p-pouch",  name:"Scallop Envelope Pouch", cat:"Covers & Pouches", price:599, img:"burgundy-set.jpg", pos:"70% 25%", note:"Wine pouch with an ivory scallop edge and a gold bow."},
  {id:"p-granny", name:"Noir Granny-Square Bag", cat:"Bags", price:1399, img:"bag-bookmarks.jpg", pos:"25% 50%", note:"Black, grey and white squares with a long strap."},
  {id:"p-tote",   name:"Berry Granny Tote", cat:"Bags", price:1499, img:"tote-hat.jpg", pos:"30% 45%", note:"Raspberry, mustard and sage squares. Fits a laptop."},
  {id:"p-sunbm",  name:"Sunflower Bookmark", cat:"Bookmarks", price:179, img:"bag-bookmarks.jpg", pos:"75% 25%", note:"A sunflower on a stem that sits on the page."},
  {id:"p-braid",  name:"Braided Bookmark with Blossom", cat:"Bookmarks", price:149, img:"bag-bookmarks.jpg", pos:"80% 80%", note:"Forest-green braid with a little pink flower. Popular for the Quran and journals."},
];
const FLOWERS = [
  {k:"rose",      name:"Rolled rose",     price:149, color:"#C2465E"},
  {k:"sunflower", name:"Sunflower",       price:169, color:"#E2A72E"},
  {k:"daisy",     name:"Daisy",           price:99,  color:"#F7F3EA"},
  {k:"tulip",     name:"Tulip",           price:129, color:"#E89AAE"},
  {k:"lavender",  name:"Lavender stem",   price:89,  color:"#8E3A8C"},
  {k:"babys",     name:"Baby's breath",   price:69,  color:"#FFFFFF"}
];
const WRAPS = [
  {k:"ivory", name:"Ivory & gold", price:149, color:"#F4EDE1", edge:"#C9A15B"},
  {k:"blush", name:"Blush",        price:149, color:"#EFC9C3", edge:"#D99A90"},
  {k:"kraft", name:"Kraft",        price:99,  color:"#C9A27A", edge:"#A97E55"},
  {k:"noir",  name:"Noir",         price:179, color:"#2A2224", edge:"#C9A15B"}
];
const RIBBONS = [
  {k:"gold", name:"Gold satin", color:"#C9A15B"},
  {k:"wine", name:"Wine velvet", color:"#6E1F30"},
  {k:"blush",name:"Blush satin", color:"#E7A9B4"},
  {k:"ivory",name:"Ivory",      color:"#F6F0E6"}
];
const EXTRAS = [
  {k:"lights", name:"Fairy lights", price:149},
  {k:"box",    name:"Keepsake box", price:199},
  {k:"note",   name:"Handwritten note", price:0}
];

/* ============ helpers ============ */
const $ = s => document.querySelector(s);
const inr = n => "₹" + n.toLocaleString("en-IN");
const store = {
  get(k, d){ try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch(e){ return d; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
};
function toast(msg){ const t=$("#toast"); t.textContent=msg; t.hidden=false; clearTimeout(toast._t); toast._t=setTimeout(()=>t.hidden=true, 2200); }
$("#yr").textContent = new Date().getFullYear();

/* ============ nav ============ */
$("#menuBtn").addEventListener("click", e => { const n=$("#nav"); const o=n.classList.toggle("open"); e.currentTarget.setAttribute("aria-expanded", o); });
$("#nav").addEventListener("click", e => { if(e.target.tagName==="A"){ $("#nav").classList.remove("open"); $("#menuBtn").setAttribute("aria-expanded", false);} });

/* ============ shop page ============ */
if($("#productGrid")){
const CATS = ["All", ...new Set(PRODUCTS.map(p=>p.cat))];
let activeCat = "All";
function renderFilters(){
  $("#filters").innerHTML = CATS.map(c=>`<button class="chip" type="button" aria-pressed="${c===activeCat}" data-cat="${c}">${c}</button>`).join("");
}
function renderProducts(){
  const list = PRODUCTS.filter(p=>activeCat==="All"||p.cat===activeCat);
  $("#productGrid").innerHTML = list.map(p=>`
    <article class="card">
      <div class="card-media" data-tilt>
        <img src="assets/img/${p.img}" alt="${p.name}" loading="lazy" style="object-position:${p.pos}">
        ${p.badge?`<span class="badge">${p.badge}</span>`:""}
      </div>
      <div class="card-row"><h3>${p.name}</h3><span class="price">${inr(p.price)}</span></div>
      <p>${p.note}</p>
      <button class="btn btn--ghost btn--sm" type="button" data-add="${p.id}">Add to bag</button>
    </article>`).join("");
  bindTilt();
}
$("#filters").addEventListener("click", e=>{ const b=e.target.closest("[data-cat]"); if(!b) return; activeCat=b.dataset.cat; renderFilters(); renderProducts(); history.replaceState(null,"",activeCat==="All"?"shop.html":"shop.html?cat="+encodeURIComponent(activeCat)); });
const qCat=new URLSearchParams(location.search).get("cat"); if(qCat && CATS.includes(qCat)) activeCat=qCat;
renderFilters(); renderProducts();
}

/* ============ home: shop-by-category bubbles ============ */
(function cats(){
  const host=$("#catBubbles"); if(!host) return;
  const IMG={"Bouquets":["bouquet.jpg","50% 40%"],"Keychains":["rose-keychain.jpg","50% 60%"],"Covers & Pouches":["burgundy-set.jpg","30% 50%"],"Bags":["tote-hat.jpg","30% 45%"],"Bookmarks":["bag-bookmarks.jpg","75% 30%"]};
  const cats=[...new Set(PRODUCTS.map(p=>p.cat))];
  host.insertAdjacentHTML("afterbegin", cats.map(c=>{ const from=Math.min(...PRODUCTS.filter(p=>p.cat===c).map(p=>p.price)); const im=IMG[c]||[PRODUCTS.find(p=>p.cat===c).img,"50% 50%"];
    return `<a class="cat" href="shop.html?cat=${encodeURIComponent(c)}"><span class="bub"><img src="assets/img/${im[0]}" alt="" loading="lazy" style="object-position:${im[1]}"></span><b>${c}</b><small>From ${inr(from)}</small></a>`; }).join(""));
  // scrolling ribbon: a second copy of the items (hidden from screen readers and Tab) makes the loop seamless
  const clone=document.createElement("div"); clone.className="cat-set"; clone.setAttribute("aria-hidden","true");
  clone.innerHTML=host.innerHTML; clone.querySelectorAll("a").forEach(a=>a.tabIndex=-1);
  const first=document.createElement("div"); first.className="cat-set"; while(host.firstChild) first.appendChild(host.firstChild);
  host.append(first, clone);

  // auto-scroll gently; stop while the visitor hovers, touches, drags, scrolls or tabs in; resume after they let go
  const rib=host.parentElement; if(!rib) return;
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  let paused=false, resumeT=0, pos=0, last=0, visible=true, drag=null, moved=false;
  const half=()=>first.getBoundingClientRect().width;
  const pause=()=>{ paused=true; clearTimeout(resumeT); };
  const resume=(ms)=>{ clearTimeout(resumeT); resumeT=setTimeout(()=>{ paused=false; pos=rib.scrollLeft; }, ms); };
  const wrap=()=>{ if(reduce) return; const h=half(); if(h<=0) return; if(rib.scrollLeft>=h) rib.scrollLeft-=h; else if(rib.scrollLeft<=0 && paused) rib.scrollLeft+=h; };
  rib.addEventListener("pointerenter", e=>{ if(e.pointerType==="mouse") pause(); });
  rib.addEventListener("pointerleave", e=>{ if(e.pointerType==="mouse" && !drag) resume(600); });
  rib.addEventListener("touchstart", pause, {passive:true});
  rib.addEventListener("touchend", ()=>resume(2500), {passive:true});
  rib.addEventListener("wheel", ()=>{ pause(); resume(2500); }, {passive:true});
  rib.addEventListener("focusin", pause);
  rib.addEventListener("focusout", ()=>resume(1500));
  rib.addEventListener("scroll", ()=>{ if(paused){ wrap(); pos=rib.scrollLeft; } }, {passive:true});
  // mouse drag (touch screens already swipe natively)
  rib.addEventListener("pointerdown", e=>{ if(e.pointerType!=="mouse" || e.button!==0) return; pause(); drag={x:e.clientX, s:rib.scrollLeft}; moved=false; });
  addEventListener("pointermove", e=>{ if(!drag) return; const dx=e.clientX-drag.x; if(Math.abs(dx)>4){ moved=true; rib.classList.add("dragging"); } rib.scrollLeft=drag.s-dx; });
  addEventListener("pointerup", e=>{ if(!drag) return; drag=null; rib.classList.remove("dragging"); if(!rib.matches(":hover")) resume(1500); });
  rib.addEventListener("click", e=>{ if(moved){ e.preventDefault(); e.stopPropagation(); moved=false; } }, true);
  rib.addEventListener("dragstart", e=>e.preventDefault());
  if(reduce) return;
  if("IntersectionObserver" in window) new IntersectionObserver(es=>{ visible=es[0].isIntersecting; }).observe(rib);
  const speed=matchMedia("(max-width: 600px)").matches ? 26 : 34; // px per second
  function tick(t){
    const dt=last ? Math.min(t-last,64)/1000 : 0; last=t;
    if(!paused && visible && !document.hidden){ pos+=speed*dt; const h=half(); if(h>0 && pos>=h) pos-=h; rib.scrollLeft=pos; }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();

/* ============ custom: builder / request tabs ============ */
function showCustomTab(which){
  const build=which!=="req";
  $("#tabBuild").setAttribute("aria-selected", build); $("#tabReq").setAttribute("aria-selected", !build);
  $("#panelBuild").hidden=!build; $("#panelReq").hidden=build;
  if(build && typeof drawBouquet==="function") drawBouquet();
}
if($("#tabBuild")){
  $("#tabBuild").addEventListener("click", ()=>showCustomTab("build"));
  $("#tabReq").addEventListener("click", ()=>showCustomTab("req"));
}

/* subtle 3D tilt on product images */
function bindTilt(){
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || matchMedia("(hover: none)").matches) return;
  document.querySelectorAll("[data-tilt]").forEach(el=>{
    el.addEventListener("pointermove", e=>{ const r=el.getBoundingClientRect(); const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5; el.style.transform=`rotateY(${x*10}deg) rotateX(${-y*10}deg)`; });
    el.addEventListener("pointerleave", ()=>{ el.style.transform=""; });
  });
}

/* ============ cart ============ */
const CATALOG = {};
PRODUCTS.forEach(p=>CATALOG[p.id]={name:p.name, price:p.price, img:"assets/img/"+p.img, kind:"Handmade"});
let cart = store.get("tir-cart", []).filter(l => l.custom || CATALOG[l.id]);
function saveCart(){ store.set("tir-cart", cart); renderCart(); }
function addToCart(id){
  const line = cart.find(l=>l.id===id && !l.custom);
  if(line) line.qty++; else cart.push({id, qty:1});
  saveCart(); toast("Added: " + CATALOG[id].name);
}
function lineInfo(l){ return l.custom ? l.custom : CATALOG[l.id]; }
function renderCart(){
  const count = cart.reduce((a,l)=>a+l.qty,0);
  $("#cartCount").textContent = count;
  const tc=$("#tabCount"); if(tc){ tc.textContent=count; tc.hidden=!count; }
  const sub = cart.reduce((a,l)=>a+lineInfo(l).price*l.qty,0);
  $("#subtotal").textContent = inr(sub);
  $("#checkout").disabled = !cart.length;
  $("#cartItems").innerHTML = cart.length ? cart.map((l,i)=>{ const it=lineInfo(l); return `
    <div class="line">
      <img src="${it.img}" alt="">
      <div style="min-width:0"><b>${it.name}</b><small>${it.kind}${it.detail?" · "+it.detail:""}</small>
        <div class="stepper"><button type="button" data-dec="${i}" aria-label="Decrease">−</button><output>${l.qty}</output><button type="button" data-inc="${i}" aria-label="Increase">+</button></div></div>
      <span class="price">${inr(it.price*l.qty)}</span>
    </div>`;}).join("") : `<div class="empty"><b>Your bag is empty.</b><span>Add a bouquet or a keepsake and it will show up here.</span></div>`;
}
document.addEventListener("click", e=>{
  const a = e.target.closest("[data-add]"); if(a){ addToCart(a.dataset.add); return; }
  const inc = e.target.closest("[data-inc]"); if(inc){ cart[+inc.dataset.inc].qty++; saveCart(); return; }
  const dec = e.target.closest("[data-dec]"); if(dec){ const i=+dec.dataset.dec; cart[i].qty--; if(cart[i].qty<=0) cart.splice(i,1); saveCart(); }
});
/* dialogs: keep keyboard focus inside while open, return it to the opener on close */
let lastFocus=null;
function trapFocus(box){
  box.addEventListener("keydown", e=>{
    if(e.key!=="Tab") return;
    const f=[...box.querySelectorAll('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])')].filter(x=>x.offsetParent!==null);
    if(!f.length) return; const first=f[0], last=f[f.length-1];
    if(e.shiftKey && document.activeElement===first){ e.preventDefault(); last.focus(); }
    else if(!e.shiftKey && document.activeElement===last){ e.preventDefault(); first.focus(); }
  });
}
trapFocus($("#drawer")); trapFocus($("#sheet"));
function openCart(){ lastFocus=document.activeElement; $("#drawer").hidden=false; $("#scrim").hidden=false; $("#closeCart").focus(); }
function closeCart(){ if($("#drawer").hidden) return; $("#drawer").hidden=true; $("#scrim").hidden=true; if(lastFocus && document.contains(lastFocus)) lastFocus.focus(); }
$("#cartBtn").addEventListener("click", openCart);
$("#tabCart").addEventListener("click", openCart);
$("#closeCart").addEventListener("click", closeCart);
$("#scrim").addEventListener("click", closeCart);
document.addEventListener("keydown", e=>{ if(e.key==="Escape"){ if(!$("#sheet").hidden) closeSheet(); else closeCart(); } });
$("#checkout").addEventListener("click", ()=>{
  const sub = cart.reduce((a,l)=>a+lineInfo(l).price*l.qty,0);
  const lines = cart.map(l=>{ const it=lineInfo(l); return `• ${it.name}${it.detail?" ("+it.detail+")":""} × ${l.qty} = ${inr(it.price*l.qty)}`; });
  const msg = `Hi Tangled in Rizz! I'd like to order:\n\n${lines.join("\n")}\n\nSubtotal: ${inr(sub)}${sub>=CONFIG.freeShippingAbove?" (free shipping)":""}\n\nName:\nDelivery address + PIN:\n`;
  closeCart(); showSheet(msg);
});
renderCart();

/* ============ WhatsApp hand-off ============ */
const waUrl = text => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
$("#waLink").href = waUrl("Hi Tangled in Rizz!"); $("#waLink").target="_blank"; $("#waLink").rel="noopener";
$("#waNumberText").textContent = CONFIG.whatsappDisplay;
let sheetReturn=null;
function showSheet(text){
  sheetReturn = $("#drawer").hidden ? document.activeElement : null;
  $("#sheetText").textContent = text; $("#sheetOpen").href = waUrl(text);
  $("#sheet").hidden=false; $("#sheetOpen").focus();
}
function closeSheet(){ $("#sheet").hidden=true; const t = sheetReturn && document.contains(sheetReturn) ? sheetReturn : lastFocus; if(t && document.contains(t)) t.focus(); }
$("#sheetClose").addEventListener("click", closeSheet);
$("#sheet").addEventListener("click", e=>{ if(e.target.id==="sheet") closeSheet(); });
$("#sheetCopy").addEventListener("click", ()=>{
  const text=$("#sheetText").textContent;
  const sel=()=>{ const r=document.createRange(); r.selectNodeContents($("#sheetText")); const s=getSelection(); s.removeAllRanges(); s.addRange(r); toast("Selected: press Ctrl/Cmd + C"); };
  try { navigator.clipboard.writeText(text).then(()=>toast("Message copied"), sel); } catch(e){ sel(); }
});

/* ============ mobile tab bar: mark the current page ============ */
(function(){
  const page=document.body.dataset.page;
  document.querySelectorAll(".tabbar [data-tab]").forEach(t=>t.classList.toggle("on", t.dataset.tab===page));
})();

/* ============ custom request form (custom page) ============ */
if($("#customForm")){
$("#cRef").addEventListener("change", e=>{ const f=e.target.files[0]; $("#cRefNote").textContent = f ? `“${f.name}” selected. Attach it in WhatsApp after you send the message.` : "You'll attach this in WhatsApp after you send the message."; });
$("#customForm").addEventListener("submit", e=>{
  e.preventDefault();
  const f = e.target, v = n => f.elements[n].value.trim();
  const missing = ["name","phone"].filter(n=>!v(n));
  ["name","phone"].forEach(n=>{ const bad=missing.includes(n); f.elements[n].closest(".field").classList.toggle("invalid", bad); f.elements[n].setAttribute("aria-invalid", bad); });
  if(missing.length){ f.elements[missing[0]].focus(); return; }
  const msg = `Hi Tangled in Rizz! Custom order request:\n\nName: ${v("name")}\nWhatsApp: ${v("phone")}\nMake: ${v("type")} × ${v("qty")||1}\nNeeded by: ${v("date")||"Flexible"}\nBudget: ${v("budget")}\nColours: ${v("colours")||"Open to suggestions"}\n\nIdea: ${v("idea")||"-"}${f.elements.ref.files[0]?"\n\n(I'll attach a reference photo.)":""}`;
  showSheet(msg);
});
}

["cName","cPhone"].forEach(id=>{ const el=$("#"+id); if(el) el.addEventListener("input", ()=>{ if(el.value.trim()){ el.closest(".field").classList.remove("invalid"); el.removeAttribute("aria-invalid"); } }); });

/* ============ bouquet builder ============ */
const B = store.get("tir-bouquet", null) || {counts:{rose:3,sunflower:2,daisy:3,tulip:0,lavender:2,babys:3}, wrap:"ivory", ribbon:"gold", extras:["note"]};
function renderBuilderControls(){
  $("#flowerRows").innerHTML = FLOWERS.map(f=>`
    <div class="frow">
      <span class="sw" style="background:${f.color}"></span>
      <span class="nm">${f.name}<small>${inr(f.price)} each</small></span>
      <span class="stepper"><button type="button" data-fl="${f.k}" data-d="-1" aria-label="One fewer ${f.name}">−</button><output>${B.counts[f.k]||0}</output><button type="button" data-fl="${f.k}" data-d="1" aria-label="One more ${f.name}">+</button></span>
      <span class="lt">${inr((B.counts[f.k]||0)*f.price)}</span>
    </div>`).join("");
  $("#wrapOpts").innerHTML = WRAPS.map(w=>`<button type="button" class="opt" data-wrap="${w.k}" aria-pressed="${B.wrap===w.k}"><i style="background:${w.color}"></i>${w.name} · ${inr(w.price)}</button>`).join("");
  $("#ribbonOpts").innerHTML = RIBBONS.map(r=>`<button type="button" class="opt" data-ribbon="${r.k}" aria-pressed="${B.ribbon===r.k}"><i style="background:${r.color}"></i>${r.name}</button>`).join("");
  $("#extraOpts").innerHTML = EXTRAS.map(x=>`<button type="button" class="opt" data-extra="${x.k}" aria-pressed="${B.extras.includes(x.k)}">${x.name}${x.price?" · "+inr(x.price):" · free"}</button>`).join("");
}
function bouquetTotal(){
  const f = FLOWERS.reduce((a,fl)=>a+(B.counts[fl.k]||0)*fl.price,0);
  const w = WRAPS.find(x=>x.k===B.wrap).price;
  const x = EXTRAS.filter(e=>B.extras.includes(e.k)).reduce((a,e)=>a+e.price,0);
  return f+w+x;
}
function stems(){ return FLOWERS.reduce((a,f)=>a+(B.counts[f.k]||0),0); }
function bouquetSummary(){
  return FLOWERS.filter(f=>B.counts[f.k]).map(f=>`${B.counts[f.k]} ${f.name.toLowerCase()}`).join(", ") + `; ${WRAPS.find(w=>w.k===B.wrap).name} wrap, ${RIBBONS.find(r=>r.k===B.ribbon).name.toLowerCase()} ribbon` + (B.extras.length?"; "+EXTRAS.filter(e=>B.extras.includes(e.k)).map(e=>e.name.toLowerCase()).join(", "):"");
}
function updateBuilder(){ store.set("tir-bouquet", B); renderBuilderControls(); $("#bTotal").textContent = inr(bouquetTotal()); drawBouquet(); }
$("#custom") && $("#custom").addEventListener("click", e=>{
  const fl = e.target.closest("[data-fl]");
  if(fl){ const k=fl.dataset.fl; B.counts[k]=Math.max(0,Math.min(12,(B.counts[k]||0)+(+fl.dataset.d))); updateBuilder(); return; }
  const w = e.target.closest("[data-wrap]"); if(w){ B.wrap=w.dataset.wrap; updateBuilder(); return; }
  const r = e.target.closest("[data-ribbon]"); if(r){ B.ribbon=r.dataset.ribbon; updateBuilder(); return; }
  const x = e.target.closest("[data-extra]"); if(x){ const k=x.dataset.extra; B.extras = B.extras.includes(k)?B.extras.filter(v=>v!==k):[...B.extras,k]; updateBuilder(); }
});
$("#bAdd") && $("#bAdd").addEventListener("click", ()=>{
  if(!stems()){ toast("Add at least one flower first."); return; }
  cart.push({id:"custom-"+Date.now(), qty:1, custom:{name:"Custom forever bouquet", price:bouquetTotal(), img:"assets/img/bouquet.jpg", kind:"Made to order", detail:bouquetSummary()}});
  saveCart(); toast("Custom bouquet added to your bag");
});
$("#bAsk") && $("#bAsk").addEventListener("click", ()=>{
  showSheet(`Hi Tangled in Rizz! I designed a bouquet on your website:\n\n${bouquetSummary()}\n\nEstimated total: ${inr(bouquetTotal())}\n\nNeeded by:\nDelivery PIN code:`);
});

/* canvas drawing of the bouquet */
function rng(seed){ return ()=>{ seed=(seed*16807)%2147483647; return (seed-1)/2147483646; }; }
function drawBouquet(){
  const c=$("#bouquetCanvas"), x=c.getContext("2d"), W=c.width, H=c.height;
  x.clearRect(0,0,W,H);
  const wrap=WRAPS.find(w=>w.k===B.wrap), rib=RIBBONS.find(r=>r.k===B.ribbon);
  const cx=W/2, tie=H*0.74;
  // back paper fan
  x.save();
  for(let i=-3;i<=3;i++){
    x.beginPath(); x.moveTo(cx,tie+30);
    const a=i*0.26 - Math.PI/2, len=H*0.62;
    x.lineTo(cx+Math.cos(a-0.16)*len, tie+30+Math.sin(a-0.16)*len);
    x.quadraticCurveTo(cx+Math.cos(a)*len*1.06, tie+30+Math.sin(a)*len*1.06, cx+Math.cos(a+0.16)*len, tie+30+Math.sin(a+0.16)*len);
    x.closePath(); x.fillStyle=shade(wrap.color, i%2? -8: 0); x.fill();
    x.lineWidth=4; x.strokeStyle=wrap.edge; x.stroke();
  }
  x.restore();
  // stems
  const list=[]; FLOWERS.forEach(f=>{ for(let i=0;i<(B.counts[f.k]||0);i++) list.push(f.k); });
  const r=rng(7+list.length*13);
  // arrange: fillers at back, big blooms front
  const order={lavender:0,babys:1,tulip:2,daisy:3,sunflower:4,rose:5};
  list.sort((a,b)=>order[a]-order[b]);
  const n=list.length;
  const big = n>14 ? 1.15 : n>8 ? 1.3 : 1.45;
  const pts=list.map((k,i)=>{
    const ang = (r()-.5)*1.5 + (order[k]<2 ? (r()-.5)*.5 : 0);
    const dist = (order[k]<2 ? 400 : order[k]<4 ? 330 : 270) + r()*70;
    return {k, x: cx + Math.sin(ang)*dist*1.05, y: tie - Math.cos(ang)*dist};
  });
  x.lineCap="round";
  pts.forEach(p=>{ x.beginPath(); x.moveTo(cx+(r()-.5)*24, tie); x.quadraticCurveTo((p.x+cx)/2, (p.y+tie)/2+30, p.x, p.y); x.strokeStyle="#4E7A3A"; x.lineWidth=8; x.stroke(); });
  for(let i=0;i<Math.min(12,3+n);i++){ const a=(r()-.5)*1.8; drawLeaf(x, cx+Math.sin(a)*250, tie-Math.cos(a)*230, a-Math.PI/2, 44+r()*18); }
  pts.forEach(p=>{ x.save(); x.translate(p.x,p.y); x.scale(big,big); drawFlower(x,p.k,0,0,r); x.restore(); });
  // front wrap cone
  x.beginPath(); x.moveTo(cx-250,H*0.52); x.quadraticCurveTo(cx-120,H*0.6,cx-40,tie+10); x.lineTo(cx-60,H*0.98); x.lineTo(cx+60,H*0.98); x.lineTo(cx+40,tie+10); x.quadraticCurveTo(cx+120,H*0.6,cx+250,H*0.52);
  x.lineTo(cx+180,H*0.66); x.quadraticCurveTo(cx+60,H*0.72,cx,H*0.76); x.quadraticCurveTo(cx-60,H*0.72,cx-180,H*0.66); x.closePath();
  const g=x.createLinearGradient(cx-250,0,cx+250,0); g.addColorStop(0,shade(wrap.color,-14)); g.addColorStop(.5,wrap.color); g.addColorStop(1,shade(wrap.color,-18));
  x.fillStyle=g; x.fill(); x.lineWidth=5; x.strokeStyle=wrap.edge; x.stroke();
  // ribbon
  x.fillStyle=rib.color; x.strokeStyle=shade(rib.color,-25); x.lineWidth=2;
  x.beginPath(); x.ellipse(cx-42,tie+18,40,18,-0.4,0,Math.PI*2); x.fill(); x.stroke();
  x.beginPath(); x.ellipse(cx+42,tie+18,40,18,0.4,0,Math.PI*2); x.fill(); x.stroke();
  x.beginPath(); x.moveTo(cx-6,tie+24); x.lineTo(cx-40,tie+110); x.lineTo(cx-18,tie+104); x.closePath(); x.fill();
  x.beginPath(); x.moveTo(cx+6,tie+24); x.lineTo(cx+44,tie+106); x.lineTo(cx+22,tie+108); x.closePath(); x.fill();
  x.beginPath(); x.arc(cx,tie+18,14,0,Math.PI*2); x.fill(); x.stroke();
  // lights
  if(B.extras.includes("lights")){ for(let i=0;i<22;i++){ const px=cx+(r()-.5)*460, py=H*0.2+r()*H*0.4; const gl=x.createRadialGradient(px,py,0,px,py,14); gl.addColorStop(0,"rgba(255,226,150,1)"); gl.addColorStop(1,"rgba(255,226,150,0)"); x.fillStyle=gl; x.beginPath(); x.arc(px,py,14,0,Math.PI*2); x.fill(); } }
  if(!n){ x.fillStyle="#6B5450"; x.font="italic 600 44px 'Cormorant Garamond', Georgia, serif"; x.textAlign="center"; x.fillText("Add some flowers →", cx, H*0.36); }
}
function shade(hex, amt){ const n=parseInt(hex.slice(1),16); let r=(n>>16)+amt, g=((n>>8)&255)+amt, b=(n&255)+amt; r=Math.max(0,Math.min(255,r)); g=Math.max(0,Math.min(255,g)); b=Math.max(0,Math.min(255,b)); return "#"+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1); }
function drawLeaf(x,px,py,a,s){ x.save(); x.translate(px,py); x.rotate(a+Math.PI/2); x.beginPath(); x.moveTo(0,0); x.quadraticCurveTo(s*.6,-s*.6,0,-s*1.6); x.quadraticCurveTo(-s*.6,-s*.6,0,0); x.fillStyle="#5E8F45"; x.fill(); x.strokeStyle="#3F6B2E"; x.lineWidth=2; x.stroke(); x.restore(); }
function drawFlower(x,k,px,py,r){
  x.save(); x.translate(px,py);
  if(k==="rose"){ const R=46; x.fillStyle="#B8384F"; x.beginPath(); x.arc(0,0,R,0,Math.PI*2); x.fill(); x.strokeStyle="#7A1E32"; x.lineWidth=5; x.beginPath(); for(let t=0;t<16;t+=0.2){ const rr=4+t*2.6; x.lineTo(Math.cos(t)*rr, Math.sin(t)*rr*.9);} x.stroke(); }
  else if(k==="sunflower"){ for(let i=0;i<16;i++){ x.save(); x.rotate(i*Math.PI/8); x.beginPath(); x.ellipse(0,-40,13,26,0,0,Math.PI*2); x.fillStyle=i%2?"#E8AE2C":"#F0BE45"; x.fill(); x.restore(); } x.beginPath(); x.arc(0,0,26,0,Math.PI*2); x.fillStyle="#3A2416"; x.fill(); x.fillStyle="#57361F"; for(let i=0;i<18;i++){ x.beginPath(); x.arc((r()-.5)*32,(r()-.5)*32,2.5,0,Math.PI*2); x.fill(); } }
  else if(k==="daisy"){ for(let i=0;i<12;i++){ x.save(); x.rotate(i*Math.PI/6); x.beginPath(); x.ellipse(0,-26,8,18,0,0,Math.PI*2); x.fillStyle="#FBF8F1"; x.fill(); x.strokeStyle="#E3DACB"; x.lineWidth=1.5; x.stroke(); x.restore(); } x.beginPath(); x.arc(0,0,12,0,Math.PI*2); x.fillStyle="#F1C232"; x.fill(); }
  else if(k==="tulip"){ x.fillStyle="#E58FA6"; x.beginPath(); x.moveTo(-26,-10); x.quadraticCurveTo(-30,34,0,36); x.quadraticCurveTo(30,34,26,-10); x.lineTo(14,-34); x.lineTo(0,-12); x.lineTo(-14,-34); x.closePath(); x.fill(); x.strokeStyle="#C66C86"; x.lineWidth=3; x.stroke(); }
  else if(k==="lavender"){ x.fillStyle="#8E3A8C"; for(let i=0;i<9;i++){ x.beginPath(); x.ellipse((i%2?5:-5), -i*13, 9, 8, 0, 0, Math.PI*2); x.fill(); } }
  else if(k==="babys"){ x.fillStyle="#FFFFFF"; x.strokeStyle="#D9D2C5"; x.lineWidth=1; for(let i=0;i<9;i++){ const a=r()*Math.PI*2, d=r()*30; x.beginPath(); x.arc(Math.cos(a)*d, Math.sin(a)*d, 6, 0, Math.PI*2); x.fill(); x.stroke(); } }
  x.restore();
}
if($("#bouquetCanvas")){
  updateBuilder();
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(drawBouquet);
  if(new URLSearchParams(location.search).get("tab")==="req") showCustomTab("req");
}

/* ============ cinematic motion: hero intro, pointer/scroll parallax, scroll reveals ============ */
(function motion(){
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hero = document.querySelector(".hero");
  const grand = PRODUCTS.find(p=>p.id==="p-grand"); if(grand && $("#heroPrice")) $("#heroPrice").textContent = `${grand.badge||"Handmade"} · ${inr(grand.price)}`;
  if(reduce || !("IntersectionObserver" in window)){ document.documentElement.classList.remove("motion"); return; }
  document.documentElement.dataset.ready="1";
  if(hero) setTimeout(()=>hero.classList.add("on"), document.documentElement.classList.contains("intro") ? 900 : 30);
  // scroll reveals
  const io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } }),{rootMargin:"0px 0px -8% 0px",threshold:.08});
  document.querySelectorAll("[data-reveal]").forEach(el=>io.observe(el));
  // parallax: desktop with a fine pointer only (phones keep the composition still)
  if(!hero || !matchMedia("(hover: hover) and (pointer: fine) and (min-width: 901px)").matches) return;
  const layers=[...hero.querySelectorAll("[data-depth]")]; let mx=0,my=0,cx=0,cy=0,sy=0,raf=0,inView=true;
  new IntersectionObserver(es=>{ inView=es[0].isIntersecting; if(inView) tick(); }).observe(hero);
  hero.addEventListener("pointermove",e=>{ const r=hero.getBoundingClientRect(); mx=(e.clientX-r.left)/r.width-.5; my=(e.clientY-r.top)/r.height-.5; tick(); });
  addEventListener("scroll",()=>{ sy=scrollY; tick(); },{passive:true});
  function tick(){ if(!raf && inView) raf=requestAnimationFrame(step); }
  function step(){ raf=0; cx+=(mx-cx)*.08; cy+=(my-cy)*.08;
    layers.forEach(l=>{ const d=+l.dataset.depth; l.style.transform=`translate3d(${cx*d*-26}px,${cy*d*-20 - sy*d*.12}px,0)`; });
    if(Math.abs(mx-cx)>.001||Math.abs(my-cy)>.001) tick(); }
})();
/* ============ pastel sparkles behind the hero ============ */
(function bokeh(){
  const host=document.getElementById("bokeh"); if(!host) return;
  const small=matchMedia("(max-width: 600px)").matches; let s=7; const r=()=>{ s=(s*16807)%2147483647; return s/2147483647; };
  const n=small?18:34, frag=document.createDocumentFragment();
  for(let i=0;i<n;i++){
    const z=6+r()*46, pick=r(), e=document.createElement("i"), col=pick<.4?"255,214,140":pick<.75?"242,167,187":"196,166,226";
    e.style.cssText=`left:${r()*100}%;top:${r()*100}%;width:${z}px;height:${z}px;opacity:${(.35+r()*.6).toFixed(2)};filter:blur(${z>40?4:1}px);`+
      `background:radial-gradient(circle,rgba(255,255,255,.9) 0%,rgba(${col},.55) 30%,rgba(${col},.12) 60%,transparent 72%);`+
      `--t:${(14+r()*16).toFixed(1)}s;--dl:${(-r()*20).toFixed(1)}s;--dx:${((r()-.5)*40).toFixed(0)}px;--dy:${(-10-r()*40).toFixed(0)}px`;
    frag.appendChild(e);
  }
  host.appendChild(frag);
})();

/* ============ premium: header state + opening curtain ============ */
(function lux(){
  const top=document.querySelector(".top");
  if(document.querySelector(".hero")){ const onScroll=()=>top.classList.toggle("clear", scrollY<30); onScroll(); addEventListener("scroll",onScroll,{passive:true}); }
  else top.classList.remove("clear");
  const c=document.getElementById("curtainIntro"), root=document.documentElement;
  if(!c || !root.classList.contains("intro")){ if(c) c.remove(); return; }
  setTimeout(()=>c.classList.add("open"),650); setTimeout(()=>{ root.classList.remove("intro"); c.remove(); },2100);
})();
