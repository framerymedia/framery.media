/* Framery booking calendar: a month-view booking popup backed by the Redwand
   booking service (through booking-proxy/, which adds CORS).
   No dependencies.  FBBooking.init({api, event, site, onBooked}); FBBooking.open(); */
(function(){
  'use strict';
  var MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
  var WD=['SUN','MON','TUE','WED','THU','FRI','SAT'];
  var ICON={
    prev:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
    next:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
    globe:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    clock:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
    back:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>',
    tick:'<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>'
  };

  var opt={}, root=null, tz='UTC', dur=15, h12=true;
  var view={y:0,m:0};      // month on screen (m 0-11)
  var byDay={};            // 'YYYY-MM-DD' -> [epoch seconds]
  var loaded={}, loading={}; // month key -> true / promise
  var sel=null, slot=null, step='cal', autoMove=0, lastFocus=null, busy=false;

  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function pad(n){return (n<10?'0':'')+n;}
  function key(y,m,d){return y+'-'+pad(m+1)+'-'+pad(d);}
  function mkey(y,m){return y+'-'+pad(m+1);}
  function dim(y,m){return new Date(Date.UTC(y,m+1,0)).getUTCDate();}

  var keyFmt;
  function dayKey(sec){ // the visitor's local date of an instant
    var p={}; keyFmt.formatToParts(new Date(sec*1000)).forEach(function(x){p[x.type]=x.value;});
    return p.year+'-'+p.month+'-'+p.day;
  }
  function todayKey(){return dayKey(Date.now()/1000);}
  function parseKey(k){var a=k.split('-');return {y:+a[0],m:+a[1]-1,d:+a[2]};}
  function ord(d){var s=d%100; if(s>=11&&s<=13) return d+'th'; return d+(['th','st','nd','rd'][d%10]||'th');}
  function timeLabel(sec){
    var s=new Intl.DateTimeFormat('en-US',{hour:'numeric',minute:'2-digit',hour12:h12,timeZone:tz}).format(new Date(sec*1000));
    return h12?s.replace(/\s/g,'').toLowerCase():s.replace(/^24:/,'00:');
  }
  function longDate(sec){return new Intl.DateTimeFormat('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:tz}).format(new Date(sec*1000));}
  function shortWd(k){var p=parseKey(k);return new Intl.DateTimeFormat('en-US',{weekday:'short',timeZone:'UTC'}).format(new Date(Date.UTC(p.y,p.m,p.d)));}
  function api(path){return String(opt.api||'').replace(/\/+$/,'')+path;}

  /* ---------- data ---------- */
  function loadMonth(y,m,force){
    var mk=mkey(y,m), t=parseKey(todayKey());
    if(y<t.y||(y===t.y&&m<t.m)){loaded[mk]=true;return Promise.resolve();}
    if(loaded[mk]&&!force) return Promise.resolve();
    if(loading[mk]) return loading[mk];
    var from=(y===t.y&&m===t.m)?t.d:1, days=Math.min(42,dim(y,m)-from+1);
    var url=api('/api/public/slots')+'?event='+encodeURIComponent(opt.event)+'&from='+key(y,m,from)+'&days='+days+'&tz='+encodeURIComponent(tz);
    loading[mk]=fetch(url,{headers:{Accept:'application/json'}}).then(function(r){
      if(!r.ok) throw new Error('HTTP '+r.status); return r.json();
    }).then(function(j){
      if(j&&j.durationMin) dur=j.durationMin;
      // replace this month's days, keep others
      Object.keys(byDay).forEach(function(k){if(k.slice(0,7)===mk) delete byDay[k];});
      var now=Date.now()/1000;
      (j&&j.slots||[]).forEach(function(s){
        s=+s; if(!(s>now)) return;
        var k=dayKey(s); (byDay[k]=byDay[k]||[]).push(s);
      });
      Object.keys(byDay).forEach(function(k){byDay[k].sort(function(a,b){return a-b;});});
      loaded[mk]=true;
    }).catch(function(e){ loaded[mk]='error'; }).then(function(){ delete loading[mk]; });
    return loading[mk];
  }
  function monthDays(y,m){var mk=mkey(y,m);return Object.keys(byDay).filter(function(k){return k.slice(0,7)===mk&&byDay[k].length;}).sort();}

  /* ---------- DOM ---------- */
  function build(){
    root=document.createElement('div');
    root.className='fbb-ov';
    root.setAttribute('role','dialog'); root.setAttribute('aria-modal','true'); root.setAttribute('aria-label','Book a free call');
    root.innerHTML=
      '<div class="fbb-box">'+
        '<button type="button" class="fbb-x" aria-label="Close">×</button>'+
        '<div class="fbb-step fbb-s-cal">'+
          '<div class="fbb-left">'+
            '<div class="fbb-mh"><h2 class="fbb-mt"></h2><div class="fbb-nav">'+
              '<button type="button" class="fbb-prev" aria-label="Previous month">'+ICON.prev+'</button>'+
              '<button type="button" class="fbb-next" aria-label="Next month">'+ICON.next+'</button></div></div>'+
            '<div class="fbb-wd">'+WD.map(function(w){return '<span>'+w+'</span>';}).join('')+'</div>'+
            '<div class="fbb-grid" role="grid"></div>'+
            '<div class="fbb-meta"><span>'+ICON.globe+'<em class="fbb-tz"></em></span><span>'+ICON.clock+'<em class="fbb-dur"></em></span></div>'+
          '</div>'+
          '<div class="fbb-right">'+
            '<div class="fbb-rh"><h3 class="fbb-dh"></h3>'+
              '<div class="fbb-tg" role="group" aria-label="Time format"><button type="button" data-h="12">12h</button><button type="button" data-h="24">24h</button></div></div>'+
            '<div class="fbb-slots"></div>'+
          '</div>'+
        '</div>'+
        '<div class="fbb-step fbb-s-form">'+
          '<form class="fbb-form" novalidate>'+
            '<button type="button" class="fbb-back">'+ICON.back+'<span>Back</span></button>'+
            '<h2>Your details</h2>'+
            '<p class="fbb-sum"></p>'+
            '<label>Name<input name="name" autocomplete="name" required maxlength="120"></label>'+
            '<label>Email<input name="email" type="email" autocomplete="email" required maxlength="200"></label>'+
            '<label>WhatsApp / phone<input name="phone" type="tel" autocomplete="tel" required maxlength="24" placeholder="+91 98765 43210"><small>With country code. 10-digit Indian numbers are fine.</small></label>'+
            '<label><span>Anything we should know? <i>(optional)</i></span><textarea name="note" rows="3" maxlength="1000" placeholder="Your business, your Instagram handle, what you want help with"></textarea></label>'+
            '<div class="fbb-hp" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div>'+
            '<p class="fbb-err" role="alert"></p>'+
            '<button type="submit" class="fbb-go">Confirm booking</button>'+
          '</form>'+
        '</div>'+
        '<div class="fbb-step fbb-s-done">'+
          '<div class="fbb-done">'+
            '<span class="fbb-tick">'+ICON.tick+'</span>'+
            '<h2>You\'re booked</h2>'+
            '<p class="fbb-when"></p>'+
            '<p class="fbb-sent"></p>'+
            '<a class="fbb-manage" target="_blank" rel="noopener">Change or cancel</a>'+
            '<button type="button" class="fbb-close">Close</button>'+
          '</div>'+
        '</div>'+
      '</div>';
    document.body.appendChild(root);
    root.querySelector('.fbb-tz').textContent=tz;

    root.addEventListener('click',function(e){
      var t=e.target;
      if(t===root||t.closest('.fbb-x')||t.closest('.fbb-close')){close();return;}
      if(t.closest('.fbb-prev')){move(-1);return;}
      if(t.closest('.fbb-next')){move(1);return;}
      var d=t.closest('.fbb-day[data-k]'); if(d){sel=d.getAttribute('data-k');renderGrid();renderSlots();return;}
      var tg=t.closest('.fbb-tg button'); if(tg){h12=tg.getAttribute('data-h')==='12';try{localStorage.setItem('fbb-h',h12?'12':'24');}catch(_){} renderSlots();return;}
      var s=t.closest('.fbb-slot'); if(s){slot=+s.getAttribute('data-s');showForm();return;}
      if(t.closest('.fbb-back')){go('cal');return;}
    });
    root.addEventListener('keydown',function(e){
      if(e.key==='Escape'){e.stopPropagation();close();}
      if(e.key==='Tab') trap(e);
    });
    root.querySelector('.fbb-form').addEventListener('submit',submit);
  }

  function trap(e){
    var f=[].slice.call(root.querySelectorAll('.fbb-x, .fbb-step.on button:not([disabled]), .fbb-step.on input:not([tabindex="-1"]), .fbb-step.on textarea, .fbb-step.on a[href]'))
      .filter(function(x){return x.offsetParent!==null;});
    if(!f.length) return;
    var a=f[0], z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}
    else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}
  }

  function go(s){
    step=s;
    ['cal','form','done'].forEach(function(n){root.querySelector('.fbb-s-'+n).classList.toggle('on',n===s);});
    root.querySelector('.fbb-box').setAttribute('data-step',s);
    root.querySelector('.fbb-box').scrollTop=0;
  }

  function renderGrid(){
    var y=view.y, m=view.m, t=parseKey(todayKey()), tk=todayKey(), mk=mkey(y,m);
    root.querySelector('.fbb-mt').innerHTML='<b>'+MONTHS[m]+'</b> <span>'+y+'</span>';
    root.querySelector('.fbb-prev').disabled=(y<t.y||(y===t.y&&m<=t.m));
    root.querySelector('.fbb-dur').textContent=dur+' min call';
    var first=new Date(Date.UTC(y,m,1)).getUTCDay(), n=dim(y,m), h='';
    for(var i=0;i<first;i++) h+='<span class="fbb-pad"></span>';
    for(var d=1;d<=n;d++){
      var k=key(y,m,d), has=byDay[k]&&byDay[k].length, cls='fbb-day'+(k===tk?' today':'')+(k===sel?' sel':'');
      var lbl=new Intl.DateTimeFormat('en-GB',{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'}).format(new Date(Date.UTC(y,m,d)));
      h+=has
        ? '<button type="button" class="'+cls+' open" data-k="'+k+'" aria-label="'+esc(lbl)+', times available"'+(k===sel?' aria-pressed="true"':'')+'><span>'+d+'</span></button>'
        : '<span class="'+cls+'" aria-label="'+esc(lbl)+', no times"><span>'+d+'</span></span>';
    }
    var g=root.querySelector('.fbb-grid');
    g.innerHTML=h;
    g.classList.toggle('busy',!!loading[mk]);
  }

  function renderSlots(){
    var box=root.querySelector('.fbb-slots'), dh=root.querySelector('.fbb-dh'), mk=mkey(view.y,view.m);
    root.querySelectorAll('.fbb-tg button').forEach(function(b){var on=(b.getAttribute('data-h')==='12')===h12;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false');});
    if(loading[mk]){dh.innerHTML='&nbsp;';box.innerHTML='<div class="fbb-load">'+'<i></i>'.repeat(6)+'</div>';return;}
    if(loaded[mk]==='error'){dh.innerHTML='&nbsp;';box.innerHTML='<p class="fbb-empty">Couldn\'t load times. <button type="button" class="fbb-retry">Try again</button></p>';
      box.querySelector('.fbb-retry').onclick=function(){delete loaded[mk];show();};return;}
    if(!sel||!byDay[sel]||!byDay[sel].length){dh.innerHTML='&nbsp;';box.innerHTML='<p class="fbb-empty">No times left this month. Try the next one.</p>';return;}
    var p=parseKey(sel);
    dh.innerHTML='<b>'+shortWd(sel)+'</b> <span>'+ord(p.d)+'</span>';
    box.innerHTML=byDay[sel].map(function(s){return '<button type="button" class="fbb-slot" data-s="'+s+'">'+esc(timeLabel(s))+'</button>';}).join('');
  }

  function show(){ // load the month on screen, then auto-pick its first free day
    var y=view.y, m=view.m;
    var p=loadMonth(y,m);
    renderGrid(); renderSlots();
    return p.then(function(){
      if(view.y!==y||view.m!==m) return;
      var days=monthDays(y,m);
      if(!sel||sel.slice(0,7)!==mkey(y,m)||!byDay[sel]) sel=days[0]||null;
      // nothing left this month on first open: look ahead up to two months
      if(!days.length&&loaded[mkey(y,m)]===true&&autoMove<2){autoMove++;move(1);return;}
      autoMove=2;
      renderGrid(); renderSlots();
    });
  }
  function move(dir){
    var m=view.m+dir, y=view.y; if(m<0){m=11;y--;} if(m>11){m=0;y++;}
    view={y:y,m:m}; sel=null; return show();
  }

  function showForm(){
    root.querySelector('.fbb-sum').textContent=longDate(slot)+' · '+timeLabel(slot)+' · '+dur+' min · '+tz;
    root.querySelector('.fbb-err').textContent='';
    go('form');
    root.querySelector('input[name="name"]').focus();
  }

  function phoneOf(v){
    var d=String(v||'').replace(/[^\d+]/g,'');
    var plus=d.charAt(0)==='+'; d=d.replace(/\D/g,'');
    if(!plus&&d.indexOf('00')===0) d=d.slice(2);
    else if(!plus&&d.length===11&&d.charAt(0)==='0') d='91'+d.slice(1);
    else if(!plus&&d.length===10) d='91'+d;
    return (d.length>=8&&d.length<=15)?'+'+d:'';
  }
  function utm(){
    var q=new URLSearchParams(location.search), o={};
    ['source','medium','campaign','term','content'].forEach(function(k){o[k]=q.get('utm_'+k)||'';});
    return o;
  }

  function submit(e){
    e.preventDefault(); if(busy) return;
    var f=e.target, err=f.querySelector('.fbb-err'), btn=f.querySelector('.fbb-go');
    var name=f.name.value.trim(), email=f.email.value.trim(), phone=phoneOf(f.phone.value), note=f.note.value.trim();
    err.textContent='';
    if(!name){err.textContent='Please enter your name.';f.name.focus();return;}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){err.textContent='Please enter a valid email.';f.email.focus();return;}
    if(!phone){err.textContent='Please enter your WhatsApp or phone number with country code.';f.phone.focus();return;}
    if(f.website.value){done(email,null);return;} // honeypot: bots get a fake success, nothing is booked
    busy=true; btn.disabled=true; btn.textContent='Booking…';
    var body={event:opt.event,name:name,email:email,phone:phone,start:slot,tz:tz,page:location.href,utm:utm(),answers:note?{note:note}:{}};
    fetch(api('/api/public/book'),{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(body)})
      .then(function(r){return r.json().catch(function(){return {};}).then(function(j){return {s:r.status,j:j};});})
      .then(function(r){
        if(r.s===201||r.s===200){done(email,r.j);if(opt.onBooked) try{opt.onBooked(r.j);}catch(_){} return;}
        if(r.s===409){
          sel=dayKey(slot);
          go('cal');
          loadMonth(view.y,view.m,true).then(function(){
            if(!byDay[sel]) sel=monthDays(view.y,view.m)[0]||null;
            renderGrid(); renderSlots();
            var b=root.querySelector('.fbb-slots');
            b.insertAdjacentHTML('afterbegin','<p class="fbb-taken" role="alert">Sorry, that time was just taken. Please pick another.</p>');
          });
          renderGrid(); renderSlots();
          return;
        }
        err.textContent=(r.j&&r.j.message)||'Something went wrong. Please try again.';
      })
      .catch(function(){err.textContent='Couldn\'t reach the booking service. Check your connection and try again.';})
      .then(function(){busy=false;btn.disabled=false;btn.textContent='Confirm booking';});
  }

  function done(email,j){
    root.querySelector('.fbb-when').textContent=longDate(slot)+', '+timeLabel(slot)+' ('+tz+')';
    root.querySelector('.fbb-sent').innerHTML='A confirmation was sent to <b>'+esc(email)+'</b>.';
    var a=root.querySelector('.fbb-manage'), u=j&&j.url;
    if(u){ a.href=/^https?:\/\//.test(u)?u:String(opt.site||opt.api).replace(/\/+$/,'')+(u.charAt(0)==='/'?'':'/')+u; a.style.display=''; }
    else a.style.display='none';
    go('done');
    // book again later: forget the chosen time, refresh times next open
    loaded={}; byDay={};
    root.querySelector('.fbb-close').focus();
  }

  function open(){
    if(!root) build();
    lastFocus=document.activeElement;
    go('cal');
    root.querySelector('.fbb-form').reset();
    root.classList.add('on');
    document.documentElement.classList.add('fbb-lock');
    if(!view.y){var t=parseKey(todayKey());view={y:t.y,m:t.m};}
    autoMove=0; show();
    root.querySelector('.fbb-x').focus();
  }
  function close(){
    if(!root) return;
    root.classList.remove('on');
    document.documentElement.classList.remove('fbb-lock');
    if(step==='done'){ var t=parseKey(todayKey()); view={y:t.y,m:t.m}; sel=null; go('cal'); }
    if(lastFocus&&lastFocus.focus) try{lastFocus.focus();}catch(_){}
  }

  function init(o){
    opt=o||{};
    try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC';}catch(_){tz='UTC';}
    try{keyFmt=new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'});}
    catch(_){tz='UTC';keyFmt=new Intl.DateTimeFormat('en-CA',{timeZone:'UTC',year:'numeric',month:'2-digit',day:'2-digit'});}
    try{var s=localStorage.getItem('fbb-h'); if(s) h12=s==='12';}catch(_){}
    FB.ready=true;
    return FB;
  }

  var FB={init:init,open:open,close:close,ready:false};
  window.FBBooking=FB;
})();
