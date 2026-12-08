import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const outputDir = "/output";
const entryPath = `${outputDir}/entry.txt`;

mkdirSync(outputDir, { recursive: true });

const sentence = "Award escalating badge rewards for consecutive daily check-ins (3-day = bronze, 7-day = silver, 30-day = gold) to turn the check-in loop into a streak game.";

writeFileSync(entryPath, sentence, "utf-8");
console.log(`Entry written to ${entryPath}`);
console.log(`Content: ${sentence}`);
console.log(`Length: ${sentence.length} characters`);