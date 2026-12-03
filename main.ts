// The Apology After the Wrong Fix — make.fun entry.
// Writes one apology line to /output/entry.txt.
// Deterministic: no clock, no randomness, no network, stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry — I fixed the checkout bug, or so I told you after rewriting the login page three times. The real bug was the payment button, and Mrs. Okafor has been charged twice since Tuesday.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
