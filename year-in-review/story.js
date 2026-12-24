'use strict';
// Only examples.js supplies content. Opening a story never contacts a service.
// The same player moves into the full-screen dialog so chapter state stays in sync.
const $ = (id) => document.getElementById(id);
const months =
  'January February March April May June July August September October November December'.split(
    ' ',
  );
let key = 'both',
  period = 0,
  chapter = 0,
  view = 'story',
  startX = null,
  startY = null;
const current = () => examples[key],
  record = () => current().versions[period];
const storyList = () => [
  'opening',
  'games',
  'calendar',
  ...(record().leagueGames ? ['league'] : []),
  ...(record().tournamentGames ? ['events'] : []),
  'end',
];
const unbreak = (body) =>
  body.replace(
    /(January|February|March|April|May|June|July|August|September|October|November|December) (\d+)/g,
    '$1&nbsp;$2',
  );
const count = (n, word) => n + ' ' + word + (n === 1 ? '' : 's');
const names = {
  opening: 'Year in Review',
  games: 'Every game',
  calendar: 'Your calendar',
  league: 'Circuit League',
  events: 'Tournaments',
  end: 'Your keepsake',
};
const status =
  '<div class="status" aria-hidden="true"><span>12:30</span><svg viewBox="0 0 64 18" fill="currentColor"><rect x="0" y="11" width="3" height="4" rx=".7"/><rect x="4.5" y="8" width="3" height="7" rx=".7"/><rect x="9" y="5" width="3" height="10" rx=".7"/><rect x="13.5" y="2" width="3" height="13" rx=".7"/><path d="M20 6q8-8 16 0l-2 2q-6-6-12 0zm3 3q5-5 10 0l-2 2q-3-3-6 0zm3 3q2-2 4 0l-2 3z"/><rect x="40" y="3" width="21" height="12" rx="3" fill="none" stroke="currentColor"/><rect x="42" y="5" width="17" height="8" rx="1.5"/><rect x="62" y="7" width="1.6" height="4" rx=".8"/></svg></div>';
const closeIcon =
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M6 18L18 6"/></svg>';
const shareIcon =
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4v12h16V9h-2M12 15V2M7 7l5-5 5 5"/></svg>';
const actionButton = (action, label, opts = '') =>
  '<button type="button" data-do="' + action + '" ' + opts + '>' + label + '</button>';
const scores = (pairs, cl = '') =>
  '<div class="scores ' +
  cl +
  '">' +
  pairs
    .map(([n, name]) => '<div><strong>' + n + '</strong><span>' + name + '</span></div>')
    .join('') +
  '</div>';
const medalScores = () =>
  scores(
    [
      [1, 'Gold'],
      [1, 'Silver'],
      [1, 'Bronze'],
    ],
    'medals',
  );
const deck = (txt) => '<p class="deck">' + txt + '</p>';
const art = (source, num = '', unit = '', date = '') =>
  '<div class="hero-art"><img draggable="false" alt="" src="' +
  photos[source] +
  '">' +
  (num !== '' ? '<div class="number">' + num + '</div><div class="unit">' + unit + '</div>' : '') +
  (date ? '<p class="scope">' + date + '</p>' : '') +
  '</div>';
function chart(s) {
  const max = Math.max(...s.monthly, 1),
    bars = s.monthly
      .map(
        (n, i) =>
          '<div class="mcol ' +
          (n === max ? 'best' : '') +
          '"><em>' +
          n +
          '</em><div class="bar"><i style="height:' +
          (100 * s.tournamentByMonth[i]) / max +
          '%"></i><i style="height:' +
          (100 * s.leagueByMonth[i]) / max +
          '%"></i></div><span>' +
          months[i].slice(0, 3) +
          '</span></div>',
      )
      .join('');
  return (
    '<div class="months" role="img" aria-label="Recorded games by month. ' +
    s.monthly.map((v, i) => months[i] + ' ' + v).join(', ') +
    '">' +
    bars +
    '</div><div class="key-mobile">' +
    (s.leagueGames ? '<span>League · ' + s.leagueGames + '</span>' : '') +
    (s.tournamentGames ? '<span class="blue">Tournaments · ' + s.tournamentGames + '</span>' : '') +
    '</div>'
  );
}
function chartTable(s) {
  const mixed = s.leagueGames && s.tournamentGames;
  return (
    '<details class="minor"><summary>Games by month</summary><table><thead><tr><th>Month</th>' +
    (s.leagueGames ? '<th>League</th>' : '') +
    (s.tournamentGames ? '<th>Tournament</th>' : '') +
    (mixed ? '<th>All</th>' : '') +
    '</tr></thead><tbody>' +
    s.monthly
      .map(
        (n, i) =>
          '<tr><th scope="row">' +
          months[i] +
          '</th>' +
          (s.leagueGames ? '<td>' + s.leagueByMonth[i] + '</td>' : '') +
          (s.tournamentGames ? '<td>' + s.tournamentByMonth[i] + '</td>' : '') +
          (mixed ? '<td>' + n + '</td>' : '') +
          '</tr>',
      )
      .join('') +
    '</tbody><tfoot><tr><th scope="row">Total</th>' +
    (s.leagueGames ? '<th>' + s.leagueGames + '</th>' : '') +
    (s.tournamentGames ? '<th>' + s.tournamentGames + '</th>' : '') +
    (mixed ? '<th>' + s.games + '</th>' : '') +
    '</tr></tfoot></table></details>'
  );
}
function renderSummary(s, v) {
  const item = (label, value) =>
    '<div class="fact-row"><dt>' + label + '</dt><dd>' + value + '</dd></div>';
  const leagueSection = s.leagueGames
    ? '<section><h3>Circuit League</h3><dl>' +
      item('Played', s.leagueGames + ' games · ' + s.leagueMatches + ' matches') +
      item('Game record', s.leagueWins + ' W · ' + s.leagueLosses + ' L') +
      item('Game win rate', Math.round((100 * s.leagueWins) / s.leagueGames) + '%') +
      item('Longest run', v.weeks + ' weeks') +
      '</dl></section>'
    : '';
  const n = s.tournamentWins + s.tournamentLosses;
  const tournamentSection = s.tournamentGames
    ? '<section><h3>Tournaments</h3><dl>' +
      item(
        s.tournaments + ' tournaments',
        s.tournaments - s.quick + ' organized · ' + s.quick + ' Quick',
      ) +
      item('Divisions played', s.divisions) +
      item('Played', s.tournamentGames + ' games · ' + n + ' matches') +
      item('Match record', s.tournamentWins + ' W · ' + s.tournamentLosses + ' L') +
      item('Match win rate', Math.round((100 * s.tournamentWins) / n) + '%') +
      (s.podiums ? item('Podiums', '1 gold · 1 silver · 1 bronze') : '') +
      '</dl></section>'
    : '';
  const tight = v.closeGames
    ? '<section><h3>Close games</h3><p>' +
      v.closeGames +
      ' games ended within two points.</p><dl>' +
      item('Game record', v.closeWins + ' W · ' + (v.closeGames - v.closeWins) + ' L') +
      '</dl></section>'
    : '';
  const rules =
    '<details class="minor"><summary>What counts?</summary><p>' +
    (s.leagueGames ? 'A League game counts when it’s confirmed and its match is complete. ' : '') +
    (s.tournamentGames
      ? 'Scored games in completed divisions count. Byes and wins without play add none. Podiums are official overall finishes by division. '
      : '') +
    'A match can include several games.</p><p>' +
    (period
      ? 'Late confirmations and corrections may still update 2027.'
      : 'December games still count, even if confirmed later.') +
    '</p></details>';
  return (
    '<div class="scene summary">' +
    deck(s.through) +
    '<h2>' +
    s.games +
    ' games</h2><p>' +
    unbreak(v.body) +
    '</p>' +
    chart(s) +
    chartTable(s) +
    leagueSection +
    tournamentSection +
    tight +
    rules +
    actionButton(
      s.tournamentGames ? 'tournaments' : 'league',
      s.tournamentGames ? 'Find a tournament' : 'Open League',
      'class="scene-jump"',
    ) +
    '</div>'
  );
}

function renderScene() {
  const v = current(),
    s = record(),
    scene = storyList()[chapter];
  if (view === 'history')
    return (
      '<div class="scene empty">' +
      deck('Profile') +
      '<h2>History</h2>' +
      (s.games
        ? actionButton(
            'reopen',
            'Your 2027 on Circuit <span aria-hidden="true">›</span>',
            'class="history-row"',
          )
        : '<p>No recorded games for 2027 on this account.</p>') +
      '</div>'
    );
  if (!s.games)
    return (
      '<div class="scene empty">' +
      art('venues') +
      '<h2>' +
      v.hero +
      '</h2>' +
      actionButton('history', 'Open History', 'class="scene-jump green"') +
      '</div>'
    );
  if (key === 'one')
    return (
      '<div class="scene single">' +
      art('your-times', 1, 'game', s.through) +
      '<h2>' +
      v.hero +
      '</h2><p>' +
      unbreak(v.body) +
      '</p>' +
      actionButton('tournaments', 'Find a tournament', 'class="scene-jump"') +
      '</div>'
    );
  if (view === 'summary') return renderSummary(s, v);
  let content = '';
  if (scene === 'opening') {
    const facts =
      key === 'both'
        ? [
            [s.leagueGames, 'League games'],
            [s.tournamentGames, 'Tournament games'],
          ]
        : key === 'league'
          ? [
              [s.leagueMatches, 'League matches'],
              [s.monthly.filter((n) => n > 0).length, 'Months played'],
            ]
          : [
              [s.tournaments, 'Tournaments'],
              [s.divisions, 'Divisions'],
              ...(s.podiums ? [[s.podiums, 'Podiums']] : []),
            ];
    content =
      art(
        key === 'events' ? 'leaderboards' : key === 'league' ? 'scan-join' : 'challenge-detail',
        s.games,
        'games',
        s.through,
      ) +
      '<h2>' +
      v.hero +
      '</h2><p>' +
      unbreak(v.body) +
      '</p>' +
      scores(facts, facts.length === 3 ? 'open-three' : '');
  } else if (scene === 'games') {
    const { bars, months: rows, biggest, spoken } = everyGameRules.yearReviewEveryGame(s);
    content =
      '<p class="sr">' +
      spoken +
      '</p><div class="every-game" aria-hidden="true"><strong class="total"></strong><span>games</span>' +
      '<div class="tallies"><p class="won"><b></b> won</p><p class="lost"><b></b> lost</p></div>' +
      '<div class="rows" style="height:' +
      rows.length * ROW +
      'px"><div>' +
      rows.map((row) => '<i>' + row.label + '</i>').join('') +
      '</div><svg data-bars="' +
      bars.length +
      '"><path class="lost" /><path class="won" /><path class="biggest" /></svg><div>' +
      rows.map(() => '<b></b>').join('') +
      '</div></div><p class="biggest">' +
      (biggest ? biggest.caption : '') +
      '</p></div>';
  } else if (scene === 'calendar') {
    const peak = s.monthly.indexOf(Math.max(...s.monthly));
    const best =
      key === 'league' ? 'July and August tied.' : months[peak] + ' was your busiest month.';
    const line =
      key === 'league'
        ? 'You played 12 games in each month.'
        : s.leagueGames && s.tournamentGames
          ? 'You played ' +
            s.monthly[peak] +
            ' games, ' +
            s.leagueByMonth[peak] +
            ' in League and ' +
            s.tournamentByMonth[peak] +
            ' in tournaments.'
          : 'You played ' + s.monthly[peak] + ' games that month.';
    content =
      deck('Games by month') +
      '<h2>' +
      best +
      '</h2><p>' +
      line +
      '</p>' +
      chart(s) +
      '<p class="scope">' +
      s.through +
      '</p><p class="additional">' +
      (key === 'close'
        ? 'You played in March, July and October.'
        : v.closeGames + ' games ended within two points.') +
      '</p>';
  } else if (scene === 'league') {
    const rate = Math.round((100 * s.leagueWins) / s.leagueGames);
    content =
      art('your-times', s.leagueGames, 'League games', 'Across ' + s.leagueMatches + ' matches') +
      '<h2>You played every month.</h2><p>Your longest stretch was ' +
      (v.weeks === 4 ? 'four' : 'eight') +
      ' weeks in a row.</p>' +
      scores(
        [
          [s.leagueWins, 'Games won'],
          [s.leagueLosses, 'Games lost'],
          [rate + '%', 'Game win rate'],
        ],
        'game-split',
      ) +
      '<div class="league-record" aria-hidden="true"><b style="flex:' +
      s.leagueWins +
      '"></b><b style="flex:' +
      s.leagueLosses +
      '"></b></div>';
  } else if (scene === 'events') {
    const n = s.tournamentWins + s.tournamentLosses;
    content =
      art(
        !s.podiums ? 'your-times' : key === 'events' ? 'challenge-detail' : 'leaderboards',
        s.tournamentGames,
        'tournament games',
        s.tournaments + ' tournaments · ' + s.divisions + ' divisions',
      ) +
      (s.podiums
        ? '<h2>Three podiums.</h2>' + medalScores()
        : '<h2>' +
          n +
          ' matches.</h2><p>You won three of the seven games decided by one or two points.</p>') +
      scores(
        [
          [s.tournamentWins, 'Matches won'],
          [s.tournamentLosses, 'Matches lost'],
          [Math.round((100 * s.tournamentWins) / n) + '%', 'Match win rate'],
        ],
        'game-split',
      ) +
      '<p class="additional">' +
      (s.tournaments - s.quick) +
      ' organized tournaments · ' +
      s.quick +
      ' Quick Tournament' +
      (s.quick === 1 ? '' : 's') +
      '</p>';
  } else {
    content =
      art('team-invite') +
      '<h2>Keep your year.</h2><p>Save a card with your game count and monthly totals. Your win record stays private.</p>' +
      actionButton('share', 'Preview share card', 'class="scene-jump green"') +
      actionButton(
        s.tournamentGames ? 'tournaments' : 'league',
        s.tournamentGames ? 'Find a tournament' : 'Open League',
        'class="scene-jump"',
      );
  }
  return (
    '<div class="scene ' +
    (scene === 'end' ? 'scene-end' : 'scene-' + scene) +
    '">' +
    content +
    '</div>'
  );
}
const ROW = 25;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let frame = 0;
// One bar per game, month by month, then the biggest win lights up. Reduced motion shows the finished picture.
function playGames() {
  cancelAnimationFrame(frame);
  const host = $('player').querySelector('.every-game');
  if (!host) return;
  const { yearReviewEveryGame, everyGameTally, everyGameTiming, everyGameRects } = everyGameRules;
  const year = yearReviewEveryGame(record());
  const { bars, biggest } = year;
  const timing = everyGameTiming(bars.length);
  const rows = host.querySelector('.rows');
  const chart = rows.querySelector('svg');
  const rects = everyGameRects(year, chart.clientWidth, ROW);
  const pill = (x, middle, width, height) => {
    const r = Math.min(width, height) / 2,
      straight = height - r * 2;
    return `M${x} ${middle - straight / 2}a${width / 2} ${r} 0 0 1 ${width} 0v${straight}a${width / 2} ${r} 0 0 1 ${-width} 0z`;
  };
  const draw = (now) => {
    const lines = { won: '', lost: '' };
    let landed = 0;
    for (const [i, rect] of rects.entries()) {
      const t = Math.min(1, (now - timing.starts[i]) / timing.growMs);
      if (t < 0) break;
      landed++;
      const back = t - 1,
        height = rect.height * (1 + 3.4 * back ** 3 + 2.4 * back ** 2);
      if (height > 0)
        lines[bars[i].won ? 'won' : 'lost'] += pill(rect.x, rect.middle, rect.width, height);
    }
    chart.querySelector('.won').setAttribute('d', lines.won);
    chart.querySelector('.lost').setAttribute('d', lines.lost);
    const t = (now - timing.biggestAt) / timing.biggestMs,
      best = biggest && rects[biggest.bar];
    if (best) {
      const pulse = t > 0 && t < 1 ? Math.sin(t * Math.PI) : 0,
        width = Math.max(best.width, 2.5) * (1 + 0.4 * pulse);
      chart
        .querySelector('.biggest')
        .setAttribute(
          'd',
          t < 0
            ? ''
            : pill(best.x + best.width / 2 - width / 2, best.middle, width, best.height * (1 + 0.22 * pulse)),
        );
    }
    host.querySelector('p.biggest').classList.toggle('on', t >= 0);
    const tally = everyGameTally(bars, landed);
    host.querySelector('.total').textContent = tally.games;
    host.querySelector('p.won b').textContent = tally.won;
    host.querySelector('p.lost b').textContent = tally.lost;
    rows.firstChild.childNodes.forEach((label, i) => label.classList.toggle('on', tally.months.has(i)));
    rows.lastChild.childNodes.forEach((cell, i) => (cell.textContent = tally.months.get(i) ?? ''));
  };
  if (calm.matches) return draw(timing.endMs);
  draw(-1);
  const began = performance.now() + 350;
  const tick = () => {
    if (!host.isConnected) return;
    const now = performance.now() - began;
    draw(Math.min(now, timing.endMs));
    if (now < timing.endMs) frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);
}
function updatePhone(dir = 1) {
  const story = storyList(),
    s = record(),
    hasStory = s.games > 1 && view === 'story',
    heading =
      view === 'history'
        ? 'Profile'
        : view === 'summary'
          ? 'Full summary'
          : hasStory
            ? '2027 · ' + names[story[chapter]]
            : 'Your 2027 on Circuit';
  const progress = hasStory
    ? '<div class="progress" role="group" aria-label="Story chapters">' +
      story
        .map(
          (k, i) =>
            '<button type="button" data-chapter="' +
            i +
            '" class="' +
            (chapter > i ? 'filled' : '') +
            '" ' +
            (i === chapter ? 'aria-current="step"' : '') +
            ' aria-label="' +
            (i + 1) +
            ' of ' +
            story.length +
            ', ' +
            names[k] +
            '"><i></i></button>',
        )
        .join('') +
      '</div>'
    : '';
  const share = actionButton('share', shareIcon, 'aria-label="Preview share card"');
  let footer = '';
  if (view === 'summary') footer = actionButton('story', 'Back to story') + share;
  else if (view === 'history') footer = actionButton('reopen', 'Return to preview');
  else if (s.games <= 1)
    footer = s.games ? actionButton('share', 'Preview share card', 'class="green"') : '';
  else footer = actionButton('summary', 'Full summary') + (story[chapter] !== 'end' ? share : '');
  $('player').innerHTML =
    status +
    '<div class="app-bar"><strong>' +
    heading +
    '</strong>' +
    actionButton(
      'close',
      closeIcon,
      view === 'history' ? 'aria-label="Return to preview"' : 'aria-label="Close recap"',
    ) +
    '</div>' +
    progress +
    '<div class="scroll-scene" tabindex="0" role="group" aria-label="' +
    heading +
    '">' +
    renderScene() +
    '</div>' +
    (footer ? '<div class="app-footer">' + footer + '</div>' : '') +
    '<div class="homebar"></div>';
  if (dir < 0) $('player').querySelector('.scene').classList.add('backward');
  playGames();
  $('prev').disabled = !hasStory || chapter === 0;
  $('next').disabled = !hasStory || chapter === story.length - 1;
  $('chapter-label').textContent = hasStory
    ? chapter + 1 + ' of ' + story.length + '. ' + names[story[chapter]]
    : heading;
  $('focusphone').textContent = $('phone-viewer').open ? 'Close preview' : 'Open full screen';
  const pos = $('chapter-number');
  pos.textContent = hasStory ? 'Preview · ' + (chapter + 1) + ' / ' + story.length : '2027 preview';
  $('focusphone').setAttribute('aria-label', $('focusphone').textContent);
}
function jump(next, focus = false) {
  if (
    view !== 'story' ||
    record().games < 2 ||
    next < 0 ||
    next >= storyList().length ||
    next === chapter
  )
    return;
  let prev = chapter;
  chapter = next;
  updatePhone(next - prev);
  if (focus) $('player').querySelector('[aria-current=step]')?.focus({ preventScroll: true });
}
let launcher = null;
function focusScene() {
  $('player').querySelector('.scroll-scene').focus({ preventScroll: true });
}
function openStory(from, button) {
  launcher = button || document.activeElement;
  if (from !== 'expand') {
    chapter = 0;
    view = 'story';
  }
  if (from === 'push' || from === 'email' || (from === 'history' && record().games)) {
    $('seen').checked = true;
    delivery();
  }
  if (!$('phone-viewer').open) {
    $('phone-stage').append($('device'));
    $('phone-viewer').showModal();
  }
  updatePhone();
  ($('player').querySelector('[data-do=close]') || $('focusphone')).focus({ preventScroll: true });
}
function dismiss() {
  if ($('phone-viewer').open) {
    $('phone-viewer').close();
    return;
  }
  view = view === 'history' ? 'story' : 'history';
  chapter = 0;
  updatePhone();
  focusScene();
}
$('phone-viewer').addEventListener('close', () => {
  $('phone-holder').append($('device'));
  updatePhone();
  if (launcher && launcher !== document.body) {
    const target = launcher.isConnected ? launcher : $('seen');
    if (target.getClientRects().length) target.focus({ preventScroll: true });
  }
  launcher = null;
  if (['#mobile', '#every-game'].includes(location.hash))
    history.replaceState(null, '', location.pathname + location.search);
});
$('phone-viewer').addEventListener('click', (e) => {
  if (e.target === $('phone-viewer')) dismiss();
});
$('focusphone').onclick = () => {
  if ($('phone-viewer').open) dismiss();
  else openStory('expand', $('focusphone'));
};
$('prev').onclick = () => jump(chapter - 1);
$('next').onclick = () => jump(chapter + 1);
document.addEventListener('keydown', (e) => {
  if (
    e.altKey ||
    e.metaKey ||
    e.ctrlKey ||
    $('sharing').open ||
    $('note').open ||
    e.target.closest('select,input,textarea')
  )
    return;
  const r = $('player').getBoundingClientRect();
  if (!$('phone-viewer').open && (r.bottom < 60 || r.top > innerHeight - 20)) return;
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    e.preventDefault();
    jump(chapter + (e.key === 'ArrowLeft' ? -1 : 1), true);
  }
});
const player = $('player');
player.addEventListener('pointerdown', (e) => {
  if (!e.target.closest('.scroll-scene') || e.target.closest('button,summary,a,details')) {
    startX = null;
    return;
  }
  startX = e.clientX;
  startY = e.clientY;
  player.setPointerCapture?.(e.pointerId);
});
player.addEventListener('pointerup', (e) => {
  if (startX === null) return;
  const dx = e.clientX - startX,
    dy = e.clientY - startY;
  startX = null;
  if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.25) jump(chapter + (dx < 0 ? 1 : -1));
});
player.addEventListener('pointercancel', () => {
  startX = null;
});
player.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  if (btn.dataset.chapter != null) {
    jump(Number(btn.dataset.chapter), true);
    return;
  }
  switch (btn.dataset.do) {
    case 'close':
      dismiss();
      break;
    case 'share':
      openCard();
      break;
    case 'summary':
      view = 'summary';
      updatePhone();
      focusScene();
      break;
    case 'story':
      view = 'story';
      updatePhone();
      focusScene();
      break;
    case 'history':
      view = 'history';
      updatePhone();
      focusScene();
      break;
    case 'reopen':
      chapter = 0;
      view = 'story';
      updatePhone();
      focusScene();
      break;
    case 'tournaments':
      note(
        'Find a tournament',
        'In Circuit this would open tournament discovery. This preview does not register you.',
      );
      break;
    case 'league':
      note(
        'Open League',
        'In Circuit this would open League home. Matchmaking stays off until you start it.',
      );
      break;
  }
});

function note(title, text) {
  $('note-title').textContent = title;
  $('note-content').textContent = text;
  $('note').showModal();
}
function alertBtn(stamp = 'now') {
  return (
    '<button type="button" class="alert-msg" data-open="push"><img alt="" src="' +
    photos.icon +
    '"><span><b>Your 2027 on Circuit <small>' +
    stamp +
    '</small></b>Your highlights are ready. December games still count.</span><i class="alert-chevron" aria-hidden="true">›</i></button>'
  );
}
const subjects = Object.entries(examples);
$('profiles').innerHTML = subjects
  .map(
    ([k, v]) =>
      '<button type="button" data-case="' +
      k +
      '" aria-pressed="' +
      (k === key) +
      '">' +
      v.label +
      '</button>',
  )
  .join('');
$('mail-profile').innerHTML = subjects
  .map(([k, v]) => '<option value="' + k + '">' + v.name + '</option>')
  .join('');
$('period').onchange = () => {
  period = Number($('period').value);
  loadCase(key, true);
};
$('profiles').onclick = (e) => {
  const k = e.target.closest('button')?.dataset.case;
  if (k && k !== key) loadCase(k);
};
$('mail-profile').onchange = (e) => loadCase(e.target.value);
document.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  if (btn.dataset.close) $(btn.dataset.close).close();
  if (btn.dataset.open) openStory(btn.dataset.open, btn);
});
function loadCase(id, keep = false) {
  key = id;
  chapter = 0;
  view = 'story';
  const v = current();
  for (const el of document.querySelectorAll('[data-case]'))
    el.setAttribute('aria-pressed', String(el.dataset.case === key));
  $('mail-profile').value = key;
  $('why').textContent = period ? v.change : v.explanation;
  if (!keep) {
    $('mail-consent').checked = true;
    $('push-consent').checked = true;
    $('seen').checked = false;
  }
  $('tapalert').innerHTML =
    v.eligible && !period
      ? '<p class="preview-label">Tap the sample notification to play the story</p>' + alertBtn()
      : '<button type="button" class="alert-msg" data-open="history"><img alt="" src="' +
        photos.icon +
        '"><span><b>' +
        (record().games ? 'Open from History' : 'Open private link') +
        '</b>' +
        (v.eligible
          ? 'See the full year on the same link.'
          : 'No email or push for this example.') +
        '</span><i class="alert-chevron" aria-hidden="true">›</i></button>';
  updatePhone();
  presentMail();
  delivery();
}
function presentMail() {
  const v = current(),
    s = v.versions[0],
    sent = v.eligible;
  $('subject').textContent = sent
    ? 'Your 2027 on Circuit · ' + count(s.games, 'game')
    : 'No email for this player';
  $('preheader').textContent = sent ? v.pre : v.name;
  $('letter').hidden = !sent;
  $('mail-empty').hidden = sent;
  if (!sent) {
    $('letter').replaceChildren();
    $('mail-empty').textContent =
      key === 'one'
        ? 'One game earns a private memory in History. This example needs five games or a podium with play to qualify for an invitation.'
        : 'Hosting alone doesn’t create a player recap. Only recorded games count.';
    return;
  }
  const d = (label) => '<span>' + label + '</span>';
  const fig = (n, label) => '<div><strong>' + n + '</strong>' + d(label) + '</div>';
  const combined = (mode, n, label) =>
    '<div><b>' + mode + '</b><strong>' + n + ' <small>games</small></strong>' + d(label) + '</div>';
  const facts =
    s.leagueGames && s.tournamentGames
      ? combined('Circuit League', s.leagueGames, s.leagueMatches + ' matches') +
        combined('Tournaments', s.tournamentGames, s.tournaments + ' tournaments')
      : s.leagueGames
        ? fig(s.leagueMatches, 'League matches') +
          fig(s.leagueByMonth.filter((n) => n > 0).length, 'Months played')
        : fig(s.tournaments, 'Tournaments') + fig(s.divisions, 'Divisions');
  const max = Math.max(...s.monthly);
  const peak = s.monthly.map((n, i) => (n === max ? months[i] : '')).filter(Boolean);
  const legend =
    peak.length > 1
      ? peak.join(' and ') + ' · ' + max + ' games each'
      : peak[0] + ' led with ' + max + ' games';
  const bars = s.monthly
    .map(
      (n, i) =>
        '<div class="' +
        (n === max ? 'high' : '') +
        '"><b>' +
        n +
        '</b><i style="height:' +
        Math.round((n * 34) / max) +
        'px"></i><span>' +
        months[i].slice(0, 3) +
        '</span></div>',
    )
    .join('');
  const artName =
    key === 'events' ? 'leaderboards' : key === 'league' ? 'your-times' : 'challenge-detail';
  $('letter').innerHTML =
    '<div class="letter-brand"><img width="184" height="47" src="circuit.png" alt="Circuit Pickleball"></div>' +
    '<div class="letter-inner"><p class="letter-kicker">2027 year in review &nbsp;·&nbsp; Through&nbsp;Dec&nbsp;14</p>' +
    '<h3 class="letter-hero" style="background-image:url(' +
    photos[artName] +
    ')"><strong>' +
    s.games +
    '</strong>games</h3><h4>' +
    v.hero +
    '</h4><p>' +
    unbreak(v.body) +
    '</p>' +
    '<div class="letter-facts">' +
    facts +
    '</div>' +
    (s.podiums
      ? '<div class="letter-medals">' + d('1 gold') + d('1 silver') + d('1 bronze') + '</div>'
      : '') +
    '<p class="peak">' +
    legend +
    '</p><div class="letter-chart" role="img" aria-label="Games by month. ' +
    s.monthly.map((n, i) => months[i] + ' ' + n).join(', ') +
    '">' +
    bars +
    '</div>' +
    '<button class="primary" type="button" data-open="email">See my year</button>' +
    '<p class="letter-coverage">Games through December&nbsp;31 count, even if confirmed later.</p>' +
    '<div class="letter-foot"><p>You turned on Year in Review emails from Circuit Pickleball.</p>' +
    '<button type="button" data-example-link="preferences">Manage email preferences</button> · ' +
    '<button type="button" data-example-link="unsubscribe">Unsubscribe from Year in Review</button> · ' +
    '<button type="button" data-example-link="all">Stop all marketing emails</button>' +
    '<p>Circuit Pickleball · Sample email</p></div></div>';
}
$('letter').addEventListener('click', (event) => {
  const action = event.target.closest('button')?.dataset.exampleLink;
  if (action === 'preferences')
    note(
      'Manage email preferences',
      'Alert Settings has separate email and push choices. This example can’t change your settings.',
    );
  if (action === 'unsubscribe')
    note(
      'Unsubscribe from Year in Review',
      'This would turn off the yearly email after confirmation. Other alerts would keep their own settings. This sample does not change anything.',
    );
  if (action === 'all')
    note(
      'Stop all marketing emails',
      'This would stop marketing email after confirmation. Required notices would still arrive. This example does not change any preferences.',
    );
});

const channel = (name, text) =>
  '<div class="disposition"><b>' + name + '</b><span>' + text + '</span></div>';
function delivery() {
  const v = current(),
    e = $('mail-consent').checked,
    p = $('push-consent').checked,
    seen = $('seen').checked;
  $('signal').textContent = v.eligible
    ? 'Turn off email or try viewing the story first. These choices won’t change the sample email.'
    : 'This player is below the invitation threshold.';
  $('toggles').hidden = !v.eligible;
  const prompt = $('tapalert').querySelector('.preview-label');
  if (prompt) {
    prompt.textContent = !p
      ? 'Push is off. Open this recap from History.'
      : seen
        ? 'Already viewed. Replay the sample notification.'
        : 'Tap the sample notification to play the story';
    const button = $('tapalert').querySelector('button');
    if (p !== (button.dataset.open === 'push')) {
      if (p) button.outerHTML = alertBtn();
      else {
        button.dataset.open = 'history';
        button.querySelector('span').innerHTML = '<b>Open from History</b>Your 2027 on Circuit';
      }
    }
  }
  const em = !v.eligible
    ? 'No invitation.'
    : e
      ? 'Wed, Dec 15 at 11 a.monthly.'
      : 'Off for this player.';
  const ps = !v.eligible
    ? 'No notification.'
    : !p
      ? 'Off for this player.'
      : seen
        ? 'Skip it. The player already viewed the recap.'
        : e
          ? 'Thu, Dec 16 at 12:30 p.monthly. At least 24 hours after email acceptance.'
          : 'Wed, Dec 15 at 12:30 p.monthly. One alert only.';
  $('delivery').innerHTML =
    channel('Email', em) + channel('Push', ps) + (v.eligible && p && !seen ? alertBtn('now') : '');
}
for (const id of ['mail-consent', 'push-consent', 'seen']) $(id).onchange = delivery;
let lastRender = 0;
function openCard() {
  $('share-intro').textContent = 'Only these totals will be in the image.';
  $('podium').checked = false;
  $('podium-option').hidden = !record().podiums;
  $('sharing').showModal();
  drawCard();
}
$('podium').onchange = drawCard;
async function drawCard() {
  const s = record(),
    c = $('image-card'),
    ctx = c.getContext('2d'),
    medal = Boolean(s.podiums) && $('podium').checked;
  const request = ++lastRender;
  $('save').removeAttribute('href');
  $('save').setAttribute('aria-disabled', 'true');
  $('save').textContent = 'Preparing image…';
  const img = new Image();
  img.src = photos['challenge-detail'];
  let loaded = false;
  try {
    await img.decode();
    loaded = true;
  } catch {}
  if (request !== lastRender) return;
  ctx.fillStyle = '#0b101a';
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.textAlign = 'left';
  function line(v, x, y, size, weight = 600, ink = '#f5f8fa') {
    ctx.font = weight + ' ' + size + 'px -apple-system,BlinkMacSystemFont,Arial,sans-serif';
    ctx.fillStyle = ink;
    ctx.fillText(String(v), x, y);
  }
  if ($('logo').naturalWidth) ctx.drawImage($('logo'), 70, 60, 340, 87);
  else line('Circuit Pickleball', 70, 121, 39, 725);
  ctx.textAlign = 'right';
  line('2027', 1006, 134, 84, 760);
  ctx.textAlign = 'left';
  const single = s.games === 1;
  const top = 198,
    photoHeight = single ? 865 : 556;
  if (loaded) {
    const w = (img.naturalWidth * photoHeight) / img.naturalHeight;
    ctx.drawImage(img, (c.width - w) * 0.773, top, w, photoHeight);
    const fade = ctx.createLinearGradient(0, top, 0, top + photoHeight);
    fade.addColorStop(0, '#0b101a');
    fade.addColorStop(0.2, '#0b101a0a');
    fade.addColorStop(0.68, '#0b101a07');
    fade.addColorStop(1, '#0b101a');
    ctx.fillStyle = fade;
    ctx.fillRect(0, top, c.width, photoHeight);
  }
  const foot = single ? 879 : 580,
    number = String(s.games);
  line('YEAR IN REVIEW', 73, foot - 276, 34, 650, '#e3ecf6');
  line(number, 53, foot, Math.min(270, 991 / number.length), 800, '#b9ee48');
  line(single ? 'game' : 'games', 71, foot + 102, 92, 690);
  if (medal) {
    ctx.textAlign = 'right';
    line(count(s.podiums, 'podium'), 1004, foot + 99, 50, 650, '#ffdc8b');
  }
  if (!single) {
    const mx = Math.max(...s.monthly);
    ctx.textAlign = 'center';
    s.monthly.forEach((n, i) => {
      const h = (185 * n) / mx,
        x = 72 + i * 79;
      if (n) {
        ctx.fillStyle = n === mx ? '#b9ee48' : '#7e9dba';
        ctx.beginPath();
        ctx.roundRect(x, 1020 - h, 56, h, 7);
        ctx.fill();
      }
      line(n, x + 28, 994 - h, 31, 630);
      line(months[i].slice(0, 3), x + 28, 1073, 29, 550, '#c3d0dd');
    });
  }
  ctx.fillStyle = '#394853';
  ctx.fillRect(72, 1142, 936, 2);
  ctx.textAlign = 'left';
  line(s.through, 72, 1236, 43, 570, '#d2dde9');
  c.setAttribute(
    'aria-label',
    'Circuit 2027. ' +
      count(s.games, 'game') +
      '. ' +
      s.through +
      '. ' +
      (!single ? 'Monthly totals ' + s.monthly.join(', ') + '. ' : '') +
      (medal ? count(s.podiums, 'podium') + '.' : ''),
  );
  try {
    $('save').href = c.toDataURL('image/png');
    $('save').removeAttribute('aria-disabled');
    $('save').textContent = 'Download sample';
  } catch {
    $('save').textContent = 'Image unavailable';
    $('share-intro').textContent = 'Couldn’t create the image. Close and try again.';
  }
}

function openHash() {
  if (['#mobile', '#every-game'].includes(location.hash)) {
    openStory('preview', document.querySelector('[data-open=preview]'));
    if (location.hash === '#every-game') jump(storyList().indexOf('games'), true);
  } else if ($('phone-viewer').open) $('phone-viewer').close();
}
window.addEventListener('hashchange', openHash);
loadCase('both');
openHash();
