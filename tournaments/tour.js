// One script for the landing page and the three guides. Screens and captions live in tour-data.js, image files in captures.js.
(() => {
  const make = (tag, props = {}, ...kids) => { const el = Object.assign(document.createElement(tag), props); el.append(...kids); return el; };
  const plural = (n, word) => n + ' ' + word + (n === 1 ? '' : 's');
  const role = document.body.dataset.guide;
  const base = role ? '../' : '';
  const chaptersOf = guide => guide.parts.flatMap(part => part.chapters.map(chapter => ({ ...chapter, part: part.title })));
  const countOf = guide => chaptersOf(guide).reduce((sum, chapter) => sum + chapter.shots.length, 0);

  if (!role) {
    const roles = document.getElementById('roles');
    for (const [id, guide] of Object.entries(TOUR)) {
      const cover = CAPTURES[guide.cover];
      const peek = make('div', { className: 'peek ' + cover.view });
      peek.append(make('img', { src: cover.thumbnail, alt: '', width: cover.width, height: cover.height }));
      const list = make('ol');
      for (const part of guide.parts) {
        if (guide.parts.length > 1) list.append(make('li', { className: 'part', textContent: part.title }));
        for (const chapter of part.chapters) list.append(make('li', { textContent: chapter.title }));
      }
      roles.append(make('article', { className: 'role' }, peek,
        make('h2', {}, make('a', { href: id + '/', textContent: guide.title })),
        make('p', { textContent: guide.lede }),
        make('span', { className: 'eyebrow', textContent: plural(countOf(guide), 'screen') }), list));
    }
    return;
  }

  const guide = TOUR[role];
  document.getElementById('lede').textContent = guide.lede;
  for (const link of document.querySelectorAll('.guides a:not(.back)')) link.hidden = !TOUR[link.pathname.split('/').at(-2)];
  const host = document.getElementById('chapters');
  const toc = document.getElementById('toc');
  const all = [];
  // Screens that move in the app play once, then stay on their last frame.
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const play = video => { video.currentTime = 0; video.play().catch(() => {}); };
  const stop = video => { video.pause(); video.classList.remove('on'); };
  const inView = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) (isIntersecting && !calm.matches ? play : stop)(target.querySelector('video'));
  }, { threshold: 0.6 });
  const addMotion = (screen, frame) => {
    if (!MOTION[screen.key]) return;
    const video = make('video', { className: 'motion', muted: true, playsInline: true, preload: 'none', width: screen.width, height: screen.height, src: base + MOTION[screen.key] });
    video.setAttribute('aria-hidden', 'true');
    video.addEventListener('playing', () => video.classList.add('on'));
    frame.append(video);
  };
  const platformFirst = role === 'organizer' || role === 'player';
  const PLATFORM = {
    desk: platformFirst ? 'Desktop web' : 'Website, computer',
    phone: platformFirst ? 'Mobile web' : 'Website, phone',
    iphone: 'iPhone app',
    email: 'Results email',
  };
  let number = 0;
  for (const part of guide.parts) {
    if (guide.parts.length > 1) {
      host.append(make('div', { className: 'part-title' }, make('h2', { textContent: part.title }), make('p', { textContent: part.lede })));
      toc.append(make('li', { className: 'part', textContent: part.title }));
    }
    for (const chapter of part.chapters) {
      const label = String(++number).padStart(2, '0');
      const section = make('section', { className: 'chapter', id: chapter.id });
      section.setAttribute('aria-labelledby', chapter.id + '-h');
      const dot = make('span', { className: 'dot' });
      dot.setAttribute('aria-hidden', 'true');
      section.append(make('div', { className: 'head' },
        make('span', { className: 'eyebrow tag' }, dot, label + ' · ' + plural(chapter.shots.length, 'screen')),
        make(guide.parts.length > 1 ? 'h3' : 'h2', { id: chapter.id + '-h', className: 'chapter-title', textContent: chapter.title }),
        make('p', { className: 'who', textContent: chapter.lede })));
      let strip = null;
      for (const [key, title, caption] of chapter.shots) {
        const capture = CAPTURES[key];
        const wide = capture.view === 'desk';
        // Keep the story in order: start a new row of cards when the screen shape changes.
        if (!strip || strip.wide !== wide) { strip = { wide, el: make('div', { className: wide ? 'strip wide' : 'strip' }) }; section.append(strip.el); }
        const index = all.length;
        const n = String(index + 1).padStart(2, '0');
        const platform = PLATFORM[capture.view];
        all.push({ key, n, title, caption, platform, chapter: chapter.title, part: part.title, view: capture.view, file: base + capture.file, thumbnail: base + capture.thumbnail, width: capture.width, height: capture.height });
        const button = make('button', { className: 'img', type: 'button' },
          make('img', { loading: index < 2 ? 'eager' : 'lazy', decoding: 'async', alt: '', width: capture.width, height: capture.height, src: base + capture.thumbnail }));
        button.setAttribute('aria-label', `Open screen ${n}, ${title}, ${platform}`);
        button.addEventListener('click', () => open(index));
        addMotion(all[index], button);
        if (MOTION[key]) inView.observe(button);
        const badge = make('span', { className: 'num ' + capture.view, textContent: n + ' · ' + platform + (MOTION[key] ? ' · Plays' : '') });
        strip.el.append(make('article', { className: 'shot', id: 'shot-' + key },
          ...(platformFirst ? [badge, button] : [button, badge]),
          make(platformFirst ? 'h4' : 'h3', { textContent: title }), make('p', { textContent: caption })));
      }
      host.append(section);
      toc.append(make('li', {}, make('a', { href: '#' + chapter.id }, make('span', { className: 'n', textContent: label }), chapter.title)));
    }
  }
  document.getElementById('facts').append(
    make('span', {}, make('b', { textContent: all.length }), all.length === 1 ? ' screen' : ' screens'),
    make('span', {}, make('b', { textContent: number }), number === 1 ? ' chapter' : ' chapters'));

  // Highlight the chapter in view and keep its chip visible.
  const nav = toc.closest('nav');
  const links = [...toc.querySelectorAll('a')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  let active = -1, frame = 0;
  const mark = () => {
    frame = 0;
    const line = nav.offsetHeight + Math.min(120, innerHeight * 0.18);
    const index = sections.findLastIndex(section => section.getBoundingClientRect().top <= line);
    if (index === active) return;
    links[active]?.removeAttribute('aria-current');
    links[active = index]?.setAttribute('aria-current', 'true');
    toc.scrollLeft = links[index] ? links[index].offsetLeft - (toc.clientWidth - links[index].offsetWidth) / 2 : 0;
  };
  const schedule = () => { frame ||= requestAnimationFrame(mark); };
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  new ResizeObserver(schedule).observe(host);

  // Viewer: every screen is a slide in one snapping row, so a swipe follows the finger.
  const $ = id => document.getElementById(id);
  const lb = $('lb'), track = $('lbtrack'), toggle = $('notes-toggle'), notes = $('lbnotes');
  toggle.addEventListener('click', () => toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true')));
  const images = all.map(screen => {
    const image = make('img', { width: screen.width, height: screen.height, decoding: 'async', alt: `${screen.title}. ${screen.caption}` });
    const slide = make('div', { className: 'lb-slide' }, make('div', { className: 'lb-frame ' + screen.view }, image));
    slide.setAttribute('aria-hidden', 'true');
    addMotion(screen, slide.firstChild);
    track.append(slide);
    return image;
  });
  const loaded = new Set();
  let current = 0, pending = null;
  // On a phone, let the organizer read a desktop screen at its original size.
  const zoom = $('zoom');
  function setZoom(enabled) {
    if (!zoom) return;
    const frame = images[current].parentElement;
    lb.classList.toggle('zoomed', enabled);
    zoom.textContent = enabled ? 'Fit' : 'Zoom';
    frame.scrollTo(0, 0);
    if (enabled) {
      frame.tabIndex = 0;
      frame.focus({ preventScroll: true });
    } else frame.removeAttribute('tabindex');
  }
  if (zoom) {
    zoom.onclick = () => setZoom(!lb.classList.contains('zoomed'));
    matchMedia('(max-width: 720px) and (orientation: portrait)').addEventListener('change', () => setZoom(false));
  }
  // Play the open screen's motion, then offer it again once it rests.
  const replay = $('replay');
  let motion = null;
  function setMotion(video) {
    if (motion === video) return;
    if (motion) stop(motion);
    motion = video;
    replay.hidden = !video || !calm.matches;
    if (video && !calm.matches) play(video);
  }
  for (const video of track.querySelectorAll('video')) {
    video.addEventListener('playing', () => { replay.hidden = true; });
    video.addEventListener('ended', () => { if (video === motion) replay.hidden = false; });
  }
  replay.addEventListener('click', () => { play(motion); track.focus({ preventScroll: true }); });
  function show(index) {
    if (lb.classList.contains('zoomed')) setZoom(false);
    track.children[current].setAttribute('aria-hidden', 'true');
    current = index;
    track.children[current].removeAttribute('aria-hidden');
    const screen = all[current];
    lb.dataset.view = screen.view;
    setMotion(images[current].parentElement.querySelector('video'));
    $('lbcount').textContent = platformFirst
      ? `${screen.n}/${all.length} · ${screen.platform}`
      : `${screen.n} / ${all.length}`;
    $('lbchap').textContent = ` · ${screen.chapter}`;
    $('lbtitle').textContent = screen.title;
    $('lbcap').textContent = screen.caption;
    notes.scrollTop = 0;
    for (const j of loaded) if (Math.abs(j - current) > 3) { images[j].removeAttribute('src'); loaded.delete(j); }
    for (const j of [current, current + 1, current - 1, current + 2]) if (images[j] && !loaded.has(j)) { images[j].src = all[j].file; loaded.add(j); }
    history.replaceState(null, '', '#shot-' + screen.key);
  }
  const left = index => track.children[index].offsetLeft;
  function go(index, smooth) {
    const target = (index + all.length) % all.length;
    const behavior = smooth && Math.abs(target - current) === 1 && !calm.matches ? 'smooth' : 'instant';
    pending = behavior === 'smooth' ? target : null;
    show(target);
    track.scrollTo({ left: left(target), behavior });
  }
  function open(index) { if (!lb.open) lb.showModal(); go(index, false); }
  lb.addEventListener('close', () => {
    if (lb.open) return;
    if (lb.classList.contains('zoomed')) setZoom(false);
    setMotion(null);
    toggle.setAttribute('aria-expanded', 'false');
    for (const j of loaded) images[j].removeAttribute('src');
    loaded.clear();
    if (location.hash !== '#shot-' + all[current].key) return;
    history.replaceState(null, '', location.pathname + location.search);
    const card = $('shot-' + all[current].key);
    card.scrollIntoView({ block: 'center', behavior: 'instant' });
    card.querySelector('button').focus({ preventScroll: true });
  });
  for (const type of ['pointerdown', 'touchstart', 'wheel']) track.addEventListener(type, () => { pending = null; }, { passive: true });
  track.addEventListener('scroll', () => {
    if (!lb.open || !track.clientWidth) return;
    if (pending !== null) { if (Math.abs(track.scrollLeft - left(pending)) < 2) pending = null; return; }
    const index = Math.round(track.scrollLeft / track.clientWidth);
    if (index !== current && all[index]) show(index);
  }, { passive: true });
  let width = 0;
  new ResizeObserver(() => {
    if (!lb.open || track.clientWidth === width) return;
    width = track.clientWidth;
    track.scrollTo({ left: left(current), behavior: 'instant' });
  }).observe(track);
  $('prev').onclick = () => go(current - 1, true);
  $('next').onclick = () => go(current + 1, true);
  $('close').onclick = () => lb.close();
  lb.addEventListener('click', event => { if (event.target === lb || event.target.matches('.lb-slide, .lb-frame')) lb.close(); });
  document.addEventListener('keydown', event => {
    if (!lb.open || lb.classList.contains('zoomed') || !['ArrowRight', 'ArrowLeft'].includes(event.key)) return;
    event.preventDefault();
    go(current + (event.key === 'ArrowRight' ? 1 : -1), true);
  });

  // Find a chapter or screen.
  const finder = $('tour-finder'), query = $('query'), results = $('destinations');
  const plain = value => value.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const chapterItems = chaptersOf(guide).map(chapter => ({ id: chapter.id, title: chapter.title, detail: plural(chapter.shots.length, 'screen'), words: plain(chapter.title + ' ' + chapter.lede + ' ' + chapter.part) }));
  const screenItems = all.map(screen => ({ id: 'shot-' + screen.key, title: screen.title, detail: [screen.n, screen.platform, screen.chapter].join(' · '), words: plain([screen.title, screen.caption, screen.chapter, screen.platform, screen.part].join(' ')) }));
  function search() {
    const term = plain(query.value);
    const items = term ? [...chapterItems, ...screenItems].filter(item => term.split(' ').every(word => item.words.includes(word))) : chapterItems;
    results.replaceChildren(...items.map(item => make('a', { href: '#' + item.id }, item.title, make('small', { textContent: item.detail }))));
    if (!items.length) results.textContent = 'No screens found. Try another search.';
    $('search-status').textContent = plural(items.length, 'result');
  }
  $('find').addEventListener('click', () => { query.value = ''; search(); finder.showModal(); query.focus(); });
  query.addEventListener('input', search);
  query.addEventListener('keydown', event => { if (event.key === 'Enter' && !event.isComposing) { event.preventDefault(); results.querySelector('a')?.click(); } });
  results.addEventListener('click', event => { if (event.target.closest('a')) finder.close(); });
  finder.querySelector('.lb-btn').addEventListener('click', () => finder.close());
  finder.addEventListener('click', event => { if (event.target === finder) finder.close(); });

  function openHash() {
    if (!location.hash.startsWith('#shot-')) return false;
    const key = location.hash.slice(6);
    const target = guide.aliases?.[key] ?? key;
    const index = all.findIndex(screen => screen.key === target);
    if (index >= 0) open(index);
    return index >= 0;
  }
  addEventListener('hashchange', () => { if (!openHash() && lb.open) lb.close(); });
  if (!openHash() && location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  schedule();
})();
