(() => {
  const byId = id => document.getElementById(id);
  // The example follows Alex. A team's position in this list doesn't imply a win.
  const games = [
    { teams: [['Alex', 'Dan'], ['Ben', 'Cal']], scores: [11, 8] },
    { teams: [['Alex', 'Ben'], ['Cal', 'Dan']], scores: [9, 11] },
    { teams: [['Alex', 'Cal'], ['Ben', 'Dan']], scores: [11, 6] },
  ];
  function record(player) {
    let points = 0, against = 0, wins = 0;
    for (const { teams, scores } of games) {
      const side = teams[0].includes(player) ? 0 : 1;
      points += scores[side];
      against += scores[1 - side];
      if (scores[side] > scores[1 - side]) wins++;
    }
    const difference = points - against;
    const pd = (difference > 0 ? '+' : '') + (100 * difference / (points + against)).toFixed(1) + '%';
    return { points, against, wins, losses: games.length - wins, pd, difference };
  }
  const alex = record('Alex');
  const panels = {
    board: {
      title: 'Leaderboard',
      // Rankings in this fictional snapshot are supplied, not inferred from PD.
      lines: ['Alex', 'Cal', 'Dan', 'Ben'].map((player, index) => {
        const stats = record(player);
        return ['#' + (index + 1) + '  ' + player, stats.wins + '–' + stats.losses, stats];
      }),
    },
    games: { title: 'Rotating doubles', note: 'Alex won 2 of 3 games.' },
    opponents: {
      title: 'Opponents',
      note: 'Alex faced each player twice.',
      lines: [['Ben', '2 games'], ['Cal', '2 games'], ['Dan', '2 games']],
    },
    partners: {
      title: 'Partners',
      note: 'Alex played one game with each partner.',
      lines: [['Ben', '1 game'], ['Cal', '1 game'], ['Dan', '1 game']],
    },
    points: {
      title: 'Point differential',
      note: 'Alex scored six more points than he gave up. Divide six by all 56 points played to get +10.7%.',
      lines: [['Points won', alex.points], ['Points lost', alex.against], ['Point differential', alex.pd]],
    },
  };
  const search = byId('season-search');
  const rows = byId('season-rows');
  const share = byId('season-share');
  const status = byId('share-status');
  let opener;
  function node(tag, text, className) {
    const el = document.createElement(tag);
    el.textContent = text;
    if (className) el.className = className;
    return el;
  }
  function drawGames() {
    games.forEach(({ teams, scores }, i) => {
      const game = node('div', '', 'season-game');
      const winner = scores[0] > scores[1] ? 0 : 1;
      game.append(node('h4', 'Game ' + (i + 1) + ' · ' + (winner === 0 ? 'Won' : 'Lost') + ' ' + scores.join('–')));
      for (const side of [winner, 1 - winner]) {
        const row = node('div', '', 'season-side ' + (side === winner ? 'won' : 'lost'));
        const names = node('div', '');
        for (const name of teams[side]) names.append(node('span', name));
        row.append(names, node('b', scores[side]));
        game.append(row);
      }
      rows.append(game);
    });
  }
  function draw(panel) {
    const query = search.value.trim().toLowerCase();
    rows.replaceChildren();
    if (panel.note) rows.append(node('p', panel.note));
    if (panel === panels.games) return drawGames();
    if (panel === panels.board) {
      rows.append(node('div', '', 'season-line season-columns'));
      rows.lastElementChild.append('Rank / Player', node('span', 'Game W–L'));
    }
    let matches = 0;
    for (const [label, score, stats] of panel.lines) {
      if (stats && Array.from(query).length >= 2 && !label.toLowerCase().includes(query)) continue;
      const line = node('div', '', 'season-line');
      const name = node('span', label);
      if (stats) {
        const tone = stats.difference === 0 ? '' : stats.difference > 0 ? 'won' : 'lost';
        name.append(node('small', 'PD ' + stats.pd + ' · Last 3 games', tone));
      }
      line.append(name, node('b', score, score === alex.pd ? 'won' : ''));
      rows.append(line);
      matches++;
    }
    if (!matches) rows.textContent = 'No players found. Try another name.';
  }
  function show(button, focus = true) {
    opener = button;
    const panel = panels[button.dataset.panel];
    byId('season-summary').hidden = true;
    byId('season-detail').hidden = false;
    byId('season-title').textContent = panel.title;
    byId('season-board').hidden = share.hidden = panel !== panels.board;
    search.value = status.textContent = '';
    draw(panel);
    if (focus) {
      byId('season-title').focus({ preventScroll: true });
      const demo = byId('season-detail').parentElement;
      const rect = demo.getBoundingClientRect();
      if (rect.top < 64 || rect.bottom > innerHeight) demo.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }
  document.querySelectorAll('#try-season [data-panel]').forEach(button => {
    button.addEventListener('click', () => show(button));
  });
  byId('season-back').addEventListener('click', () => {
    byId('season-summary').hidden = false;
    byId('season-detail').hidden = true;
    opener.focus();
  });
  search.addEventListener('input', () => draw(panels.board));
  share.addEventListener('click', async () => {
    const url = new URL(location.href);
    url.hash = 'try-season';
    url.search = '?example=board';
    try {
      await navigator.clipboard.writeText(url.href);
      status.textContent = 'Example leaderboard link copied.';
    } catch {
      status.textContent = url.href;
    }
  });
  if (new URLSearchParams(location.search).get('example') === 'board') {
    show(document.querySelector('#try-season [data-panel="board"]'), false);
  }
})();
