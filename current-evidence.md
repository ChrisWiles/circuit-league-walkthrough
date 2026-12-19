# How the December 18 walkthrough was captured

The [current walkthrough](https://chriswiles.github.io/circuit-league-walkthrough/) uses Circuit app revision `58612435a8c3c750e8c86b509a4491d983ef0bbb`. All 358 screens were captured on December 18, 2026. The 46 chapters cover the 200 reviewed League designs along with related steps and alternate outcomes.

| Source | Screens | What the example shows |
| --- | ---: | --- |
| iPhone app with local navigation | 277 | League routes and controls with simulated account and match data |
| Individual iPhone views | 68 | Native components in isolation, including hard-to-reach states |
| Mobile browser | 10 | Real web pages in Chromium at 390 CSS pixels with simulated responses |
| Email | 3 | Locally rendered Circuit email templates with fictional details |

The iPhone captures use an iPhone 17 Pro simulator running iOS 26.4 with Dark appearance and Default text. The simulator ran the merged app code in a local preview with fictional data. The examples combine separate journeys. A change in player, date or venue can indicate a different example. A captured confirmation screen alone does not establish that a change was saved on a server.

## What to look for

- [Finding a game](index.html#finding-a-game) shows the radar sweep, both active searches and the return to League home. The [silent iPhone recording](media/finding-a-game-58612435a.mp4) is 10.87 seconds long. Its SHA-256 is `bde1e296a75d6f69b4d9f1e2d18223dc42afd92b38ad8a6f6e59910170b1a58d`.
- [Play now with friends](index.html#play-now), [personal QR](index.html#my-code) and [invitation links](index.html#scanned) show League credit and the separate DUPR choices. The codes use sample values.
- [Availability](index.html#matching-times) shows quarter-hour starts, split ranges and an exception on Wednesday. [Reloading](index.html#times) includes a simulated conflict, failed reload and successful retry.
- [Review](index.html#scores) and [correction](index.html#fix-score) show partner changes, singles score columns, game counts and the status of unchanged results.
- [Player records](index.html#stats), [Your season](index.html#season-progress) and [recaps](index.html#recaps) distinguish game wins and losses from match totals. The [interactive example](index.html#try-season) calculates records and point differential from three fictional games. Its example ranks are supplied separately. It is outside the screenshot count.
- [Year in Review](year-in-review/) is an interactive design proposal for 2027. The fictional totals, phone interface, notification, email and share card run locally in the browser. The example contributes no screenshots to the capture manifest and has no connection to an account or delivery provider.

The tour does not verify physical camera recognition, venue attendance, production matchmaking, saved account changes, provider delivery or DUPR uploads. The browser and email examples use local responses or templates. No live invitation or email is required to view the tour.

## Files and older links

The [manifest](current-captures.json) lists each caption title, originating surface, capture time, source revision and hashes for the original, preview and full image. Run `node verify.mjs` to check the published files locally.

The [December 17 gallery](archive-20261217.html), its [manifest](archive-20261217-captures.json) and [capture notes](archive-20261217-evidence.md) remain available. Of 357 previous screen links, 249 keep their identifiers, 80 lead to the corresponding current example and 28 open the earlier gallery. The earlier gallery includes the [tournament alert examples](archive-20261217.html#following).
