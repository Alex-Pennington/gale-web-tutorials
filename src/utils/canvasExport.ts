import { MascotPose } from '../data/mascotData';
import { PhosphorMode, renderImageToPhosphorCanvas } from './phosphorFilter';

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

function triggerDownload(dataUrl: string, filename: string) {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function renderOffscreenPhosphor(
  img: HTMLImageElement,
  mode: PhosphorMode,
  scanlines: boolean
): HTMLCanvasElement {
  const offscreen = document.createElement('canvas');
  renderImageToPhosphorCanvas(img, offscreen, mode, scanlines);
  return offscreen;
}

export async function downloadSingleImage(
  url: string,
  filename: string,
  mode: PhosphorMode = 'vector',
  scanlines = false
): Promise<void> {
  const img = await loadImage(url);
  const canvas = renderOffscreenPhosphor(img, mode, scanlines);
  triggerDownload(canvas.toDataURL('image/png'), filename);
}

export async function exportCompositeSheetPng(
  poses: MascotPose[],
  includeAnnotations: boolean,
  mode: PhosphorMode = 'vector',
  scanlines = false
): Promise<void> {
  const width = 2400;
  const height = includeAnnotations ? 980 : 760;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const isPositive = mode === 'positive';
  const bg = isPositive ? '#B8F5C5' : '#040A05';
  const ink = isPositive ? '#031A09' : '#39FF74';
  const muted = isPositive ? '#14532D' : '#1FA84D';
  const border = isPositive ? 'rgba(3, 26, 9, 0.35)' : 'rgba(57, 255, 116, 0.35)';

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  if (includeAnnotations) {
    ctx.strokeStyle = border;
    ctx.lineWidth = 3;
    ctx.strokeRect(48, 48, width - 96, height - 96);

    ctx.fillStyle = ink;
    ctx.font = '700 36px monospace';
    ctx.fillText('1950s Technician Mascot — 4-Pose Monochrome CRT Sheet', 84, 118);

    ctx.fillStyle = muted;
    ctx.font = '500 20px monospace';
    ctx.fillText('P1 GREEN PHOSPHOR · BOLD INK LINEWORK · 4 EDUCATIONAL POSES', 84, 156);

    ctx.strokeStyle = border;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(84, 184);
    ctx.lineTo(width - 84, 184);
    ctx.stroke();
  }

  const images = await Promise.all(poses.map((pose) => loadImage(pose.imageUrl)));
  const marginX = includeAnnotations ? 84 : 60;
  const gap = 36;
  const cellWidth = (width - marginX * 2 - gap * (poses.length - 1)) / poses.length;
  const topOffset = includeAnnotations ? 220 : 80;

  images.forEach((img, idx) => {
    const x = marginX + idx * (cellWidth + gap);
    const size = cellWidth;
    const processed = renderOffscreenPhosphor(img, mode, scanlines);
    ctx.drawImage(processed, x, topOffset, size, size);

    if (includeAnnotations) {
      const pose = poses[idx];
      ctx.fillStyle = muted;
      ctx.font = '600 20px monospace';
      ctx.fillText(`POSE ${pose.index}`, x + 12, topOffset + size + 46);

      ctx.fillStyle = ink;
      ctx.font = '600 24px monospace';
      ctx.fillText(pose.shortTitle, x + 12, topOffset + size + 80);
    }
  });

  triggerDownload(
    canvas.toDataURL('image/png'),
    includeAnnotations ? 'mascot-crt-sheet-annotated.png' : 'mascot-crt-sheet-clean.png'
  );
}

export async function exportLessonSlidePng(options: {
  pose: MascotPose;
  heading: string;
  body: string;
  mode: PhosphorMode;
  scanlines: boolean;
}): Promise<void> {
  const { pose, heading, body, mode, scanlines } = options;
  const width = 1600;
  const height = 900;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const isPositive = mode === 'positive';
  const palette = isPositive
    ? { bg: '#B8F5C5', text: '#031A09', muted: '#14532D', accent: '#052E16', border: 'rgba(3, 26, 9, 0.35)' }
    : { bg: '#040A05', text: '#39FF74', muted: '#7DE89D', accent: '#1FA84D', border: 'rgba(57, 255, 116, 0.35)' };

  ctx.fillStyle = palette.bg;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 4;
  ctx.strokeRect(48, 48, width - 96, height - 96);

  const img = await loadImage(pose.imageUrl);
  const processed = renderOffscreenPhosphor(img, mode, scanlines);
  const imgBoxSize = 660;
  const imgX = 96;
  const imgY = (height - imgBoxSize) / 2;

  ctx.drawImage(processed, imgX + 16, imgY + 16, imgBoxSize - 32, imgBoxSize - 32);
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 2;
  ctx.strokeRect(imgX, imgY, imgBoxSize, imgBoxSize);

  const textX = imgX + imgBoxSize + 72;
  const maxTextWidth = width - textX - 96;

  ctx.fillStyle = palette.accent;
  ctx.font = '600 22px monospace';
  ctx.fillText(`EDUCATIONAL GUIDE · POSE ${pose.index}`, textX, 240);

  ctx.fillStyle = palette.text;
  ctx.font = '700 44px monospace';
  const headingLines = wrapText(ctx, heading, maxTextWidth);
  let y = 318;
  for (const line of headingLines) {
    ctx.fillText(line, textX, y);
    y += 58;
  }

  y += 22;
  ctx.fillStyle = palette.muted;
  ctx.font = '400 26px monospace';
  const bodyLines = wrapText(ctx, body, maxTextWidth);
  for (const line of bodyLines) {
    ctx.fillText(line, textX, y);
    y += 40;
  }

  triggerDownload(canvas.toDataURL('image/png'), `mascot-crt-lesson-step-${pose.index}.png`);
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}
