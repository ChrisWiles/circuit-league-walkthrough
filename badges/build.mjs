import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
const root = resolve(process.argv[2]);
const { build } = createRequire(root + "/package.json")("esbuild");
await build({
  stdin: {
    contents: readFileSync("badges/catalog.js", "utf8"),
    resolveDir: root + "/packages/shared/src",
  },
  // The two mobile animation maps import the shared barrel. Bundle just the
  // illustration exports they use so the gallery never loads the rest of the app.
  plugins: [{
    name: "gallery-illustrations",
    setup(builder) {
      builder.onResolve({ filter: /^@pb\/shared$/ }, () => ({
        path: "art", namespace: "gallery",
      }));
      builder.onLoad({ filter: /^art$/, namespace: "gallery" }, () => ({
        resolveDir: root + "/packages/shared/src/illustrations",
        contents: [
          'export * as badgeScene from "./badge-backdrop";',
          'export * as badgeMoves from "./badge-motion";',
          'export { doubleCrownMotion, doubleCrownBackdrop } from "./league-highlight-medal";',
        ].join("\n"),
      }));
    },
  }],
  bundle: true,
  format: "iife",
  globalName: "CircuitCatalog",
  minify: true,
  outfile: "badges/catalog.min.js",
});
