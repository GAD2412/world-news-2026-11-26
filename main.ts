// Deterministic entrypoint for make.fun bounty news-image-20261126
// Writes the verified Thursday, 26 November 2026 world news front-page graphic
// to /output/entry.png (or $MAKEFUN_OUTPUT_DIR/entry.png) with mode 0644.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_BYTES = 1_048_576;
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const JPEG_SOI = Buffer.from([0xff, 0xd8, 0xff]);

const rootDir = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(rootDir, 'entry.png');
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const targetPath = join(outputDir, 'entry.png');

const imageBytes = readFileSync(sourcePath);

if (imageBytes.byteLength === 0 || imageBytes.byteLength > MAX_BYTES) {
  throw new Error(`Invalid image size: ${imageBytes.byteLength} bytes (limit ${MAX_BYTES})`);
}

const isPng = imageBytes.subarray(0, 8).equals(PNG_SIGNATURE);
const isJpeg = imageBytes.subarray(0, 3).equals(JPEG_SOI);
if (!isPng && !isJpeg) {
  throw new Error('Asset entry.png must start with a valid PNG or JPEG header');
}

mkdirSync(outputDir, { recursive: true, mode: 0o755 });
writeFileSync(targetPath, imageBytes, { mode: 0o644 });
chmodSync(targetPath, 0o644);
