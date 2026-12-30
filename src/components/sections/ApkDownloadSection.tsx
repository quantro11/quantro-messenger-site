import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileCheck2,
  RefreshCw,
} from 'lucide-react';
import {
  GITHUB_REPO_URL,
  LIVE_APP_URL,
  downloadVerifiedApk,
  resolveAbsoluteApkUrl,
  type ReleaseManifest,
} from '../../lib/release';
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
    <section id="apk-indir" className="border-b border-white/[0.08] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="font-mono text-xs text-zinc-500">04 / İNDİRME &amp; GÜNCELLEME</div>
            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-white sm:text-3xl">
              Quantro Messenger paket bilgileri.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Android sürüm bilgileri aşağıdadır. Bu paket bilgileri bağımsız güvenlik doğrulaması
              değildir; inceleme tamamlanmadan hassas veya kişisel bilgiler için kullanmayın.
            </p>
          </div>
          <div className="font-mono text-xs text-zinc-400">
            Son derleme: <span className="text-zinc-200">{liveOtaBuild}</span> ·{' '}
            {manifest.release_date}
          </div>
        </div>

        {/* Clean Tabbed Download Console */}
        <div className="mt-8 overflow-hidden rounded-xl border border-white/[0.1] bg-[#111114]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#141418] px-5 py-3">
            <div
              role="tablist"
              aria-label="İndirme platformu seçimi"
              className="flex flex-wrap gap-1"
            >
              {[
                { id: 'android' as const, label: 'Android APK' },
                { id: 'pwa' as const, label: 'Web / iOS / Masaüstü PWA' },
                { id: 'changelog' as const, label: `Sürüm Notları (v${manifest.latest_version})` },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === item.id}
                  onClick={() => setTab(item.id)}
                  className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    tab === item.id
                      ? 'bg-white/[0.1] text-white'
                      : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <span className="font-mono text-[11px] text-zinc-500">
              {manifest.sync_source === 'live' ? 'Canlı sürüm bilgisi' : manifest.sync_source === 'local' ? 'Yerel paket bilgisi' : 'Yedek sürüm bilgisi'}
            </span>
          </div>

          <div className="p-6 sm:p-8">
            {tab === 'android' && (
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.3fr_0.85fr] lg:items-start">
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    Android APK — v{manifest.latest_version}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    APK imzası yayın bilgilerinde bildirilir. SHA-256 özet bilgisi imza veya güvenlik
                    denetimi yerine geçmez. Kurulum sonrası güncelleme menüsü olarak{' '}
                    <span className="text-zinc-200">Ayarlar → Uygulama güncellemeleri</span>{' '}
                    bildirilir; güncelleme kullanılabilirliği bağımsız olarak doğrulanmadı.
                  </p>

                  {/* Metadata Grid */}
                  <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-white/[0.08] bg-white/[0.08] font-mono sm:grid-cols-4">
                    {[
                      { label: 'SÜRÜM', val: `v${manifest.latest_version}` },
                      { label: 'BOYUT', val: manifest.apk.size_label },
                      { label: 'MİN. ANDROID', val: 'Android 8.0+' },
                      { label: 'PAKET', val: 'com.quantro' },
                    ].map((stat) => (
                      <div key={stat.label} className="bg-[#0c0c0f] p-3">
                        <dt className="text-[10px] text-zinc-500">{stat.label}</dt>
                        <dd className="mt-1 text-xs font-medium text-white">{stat.val}</dd>
                      </div>
                    ))}
                  </dl>

                  {/* Primary & Direct Download Buttons */}
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleDownload}
                      disabled={downloading}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#2563eb] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <Download className="h-4 w-4" />
                      <span>
                        {downloading
                          ? 'İndiriliyor ve doğrulanıyor...'
                          : `APK İndir — v${manifest.latest_version} (${manifest.apk.size_label})`}
                      </span>
                    </button>

                    <a
                      href={apkAbsoluteUrl}
                      download={manifest.apk.filename}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/14 bg-white/[0.03] px-4 py-3 text-xs font-medium text-zinc-200 transition-colors hover:bg-white/[0.07]"
                    >
                      <FileCheck2 className="h-4 w-4 text-zinc-400" />
                      <span>Doğrudan Bağlantı (özet kontrolü yok)</span>
                    </a>
                  </div>

                  {progress && (
                    <div className="mt-4 rounded-lg border border-white/10 bg-[#0c0c0f] p-3.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-2 text-zinc-200">
                          {progress.percent === 100 ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                          ) : (
                            <RefreshCw className="h-3.5 w-3.5 animate-spin text-blue-400" />
                          )}
                          {progress.label}
                        </span>
                        <span className="font-mono text-zinc-400">{progress.percent}%</span>
                      </div>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-[#2563eb] transition-all duration-200"
                          style={{ width: `${progress.percent}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {downloadError && (
                    <div className="mt-4 rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">
                      {downloadError}
                    </div>
                  )}

                  {/* SHA-256 Hash Row */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/[0.08] bg-[#0c0c0f] px-3.5 py-2.5">
                    <div className="min-w-0 flex-1">
                      <div className="font-mono text-[10px] text-zinc-500">
                        SHA-256 ({manifest.apk.filename})
                      </div>
                      <code className="mt-0.5 block truncate font-mono text-[11px] text-zinc-300">
                        {manifest.apk.sha256}
                      </code>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopySha}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:bg-white/[0.08]"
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

                {/* Right: QR + Concise 3-Step Install */}
                <div className="rounded-xl border border-white/[0.08] bg-[#0c0c0f] p-5">
                  <div className="flex flex-col items-center text-center">
                    <QrCodeSvg value={apkAbsoluteUrl} size={148} />
                    <div className="mt-3 text-xs font-medium text-white">
                      Telefon kamerasıyla tara ve indir
                    </div>
                    <div className="mt-0.5 font-mono text-[10.5px] text-zinc-500">
                      {manifest.apk.filename}
                    </div>
                  </div>

                  <ol className="mt-5 space-y-2.5 border-t border-white/[0.08] pt-4 text-xs leading-relaxed text-zinc-400">
                    <li>
                      <strong className="text-zinc-200">1. Paketi indirin:</strong> Butona tıklayın
                      veya QR kodu okutun.
                    </li>
                    <li>
                      <strong className="text-zinc-200">2. Kurulumu onaylayın:</strong> Android
                      isterse tarayıcınız için tek seferlik yükleme izni verin.
                    </li>
                    <li>
                      <strong className="text-zinc-200">3. OTA ile güncel kalın:</strong> Sonraki
                      güncellemeler uygulama içinden doğrudan kurulur.
                    </li>
                  </ol>
                </div>
              </div>
            )}

            {tab === 'pwa' && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="rounded-xl border border-white/[0.08] bg-[#0c0c0f] p-6">
                  <div className="font-mono text-[11px] text-zinc-500">
                    iOS · WINDOWS · macOS · LINUX
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-white">
                    Kurulumsuz PWA Web Uygulaması
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    Service Worker çevrimdışı kuyruğu ve IndexedDB anahtar kasasıyla modern
                    tarayıcılarda uygulama penceresi olarak çalışır.
                  </p>
                  <ul className="mt-4 space-y-2 text-xs text-zinc-300">
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      iOS Safari: Paylaş → Ana Ekrana Ekle
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Chrome / Edge / Brave: Adres çubuğundaki Yükle simgesi
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Otomatik önbellek yenileme ile her zaman son sürüm
                    </li>
                  </ul>
                  <a
                    href={LIVE_APP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-1.5 rounded-lg bg-[#2563eb] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1d4ed8]"
                  >
                    <span>quantro-messenger.vercel.app Aç</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>

                <div className="flex flex-col items-center justify-center rounded-xl border border-white/[0.08] bg-[#0c0c0f] p-6 text-center">
                  <QrCodeSvg value={LIVE_APP_URL} size={148} />
                  <div className="mt-3 text-xs font-medium text-white">Web Uygulaması QR Kodu</div>
                  <p className="mt-1 max-w-xs text-xs text-zinc-400">
                    iOS veya herhangi bir mobil tarayıcıdan kamerayla okutarak doğrudan açın.
                  </p>
                </div>
              </div>
            )}

            {tab === 'changelog' && (
              <div className="space-y-4">
                {manifest.releases.map((rel, idx) => (
                  <div
                    key={rel.version}
                    className={`rounded-xl border p-5 ${
                      idx === 0
                        ? 'border-white/15 bg-[#15151a]'
                        : 'border-white/[0.07] bg-[#0c0c0f]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="rounded border border-white/12 bg-white/[0.05] px-2 py-0.5 font-mono text-xs font-medium text-white">
                          v{rel.version}
                        </span>
                        <h4 className="text-sm font-semibold text-white">{rel.title}</h4>
                      </div>
                      <span className="font-mono text-xs text-zinc-500">{rel.date}</span>
                    </div>
                    <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-zinc-300">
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
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-300 hover:text-white"
                  >
                    <span>GitHub Sürümleri</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
