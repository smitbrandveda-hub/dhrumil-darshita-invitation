(() => {
  const cfg = window.WEDDING_CONFIG;
  const params = new URLSearchParams(location.search);
  const requested = (params.get('invite') || 'family').toLowerCase();
  const groupKey = cfg.groups[requested] ? requested : 'family';
  const group = cfg.groups[groupKey];
  const $ = (id) => document.getElementById(id);

  // Reveal the invitation with a cinematic cover transition.
  const opening = $('opening');
  const openButton = $('openInvitation');
  let opened = false;
  function openInvite() {
    if (opened) return;
    opened = true;
    opening.classList.add('closed');
    document.body.classList.remove('locked');
  }
  openButton.addEventListener('click', openInvite);
  document.addEventListener('keydown', (event) => {
    if (!opened && (event.key === 'Enter' || event.key === ' ')) {
      if (document.activeElement === openButton) {
        event.preventDefault();
        openInvite();
      }
    }
  });

  // Soft floating petals; decorative only.
  const petalHost = $('petals');
  for (let i = 0; i < 13; i++) {
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.style.left = (Math.random() * 100) + '%';
    petal.style.animationDelay = (Math.random() * 17) + 's';
    petal.style.animationDuration = (18 + Math.random() * 18) + 's';
    petal.style.transform = 'scale(' + (0.65 + Math.random() * 0.7) + ')';
    petalHost.appendChild(petal);
  }

  // Couple photo fallback when the family has not uploaded a photograph yet.
  const couplePhoto = $('couplePhoto');
  const couplePlaceholder = $('couplePlaceholder');
  couplePhoto.addEventListener('error', () => {
    couplePhoto.style.display = 'none';
    couplePlaceholder.style.display = 'grid';
  });
  couplePhoto.addEventListener('load', () => {
    couplePhoto.style.display = 'block';
    couplePlaceholder.style.display = 'none';
  });

  $('inviteLabel').textContent = group.title;
  $('eventIntro').textContent = group.subtitle;
  const selectedEvents = cfg.events.filter((event) => group.events.includes(event.id));
  const eventList = $('events');
  const icons = {
    lagan: '❧', mehendi: '❀', dandiya: '✧', 'haldi-pooja': 'ॐ',
    haldi: '❋', 'night-celebration': '✦', janmang: '♧', wedding: '♡'
  };
  const artLabels = {
    lagan: 'THE FIRST BLESSINGS', mehendi: 'COLOUR · MUSIC · MEMORIES',
    dandiya: 'AN EVENING OF TRADITION', 'haldi-pooja': 'AUSPICIOUS BEGINNINGS',
    haldi: 'A CELEBRATION IN YELLOW', 'night-celebration': 'LET THE FESTIVITIES GLOW',
    janmang: 'THE WEDDING PROCESSION', wedding: 'THE DAY OF FOREVER'
  };

  if (!selectedEvents.length) $('noEvents').hidden = false;
  selectedEvents.forEach((event, index) => {
    const card = document.createElement('article');
    card.className = 'event-card' + (index % 2 ? ' reverse' : '');
    const date = document.createElement('div');
    date.className = 'chapter-art';
    date.innerHTML = '<div class="art-mandala"></div><div class="chapter-icon">' + (icons[event.id] || '✦') + '</div><span class="chapter-art-label">' + escapeHtml(artLabels[event.id] || 'A WEDDING CELEBRATION') + '</span>';
    const content = document.createElement('div');
    content.className = 'chapter-content';
    const number = String(index + 1).padStart(2, '0');
    const title = escapeHtml(event.title);
    const description = escapeHtml(event.description);
    const venue = escapeHtml(event.venue);
    const time = escapeHtml(event.time);
    const gujarati = escapeHtml(event.gujarati || '');
    const mapAction = event.id === 'wedding' && group.showWeddingVenue
      ? '<a class="chapter-map" href="' + cfg.mapUrl + '" target="_blank" rel="noopener"><span>⌖</span> OPEN VENUE DIRECTIONS ↗</a>'
      : '';
    content.innerHTML =
      '<div class="chapter-number">CHAPTER ' + number + ' · ' + escapeHtml(event.day) + ' JANUARY 2027</div>' +
      '<h3 class="chapter-title">' + title + '</h3>' +
      (gujarati ? '<p class="chapter-gujarati">' + gujarati + '</p>' : '') +
      '<p class="chapter-description">' + description + '</p>' +
      '<div class="chapter-details"><span class="detail-pill">' + time + '</span></div>' +
      '<div class="chapter-venue">' + venue + '</div>' + mapAction;
    card.appendChild(date);
    card.appendChild(content);
    eventList.appendChild(card);
  });

  $('venueSection').style.display = group.showWeddingVenue ? 'block' : 'none';

  // Countdown to the wedding day at noon India time.
  const target = new Date(cfg.weddingDate).getTime();
  function tick() {
    let diff = Math.max(0, target - Date.now());
    const days = Math.floor(diff / 86400000); diff %= 86400000;
    const hours = Math.floor(diff / 3600000); diff %= 3600000;
    const minutes = Math.floor(diff / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    $('days').textContent = String(days).padStart(2, '0');
    $('hours').textContent = String(hours).padStart(2, '0');
    $('minutes').textContent = String(minutes).padStart(2, '0');
    $('seconds').textContent = String(seconds).padStart(2, '0');
  }
  tick();
  setInterval(tick, 1000);

  // Subtle scroll-reveal for event chapters.
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.event-card').forEach((card) => observer.observe(card));
  } else {
    document.querySelectorAll('.event-card').forEach((card) => card.classList.add('in-view'));
  }

  let gujarati = false;
  $('languageToggle').addEventListener('click', () => {
    gujarati = !gujarati;
    document.querySelectorAll('[data-en][data-gu]').forEach((element) => {
      element.textContent = gujarati ? element.dataset.gu : element.dataset.en;
    });
    $('languageToggle').innerHTML = gujarati ? 'EN <span>·</span> ગુજરાતી' : 'ગુજરાતી <span>·</span> EN';
    document.documentElement.lang = gujarati ? 'gu' : 'en';
  });

  $('shareButton').addEventListener('click', async () => {
    const url = location.href;
    const text = 'Dhrumil & Darshita invite you to celebrate with them: ' + url;
    if (navigator.share) {
      try { await navigator.share({ title: 'Dhrumil & Darshita', text, url }); } catch (error) {}
    } else if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(text);
        $('shareButton').innerHTML = 'INVITATION LINK COPIED <span>✓</span>';
      } catch (error) { window.prompt('Copy this invitation link', url); }
    } else {
      window.prompt('Copy this invitation link', url);
    }
  });

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (character) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[character]);
  }
})();