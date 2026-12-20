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
    const history = [];
    for (const { teams, scores } of games) {
      const side = teams[0].includes(player) ? 0 : 1;
      points += scores[side];
      against += scores[1 - side];
      const won = scores[side] > scores[1 - side];
      history.push(won);
      if (won) wins++;
    }
    const difference = points - against;
    const margin = 100 * difference / (points + against);
    const pd = (difference > 0 ? '+' : '') + Number(margin.toFixed(1)) + '%';
    return { player, history, points, against, wins, losses: games.length - wins, pd, margin };
  }
  // These are sample League ranks. Only the session table sorts by PD.
  const players = ['Alex', 'Cal', 'Dan', 'Ben'].map(record);
  const alex = players[0];
  byId('season-form').append(form(alex.history));
  const panels = {
    board: {
      title: 'Leaderboard',
      lines: players.map((stats, index) => [
        '#' + (index + 1) + '  ' + stats.player, stats.wins + '–' + stats.losses, stats,
      ]),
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
  function form(history) {
    const strip = node('span', '', 'game-strip');
    strip.setAttribute('role', 'img');
    strip.setAttribute('aria-label', 'Games, oldest first. ' + history.map(won => won ? 'Win' : 'Loss').join(', '));
    for (const won of history) strip.append(node('i', '', won ? 'won' : 'lost'));
    return strip;
  }
  function drawSession() {
    const table = node('table', '', 'session-table');
    const header = table.createTHead().insertRow();
    for (const title of ['Session totals', 'W–L', 'PD%']) {
      const column = node('th', title);
      column.scope = 'col';
      header.append(column);
    }
    const body = table.createTBody();
    for (const stats of [...players].sort((a, b) => b.margin - a.margin)) {
      const row = body.insertRow();
      const name = node('th', stats.player);
      name.scope = 'row';
      const tone = stats.margin > 0 ? 'won' : stats.margin < 0 ? 'lost' : '';
      row.append(name, node('td', stats.wins + '–' + stats.losses), node('td', stats.pd, tone));
    }
    rows.append(table);
    drawGames(alex);
  }
  function drawGames(stats) {
    games.forEach(({ teams, scores }, i) => {
      const game = node('div', '', 'season-game');
      const winner = scores[0] > scores[1] ? 0 : 1;
      const own = teams[0].includes(stats.player) ? 0 : 1;
      const result = stats.history[i] ? 'won' : 'lost';
      const heading = 'Game ' + (i + 1) + ' · ' + stats.player + ' ' + result + ' ' + scores[own] + '–' + scores[1 - own];
      game.append(node('h4', heading));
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
  let selected;
  function inspectPlayer(stats) {
    selected = stats.player;
    byId('season-board').hidden = share.hidden = true;
    byId('season-back').textContent = '‹ Leaderboard';
    byId('season-title').textContent = selected + ' · Doubles';
    rows.replaceChildren(node('p', stats.wins + '–' + stats.losses + ' in games · PD ' + stats.pd), form(stats.history));
    drawGames(stats);
    focusTitle();
  }
  function draw(panel) {
    const query = search.value.trim().toLowerCase();
    rows.replaceChildren();
    if (panel.note) rows.append(node('p', panel.note));
    if (panel === panels.games) return drawSession();
    if (panel === panels.board) {
      const legend = node('div', '', 'game-legend');
      for (const [label, tone] of [['Win', 'won'], ['Loss', 'lost']]) {
        const key = node('span', label);
        key.prepend(node('i', '', tone));
        legend.append(key);
      }
      legend.append(node('span', 'Newest →'));
      rows.append(legend, node('div', '', 'season-line season-columns'));
      rows.lastElementChild.append('Rank / Player', node('span', 'Game W–L'));
    }
    let matches = 0;
    for (const [label, score, stats] of panel.lines) {
      if (stats && Array.from(query).length >= 2 && !label.toLowerCase().includes(query)) continue;
      const line = node(stats ? 'button' : 'div', '', 'season-line');
      const name = node('span', label);
      const hidden = stats?.player === 'Dan';
      const value = node('b', hidden ? '—' : score, score === alex.pd ? 'won' : '');
      if (stats) {
        line.type = 'button';
        line.dataset.player = stats.player;
        line.addEventListener('click', () => inspectPlayer(stats));
        if (hidden) value.append(node('span', 'Record hidden on this leaderboard', 'sr-only'));
        else name.append(form(stats.history));
      }
      line.append(name, value);
      rows.append(line);
      matches++;
    }
    if (!matches) rows.textContent = 'No players found. Try another name.';
  }
  function focusTitle() {
    byId('season-title').focus({ preventScroll: true });
    const demo = byId('season-detail').parentElement;
    const rect = demo.getBoundingClientRect();
    if (rect.top < 64 || rect.bottom > innerHeight) demo.scrollIntoView({ block: 'start', behavior: 'instant' });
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
    if (focus) focusTitle();
  }
  document.querySelectorAll('#try-season [data-panel]').forEach(button => {
    button.addEventListener('click', () => show(button));
  });
  byId('season-back').addEventListener('click', () => {
    if (selected) {
      byId('season-back').textContent = '‹ Your season';
      byId('season-board').hidden = share.hidden = false;
      byId('season-title').textContent = panels.board.title;
      draw(panels.board);
      rows.querySelector('[data-player="' + selected + '"]').focus();
      selected = undefined;
      return;
    }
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
