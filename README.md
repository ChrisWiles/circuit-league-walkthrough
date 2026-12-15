# Circuit League walkthrough

[Open the tour](https://chriswiles.github.io/circuit-league-walkthrough/).

See how to [share a League player’s profile or match history](https://chriswiles.github.io/circuit-league-walkthrough/#sharing) and [share one pending or final match](https://chriswiles.github.io/circuit-league-walkthrough/#share-match). Follow the same public link from [Pending confirmation](https://chriswiles.github.io/circuit-league-walkthrough/#shot-dec15-public-pending) to [Final](https://chriswiles.github.io/circuit-league-walkthrough/#shot-dec15-public-final).

Start with [tonight’s available starts](https://chriswiles.github.io/circuit-league-walkthrough/#matching-times), [whose QR to scan](https://chriswiles.github.io/circuit-league-walkthrough/#shot-dec15-host-or-join) or [an unsent challenge](https://chriswiles.github.io/circuit-league-walkthrough/#shot-dec15-keep-editing).

See also [joining by link](https://chriswiles.github.io/circuit-league-walkthrough/#scanned), [public match history](https://chriswiles.github.io/circuit-league-walkthrough/#shot-dec15-public-history) or [game records](https://chriswiles.github.io/circuit-league-walkthrough/#live-standings). The tour includes 337 screenshots across 39 chapters, with 325 iPhone app screens and 12 browser or email frames. Each image records its app revision. The manifest identifies local changes on refreshed frames and includes patch fingerprints where available. See [capture evidence](current-evidence.md) and [the per-image manifest](current-captures.json) for current counts and limits.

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
