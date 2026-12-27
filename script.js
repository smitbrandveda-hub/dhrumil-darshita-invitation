(() => {
  const cfg = window.WEDDING_CONFIG;
  const params = new URLSearchParams(location.search);
  const code = (params.get('code') || '').trim().toUpperCase();
  const $ = (id) => document.getElementById(id);

  const opening = $('opening');
  const openButton = $('openInvitation');
  let opened = false;
  let gujaratiMode = false;
  let guestGroups = [];
  let emptyMessage = {
    en: 'This is the general wedding page. Please open the personal invitation link shared by the family to see your invited ceremonies.',
    gu: 'તમારા માટેના પ્રસંગો જોવા પરિવાર તરફથી મોકલવામાં આવેલી વ્યક્તિગત આમંત્રણ લિંક ખોલશો.'
  };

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

  // Load the supplied couple portrait from the small, locally hosted image asset.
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
  if (window.COUPLE_PHOTO_DATA) {
    couplePhoto.src = window.COUPLE_PHOTO_DATA;
  }

  const eventList = $('events');
  const noEvents = $('noEvents');
  const venueSection = $('venueSection');
  const inviteLabel = $('inviteLabel');
  const eventIntro = $('eventIntro');

  const iconByEvent = {
    lagan: '❧',
    'mandap-muhurat': 'ॐ',
    'ganesh-lapsi': '❋',
    'raas-ni-ramzat': '✧',
    'swaruchi-bhojan': '❖',
    'jaan-prasthan': '♧',
    'hast-melap': '♡'
  };

  function toGujaratiDigits(value) {
    return String(value).replace(/[0-9]/g, (digit) => '૦૧૨૩૪૫૬૭૮૯'[Number(digit)]);
  }

  function getGroupTitles(groups) {
    return groups.map((groupId) => {
      const group = cfg.allocationGroups[groupId];
      return group ? (gujaratiMode ? group.titleGu : group.title) : '';
    }).filter(Boolean);
  }

  function showMessage(messageEn, messageGu) {
    eventList.replaceChildren();
    noEvents.textContent = gujaratiMode ? messageGu : messageEn;
    noEvents.hidden = false;
    venueSection.style.display = 'none';
  }

  function renderEvents(allowedGroups) {
    const allowedIds = new Set();
    allowedGroups.forEach((groupId) => {
      const group = cfg.allocationGroups[groupId];
      if (group) group.events.forEach((eventId) => allowedIds.add(eventId));
    });

    const selected = cfg.events.filter((event) => allowedIds.has(event.id));
    if (!selected.length) {
      inviteLabel.textContent = gujaratiMode ? 'વ્યક્તિગત આમંત્રણ' : 'Personal invitation';
      eventIntro.textContent = gujaratiMode
        ? 'આ આમંત્રણ અંગે પરિવારનો સંપર્ક કરશો.'
        : 'Please contact the family who shared this invitation link.';
      showMessage(
        'No event allocation is attached to this invitation code. Please contact the family.',
        'આ આમંત્રણ કોડ સાથે કોઈ પ્રસંગની ફાળવણી જોડાયેલી નથી. કૃપા કરીને પરિવારનો સંપર્ક કરશો.'
      );
      return;
    }

    inviteLabel.textContent = getGroupTitles(allowedGroups).join(' · ');
    eventIntro.textContent = gujaratiMode
      ? 'આપના વ્યક્તિગત આમંત્રણમાં સમાવિષ્ટ પ્રસંગો નીચે દર્શાવ્યા છે.'
      : 'These are the celebrations included in your personal invitation.';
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
      artLabel.textContent = gujaratiMode
        ? (event.artLabelGu || 'લગ્નોત્સવ')
        : (event.artLabel || 'A WEDDING CELEBRATION');
      artwork.append(mandala, icon, artLabel);

      const content = document.createElement('div');
      content.className = 'chapter-content';
      const chapter = document.createElement('div');
      chapter.className = 'chapter-number';
      chapter.textContent = gujaratiMode
        ? 'જાન્યુઆરી ' + toGujaratiDigits(event.day) + ', ૨૦૨૭'
        : 'JANUARY ' + event.day + ', 2027';

      const title = document.createElement('h3');
      title.className = 'chapter-title';
      title.textContent = gujaratiMode ? (event.titleGu || event.title) : event.title;

      const gujarati = document.createElement('p');
      gujarati.className = 'chapter-gujarati';
      gujarati.textContent = event.titleGu || '';
      gujarati.style.display = gujaratiMode ? 'none' : (event.titleGu ? 'block' : 'none');

      const description = document.createElement('p');
      description.className = 'chapter-description';
      description.textContent = gujaratiMode
        ? (event.descriptionGu || event.description)
        : event.description;

      const details = document.createElement('div');
      details.className = 'chapter-details';
      const time = document.createElement('span');
      time.className = 'detail-pill';
      time.textContent = gujaratiMode ? (event.timeGu || event.time) : event.time;
      details.appendChild(time);

      const venue = document.createElement('div');
      venue.className = 'chapter-venue';
      venue.textContent = gujaratiMode ? (event.venueGu || event.venue) : event.venue;
      content.append(chapter, title, gujarati, description, details, venue);

      if (event.map) {
        const mapLink = document.createElement('a');
        mapLink.className = 'chapter-map';
        mapLink.href = cfg.mapUrl;
        mapLink.target = '_blank';
        mapLink.rel = 'noopener';
        mapLink.textContent = gujaratiMode ? '⌖ સ્થળનો માર્ગ જુઓ ↗' : '⌖ OPEN VENUE DIRECTIONS ↗';
        content.appendChild(mapLink);
      }

      card.append(artwork, content);
      eventList.appendChild(card);
    });

    venueSection.style.display = selected.some((event) => event.map) ? 'block' : 'none';
    observeEventCards();
  }

  function observeEventCards() {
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

  function applyLanguage() {
    document.querySelectorAll('[data-en][data-gu]').forEach((element) => {
      const translated = gujaratiMode ? element.dataset.gu : element.dataset.en;
      if (element.dataset.html === 'true') {
        element.innerHTML = translated;
      } else {
        element.textContent = translated;
      }
    });
    $('languageToggle').innerHTML = gujaratiMode
      ? 'EN <span>·</span> ગુજરાતી'
      : 'ગુજરાતી <span>·</span> EN';
    $('languageToggle').setAttribute('aria-label', gujaratiMode ? 'Switch to English' : 'ગુજરાતી ભાષામાં બદલો');
    document.documentElement.lang = gujaratiMode ? 'gu' : 'en';

    if (guestGroups.length) {
      renderEvents(guestGroups);
    } else {
      inviteLabel.textContent = gujaratiMode ? 'તમારું વ્યક્તિગત આમંત્રણ' : 'Your personal invitation';
      eventIntro.textContent = gujaratiMode
        ? 'તમારા માટેના પ્રસંગો જોવા પરિવાર તરફથી મોકલવામાં આવેલી વ્યક્તિગત આમંત્રણ લિંક ખોલશો.'
        : 'Open the private invitation link shared with your family to view your event details.';
      showMessage(emptyMessage.en, emptyMessage.gu);
    }
  }

  function lookupInvite(inviteCode) {
    return new Promise((resolve, reject) => {
      const url = cfg.lookupEndpoint;
      if (!url) return reject(new Error('lookup_not_configured'));

      let settled = false;
      const callbackName = '__weddingInviteLookup';
      const script = document.createElement('script');
      const cleanup = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        script.remove();
        try { delete window[callbackName]; }
        catch (error) { window[callbackName] = undefined; }
      };
      const timer = setTimeout(() => {
        cleanup();
        reject(new Error('lookup_timeout'));
      }, 15000);

      window[callbackName] = (result) => {
        if (settled) return;
        cleanup();
        resolve(result);
      };

      script.onerror = () => {
        cleanup();
        reject(new Error('lookup_failed'));
      };
      script.src = url + (url.includes('?') ? '&' : '?')
        + 'code=' + encodeURIComponent(inviteCode)
        + '&_=' + Date.now();
      document.head.appendChild(script);
    });
  }

  async function loadPersonalInvitation() {
    if (!code) {
      emptyMessage = {
        en: 'This is the general wedding page. Please open the personal invitation link shared by the family to see your invited ceremonies.',
        gu: 'તમારા માટેના પ્રસંગો જોવા પરિવાર તરફથી મોકલવામાં આવેલી વ્યક્તિગત આમંત્રણ લિંક ખોલશો.'
      };
      applyLanguage();
      return;
    }

    inviteLabel.textContent = gujaratiMode ? 'આપનું વ્યક્તિગત આમંત્રણ' : 'Your personal invitation';
    eventIntro.textContent = gujaratiMode ? 'આમંત્રણની વિગતો તપાસી રહ્યા છીએ…' : 'Checking your invitation details…';
    showMessage('Your private invitation is being checked.', 'આપના વ્યક્તિગત આમંત્રણની વિગતો તપાસી રહ્યા છીએ.');

    try {
      const result = await lookupInvite(code);
      if (!result || result.ok !== true || !Array.isArray(result.events)) {
        emptyMessage = {
          en: 'This invitation code could not be verified. Please contact the family who shared it.',
          gu: 'આ આમંત્રણ કોડની ચકાસણી થઈ શકી નથી. કૃપા કરીને આમંત્રણ મોકલનાર પરિવારનો સંપર્ક કરશો.'
        };
        applyLanguage();
        return;
      }

      guestGroups = result.events;
      renderEvents(guestGroups);
    } catch (error) {
      const isNotConfigured = error.message === 'lookup_not_configured';
      emptyMessage = isNotConfigured
        ? {
            en: 'Personal invitation links are not active yet. The family will share them once setup is complete.',
            gu: 'વ્યક્તિગત આમંત્રણ લિંક્સ હજી સક્રિય નથી. વ્યવસ્થા પૂર્ણ થયા પછી પરિવાર તરફથી મોકલવામાં આવશે.'
          }
        : {
            en: 'We could not check this invitation right now. Please try again later or contact the family.',
            gu: 'હાલમાં આ આમંત્રણની ચકાસણી થઈ શકી નથી. ફરી પ્રયાસ કરશો અથવા પરિવારનો સંપર્ક કરશો.'
          };
      applyLanguage();
    }
  }

  // Countdown to 20 January 2027 at noon India time.
  const target = new Date(cfg.weddingDate).getTime();
  function tick() {
    let diff = Math.max(0, target - Date.now());
    const days = Math.floor(diff / 86400000); diff %= 86400000;
    const hours = Math.floor(diff / 3600000); diff %= 3600000;
    const minutes = Math.floor(diff / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    const localizeNumber = (value) => {
      const padded = String(value).padStart(2, '0');
      return gujaratiMode ? toGujaratiDigits(padded) : padded;
    };
    $('days').textContent = localizeNumber(days);
    $('hours').textContent = localizeNumber(hours);
    $('minutes').textContent = localizeNumber(minutes);
    $('seconds').textContent = localizeNumber(seconds);
  }
  tick();
  setInterval(tick, 1000);

  $('languageToggle').addEventListener('click', () => {
    gujaratiMode = !gujaratiMode;
    applyLanguage();
  });

  $('shareButton').addEventListener('click', async () => {
    const url = location.href;
    const shareText = gujaratiMode
      ? 'ધ્રુમિલ અને દર્શિતા આપને લગ્નોત્સવમાં પધારવા આમંત્રિત કરે છે: ' + url
      : 'Dhrumil & Darshita invite you to celebrate with them: ' + url;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Dhrumil & Darshita', text: shareText, url });
      } catch (error) {}
    } else if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(shareText);
        $('shareButton').innerHTML = gujaratiMode
          ? 'આમંત્રણ લિંક કૉપી થઈ <span>✓</span>'
          : 'INVITATION LINK COPIED <span>✓</span>';
      } catch (error) {
        window.prompt('Copy this invitation link', url);
      }
    } else {
      window.prompt('Copy this invitation link', url);
    }
  });

  loadPersonalInvitation();
})();
