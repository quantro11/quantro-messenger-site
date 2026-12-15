import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { cn } from '../../lib/utils';

export function QrCodeSvg({
  value,
  size = 168,
  className,
}: {
  value: string;
  size?: number;
  className?: string;
}) {
  const [svgMarkup, setSvgMarkup] = useState<string>('');

  useEffect(() => {
    let active = true;
    QRCode.toString(value, {
      type: 'svg',
      width: size,
      margin: 1,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#0a0b0e',
        light: '#ffffff',
      },
    })
      .then((svg) => {
        if (active) setSvgMarkup(svg);
      })
      .catch(() => {
        if (active) setSvgMarkup('');
      });
    return () => {
      active = false;
    };
  }, [value, size]);

  return (
    <div
      className={cn(
        'inline-flex items-center justify-center overflow-hidden rounded-2xl bg-white p-2.5 shadow-[0_12px_36px_-10px_rgba(91,140,255,0.45)] ring-1 ring-white/20',
        className,
      )}
      style={{ width: size + 20, height: size + 20 }}
      aria-label="Android APK indirme QR kodu"
      dangerouslySetInnerHTML={{ __html: svgMarkup }}
    />
  );
}
