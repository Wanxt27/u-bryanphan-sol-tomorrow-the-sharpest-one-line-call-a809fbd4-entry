import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, one exact SOL/USD call for tomorrow (10 Dec 2026)
// plus the single catalyst behind it. 122 characters, inside the 1-160 gate.
// Level $60.10 is about 4% below the SOL spot of $62.57-62.60 at build time
// (9 Dec 22:26 WIB), a fade of a bounce that ran up from a $52.10 low.
// Catalyst: US spot Solana funds lost $134.8M from 26 Oct to 7 Dec, six
// straight weeks of outflows, capping the bounce below $63.
const SENTENCE =
  "SOL $60.10 by tomorrow (10 Dec) as six straight weeks of US fund outflows ($134.8M since 26 Oct) cap the bounce below $63.";

const MAX_CHARS = 160;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const outFile = join(outDir, "entry.txt");

  // Gate checks on the sentence itself, before anything is written.
  if (SENTENCE.length < 1 || SENTENCE.length > MAX_CHARS) {
    fail(`sentence is ${SENTENCE.length} chars, outside the 1-${MAX_CHARS} gate`);
  }
  if (SENTENCE.trim().length === 0) {
    fail("sentence is only whitespace");
  }
  if (SENTENCE.includes("\n")) {
    fail("sentence must be a single line");
  }
  // A complete call needs all three parts: an exact level, the day, and
  // the catalyst. Check each is present before anything is written.
  for (const [part, label] of [
    ["$", "price level"],
    ["tomorrow (10 Dec)", "day"],
    ["outflows", "catalyst"],
  ] as const) {
    if (!SENTENCE.includes(part)) {
      fail(`sentence is missing its ${label} (${part})`);
    }
  }

  const payload = SENTENCE + "\n";

  mkdirSync(outDir, { recursive: true });

  // Remove only a previous entry.txt, never the output directory itself.
  if (existsSync(outFile)) {
    rmSync(outFile);
  }

  writeFileSync(outFile, payload, "utf8");

  // Verify the written bytes by reading them back, comparing raw bytes
  // so a UTF-8 encoding slip is caught too.
  const written = readFileSync(outFile);
  if (!written.equals(Buffer.from(payload, "utf8"))) {
    fail("read-back mismatch: entry.txt does not hold the intended sentence");
  }
  const text = written.toString("utf8");
  if (!text.endsWith("\n") || text.endsWith("\n\n")) {
    fail("entry.txt must end with exactly one trailing newline");
  }

  console.log(`wrote ${outFile} (${SENTENCE.length} chars, 1 sentence)`);
}

main();
