// Bitcoin Price Tomorrow: One Number, One Reason — make.fun entry.
// Writes the price call (one specific price + one sentence of reasoning)
// to /output/entry.txt.
// Target: Binance BTC/USDT daily close at 00:00 UTC on 7 Dec 2026
// (the close of 6 Dec). Context at build time (5 Dec ~16:10 UTC):
// BTC ~$42,241, day open $51,277, day low $40,832.87, prior close $45,500.
import { mkdirSync, writeFileSync } from "node:fs";

const FORECAST =
  "Bitcoin prints $44,317 at the 6 Dec close. The $40,833 wick flushed late longs while spot absorbed $115B of volume, so the bounce stalls under the $45,500 prior close where trapped sellers wait; if $40,800 breaks, the call is wrong, not early.";

if (!FORECAST || FORECAST.length > 280) {
  throw new Error("forecast must be non-empty and at most 280 characters");
}
const priceMatch = FORECAST.match(/\$\d[\d,]*/);
if (!priceMatch) {
  throw new Error("forecast must contain one specific $ price");
}
console.log(`price call: ${priceMatch[0]}`);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, FORECAST + "\n", "utf8");
console.log(`wrote ${FORECAST.length} chars to ${outDir}/entry.txt`);
