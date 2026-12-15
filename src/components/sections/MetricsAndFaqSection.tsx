import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Download, Github, Shield } from 'lucide-react';
import { GITHUB_REPO_URL, LIVE_APP_URL, type ReleaseManifest } from '../../lib/release';
import { NumberTicker } from '../ui/NumberTicker';
import { QuantroLogo } from '../ui/QuantroLogo';
import { ShimmerButton } from '../ui/ShimmerButton';

const FAQ_ITEMS = [
  {
    q: 'Quantro Messenger mesajlarımı sunucu okuyabilir mi?',
    a: 'Hayır. Tüm metinler, yanıtlar, anketler ve 50 MB\'a kadar dosya ekleri cihazınızda RSA-OAEP-4096 + ECDH Double Ratchet + AES-256-GCM (QRSA1) ile şifrelenir. Sunucu yalnızca şifreli zarfı iletir ve saklar.',
  },
  {
    q: 'Android APK paketinin güvenliğini nasıl doğrulayabilirim?',
    a: 'İndirme bölümündeki APK paketi APK Signature Scheme v2 + v3 ile imzalanmıştır. Ayrıca hem tanıtım sitesi hem uygulama içi güncelleyici, dosya indirilmeden hemen önce Web Crypto / Android MessageDigest ile SHA-256 bütünlük doğrulaması yapar.',
  },
  {
    q: 'Uygulama içi güncelleme bölümü nasıl çalışır?',
    a: 'Uygulama açılışında yeni sürüm olup olmadığını arka planda denetler ve üst şeritte bildirir. İstediğiniz zaman Ayarlar → Uygulama güncellemeleri ekranından "Güncellemeleri Denetle" ve "APK İndir ve Güncelle" butonlarıyla en son sürümü doğrudan uygulama içinden indirip kurabilirsiniz.',
  },
  {
    q: 'iPhone veya masaüstünde nasıl kullanabilirim?',
    a: 'Quantro Messenger sıfır harici bağımlılıklı tam kapsamlı bir PWA uygulamasıdır. Safari, Chrome veya Edge üzerinden quantro-messenger.vercel.app adresini açıp "Ana Ekrana Ekle / Yükle" diyerek yerel uygulama gibi kullanabilirsiniz.',
  },
  {
    q: 'KVKK ve veri silme haklarım nasıl korunuyor?',
    a: 'Uygulama 6698 sayılı KVKK Madde 11 ile tam uyumludur. Hesap ayarlarından tüm verilerinizi JSON olarak dışa aktarabilir, diğer tüm aktif oturumları anında sonlandırabilir veya hesabınızı kalıcı olarak silebilirsiniz.',
  },
];

export function MetricsAndFaqSection({
  manifest,
  onQuickDownload,
}: {
  manifest: ReleaseManifest;
  onQuickDownload: () => void;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <>
      {/* Animated KPI Metrics Strip */}
      <section className="border-y border-white/[0.06] bg-[#07090e] py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-5">
          {[
            { value: 4096, suffix: '-bit', label: 'RSA-OAEP Anahtar' },
            { value: 256, suffix: '-bit', label: 'AES-GCM + AAD' },
            { value: 1800, suffix: '+', label: 'Çevrimdışı Emoji' },
            { value: 95, suffix: '+', label: 'Güvenlik & Birim Testi' },
            { value: 0, suffix: '', label: 'Harici CDN / Sızıntı' },
          ].map((kpi) => (
            <div key={kpi.label} className="text-center">
              <div className="bg-gradient-to-b from-white to-slate-400 bg-clip-text font-mono text-3xl font-bold tracking-tight text-transparent sm:text-4xl">
                <NumberTicker value={kpi.value} suffix={kpi.suffix} />
              </div>
              <div className="mt-1.5 text-xs font-medium text-slate-400">{kpi.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="sss" className="py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Sık Sorulan Sorular
            </h2>
            <p className="mt-3 text-sm text-slate-400">
              Kuantum şifreleme, Android APK kurulumu ve uygulama içi güncellemeler hakkında merak
              edilenler.
            </p>
          </div>

          <div className="mt-10 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a0c11]/90 transition-colors hover:border-white/[0.15]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-semibold text-white sm:text-[15px]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#749eff]' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                      >
                        <div className="border-t border-white/[0.06] px-5 pt-3 pb-4 text-sm leading-relaxed text-slate-400">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="px-4 pb-20 sm:px-6">
        <div className="obsidian-card relative mx-auto max-w-5xl overflow-hidden rounded-[30px] px-6 py-12 text-center sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(91,140,255,0.28),transparent_70%)] blur-3xl"
          />
          <div className="relative z-10">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 font-mono text-[11px] text-slate-300">
              <Shield className="h-3.5 w-3.5 text-emerald-400" />
              Sıfır Reklam · Sıfır İzleyici · MIT Açık Mimari
            </div>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Kuantum Korumalı İletişime Şimdi Geçin
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Android APK&apos;yı saniyeler içinde indirin veya web uygulamasını doğrudan tarayıcınızdan
              başlatın.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <ShimmerButton onClick={onQuickDownload} className="px-7 py-3.5 text-[15px]">
                <Download className="h-4 w-4 text-[#9ec0ff]" />
                <span>Android APK İndir (v{manifest.latest_version})</span>
              </ShimmerButton>
              <a
                href={LIVE_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/[0.09]"
              >
                <span>Web Uygulamasını Aç</span>
                <ArrowUpRight className="h-4 w-4 text-slate-400" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.07] bg-[#040507] py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
          <div className="flex items-center gap-3">
            <QuantroLogo className="h-8 w-8" />
            <div>
              <div className="text-sm font-semibold text-white">Quantro Messenger</div>
              <div className="font-mono text-[11px] text-slate-500">
                v{manifest.latest_version} · Zero-Trust Quantum RSA Suite
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-slate-400">
            <a href="#mimari" className="hover:text-white">
              Kuantum Mimari
            </a>
            <a href="#ozellikler" className="hover:text-white">
              Özellikler
            </a>
            <a href="#apk-indir" className="hover:text-white">
              APK İndir
            </a>
            <a
              href={LIVE_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Canlı Uygulama
            </a>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px] text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Tüm Sistemler Aktif
          </div>
        </div>
      </footer>
    </>
  );
}
