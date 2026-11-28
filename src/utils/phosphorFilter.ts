export type PhosphorMode = 'vector' | 'dither' | 'positive';

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

export function renderImageToPhosphorCanvas(
  img: HTMLImageElement,
  canvas: HTMLCanvasElement,
  mode: PhosphorMode,
  scanlines: boolean
): void {
  const width = img.naturalWidth || 800;
  const height = img.naturalHeight || 800;
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return;

  ctx.drawImage(img, 0, 0, width, height);
  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;

  for (let y = 0; y < height; y++) {
    const isScanlineRow = scanlines && y % 3 === 0;
    const scanFactor = isScanlineRow ? 0.72 : 1;

    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];

      // Perceived luminance normalized 0..1 (0 = black ink, 1 = white paper)
      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

      let outR = 4;
      let outG = 10;
      let outB = 5;

      if (mode === 'positive') {
        // Positive green monochrome screen (#B8F5C5 background, #031A09 ink)
        const ink = 1 - lum;
        outR = Math.round(184 * (1 - ink * 0.96));
        outG = Math.round(245 * (1 - ink * 0.89));
        outB = Math.round(197 * (1 - ink * 0.95));
      } else if (mode === 'dither') {
        // Inverted phosphor intensity: black ink -> 1.0, white ground -> 0.0
        const inv = 1 - lum;
        let intensity = 0;

        if (inv > 0.76) {
          intensity = 1;
        } else if (inv < 0.05) {
          intensity = 0;
        } else {
          // 4x4 Bayer ordered halftone for jumpsuit & skin midtones
          const threshold = (BAYER_4X4[y % 4][x % 4] + 0.5) / 16;
          intensity = inv * 1.15 > threshold ? 0.72 : 0.08;
        }

        outR = Math.round(4 + intensity * 53);
        outG = Math.round(10 + intensity * 245);
        outB = Math.round(5 + intensity * 111);
      } else {
        // 'vector' mode: crisp luminous P1 phosphor outlines + smooth stepped midtones
        const inv = 1 - lum;
        let intensity = 0;

        if (inv > 0.72) {
          // Bold black ink outlines become bright glowing phosphor green
          intensity = 1.0;
        } else if (inv < 0.04) {
          // Pure white background melts into CRT phosphor black
          intensity = 0.0;
        } else {
          // Midtone fills (blue jumpsuit, peach skin, retro monitor) mapped cleanly
          intensity = 0.18 + Math.pow(inv, 0.85) * 0.62;
        }

        outR = Math.round(4 + intensity * 53);
        outG = Math.round(10 + intensity * 245);
        outB = Math.round(5 + intensity * 111);
      }

      data[idx] = Math.round(outR * scanFactor);
      data[idx + 1] = Math.round(outG * scanFactor);
      data[idx + 2] = Math.round(outB * scanFactor);
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(imageData, 0, 0);
}
