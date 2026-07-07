import { type CSSProperties, useEffect } from 'react';
import { useWasmScreen } from '../wasm/useWasmScreen';
import { generate1D } from '../wasm/wasmLoader';
import { getWaveInstense } from '../color/lightwave';
import { parseRequire } from '../utils/parseRequire';
import type { InstrumentConfig, StyleConfig } from '../typing/config.type';
import type { ScreenBoardOptionsType } from '../typing/screen.type';

interface PropsType {
  styleConfig: StyleConfig;
  instrumentConfig: InstrumentConfig;
}

export default function ScreenBoard({ styleConfig, instrumentConfig }: PropsType) {
  const sStyle = styleConfig.screen.Board;
  const lightConfig = instrumentConfig.light;
  const screenConfig = instrumentConfig.screen.options as ScreenBoardOptionsType;

  const totalWidth = sStyle.totalWidthmm * sStyle.mm2px * sStyle.scaleX;
  const totalHeight = sStyle.totalHeightmm * sStyle.mm2px * sStyle.scaleY;

  const { canvasRef, wasmRef, varsArrRef, wasmReady } = useWasmScreen(
    false, screenConfig.func, screenConfig.require, instrumentConfig.name,
  );

  useEffect(() => {
    (async () => {
      if (!wasmRef.current) return;
      const { wave, instense } = getWaveInstense(lightConfig.type, lightConfig.filter);
      const req = parseRequire(screenConfig.require, instrumentConfig);
      const vars = varsArrRef.current.map((key) => req[key]);

      const pxNum = sStyle.totalWidthmm * sStyle.mm2px;
      const row = sStyle.totalHeightmm * sStyle.mm2px;

      const bitmapArr = generate1D(wasmRef.current, sStyle.totalWidthmm, sStyle.mm2px, wave, instense, vars, row);

      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      canvas.width = canvas.width;
      canvas.height = canvas.height;

      ctx.save();
      ctx.fillStyle = screenConfig.color;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.restore();

      ctx.save();
      try {
        const imagedata = new ImageData(bitmapArr, pxNum);
        const imagebmp = await createImageBitmap(imagedata);
        ctx.drawImage(imagebmp, 0, 0, pxNum, row, 0, 0, pxNum * sStyle.scaleX, row * sStyle.scaleY);
      } catch { return; }
      ctx.restore();
    })();
  }, [styleConfig, instrumentConfig, wasmReady]);

  const sty: CSSProperties = { position: 'fixed', bottom: sStyle.bottomMargin, left: sStyle.leftMargin, height: totalHeight, width: totalWidth, zIndex: 60 };
  return <canvas width={totalWidth} height={totalHeight} ref={canvasRef} style={sty} id="screen" />;
}
