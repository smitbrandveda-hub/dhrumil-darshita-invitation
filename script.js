(() => {
  const cfg = window.WEDDING_CONFIG;
  const params = new URLSearchParams(location.search);
  const requested = (params.get('invite') || 'family').toLowerCase();
  const groupKey = cfg.groups[requested] ? requested : 'family';
  const group = cfg.groups[groupKey];
  const $ = (id) => document.getElementById(id);
  const opening = $('opening');
  const envelope = document.querySelector('.envelope');
  let opened = false;
  function openInvite(){ if(opened) return; opened=true; envelope.classList.add('open'); setTimeout(()=>opening.classList.add('closed'),650); }
  envelope.addEventListener('click', openInvite);
  envelope.addEventListener('keydown', e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openInvite();}});
  $('inviteLabel').textContent = group.title;
  $('eventIntro').textContent = group.subtitle;
  const selected = cfg.events.filter(e=>group.events.includes(e.id));
  const list = $('events');
  if(!selected.length) $('noEvents').hidden=false;
  selected.forEach(e=>{
    const card=document.createElement('article');card.className='event-card';
    card.innerHTML=`<div class="event-date"><strong>${e.day}</strong><span>${e.month} · ${e.year}</span></div><div class="event-content"><h3>${escapeHtml(e.title)}</h3><div class="event-guj">${escapeHtml(e.gujarati||'')}</div><p>${escapeHtml(e.description)}</p><p class="event-meta">${escapeHtml(e.time)}</p><p class="event-location">⌖ ${escapeHtml(e.venue)}</p>${e.id==='wedding'&&group.showWeddingVenue?`<div class="event-actions"><a href="${cfg.mapUrl}" target="_blank" rel="noopener">OPEN MAPS ↗</a></div>`:''}</div>`;
    list.appendChild(card);
  });
  $('venueSection').style.display=group.showWeddingVenue?'block':'none';
  // Countdown to January 20, 2027 at noon India time.
  const target = new Date(cfg.weddingDate).getTime();
  function tick(){const now=Date.now();let diff=Math.max(0,target-now);const days=Math.floor(diff/86400000);diff%=86400000;const hours=Math.floor(diff/3600000);diff%=3600000;const minutes=Math.floor(diff/60000);const seconds=Math.floor((diff%60000)/1000);$('days').textContent=String(days).padStart(2,'0');$('hours').textContent=String(hours).padStart(2,'0');$('minutes').textContent=String(minutes).padStart(2,'0');$('seconds').textContent=String(seconds).padStart(2,'0');}
  tick();setInterval(tick,1000);
  let gujarati=false;
  $('languageToggle').addEventListener('click',()=>{
    gujarati=!gujarati;
    document.querySelectorAll('[data-en][data-gu]').forEach(el=>{el.textContent=gujarati?el.dataset.gu:el.dataset.en;});
    $('languageToggle').textContent=gujarati?'EN / ગુજરાતી':'ગુજરાતી / EN';
    document.documentElement.lang=gujarati?'gu':'en';
  });
  $('shareButton').addEventListener('click',async()=>{
    const url=location.href;
    const text=`Dhrumil & Darshita invite you to celebrate with them: ${url}`;
    if(navigator.share){try{await navigator.share({title:'Dhrumil & Darshita',text,url});}catch(e){}}
    else if(navigator.clipboard){try{await navigator.clipboard.writeText(text);$('shareButton').textContent='INVITATION LINK COPIED ✓';}catch(e){prompt('Copy this invitation link',url);}}
    else prompt('Copy this invitation link',url);
  });
  function escapeHtml(str){return String(str??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
})();
