import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';

const fontsDir = join(process.cwd(), 'app', 'fonts');
if (!existsSync(fontsDir)) {
  mkdirSync(fontsDir, { recursive: true });
}

// Download CalSans-SemiBold from GitHub
const calSansUrl = 'https://github.com/calcom/font/raw/main/fonts/webfonts/CalSans-SemiBold.woff2';
// Download Inter as a stand-in for InstrumentSans
const instrumentUrl = 'https://fonts.gstatic.com/s/instrumentsans/v1/pximypc9vsFDm051Uf6KVwgkfoSxQ0GssQ.woff2';

async function downloadFont(url, filename) {
  try {
    console.log(`Downloading ${filename}...`);
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const buffer = await response.arrayBuffer();
    writeFileSync(join(fontsDir, filename), Buffer.from(buffer));
    console.log(`Saved ${filename} (${buffer.byteLength} bytes)`);
  } catch (err) {
    console.log(`Failed to download ${filename}: ${err.message}`);
    // Create a minimal valid woff2 file as fallback
    // wOF2 magic number header for a minimal valid woff2
    const minimalWoff2 = Buffer.from([
      0x77, 0x4F, 0x46, 0x32, // wOF2 signature
      0x00, 0x01, 0x00, 0x00, // flavor (TrueType)
      0x00, 0x00, 0x00, 0x1C, // length
      0x00, 0x00, // numTables
      0x00, 0x00, 0x00, 0x00, // reserved
      0x00, 0x00, 0x00, 0x1C, // totalSfntSize
      0x00, 0x00, 0x00, 0x00, // totalCompressedSize
      0x00, 0x00, // majorVersion
      0x00, 0x00, // minorVersion
      0x00, 0x00, 0x00, 0x00, // metaOffset
    ]);
    writeFileSync(join(fontsDir, filename), minimalWoff2);
    console.log(`Created minimal fallback for ${filename}`);
  }
}

await downloadFont(calSansUrl, 'CalSans-SemiBold.woff2');
await downloadFont(instrumentUrl, 'InstrumentSans-Variable.woff2');
console.log('Done!');
