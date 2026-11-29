// Deterministic entry point for make.fun news-image-20261128 (Node 22+, stdlib only).
// Copies the verified 1024x1024 world news atlas image to /output/entry.png and validates
// PNG/JPEG dimensions and byte limits locally without any network access.

import { closeSync, copyFileSync, fstatSync, mkdirSync, openSync, readSync } from 'node:fs';
import { join } from 'node:path';

const LIMITS = {
  maxBytes: 1_048_576,
  maxWidth: 1024,
  maxHeight: 1024,
} as const;

interface Dimensions {
  width: number;
  height: number;
  format: 'PNG' | 'JPEG';
}

function readImageDimensions(buf: Uint8Array): Dimensions | null {
  const u16 = (offset: number): number => (buf[offset]! << 8) | buf[offset + 1]!;
  const u32 = (offset: number): number =>
    ((buf[offset]! << 24) | (buf[offset + 1]! << 16) | (buf[offset + 2]! << 8) | buf[offset + 3]!) >>> 0;

  const pngSig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (
    buf.length >= 24 &&
    pngSig.every((byte, idx) => buf[idx] === byte) &&
    String.fromCharCode(...buf.subarray(12, 16)) === 'IHDR'
  ) {
    return { width: u32(16), height: u32(20), format: 'PNG' };
  }

  if (buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    let pos = 2;
    while (pos + 9 <= buf.length && buf[pos] === 0xff) {
      const marker = buf[pos + 1]!;
      if (marker === 0xff) {
        pos += 1;
      } else if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
        pos += 2;
      } else if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
        return { width: u16(pos + 7), height: u16(pos + 5), format: 'JPEG' };
      } else if (marker === 0xd9 || marker === 0xda) {
        return null;
      } else {
        pos += 2 + u16(pos + 2);
      }
    }
  }
  return null;
}

function validateImageFile(fileUrl: URL): string[] {
  const fd = openSync(fileUrl, 'r');
  let totalBytes = 0;
  let header = Buffer.alloc(0);
  try {
    totalBytes = fstatSync(fd).size;
    const cap = Math.min(totalBytes, 4 * 1024 * 1024);
    header = Buffer.alloc(cap);
    const bytesRead = readSync(fd, header, 0, cap, 0);
    header = header.subarray(0, bytesRead);
  } finally {
    closeSync(fd);
  }

  const issues: string[] = [];
  const dims = readImageDimensions(header);
  if (totalBytes > LIMITS.maxBytes) {
    issues.push(`file size ${totalBytes.toLocaleString('en-US')} exceeds ${LIMITS.maxBytes.toLocaleString('en-US')} bytes`);
  }
  if (!dims) {
    issues.push('entry.png is neither a valid PNG nor a valid JPEG');
  } else if (dims.width < 1 || dims.height < 1 || dims.width > LIMITS.maxWidth || dims.height > LIMITS.maxHeight) {
    issues.push(`dimensions ${dims.width}x${dims.height} exceed ${LIMITS.maxWidth}x${LIMITS.maxHeight}`);
  }
  return issues;
}

const sourceUrl = new URL('./entry.png', import.meta.url);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
copyFileSync(sourceUrl, join(outputDir, 'entry.png'));

const problems = validateImageFile(sourceUrl);
for (const problem of problems) {
  console.error(`main.ts gate warning: ${problem}`);
}
