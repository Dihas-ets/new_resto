/* ======== CONFIG ======== */
const WHATSAPP = "22900000000";   // 👉 ton numéro WhatsApp (indicatif + numéro, sans +)
const FEE = 1000, FREE_FROM = 15000;

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const U=(id,w=500)=>id.startsWith('assets/')||id.startsWith('http')?id:`https://images.unsplash.com/${id}?w=${w}&q=75`;
const F=n=>n.toLocaleString('fr-FR').replace(/ | /g,' ')+' F';
const box=(id,e,cls='',w)=>`<div class="img ${cls}" data-e="${e}"><img loading="lazy" src="${U(id,w)}" alt=""></div>`;

/* ======== DATA ======== */
const cats=[["all","Tout","fa-solid fa-fire"],["grill","Grillades","fa-solid fa-drumstick-bite"],["burger","Burgers","fa-solid fa-burger"],["pizza","Pizzas","fa-solid fa-pizza-slice"],["afri","Africain","fa-solid fa-bowl-food"],["dessert","Desserts","fa-solid fa-cake-candles"],["drink","Boissons","fa-solid fa-glass-water"]];
const P=[
 {id:1,c:"grill",n:"Poulet braisé entier",p:4500,d:"Poulet mariné 12 h aux épices du marché, braisé au feu de bois. Servi avec alloco ou frites.",i:"photo-1598103442097-8b74394b95c6",e:"🍗",t:"hot",tl:"Best-seller",r:4.9,m:25},
 {id:2,c:"grill",n:"Brochettes de bœuf",p:3500,d:"4 brochettes tendres, oignons grillés et sauce pimentée maison.",i:"photo-1529692236671-f1f6cf9683ba",e:"🍢",r:4.8,m:20},
 {id:3,c:"grill",n:"Côtelettes d'agneau",p:7500,d:"Agneau au romarin et ail confit, légumes rôtis à la braise.",i:"photo-1514516345957-556ca7d90a29",e:"🍖",r:4.7,m:30},
 {id:4,c:"burger",n:"Burger La Braise",p:4000,d:"Steak haché minute, cheddar fumé, oignons caramélisés, sauce maison.",i:"photo-1568901346375-23c9450c58cd",e:"🍔",t:"hot",tl:"Populaire",r:4.9,m:20},
 {id:5,c:"burger",n:"Double Cheese",p:5000,d:"Double steak, double cheddar, cornichons et sauce burger.",i:"photo-1550547660-d9450f859349",e:"🍔",r:4.8,m:20},
 {id:6,c:"burger",n:"Chicken Crispy",p:3800,d:"Filet de poulet croustillant, salade, mayo épicée.",i:"photo-1606755962773-d324e0a13086",e:"🍔",t:"new",tl:"Nouveau",r:4.6,m:18},
 {id:7,c:"burger",n:"Frites maison",p:1500,d:"Pommes de terre fraîches, double cuisson, sel fumé.",i:"photo-1573080496219-bb080dd4f877",e:"🍟",r:4.7,m:10},
 {id:8,c:"pizza",n:"Pizza Margherita",p:5500,d:"Sauce tomate, mozzarella, basilic frais, cuite au feu de bois.",i:"photo-1574071318508-1cdbab80d002",e:"🍕",r:4.8,m:25},
 {id:9,c:"pizza",n:"Pizza Pepperoni",p:6500,d:"Pepperoni généreux, mozzarella fondante, origan.",i:"photo-1628840042765-356cda07504e",e:"🍕",t:"hot",tl:"Top",r:4.9,m:25},
 {id:10,c:"afri",n:"Poisson braisé & attiéké",p:6000,d:"Bar entier braisé, attiéké, oignons, tomates et piment frais.",i:"photo-1519708227418-c8fd9a32b7a2",e:"🐟",t:"hot",tl:"Signature",r:5.0,m:30},
 {id:11,c:"afri",n:"Riz jollof au poulet",p:4000,d:"Riz parfumé à la tomate et aux épices, poulet grillé.",i:"photo-1604329760661-e71dc83f8f26",e:"🍛",r:4.8,m:20},
 {id:12,c:"afri",n:"Alloco poulet",p:3500,d:"Bananes plantains frites, poulet croustillant, sauce tomate pimentée.",i:"photo-1626082927389-6cd097cdc6ec",e:"🍌",r:4.7,m:20},
 {id:13,c:"dessert",n:"Moelleux chocolat",p:2500,d:"Cœur coulant, boule de glace vanille.",i:"photo-1606313564200-e75d5e30476c",e:"🍫",r:4.9,m:10},
 {id:14,c:"dessert",n:"Crêpes gourmandes",p:2000,d:"Crêpes maison, chocolat ou caramel beurre salé.",i:"photo-1519676867240-f03562e64548",e:"🥞",r:4.6,m:10},
 {id:15,c:"drink",n:"Bissap maison",p:1000,d:"Jus d'hibiscus frais, menthe et gingembre. 50 cl.",i:"photo-1600271886742-f049cd451bba",e:"🥤",t:"new",tl:"Fait maison",r:4.9,m:5},
 {id:16,c:"drink",n:"Cocktail Braise",p:3000,d:"Ananas, gingembre, citron vert, sans alcool.",i:"photo-1514362545857-3bc16c4c7d1b",e:"🍹",r:4.7,m:5}
];
const extras={duo:{id:101,n:"Menu Duo Braise (offre flash)",p:9800,i:"photo-1598103442097-8b74394b95c6",e:"🍗"},solo:{id:102,n:"Formule Solo",p:5500,i:"photo-1568901346375-23c9450c58cd",e:"🍔"},famille:{id:103,n:"Formule Famille",p:22000,i:"photo-1565299624946-b28f40a0ae38",e:"🍕"},bureau:{id:104,n:"Formule Bureau",p:20000,i:"photo-1604329760661-e71dc83f8f26",e:"🍛"}};
const top5=[1,10,4,9,13];

/* ======== IMAGE FALLBACK ======== */
function bindImgs(root=document){root.querySelectorAll('.img img').forEach(im=>{const f=()=>im.parentElement.classList.add('broken');if(im.complete&&im.src&&im.naturalWidth===0)f();im.onerror=f})}

/* ======== MENU ======== */
let curCat="all",q="";
$('#cats').innerHTML=cats.map(c=>`<button class="cat ${c[0]==='all'?'on':''}" data-c="${c[0]}"><span><i class="${c[2]}" aria-hidden="true"></i></span>${c[1]}</button>`).join('');
function renderGrid(){
  const list=P.filter(p=>(curCat==='all'||p.c===curCat)&&p.n.toLowerCase().includes(q));
  $('#grid').innerHTML=list.length?list.map((p,k)=>`
   <article class="card" data-id="${p.id}" style="animation-delay:${Math.min(k,7)*.06}s">
     <div class="card-visual">
       <div class="img" data-e="${p.e}"><img loading="lazy" src="${U(p.i,500)}" alt="${p.n}"></div>
       <span class="card-index">#${String(p.id).padStart(2,'0')}</span>
       ${p.t?`<span class="tag ${p.t}">${p.tl}</span>`:''}<span class="time"><i class="fa-regular fa-clock" aria-hidden="true"></i> ${p.m} min</span>
       <span class="price price-badge">${F(p.p)}</span>
     </div>
     <div class="card-b"><div class="card-meta"><span class="card-category">${cats.find(c=>c[0]===p.c)[1]}</span><span class="rate"><b><i class="fa-solid fa-star" aria-hidden="true"></i></b><span>${p.r.toFixed(1)}</span></span></div><h3>${p.n}</h3><p>${p.d}</p>
     <div class="card-f"><button class="add" data-quick="${p.id}" data-label="Ajouter" aria-label="Ajouter au panier">Ajouter</button></div></div>
   </article>`).join(''):`<div class="empty"><i class="fa-regular fa-face-frown" aria-hidden="true"></i> Aucun plat trouvé pour « ${q} »</div>`;
  bindImgs($('#grid'));
}
$('#cats').onclick=e=>{const b=e.target.closest('.cat');if(!b)return;$('.cat.on').classList.remove('on');b.classList.add('on');curCat=b.dataset.c;renderGrid();b.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'})};
$('#search').oninput=e=>{q=e.target.value.toLowerCase().trim();renderGrid()};
renderGrid();

/* ======== HORIZONTAL ======== */
/* Services (cartes cliquables -> pages /services/) */
const serviceIcons={brunch:'fa-solid fa-mug-hot',traiteur:'fa-solid fa-utensils',buffet:'fa-solid fa-bowl-food',livraison:'fa-solid fa-motorcycle',piscine:'fa-solid fa-person-swimming',evenements:'fa-solid fa-champagne-glasses'};
$('#hsTrack').innerHTML=SERVICES.map((s,k)=>`
 <a class="hcard svc" href="services/${s.slug}.html" data-title="${s.n}">${box(s.img,s.e,'',900)}
  <span class="num">0${k+1}</span><span class="svc-tag"><i class="${serviceIcons[s.slug]||'fa-solid fa-star'}" aria-hidden="true"></i> ${s.label}</span>
  <div class="hb"><h3>${s.n}</h3><p>${s.short}</p>
   <div class="row"><span class="svc-from"><small>À partir de</small>${s.from.replace(/^Dès /,'')}</span><span class="svc-go">Découvrir <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span></div></div></a>`).join('');

/* Transition rideau vers les pages services */
$$('.svc').forEach(a=>a.addEventListener('click',e=>{
  e.preventDefault();$('#curtainTxt').textContent=a.dataset.title;$('#curtain').classList.add('in');
  setTimeout(()=>location.href=a.getAttribute('href'),650);
}));
addEventListener('pageshow',()=>$('#curtain').classList.remove('in'));

/* ======== SCENE ======== */
const rnd=(a,b)=>a+Math.random()*(b-a);
function fill(id,make,n){const one=Array.from({length:n},(_,k)=>make(k,n)).join('');$(id).innerHTML=`<div>${one}</div><div>${one}</div>`}
fill('#clouds',(k,n)=>`<span class="cloud" style="left:${k*100/n+rnd(0,10)}%;top:${rnd(0,40)}px;width:${rnd(60,100)}px"></span>`,4);
fill('#city',(k,n)=>`<span class="bld b${1+k%3}" style="left:${k*100/n}%;width:${rnd(50,80)}px;height:${rnd(60,150)}px"></span>`,9);
fill('#trees',(k,n)=>`<span class="tree ${k%2?'palm':''}" style="left:${k*100/n+rnd(0,6)}%"></span>`,6);
let eta=12;setInterval(()=>{eta=eta<=3?12:eta-1;$('#etaMin').textContent=eta+' min'},2500);

/* delivery check */
const zones=['fidjrossè','fidjrosse','cadjèhoun','cadjehoun','akpakpa','haie vive','calavi','gbégamey','gbegamey','cocotiers','cotonou','agla','zogbo','vedoko','godomey'];
$('#checkForm').onsubmit=e=>{e.preventDefault();const v=$('#checkIn').value.toLowerCase().trim(),ok=zones.some(z=>v.includes(z)||z.includes(v)&&v.length>2);
  $('#checkRes').innerHTML=ok?`<span style="color:var(--green)"><i class="fa-solid fa-circle-check" aria-hidden="true"></i> Bonne nouvelle ! On livre à ${$('#checkIn').value} en ~${Math.round(rnd(20,35))} min.</span> <a href="#menu" style="color:var(--ember)">Commander <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>`:`<span style="color:var(--ember-d)"><i class="fa-regular fa-face-frown" aria-hidden="true"></i> Pas encore livré ici. Écrivez-nous sur WhatsApp, on trouve une solution !</span>`};

/* ======== CART ======== */
let cart=JSON.parse(localStorageSafe('get')||'[]');
let tt;
function localStorageSafe(m,v){try{return m==='get'?localStorage.getItem('lb_cart'):localStorage.setItem('lb_cart',v)}catch(e){return null}}
const findP=id=>P.find(p=>p.id===id)||Object.values(extras).find(x=>x.id===id);
function addToCart(id,qty=1,opt='',fromEl){
  const key=id+'|'+opt,it=cart.find(c=>c.k===key);
  it?it.q+=qty:cart.push({k:key,id,q:qty,o:opt});
  save();fly(fromEl,findP(id));
  toast(`${findP(id).n} ajouté`);
}
function save(){localStorageSafe('set',JSON.stringify(cart));renderCart()}
function renderCart(){
  const n=cart.reduce((a,c)=>a+c.q,0),sub=cart.reduce((a,c)=>a+c.q*findP(c.id).p,0);
  const fee=sub>=FREE_FROM||sub===0?0:FEE;
  [$('#cartCount'),$('#tabCount')].forEach(b=>{b.textContent=n;b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')});
  $('#cbCount').textContent=n+(n>1?' articles':' article');$('#cbTotal').textContent=F(sub);
  $('#cartbar').classList.toggle('show',n>0&&!$('#drawer').classList.contains('show'));
  if(n===0){clearTimeout(tt);$('#toast').classList.remove('show')}
  $('#sub').textContent=F(sub);$('#fee').textContent=fee?F(fee):'Offerte';$('#tot').textContent=F(sub+fee);
  const left=FREE_FROM-sub;
  $('#freeTxt').innerHTML=left>0?`Plus que ${F(left)} pour la livraison offerte <i class="fa-solid fa-motorcycle" aria-hidden="true"></i>`:'<i class="fa-solid fa-gift" aria-hidden="true"></i> Livraison offerte !';
  $('#freeBar').style.width=Math.min(100,sub/FREE_FROM*100)+'%';
  $('#drFoot').style.display=n?'block':'none';
  $('#drItems').innerHTML=n?cart.map(c=>{const p=findP(c.id);return`<div class="ci">${box(p.i,p.e,'',200)}<div><h4>${p.n}</h4>${c.o?`<small style="color:var(--muted)">${c.o}</small><br>`:''}<span class="pr">${F(p.p*c.q)}</span></div>
     <div class="qty"><button data-dec="${c.k}">−</button><span>${c.q}</span><button data-inc="${c.k}">+</button></div></div>`}).join('')
    :`<div class="dr-empty"><span class="big"><i class="fa-solid fa-bag-shopping" aria-hidden="true"></i></span><p style="margin:14px 0 20px">Votre panier est vide.<br>Laissez-vous tenter !</p><a href="#menu" class="btn btn-primary" data-close>Voir le menu</a></div>`;
  bindImgs($('#drItems'));
}
$('#drItems').onclick=e=>{
  const inc=e.target.dataset.inc,dec=e.target.dataset.dec;
  if(inc)cart.find(c=>c.k===inc).q++;
  if(dec){const it=cart.find(c=>c.k===dec);it.q--;if(it.q<1)cart=cart.filter(c=>c!==it)}
  if(inc||dec)save();
};
$('#checkout').onclick=()=>{
  const sub=cart.reduce((a,c)=>a+c.q*findP(c.id).p,0),fee=sub>=FREE_FROM?0:FEE;
  const lines=cart.map(c=>`• ${c.q} x ${findP(c.id).n}${c.o?' ('+c.o+')':''} = ${F(findP(c.id).p*c.q)}`).join('\n');
  const msg=`Bonjour La Braise 👋\nJe souhaite commander :\n${lines}\n\nSous-total : ${F(sub)}\nLivraison : ${fee?F(fee):'offerte'}\nTotal : ${F(sub+fee)}\n\nMon adresse : `;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`,'_blank');
};
$('#waDirect').onclick=e=>{e.preventDefault();window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Bonjour La Braise, je souhaite passer une commande 🔥')}`,'_blank')};

/* fly-to-cart */
function fly(el,p){
  if(!el)return;const s=el.getBoundingClientRect();
  const tgt=(innerWidth<=860?$('#tabCart span'):$('#cartBtn')).getBoundingClientRect();
  const f=document.createElement('div');f.className='fly';f.innerHTML=`<img src="${U(p.i,120)}" onerror="this.parentElement.style.background='#771126'">`;
  f.style.left=(s.left+s.width/2-30)+'px';f.style.top=(s.top+s.height/2-30)+'px';document.body.append(f);
  requestAnimationFrame(()=>{f.style.transform=`translate(${tgt.left+tgt.width/2-s.left-s.width/2}px,${tgt.top+tgt.height/2-s.top-s.height/2}px) scale(.2)`;f.style.opacity='.4'});
  setTimeout(()=>f.remove(),850);
}

/* ======== SHEET ======== */
let shP=null,shQ=1,shO='';
function openSheet(id){
  shP=P.find(p=>p.id===id);shQ=1;
  const im=$('#shImg');im.classList.remove('broken');im.dataset.e=shP.e;im.querySelector('img').src=U(shP.i,900);
  $('#shName').textContent=shP.n;$('#shDesc').textContent=shP.d;$('#shRate').innerHTML=`<b style="color:var(--sun)"><i class="fa-solid fa-star" aria-hidden="true"></i></b> ${shP.r.toFixed(1)} (120+ avis)`;$('#shTime').innerHTML=`<i class="fa-regular fa-clock" aria-hidden="true"></i> ${shP.m} min`;
  const o={grill:['Alloco','Frites','Attiéké','Riz'],burger:['Normal','Épicé <i class="fa-solid fa-pepper-hot" aria-hidden="true"></i>','Sans oignon'],pizza:['Moyenne','Grande +2 000 F'],afri:['Normal','Bien pimenté <i class="fa-solid fa-pepper-hot" aria-hidden="true"></i>'],dessert:['Chocolat','Caramel'],drink:['Frais','Avec glaçons']}[shP.c]||[];
  shO=o[0]||'';
  $('#shOpts').innerHTML=o.map((x,k)=>`<button class="opt ${k?'':'on'}">${x}</button>`).join('');
  updSheet();show('#sheet');
  bindImgs($('#sheet'));
}
function updSheet(){$('#shQty').textContent=shQ;const extra=shO.includes('+2 000')?2000:0;$('#shAdd').textContent=`Ajouter · ${F((shP.p+extra)*shQ)}`}
$('#shOpts').onclick=e=>{const b=e.target.closest('.opt');if(!b)return;$('#shOpts .on')?.classList.remove('on');b.classList.add('on');shO=b.textContent;updSheet()};
$('#shMinus').onclick=()=>{if(shQ>1){shQ--;updSheet()}};
$('#shPlus').onclick=()=>{shQ++;updSheet()};
$('#shAdd').onclick=()=>{
  let id=shP.id;
  if(shO.includes('+2 000')){const big={id:1000+shP.id,n:shP.n+' (Grande)',p:shP.p+2000,i:shP.i,e:shP.e};extras['big'+shP.id]=big;id=big.id}
  addToCart(id,shQ,shO.includes('+2 000')?'':shO,$('#shImg'));hideAll();
};

/* ======== OPEN / CLOSE ======== */
function show(sel){$(sel).classList.add('show');$('#backdrop').classList.add('show');document.body.classList.add('lock');$('#cartbar').classList.remove('show')}
function hideAll(){$$('.sheet,.drawer,.backdrop').forEach(x=>x.classList.remove('show'));document.body.classList.remove('lock');renderCart()}
$('#backdrop').onclick=hideAll;
document.addEventListener('click',e=>{
  if(e.target.closest('[data-close]'))hideAll();
  const qk=e.target.closest('[data-quick]');
  if(qk){e.stopPropagation();addToCart(+qk.dataset.quick,1,'',qk);qk.classList.add('ok');qk.innerHTML='<i class="fa-solid fa-check" aria-hidden="true"></i>';setTimeout(()=>{qk.classList.remove('ok');qk.textContent=qk.dataset.label||'+'},1000);return}
  const ad=e.target.closest('[data-add]');
  if(ad){addToCart(extras[ad.dataset.add].id,1,'',ad);return}
  const card=e.target.closest('.card');
  if(card)openSheet(+card.dataset.id);
});
addEventListener('keydown',e=>{if(e.key==='Escape')hideAll()});
const openCart=e=>{e&&e.preventDefault();renderCart();show('#drawer')};
$('#cartBtn').onclick=openCart;$('#cbOpen').onclick=openCart;$('#tabCart').onclick=openCart;
renderCart();

/* ======== TOAST ======== */
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),1800)}

/* ======== REVIEWS ======== */
const R=[["Aïcha K.","Fidjrossè","Le poulet braisé est une tuerie ! Livré en 25 min, encore bien chaud."],["Marc D.","Haie Vive","Meilleur burger de Cotonou, sans hésiter. La commande WhatsApp est super pratique."],["Fatou B.","Calavi","Le poisson braisé avec l'attiéké me rappelle la maison. Je commande chaque vendredi."],["Kevin A.","Akpakpa","Livreur ultra sympa et ponctuel. La formule famille est parfaite pour le dimanche."],["Sandra H.","Cadjèhoun","Pizza pepperoni croustillante et généreuse. Le bissap maison est top !"],["Yannick T.","Gbégamey","Service rapide, prix corrects et tout est frais. Je recommande à 100 %."]];
const rc=r=>`<div class="rcard"><div class="st" aria-label="5 étoiles">${'<i class="fa-solid fa-star" aria-hidden="true"></i>'.repeat(5)}</div><p>« ${r[2]} »</p><div class="who"><span class="av">${r[0][0]}</span><div>${r[0]}<small>${r[1]}</small></div></div></div>`;
$('#r1').innerHTML=[...R,...R].map(rc).join('');
$('#r2').innerHTML=[...R.slice(3),...R.slice(0,3),...R.slice(3),...R.slice(0,3)].map(rc).join('');

/* ======== FAQ ======== */
const FAQ=[["Quels sont les délais de livraison ?","En moyenne 25 à 35 minutes selon votre quartier et l'heure de la commande."],["Comment payer ?","À la livraison en espèces, ou par MTN MoMo / Moov Money. Le livreur vous confirme le montant à l'arrivée."],["La livraison est-elle payante ?","1 000 F seulement, et offerte dès 15 000 F de commande."],["Puis-je commander pour un événement ?","Oui ! Écrivez-nous sur WhatsApp au moins 24 h à l'avance pour les commandes de groupe ou d'entreprise."]];
$('#faqList').innerHTML=FAQ.map(f=>`<div class="q rv"><button>${f[0]}<i>+</i></button><div class="a"><p>${f[1]}</p></div></div>`).join('');
$('#faqList').onclick=e=>{const b=e.target.closest('button');if(!b)return;const q=b.parentElement,a=q.querySelector('.a'),o=q.classList.toggle('open');a.style.maxHeight=o?a.scrollHeight+'px':0};

/* ======== TIMER ======== */
function tick(){const now=new Date(),end=new Date();end.setHours(23,59,59,999);let s=Math.max(0,Math.floor((end-now)/1000));
  const h=Math.floor(s/3600),m=Math.floor(s%3600/60);s%=60;$('#th').textContent=String(h).padStart(2,'0');$('#tm').textContent=String(m).padStart(2,'0');$('#ts').textContent=String(s).padStart(2,'0')}
tick();setInterval(tick,1000);

/* ======== VIDEO ======== */
const vid=$('#heroVideo'),hero=$('.hero');
vid.addEventListener('playing',()=>hero.classList.add('has-video'));
vid.addEventListener('error',()=>{vid.style.display='none'},true);
const srcs=vid.querySelectorAll('source');srcs[srcs.length-1].addEventListener('error',()=>{vid.style.display='none';$('#vidToggle').style.display='none'});
$('#vidToggle').onclick=()=>{const button=$('#vidToggle');if(vid.paused){vid.play();button.innerHTML='<i class="fa-solid fa-pause" aria-hidden="true"></i>';button.setAttribute('aria-label','Pause vidéo')}else{vid.pause();button.innerHTML='<i class="fa-solid fa-play" aria-hidden="true"></i>';button.setAttribute('aria-label','Lire la vidéo')}};

/* ======== REVEAL + COUNTERS ======== */
const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;en.target.classList.add('in');en.target.querySelectorAll('[data-count]').forEach(count);io.unobserve(en.target)}),{threshold:.15});
function watch(){$$('.rv:not(.in)').forEach((el,i)=>{el.style.transitionDelay=(i%4)*.08+'s';io.observe(el)})}
watch();
function count(el){const end=+el.dataset.count,suf=el.dataset.suf||'',t0=performance.now();(function s(t){const k=Math.min((t-t0)/1600,1);el.textContent=Math.round(end*(1-Math.pow(1-k,3)))+suf;if(k<1)requestAnimationFrame(s)})(t0)}

/* ======== SCROLL ======== */
const hs=$('#services'),track=$('#hsTrack'),bar=$('#hsBar');
function sizeHS(){const extra=track.scrollWidth-innerWidth+innerWidth*.08;hs.style.height=(innerHeight+Math.max(0,extra))+'px'}
const secs=['top','menu','livraison','offres'].map(id=>document.getElementById(id));
function onScroll(){
  const y=scrollY;
  $('#topbar').classList.toggle('solid',y>40);
  const r=hs.getBoundingClientRect(),total=hs.offsetHeight-innerHeight;
  const k=total>0?Math.min(Math.max(-r.top/total,0),1):0;
  track.style.transform=`translateX(${-k*(track.scrollWidth-innerWidth+innerWidth*.08)}px)`;bar.style.width=k*100+'%';
  let cur='top';secs.forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)cur=s.id});
  $$('.tabbar a[data-s]').forEach(a=>a.classList.toggle('on',a.dataset.s===cur));
}
addEventListener('scroll',()=>requestAnimationFrame(onScroll),{passive:true});
addEventListener('resize',()=>{sizeHS();onScroll()});

/* ======== FOOTER ======== */
const foot=$('.site-footer');
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){foot.classList.add('in');o.disconnect()}},{threshold:.1}).observe(foot);

// Horaires du jour en surbrillance
const today=new Date().getDay();
$$('#fHours li[data-d]').forEach(li=>{if(li.dataset.d.split(',').includes(String(today)))li.classList.add('today')});

// Top ventes cliquables (ouvre la fiche produit)
$('#fTop').innerHTML=top5.slice(0,3).map(id=>{const p=P.find(x=>x.id===id);return`<div class="f-top" data-fid="${p.id}">${box(p.i,p.e,'',150)}<div><small>${F(p.p)}</small><h5>${p.n}</h5></div></div>`}).join('');
bindImgs($('#fTop'));
$('#fTop').onclick=e=>{const t=e.target.closest('[data-fid]');if(t)openSheet(+t.dataset.fid)};

// Liens produits : filtrent le menu
$$('.f-links a[data-cat]').forEach(a=>a.addEventListener('click',()=>{const b=$(`.cat[data-c="${a.dataset.cat}"]`);if(b)b.click()}));

$('#fWa').onclick=e=>{e.preventDefault();window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Bonjour La Braise 👋')}`,'_blank')};
$('#fYear').textContent=new Date().getFullYear();

/* ======== START ======== */
function start(){$('#loader').classList.add('out');document.body.classList.remove('lock');setTimeout(()=>hero.classList.add('go'),300);sizeHS();onScroll()}
addEventListener('load',()=>setTimeout(start,500));
setTimeout(()=>{if(!$('#loader').classList.contains('out'))start()},3500);
bindImgs();