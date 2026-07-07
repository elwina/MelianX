/**
 * WASM Loader — wraps the Emscripten-compiled gen1.wasm.js module
 * with typed helper functions for expression compilation and image generation.
 */

import WASMGEN1 from './gen1.wasm.js';
import type { WasmModule } from './gen1.wasm.js';

let wasmInstance: WasmModule | null = null;

/** Initialise (or return cached) WASM module instance. */
export async function initWasm(): Promise<WasmModule> {
  if (wasmInstance) return wasmInstance;
  wasmInstance = await WASMGEN1();
  return wasmInstance;
}

// ── Expression Preprocessor ───────────────────────────────────────────

/**
 * Convert implicit `X deg` syntax to explicit `X*deg`.
 * tinyexpr does not support implicit multiplication, so patterns like
 * `cos(a deg)` must become `cos(a*deg)` before compilation.
 * Also converts uppercase `PI` is already handled in C code.
 */
export function preprocessExpr(expr: string): string {
  // Replace "X deg" → "X*deg"  (X = any word char or closing bracket)
  return expr.replace(/([\w)])\s+deg(?!\w)/g, '$1*deg');
}

// ── Variable Extraction ───────────────────────────────────────────────

/** Return the list of variable names that appear in both `require` and `func`. */
export function extractVars(
  func: string,
  require: Record<string, string>,
): string[] {
  const vars: string[] = [];
  for (const key of Object.keys(require)) {
    if (func.indexOf(key) !== -1) {
      vars.push(key);
    }
  }
  return vars;
}

// ── Expression Compilation ────────────────────────────────────────────

/** Compile a 1D expression. Returns true on success. */
export function compileExpr1D(
  wasm: WasmModule,
  func: string,
  vars: string[],
): boolean {
  const processed = preprocessExpr(func);
  const varStr = vars.join('/') + '/';
  const result = wasm.ccall(
    'exprFastScreenBoard',
    'number',
    ['string', 'string', 'number'],
    [processed, varStr, vars.length],
  );
  return result === 1;
}

/** Compile a 2D expression. Returns true on success. */
export function compileExpr2D(
  wasm: WasmModule,
  func: string,
  vars: string[],
): boolean {
  const processed = preprocessExpr(func);
  const varStr = vars.join('/') + '/';
  const result = wasm.ccall(
    'exprFastScreenBoardUni',
    'number',
    ['string', 'string', 'number'],
    [processed, varStr, vars.length],
  );
  return result === 1;
}

// ── Image Generation ──────────────────────────────────────────────────

/**
 * Generate a 1D RGBA pixel buffer via WASM.
 * The C function generates one row of pixels and duplicates it `row` times.
 */
export function generate1D(
  wasm: WasmModule,
  totalWidthmm: number,
  mm2px: number,
  wave: number[],
  instense: number[],
  vars: number[],
  row: number,
): Uint8ClampedArray<ArrayBuffer> {
  // Get heap pointers
  const waveptr = wasm.ccall('getPointWave', 'number', [], []) as number;
  const instenseptr = wasm.ccall('getPointInstense', 'number', [], []) as number;
  const varsPtr = wasm.ccall('getPointReceiveVars', 'number', [], []) as number;

  // Write wave (int32), instense (float64), vars (float64) into WASM heap
  const waveView = new Int32Array(wasm.HEAPU8.buffer, waveptr, wave.length);
  waveView.set(wave);

  const instenseView = new Float64Array(
    wasm.HEAPU8.buffer,
    instenseptr,
    instense.length,
  );
  instenseView.set(instense);

  const varsView = new Float64Array(wasm.HEAPU8.buffer, varsPtr, vars.length);
  varsView.set(vars);

  // Generate
  const ptr = wasm.ccall(
    'genFastScreenBoard',
    'number',
    ['number', 'number', 'number', 'number'],
    [totalWidthmm, mm2px, wave.length, row],
  ) as number;

  // Read back RGBA data — copy into a fresh ArrayBuffer-backed
  // Uint8ClampedArray so it is compatible with ImageData constructor.
  const pxNum = totalWidthmm * mm2px;
  const arrayLength = 4 * pxNum * row;
  const buffer = new ArrayBuffer(arrayLength);
  const data = new Uint8ClampedArray(buffer);
  data.set(wasm.HEAPU8.subarray(ptr, ptr + arrayLength));
  return data;
}

/**
 * Generate a 2D RGBA pixel buffer via WASM.
 * The C function iterates over all pixels in the width×height grid.
 */
export function generate2D(
  wasm: WasmModule,
  totalWidthmm: number,
  totalHeightmm: number,
  mm2px: number,
  wave: number[],
  instense: number[],
  vars: number[],
): Uint8ClampedArray<ArrayBuffer> {
  const waveptr = wasm.ccall('getPointWave', 'number', [], []) as number;
  const instenseptr = wasm.ccall('getPointInstense', 'number', [], []) as number;
  const varsPtr = wasm.ccall('getPointReceiveVars', 'number', [], []) as number;

  const waveView = new Int32Array(wasm.HEAPU8.buffer, waveptr, wave.length);
  waveView.set(wave);

  const instenseView = new Float64Array(
    wasm.HEAPU8.buffer,
    instenseptr,
    instense.length,
  );
  instenseView.set(instense);

  const varsView = new Float64Array(wasm.HEAPU8.buffer, varsPtr, vars.length);
  varsView.set(vars);

  const ptr = wasm.ccall(
    'genFastScreenBoardUni',
    'number',
    ['number', 'number', 'number', 'number'],
    [totalWidthmm, totalHeightmm, mm2px, wave.length],
  ) as number;

  const pxWidth = totalWidthmm * mm2px;
  const pxHeight = totalHeightmm * mm2px;
  const arrayLength = 4 * pxWidth * pxHeight;
  const buffer = new ArrayBuffer(arrayLength);
  const data = new Uint8ClampedArray(buffer);
  data.set(wasm.HEAPU8.subarray(ptr, ptr + arrayLength));
  return data;
}
