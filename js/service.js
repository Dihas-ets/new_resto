/* =========================================================
   PAGE SERVICE — construit la page à partir de SERVICES
   ========================================================= */
const WA_NUMBER = "22900000000";   // 👉 ton numéro WhatsApp (même que dans app.js)

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const U=(id,w=800)=>id.startsWith('assets/')?`../${id}`:id.startsWith('http')?id:`https://images.unsplash.com/${id}?w=${w}&q=78`;
const box=(id,e,cls='',w)=>`<div class="img ${cls}" data-e="${e}"><img loading="lazy" src="${U(id,w)}" alt=""></div>`;
const wa=t=>`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t)}`;
const WA_ICON=`<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.8 14.1c-.2.7-1.4 1.3-2 1.4-.5.1-1.1.1-1.8-.1-2.9-.9-4.9-3.8-5-4-.2-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.2-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.2 1.4 2.5 1.6.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l2 .9c.3.2.5.2.5.4.1.1.1.8-.1 1.5Z"/></svg>`;

const S=SERVICES.find(x=>x.slug===document.body.dataset.service)||SERVICES[0];
const ctaHref=S.ctaLink||'#reserver', ctaLabel=S.ctaLabel||'Réserver maintenant';
document.title=`${S.n} — La Braise`;
$('#curtainTxt').textContent=S.n;

/* ---------- HEADER ---------- */
const header=`
<header class="sv-top" id="svTop"><div class="container">
  <a href="../index.html" class="sv-back" aria-label="Retour">←</a>
  <a href="../index.html" class="logo"><span class="flame"></span>La Braise</a>
  <nav class="sv-nav"><a href="../index.html">Accueil</a><a href="../index.html#menu">Menu</a><a href="../index.html#services" class="on">Services</a><a href="#formules">Formules</a><a href="#faq">FAQ</a></nav>
  <a href="${ctaHref}" class="btn btn-primary">${ctaLabel}</a>
  <span class="sp"></span>
</div></header>`;

/* ---------- HERO ---------- */
const words=S.n.split(' ').map(w=>`<span class="w"><span>${w}</span></span>`).join(' ');
const hero=`
<section class="sv-hero" id="svHero">
  <div class="img bg" data-e="${S.e}"><img src="${U(S.hero,1800)}" alt=""></div>
  <span class="big-emo">${S.e}</span>
  <div class="container">
    <div class="crumb fx"><a href="../index.html">Accueil</a> / <a href="../index.html#services">Services</a> / <b>${S.n}</b></div>
    <span class="kicker fx">${S.e} ${S.label}</span>
    <h1>${words}</h1>
    <p class="tag fx d1">${S.tagline}</p>
    <div class="sv-meta fx d2">
      <div><small>Tarif</small><b>${S.from}</b></div>
      <div><small>Horaires</small><b>${S.hours}</b></div>
      <div><small>Avis</small><b>★ 4,9 / 5</b></div>
    </div>
    <div class="sv-ctas fx d3">
      <a href="${ctaHref}" class="btn btn-primary pulse">${ctaLabel} <span class="ar">→</span></a>
      <a href="${wa(`Bonjour La Braise 👋 Je souhaite des informations sur : ${S.n}`)}" target="_blank" class="btn btn-wa">💬 WhatsApp</a>
    </div>
  </div>
  <div class="scroll-cue"></div>
</section>`;

/* ---------- INTRO ---------- */
const intro=`
<section><div class="container intro">
  <div>
    <span class="kicker rv">${S.e} Le service</span>
    <h2 class="rv" style="margin:14px 0 6px">${S.tagline.replace(/(\S+\s\S+)\.?$/,'<em>$1</em>')}</h2>
    <p class="lead rv">${S.intro}</p>
    <div class="stats rv">${S.stats.map(([n,l])=>`<div><b data-count="${n}">0</b><small>${l}</small></div>`).join('')}</div>
  </div>
  <div class="stack" id="stack">
    ${box(S.gallery[1]||S.img,S.e,'s1 mask',900)}
    ${box(S.gallery[2]||S.img,S.e,'s2 mask',700)}
    <svg class="rot" viewBox="0 0 130 130"><defs><path id="rc" d="M65,65 m-48,0 a48,48 0 1,1 96,0 a48,48 0 1,1 -96,0"/></defs><text><textPath href="#rc">La Braise · ${S.n} · </textPath></text></svg>
    <span class="rot-c">${S.e}</span>
  </div>
</div></section>`;

/* ---------- FEATURES ---------- */
const feats=`
<section style="padding-top:20px"><div class="container">
  <div style="text-align:center"><span class="kicker rv">✨ Ce qui vous attend</span><h2 class="rv" style="margin-top:12px">Tout est <em>pensé pour vous</em></h2></div>
  <div class="feats">${S.features.map(([i,t,p],k)=>`<div class="feat rv"><span class="n">0${k+1}</span><div class="ic">${i}</div><h4>${t}</h4><p>${p}</p></div>`).join('')}</div>
</div></section>`;

/* ---------- FORMULES ---------- */
const plans=`
<section class="forms-sec" id="formules"><div class="container">
  <div style="text-align:center"><span class="kicker rv">💎 Formules</span><h2 class="rv" style="margin-top:12px">Choisissez <em>votre formule</em></h2></div>
  <div class="plans">${S.formules.map(([n,p,u,items,hl],k)=>`
    <div class="plan rv ${hl?'hl':''}">${hl?'<span class="ribbon">⭐ Le plus choisi</span>':''}
      <h3>${n}</h3><div class="pp">${p} <small>${u}</small></div>
      <ul>${items.map(i=>`<li>${i}</li>`).join('')}</ul>
      <button class="btn ${hl?'':'btn-primary'}" data-plan="${k}">Choisir cette formule →</button>
    </div>`).join('')}</div>
</div></section>`;

/* ---------- GALERIE ---------- */
const gal=`
<section style="padding-bottom:40px"><div class="container" style="text-align:center"><span class="kicker rv">📸 En images</span><h2 class="rv" style="margin-top:12px">Un avant-goût <em>en photos</em></h2></div>
  <div class="gal"><div class="gal-track">${[...S.gallery,...S.gallery].map(g=>box(g,S.e,'',700)).join('')}</div></div>
</section>`;

/* ---------- ÉTAPES ---------- */
const steps=`
<section style="padding-top:40px"><div class="container" style="text-align:center">
  <span class="kicker rv">🗓️ Comment réserver</span><h2 class="rv" style="margin-top:12px">Simple, <em>en 3 étapes</em></h2>
  <div class="bsteps">
    <div class="bstep rv"><div class="c">📋</div><div><h4>Choisissez</h4><p>Sélectionnez votre formule et votre date.</p></div></div>
    <div class="bstep rv"><div class="c">💬</div><div><h4>Envoyez</h4><p>Votre demande part directement sur WhatsApp.</p></div></div>
    <div class="bstep rv"><div class="c">✅</div><div><h4>On confirme</h4><p>Notre équipe vous répond en moins d'une heure.</p></div></div>
  </div>
</div></section>`;

/* ---------- RÉSERVATION ---------- */
const book=`
<section id="reserver" style="padding-top:20px"><div class="container">
  <div class="book rv">
    <div class="book-l">
      <span class="kicker" style="background:rgba(255,255,255,.12);color:var(--sun)">${S.e} ${S.n}</span>
      <h2 style="margin:16px 0 10px">Réservez <em>votre moment</em></h2>
      <p style="opacity:.8;max-width:360px">Remplissez le formulaire, votre demande est envoyée sur WhatsApp et confirmée rapidement.</p>
      <div class="li"><span>🕒</span><div><small>Horaires</small>${S.hours}</div></div>
      <div class="li"><span>📞</span><div><small>Téléphone</small>+229 01 00 00 00 00</div></div>
      <div class="li"><span>📍</span><div><small>Adresse</small>Fidjrossè, Cotonou</div></div>
    </div>
    <form class="book-r" id="bookForm">
      <div class="row2">
        <div class="fld"><input id="bName" placeholder=" " required><label for="bName">Nom complet</label></div>
        <div class="fld"><input id="bTel" type="tel" placeholder=" " required><label for="bTel">Téléphone</label></div>
      </div>
      <div class="row2">
        <div class="fld"><input id="bDate" type="date" required><label class="up" for="bDate">Date souhaitée</label></div>
        <div class="fld"><select id="bPlan">${S.formules.map(([n,p,u],k)=>`<option value="${k}">${n} — ${p} ${u}</option>`).join('')}</select><label class="up" for="bPlan">Formule</label></div>
      </div>
      <div class="stepper"><span>${S.guests}</span><div><button type="button" id="gMinus">−</button><b id="gVal">2</b><button type="button" id="gPlus">+</button></div></div>
      <div class="fld"><textarea id="bMsg" rows="3" placeholder=" "></textarea><label for="bMsg">Précisions (heure, allergies, occasion…)</label></div>
      <div class="est"><span>Estimation</span><b id="est">—</b></div>
      <button class="btn btn-wa">💬 Envoyer ma demande sur WhatsApp</button>
    </form>
  </div>
</div></section>`;

/* ---------- FAQ ---------- */
const faq=`
<section id="faq" style="padding-top:20px"><div class="container" style="text-align:center">
  <span class="kicker rv">❓ Questions fréquentes</span><h2 class="rv" style="margin-top:12px">Bon à <em>savoir</em></h2>
  <div class="faq" id="faqList" style="text-align:left">${S.faq.map(([q,a])=>`<div class="q rv"><button>${q}<i>+</i></button><div class="a"><p>${a}</p></div></div>`).join('')}</div>
</div></section>`;

/* ---------- AUTRES SERVICES ---------- */
const others=`
<section style="padding-top:20px;padding-bottom:60px">
  <div class="container"><span class="kicker rv">🔥 Découvrez aussi</span><h2 class="rv" style="margin:12px 0 30px">Nos autres <em>services</em></h2></div>
  <div class="others" id="others">${SERVICES.filter(x=>x.slug!==S.slug).map(o=>`
    <a class="oc svc-link" href="${o.slug}.html" data-title="${o.n}">${box(o.img,o.e,'',600)}
      <div class="ob"><small>${o.e} ${o.label}</small><h4>${o.n}</h4><span>${o.from}</span><br><span class="go">Découvrir →</span></div></a>`).join('')}</div>
</section>`;

/* ---------- FOOTER ---------- */
const footer=`
<footer class="site-footer" id="contact">
  <div class="f-wave" aria-hidden="true">
    <svg viewBox="0 0 1440 90" preserveAspectRatio="none">
      <path d="M0 28 C120 56 210 6 340 24 S570 60 720 31 S960 4 1100 28 S1320 58 1440 20 V0 H0 Z"/>
    </svg>
  </div>
  <div class="f-rays" aria-hidden="true"></div>
  <img class="f-deco f-tomato" src="https://foodiswp.wowtheme7.com/wp-content/uploads/2026/07/footer-shape-4.png" alt="" onerror="this.remove()">
  <img class="f-deco f-chili" src="https://foodiswp.wowtheme7.com/wp-content/uploads/2026/07/footer-shape-1.png" alt="" onerror="this.remove()">
  <img class="f-deco f-pizza" src="https://foodiswp.wowtheme7.com/wp-content/uploads/2026/07/footer-shape-5.png" alt="" onerror="this.remove()">
  <div class="container f-inner">
    <div class="f-brand rv">
      <a href="../index.html" class="logo"><span class="flame"></span>La Braise</a>
      <p>Cuisine au feu de bois, brunchs, buffets, traiteur et moments d'exception à Cotonou.</p>
      <a href="${ctaHref}" class="btn btn-primary f-cta">${ctaLabel} <span class="ar">→</span></a>
    </div>
    <div class="fgrid">
      <div class="rv"><h4>Horaires</h4><div class="f-dash"><i></i><i></i><i></i><i></i><i></i></div>
        <ul class="f-hours"><li><span>${S.n}</span></li><li class="f-deliv"><span>${S.hours}</span></li><li><span>Restaurant</span><b>11h – 23h</b></li></ul></div>
      <div class="rv"><h4>Nos services</h4><div class="f-dash"><i></i><i></i><i></i><i></i><i></i></div>
        <ul class="f-links">${SERVICES.map(o=>`<li><a href="${o.slug}.html" class="svc-link" data-title="${o.n}">${o.n}</a></li>`).join('')}</ul></div>
      <div class="rv"><h4>Le restaurant</h4><div class="f-dash"><i></i><i></i><i></i><i></i><i></i></div>
        <ul class="f-links"><li><a href="../index.html">Accueil</a></li><li><a href="../index.html#menu">Notre menu</a></li><li><a href="../index.html#livraison">Zones de livraison</a></li><li><a href="../index.html#offres">Offres du jour</a></li><li><a href="../index.html#faq">FAQ</a></li></ul></div>
      <div class="rv f-contact"><h4>Contact</h4><div class="f-dash"><i></i><i></i><i></i><i></i><i></i></div>
        <p>Une question ou un devis ? On vous répond vite.</p>
        <div class="f-it"><span>📍</span><div>Fidjrossè, Cotonou – Bénin</div></div>
        <div class="f-it"><span>📞</span><a href="tel:+2290100000000">+229 01 00 00 00 00</a></div>
        <div class="f-it"><span>✉️</span><a href="mailto:commande@labraise.bj">commande@labraise.bj</a></div></div>
    </div>
  </div>
  <div class="fbot"><div class="container">
    <span>© ${new Date().getFullYear()} La Braise. Tous droits réservés.</span>
    <span class="f-pay">Espèces · MTN MoMo · Moov Money</span>
    <div class="soc"><a href="${wa('Bonjour La Braise 👋')}" target="_blank" aria-label="WhatsApp">${WA_ICON}</a></div>
  </div></div>
</footer>`;

/* ---------- BARRE MOBILE ---------- */
const bar=`
<div class="sv-bar" id="svBar">
  <div class="p"><small>${S.n}</small><b>${S.from}</b></div>
  <a href="${wa(`Bonjour La Braise 👋 Je souhaite des informations sur : ${S.n}`)}" target="_blank" class="wa-r" aria-label="WhatsApp">${WA_ICON}</a>
  <a href="${ctaHref}" class="btn btn-primary">${S.ctaLink?'Commander':'Réserver'}</a>
</div>`;

$('#app').innerHTML=header+hero+intro+feats+plans+gal+steps+book+faq+others+footer+bar;

/* =========================================================
   INTERACTIONS & ANIMATIONS
   ========================================================= */
// fallback images
$$('.img img').forEach(im=>{const f=()=>im.parentElement.classList.add('broken');im.onerror=f;if(im.complete&&im.naturalWidth===0)f()});

// rideau d'entrée + hero
function start(){$('#curtain').classList.remove('in');setTimeout(()=>$('#svHero').classList.add('go'),250)}
addEventListener('load',()=>setTimeout(start,250));
setTimeout(start,2500);
$$('.sv-hero h1 .w>span').forEach((s,i)=>s.style.transitionDelay=(.15+i*.1)+'s');

// transitions vers les autres services
$$('.svc-link').forEach(a=>a.addEventListener('click',e=>{
  e.preventDefault();$('#curtainTxt').textContent=a.dataset.title;$('#curtain').classList.add('in');
  setTimeout(()=>location.href=a.getAttribute('href'),650);
}));
addEventListener('pageshow',e=>{if(e.persisted)$('#curtain').classList.remove('in')});

// reveal + compteurs
const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;en.target.classList.add('in');en.target.querySelectorAll('[data-count]').forEach(count);io.unobserve(en.target)}),{threshold:.15});
$$('.rv').forEach((el,i)=>{el.style.transitionDelay=(i%3)*.08+'s';io.observe(el)});
io.observe($('#stack'));io.observe($('.site-footer'));
function count(el){const end=+el.dataset.count,dec=end%1!==0,t0=performance.now();(function s(t){const k=Math.min((t-t0)/1600,1),v=end*(1-Math.pow(1-k,3));el.textContent=dec?v.toFixed(1).replace('.',','):Math.round(v).toLocaleString('fr-FR');if(k<1)requestAnimationFrame(s)})(t0)}

// scroll : header, parallax, barre mobile
const top_=$('#svTop'),bg=$('.sv-hero .bg'),svBar=$('#svBar');
function onScroll(){
  const y=scrollY;
  top_.classList.toggle('solid',y>40);
  if(y<innerHeight) bg.style.transform=`translateY(${y*.25}px)`;
  const book=$('#reserver').getBoundingClientRect();
  svBar.classList.toggle('show',y>innerHeight*.6 && !(book.top<innerHeight && book.bottom>0));
}
addEventListener('scroll',()=>requestAnimationFrame(onScroll),{passive:true});onScroll();

// FAQ
$('#faqList').onclick=e=>{const b=e.target.closest('button');if(!b)return;const q=b.parentElement,a=q.querySelector('.a'),o=q.classList.toggle('open');a.style.maxHeight=o?a.scrollHeight+'px':0};

// formulaire
let guests=2;
const priceOf=k=>parseInt((S.formules[k][1]||'').replace(/\D/g,''))||0;
const perPerson=k=>/pers|enfant|repas/.test(S.formules[k][2]);
function updEst(){
  $('#gVal').textContent=guests;
  const k=+$('#bPlan').value,p=priceOf(k);
  $('#est').textContent=!p?'Sur devis':(perPerson(k)?(p*guests).toLocaleString('fr-FR')+' F':p.toLocaleString('fr-FR')+' F');
}
$('#gMinus').onclick=()=>{if(guests>1){guests--;updEst()}};
$('#gPlus').onclick=()=>{guests++;updEst()};
$('#bPlan').onchange=updEst;
$('#bDate').min=new Date().toISOString().split('T')[0];
updEst();
$$('[data-plan]').forEach(b=>b.onclick=()=>{$('#bPlan').value=b.dataset.plan;updEst();$('#reserver').scrollIntoView({behavior:'smooth'})});
$('#bookForm').onsubmit=e=>{
  e.preventDefault();const k=+$('#bPlan').value,f=S.formules[k];
  const msg=`Bonjour La Braise 👋\nDemande de réservation : *${S.n}*\n\n• Nom : ${$('#bName').value}\n• Téléphone : ${$('#bTel').value}\n• Date : ${$('#bDate').value}\n• Formule : ${f[0]} (${f[1]} ${f[2]})\n• ${S.guests} : ${guests}\n• Estimation : ${$('#est').textContent}\n${$('#bMsg').value?'• Précisions : '+$('#bMsg').value:''}`;
  window.open(wa(msg),'_blank');
};

// glisser à la souris sur "autres services"
const oth=$('#others');let down=false,sx=0,sl=0,moved=false;
oth.addEventListener('mousedown',e=>{down=true;moved=false;sx=e.pageX;sl=oth.scrollLeft;oth.style.cursor='grabbing'});
addEventListener('mouseup',()=>{down=false;oth.style.cursor='grab'});
oth.addEventListener('mousemove',e=>{if(!down)return;const dx=e.pageX-sx;if(Math.abs(dx)>5)moved=true;oth.scrollLeft=sl-dx});
oth.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopImmediatePropagation()}},true);
