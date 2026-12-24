# How the December 23 walkthrough was captured

The [walkthrough](https://chriswiles.github.io/circuit-league-walkthrough/) has 527 screens in 58 chapters. Of the 474 screen links from December 20, 473 still work. Five links to the earlier season story open the matching new slides. The skill gap explanation is gone because the app no longer has it. The Earlier challenges and Earlier scheduled invitations chapters are no longer in the tour; their links open the December 17 archive.

The 527 screens marked **Updated** are the whole tour. Of the 500 iPhone screens, 481 were captured on the evening of December 23, 2026 (December 24 UTC) from Circuit app revision `8ebf52fa68581448060e354ce90afb935c9478e9`. They show full player names, the redrawn badges and the season story.
The two friends-only screens, one team invite, and the 27 website pages and emails were captured later that night from revision `1a0ce3f2bf98583ac94a8878e791d081684332c7`. The 13 screens for joining the League, with their new “Join the League” title, are from December 24 and revision `e4eb0b5f07cb62ba4478ad3f13afcd551b6fbb22`. The three screens with the new court crown are from later that day and revision `dacc5ded3cd5a34985c26e8197fd8b2062974682`. Public League pages show a first name and last initial, so names there are shorter than in the app. The matchmaking video was recorded on December 24 from revision `eb92fcefb2f002bc028e3d2fd22da782a052cdb6`. The source revision describes each example. It doesn’t tell you which version is installed on your phone.

The sample games now use varied scores, so the bars on leaderboards and player pages have different lengths. Those scores changed some of the fictional point differentials.

| Source | Screens | What the example shows |
| --- | ---: | --- |
| iPhone app with local navigation | 439 | League routes and controls with simulated account and match data |
| Individual iPhone views | 59 | Native components in isolation, including hard-to-reach states |
| Mobile browser | 23 | Web pages in Chromium at 390 CSS pixels with simulated responses |
| Email | 4 | Locally rendered Circuit email templates with fictional details |

The iPhone captures use an iPhone 17 Pro simulator running iOS 26.4 with Dark appearance and Default text. The simulator ran the merged app code in a local preview with fictional data. The examples combine separate journeys. A change in player, date or venue can indicate a different example. A captured confirmation screen alone does not establish that a change was saved on a server.

## League workflows reviewed for December 13–23

| What changed | Where to see it |
| --- | --- |
| Rivals, crowns and badges | Open a [rivalry](index.html#rivals) to compare games with and against one player. See how a [court crown](index.html#crowns) is won and kept, and [choose badges](index.html#badges) to show by your name. |
| First visit and reminders | [Pick how to play](index.html#shot-dec20-first-visit) or [join a group at the court](index.html#shot-dec20-group-entry). [Try the player tours](index.html#learn), then follow a [reminder through the browser to Your times](index.html#resume). |
| City pages on the website | [Check if League is open near you](index.html#shot-dec23-city-finder), open [an area’s page](index.html#shot-dec23-city-page) and see its [tournaments](index.html#shot-dec23-city-tournaments). The venues come from the public directory. The tournaments are made up. |
| Finding a game | Check [active searches on Home](index.html#shot-dec20-main-home) or [add another search](index.html#shot-dec20-add-search). |
| Team doubles | Compare [each partner’s start times](index.html#teams) and [answer separate requests from one link](index.html#shot-dec20-partner-requests). The [invited player](index.html#team-link) can finish setup first. |
| Open Play before arrival | [Choose a date](index.html#open-play) and check the venue’s signup requirements. [Hosting](index.html#host-open-play) covers score reporting, start options, publishing, a reusable sign and a link change for one date. |
| At the courts | [Check in](index.html#check-in), [fill a missing spot or rejoin](index.html#rotations-live), [report and review a game](index.html#open-play-scores) and [compare final PD and records](index.html#open-play-results). |
| Match check-ins | Review [optional sharing](index.html#shot-dec20-share-time) and compare the roster [before](index.html#shot-dec20-roster) and [after](index.html#shot-dec20-roster-complete) the fourth check-in. Check-in times appear on the match screen without arrival alerts. |
| Score requests | [App launch](index.html#notifications) shows permission states simulated on the phone. [Confirm your scores](index.html#shot-dec20-score-alert) is an inbox example. [Review on the other side](index.html#scores) shows a report and the restriction on using the submitting phone. |
| Rotating partners | [Enter three games](index.html#rotation-scores), [check submitted games](index.html#shot-dec20-submitted-games) and [compare session totals](index.html#shot-dec20-rotation-totals). Session PD divides the difference in points by the combined points for both sides before rounding. |
| Corrected games | Compare [a game left out](index.html#shot-dec20-excluded-game), [a declined change](index.html#shot-dec20-declined-change) and [a stopped game that comes off DUPR](index.html#shot-dec20-dupr-correction). |
| Your season | [Tap Play on your season’s card](index.html#shot-dec20-play-season) after three confirmed matches. The views from the [opening](index.html#shot-dec24-slide-title) through the [share card](index.html#shot-dec24-slide-card) come from one replay of the native story in isolation. |
| Game history | [My matches](index.html#timeline), [head-to-head](index.html#shot-dec20-head-to-head), [weekly recaps](index.html#recaps) and [shared results](index.html#share-match) distinguish individual games from matches. The [stopped game](index.html#shot-dec20-stop-history) shows why the recorded winner can have fewer points. |
| Leaderboards and player records | Compare [the rating example](index.html#shot-dec20-board-weight) with [the visibility setting](index.html#shot-dec20-leaderboard-visibility). Follow [Ben’s record](index.html#player-history) across two dates on the app and web. Hiding a board record leaves individual results available. |

## Other examples

- [Venue search](index.html#shot-dec05-venue-no-match), [a pending suggestion](index.html#shot-dec05-venue-suggested), [a player search](index.html#shot-nov10-board-current-empty) and [a confirmed team](index.html#shot-nov09-team-jade-formed) show how the illustrations change with the outcome.
- [Finding a game](index.html#finding-a-game) shows the radar sweep, both active searches and the return to League home. The [silent iPhone recording](media/finding-a-game-eb92fcefb.mp4) is 11.27 seconds long. Its SHA-256 is `5590225e82aa174f9e88902a06f756aa8df28eb9be9777ac9be2a460ecf53aed`.
- Some screens play the app's own animation, recorded silently on the iPhone simulator and trimmed: [the crown landing](media/crown-8db32b7b2.mp4) (SHA-256 `7bf2dd11e9e0700a5a921579adce109c9101b5c511f338d4dc1dae2da148d092`), [Ranked #1](media/badge-first-dacc5ded3.mp4) (`ea99c70e4bb60b69e93a107c75d36ddced96203434c742a726190284c555adf4`) and [King of the hill](media/badge-king-dacc5ded3.mp4) (`e455e2766b342b92bafe63fd40f88f0c27c59cc7b61a7fb4a1627806d908347b`).
- [Play now with friends](index.html#play-now), [personal QR](index.html#my-code) and [invitation links](index.html#scanned) show League credit and the separate DUPR choices. The codes use sample values.
- [Availability](index.html#matching-times) shows quarter-hour starts, split ranges and an exception on Wednesday. [Reloading](index.html#times) includes a simulated conflict, failed reload and successful retry.
- [Review](index.html#scores) and [correction](index.html#fix-score) show partner changes, singles score columns, game counts and the status of unchanged results.
- [Player records](index.html#stats), [Your season](index.html#season-progress) and [recaps](index.html#recaps) distinguish game wins and losses from match totals. The [interactive example](index.html#try-season) calculates records and point differential from three fictional games. Its example ranks are supplied separately. It is outside the screenshot count.
- [Year in Review](year-in-review/) is an interactive 2027 preview. The fictional totals, phone interface, notification, email and share card run locally in the browser. The demo has no connection to an account or delivery provider.
- The separate [Year in Review gallery](year-in-review/screens/) shows 12 iOS 26.4 simulator screens and six browser renders of the email template. These December 19 captures come from local testing during development of the 2027 feature, with simulated dates, players and results. The banner was simulated and the postal address is a placeholder. The [gallery manifest](year-in-review/screens/captures.json) records the original and published file hashes. The main walkthrough count excludes this gallery.

The tour does not verify physical camera recognition, venue attendance, production matchmaking, saved account changes, delivery to a real phone or inbox, lock-screen updates or DUPR uploads. The browser and email examples use local responses or templates. No live invitation or email is required to view the tour.

## Files and older links

The [manifest](current-captures.json) lists each caption title, originating surface, capture time, source revision and hashes for the original, preview and full image. Run `node verify.mjs` to check the published files locally.

The [December 17 gallery](archive-20261217.html), its [manifest](archive-20261217-captures.json) and [capture notes](archive-20261217-evidence.md) remain available. Of the 357 December 17 screen links, 249 keep their identifiers, 80 lead to the corresponding current example and 28 open the earlier gallery. The earlier gallery includes the [tournament alert examples](archive-20261217.html#following).
