import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileCheck2,
  Globe,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import {
  GITHUB_REPO_URL,
  LIVE_APP_URL,
  downloadVerifiedApk,
  resolveAbsoluteApkUrl,
  type ReleaseManifest,
} from '../../lib/release';
import { BorderBeam } from '../ui/BorderBeam';
import { BackgroundBeams } from '../ui/BackgroundBeams';
import { CursorSpotlight } from '../ui/Spotlight';
import { ShimmerButton } from '../ui/ShimmerButton';
import { QrCodeSvg } from '../ui/QrCodeSvg';

type DownloadTab = 'android' | 'pwa' | 'changelog';

export function ApkDownloadSection({ manifest }: { manifest: ReleaseManifest }) {
  const [tab, setTab] = useState<DownloadTab>('android');
  const [downloading, setDownloading] = useState(false);
  const [progress, setProgress] = useState<{ percent: number; label: string } | null>(null);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [copiedSha, setCopiedSha] = useState(false);

  const apkAbsoluteUrl = useMemo(() => resolveAbsoluteApkUrl(manifest), [manifest]);
  const liveOtaBuild = manifest.ota?.build_id || `v${manifest.latest_version}`;

  const handleDownload = async () => {
    if (downloading) return;
    setDownloading(true);
    setDownloadError(null);
    setProgress({ percent: 4, label: 'SHA-256 doğrulamalı indirme hazırlanıyor...' });
    try {
      await downloadVerifiedApk(manifest, (st) => setProgress(st));
    } catch (err) {
      setDownloadError(
        err instanceof Error ? err.message : 'APK indirilemedi. Lütfen tekrar deneyin.',
      );
      setProgress(null);
    } finally {
      setDownloading(false);
    }
  };

  const handleCopySha = async () => {
    try {
      await navigator.clipboard.writeText(manifest.apk.sha256);
      setCopiedSha(true);
      setTimeout(() => setCopiedSha(false), 2400);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <section id="apk-indir" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#5b8cff]/30 bg-[#5b8cff]/10 px-3.5 py-1 font-mono text-[11px] text-[#8cb4ff]">
            <Smartphone className="h-3.5 w-3.5" /> RESMİ İNDİRME MERKEZİ
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Quantro Messenger&apos;ı İndir
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            İmzalı Android APK paketini doğrudan indirin; sonraki tüm sürümleri uygulama içi
            güncelleme merkezinden tek dokunuşla alın.
          </p>
        </div>

        {/* Main Premium Download Showcase Card */}
        <div className="obsidian-card relative mt-12 overflow-hidden rounded-[30px] p-6 sm:p-10">
          <BorderBeam size={220} duration={10} colorFrom="#5b8cff" colorTo="#34d399" />
          <BorderBeam
            size={180}
            duration={10}
            delay={5}
            colorFrom="#a79bff"
            colorTo="#5b8cff"
            reverse
          />
          <BackgroundBeams className="opacity-35" />
          <CursorSpotlight size={360} className="from-[#5b8cff]/25 via-emerald-400/10 to-transparent" />

          <div className="relative z-10">
            {/* Mode Switcher Tabs */}
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div
                role="tablist"
                aria-label="İndirme platformu seçimi"
                className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-white/[0.08] bg-black/45 p-1.5"
              >
                {[
                  { id: 'android' as const, label: 'Android APK (Önerilen)', icon: Smartphone },
                  { id: 'pwa' as const, label: 'Web / iOS / Masaüstü PWA', icon: Globe },
                  { id: 'changelog' as const, label: `Sürüm Notları (v${manifest.latest_version})`, icon: Sparkles },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={tab === item.id}
                      onClick={() => setTab(item.id)}
                      className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-[13px] ${
                        tab === item.id
                          ? 'bg-[#5b8cff] text-white shadow-[0_6px_20px_-4px_rgba(91,140,255,0.65)]'
                          : 'text-slate-400 hover:bg-white/[0.04] hover:text-white'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 font-mono text-xs text-emerald-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                <span>
                  {manifest.sync_source === 'live' ? 'Canlı Otomatik Senkron' : 'Doğrulandı'} ·{' '}
                  {liveOtaBuild}
                </span>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {tab === 'android' && (
                <motion.div
                  key="android"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 gap-8 lg:grid-cols-[1.25fr_0.9fr] lg:items-center"
                >
                  {/* Left: Hero APK Console */}
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Resmi İmzalı Paket · {manifest.release_date}
                    </div>

                    <h3 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      Quantro Messenger Android APK
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      APK&apos;yı <strong className="text-white">yalnızca bir kez</strong> kurun;
                      sonraki tüm özellikler, güvenlik yamaları ve arayüz yenilikleri yeni APK
                      indirmeye gerek kalmadan{' '}
                      <strong className="text-emerald-300">uygulama içinden OTA</strong> olarak
                      anında güncellenir.
                    </p>

                    {/* Real Metadata Spec Grid */}
                    <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {[
                        { label: 'SÜRÜM', val: `v${manifest.latest_version}` },
                        { label: 'DOSYA BOYUTU', val: manifest.apk.size_label },
                        { label: 'UYUMLULUK', val: 'Android 8.0+' },
                        { label: 'PAKET KİMLİĞİ', val: 'com.quantro' },
                      ].map((stat) => (
                        <div
                          key={stat.label}
                          className="rounded-2xl border border-white/[0.08] bg-black/40 p-3.5"
                        >
                          <div className="font-mono text-[10px] text-slate-500">{stat.label}</div>
                          <div className="mt-1 font-mono text-sm font-semibold text-white">
                            {stat.val}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Primary Download Action + Direct Fallback Link */}
                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <ShimmerButton
                        onClick={handleDownload}
                        disabled={downloading}
                        className="px-7 py-4 text-[15px]"
                      >
                        <Download className="h-4.5 w-4.5 text-[#9ec0ff]" />
                        <span>
                          {downloading
                            ? 'İndiriliyor & Doğrulanıyor...'
                            : `APK İndir — v${manifest.latest_version} (${manifest.apk.size_label})`}
                        </span>
                      </ShimmerButton>

                      <a
                        href={apkAbsoluteUrl}
                        download={manifest.apk.filename}
                        className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-5 py-3.5 text-xs font-medium text-slate-200 transition-colors hover:border-white/25 hover:bg-white/[0.08]"
                      >
                        <FileCheck2 className="h-4 w-4 text-emerald-400" />
                        <span>Doğrudan Bağlantı</span>
                      </a>
                    </div>

                    {/* Live Progress Bar */}
                    {progress && (
                      <div className="mt-5 rounded-2xl border border-[#5b8cff]/35 bg-[#0d1424]/90 p-4">
                        <div className="flex items-center justify-between text-xs font-medium">
                          <span className="flex items-center gap-2 text-slate-100">
                            {progress.percent === 100 ? (
                              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                            ) : (
                              <RefreshCw className="h-3.5 w-3.5 animate-spin text-[#749eff]" />
                            )}
                            {progress.label}
                          </span>
                          <span className="font-mono text-[#8cb4ff]">{progress.percent}%</span>
                        </div>
                        <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-white/10">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#5b8cff] to-emerald-400 transition-all duration-200"
                            style={{ width: `${progress.percent}%` }}
                          />
                        </div>
                      </div>
                    )}

                    {downloadError && (
                      <div className="mt-4 rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">
                        {downloadError}
                      </div>
                    )}

                    {/* SHA-256 Verification Box */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/[0.08] bg-black/45 px-4 py-3">
                      <div className="min-w-0 flex-1">
                        <div className="font-mono text-[10px] tracking-wider text-emerald-400">
                          SHA-256 DOĞRULAMA ÖZETİ ({manifest.apk.filename})
                        </div>
                        <code className="mt-0.5 block truncate font-mono text-[11.5px] text-slate-300">
                          {manifest.apk.sha256}
                        </code>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopySha}
                        className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/[0.1]"
                      >
                        {copiedSha ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" /> Kopyalandı
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" /> Kopyala
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Right: Scannable QR + 3-Step Install Guide */}
                  <div className="rounded-3xl border border-white/[0.09] bg-[#090b10]/90 p-6">
                    <div className="flex flex-col items-center text-center">
                      <QrCodeSvg value={apkAbsoluteUrl} size={156} />
                      <div className="mt-3 text-xs font-semibold text-white">
                        Telefon Kamerasıyla Tara &amp; İndir
                      </div>
                      <div className="mt-0.5 font-mono text-[10.5px] text-slate-400">
                        Doğrudan Android APK indirme bağlantısı
                      </div>
                    </div>

                    <div className="mt-6 space-y-3 border-t border-white/[0.08] pt-5">
                      <div className="font-mono text-[10.5px] tracking-wider text-[#749eff] uppercase">
                        3 Adımda Hızlı Kurulum
                      </div>
                      {[
                        {
                          n: '1',
                          t: 'APK Paketini İndirin',
                          d: 'Butona tıklayın veya QR kodu okutarak SHA-256 doğrulamalı paketi alın.',
                        },
                        {
                          n: '2',
                          t: 'Bilinmeyen Kaynakları Onaylayın',
                          d: 'Android tek seferlik kurulum izni isterse tarayıcınıza izin verin.',
                        },
                        {
                          n: '3',
                          t: 'Yeni APK İndirmeden OTA Güncel Kalın',
                          d: 'Sonraki tüm sürümler Ayarlar → Uygulama güncellemeleri üzerinden tek dokunuşla uygulama içi OTA olarak uygulanır.',
                        },
                      ].map((step) => (
                        <div key={step.n} className="flex items-start gap-3">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#5b8cff]/40 bg-[#5b8cff]/15 font-mono text-[11px] font-semibold text-[#8cb4ff]">
                            {step.n}
                          </span>
                          <div>
                            <div className="text-xs font-semibold text-white">{step.t}</div>
                            <div className="mt-0.5 text-[11.5px] leading-relaxed text-slate-400">
                              {step.d}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {tab === 'pwa' && (
                <motion.div
                  key="pwa"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 gap-6 md:grid-cols-2"
                >
                  <div className="rounded-2xl border border-white/[0.08] bg-black/40 p-6">
                    <div className="font-mono text-[11px] text-[#749eff]">
                      iOS · WINDOWS · macOS · LINUX
                    </div>
                    <h3 className="mt-2 text-xl font-bold text-white">
                      Kurulumsuz PWA Web Uygulaması
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      Quantro Messenger, Service Worker çevrimdışı kuyruğu ve IndexedDB kripto
                      kasasıyla tüm modern tarayıcılarda yerel uygulama gibi kurulur.
                    </p>
                    <ul className="mt-4 space-y-2 text-xs text-slate-300">
                      <li className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        iOS Safari: Paylaş → Ana Ekrana Ekle
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Chrome / Edge / Brave: Adres çubuğundaki &quot;Yükle&quot; simgesi
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Uygulama içi PWA Önbellek Yenileme ile anlık sürüm geçişi
                      </li>
                    </ul>
                    <a
                      href={LIVE_APP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#5b8cff] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#749eff]"
                    >
                      <span>quantro-messenger.vercel.app Aç</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>

                  <div className="flex flex-col items-center justify-center rounded-2xl border border-white/[0.08] bg-black/40 p-6 text-center">
                    <QrCodeSvg value={LIVE_APP_URL} size={156} />
                    <div className="mt-3 text-sm font-semibold text-white">
                      Web Uygulaması QR Kodu
                    </div>
                    <p className="mt-1 max-w-xs text-xs text-slate-400">
                      iOS veya herhangi bir tarayıcıdan kamerayla okutarak doğrudan kuantum şifreli
                      sohbeti başlatın.
                    </p>
                  </div>
                </motion.div>
              )}

              {tab === 'changelog' && (
                <motion.div
                  key="changelog"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-4"
                >
                  {manifest.releases.map((rel, idx) => (
                    <div
                      key={rel.version}
                      className={`rounded-2xl border p-5 ${
                        idx === 0
                          ? 'border-[#5b8cff]/35 bg-[#0e1526]/80'
                          : 'border-white/[0.07] bg-black/35'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="rounded-lg bg-[#5b8cff]/20 px-2.5 py-1 font-mono text-xs font-semibold text-[#8cb4ff]">
                            v{rel.version}
                          </span>
                          <h4 className="text-sm font-semibold text-white sm:text-base">
                            {rel.title}
                          </h4>
                        </div>
                        <span className="font-mono text-xs text-slate-400">{rel.date}</span>
                      </div>
                      <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-300">
                        {rel.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <div className="flex justify-end">
                    <a
                      href={`${GITHUB_REPO_URL}/releases`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-[#8cb4ff] hover:underline"
                    >
                      <span>Tüm GitHub Sürümleri</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Dedicated In-App Update Engine Spotlight Strip */}
        <div
          id="guncellemeler"
          className="mt-8 grid grid-cols-1 gap-4 rounded-3xl border border-white/[0.08] bg-[#0a0c12]/90 p-6 sm:p-8 lg:grid-cols-[1.2fr_1fr] lg:items-center"
        >
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
              <RefreshCw className="h-3.5 w-3.5" /> GERÇEK UYGULAMA İÇİ OTA GÜNCELLEME &amp; CANLI CI/CD
            </div>
            <h3 className="mt-3 text-2xl font-bold tracking-tight text-white">
              Her Sürümde Yeni APK İndirmeden Uygulama İçinden Güncelleyin
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Quantro Messenger v{manifest.latest_version} ile{' '}
              <strong className="text-slate-200">Ayarlar → Uygulama güncellemeleri</strong> bölümü
              yeni sürümleri doğrudan uygulama içinden{' '}
              <strong className="text-emerald-300">OTA (Over-The-Air)</strong> olarak indirir ve
              önbelleği anında yeniler. Tanıtım sitesindeki indirme linki ve sürüm kartı da canlı{' '}
              <code className="font-mono text-xs text-[#8cb4ff]">/api/updates</code> uç noktasıyla
              her CI dağıtımında otomatik senkronize olur.
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-black/50 p-4 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-white/[0.07] pb-2.5 text-slate-400">
              <span>GET /api/updates?current=21.0.0</span>
              <span className="text-emerald-400">200 OK · CORS</span>
            </div>
            <pre className="mt-3 overflow-x-auto text-[11px] leading-relaxed text-slate-300">
{`{
  "ok": true,
  "latest_version": "${manifest.latest_version}",
  "ota_update_available": true,
  "ota": {
    "build_id": "${liveOtaBuild}",
    "requires_apk_update": false
  },
  "apk": {
    "size_label": "${manifest.apk.size_label}",
    "sha256": "${manifest.apk.sha256.slice(0, 22)}..."
  }
}`}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
