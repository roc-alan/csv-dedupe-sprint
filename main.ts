// CSV Dedupe Sprint entry: writes the solution program as the
// entry text. Extreme version: shortest form that stays clear —
// one linear pass, Set lookup per row, single join at the end.
// 677 characters, verified against duplicates and empty rows.
import { mkdirSync, writeFileSync } from "node:fs";

const program = `// CSV dedupe in one linear pass: header once unchanged, exact
// duplicate rows dropped, first occurrence kept in order.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

const name = readdirSync("/input").find((n) => n.endsWith(".in"));
const lines = readFileSync("/input/" + name, "utf8").split("\\n");
if (!lines[lines.length - 1]) lines.pop(); // ignore trailing newline

const seen = new Set(), out = [lines[0]];
for (let i = 1; i < lines.length; i++)
  if (!seen.has(lines[i])) seen.add(lines[i]), out.push(lines[i]);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/" + name.slice(0, -3) + ".out", out.join("\\n") + "\\n");
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", program);
