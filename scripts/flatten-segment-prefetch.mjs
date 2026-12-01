// Post-build fix for the static export (runs automatically via the "postbuild" npm script).
//
// Next.js writes client-side prefetch segment files nested, e.g.
//   out/products/__next.products/__PAGE__.txt
// but the router requests them with a flat, dot-joined name:
//   /products/__next.products.__PAGE__.txt
// On a static host (GitHub Pages) the request 404s. This copies each nested
// segment file to the flat name next to it. Originals are kept.
import { copyFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = "out";
let copied = 0;

function filesUnder(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? filesUnder(p) : [p];
  });
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    if (name.startsWith("__next.")) {
      for (const file of filesUnder(p)) {
        const flat = join(dir, `${name}.${relative(p, file).split(sep).join(".")}`);
        if (!existsSync(flat)) {
          copyFileSync(file, flat);
          copied += 1;
        }
      }
    } else {
      walk(p);
    }
  }
}

if (existsSync(OUT)) {
  walk(OUT);
  console.log(`flatten-segment-prefetch: ${copied} segment file(s) copied`);
}
