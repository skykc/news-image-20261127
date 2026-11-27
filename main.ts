// news-image-20261127
// Copies the rendered front page (entry.png) to /output/entry.png.
// Paths resolve from this script's own directory, never from the cwd.
// The copied file is validated: it must be a PNG of 1024x1024.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const source = join(scriptDir, "entry.png");
const targetDir = "/output";
const target = join(targetDir, "entry.png");

// Validate the source before copying: PNG signature + 1024x1024 IHDR.
const head = readFileSync(source);
const PNG_SIG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!head.subarray(0, 8).equals(PNG_SIG)) {
  throw new Error("entry.png is not a PNG file");
}
const width = head.readUInt32BE(16);
const height = head.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png must be 1024x1024, got ${width}x${height}`);
}

mkdirSync(targetDir, { recursive: true });
copyFileSync(source, target);
const size = statSync(target).size;
if (size === 0) throw new Error("copied entry.png is empty");
console.log(`wrote /output/entry.png (${width}x${height}, ${size} bytes)`);
