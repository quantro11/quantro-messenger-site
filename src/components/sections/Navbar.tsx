import React, { useState } from 'react';
import { ArrowUpRight, Download, Menu, X } from 'lucide-react';
import { LIVE_APP_URL, type ReleaseManifest } from '../../lib/release';
import { QuantroLogo } from '../ui/QuantroLogo';

const NAV_LINKS = [
  { href: '#mimari', label: 'Güvenlik' },
  { href: '#ozellikler', label: 'Özellikler' },
  { href: '#fiyatlandirma', label: 'Planlar' },
  { href: '#apk-indir', label: 'İndir' },
  { href: '#sss', label: 'SSS' },
];

export function Navbar({ manifest }: { manifest: ReleaseManifest }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#09090b]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#" className="flex items-center gap-2.5">
          <QuantroLogo className="h-7 w-7" />
          <span className="text-[15px] font-semibold tracking-tight text-white">
            Quantro Messenger
          </span>
          <span className="hidden rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10.5px] text-zinc-400 sm:inline-block">
            v{manifest.latest_version}
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Ana gezinme">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13.5px] font-medium text-zinc-400 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 sm:flex">
          <a
            href={LIVE_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[13px] font-medium text-zinc-300 transition-colors hover:text-white"
          >
            <span>Web&apos;de Aç</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
          </a>
          <a
            href="#apk-indir"
            className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-[13px] font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
          >
            <Download className="h-3.5 w-3.5" />
            <span>APK İndir</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Menüyü aç veya kapat"
          aria-expanded={mobileOpen}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-zinc-300 transition-colors hover:bg-white/[0.05] sm:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#09090b] px-4 py-4 sm:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-300 hover:bg-white/[0.05] hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-2 border-t border-white/[0.08] pt-4">
            <a
              href="#apk-indir"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-zinc-950"
            >
              <Download className="h-4 w-4" />
              Android APK İndir (v{manifest.latest_version})
            </a>
            <a
              href={LIVE_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/12 px-4 py-2.5 text-sm font-medium text-zinc-200"
            >
              <span>Web Uygulamasını Aç</span>
              <ArrowUpRight className="h-4 w-4 text-zinc-400" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
