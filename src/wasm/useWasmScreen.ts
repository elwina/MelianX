/**
 * useWasmScreen — unified React hook for WASM-backed screen components.
 *
 * Manages the WASM module lifecycle (initialise + compile expression on
 * experiment change) and exposes refs that the screen component uses in
 * its own render/draw effect.
 *
 * Usage:
 *   const { canvasRef, wasmRef, varsArrRef } = useWasmScreen(
 *     false,                       // is2D
 *     screenConfig.func,           // expression string
 *     screenConfig.require,        // variable requirements
 *     instrumentConfig.name,       // experiment name (re-compile trigger)
 *   );
 */

import { useEffect, useRef, useState } from 'react';
import {
  initWasm,
  compileExpr1D,
  compileExpr2D,
  extractVars,
} from './wasmLoader';
import type { WasmModule } from './gen1.wasm.js';

export function useWasmScreen(
  is2D: boolean,
  func: string,
  require: Record<string, string>,
  experimentName: string,
) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wasmRef = useRef<WasmModule | null>(null);
  const varsArrRef = useRef<string[]>([]);
  const [wasmReady, setWasmReady] = useState(false);

  // Initialise WASM and compile expression whenever the experiment changes.
  useEffect(() => {
    let cancelled = false;
    setWasmReady(false);

    const init = async () => {
      try {
        const vars = extractVars(func, require);
        varsArrRef.current = vars;

        const wasm = await initWasm();
        if (cancelled) return;

        wasmRef.current = wasm;
        if (is2D) {
          compileExpr2D(wasm, func, vars);
        } else {
          compileExpr1D(wasm, func, vars);
        }
        if (!cancelled) setWasmReady(true);
      } catch (err) {
        console.error('[useWasmScreen] WASM init failed:', err);
      }
    };

    init();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [experimentName]);

  return { canvasRef, wasmRef, varsArrRef, wasmReady };
}
