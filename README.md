# Circuit League walkthrough

[See your saved week](https://chriswiles.github.io/circuit-league-walkthrough/#your-times) shows three iPhone views of the [seven-day chart](https://github.com/ChrisWiles/Pickleball-Tournaments/pull/844). We switched weeks and tapped dates in the native component with a sample schedule and a preview header. These captures show how to read saved times. They do not verify a signed-in save.

[Try Your season](https://chriswiles.github.io/circuit-league-walkthrough/#try-season) walks through Alex’s three games, player lists, point differential and leaderboard. This interactive example uses fictional data and illustrates [the season update](https://github.com/ChrisWiles/Pickleball-Tournaments/pull/843). It is separate from the simulator capture count. Earlier screenshots retain their original revisions.

[Open the tour](https://chriswiles.github.io/circuit-league-walkthrough/).

[Follow a League player](https://chriswiles.github.io/circuit-league-walkthrough/#league-follow). See [what the bell means](https://chriswiles.github.io/circuit-league-walkthrough/#shot-dec16-bell-intro), [compare the bells on a leaderboard](https://chriswiles.github.io/circuit-league-walkthrough/#shot-dec16-bell-board) and find everyone again in Friends.

See how to [share a League player’s profile or match history](https://chriswiles.github.io/circuit-league-walkthrough/#sharing) and [share one pending or final match](https://chriswiles.github.io/circuit-league-walkthrough/#share-match). Follow the same public link from [Pending confirmation](https://chriswiles.github.io/circuit-league-walkthrough/#shot-dec15-public-pending) to [Final](https://chriswiles.github.io/circuit-league-walkthrough/#shot-dec15-public-final).

Pick [15-minute starts](https://chriswiles.github.io/circuit-league-walkthrough/#shot-dec15-first-start-league) on iPhone or [set times on the web](https://chriswiles.github.io/circuit-league-walkthrough/#shot-quarter-web). See [which starts overlap](https://chriswiles.github.io/circuit-league-walkthrough/#shot-quarter-overlap). Choose [mornings and evenings](https://chriswiles.github.io/circuit-league-walkthrough/#matching-times) for the workweek and [change Wednesday](https://chriswiles.github.io/circuit-league-walkthrough/#shot-dec15-wednesday-league), or [save one exact start](https://chriswiles.github.io/circuit-league-walkthrough/#find-game). See what [Repeat weekly](https://chriswiles.github.io/circuit-league-walkthrough/#shot-dec15-setup-repeat-league) does and where [the optional question](https://chriswiles.github.io/circuit-league-walkthrough/#shot-dec15-joined-league) appears after joining.

At the court, [show one QR](https://chriswiles.github.io/circuit-league-walkthrough/#play-now) to the whole group. To [play again](https://chriswiles.github.io/circuit-league-walkthrough/#play-again), open the same players’ chat. See how Jordan [hosts at an unlisted court and chooses three, six or nine rotating games](https://chriswiles.github.io/circuit-league-walkthrough/#rotations). [Earlier invitations](https://chriswiles.github.io/circuit-league-walkthrough/#existing-invitations) can still be completed.

See also [joining by link](https://chriswiles.github.io/circuit-league-walkthrough/#scanned), [public match history](https://chriswiles.github.io/circuit-league-walkthrough/#shot-dec15-public-history) or [game records](https://chriswiles.github.io/circuit-league-walkthrough/#live-standings). The tour includes 354 screenshots across 44 chapters, with 341 iPhone app screens and 13 browser or email frames. Each image records its app revision. The manifest identifies local changes on refreshed frames and includes patch fingerprints where available. See [capture evidence](current-evidence.md) and [the per-image manifest](current-captures.json) for current counts and limits.

The tour uses fictional local data. App screens come from iPhone 17 Pro simulators running iOS 26.4 with Dark appearance and Default app text. The new public web pages use signed-out Chrome. Chapters combine separate journeys. They do not establish production gameplay or external provider delivery.

Tap an image to open the viewer. On a phone, tap **Details** to read the caption while swiping between screens. On a keyboard, use the arrow keys and Escape. Named links use `#shot-<image-id>`. Older numbered links such as `#s12` open the original archived gallery. Preserve archived HTML, manifests and image assets.

## Refreshing images

Source automation lives in the Circuit app repository at `scripts/league-walkthrough`. Inspect captures, explicitly accept them there, then import its generated review manifest:

```sh
node import-captures.mjs --review /absolute/path/to/review/manifest.json
```

The importer requires reviewed images, checks their original PNG hashes, writes separate WebP assets and records provenance. It never overwrites archived files. `capture-assets.json` selects refreshed assets; `capture-assets.js` supplies the same map to the browser. Reimport after additional accepted captures.

Preview with `python3 -m http.server 8093 --bind 127.0.0.1`. Check image paths and hashes, named and archived links, the viewer and responsive layouts before publishing. GitHub Pages serves this repository's main branch. Publishing this site does not deploy Circuit.

For an error or unavailable screen, let the launch logo finish and dismiss unrelated prompts before taking the screenshot. Review the full frame and test each recovery action named in its caption.
