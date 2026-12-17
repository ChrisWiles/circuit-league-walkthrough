(() => {
  const byId = id => document.getElementById(id);
  const panels = {
    board: {
      title: 'Leaderboard',
      lines: [['#1  Alex', '2–1'], ['#2  Cal', '2–1'], ['#3  Dan', '2–1'], ['#4  Ben', '0–3']],
    },
    games: {
      title: 'Rotating doubles',
      note: 'Alex won two of three games.',
      lines: [['Alex & Dan vs. Ben & Cal', '11–8'], ['Alex & Ben vs. Cal & Dan', '9–11'], ['Alex & Cal vs. Ben & Dan', '11–6']],
    },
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
      lines: [['Points won', '31'], ['Points lost', '25'], ['Point differential', '+10.7%']],
    },
  };
  const search = byId('season-search');
  const rows = byId('season-rows');
  const share = byId('season-share');
  const status = byId('share-status');
  let opener;
  function draw(panel) {
    const query = search.value.trim().toLowerCase();
    rows.replaceChildren();
    if (panel.note) {
      const note = document.createElement('p');
      note.textContent = panel.note;
      rows.append(note);
    }
    for (const [label, score] of panel.lines) {
      if (panel === panels.board && Array.from(query).length >= 2 && !label.toLowerCase().includes(query)) continue;
      const line = document.createElement('div');
      line.className = 'season-line';
      const value = document.createElement('b');
      value.textContent = score;
      line.append(label, value);
      rows.append(line);
    }
    if (!rows.childElementCount) rows.textContent = 'No players found. Try another name.';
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
    if (focus) byId('season-title').focus({ preventScroll: true });
  }
  document.querySelectorAll('#try-season [data-panel]').forEach(button => {
    button.addEventListener('click', () => show(button));
  });
  byId('season-back').addEventListener('click', () => {
    byId('season-summary').hidden = false;
    byId('season-detail').hidden = true;
    opener.focus({ preventScroll: true });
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
