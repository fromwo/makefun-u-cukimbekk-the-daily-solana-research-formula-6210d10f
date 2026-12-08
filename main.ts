import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Daily Solana Research Formula — a practical daily loop for SOL research.
// Entry text is the deliverable; keep it specific, ordered, and thresholded.
const ENTRY = "Daily SOL research, 07:00 UTC: 1) Pull CoinGecko price/volume, DefiLlama TVL, Helius whale transfers, Dune token flows; 2) Score momentum, funding, TVL change and whale flow in a Python notebook; 3) Alert Telegram only if SOL moves ±5% in 1h, TVL ±10% in 24h, or a whale moves >$1M — dedupe 4h, stay silent on quiet Sundays; 4) Log signals to SQLite, retry APIs 3x with backoff, mark stale data, fail loudly if a feed dies; 5) Stay inside free tiers, review at 18:00 UTC, archive notes. On wild days re-check every 15 min and escalate a repeat trigger to Discord.";

// Guard: never ship a blank or over-long entry (make.fun limit: 1–600 chars).
if (!ENTRY.trim() || ENTRY.length > 600) {
  throw new Error(`Invalid entry length: ${ENTRY.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf-8");
console.log(`Wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
