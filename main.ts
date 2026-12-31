// Count CSV fields per line, honoring quoted commas and doubled quotes.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name, "utf8");
const lines = text.split("\n");
if (lines.length && lines[lines.length - 1] === "") lines.pop();

function fieldCount(line: string): number {
  let fields = 1;
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') {
      if (inQuotes && line[i + 1] === '"') i++;
      else inQuotes = !inQuotes;
    } else if (c === "," && !inQuotes) fields++;
  }
  return fields;
}

const out = lines.map(fieldCount).join("\n") + (lines.length ? "\n" : "");
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), out);
