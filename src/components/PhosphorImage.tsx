import { useEffect, useRef, useState } from 'react';
import { PhosphorMode, renderImageToPhosphorCanvas } from '../utils/phosphorFilter';

interface PhosphorImageProps {
  src: string;
  alt: string;
  mode: PhosphorMode;
  scanlines?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export function PhosphorImage({
  src,
  alt,
  mode,
  scanlines = false,
  className = '',
  style,
}: PhosphorImageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setLoaded(false);
    setErrored(false);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      imgRef.current = img;
      setLoaded(true);
      if (canvasRef.current) {
        renderImageToPhosphorCanvas(img, canvasRef.current, mode, scanlines);
      }
    };
    img.onerror = () => {
      setErrored(true);
    };
    img.src = src;
  }, [src]);

  useEffect(() => {
    if (loaded && imgRef.current && canvasRef.current) {
      renderImageToPhosphorCanvas(imgRef.current, canvasRef.current, mode, scanlines);
    }
  }, [loaded, mode, scanlines]);

  if (errored) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#061208] border border-[#39ff74]/25 rounded-lg p-4 text-center">
        <span className="font-mono text-xs text-[#22c55e]">Signal Missing</span>
        <span className="mt-1 text-sm font-medium text-[#39ff74]">{alt}</span>
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={alt}
      style={style}
      className={`block ${loaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-150 ${className}`}
    />
  );
}
