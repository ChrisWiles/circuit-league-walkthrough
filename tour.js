(() => {
  const videoHash = '#finding-a-game';
  const film = document.getElementById('film');
  const video = film.querySelector('video');
  const poster = all.find(shot => shot.file === 'dec15-home-league');
  if (poster) {
    document.getElementById('home-preview').src = poster.preview;
    video.poster = poster.preview;
  }
  let returnHash = '';
  function openVideo(play) {
    if (film.open) return;
    returnHash = location.hash === videoHash ? '' : location.hash;
    history.replaceState(null, '', videoHash);
    film.showModal();
    // Only a deliberate click starts the movie. A shared URL opens on the still frame.
    if (play) video.play().catch(() => {});
  }
  document.querySelectorAll('a[href="#finding-a-game"]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      openVideo(true);
    });
  });
  film.addEventListener('close', () => {
    if (film.open) return;
    video.pause();
    if (video.readyState) video.currentTime = 0;
    if (location.hash === videoHash) history.replaceState(null, '', location.pathname + location.search + returnHash);
  });
  function syncVideo() {
    if (location.hash === videoHash) openVideo(false);
    else if (film.open) film.close();
  }
  window.addEventListener('hashchange', syncVideo);
  syncVideo();

  const finder = document.getElementById('tour-finder');
  const query = document.getElementById('query');
  const destinations = document.getElementById('destinations');
  const status = document.getElementById('search-status');
  const updatesOnly = document.getElementById('updates-only');
  const normalize = value => value.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const terms = {
    'open-play': 'league night sessions venue sign',
    'host-open-play': 'league night courts signup format',
    'check-in': 'league night attendance',
    'open-play-skill-groups': 'open play league night host move swap player court skill rotation',
    'open-play-group-scores': 'open play league night skill groups court report confirm game',
    'open-play-group-results': 'open play league night skill groups standings scores share link PD point differential',
    'open-play-round-robin': 'open play league night round robin partners sit out',
    'rotations-live': 'league night open play group court calls line queue',
    'open-play-scores': 'league night confirmation opponent',
    crews: 'leaderboard doubles only shared first tied place PD point differential three games singles join fourth',
    'crew-night': 'weekly crew night session Open Play automatic check-in arrive attendance RSVP rotation hosting confirmation',
    'crew-invites': 'crew links invitation browser QR code chat friends member venue signup',
    'crew-settings': 'owner remove host leave cancel weekly dates report name',
    'crew-highlights': 'weekly badges giant slayer underdog highlights rank reactions chat private points movement',
    'open-play-highlights': 'upset standings giant slayer underdog badges recap achievements rank live stats',
    'open-play-results': 'league night session standings PD point differential',
    'player-history': 'leaderboard record privacy partners opponents repeat games',
    notifications: 'push permission score alerts',
  };
  const shortcuts = [
    { id: 'finding-a-game', title: 'Watch matchmaking', detail: 'Video · 0:11', keywords: 'radar finding a game animation' },
    { id: 'try-season', title: 'Try Your season', detail: 'Interactive example', keywords: 'standings record partners point differential' },
    { id: 'year-in-review', title: '2027 Year in Review', detail: 'Interactive example · iOS and email captures', keywords: 'annual recap year end app screens gallery iOS iPhone email captures story slideshow notification push tournament games podiums monthly highlights share card' },
    ...CHAPTERS.map(chapter => ({ id: chapter.id, title: chapter.title, keywords: terms[chapter.id], detail: chapter.shots.length + (chapter.shots.length === 1 ? ' screen' : ' screens') })),
  ];
  const screens = all.map(shot => ({
    id: 'shot-' + shot.file, title: shot.t, detail: shot.n + ' · ' + shot.chapter,
    keywords: [shot.d, shot.platform, terms[shot.chapterId]].join(' '), updated: shot.updated,
  }));
  function display() {
    const term = normalize(query.value);
    const words = term.split(' ');
    const choices = updatesOnly.checked ? screens.filter(item => item.updated)
      : term ? [...shortcuts, ...screens] : shortcuts;
    const items = term ? choices.filter(item => {
      const haystack = normalize([item.title, item.detail, item.keywords].join(' '));
      return words.every(word => haystack.includes(word));
    }) : choices;
    destinations.replaceChildren();
    destinations.scrollTop = 0;
    for (const { id, title, detail } of items) {
      const link = document.createElement('a');
      link.href = '#' + id;
      const section = document.createElement('small');
      section.textContent = detail;
      link.append(title, section);
      destinations.append(link);
    }
    if (!items.length) destinations.textContent = 'No screens found. Try another search.';
    status.textContent = items.length + (items.length === 1 ? ' result' : ' results');
  }
  function openFinder(updated) {
    query.value = '';
    updatesOnly.checked = updated;
    display();
    finder.showModal();
    if (updated) updatesOnly.focus();
    else query.focus();
  }
  document.getElementById('find').addEventListener('click', () => openFinder(false));
  document.getElementById('updates').addEventListener('click', () => openFinder(true));
  updatesOnly.addEventListener('change', display);
  query.addEventListener('input', display);
  query.addEventListener('keydown', event => {
    if (event.isComposing) return;
    if (event.key === 'Enter') {
      // Opening a result moves focus to the viewer. Don't activate its first button too.
      event.preventDefault();
      destinations.querySelector('a')?.click();
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      destinations.querySelector('a')?.focus();
    }
  });
  destinations.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    finder.close();
    if (link.hash.startsWith('#shot-')) {
      event.preventDefault();
      const index = all.findIndex(item => '#shot-' + item.file === link.hash);
      if (index >= 0) openLb(index);
      return;
    }
    if (link.hash === videoHash) {
      event.preventDefault();
      openVideo(true);
    }
  });
  for (const dialog of [finder, film]) {
    dialog.querySelector('button').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
  }
})();
