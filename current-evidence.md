# Circuit League iPhone captures

The walkthrough covers 259 screens across 30 chapters. The local iPhone 17 Pro simulators ran iOS 26.4 in Dark appearance with Default text. Each chapter follows fictional players. Separate match and season examples let the tour show both sides of an invitation, score review or cancellation.

The app has five main destinations. Home brings together a player’s current tournament and League activity. Tournaments supports discovery, League opens Circuit League, Organize contains tournament tools, and Profile holds account settings. The match report and chat use the bottom of the screen for score submission and message entry.

## What the captures show

- The venue map uses Apple MapKit on the locally installed iOS development client. [Choosing a court on the map](./#shot-nov10-join-map)

- Alex saves four consecutive half-hour slots on Sunday, December 6, from 7 to 9 AM in Tokyo. The same hours appear the following Sunday. [Choosing hours](./#shot-nov10-times-wip-picked)
- Alex reports three rotating doubles games. Ben’s review screen shows the results from his side, followed by the confirmed match. [Reviewing a score](./#shot-nov10-faa-rotating-review)
- Some examples start from prepared standings, awards or provider records. The local Scan journey uses a fixture to enter the other player’s code. Camera recognition, provider delivery and physical attendance require separate verification.

The settings and venues examples use a local service failure. After service was restored, Try again reopened each screen. The recap, conduct, chat and match examples use unavailable links opened in the signed-in app. [Errors and unavailable links](./#recovery)

## Image provenance

The first chapter adds 14 reviewed iOS Simulator screens from the December 11 local build based on `c2bf15804`. The manifest records working changes for these frames. Alex joined on a local stack. Two active searches produced one booking. The fixture moved the match into the reporting window. Alex submitted three games from the simulator and the other account confirmed through an authenticated test client. The images show a development preview. The store build may differ.

### Earlier chapters

The per-image record gives the capture stage, actor and original PNG and published WebP hashes. The six recovery screens were captured on December 11 in the local iOS development client based on `04efb610f` with working changes. Pat represents separate local test accounts. The archive option appears for a member who can access recaps. The other 239 screenshots retain their earlier capture records. [Per-image manifest](current-captures.json)

- 18 captures added on December 5 use app commit `8498cbace5` with no local patch. They cover the signed-out welcome, venue widening, Now and Let's find a time challenges, confirming a suggested time, waiting on another player, a next-week booking, the lighting notice, suggesting a venue and the group-chat invite.
- 172 captures use app commit `b9ce438486` and local source patch `4b2e03d723da`.
- 41 captures use app commit `1fc33ae8c0` and local source patch `15990806730d`.
- 4 captures use app commit `1fc33ae8c0` and local source patch `9eb76545043b`.
- 1 capture uses app commit `1fc33ae8c0` and local source patch `7ac89259ad61`.
- 1 capture uses app commit `1fc33ae8c0` and local source patch `b98d6f11f082`.

[Original gallery](archive-20261110.html) · [Earlier draft](archive-20261110-draft.html) · [Previous progress gallery](archive-20261110-progress.html)
