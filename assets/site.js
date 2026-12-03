/* =====================================================================
   SITE CONFIG — the only place most edits are needed.
   ===================================================================== */
var CONFIG = {
  calLink:   "framery/discovery-call",
  instagram: "",   // TODO e.g. "https://instagram.com/framerymedia"
  whatsapp:  "",   // TODO e.g. "https://wa.me/91XXXXXXXXXX"
  metaPixelId: "2863099624083535"  // Meta pixel ID from Events Manager (digits only). Empty = no pixel.
};

/* Meta pixel: PageView on load, OpenBooking when a "Book a free call" button is
   tapped, Schedule when a Cal.com booking completes (see the Cal block below). */
if(CONFIG.metaPixelId){
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq.disablePushState=true; // in-page #links are not new page views
  fbq('init',CONFIG.metaPixelId);
  fbq('track','PageView');
}
function px(){ if(window.fbq) window.fbq.apply(window,arguments); }
document.addEventListener('click',function(e){ if(e.target.closest('a.cta[href="#book"]')) px('trackCustom','OpenBooking'); });

/* Industries ticker (no client names). */
var INDUSTRIES = [
  {t:"Skincare brand", m:"1,014 orders"},{t:"Car-care products", m:"9.0x ROAS"},{t:"Kitchenware", m:"4.96x ROAS"},
  {t:"Wire manufacturer", m:"₹6 / enquiry"},{t:"Online music classes", m:"614 enquiries"},{t:"Travel agency", m:"591 enquiries"},
  {t:"Fashion studio", m:"401 leads"},{t:"Hotels", m:"370 enquiries"},{t:"Entertainment venue", m:"500 enquiries"},
  {t:"Courier service", m:"₹1.32 / visit"},{t:"Ayurveda clinic"},{t:"Real estate"},{t:"Bakery"},{t:"Laundry service"},{t:"Furniture"},{t:"Fitness coaching"}
];

/* Result cards. Screenshots are cropped to the numbers only (no client names). */
var RESULTS = [
  {img:"assets/results/skincare-orders.jpg", metric:"1,014 orders", title:"Skincare brand", text:"₹94 per order from one campaign over 3 months"},
  {img:"assets/results/carcare-9x.jpg", metric:"9.0x ROAS", title:"Car-care products", text:"99 orders from ₹5,965 in ad spend"},
  {img:"assets/results/carcare-7x.jpg", metric:"7.6x ROAS", title:"Car-care products", text:"123 orders at ₹60 each"},
  {img:"assets/results/kitchenware-roas.jpg", metric:"4.96x ROAS", title:"Kitchenware brand", text:"103 orders on a ₹499 product"},
  {img:"assets/results/haircare-roas.jpg", metric:"4.7x ROAS", title:"Haircare brand", text:"198 orders from retargeting at ₹100 each"},
  {img:"assets/results/wires-enquiries.jpg", metric:"1,000+ enquiries", title:"Wire manufacturer", text:"₹6 per WhatsApp enquiry, 5–6 new customers"},
  {img:"assets/results/music-enquiries.jpg", metric:"614 enquiries", title:"Online music classes", text:"₹8 per enquiry for a guitar course"},
  {img:"assets/results/travel-enquiries.jpg", metric:"591 enquiries", title:"Travel agency", text:"₹16 per enquiry for a holiday package"},
  {img:"assets/results/venue-enquiries.jpg", metric:"500 enquiries", title:"Entertainment venue, Kochi", text:"₹12 per WhatsApp enquiry, 88K people reached"},
  {img:"assets/results/fashion-leads.jpg", metric:"401 leads", title:"Fashion studio", text:"₹22 per lead form"},
  {img:"assets/results/hotels-enquiries.jpg", metric:"370 enquiries", title:"Two hotels", text:"₹9–17 per enquiry, plus 250K+ people reached"},
  {img:"assets/results/courier-enquiries.jpg", metric:"263 enquiries", title:"Courier service", text:"Plus 1,193 site visits at ₹1.32 each"},
  {img:"assets/results/restaurant-leads.jpg", metric:"169 leads", title:"Heritage restaurant", text:"Plus 131 WhatsApp chats at ₹13.65 each"},
  {img:"assets/results/laundry-google.jpg", metric:"31.4K clicks", title:"Laundry service · Google Ads", text:"451K impressions at ₹13.23 a click"},
  {img:"assets/results/dental-google.jpg", metric:"24 conversions", title:"Dental clinic · Google Ads", text:"1,660 clicks in two months"},
  {img:"assets/results/music-enquiries-2.jpg", metric:"589 enquiries", title:"Online music classes", text:"A second campaign, ₹14.89 per enquiry"},
  {img:"assets/results/carcare-6x.jpg", metric:"6.8x ROAS", title:"Car-care products", text:"39 orders in 30 days on a 6-in-1 combo"},
  {img:"assets/results/carcare-cloth-4x.jpg", metric:"4.8x ROAS", title:"Car-care products", text:"35 orders on a microfiber drying cloth"},
  {img:"assets/results/skincare-118.jpg", metric:"118 orders", title:"Skincare brand", text:"₹215 per order, 2.3x back on ad spend"},
  {img:"assets/results/skincare-reach.jpg", metric:"2.3M reached", title:"Skincare brand · awareness", text:"₹3.84 per 1,000 people reached"},
  {img:"assets/results/skincare-traffic.jpg", metric:"15.2K visits", title:"Skincare brand", text:"₹0.89 per visit to their website"},
  {img:"assets/results/kitchenware-traffic.jpg", metric:"4,180 visits", title:"Kitchenware brand", text:"₹0.46 per visit, 108K people reached"}
];

/* Portfolio tabs. w/h keep the layout steady while images load. */
var WORK = {
  ads: [
    ["bumbledry",1080,1080,"Laundry"],["11",1080,1080,"Furniture"],["aimhigh-1",1080,1080,"Education"],["clearcastle-1",1080,1350,"Dental aligners"],
    ["1-3",1080,1080,"Bridal makeup"],["1-4",607,1080,"Healthy meals"],["17",1080,1080,"Honey"],["9",607,1080,"Office chairs"],
    ["pcod-coach",1080,1080,"Fitness coaching"],["aushadhm",1080,1350,"Ayurveda"],["adisutra",1080,1080,"Health supplement"],["4",1080,1080,"Food brand"],
    ["15",1080,1080,"Fitness"],["1",1080,1080,"Saffron"],["12",1080,1080,"Laundry"],
    ["2-s",1080,1080,"Furniture"],["aimhigh-2",1080,1080,"Education"],["clearcastle-2",1080,1350,"Dental aligners"],["1-5",1080,1080,"Bridal makeup"],
    ["6",1080,1080,"Healthy meals"],["2-1",1080,1080,"Honey"],["8-1",607,1080,"Office chairs"],["2",1080,1080,"Laundry"],
    ["4-s",1080,1080,"Furniture"]
  ],
  posts: [
    ["ayurveda-1",864,1080,"Ayurveda"],["cake",864,1080,"Bakery"],["skip-laundry-day",864,1080,"Laundry"],["lekha-3",864,1080,"Ayurveda"],
    ["14",607,1080,"Education"],["carousal",1080,450,"Carousel"],["ayurveda-2",864,1080,"Ayurveda"],["valentines-offer",864,1080,"Laundry"],
    ["15",607,1080,"Education"],["ayurveda-3",864,1080,"Ayurveda"]
  ],
  reels: [
    ["recliner",720,1280,"Furniture"],["reel1",540,960,"Interior design"],["gym-motivation",720,1280,"Fitness"],["healthy-meals",720,1280,"Healthy meals"],
    ["office-chair",720,1280,"Office chairs"],["books",720,1276,"Books"],["wellness-food",720,1280,"Health product"],["medical-tourism-2",720,1280,"Medical tourism"],
    ["hybrid-gym",720,1280,"Gym"],["software",720,1280,"Software"],["yoga-school",1280,720,"Yoga school"],["spices",720,1280,"Spices"],
    ["saas-explainer",720,1280,"SaaS"],["wellness-outdoors",720,1280,"Wellness retreat"],["supplement-nature",720,1280,"Health supplement"],["tech-startup",720,1280,"Tech startup"],
    ["ai-for-professionals",720,1280,"Education"],["medical-tourism-1",720,1280,"Healthcare"],["al-hana-reel-1",540,960,"Event decor"],["cuisine-spices",960,540,"AI video · Food"],
    ["reel-2",540,960,"Dental clinic"],["ayurveda-spa",960,540,"AI video · Ayurveda"],["reel4",540,960,"Motion graphics"],["1",540,960,"Furniture"],
    ["reel6",540,960,"Interior design"]
  ]
};

/* Client chat screenshots in assets/testimonials/. [file name, width, height] */
var SHOTS = [
  ["wires-customers",605,246],["guitar-review",865,408],["ayurveda-review",716,818],["travel-thanks",828,331],
  ["guitar-leads",805,576],["clar",865,460],["website-thanks",630,150],["interiors-feedback",632,1165],
  ["guitar-15-18",477,290],["logo-thanks",760,243],["fitness-booked",736,162],["guitar-conversion",828,119],["food-thanks",887,210],["website-wrapup",484,432]
];

/* =====================================================================
   SHARED BLOCKS — one source for every page. A page asks for a block with
   <div data-block="name"></div>; it is swapped for the HTML below.
   ===================================================================== */
var BOOK='<a class="cta" href="#book">Book a free call <span class="arr">→</span></a>';
var BLOCKS = {
  pricing:
'<section class="pricing" id="pricing"><div class="wrap">'+
  '<div class="head rv"><span class="eyebrow">One simple plan</span>'+
  '<h2>Your whole Instagram, done for you. <span class="acc">₹9,999 a month.</span></h2>'+
  '<p>No packages to compare, no hidden extras. Book a free 15-minute call and we\'ll show you the plan for your business.</p></div>'+
  '<div class="price-grid" id="book"><div class="plan rv">'+
    '<span class="tag">Growth plan</span>'+
    '<div class="amt"><b>₹9,999</b><span>/ month</span></div>'+
    '<p class="sub">Ad spend is paid straight to Meta from your own card.</p>'+
    '<ul><li>Feed posts &amp; carousels, designed for your brand</li><li>Reels, scripted and edited for you</li>'+
    '<li>Stories, captions &amp; hashtags</li><li>Monthly content calendar, published for you</li>'+
    '<li>Meta ad campaign with fresh creatives</li><li>Ads checked every day</li><li>Month to month, cancel any time</li></ul>'+
    BOOK+
  '</div></div>'+
'</div></section>',

  pband:
'<div class="pband"><div class="wrap pband-in">'+
  '<div class="pband-t"><b>Posts, reels &amp; Meta ads, done for you</b><span class="pband-p">₹9,999/month</span></div>'+
  '<a class="cta white" href="#book">Book a free call <span class="arr">→</span></a>'+
'</div></div>',

  testimonials:
'<section class="sec alt" id="testimonials"><div class="wrap">'+
  '<div class="head rv"><span class="eyebrow">Testimonials</span><h2>Straight from <span class="acc">the client chat.</span></h2></div>'+
  '<div class="shots" id="shots"></div>'+
  '<button class="shots-more" id="shotsMore" type="button">See more client chats</button>'+
  '<div class="cta-wrap rv">'+BOOK+'</div>'+
'</div></section>',

  results:
'<section class="sec alt" id="results"><div class="wrap">'+
  '<div class="head rv"><span class="eyebrow">Client results</span><h2>Real numbers. <span class="acc">Real ad accounts.</span></h2>'+
  '<p>Straight from Meta Ads Manager. Orders, enquiries and leads, not just likes.</p></div>'+
  '<div class="stats rv"><div class="stat"><b>50<em>+</em></b><span>Businesses grown</span></div><div class="stat"><b>4,700<em>+</em></b><span>Enquiries &amp; leads</span></div>'+
  '<div class="stat"><b>1,800<em>+</em></b><span>Online orders</span></div><div class="stat"><b>9<em>x</em></b><span>Best return on ad spend</span></div></div>'+
  '<div class="results teaser" data-results="6"></div>'+
  '<a class="seeall" href="results.html">See full results <span class="arr">→</span></a>'+
'</div></section>',

  faq:
'<section class="sec alt" id="faq"><div class="wrap">'+
  '<div class="head rv"><h2>Frequently asked questions</h2></div>'+
  '<div class="faq">'+
  '<details open><summary>What happens on the free call?</summary><p>In 15 minutes we look at your Instagram, your goals and your competitors, then tell you what we\'d do for you. No pressure, and you keep the ideas either way.</p></details>'+
  '<details><summary>How much does it cost?</summary><p>₹9,999 a month for everything: posts, reels, stories, captions, your content calendar and your Meta ad campaign, managed every day. Your ad spend goes straight to Meta on top of that, at whatever budget suits you.</p></details>'+
  '<details><summary>Do I pay for ads separately?</summary><p>Yes. Ad spend is paid straight to Meta from your own card, so you always see exactly what\'s spent. Our fee covers the planning, creatives and daily management.</p></details>'+
  '<details><summary>Do I need to be on camera or do shoots?</summary><p>No. We can work with your existing photos and videos, make motion-graphic and AI video, and tell you exactly what to film if you want more.</p></details>'+
  '<details><summary>How soon will I see results?</summary><p>Your first posts usually go live within a week of onboarding. Ads can start bringing enquiries in the first few weeks; organic growth builds month on month.</p></details>'+
  '<details><summary>Is there a long contract?</summary><p>No. It\'s month to month, and you can cancel any time.</p></details>'+
  '</div>'+
  '<div class="cta-wrap rv">'+BOOK+'</div>'+
'</div></section>',

  footer:
'<footer><div class="wrap"><div class="foot">'+
  '<div><a class="brand" href="./"><img src="assets/fm-logo.svg" alt="" width="40" height="20"><b>Framery <span>Media</span></b></a><p>Social media marketing for small businesses.</p></div>'+
  '<div><h4>Explore</h4><a href="results.html">Client results</a><a href="work.html">Our work</a><a href="./#faq">FAQ</a></div>'+
  '<div><h4>Get in touch</h4><a href="#book">Book a free call</a><span id="footContacts"></span></div>'+
  '</div>'+
  '<div class="pay"><span class="pay-l">We accept</span><span class="chip" title="Visa"><svg viewBox="0 0 32 32" width="34" height="34" fill="#1A1F71" aria-hidden="true"><path d="M23.26 11.495a6.7 6.7 0 0 0-2.323-.401c-2.557 0-4.364 1.292-4.375 3.141-.021 1.359 1.281 2.125 2.265 2.583 1.011.469 1.349.761 1.344 1.177-.005.641-.808.927-1.547.927-1.027 0-1.584-.14-2.443-.5l-.319-.151-.364 2.136c.625.255 1.745.479 2.901.5 2.724 0 4.5-1.281 4.52-3.256.021-1.083-.676-1.905-2.161-2.583-.896-.437-1.457-.735-1.457-1.183 0-.396.479-.812 1.479-.812a4.8 4.8 0 0 1 1.937.359l.245.109.359-2.057zm6.647-.224h-2c-.625 0-1.089.167-1.365.787l-3.844 8.713h2.719l.548-1.427 3.317.005c.083.333.317 1.421.317 1.421H32zm-17.027-.078h2.589l-1.62 9.504H11.26l1.62-9.509zm-6.583 5.234.265 1.323 2.536-6.479h2.745l-4.084 9.484H5.026l-2.24-8.031a.5.5 0 0 0-.245-.317A11 11 0 0 0 0 11.464l.031-.199h4.177c.563.021 1.021.199 1.177.803l.912 4.364zm20.406.974 1.037-2.661c-.016.025.213-.547.343-.907l.177.817.6 2.745h-2.157z"/></svg></span><span class="chip" title="Mastercard"><svg viewBox="0 0 38 24" width="32" height="20" aria-hidden="true"><circle cx="13" cy="12" r="11" fill="#EB001B"/><circle cx="25" cy="12" r="11" fill="#F79E1B" fill-opacity=".9"/></svg><b>Mastercard</b></span><span class="chip" title="PayPal"><svg viewBox="0 0 32 32" width="18" height="18" fill="#003087" aria-hidden="true"><path d="M10.962 18.494c-.219 1.2-1.087 6.794-1.344 8.375-.019.113-.063.156-.188.156H4.768a.76.76 0 0 1-.756-.869L7.675 2.912a1.27 1.27 0 0 1 1.25-1.056c9.519 0 10.319-.231 12.75.713 3.756 1.456 4.1 4.969 2.75 8.769-1.344 3.913-4.531 5.594-8.756 5.644-2.712.044-4.344-.438-4.706 1.512zM26.319 9.5c-.113-.081-.156-.113-.188.081a15 15 0 0 1-.55 2.1c-2.494 7.113-9.406 6.494-12.781 6.494-.381 0-.631.206-.681.587-1.412 8.775-1.694 10.606-1.694 10.606-.063.444.219.806.662.806h3.969c.538 0 .981-.394 1.088-.931.044-.337-.069.381.9-5.706.288-1.375.894-1.231 1.831-1.231 4.438 0 7.9-1.8 8.931-7.019.406-2.175.288-4.463-1.487-5.788z"/></svg><b>PayPal</b></span><span class="chip" title="USDT"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#26A17B"/><path d="M6.5 6.8h11v2.6h-4.2v1.3c2.6.2 4.5.8 4.5 1.5s-1.9 1.3-4.5 1.5v4.6h-2.6v-4.6c-2.6-.2-4.5-.8-4.5-1.5s1.9-1.3 4.5-1.5V9.4H6.5z" fill="#fff"/></svg><b>USDT</b></span><span class="chip txt" title="UPI"><b>UPI</b></span><span class="chip txt" title="Bank transfer"><b>Bank transfer</b></span></div>'+
  '<small>© <span id="yr"></span> Framery Media. Not affiliated with Instagram or Meta. Results vary by business.</small>'+
'</div></footer>'+
'<div class="mcta" id="mcta">'+BOOK+'</div>'+
'<div class="lb" id="lb" role="dialog" aria-modal="true"><button aria-label="Close">×</button><div id="lbIn"></div></div>'
};
document.querySelectorAll('[data-block]').forEach(function(el){ el.outerHTML=BLOCKS[el.getAttribute('data-block')]||''; });

/* =====================================================================
   RENDERING — no edits needed below this line.
   ===================================================================== */
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}

// ticker (duplicated for a seamless loop)
(function(){
  var t=document.getElementById('ticker'); if(!t) return;
  var h=INDUSTRIES.map(function(i){return '<span class="chip">'+esc(i.t)+(i.m?' <b>'+esc(i.m)+'</b>':'')+'</span>';}).join('');
  t.innerHTML=h+h;
})();

// results: data-results="6" shows the first 6 (teaser, fades out), empty = all
document.querySelectorAll('[data-results]').forEach(function(g){
  var n=parseInt(g.getAttribute('data-results'),10)||RESULTS.length;
  g.innerHTML=RESULTS.slice(0,n).map(function(r){
    return '<div class="res"><div class="top"><div><h3>'+esc(r.title)+'</h3><small>'+esc(r.text)+'</small></div><span class="metric">'+esc(r.metric)+'</span></div>'+
      '<div class="shot"><img src="'+esc(r.img)+'" alt="Meta Ads Manager results: '+esc(r.metric)+' for a '+esc(r.title.toLowerCase())+'" loading="lazy" data-zoom></div></div>';
  }).join('');
});

// portfolio tabs: data-limit on #gallery shows only the first few per tab (teaser)
(function(){
  var gal=document.getElementById('gallery'), tabs=document.getElementById('tabs'); if(!gal) return;
  var limit=parseInt(gal.getAttribute('data-limit'),10)||0;
  var curTab='ads',curCols=0;
  function nCols(){var w=gal.clientWidth||window.innerWidth;return w<560?2:w<800?3:4;}
  function renderWork(tab){
    curTab=tab; var n=nCols(); curCols=n;
    var list=WORK[tab]||[]; if(limit) list=list.slice(0,limit);
    var cards=list.map(function(it){
      var base='assets/work/'+tab+'/'+it[0], ar='aspect-ratio:'+it[1]+'/'+it[2];
      if(tab==='reels') return '<div class="item" data-video="'+base+'.mp4"><video src="'+base+'.mp4" poster="'+base+'.jpg" muted loop playsinline preload="none" style="'+ar+'"></video><span class="play"></span><span class="tag">'+esc(it[3])+'</span></div>';
      return '<div class="item"><img src="'+base+'.jpg" alt="'+esc(it[3])+' '+(tab==='ads'?'ad creative':'post')+' by Framery Media" loading="lazy" width="'+it[1]+'" height="'+it[2]+'" style="'+ar+'" data-zoom><span class="tag">'+esc(it[3])+'</span></div>';
    });
    var cols=[],hs=[];for(var c=0;c<n;c++){cols.push([]);hs.push(0);}
    list.forEach(function(it,i){var k=hs.indexOf(Math.min.apply(null,hs));cols[k].push(cards[i]);hs[k]+=it[2]/it[1]+0.05;});
    gal.innerHTML=cols.map(function(c){return '<div class="col">'+c.join('')+'</div>';}).join('');
    gal.querySelectorAll('.item[data-video]').forEach(function(card){
      var v=card.querySelector('video');
      card.addEventListener('mouseenter',function(){v.play().then(function(){card.classList.add('playing');}).catch(function(){});});
      card.addEventListener('mouseleave',function(){v.pause();card.classList.remove('playing');});
      card.addEventListener('click',function(){openLB('<video src="'+card.dataset.video+'" controls autoplay playsinline></video>');});
    });
  }
  if(tabs) tabs.addEventListener('click',function(e){
    var b=e.target.closest('.tab'); if(!b) return;
    this.querySelectorAll('.tab').forEach(function(t){t.classList.remove('on');t.setAttribute('aria-selected','false');});
    b.classList.add('on'); b.setAttribute('aria-selected','true'); renderWork(b.dataset.tab);
  });
  renderWork('ads');
  window.addEventListener('resize',function(){if(nCols()!==curCols)renderWork(curTab);});
})();

// testimonial screenshots: balanced columns (3 / 2 / 1 by width). On phones one
// full-width column so the chats are readable, first 6 shown, the rest behind a button.
(function(){
  var box=document.getElementById('shots'), cur=0; if(!box) return;
  function n(){var w=box.clientWidth||window.innerWidth;return w<560?1:w<860?2:3;}
  function render(){
    var k=n(); if(k===cur) return; cur=k;
    // tallest first into the shortest column (keeps columns level), then each
    // column keeps the list order
    var cols=[],hs=[]; for(var i=0;i<k;i++){cols.push([]);hs.push(0);}
    SHOTS.map(function(t,idx){return [t,idx];})
      .sort(function(a,b){return k===1?a[1]-b[1]:b[0][2]/b[0][1]-a[0][2]/a[0][1];})
      .forEach(function(p){
        var c=0; for(var j=1;j<k;j++) if(hs[j]<hs[c]) c=j;
        cols[c].push(p); hs[c]+=p[0][2]/p[0][1]+0.04;
      });
    box.innerHTML=cols.map(function(c){
      return '<div class="col">'+c.sort(function(a,b){return a[1]-b[1];}).map(function(p){var t=p[0];
        return '<img src="assets/testimonials/'+t[0]+'.jpg" alt="Client chat screenshot" loading="lazy" width="'+t[1]+'" height="'+t[2]+'" style="aspect-ratio:'+t[1]+'/'+t[2]+'"'+(k===1&&p[1]>=6?' class="more"':'')+' data-zoom>';
      }).join('')+'</div>';
    }).join('');
  }
  render(); window.addEventListener('resize',render);
  document.getElementById('shotsMore').addEventListener('click',function(){box.classList.add('all');});
})();

// lightbox
var lb=document.getElementById('lb'), lbIn=document.getElementById('lbIn');
function openLB(html){lbIn.innerHTML=html;lb.classList.add('on');document.body.style.overflow='hidden';}
function closeLB(){lb.classList.remove('on');lbIn.innerHTML='';document.body.style.overflow='';}
lb.addEventListener('click',function(e){if(e.target===lb||e.target.tagName==='BUTTON')closeLB();});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeLB();});
document.addEventListener('click',function(e){var z=e.target.closest('[data-zoom]'); if(z) openLB('<img src="'+z.getAttribute('src')+'" alt="">');});

// footer contacts + year
(function(){
  var foot='';
  if(CONFIG.whatsapp){foot+='<a href="'+esc(CONFIG.whatsapp)+'" target="_blank" rel="noopener">WhatsApp</a>';}
  if(CONFIG.instagram){foot+='<a href="'+esc(CONFIG.instagram)+'" target="_blank" rel="noopener">Instagram</a>';}
  document.getElementById('footContacts').innerHTML=foot;
  document.getElementById('yr').textContent=new Date().getFullYear();
})();

// scroll reveal
(function(){
  var els=document.querySelectorAll('.rv');
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');});return;}
  var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});},{threshold:.1});
  els.forEach(function(e){io.observe(e);});
})();

// hide sticky mobile CTA while another booking button is on screen
// (hero button, plan card, price bands), so two buttons never stack
(function(){
  var m=document.getElementById('mcta');
  if(!('IntersectionObserver' in window)) return;
  var els=[].slice.call(document.querySelectorAll('.hero a.cta, #book, .pband'));
  var vis=new Set();
  var io=new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?vis.add(e.target):vis.delete(e.target);});m.classList.toggle('hide',vis.size>0);},{threshold:.05});
  els.forEach(function(e){io.observe(e);});
})();

/* Cal.com: every "Book a free call" button (a.cta[href="#book"]) opens the Cal
   booking popup. No calendar sits on the page. With no calLink set, buttons
   scroll to the plan card (#book). */
if(CONFIG.calLink){
  (function (C, A, L) { var p = function (a, ar) { a.q.push(ar); }; var d = C.document; C.Cal = C.Cal || function () { var cal = C.Cal; var ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { var api = function () { p(api, arguments); }; var namespace = ar[1]; api.q = api.q || []; if(typeof namespace === "string"){cal.ns[namespace] = cal.ns[namespace] || api;p(cal.ns[namespace], ar);p(cal, ["initNamespace", namespace]);} else p(cal, ar); return;} p(cal, ar); }; })(window, "https://app.cal.com/embed/embed.js", "init");
  Cal("init",{origin:"https://cal.com"});
  Cal("ui",{theme:"light",hideEventTypeDetails:true,layout:"month_view",cssVarsPerTheme:{light:{"cal-brand":"#2C78B8"}}});
  // a finished booking = Meta "Schedule" conversion, once per page
  var booked=false;
  function onBooked(){ if(booked) return; booked=true; px('track','Schedule',{content_name:'Free 15 minute call'}); }
  Cal("on",{action:"bookingSuccessful",callback:onBooked});
  Cal("on",{action:"bookingSuccessfulV2",callback:onBooked});
  document.querySelectorAll('a.cta[href="#book"]').forEach(function(b){
    b.setAttribute('data-cal-link',CONFIG.calLink);
    b.setAttribute('data-cal-config','{"layout":"month_view","theme":"light"}');
  });
  // the popup opens where the visitor is; stop the #book jump behind it
  document.addEventListener('click',function(e){ if(e.target.closest('a.cta[data-cal-link]')) e.preventDefault(); });
}
