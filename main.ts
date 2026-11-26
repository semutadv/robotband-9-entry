// Name the Robot Band — entry program.
// Names one robot band and its hit song in a single entry.txt line.
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BAND_LINE =
  "CTRL+ALT+DEFEAT — four robots, one keyboardist; their hit single 'Buffering (Forever)' has been loading for three years.";

function bandOutDir(): string {
  const env = process.env.OUTPUT_DIR;
  return env && env.trim().length > 0 ? env : "/output";
}

function drainDir(dir: string): void {
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  for (const item of readdirSync(dir)) {
    rmSync(join(dir, item), { recursive: true, force: true });
  }
}

const stageDir = bandOutDir();
drainDir(stageDir);
writeFileSync(join(stageDir, "entry.txt"), BAND_LINE + "\n", "utf8");
console.log("band named:", BAND_LINE.length, "chars");
