# How the December 19 walkthrough was captured

The [current walkthrough](https://chriswiles.github.io/circuit-league-walkthrough/) includes 358 screens across 46 chapters. The chapters cover the 200 reviewed League designs along with related steps and alternate outcomes.

On December 19, 2026 we refreshed 58 screens, including 51 iPhone routes, 3 individual iPhone views and 4 browser views. We captured 57 of them from Circuit app revision `bf657077499907f169870d13446e6f549667efd0`. [Screen 24](https://chriswiles.github.io/circuit-league-walkthrough/#shot-dec18-my-unavailable) shows the revised padlock on the unavailable QR screen from `6b0c7956329c6a48b49ee62b9352d063a5a092a6`. The refresh shows the new SVG illustrations and how the app positions them with the message and actions. The remaining 300 screens and the video use the December 18 capture from `58612435a8c3c750e8c86b509a4491d983ef0bbb`. Each screen keeps its existing link.

| Source | Screens | What the example shows |
| --- | ---: | --- |
| iPhone app with local navigation | 277 | League routes and controls with simulated account and match data |
| Individual iPhone views | 68 | Native components in isolation, including hard-to-reach states |
| Mobile browser | 10 | Real web pages in Chromium at 390 CSS pixels with simulated responses |
| Email | 3 | Locally rendered Circuit email templates with fictional details |

The iPhone captures use an iPhone 17 Pro simulator running iOS 26.4 with Dark appearance and Default text. The simulator ran the merged app code in a local preview with fictional data. The examples combine separate journeys. A change in player, date or venue can indicate a different example. A captured confirmation screen alone does not establish that a change was saved on a server.

## What to look for

- [Venue search](index.html#shot-dec05-venue-no-match), [a pending suggestion](index.html#shot-dec05-venue-suggested), [a player search](index.html#shot-nov10-board-current-empty) and [a confirmed team](index.html#shot-nov09-team-jade-formed) show how the illustrations change with the outcome.
- [Finding a game](index.html#finding-a-game) shows the radar sweep, both active searches and the return to League home. The [silent iPhone recording](media/finding-a-game-58612435a.mp4) is 10.87 seconds long. Its SHA-256 is `bde1e296a75d6f69b4d9f1e2d18223dc42afd92b38ad8a6f6e59910170b1a58d`.
- [Play now with friends](index.html#play-now), [personal QR](index.html#my-code) and [invitation links](index.html#scanned) show League credit and the separate DUPR choices. The codes use sample values.
- [Availability](index.html#matching-times) shows quarter-hour starts, split ranges and an exception on Wednesday. [Reloading](index.html#times) includes a simulated conflict, failed reload and successful retry.
- [Review](index.html#scores) and [correction](index.html#fix-score) show partner changes, singles score columns, game counts and the status of unchanged results.
- [Player records](index.html#stats), [Your season](index.html#season-progress) and [recaps](index.html#recaps) distinguish game wins and losses from match totals. The [interactive example](index.html#try-season) calculates records and point differential from three fictional games. Its example ranks are supplied separately. It is outside the screenshot count.
- [Year in Review](year-in-review/) is an interactive 2027 preview. The fictional totals, phone interface, notification, email and share card run locally in the browser. The demo has no connection to an account or delivery provider.
- The separate [Year in Review gallery](year-in-review/screens/) shows 12 iOS 26.4 simulator screens and six browser renders of the email template. These December 19 captures come from local testing during development of the 2027 feature, with simulated dates, players and results. The banner was simulated and the postal address is a placeholder. The [gallery manifest](year-in-review/screens/captures.json) records the original and published file hashes. These examples sit outside the 358-screen chapter inventory.

The tour does not verify physical camera recognition, venue attendance, production matchmaking, saved account changes, provider delivery or DUPR uploads. The browser and email examples use local responses or templates. No live invitation or email is required to view the tour.

## Files and older links

The [manifest](current-captures.json) lists each caption title, originating surface, capture time, source revision and hashes for the original, preview and full image. Run `node verify.mjs` to check the published files locally.

The [December 17 gallery](archive-20261217.html), its [manifest](archive-20261217-captures.json) and [capture notes](archive-20261217-evidence.md) remain available. Of 357 previous screen links, 249 keep their identifiers, 80 lead to the corresponding current example and 28 open the earlier gallery. The earlier gallery includes the [tournament alert examples](archive-20261217.html#following).
