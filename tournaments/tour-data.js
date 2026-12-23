// Guides, chapters and captions. Each screen is [key, title, caption]; its image is in captures.js under the same key.
const TOUR = {
  spectator: {
    title: 'Follow a tournament',
    lede: 'Watch live scores, brackets and standings without an account. Sign in to follow a player.',
    cover: 'spec-live-courts',
    parts: [{ title: 'Organized and Quick tournaments', lede: '', chapters: [
      { id: 'find-a-tournament', title: 'Find the tournament', lede: 'Open the link or QR code from the organizer, or search for it.', shots: [
        ['spec-find', 'Search tournaments', 'Search by name or place, or enter the join code printed on the flyer. Live shows only tournaments being played now.'],
        ['spec-home', 'Tournament page', 'Matches on court come first. The Live button at the bottom counts them.'],
        ['spec-divisions', 'Divisions', 'One tournament can have several divisions at different stages. Here singles is finished, two are playing and one is checking in.'],
        ['spec-host', 'Details', 'See who is hosting and send them a question.'],
      ] },
      { id: 'live', title: 'Watch live', lede: 'See who is on each court and every result as it comes in.', shots: [
        ['spec-live', 'Live board', 'The time shows how long ago the match was called to its court.'],
        ['spec-live-courts', 'By court', 'Switch to Court to find the match in front of you.'],
        ['spec-live-search', 'Find someone', 'Type a name to see their court now and their finished matches.'],
        ['spec-live-results', 'Recent results', 'Final scores from every division, newest first.'],
        ['spec-display', 'Venue screen', 'Put this page on a TV at the venue. It steps through courts and results, and the QR code opens the live board.'],
      ] },
      { id: 'follow', title: 'Follow a player', lede: 'Sign in, then keep up with the people you came to watch.', shots: [
        ['spec-players', 'Find a player', 'Tap the star beside a name on the Players tab. Following shows where they are playing right now.'],
        ['spec-player', 'Player page', 'Their live match, what is next and their results in this division.'],
        ['spec-follow', 'Players you follow', 'Narrow the live board to only the players you follow.'],
      ] },
      { id: 'divisions', title: 'Pools and brackets', lede: 'Open a division for its matches, standings and draw.', shots: [
        ['spec-division', 'Division page', 'How many teams entered, when play started and how many pool matches are left.'],
        ['spec-pools', 'Pools', 'Shows how many teams go through from each pool and how far along each pool is.'],
        ['spec-pool-table', 'Pool results', 'Read across a row to see how a team did against each opponent. A green check marks a team in position to advance.'],
        ['spec-standings', 'Standings', 'Every team in the division, ranked by pool play so far.'],
        ['spec-matches', 'All matches', 'Every match in the division with its court, time and score.'],
        ['spec-bracket-list', 'Bracket as a list', 'On a phone, List is easier to read than the full drawing.'],
        ['spec-bracket-desk', 'Full bracket', 'A double elimination draw on a computer. Losing teams drop to the losers bracket below.'],
      ] },
      { id: 'results', title: 'Results', lede: 'Results stay at the same link after the tournament ends.', shots: [
        ['spec-champions', 'A finished division', 'Medals appear as soon as the organizer completes the division, even while others are still playing.'],
        ['spec-highlights', 'Highlights', 'A few standout results, taken from the scores.'],
        ['spec-results', 'All divisions', 'Results for a finished tournament, by division.'],
        ['spec-final-standings', 'Final standings', 'Winners first, then every team with its record.'],
      ] },
      { id: 'quick', title: 'Quick tournaments', lede: 'A Quick tournament has one division, so everything is on one page.', shots: [
        ['spec-quick', 'On court now', 'With rotating partners, every round has new teams. Live shows who is playing together this round.'],
        ['spec-quick-matches', 'Matches by round', 'Pick a round to see its pairings and scores.'],
        ['spec-quick-standings', 'Player standings', 'Players are ranked one by one because partners change each round.'],
      ] },
    ] }],
  },
};
