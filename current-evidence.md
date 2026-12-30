# How the December 30 walkthrough was captured

The [walkthrough](https://chriswiles.github.io/circuit-league-walkthrough/) has 663 screens in 68 chapters. Of the 474 screen links from December 20, 473 still work. Five links to the earlier season story open the matching new slides. The skill gap explanation is gone because the app no longer has it. Links to the retired Earlier challenges and Earlier scheduled invitations chapters open the December 17 archive.

## Invite a friend while matchmaking, December 30

Five screenshots replace earlier views and six are new. [Jordan’s search](index.html#shot-dec15-finding) starts with few players looking for singles. We set the start of this fictional search to 25 hours earlier so the server could explain [the wait at Jordan’s level](index.html#shot-dec30-wait-level). We also opened [Crews and Friends](index.html#shot-dec11-first-waiting) from the League menu and checked both destinations.

Ten screenshots use the iPhone 17 Pro simulator on iOS 26.4 with dark appearance, default text and an isolated local database. The [phone browser](index.html#shot-dec13-invite-page) uses Chromium at 390 × 844 with test store destinations. All eleven use Circuit app revision `07b77086efb7d46a247dc85db35724161953e48d`. We checked the signed-out link preview, copied URL and desktop QR code with the same fictional invitation. No message was sent. For the second format and Lena’s setup, we turned off the local realtime service and checked the saved search states directly.

[Lena opened the invitation](index.html#shot-dec18-open-a-league-invitation) while signed out. After sign-in, [the setup screen](index.html#shot-dec30-invite-setup) suggested singles and Apex. Opening it did not join Lena to the League or reserve a game with Jordan. Choosing Apex took her to [her own start times](index.html#shot-dec30-invite-times). We checked that her search was still off.

## Preview a crew invite

This update replaces nine screenshots and adds two. Serena can open [Six for Six](index.html#shot-dec29-crew-invite-six) and [How crews work](index.html#shot-dec29-crew-invite-guide) before signing in. [Her invitation](index.html#shot-dec24-crew-link-signed-out) shows a fictional five-game example. Maya, Ben and Jo belong to that example. The actual group in this story starts with Victor, Ava and Dominic.

We used the iPhone 17 Pro simulator on iOS 26.4 in dark mode with default text and an isolated local database. Serena returned to a three-member test crew after signing in. [Kieran’s separate example](index.html#shot-dec28-crew-confirm) uses the four-member crew. Neither player joined by signing in. The earlier setup screens show Kieran’s first visit.

The phone browsers, embedded browser and desktop are Chromium captures with simulated devices and test store destinations. We checked the anonymous preview, decoded the [desktop QR code](index.html#shot-dec24-crew-web-inv-d) and checked the same link’s signed-out metadata locally. The test QR code is for illustration only.

Serena’s four screenshots and the six browser captures use Circuit revision `4c81549868904cd49889a6cbe95de786e2e7880a`. Kieran’s confirmation uses `afa7efba0d53f3ee0f4b8a6e598bcdcd76a6caf1`. The invite screens were unchanged between the two revisions. The second revision has the same source tree as the [merged app change](https://github.com/ChrisWiles/Pickleball-Tournaments/commit/a774c7ab1215390260ffee0f976e62890a147076).

## Lakeside Four and Open Play

The previous update added or replaced 73 screens. The first two iPhone screens show Circuit revision `6ab95ef925e0e5606e84c3a4a6aa9e3b80bac362`. The three-member Board uses `e83cc3b5e838f6546c0911ecf8024a6180accfce`. Most of the session, including its two scores, uses `a287fb2338131a973851d42f90e9cbf17b8cbdd0`. Host controls, the finished session, the returning Board, the new League member’s setup and weekly host examples use `5d25c643efd19cf1d359c95b5163589c43fa6268`. Taylor’s leaderboard picker, invitation and automatic check-in prompt for January 3 use `490006d9213f5f5b36185eb6a5d2feb59e40274e`. Each capture in the inventory identifies its source revision. The iPhone 17 Pro simulator ran iOS 26.4 with default text and dark mode. Browser examples used a local build in Chromium with test store destinations. The phone views simulate a browser at the indicated width. The invitation and QR code are examples for local test accounts.

The fictional group shares three earlier confirmed doubles games. Victor and Ava beat Dominic and Serena 11–6, 11–8 and 11–7. Serena’s three personal singles matches qualify her for the season story and stay off the crew Board. The story slide shows the crew before its Open Play session. [Compare the three players](index.html#shot-dec28-crew-three) with [the Board after Serena joins](index.html#shot-dec28-crew-tied). For a second pass, Serena left and rejoined. The other players kept their scores and the crew counted the same three games once. The guide shows the join confirmation from that pass. Serena hosts [Open Play for the group](index.html#crew-night). The other players respond, check in and confirm results through the same local database as the app. See [the Board after two more games](index.html#shot-dec28-crew-updated).

For [arrival](index.html#shot-dec28-crew-arrive), a simulator fixture supplied an example location to the app. The local server confirmed the check-in. This checks the app flow. A real phone at a venue would be needed to measure GPS accuracy. The weekly schedule, early badge examples and venue signup examples use other fictional players.

## Earlier crew and Open Play highlights, December 28

The previous update used nineteen screenshots from Circuit app revision `1d585574ddf638f20e1fd6cd5e1cddb04ab04f39`. We replaced seven crew screens and added five crew details and seven live and finished Open Play views. The [two-badge example](index.html#shot-dec28-crew-two) and [Open Play highlights](index.html#open-play-highlights) show a fictional 11–7 upset in Tuesday Night Crew. Only the crew sees its own activity. The session link shows first names and last initials.

The iPhone 17 Pro simulator ran iOS 26.4 in dark mode with default text size. Fictional players, game scores, forecasts and earlier results were set up in a local database. The app computed the awards and standings. We checked opening one and two badges, switching between the badges on a game and following a link to a second crew with the first crew’s badge detail open. The captures show this local build and do not establish production availability.

## Season badge at 30 games, December 28

Eight screens in Your season, the badge sheet and the recaps are from December 28, 2026 and Circuit app revision `fb479f903a1a2e8683c992f2b54d34c24a3d7665`. Season complete now takes 30 confirmed games. The weekly recap's sample player has 30 games in 10 matches.

## Choosing a game and returning to a session, December 27

The [three screens starting with Cal’s break](index.html#shot-dec27-choose-game) show a six-player session at Lakeside Courts. The [history example](index.html#shot-dec27-my-session) uses a separate four-player session. Alex won two of four games. Maestro checked the picker, expanded the games in My matches, opened standings from a player’s League stats and checked the public recap while signed out.

These five captures use fictional players, local Supabase and an iPhone 17 Pro simulator running iOS 26.4 with Dark appearance and Default text. The source matches `99f6696983d058e820f74c0632c88e780b9a3069` from [Circuit PR 2032](https://github.com/ChrisWiles/Pickleball-Tournaments/pull/2032).

## Open Play skill groups, December 27

We captured 73 screens after the Open Play change merged in Circuit app revision `6fafd9c593a3aa55d6a24a0e018e4bf295a3b9c3`. We captured 7 more after revision `ecaf27940fe176e03b45f1259c66ba7d8a9e9115` made Players and Live stats both say “Sitting out” during a round robin break. The refresh adds 48 screens and replaces 32 at their existing links. It includes 76 iPhone simulator screens and 4 mobile browser screens. These examples show the merged code. Availability depends on the version installed and the server release.

- [Hosting](index.html#host-open-play) shows the three choices on a weekly schedule. The app saved the Sunday schedule. We opened the [invitation](index.html#shot-dec27-groups-web-invite) in a signed-out browser.
- For [the noon example](index.html#open-play-skill-groups), 15 fictional players checked in on three courts. Each group started with five players. The host scheduled Kai’s move and a two-player swap. We checked that the active rosters and games stayed the same, including after the host retried the swap. The next rotation had five players in A, four in B and six in C.
- [Kai’s last game in B](index.html#shot-dec27-group-after) was an 11–7 win. We checked that it stayed in B after the move and that the [final records](index.html#open-play-group-results) counted Kai’s four games in B separately from five in C. The signed-out [results link](index.html#shot-dec27-groups-web) showed three tables and all 31 confirmed games. Players who changed groups can appear in more than one table. There were 15 distinct players.
- Separate sessions show [five and ten players rotating partners](index.html#open-play-round-robin) and [nine and ten players using Next in line](index.html#rotations-live). When a player was marked missing, eight available players led to a round robin. With nine available, Jamie received and accepted an offer to fill the fourth spot. We checked the stale lineup and its recovery by temporarily interrupting the local connection.
- In the [five-player results](index.html#open-play-results), we confirmed all five games. Ben and Jordan both finished 3–1. Ben scored 42 points and gave up 31, for +15.1% point diff. Jordan scored 40 and gave up 30 for +14.3%.

Maestro drove the app on an iPhone 17 Pro simulator running iOS 26.4 with Dark appearance and Default text. Other fictional players used the same League actions through the local API. We set up player levels and adjusted session and court proposal times in the local database to reach each example. The web captures use Chromium at 390 CSS pixels. We also checked the invitation and the finished session in Chromium at 320, 360, 768 and 1280 pixels. These examples use fictional games. No score was submitted to DUPR.

## Previous captures

An earlier refresh included 13 League Open Play screens from December 27, 2026 and Circuit app revision `567e27f06d4386f7e68b105db2d473b1206c16f5`. Pending scores and Game history now put each player on their own line, and a finished session has a Share results button.

The match day screen is from December 27, 2026 and Circuit app revision `e74c2211956167d7175d6bbcc5b5c7a92bf7bfe3`, which removed the extra Open match button under the bright card.

An earlier refresh included 148 screens from the night of December 26, 2026 (December 27 UTC) and Circuit app revision `d6e9cda01ebaa971e2e7fff11ce3498495864a6e`. They show the bright card for your next match, players confirming a set match, first names in match plans, scores and chats, the lighter green QR codes, and the League web pages without their extra boxes. Every screen the capture preview can replay was compared with this revision. The screens that still matched keep their earlier pictures.

Another 286 screens are from the night of December 24, 2026. Some have since been replaced. 273 came from Circuit app revision `18c6e1d7dcb4c102741651e527e9c57503ae36e9`. The other 13, the crew screens and Report score, came from `f07f57e985194ce831d5442f6d6b53002b39e03b`. They show the rank card you can swipe, fewer pills and boxes, and falling snow in the season story.

Other League screens were replayed on the same revision and kept their earlier pictures when nothing visible had changed. Website pages and emails, and a few screens that need a real account, were not retaken. The revision history includes some screenshots since replaced. The table below counts only images in the current chapters.

The 663 screens marked **Updated** are the whole tour. Of the 502 iPhone screens before crews were added, 433 were captured on the evening of December 23, 2026 (December 24 UTC) from Circuit app revision `8ebf52fa68581448060e354ce90afb935c9478e9`. They show full player names, the redrawn badges and the season story.
The two friends-only screens, one team invite, and 24 website pages and emails were captured later that night from revision `1a0ce3f2bf98583ac94a8878e791d081684332c7`. The 13 screens for joining the League, with their new “Join the League” title, are from December 24 and revision `e4eb0b5f07cb62ba4478ad3f13afcd551b6fbb22`. The two other screens with the new court crown are from later that day and revision `dacc5ded3cd5a34985c26e8197fd8b2062974682`. The #1 moment and the two Austin Original screens followed from revision `7777c14c18c558cb2f7d3cbebb63d55f5588224c`, and the season story’s month by month slide from `8391ec1011d38cb438b612f57b81fcb867fb0ee8`. Some examples use first names and last initials. The 46 screens that name the season as Winter or Winter 2027, instead of by number, are from the afternoon of December 24 and revision `742de9bdc46ab385e8195af362c32464201b5c2c`. They include leaderboards, player records, badges, recaps and three website pages. The club board with the crown and four season slides (the opening, the season card, its share sheet and the last slide) followed from revision `bbc8dd302a087105b845b38edbbc6b109999e4f8`, which names the season in the slideshow. The matchmaking video was recorded on December 24 from revision `eb92fcefb2f002bc028e3d2fd22da782a052cdb6`. The source revision describes each example. It doesn’t tell you which version is installed on your phone.

The sample games now use varied scores, so the bars on leaderboards and player pages have different lengths. Those scores changed some of the fictional point differentials.

| Source | Screens | What the example shows |
| --- | ---: | --- |
| League menu, matchmaking and personal invitations in the iPhone app | 10 | Fictional players on a local database |
| Personal invitation on the website | 1 | Signed-out mobile browser |
| Crew and Open Play screens in the iPhone app from the December 28 updates | 69 | Fictional players and a local database |
| Website screens from the invite update | 6 | Crew invitations and help in a browser |
| Other iPhone screens | 547 | Previous captures with local fixtures or simulated examples |
| Other website screens | 26 | Earlier mobile and desktop examples |
| Email | 4 | Locally rendered templates with fictional details |

The iPhone examples combine separate journeys. A change in player, date or venue can indicate a different example. The earlier previews include simulated data. A confirmation screen alone does not establish that a change was saved on a server.

## League workflows reviewed through December 30

| What changed | Where to see it |
| --- | --- |
| Matchmaking invites | Go from [the active search](index.html#shot-dec30-matchmaking) to [the friend’s invitation](index.html#shot-dec18-open-a-league-invitation). |
| League menu | Open [Crews](index.html#shot-dec30-crew-list) or [Friends](index.html#shot-dec30-friends-list) directly. |
| Crew and Open Play | [Invite the fourth player](index.html#crews), [host a session](index.html#crew-night), [see who checked in](index.html#shot-dec28-crew-here) and [return to the crew](index.html#shot-dec28-crew-updated). |
| Crew activity | [Open a weekly badge](index.html#shot-dec28-crew-one) or [see the latest win](index.html#shot-dec28-crew-highlights) in the private crew. |
| Open Play activity | [Follow an upset](index.html#open-play-highlights) from the live standings to the shared recap. |
| Rivals, crowns and badges | Open a [rivalry](index.html#rivals) to compare games with and against one player. See how a [court crown](index.html#crowns) is won and kept, and [choose badges](index.html#badges) to show by your name. |
| First visit and reminders | [Pick how to play](index.html#shot-dec20-first-visit) or [join a group at the court](index.html#shot-dec20-group-entry). [Try the player tours](index.html#learn), then follow a [reminder through the browser to Your times](index.html#resume). |
| City pages on the website | [Check if League is open near you](index.html#shot-dec23-city-finder), open [an area’s page](index.html#shot-dec23-city-page) and see its [tournaments](index.html#shot-dec23-city-tournaments). The venues come from the public directory. The tournaments are made up. |
| Finding a game | Check [active searches on Home](index.html#shot-dec20-main-home) or [add another search](index.html#shot-dec20-add-search). |
| Team doubles | Compare [each partner’s start times](index.html#teams) and [answer separate requests from one link](index.html#shot-dec20-partner-requests). The [invited player](index.html#team-link) can finish setup first. |
| Open Play before arrival | [Choose a date](index.html#open-play) and check the venue’s signup requirements. [Hosting](index.html#host-open-play) covers score reporting, start options, publishing, a reusable sign and a link change for one date. |
| Skill groups | [Move or swap players](index.html#open-play-skill-groups), [score within a group](index.html#open-play-group-scores) and [share the results](index.html#open-play-group-results). |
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
- Some screens play the app's own animation, recorded silently on the iPhone simulator and trimmed: [the crown landing](media/crown-8db32b7b2.mp4) (SHA-256 `7bf2dd11e9e0700a5a921579adce109c9101b5c511f338d4dc1dae2da148d092`), [Ranked #1](media/badge-first-742de9bdc.mp4) (`2be939387ed4d08835949749d7dc14c0c186c73eb819de1bd6c0c32f0da2a647`), [reaching #1](media/number-one-666a244d9.mp4) (`e9185fba8224eeed079e918082b11d96c69363e1ea1a24938728cb6672b35530`), [the badge row](media/badges-row-742de9bdc.mp4) (`474f313d0314a6b60635d8797ebfbb416beda489d5b9548760621f277daa8913`) and [King of the hill](media/badge-king-742de9bdc.mp4) (`f95ed9cbc1aabeb2a29017f9e5bb6be8ff4fe9bbd73111645ac4709d14125698`). The season slides play too: [matches](media/slide-matches-f07f57e98.mp4) (`25b2e21a3e7c2f1bebed7baaafd2af6d43fb7a23f76a471b7edce6247b68a257`), [months](media/slide-months-f07f57e98.mp4) (`3419e158e21630cac3896964070ec69066f68660c3a2460889b501d97dfecc27`), [weeks](media/slide-weeks-f07f57e98.mp4) (`b2bd37db6e834ba0a5407f657cbb5dc6f78218c51157649248034c8ae1b9c508`), [rank](media/slide-rank-f07f57e98.mp4) (`71eee1accf83dbe53c10ea95fe7bc5bc6821f0ccae20cb4995060c262a947fb8`), [closest](media/slide-closest-f07f57e98.mp4) (`1dec8a2dd0a74c88068df457e22d57ef445522f4c27c4994a0344ecdeac05ff1`), [people](media/slide-people-f07f57e98.mp4) (`016e0eff9efcdd82e40bbf85c2650111e1966c57c27ccf463c9a19d8e4c57f56`), [partner](media/slide-partner-f07f57e98.mp4) (`661e2375ca7b40e0fac1f16ce12d32fb18b1886b340c7aaa948a583e6f4f80ad`), [rival](media/slide-rival-f07f57e98.mp4) (`af346cc63cdfec635da8ab4dcfe19d05afad05a1b813b35b36cb2d6f5e940165`), [club](media/slide-club-f07f57e98.mp4) (`3a833e00ab78b726aabe0b59925d017653f2722701f4f04caacf529fd9d3930b`), [invited](media/slide-invited-f07f57e98.mp4) (`c18479c3d8f59185eab21e9bf41b1e9606af9e6ff996e307295231935038655a`), [badges](media/slide-badges-f07f57e98.mp4) (`bb0fe23586c649f122057670978fe14c87ce7afc633a72ea05ad4a69399baa98`), [place](media/slide-place-f07f57e98.mp4) (`ad49b931f6f1759084f1e55a73d15f2e2a2c26c6c1293f4ca98f78152ee49687`). The opening slide and the season card are shown as still pictures.
- [Play now with friends](index.html#play-now), [personal QR](index.html#my-code) and [invitation links](index.html#scanned) show League credit and the separate DUPR choices. The codes use sample values.
- [Availability](index.html#matching-times) shows quarter-hour starts, split ranges and an exception on Wednesday. [Reloading](index.html#times) includes a simulated conflict, failed reload and successful retry.
- [Review](index.html#scores) and [correction](index.html#fix-score) show partner changes, singles score columns, game counts and the status of unchanged results.
- [Player records](index.html#stats), [Your season](index.html#season-progress) and [recaps](index.html#recaps) distinguish game wins and losses from match totals. The [interactive example](index.html#try-season) calculates records and point differential from three fictional games. Its example ranks are supplied separately. It is outside the screenshot count.
- [Year in Review](year-in-review/) is an interactive 2027 preview. The fictional totals, phone interface, notification, email and share card run locally in the browser. The demo has no connection to an account or delivery provider. Its [Every game](year-in-review/#every-game) chapter draws made-up scores with the timing and layout rules of the app, from revision `10f976f0e4a46eb2ed20726bf9b51a7c77fa0366`.
- The separate [Year in Review gallery](year-in-review/screens/) shows 12 iOS 26.4 simulator screens and six browser renders of the email template. These December 19 captures come from local testing during development of the 2027 feature, with simulated dates, players and results. The banner was simulated and the postal address is a placeholder. The [gallery manifest](year-in-review/screens/captures.json) records the original and published file hashes. The main walkthrough count excludes this gallery.

The tour does not verify physical camera recognition, venue attendance, production matchmaking, saved account changes, delivery to a real phone or inbox, lock-screen updates or DUPR uploads. The browser and email examples use local responses or templates. No live invitation or email is required to view the tour.

## Files and older links

The [manifest](current-captures.json) lists each caption title, originating surface, capture time, source revision and hashes for the original, preview and full image. Run `node verify.mjs` to check the published files locally.

The [December 17 gallery](archive-20261217.html), its [manifest](archive-20261217-captures.json) and [capture notes](archive-20261217-evidence.md) remain available. Of the 357 December 17 screen links, 249 keep their identifiers, 80 lead to the corresponding current example and 28 open the earlier gallery. The earlier gallery includes the [tournament alert examples](archive-20261217.html#following).

## Original crews walkthrough, December 24

App revisions: b28605d5624a2a355e16f212d342ce429431f3e6, d1f10c8d2ca481b4addd1f0200d4dc8040323ae7, 9645e0b84abe36cf42bf5d9f883adb26b0dee22a, b46814bff70b47e2ce8a4fb98e99f8ff2674b748, e4d10e67325ce0936e57b32b1d3deb7dabcdb26c and 8d05cd69757e4c52afaa493e54d15da441bdc238.

The original crew screens came from an iPhone simulator with a local database and made-up players. Some were taken with a temporary local database fix for a badge bug that has since been fixed in the app. The original invite and Help pictures came from a local website build. The crew card, settings, crew chat and team chat pictures are from the evening of December 24 and revision `d1f10c8d2ca481b4addd1f0200d4dc8040323ae7`. The board, stats, badges and new crew pictures are from later that evening and revision `b28605d5624a2a355e16f212d342ce429431f3e6`.
