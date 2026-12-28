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
  bundle: true,
  format: "iife",
  globalName: "CircuitCatalog",
  minify: true,
  outfile: "badges/catalog.min.js",
});
