// Fictional 2027 examples. Each pair covers December 14 and December 31.
// Each array holds games from January through December. Match records stay separate.
const photos = {
  'challenge-detail': 'court.jpg',
  'your-times': 'your-times.jpg',
  leaderboards: 'leaderboards.jpg',
  'scan-join': 'scan-join.jpg',
  'team-invite': 'team-invite.jpg',
  venues: 'venues.jpg',
  icon: '../apple-touch-icon.png',
};

const noGames = Array(12).fill(0);
const weekend = {
  leagueByMonth: [6, 6, 9, 6, 9, 6, 9, 9, 12, 9, 9, 6],
  leagueWins: 58,
  leagueMatches: 32,
};
const regularPlay = {
  leagueByMonth: [3, 3, 6, 3, 3, 6, 12, 12, 3, 3, 3, 3],
  leagueWins: 28,
  leagueMatches: 20,
};
const medalSeason = {
  tournamentByMonth: [0, 5, 0, 7, 9, 0, 5, 0, 13, 0, 7, 0],
  tournaments: 6,
  quick: 1,
  divisions: 8,
  tournamentWins: 24,
  tournamentLosses: 12,
  tournamentGameWins: 29,
  podiums: 3,
};
const closeGames = {
  tournamentByMonth: [0, 0, 4, 0, 0, 0, 9, 0, 0, 5, 0, 0],
  tournaments: 3,
  quick: 1,
  divisions: 4,
  tournamentWins: 5,
  tournamentLosses: 8,
  tournamentGameWins: 7,
};
const firstGame = {
  tournamentByMonth: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
  tournaments: 1,
  quick: 1,
  divisions: 1,
};
const addDecember = (values, n) => [...values.slice(0, 11), values[11] + n];
const decemberLeague = {
  leagueByMonth: addDecember(weekend.leagueByMonth, 3),
  leagueWins: 60,
  leagueMatches: 33,
};
const decemberTournament = {
  tournamentByMonth: addDecember(medalSeason.tournamentByMonth, 5),
  tournaments: 7,
  quick: 2,
  divisions: 9,
  tournamentWins: 27,
  tournamentLosses: 14,
  tournamentGameWins: 32,
};
function periods(early, changes) {
  const base = {
    leagueByMonth: noGames,
    tournamentByMonth: noGames,
    leagueWins: 0,
    leagueMatches: 0,
    tournaments: 0,
    quick: 0,
    divisions: 0,
    tournamentWins: null,
    tournamentLosses: null,
    tournamentGameWins: 0,
    podiums: 0,
    ...early,
  };
  return totals([base, { ...base, ...changes }]);
}
const examples = {
  both: {
    label: 'Both',
    name: 'League and tournaments',
    hero: 'Saturday in League. Gold on Sunday.',
    body: 'You played six League games on September 18. The next day, you won your first gold of 2027.',
    pre: 'Six League games on Saturday. Your first tournament gold of the year on Sunday.',
    weeks: 4,
    closeGames: 18,
    closeWins: 11,
    explanation:
      'One player gets one story across both parts of Circuit. A weekend connects the two results without combining win rates.',
    change:
      'Five Quick Tournament games on Dec 18 and three League games on Dec 28 bring the page to 150. The invitation still says 142.',
    versions: periods({ ...weekend, ...medalSeason }, { ...decemberLeague, ...decemberTournament }),
  },
  league: {
    label: 'League',
    name: 'League only',
    hero: 'Eight weeks in a row.',
    body: 'You played League every week from July 5 to August 29, your longest run of 2027.',
    pre: 'You played League eight weeks in a row, from July into August.',
    weeks: 8,
    closeGames: 9,
    closeWins: 4,
    explanation:
      'A player with more losses than wins can celebrate eight weeks of showing up. The private summary still includes the game record.',
    change:
      'Three more games on Dec 28 bring the page to 63. July and August remain tied as the busiest months.',
    versions: periods(regularPlay, {
      leagueWins: 29,
      leagueMatches: 21,
      leagueByMonth: addDecember(regularPlay.leagueByMonth, 3),
    }),
  },
  events: {
    label: 'Tournaments',
    name: 'Tournaments only',
    hero: 'One tournament. Two podiums.',
    body: 'You took bronze in May, then gold and silver across two divisions in September.',
    pre: 'A gold and a silver at the same September tournament.',
    weeks: 0,
    closeGames: 6,
    closeWins: 3,
    explanation:
      'Two finishes at one event make the headline. The breakdown separates divisions, tournaments and the full year’s three podiums.',
    change:
      'A five-game Quick Tournament on Dec 18 brings the page to 51 games in seven tournaments. The September highlight stays the same.',
    versions: periods(medalSeason, decemberTournament),
  },
  close: {
    label: 'Close games',
    name: 'Close games, no podium',
    hero: 'Seven close games.',
    body: 'Seven of your 18 tournament games were decided by just one or two points.',
    pre: 'Seven games came down to one or two points.',
    weeks: 0,
    closeGames: 7,
    closeWins: 3,
    explanation:
      'A player without a podium gets a highlight based on final scores. Wins and losses stay off the share card.',
    change:
      'No late results in this example. A full year still shows 18 games, with four divisions in three tournaments.',
    versions: periods(closeGames, {}),
  },
  one: {
    label: 'One game',
    name: 'A single game',
    hero: 'Your first game of 2027.',
    body: 'You played a Quick Tournament on November 6.',
    weeks: 0,
    closeGames: null,
    explanation:
      'One game is enough for a private keepsake. This player has no podium, so there’s no email or push. Skip the chart and win percentage.',
    change:
      'No additional games in this example. A later result would update the page without starting a second campaign.',
    versions: periods(firstGame, {}),
  },
  none: {
    label: 'No play',
    name: 'Hosted only',
    hero: 'No recorded games for 2027 on this account.',
    body: '',
    weeks: 0,
    closeGames: null,
    explanation:
      'This account helped run a tournament. Director, volunteer, spectator and registration records alone never create a player recap.',
    change:
      'No additional games here. A first qualifying December result would unlock History even after invitations close.',
    versions: periods({}, {}),
  },
};
function totals(samples) {
  const sum = (values) => values.reduce((a, b) => a + b, 0);
  return samples.map((sample, i) => {
    const leagueGames = sum(sample.leagueByMonth),
      tournamentGames = sum(sample.tournamentByMonth);
    return {
      ...sample,
      leagueGames,
      tournamentGames,
      games: leagueGames + tournamentGames,
      leagueLosses: leagueGames - sample.leagueWins,
      monthly: sample.leagueByMonth.map((n, index) => n + sample.tournamentByMonth[index]),
      through: i === 0 ? 'Through Dec 14, 2027' : 'Jan 1–Dec 31, 2027',
    };
  });
}
for (const profile of Object.values(examples)) {
  const first = profile.versions[0];
  profile.eligible = first.games >= 5 || (first.games > 0 && first.podiums > 0);
}

// Every score behind the totals above, as [own points, other points, won], so the bars add up to the same record.
function everyScore(profile) {
  let seed = 2027;
  const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const pick = (values) => values[Math.floor(random() * values.length)];
  const game = (won, close) => {
    const [high, low] = close
      ? pick([[11, 9], [11, 9], [12, 10], [13, 11]])
      : [11, pick([2, 3, 4, 5, 6, 6, 7, 7, 7, 8, 8])];
    return won ? [high, low, true] : [low, high, false];
  };
  const wins = (version) => version.leagueWins + version.tournamentGameWins;
  const shuffle = (values) => {
    for (let i = values.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [values[i], values[j]] = [values[j], values[i]];
    }
    return values;
  };
  const [early, full] = profile.versions;
  const lost = early.games - wins(early);
  const closeLosses = profile.closeGames - profile.closeWins;
  const played = shuffle([
    [11, 1, true],
    ...Array.from({ length: wins(early) - 1 }, (_, i) => game(true, i < profile.closeWins)),
    ...Array.from({ length: lost }, (_, i) => game(false, i < closeLosses)),
  ]);
  const byMonth = early.monthly.map((n) => played.splice(0, n));
  const more = full.games - early.games;
  const late = shuffle(
    Array.from({ length: more }, (_, i) => game(i < wins(full) - wins(early), false)),
  );
  const list = (months) =>
    months
      .map((games, i) => ({ month: '2027-' + String(i + 1).padStart(2, '0'), games }))
      .filter((month) => month.games.length);
  early.everyGame = list(byMonth);
  full.everyGame = list(byMonth.map((games, i) => (i === 11 ? [...games, ...late] : games)));
}
for (const profile of Object.values(examples)) if (profile.versions[0].games > 1) everyScore(profile);
