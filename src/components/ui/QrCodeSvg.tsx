import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { cn } from '../../lib/utils';

export function QrCodeSvg({
  value,
  size = 156,
  className,
  ariaLabel = 'QR kodu',
}: {
  value: string;
  size?: number;
  className?: string;
  ariaLabel?: string;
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
        dark: '#09090b',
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
        'inline-flex items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-white p-2.5',
        className,
      )}
      style={{ width: size + 20, height: size + 20 }}
      role="img"
      aria-label={ariaLabel}
      dangerouslySetInnerHTML={{ __html: svgMarkup }}
    />
  );
}
