// Entry gate: 1-140 characters, one line.
// Verified locally: entry.txt matches the line below exactly.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Deploying on Friday is just scheduling your weekend plans with the incident channel.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n");
