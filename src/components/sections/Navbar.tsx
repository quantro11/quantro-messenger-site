import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Download, Menu, ShieldCheck, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../lib/utils';
import { LIVE_APP_URL, type ReleaseManifest } from '../../lib/release';
import { QuantroLogo } from '../ui/QuantroLogo';

const NAV_LINKS = [
  { href: '#mimari', label: 'Kuantum Mimari' },
  { href: '#ozellikler', label: 'Özellikler' },
  { href: '#apk-indir', label: 'APK İndir' },
  { href: '#guncellemeler', label: 'Uygulama İçi Güncelleme' },
  { href: '#sss', label: 'SSS' },
];

export function Navbar({ manifest }: { manifest: ReleaseManifest }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3.5 sm:px-6">
      <div
        className={cn(
          'mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300',
          scrolled
            ? 'border border-white/10 bg-[#090b10]/85 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl'
            : 'border border-white/[0.06] bg-[#090b10]/55 backdrop-blur-md',
        )}
      >
        <a href="#" className="group flex items-center gap-2.5">
          <QuantroLogo className="h-8 w-8 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col">
            <span className="text-[15px] font-semibold tracking-tight text-white">
              Quantro <span className="text-[#749eff]">Messenger</span>
            </span>
            <span className="hidden items-center gap-1.5 font-mono text-[10px] text-emerald-400/90 sm:inline-flex">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              v{manifest.latest_version} · QRSA1 + PQC
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Ana gezinme">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-1.5 text-[13px] font-medium text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 sm:flex">
          <a
            href={LIVE_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-slate-200 transition-all hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
          >
            <span>Web Uygulaması</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
          </a>
          <a
            href="#apk-indir"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#5b8cff] px-4 py-2 text-xs font-semibold text-white shadow-[0_8px_24px_-6px_rgba(91,140,255,0.65)] transition-all hover:bg-[#749eff]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>APK İndir</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Menüyü aç veya kapat"
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 sm:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/10 bg-[#0b0d13]/95 p-4 shadow-2xl backdrop-blur-xl sm:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/[0.06]"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="mt-3 flex flex-col gap-2 border-t border-white/10 pt-3">
              <a
                href="#apk-indir"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#5b8cff] px-4 py-2.5 text-sm font-semibold text-white"
              >
                <Download className="h-4 w-4" />
                Android APK İndir (v{manifest.latest_version})
              </a>
              <a
                href={LIVE_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-200"
              >
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                Web Uygulamasını Aç
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
