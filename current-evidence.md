# Circuit League iPhone captures

The walkthrough covers 282 screens across 30 chapters. The local iPhone 17 Pro simulators ran iOS 26.4 in Dark appearance with Default text. Each chapter follows fictional players. Separate match and season examples let the tour show both sides of an invitation, score review or cancellation.

The app has five main destinations. Home brings together a player’s current tournament and League activity. Tournaments supports discovery, League opens Circuit League, Organize contains tournament tools, and Profile holds account settings. The match report and chat use the bottom of the screen for score submission and message entry.

## What the captures show

- The venue map uses Apple MapKit on the locally installed iOS development client. [Choosing a court on the map](./#shot-nov10-join-map)

- Alex saves four consecutive half-hour slots on Sunday, December 13, from 7 to 9 AM in Tokyo. The same hours appear the following Sunday. [Choosing hours](./#shot-nov10-times-wip-picked)
- Alex reports three rotating doubles games. Ben’s review screen shows the results from his side, followed by the confirmed match. [Reviewing a score](./#shot-nov10-faa-rotating-review)
- Some examples start from prepared standings, awards or provider records. The Scan to play screens add scanned players through the same host calls the camera makes, because the simulator has no camera. Camera recognition, provider delivery and physical attendance require separate verification.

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

### Earlier examples

58 screens retain their earlier captures. The [per-image manifest](current-captures.json) records the source revision, actor, stage, and original and published image hashes for each example.

- 18 from `8498cbace`
- 34 from `b9ce43848`
- 3 from `1fc33ae8c`
- 3 from `2d0fd6f76`

[Original gallery](archive-20261110.html) · [Earlier draft](archive-20261110-draft.html) · [Previous progress gallery](archive-20261110-progress.html)

## Follow a player (December 12)

Nine Follow screens were captured on December 12 from the Circuit app at its local revision, on the same iPhone 17 Pro simulator profile (iOS 26.4, Dark, Default text). The spectator screens follow Harper Adams in Summer Slam and Emily Larson's live match in the Texas State Championship; the count screens show Jordan with two League followers. Follower counts were seeded locally. Push delivery and the signed-out (one-tournament) follow were not captured. The League Followers list screen was retired because the app now shows only a follower count; its named link opens the earlier gallery.
