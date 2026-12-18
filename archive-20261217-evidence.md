# Circuit League iPhone and web captures

[See your saved week](https://chriswiles.github.io/circuit-league-walkthrough/archive-20261217.html#your-times) shows three iPhone views of the [seven-day chart](https://github.com/ChrisWiles/Pickleball-Tournaments/pull/844). We switched weeks and tapped dates in the native component with a sample schedule and a preview header. These captures show how to read saved times. They do not verify a signed-in save.

[Try Your season](https://chriswiles.github.io/circuit-league-walkthrough/archive-20261217.html#try-season) walks through Alex’s three games, player lists, point differential and leaderboard. This interactive example uses fictional data and illustrates [the season update](https://github.com/ChrisWiles/Pickleball-Tournaments/pull/843). It is separate from the simulator capture count. Earlier screenshots retain their original revisions.

The walkthrough covers 357 screens across 45 chapters. The local iPhone 17 Pro simulators ran iOS 26.4 in Dark appearance with Default text. Each chapter follows fictional players. Separate match and season examples let the tour show both sides of an invitation, score review or cancellation.

## League follow bells

Ten [iPhone screens](archive-20261217.html#league-follow) follow Jordan from a match to the Friends list. After canceling and reopening the first explanation, Jordan followed Alex, then Ben with one tap. The local standings use two fictional confirmed results. Following Cal from stats updated the leaderboard. After unfollowing Ben and restarting the app, Jordan could follow him again without repeating the explanation.

The captures use local edits based on `e07596289`. Tests separately cover a failed request and retry. The [previous gallery](archive-before-follow-bells.html#following) retains the earlier controls. These checks cover the interface and saved follows. They do not verify push delivery.

## Private courts and rotating doubles

Seven [Garden Court screens](archive-20261217.html#rotations) show Jordan hosting, switching between rotating and fixed teams, and starting a nine-game match without DUPR. The simulator used an isolated database and local app changes before the branch was rebased. The extension to twelve games was checked in the database. The screenshots stop at game one.

[Earlier invitations](archive-20261217.html#challenges) can still be answered. Some older screens show retired Challenge buttons. See the [previous walkthrough](archive-before-rematches.html#challenges) for the original composer.

The app has five main destinations. Home brings together a player’s current tournament and League activity. Tournaments supports discovery, League opens Circuit League, Organize contains tournament tools, and Profile holds account settings. The match report and chat use the bottom of the screen for score submission and message entry.

## Quarter-hour matching

Three reviewed iPhone views and one Chrome view show the [start pickers and overlap example](archive-20261217.html#shot-dec15-first-start-league). Local previews mounted the app calendar and web page with a fictional week. The iPhone preview exercised wheel selection and Done. These screenshots demonstrate controls and the review summary only. They do not establish a server save, a booking or production availability. Older schedule examples are marked in the gallery. The current picker offers nine starts from 7 through 9 AM.

## December 15 · Start times, one match QR and Play again

This update adds 52 reviewed iPhone captures from [app PR #534](https://github.com/ChrisWiles/Pickleball-Tournaments/pull/534). That edition included 341 iPhone screens and 12 web or email views. The [previous edition](archive-before-calendar.html) preserves the 36 replaced screens. Bookmarks to those images still open them.

- [Jordan’s split schedule](archive-20261217.html#matching-times) showed two sets of half-hour starts on Monday, Tuesday, Thursday and Friday. Wednesday keeps only the evening. That older saved week contained 45 possible starts across nine ranges. [Jamie’s Thursday](archive-20261217.html#find-game) has exactly one start and an explicit review before starting searches.
- [Taylor’s setup](archive-20261217.html#shot-dec15-setup-repeat-league) repeats both ranges on weekdays. The confirmation shows the saved hours before Taylor opens the optional dropdown. The screen after answering shows both searches running.
- [One host QR](archive-20261217.html#shot-dec15-qr-league) was decoded from the unmodified simulator image. Three separate local accounts joined with the same code. The full roster hid the QR. We started a rotating match. No physical camera or live code is involved in this tour.
- [Play again](archive-20261217.html#play-again) opened an existing four-person chat after a different completed rotation. We verified that opening it created no message, challenge or booking.
- [Jamie’s challenge](archive-20261217.html#challenges) went to Sam on a second simulator. Accepting opened a match immediately. Alex’s separate draft shows an unlisted court and the choice to discard before sending. The [earlier invitations](archive-20261217.html#existing-invitations) are examples of replies still available for previously sent requests.
- [Friends](archive-20261217.html#shot-dec15-city-league) shows the number of players in Austin. A count below three stays grouped. Venue milestones remain on the court page.

The per-image manifest records 20 frames from the first working revision and 18 from the next, both based on `d781b5c13` with separate source patch hashes. Eleven frames use `5adce19be` and three use `33086b340`. We inspected each capture and verified its original and published checksums. These are local simulator journeys, separate from the app’s five-screen automated help capture. They establish no physical attendance, production booking, message delivery or DUPR submission.

## December 15 · Public profiles, match history and single results

[My matches](archive-20261217.html#timeline) · [Profiles and history](archive-20261217.html#sharing) · [One pending or final match](archive-20261217.html#share-match)

We reviewed 21 captures from the same local League example, 17 on the iPhone simulator and four in signed-out Chrome. The app checkout was based on `354ec1108` with working changes. The [manifest](archive-20261217-captures.json) records the SHA-256 of the source patch (`38ad057af`), each original PNG and the corresponding WebP. We captured these screens interactively with a dedicated local fixture, reviewed each image and imported it with the capture kit’s review model and the gallery importer.

Alex Ellis, Jamie Brooks, Riley Singh and Taylor Reed played a fictional rotation at Lakeside Courts. The earlier singles scores, provisional standings, badges and a 6 PM booking were prepared locally. An authenticated test client submitted the three scores. Alex followed Jamie in the app while the report was pending. We opened **Share match** from the match menu and checked the copied address. We also opened the three-dot menus on My matches, a roster row, player stats and a signed-out profile. Jamie’s history shows Game 2 as 11–9 and Alex’s shows it as 9–11.

We kept the profile, history and [match](archive-20261217.html#shot-dec15-public-pending) open in three signed-out browser contexts at 390 × 844 with the built web app and local services. Jamie’s separate authenticated client confirmed the report. All three pages updated at the original addresses after 60 seconds without a reload. The [final result](archive-20261217.html#shot-dec15-public-final) shows each winning pair first. Alex’s record moved from 5 wins and 1 loss in 2 matches to 7 wins and 2 losses in 3 matches. The web profile is a full-page capture. The public links omit the booking, venue, start time, photo and chat.

The app showed Alex’s win once the score counted. Its three-dot menu opened the same sharing options as a final match. The separate image can show the player’s name and location. We opened and dismissed the iPhone share sheet without sending anything. This is a local preview. It does not establish a hosted app release, an external message or delivery to DUPR.

## December 15 · Earlier schedule, QR choices and challenge draft

The 15 new iPhone screens came from a clean checkout at `8963e5108`. The League changes landed in [app PR #519](https://github.com/ChrisWiles/Pickleball-Tournaments/pull/519). The captures use the same local player and Default app text with the standard iOS text size.

- [Available starts](archive-20261217.html#weekly-pattern) compares the remaining Tuesday start at 8:30 PM with the saved 6–8:30 PM range. Jordan opened Wednesday, selected 9 and 9:30 PM as extra Tuesday starts, then cleared the selection without saving. The local fixture retains its earlier search category labels. The separate suggested-times service was unavailable, so this sequence covers saved hours and the picker only.
- [Earlier host or join screen](archive-before-calendar.html#shot-dec15-host-or-join) shows the chosen Austin venue, Keep current and both camera prompts. The simulator shows a black camera background. No personal QR was published and no code was scanned.
- [Earlier challenge draft](archive-before-calendar.html#challenges) shows a draft at Urban Pickleball Club. Keep editing preserved Wednesday at 6 PM. Jordan discarded the draft and returned to an empty list. No invitation was shared.

Some of Alex’s screens captured earlier the same day show the previous controls. The gallery marks those versions **Earlier build**. Existing links still open their original images.

## December 15 · League player journeys

[League home](archive-20261217.html#home) · [Find a game](archive-20261217.html#find-game) · [Play now with friends](archive-20261217.html#play-now) · [Score a rotation](archive-20261217.html#rotation-scores) · [My matches](archive-20261217.html#timeline) · [Club and Friends standings](archive-20261217.html#live-standings)

The earlier Apex rotation and standings use Alex Player, Ben, Cal and Dan. Ben confirmed the games. We checked scores of 11–8, 9–11 and 11–6 against the standings. Alex went 2–1 with a six-point lead across 56 points (+10.7%). The Lakeside Courts chapters above use a separate group and the same score sequence.

In the previous edition, 16 of the 20 captures from `2a0ddf65d` remained in the gallery. The new Lakeside Courts sequence replaced four of those captures and the three earlier Follow screens from `56d3547b6`. Their named links now open the corresponding updated screens. The original image files remain in the repository.

[Join from a message](archive-20261217.html#scanned) combines two runs with Lee’s invitation. Pat opened the local verification email in a separate browser context, signed in and reopened the invitation. Jules used the same account across web and iPhone, quit during Quick sign-up, reopened Circuit and finished joining. The host’s roster included Jules once. The web pages used a configured App Store link. We did not test installation, public email delivery, physical QR recognition, Android, push delivery or live DUPR.

The [December 14 gallery](archive-before-player-journeys.html) preserves the previous layout and controls. Links to all 17 superseded screenshots still open the original frames. Earlier examples in the main gallery are marked **Earlier build**.

## December 14 · Playing with friends

[Host a match](archive-20261217.html#scan) · [Join from a message](archive-20261217.html#scanned) · [Record games](archive-20261217.html#record-games)

The host, direct app join and scoring examples come from the December 14 capture with local changes on `f5870b46a`. The [December 14 gallery](archive-before-player-journeys.html#scanned) preserves Taylor’s earlier browser and Quick sign-up sequence.

In the scoring run Alex sent one game, then three, then six. The database held ten pending results across three lineups. Starting another match opened a new plan at Practice Courts. No opponent confirmed these sample scores. The local fixture sweep left no users, plans or matches.

## What the captures show

- The venue map in setup uses Google Maps on the locally installed iOS development client. [Choosing a court on the map](./#shot-dec14-join-map)

- Alex saves four Sunday start times in Tokyo, 7, 7:30, 8 and 8:30 AM. A match starting at 8:30 can finish later. Plan to stay about an hour after the start for 3 games, up to 2 hours for longer matches. [Choosing start times](./#shot-nov10-times-wip-picked)
- Alex reports three rotating doubles games. Ben’s review screen shows the results from his side, followed by the confirmed match. [Reviewing a score](./#shot-nov10-faa-rotating-review)
- Some examples start from prepared standings, awards or provider records. The archived Scan to play screens add scanned players through the same host calls the camera makes, because the simulator has no camera. Camera recognition, provider delivery and physical attendance require separate verification.

The settings and venues examples use a local service failure. After service was restored, Try again reopened each screen. The recap, conduct, chat and match examples use unavailable links opened in the signed-in app. [Errors and unavailable links](./#recovery)

## Image provenance

The first chapter adds 14 reviewed iOS Simulator screens from the December 11 local build based on `c2bf15804`. The manifest records working changes for these frames. Alex joined on a local stack. Two active searches produced one booking. The fixture moved the match into the reporting window. Alex submitted three games from the simulator and the other account confirmed through an authenticated test client. The images show a development preview. The store build may differ.

### December 11 refresh

181 screens were recaptured in the iOS development client based on `2eb11ecfa` with local changes. The capture run used the original walkthrough’s fictional scenarios on an isolated local database with current migrations. Test dates were moved forward for time-sensitive examples. Each screen was reviewed against its caption. These examples combine separate sessions in a development build. The App Store version may differ.

The six recovery screens use the December 11 build based on `04efb610f` with local changes. Pat represents separate fictional accounts.

### December 13 emails and invite page

Four screens in Growing your local League show the early-area emails and the web invite page, from `f95db8176` on main. The emails were rendered from the `process-outbox` templates with fictional data and photographed in a 402-point phone-width browser in dark mode; they show what the template produces, not a delivered email or a particular mail app. The invite page was opened signed out in Chromium emulating an iPhone against a local stack with a fictional League member. Sending times (9 AM local) and the once-ever rules come from the database tests, not from these images.

### December 13 Open doubles, DUPR offer and leaderboard filters

Eight screens come from the iPhone app on `908ee7994` (main), with no local code changes, on the Circuit Guide Audit simulator in Dark appearance with Default text. Six are new and two replace the earlier League settings How you play and Add a format screens. They show the Open chip for rotating doubles in setup and League settings, the one-week DUPR offer in Needs you with its sheet, the notice after Yes, this week and the search setting it changes, the leaderboard filters with Singles, Doubles and Team doubles, and the empty Open doubles board. To show the DUPR offer, the fictional player's search was set locally to Don't send to DUPR with its start time moved back past a day. The images do not show Monday's reset; that rule comes from the database tests.

### December 14 Scan to play as one screen

Fourteen screens were captured from the iPhone app on `70cb2e042` (main, PR 442), with no local code changes, on the Circuit Guide Audit simulator in Dark appearance with Default text. Scan to play is now one screen for everyone: your QR code, a host line, the nearest venue and Scan players. Whoever scans first hosts, the match plan follows the headcount (two players singles, four doubles), and the host must choose Send to DUPR or Don't send to DUPR before Start. Riley hosts Quinn, Blake and Harper at Urban Pickleball Club; a separate cancelled plan is seen by Pat. The simulator location was set 0.2 mi from the venue. Scans were entered with each player's real local code through `create_league_scan_session` and `add_league_scan_player`, the calls the camera makes, so camera recognition was not exercised. The players were marked DUPR-linked in the local database for these captures and restored afterwards. Ten earlier Scan screens (the create-a-plan form, the four-place roster, the old guest review and start, My QR, and the old added and cancelled guest screens) were retired; their named links open the [archived gallery](archive-before-one-screen-scan.html).

Nine of those fourteen were recaptured the same day on `59ca6f5a8` (main, PR 443), the same way: both scanner cameras, now with Close and the flashlight visible, and seven Match plan screens, now with the host listed first, a three-player plan reading Doubles, one DUPR line for guests, and no skill-gap notice on a cancelled plan. Five still show `70cb2e042`: the QR, host line, venue change, started match and guest added screens, which PR 443 did not change. PR 443 also refuses a host's first scan when the host has another booked match; that refusal was checked through `create_league_scan_session` and is described under Scan players, not pictured.

### December 14 match start times

We replaced 41 screens using app commit `322bbcbd0` on main, including PR 438. The installed iPhone 17 Pro development client ran the unmodified app on iOS 26.4 in Dark appearance with Default text. The capture runner reported local stack configuration drift, so we used manual simulator controls, visually reviewed each replacement and recorded acceptance and both image hashes in the manifest.

Separate fictional accounts on an isolated local stack demonstrate recurring starts, a single 8 AM start for one week, a 6 PM suggestion and partners sharing just one start. The search history, inactivity pause and one-week suggestion were prepared locally. The matcher produced the singles booking and the team offer. The first refresh did not exercise the Sunday setup rollover.

### December 14 wording and phone buttons

We replaced 30 screens after the wording changes in `f82557301` (PR 452). These include 26 iPhone screens and three local email previews from that revision. The invite page uses `dddab81fb` (PR 453), which also makes the League download and open buttons fill the phone column. The later web-only change leaves the iPhone and email sources unchanged. We reviewed each replacement before accepting it.

The simulator used the same Dark and Default profile and manual capture process. The one-week DUPR choice used a fictional linked profile and prepared local settings. Chromium rendered the email templates and a phone-sized invite page with fictional preview data. No emails were sent or store installs attempted.

A mobile setup test checked Sunday at 11:59 PM and Monday at midnight in Chicago. With only a Tuesday 8 AM start saved, setup showed and confirmed the same week and revision on both sides of midnight. The test used a controlled clock and week responses. It did not run a live server through midnight.

### December 14 button review

We reviewed all 282 screens and replaced 14 using the source in `deab4f867` (PR 454). Twelve iPhone captures show the current welcome screen, match searches, team invitation, suggested starts and day picker. Selected starts have checkmarks, while Save times stays filled. Update times leaves space for the menu when a search is active. Two local email previews show the full-width Invite friends and Start matchmaking buttons.

We used the same manual simulator process, fictional data and Dark appearance with Default text. Each replacement was visually reviewed. The email previews used Chromium at phone width. Email clients without responsive styling may display compact links. No messages were sent.

### Earlier examples

52 screens retain their earlier captures. The [per-image manifest](archive-20261217-captures.json) records the source revision, actor, stage, and original and published image hashes for each example.

- 17 from `8498cbace`
- 29 from `b9ce43848`
- 3 from `1fc33ae8c`
- 3 from `2d0fd6f76`

[Original gallery](archive-20261110.html) · [Earlier draft](archive-20261110-draft.html) · [Previous progress gallery](archive-20261110-progress.html)

## Follow a player (December 12)

Nine Follow screens were captured on December 12 from the Circuit app at its local revision, on the same iPhone 17 Pro simulator profile (iOS 26.4, Dark, Default text). The spectator screens follow Harper Adams in Summer Slam and Emily Larson's live match in the Texas State Championship; the count screens show Jordan with two League followers. Follower counts were seeded locally. Push delivery and the signed-out (one-tournament) follow were not captured. The League Followers list screen was retired because the app now shows only a follower count; its named link opens the earlier gallery.
