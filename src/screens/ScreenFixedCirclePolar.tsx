import { type CSSProperties, useEffect } from 'react';
import { useWasmScreen } from '../wasm/useWasmScreen';
import { generate2D } from '../wasm/wasmLoader';
import { getWaveInstense } from '../color/lightwave';
import { parseRequire } from '../utils/parseRequire';
import type { InstrumentConfig, StyleConfig } from '../typing/config.type';
import type { ScreenFixedCirclePolarOptionsType } from '../typing/screen.type';

interface PropsType {
  styleConfig: StyleConfig;
  instrumentConfig: InstrumentConfig;
}

export default function ScreenFixedCirclePolar({
  styleConfig,
  instrumentConfig,
}: PropsType) {
  const sStyle = styleConfig.screen.FixedCirclePolar;
  const lightConfig = instrumentConfig.light;
  const screenConfig = instrumentConfig.screen.options as ScreenFixedCirclePolarOptionsType;

  const R = screenConfig.seemm * sStyle.mm2px * sStyle.scaleX;
  const pa = 6;

  const { canvasRef, wasmRef, varsArrRef, wasmReady } = useWasmScreen(
    true,
    screenConfig.func,
    screenConfig.require,
    instrumentConfig.name,
  );

  useEffect(() => {
    (async () => {
      if (!wasmRef.current) return;

      const { wave, instense } = getWaveInstense(lightConfig.type, lightConfig.filter);
      const req = parseRequire(screenConfig.require, instrumentConfig);
      const vars = varsArrRef.current.map((key) => req[key]);

      const pxR = screenConfig.mmR * sStyle.mm2px;
      const pxWidth = 2 * pxR + 1;
      const pxHeight = 2 * pxR + 1;

      const bitmapArr = generate2D(
        wasmRef.current,
        screenConfig.mmR * 2 + 1,
        screenConfig.mmR * 2 + 1,
        sStyle.mm2px,
        wave,
        instense,
        vars,
      );

      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const cwidth = canvas.width;
      const cheight = canvas.height;
      canvas.width = cwidth;
      canvas.height = cheight;

      ctx.save();
      ctx.fillStyle = '#757474';
      ctx.fillRect(0, 0, cwidth, cheight);
      ctx.restore();

      ctx.save();
      const picw = pxWidth;
      const pich = pxHeight;
      const sx = picw / 2 - screenConfig.seemm * sStyle.mm2px + screenConfig.offsetxmm * sStyle.mm2px;
      const sy = pich / 2 - screenConfig.seemm * sStyle.mm2px + screenConfig.offsetymm * sStyle.mm2px;
      const swidth = picw - sx;
      const sheight = pich - sy;
      const dwidth = swidth * sStyle.scaleX;
      const dheight = sheight * sStyle.scaleY;

      try {
        const imagedata = new ImageData(bitmapArr, pxWidth);
        const imagebmp = await createImageBitmap(imagedata);
        ctx.drawImage(imagebmp, sx, sy, swidth, sheight, pa, pa, dwidth, dheight);
      } catch {
        return;
      }
      ctx.restore();

      // Circular clipping
      ctx.save();
      ctx.globalCompositeOperation = 'destination-in';
      ctx.beginPath();
      ctx.arc(R + pa, R + pa, R, 0, Math.PI * 2, false);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Crosshair
      ctx.save();
      ctx.strokeStyle = '#282828ce';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(pa, pa + R);
      ctx.lineTo(pa + R * 2, pa + R);
      ctx.moveTo(pa + R, pa);
      ctx.lineTo(pa + R, pa + 2 * R);
      const lineLR = 0.2;
      ctx.moveTo(pa + R - lineLR * R, pa + R * (1 - Math.sqrt(1 - lineLR ** 2)));
      ctx.lineTo(pa + R - lineLR * R, pa + 2 * R - R * (1 - Math.sqrt(1 - lineLR ** 2)));
      ctx.moveTo(pa + R + lineLR * R, pa + R * (1 - Math.sqrt(1 - lineLR ** 2)));
      ctx.lineTo(pa + R + lineLR * R, pa + 2 * R - R * (1 - Math.sqrt(1 - lineLR ** 2)));
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      // Border
      ctx.save();
      ctx.strokeStyle = '#282828';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(R + pa, R + pa, R, 0, Math.PI * 2, false);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    })();
  }, [styleConfig, instrumentConfig, wasmReady]);

  const fullWidth = 2 * R + 2 * pa;
  const sty: CSSProperties = {
    position: 'fixed',
    bottom: sStyle.bottomMargin,
    left: sStyle.leftMargin,
    height: fullWidth,
    width: fullWidth,
    zIndex: 60,
  };

  return (
    <canvas width={fullWidth} height={fullWidth} ref={canvasRef} style={sty} id="screen" />
  );
}
