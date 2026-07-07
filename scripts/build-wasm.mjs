/**
 * Build WASM module from C source using emcc (Emscripten).
 *
 * Usage: node scripts/build-wasm.mjs
 *
 * Prerequisites:
 *   - Emscripten SDK (emcc) must be installed and in PATH
 *   - Get it from: https://emscripten.org/docs/getting_started/downloads.html
 *
 * Output: src/wasm/gen1.wasm.js (single-file Emscripten module)
 */

import { execSync } from 'node:child_process';
import { copyFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const projectRoot = join(__dirname, '..');

const wasmSrcDir = join(projectRoot, 'wasm', 'src');
const outputFile = join(wasmSrcDir, 'gen1.js');
const targetFile = join(projectRoot, 'src', 'wasm', 'gen1.wasm.js');

const sources = ['gen1.c', 'tinyexpr.c', 'cie.c', 'tool.c'];
const sourcePaths = sources.map((s) => join(wasmSrcDir, s));

// Verify all source files exist
for (const src of sourcePaths) {
  if (!existsSync(src)) {
    console.error(`ERROR: Source file not found: ${src}`);
    process.exit(1);
  }
}

// Emscripten compile flags
const flags = [
  '-O2',
  '-o', `"${outputFile}"`,
  '-sSINGLE_FILE=1',
  '-sEXPORTED_FUNCTIONS=_genFastScreenBoard,_exprFastScreenBoard,_getPointWave,_getPointInstense,_getPointReceiveVars,_exprFastScreenBoardUni,_genFastScreenBoardUni',
  '-sEXPORTED_RUNTIME_METHODS=ccall,cwrap',
  '-sENVIRONMENT=web',
  '-sEXPORT_NAME=WASMGEN1',
  '-sMODULARIZE=1',
  '-sEXPORT_ES6=1',
  '-sALLOW_MEMORY_GROWTH=1',
].join(' ');

const cmd = `emcc ${sourcePaths.map((s) => `"${s}"`).join(' ')} ${flags}`;

console.log('Compiling WASM with emcc...');
console.log(`Command: ${cmd}\n`);

try {
  execSync(cmd, { stdio: 'inherit', shell: true });
} catch {
  console.error('\nWASM compilation FAILED!');
  console.error('Make sure emcc (Emscripten) is installed and in your PATH.');
  console.error('  https://emscripten.org/docs/getting_started/downloads.html');
  process.exit(1);
}

if (!existsSync(outputFile)) {
  console.error(`ERROR: Expected output file not found: ${outputFile}`);
  process.exit(1);
}

console.log(`\nCopying ${outputFile} -> ${targetFile}`);
copyFileSync(outputFile, targetFile);

console.log('WASM build complete.');
