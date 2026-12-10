// One-line BTC close call for tomorrow, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "BTC closes tomorrow at $50,850: reclaiming $50,000 triggers short covering while steady spot-ETF bids absorb every dip toward $49,000.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n");
