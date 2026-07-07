import { type CSSProperties, useEffect } from 'react';
import { useWasmScreen } from '../wasm/useWasmScreen';
import { generate2D } from '../wasm/wasmLoader';
import { getWaveInstense } from '../color/lightwave';
import { parseRequire } from '../utils/parseRequire';
import type { InstrumentConfig, StyleConfig } from '../typing/config.type';
import type { ScreenBoardPolarOptionsType } from '../typing/screen.type';

interface PropsType {
  styleConfig: StyleConfig;
  instrumentConfig: InstrumentConfig;
}

export default function ScreenBoardPolar({ styleConfig, instrumentConfig }: PropsType) {
  const sStyle = styleConfig.screen.BoardPolar;
  const lightConfig = instrumentConfig.light;
  const screenConfig = instrumentConfig.screen.options as ScreenBoardPolarOptionsType;

  const mm2px = Math.max(1, Math.round(1 / sStyle.px2mm));
  const totalWidth = (sStyle.totalWidthmm / sStyle.px2mm) * sStyle.scaleX;
  const totalHeight = (sStyle.totalHeightmm / sStyle.px2mm) * sStyle.scaleY;

  const { canvasRef, wasmRef, varsArrRef, wasmReady } = useWasmScreen(
    true, screenConfig.func, screenConfig.require, instrumentConfig.name,
  );

  useEffect(() => {
    (async () => {
      if (!wasmRef.current) return;
      const { wave, instense } = getWaveInstense(lightConfig.type, lightConfig.filter);
      const req = parseRequire(screenConfig.require, instrumentConfig);
      const vars = varsArrRef.current.map((key) => req[key]);

      const bitmapArr = generate2D(wasmRef.current, sStyle.totalWidthmm, sStyle.totalHeightmm, mm2px, wave, instense, vars);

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
      const picw = sStyle.totalWidthmm * mm2px;
      const pich = sStyle.totalHeightmm * mm2px;
      try {
        const imagedata = new ImageData(bitmapArr, picw);
        const imagebmp = await createImageBitmap(imagedata);
        ctx.drawImage(imagebmp, 0, 0, picw, pich, 0, 0, picw * sStyle.scaleX, pich * sStyle.scaleY);
      } catch { return; }
      ctx.restore();
    })();
  }, [styleConfig, instrumentConfig, wasmReady]);

  const sty: CSSProperties = { position: 'fixed', bottom: sStyle.bottomMargin, left: sStyle.leftMargin, height: totalHeight, width: totalWidth, zIndex: 60 };
  return <canvas width={totalWidth} height={totalHeight} ref={canvasRef} style={sty} id="screen" />;
}
