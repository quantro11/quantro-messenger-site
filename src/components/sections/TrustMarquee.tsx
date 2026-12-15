import React from 'react';
import { Marquee } from '../ui/Marquee';

const ROW_ONE = [
  'RSA-OAEP-4096 (SHA-256)',
  'AES-256-GCM + AAD',
  'ECDH P-256 Double Ratchet',
  'Hybrid PQC Combiner',
  'ANU QRNG Vakum Entropisi',
  'BB84 QKD Eve Tespiti',
  'RSA-PSS Dijital İmza',
  'HKDF-SHA-512 KDF',
];

const ROW_TWO = [
  'Zero-Trust BFF Mimarisi',
  'HttpOnly AES-GCM Çerez',
  'PostgreSQL FORCE RLS',
  'Sıkı CSP script-src self',
  '50 MB Parçalı E2EE Medya',
  'WebRTC DTLS-SRTP Arama',
  '1.800+ Çevrimdışı Emoji',
  'Uygulama İçi SHA-256 APK Güncelleme',
];

export function TrustMarquee() {
  return (
    <section className="relative border-y border-white/[0.06] bg-[#07080c]/80 py-7">
      <div className="mx-auto max-w-6xl px-4">
        <p className="mb-4 text-center font-mono text-[11px] tracking-[0.2em] text-slate-500 uppercase">
          Doğrulanmış Kriptografik &amp; Mühendislik Standartları
        </p>
      </div>
      <div className="space-y-2.5">
        <Marquee durationSec={42}>
          {ROW_ONE.map((label) => (
            <span
              key={label}
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.025] px-4 py-1.5 font-mono text-xs text-slate-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#5b8cff]" />
              {label}
            </span>
          ))}
        </Marquee>
        <Marquee reverse durationSec={46}>
          {ROW_TWO.map((label) => (
            <span
              key={label}
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.025] px-4 py-1.5 font-mono text-xs text-slate-400"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
              {label}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
