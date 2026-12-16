(() => {
  const cfg = window.WEDDING_CONFIG;
  const params = new URLSearchParams(location.search);
  const code = (params.get('code') || '').trim().toUpperCase();
  const $ = (id) => document.getElementById(id);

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
    if (!opened && (event.key === 'Enter' || event.key === ' ') && document.activeElement === openButton) {
      event.preventDefault();
      openInvite();
    }
  });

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

  const eventList = $('events');
  const noEvents = $('noEvents');
  const venueSection = $('venueSection');
  const inviteLabel = $('inviteLabel');
  const eventIntro = $('eventIntro');
  const iconByEvent = {
    lagan: '❧', 'mandap-muhurat': 'ॐ', 'ganesh-lapsi': '❋',
    'raas-ni-ramzat': '✧', 'swaruchi-bhojan': '❖',
    'jaan-prasthan': '♧', 'hast-melap': '♡'
  };
  const artByEvent = {
    lagan: 'THE FIRST FAMILY BLESSINGS',
    'mandap-muhurat': 'AN AUSPICIOUS BEGINNING',
    'ganesh-lapsi': 'SEEKING DIVINE BLESSINGS',
    'raas-ni-ramzat': 'AN EVENING OF TRADITION',
    'swaruchi-bhojan': 'A MEAL TO SHARE',
    'jaan-prasthan': 'THE WEDDING PROCESSION',
    'hast-melap': 'THE SACRED WEDDING CEREMONY'
  };

  function showMessage(message) {
    eventList.replaceChildren();
    noEvents.textContent = message;
    noEvents.hidden = false;
    venueSection.style.display = 'none';
  }

  function renderEvents(allowedGroups) {
    const allowedIds = new Set();
    const groupTitles = [];
    allowedGroups.forEach((groupId) => {
      const group = cfg.allocationGroups[groupId];
      if (!group) return;
      groupTitles.push(group.title);
      group.events.forEach((eventId) => allowedIds.add(eventId));
    });

    const selected = cfg.events.filter((event) => allowedIds.has(event.id));
    if (!selected.length) {
      inviteLabel.textContent = 'Personal invitation';
      eventIntro.textContent = 'Please contact the family who shared this invitation link.';
      showMessage('No event allocation is attached to this invitation code. Please contact the family.');
      return;
    }

    inviteLabel.textContent = groupTitles.join(' · ');
    eventIntro.textContent = 'These are the celebrations included in your personal invitation.';
    eventList.replaceChildren();
    noEvents.hidden = true;

    selected.forEach((event, index) => {
      const card = document.createElement('article');
      card.className = 'event-card' + (index % 2 ? ' reverse' : '');

      const artwork = document.createElement('div');
      artwork.className = 'chapter-art';
      const mandala = document.createElement('div');
      mandala.className = 'art-mandala';
      const icon = document.createElement('div');
      icon.className = 'chapter-icon';
      icon.textContent = iconByEvent[event.id] || '✦';
      const artLabel = document.createElement('span');
      artLabel.className = 'chapter-art-label';
      artLabel.textContent = artByEvent[event.id] || 'A WEDDING CELEBRATION';
      artwork.append(mandala, icon, artLabel);

      const content = document.createElement('div');
      content.className = 'chapter-content';
      const chapter = document.createElement('div');
      chapter.className = 'chapter-number';
      chapter.textContent = 'JANUARY ' + event.day + ', 2027';
      const title = document.createElement('h3');
      title.className = 'chapter-title';
      title.textContent = event.title;
      const gujarati = document.createElement('p');
      gujarati.className = 'chapter-gujarati';
      gujarati.textContent = event.gujarati || '';
      const description = document.createElement('p');
      description.className = 'chapter-description';
      description.textContent = event.description;
      const details = document.createElement('div');
      details.className = 'chapter-details';
      const time = document.createElement('span');
      time.className = 'detail-pill';
      time.textContent = event.time;
      details.appendChild(time);
      const venue = document.createElement('div');
      venue.className = 'chapter-venue';
      venue.textContent = event.venue;
      content.append(chapter, title, gujarati, description, details, venue);

      if (event.map) {
        const mapLink = document.createElement('a');
        mapLink.className = 'chapter-map';
        mapLink.href = cfg.mapUrl;
        mapLink.target = '_blank';
        mapLink.rel = 'noopener';
        mapLink.textContent = '⌖ OPEN VENUE DIRECTIONS ↗';
        content.appendChild(mapLink);
      }

      card.append(artwork, content);
      eventList.appendChild(card);
    });

    venueSection.style.display = selected.some((event) => event.map) ? 'block' : 'none';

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
  }

  function lookupInvite(inviteCode) {
    return new Promise((resolve, reject) => {
      const url = cfg.lookupEndpoint;
      if (!url) return reject(new Error('lookup_not_configured'));
      let settled = false;
      const script = document.createElement('script');
      const cleanup = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        script.remove();
        try { delete window.__weddingInviteLookup; } catch (error) { window.__weddingInviteLookup = undefined; }
      };
      const timer = setTimeout(() => { cleanup(); reject(new Error('lookup_timeout')); }, 12000);
      window.__weddingInviteLookup = (result) => {
        if (settled) return;
        cleanup();
        resolve(result);
      };
      script.onerror = () => { cleanup(); reject(new Error('lookup_failed')); };
      script.src = url + (url.includes('?') ? '&' : '?') + 'code=' + encodeURIComponent(inviteCode) + '&_=' + Date.now();
      document.head.appendChild(script);
    });
  }

  async function loadPersonalInvitation() {
    if (!code) {
      inviteLabel.textContent = 'Your personal invitation';
      eventIntro.textContent = 'Open the private invitation link shared with your family to view your event details.';
      showMessage('This is the general wedding page. Please open the personal invitation link shared by the family to see your invited ceremonies.');
      return;
    }

    inviteLabel.textContent = 'Your personal invitation';
    eventIntro.textContent = 'Checking your invitation details…';
    showMessage('Your private invitation is being checked.');

    try {
      const result = await lookupInvite(code);
      if (!result || result.ok !== true || !Array.isArray(result.events)) {
        eventIntro.textContent = 'Please contact the family who shared this invitation link.';
        showMessage('This invitation code could not be verified. Please contact the family who shared it.');
        return;
      }
      renderEvents(result.events);
    } catch (error) {
      if (error.message === 'lookup_not_configured') {
        eventIntro.textContent = 'Personal invitation access is being connected.';
        showMessage('Personal invitation links are not active yet. The family will share them once setup is complete.');
      } else {
        eventIntro.textContent = 'Please try the link again or contact the family.';
        showMessage('We could not check this invitation right now. Please try again later or contact the family.');
      }
    }
  }
  loadPersonalInvitation();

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

  let gujaratiMode = false;
  $('languageToggle').addEventListener('click', () => {
    gujaratiMode = !gujaratiMode;
    document.querySelectorAll('[data-en][data-gu]').forEach((element) => {
      element.textContent = gujaratiMode ? element.dataset.gu : element.dataset.en;
    });
    $('languageToggle').innerHTML = gujaratiMode ? 'EN <span>·</span> ગુજરાતી' : 'ગુજરાતી <span>·</span> EN';
    document.documentElement.lang = gujaratiMode ? 'gu' : 'en';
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
})();
