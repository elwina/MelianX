/**
 * Release build: build Tauri exe and copy to release/ with version number.
 *
 * Usage: node scripts/release.mjs
 *
 * Prerequisite: run `npm run build:tauri` first, or this script will build for you.
 * Output: release/MelianX-v{version}.exe + release/MelianX-v{version}.zip
 */

import { execSync } from 'node:child_process';
import { copyFileSync, mkdirSync, existsSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(__dirname, '..');

// Read version from package.json
const pkg = JSON.parse(readFileSync(join(projectRoot, 'package.json'), 'utf-8'));
const version = pkg.version;
const productName = 'MelianX';
const outputName = `${productName}-v${version}.exe`;

// ── Step 1: Build ──────────────────────────────────────────────────────

console.log(`⚙️  Building ${productName} v${version}...`);
try {
  execSync('npx tauri build --no-bundle', { stdio: 'inherit', cwd: projectRoot });
} catch {
  console.error('❌ Tauri build failed!');
  process.exit(1);
}

// ── Step 2: Find and copy exe ──────────────────────────────────────────

const releaseDir = join(projectRoot, 'src-tauri', 'target', 'release');
const srcExe = join(releaseDir, `${productName.toLowerCase()}.exe`);

if (!existsSync(srcExe)) {
  console.error(`❌ Expected exe not found: ${srcExe}`);
  process.exit(1);
}

// Create release/ output directory
const outputDir = join(projectRoot, 'release');
if (!existsSync(outputDir)) mkdirSync(outputDir);

const destExe = join(outputDir, outputName);
copyFileSync(srcExe, destExe);

// ── Step 3: Create zip (jsDelivr blocks .exe, allows .zip) ────────────

const zipName = `${productName}-v${version}.zip`;
const destZip = join(outputDir, zipName);
console.log(`📦 Creating ${zipName}...`);
try {
  execSync(`tar -a -cf "${destZip}" -C "${outputDir}" "${outputName}"`, { cwd: projectRoot });
} catch {
  console.error('❌ Zip creation failed (tar not available). Install 7-Zip or skip.');
}

console.log(`\n🎉 Build complete!`);
console.log(`   release/${outputName}`);
if (existsSync(destZip)) console.log(`   release/${zipName}`);
