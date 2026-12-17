// CSV Dedupe Sprint entry: writes the solution program as the
// entry text. The solution prints the header once and removes
// exact duplicate rows, keeping first occurrences in order.
import { mkdirSync, writeFileSync } from "node:fs";

const program = `// CSV dedupe: header once unchanged, exact duplicate rows
// removed, first occurrence kept in original order.
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

for (const name of readdirSync(inDir)) {
  if (!name.endsWith(".in")) continue;
  const lines = readFileSync(inDir + "/" + name, "utf8").split("\\n");
  if (lines[lines.length - 1] === "") lines.pop(); // trailing newline
  if (lines.length === 0) {
    writeFileSync(outDir + "/" + name.slice(0, -3) + ".out", "");
    continue;
  }
  const [header, ...rows] = lines;
  const seen = new Set(); // whole-line comparison, one linear pass
  const kept = rows.filter((row) => !seen.has(row) && seen.add(row));
  writeFileSync(outDir + "/" + name.slice(0, -3) + ".out",
    [header, ...kept].join("\\n") + "\\n");
}
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", program);
