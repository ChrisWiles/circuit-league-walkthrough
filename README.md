# Circuit League walkthrough

[Open the walkthrough](https://chriswiles.github.io/circuit-league-walkthrough/) or [watch matchmaking on iPhone](https://chriswiles.github.io/circuit-league-walkthrough/#finding-a-game).

The walkthrough has 358 screens in 46 chapters. The 58 screens marked **Updated** show the December 19 changes. Use **Find** to search for a chapter, screen or phrase. Tap a screenshot to see it at full size. On a phone, swipe between screens and tap **Details** for the caption. On a keyboard, use the arrow keys and Escape.

## Where to start

- [League home](https://chriswiles.github.io/circuit-league-walkthrough/#home) shows when Circuit is looking for a match. [Manage searches](https://chriswiles.github.io/circuit-league-walkthrough/#shot-dec15-searches) lets you keep one format on and turn another off.
- [Play now with friends](https://chriswiles.github.io/circuit-league-walkthrough/#play-now) shows how to host or join at the court. Confirmed games count toward your League record and rating. [Match invitations](https://chriswiles.github.io/circuit-league-walkthrough/#scanned) show whether scores also go to DUPR.
- [Your personal QR](https://chriswiles.github.io/circuit-league-walkthrough/#my-code) lets a host scan you in. The [match QR](https://chriswiles.github.io/circuit-league-walkthrough/#shot-dec15-qr-league) works the other way around.
- [No matching venues](https://chriswiles.github.io/circuit-league-walkthrough/#shot-dec05-venue-no-match) shows how to suggest a missing court. [Suggestion received](https://chriswiles.github.io/circuit-league-walkthrough/#shot-dec05-venue-suggested) shows what happens while Circuit reviews it.
- [Your saved week](https://chriswiles.github.io/circuit-league-walkthrough/#your-times) shows each available start. Try [weekday mornings and evenings](https://chriswiles.github.io/circuit-league-walkthrough/#matching-times), [one exact start](https://chriswiles.github.io/circuit-league-walkthrough/#find-game) or [a date-specific change](https://chriswiles.github.io/circuit-league-walkthrough/#times).
- [Report a rotation](https://chriswiles.github.io/circuit-league-walkthrough/#rotation-scores), [review a score](https://chriswiles.github.io/circuit-league-walkthrough/#scores) or [correct one game](https://chriswiles.github.io/circuit-league-walkthrough/#fix-score). See what changes on a [shared match link](https://chriswiles.github.io/circuit-league-walkthrough/#share-match) once a result is final.
- [Try the interactive season example](https://chriswiles.github.io/circuit-league-walkthrough/#try-season) to explore partners, opponents, point differential and a leaderboard. Compare the [weekly game record](https://chriswiles.github.io/circuit-league-walkthrough/#shot-dec18-week-record), [recent match history](https://chriswiles.github.io/circuit-league-walkthrough/#stats) and [weekly recap](https://chriswiles.github.io/circuit-league-walkthrough/#recaps).
- [Follow a player](https://chriswiles.github.io/circuit-league-walkthrough/#league-follow) and [compare results with friends](https://chriswiles.github.io/circuit-league-walkthrough/#live-standings).
- [Preview the 2027 Year in Review](https://chriswiles.github.io/circuit-league-walkthrough/year-in-review/). Try the notification, swipe through the story, compare the [sample email](https://chriswiles.github.io/circuit-league-walkthrough/year-in-review/#inbox) with the final year and preview a share card. Six fictional players illustrate different levels of activity. The demo sends no messages. The [separate gallery](https://chriswiles.github.io/circuit-league-walkthrough/year-in-review/screens/) shows 12 iOS simulator captures and [six email previews](https://chriswiles.github.io/circuit-league-walkthrough/year-in-review/screens/#email) from the implementation. These are outside the main tour’s 358 screens.

The tour uses fictional examples. [Capture notes](current-evidence.md) explain what was simulated. The [image manifest](current-captures.json) includes the app revision and image hashes. [December 17](https://chriswiles.github.io/circuit-league-walkthrough/archive-20261217.html) preserves the earlier tour.

## Refreshing images

The Circuit app repository contains the capture tools in `scripts/league-walkthrough`. Review the entire frame, dismiss unrelated prompts and check the relevant controls before accepting an image. For errors, wait for loading to finish and check the recovery path.

Import the reviewed manifest with Node.js and `cwebp` installed.

```sh
node import-captures.mjs --review /absolute/path/to/review/manifest.json
node verify.mjs
python3 -m http.server 8093 --bind 127.0.0.1
```

The importer checks the original PNG hashes and creates full-size WebP images and smaller previews. The complete records live in `capture-assets.json`. The browser reads the smaller `capture-assets.js` map. Keep archived galleries on their own copies of the map and preserve the image paths they reference.

Check the preview on a phone and desktop, including search, video, season examples, named screen links and older bookmarks. A named link uses `#shot-<id>`. Older numbered links open the original gallery. GitHub Pages serves the root of `main`. Confirm the Pages build and check the public URL after merging.
