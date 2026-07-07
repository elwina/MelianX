/**
 * Ambient type declarations for the Emscripten-compiled WASM module.
 *
 * The file `gen1.wasm.js` is produced by:
 *   emcc gen1.c tinyexpr.c cie.c tool.c -O2 -sSINGLE_FILE=1
 *     -sEXPORT_NAME=WASMGEN1 -sMODULARIZE=1 -sEXPORT_ES6=1
 *
 * Exported C functions (called via ccall/cwrap):
 *  - exprFastScreenBoard(exprStr, varStr, varNum) → 1=ok, 0=err
 *  - genFastScreenBoard(totalWidthmm, mm2px, totalWave, row) → ptr to RGBA buffer
 *  - exprFastScreenBoardUni(exprStr, varStr, varNum) → 1=ok, 0=err
 *  - genFastScreenBoardUni(totalWidthmm, totalHeightmm, mm2px, totalWave) → ptr to RGBA buffer
 *  - getPointWave() → ptr to int[300] wavelength array
 *  - getPointInstense() → ptr to double[300] intensity array
 *  - getPointReceiveVars() → ptr to double[30] variable values array
 */

declare module '*.wasm.js' {
  /** Initialized Emscripten module instance. */
  export interface WasmModule {
    ccall: (
      name: string,
      returnType: string | null,
      argTypes: string[],
      args: any[],
    ) => any;

    cwrap: (
      name: string,
      returnType: string | null,
      argTypes: string[],
    ) => ((...args: any[]) => any);

    HEAPU8: Uint8Array;
    HEAPF64: Float64Array;
    HEAP32: Int32Array;
    _malloc: (n: number) => number;
    _free: (ptr: number) => void;
  }

  const factory: () => Promise<WasmModule>;
  export default factory;
}
