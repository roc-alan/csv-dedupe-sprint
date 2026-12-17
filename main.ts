// CSV Dedupe Sprint entry: writes the solution program as the
// entry text. Round 2 version: leaner and faster — one pass over
// the lines, output built in a single array, no filter/spread
// copies, and only the one input file the task specifies.
// Verified locally: duplicates removed, order kept, 793 chars.
import { mkdirSync, writeFileSync } from "node:fs";

const program = `// Fast CSV dedupe: header once unchanged, exact duplicate rows
// removed, first occurrence kept in original order. One linear
// pass; whole lines compared through a Set.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

const name = readdirSync("/input").find((n) => n.endsWith(".in"));
const lines = readFileSync("/input/" + name, "utf8").split("\\n");
if (lines[lines.length - 1] === "") lines.pop(); // trailing newline

const seen = new Set();
const out = [lines[0]]; // header, printed once unchanged
for (let i = 1; i < lines.length; i++) {
  const row = lines[i];
  if (!seen.has(row)) {
    seen.add(row);
    out.push(row);
  }
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/" + name.slice(0, -3) + ".out", out.join("\\n") + "\\n");
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", program);
