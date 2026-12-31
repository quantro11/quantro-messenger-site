import React, { useState } from 'react';
import {
  ArrowUpRight,
  CheckCheck,
  Download,
  Eye,
  EyeOff,
  Lock,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { LIVE_APP_URL, type ReleaseManifest } from '../../lib/release';
import { QuantroLogo } from '../ui/QuantroLogo';

type PreviewTab = 'chat' | 'crypto' | 'ota';

export function HeroSection({
  manifest,
  onQuickDownload,
}: {
  manifest: ReleaseManifest;
  onQuickDownload: () => void;
}) {
  const [activeTab, setActiveTab] = useState<PreviewTab>('chat');
  const [inspectCipher, setInspectCipher] = useState(false);
  const [eveActive, setEveActive] = useState(false);

  const qber = eveActive ? 24.8 : 0.0;
  const eveDetected = qber > 11;
  const liveOtaBuild = manifest.ota?.build_id || `v${manifest.latest_version}`;

  return (
    <section className="border-b border-white/[0.08] pt-14 pb-20 sm:pt-20 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top Editorial Hero Block */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.35fr_0.85fr] lg:items-end">
          <div>
            <div className="font-mono text-xs text-zinc-400">
              v{manifest.latest_version} · NIST FIPS 203 ML-KEM-768 + RSA-4096 · Açık Kaynak (MIT)
            </div>
            <h1 className="mt-4 text-4xl font-semibold tracking-[-0.035em] text-white sm:text-5xl lg:text-[56px] lg:leading-[1.06]">
              Post-kuantum uçtan uca şifreli mesajlaşma.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-[17px]">
              Quantro Messenger, mesajları ve 50 MB&apos;a kadar dosya eklerini cihazdan çıkmadan
              önce <span className="text-zinc-200">ML-KEM-768</span>,{' '}
              <span className="text-zinc-200">RSA-OAEP-4096</span> ve{' '}
              <span className="text-zinc-200">ECDH Double Ratchet</span> ile şifreler. Sunucu düz
              metni hiçbir zaman görmez.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onQuickDownload}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#2563eb] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1d4ed8]"
              >
                <Download className="h-4 w-4" />
                <span>Android APK İndir</span>
                <span className="font-mono text-xs text-blue-100/80">
                  v{manifest.latest_version}
                </span>
              </button>

              <a
                href={LIVE_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/14 bg-white/[0.03] px-5 py-3 text-sm font-medium text-zinc-100 transition-colors hover:border-white/25 hover:bg-white/[0.07]"
              >
                <span>Web Uygulamasını Aç</span>
                <ArrowUpRight className="h-4 w-4 text-zinc-400" />
              </a>
            </div>
          </div>

          {/* Right Compact Technical Ledger */}
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08] font-mono">
            <div className="bg-[#111114] p-4">
              <dt className="text-[10.5px] tracking-wider text-zinc-500 uppercase">Post-Kuantum KEM</dt>
              <dd className="mt-1.5 text-sm font-medium text-white">ML-KEM-768</dd>
              <dd className="mt-0.5 text-[11px] text-zinc-400">1184 B pk / 1088 B ct</dd>
            </div>
            <div className="bg-[#111114] p-4">
              <dt className="text-[10.5px] tracking-wider text-zinc-500 uppercase">İleri Gizlilik</dt>
              <dd className="mt-1.5 text-sm font-medium text-white">Double Ratchet</dd>
              <dd className="mt-0.5 text-[11px] text-zinc-400">ECDH P-256 + HKDF-512</dd>
            </div>
            <div className="bg-[#111114] p-4">
              <dt className="text-[10.5px] tracking-wider text-zinc-500 uppercase">Otomatik Doğrulama</dt>
              <dd className="mt-1.5 text-sm font-medium text-white">112 / 112 Test</dd>
              <dd className="mt-0.5 text-[11px] text-zinc-400">Strict CSP · Zero-Leak</dd>
            </div>
            <div className="bg-[#111114] p-4">
              <dt className="text-[10.5px] tracking-wider text-zinc-500 uppercase">Güncelleme</dt>
              <dd className="mt-1.5 text-sm font-medium text-white">Uygulama İçi OTA</dd>
              <dd className="mt-0.5 text-[11px] text-zinc-400">SHA-256 bütünlük referansı</dd>
            </div>
          </dl>
        </div>

        {/* Flat, Honest Interactive Product Preview */}
        <div className="mt-14 overflow-hidden rounded-xl border border-white/[0.1] bg-[#111114]">
          {/* Header & Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#141418] px-4 py-3">
            <div className="flex items-center gap-2.5">
              <QuantroLogo className="h-5 w-5" />
              <span className="font-mono text-xs text-zinc-400">
                quantro-messenger.vercel.app
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Uygulama önizleme sekmeleri"
              className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#09090b] p-0.5"
            >
              {[
                { id: 'chat' as const, label: 'Şifreli Sohbet' },
                { id: 'crypto' as const, label: 'ML-KEM-768 & BB84' },
                { id: 'ota' as const, label: 'OTA Güncelleme' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`cursor-pointer rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-white/[0.1] text-white'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Preview Body */}
          <div className="min-h-[390px] bg-[#0c0c0f]">
            {activeTab === 'chat' && (
              <div className="grid min-h-[390px] grid-cols-1 md:grid-cols-[260px_1fr]">
                {/* Left Sidebar */}
                <div className="hidden flex-col border-r border-white/[0.08] bg-[#101014] p-3 md:flex">
                  <div className="mb-3 flex items-center justify-between px-1">
                    <span className="font-mono text-[11px] font-medium text-zinc-400">
                      SOHBETLER · İŞ
                    </span>
                    <span className="font-mono text-[10px] text-emerald-400">ML-KEM-768</span>
                  </div>

                  <div className="space-y-1">
                    {[
                      {
                        name: 'Mert Aydın',
                        msg: 'Sözleşme revizyonunu yükledim.',
                        time: '14:22',
                        active: true,
                        unread: 0,
                      },
                      {
                        name: 'Hukuk & Uyum',
                        msg: 'KVKK denetim kaydı indirildi.',
                        time: '13:45',
                        active: false,
                        unread: 2,
                      },
                      {
                        name: 'Kişisel Notlar',
                        msg: 'Kurtarma yedeği (.qbackup)',
                        time: 'Dün',
                        active: false,
                        unread: 0,
                      },
                    ].map((room) => (
                      <div
                        key={room.name}
                        className={`rounded-lg px-3 py-2.5 ${
                          room.active
                            ? 'bg-white/[0.07] text-white'
                            : 'text-zinc-300 hover:bg-white/[0.03]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium">{room.name}</span>
                          <span className="font-mono text-[10px] text-zinc-500">{room.time}</span>
                        </div>
                        <div className="mt-1 flex items-center justify-between gap-2">
                          <span className="truncate text-[11.5px] text-zinc-400">{room.msg}</span>
                          {room.unread > 0 && (
                            <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#2563eb] px-1 text-[10px] font-semibold text-white">
                              {room.unread}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto rounded-lg border border-white/[0.07] bg-[#09090b] p-2.5">
                    <div className="font-mono text-[10px] text-zinc-500">GÜVENLİK NUMARASI</div>
                    <div className="mt-1 font-mono text-[11px] tracking-wider text-zinc-300">
                      48291 04921 88310 67204
                    </div>
                  </div>
                </div>

                {/* Right Chat Pane */}
                <div className="flex flex-col justify-between p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-zinc-800 text-xs font-semibold text-zinc-200">
                        MA
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 text-sm font-medium text-white">
                          <span>Mert Aydın</span>
                          <Lock className="h-3.5 w-3.5 text-emerald-400" />
                        </div>
                        <div className="font-mono text-[11px] text-zinc-400">
                          ML-KEM-768 + Double Ratchet · Kalkanlı Oda
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setInspectCipher((v) => !v)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                        inspectCipher
                          ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                          : 'border-white/12 bg-white/[0.03] text-zinc-300 hover:bg-white/[0.07]'
                      }`}
                    >
                      {inspectCipher ? (
                        <EyeOff className="h-3.5 w-3.5" />
                      ) : (
                        <Eye className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {inspectCipher ? 'Çözülmüş Metni Göster' : 'Sunucunun Gördüğü Zarfı İncele'}
                      </span>
                    </button>
                  </div>

                  <div className="my-5 space-y-3">
                    <div className="flex justify-start">
                      <div className="max-w-[82%] rounded-xl rounded-bl-sm border border-white/[0.08] bg-[#16161b] px-4 py-2.5 text-sm text-zinc-100">
                        {inspectCipher ? (
                          <code className="block break-all font-mono text-[11px] text-emerald-300/90">
                            QRSA1:{'{"v":2,"kem":"ML-KEM-768","pqk":{"u1":"1088B_ct..."},"dhPub":"P-256","ct":"f8a9dc21...=="}'}
                          </code>
                        ) : (
                          'Sözleşme revizyonunu şifreli ek olarak gönderdim. Ekran görüntüsü koruması bu odada açık.'
                        )}
                        <div className="mt-1 text-right font-mono text-[10px] text-zinc-500">
                          14:21
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <div className="max-w-[82%] rounded-xl rounded-br-sm bg-[#1d3a6e] px-4 py-2.5 text-sm text-zinc-50">
                        {inspectCipher ? (
                          <code className="block break-all font-mono text-[11px] text-blue-200/90">
                            QRSA1:{'{"v":2,"alg":"AES-256-GCM","aad":"room:8f4c","pfs":true,"sig":"RSA-PSS-4096"}'}
                          </code>
                        ) : (
                          'Aldım, inceliyorum. Müvekkile tek kullanımlık misafir davet linkini de birazdan açarım.'
                        )}
                        <div className="mt-1 flex items-center justify-end gap-1 font-mono text-[10px] text-blue-200/80">
                          <span>14:22</span>
                          <CheckCheck className="h-3.5 w-3.5 text-blue-300" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#111115] px-3.5 py-2.5 text-xs text-zinc-500">
                    <span>Mesaj yazın... (Shift+Enter yeni satır)</span>
                    <span className="rounded-md bg-[#2563eb] px-3 py-1 font-medium text-white">
                      Gönder
                    </span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'crypto' && (
              <div className="flex min-h-[390px] flex-col justify-between p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
                  <div>
                    <h2 className="text-base font-semibold text-white">
                      NIST FIPS 203 ML-KEM-768 &amp; BB84 Eğitim Simülatörü
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                      Gerçek mesaj şifreleme ML-KEM-768 + RSA-OAEP-4096 hibrit kapsülleme ile
                      çalışır. Aşağıdaki BB84 aracı Shor–Preskill %11 QBER eşiğini gösteren eğitim
                      ve test simülatörüdür.
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setEveActive(false)}
                      className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                        !eveActive
                          ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                          : 'border-white/10 text-zinc-400 hover:text-white'
                      }`}
                    >
                      Temiz Kanal
                    </button>
                    <button
                      type="button"
                      onClick={() => setEveActive(true)}
                      className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                        eveActive
                          ? 'border-rose-500/40 bg-rose-500/15 text-rose-300'
                          : 'border-white/10 text-zinc-400 hover:text-white'
                      }`}
                    >
                      Dinleyici Müdahalesi (Eve)
                    </button>
                  </div>
                </div>

                <div className="my-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-3.5">
                    <div className="font-mono text-[10px] text-zinc-500">AKTİF KEM</div>
                    <div className="mt-1 font-mono text-base font-semibold text-white">
                      ML-KEM-768
                    </div>
                  </div>
                  <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-3.5">
                    <div className="font-mono text-[10px] text-zinc-500">SİMÜLASYON QBER</div>
                    <div
                      className={`mt-1 font-mono text-base font-semibold ${
                        eveDetected ? 'text-rose-400' : 'text-emerald-400'
                      }`}
                    >
                      %{qber.toFixed(1)}
                    </div>
                  </div>
                  <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-3.5">
                    <div className="font-mono text-[10px] text-zinc-500">EŞİK DEĞER</div>
                    <div className="mt-1 font-mono text-base font-semibold text-zinc-200">
                      ≤ %11.0
                    </div>
                  </div>
                  <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-3.5">
                    <div className="font-mono text-[10px] text-zinc-500">SİMÜLATÖR KARARI</div>
                    <div
                      className={`mt-1 flex items-center gap-1.5 text-sm font-semibold ${
                        eveDetected ? 'text-rose-400' : 'text-emerald-400'
                      }`}
                    >
                      {eveDetected ? (
                        <>
                          <ShieldAlert className="h-4 w-4" /> İPTAL EDİLDİ
                        </>
                      ) : (
                        <>
                          <ShieldCheck className="h-4 w-4" /> DOĞRULANDI
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div
                  className={`rounded-lg border p-3.5 text-xs leading-relaxed ${
                    eveDetected
                      ? 'border-rose-500/30 bg-rose-500/10 text-rose-200'
                      : 'border-white/[0.08] bg-[#111114] text-zinc-300'
                  }`}
                >
                  {eveDetected
                    ? 'Simülasyon sonucu: Intercept-resend müdahalesi QBER değerini %24.8 seviyesine çıkardı (>%11). Oturum tuzu reddedildi.'
                    : 'Gerçek iletimde tüm mesaj anahtarları NIST SP 800-227 hibrit birleştirici (HKDF-SHA-512) ile ML-KEM-768 + RSA-OAEP-4096 üzerinden türetilir.'}
                </div>
              </div>
            )}

            {activeTab === 'ota' && (
              <div className="flex min-h-[390px] flex-col justify-between p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
                  <div>
                    <h2 className="text-base font-semibold text-white">
                      Uygulama İçi OTA Güncelleme &amp; Canlı CI Senkronu
                    </h2>
                    <p className="mt-1 text-xs text-zinc-400">
                      Android APK yalnızca bir kez kurulur; sonraki güncellemeler Ayarlar →
                      Uygulama güncellemeleri üzerinden doğrudan alınır.
                    </p>
                  </div>
                  <span className="font-mono text-xs text-emerald-400">{liveOtaBuild}</span>
                </div>

                <div className="my-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-4 font-mono text-xs">
                    <div className="flex items-center justify-between border-b border-white/[0.07] pb-2 text-zinc-400">
                      <span>GET /api/updates?current=23.0.0</span>
                      <span className="text-emerald-400">200 OK</span>
                    </div>
                    <pre className="mt-3 overflow-x-auto text-[11px] leading-relaxed text-zinc-300">
{`{
  "latest_version": "${manifest.latest_version}",
  "update_available": true,
  "ota": {
    "build_id": "${liveOtaBuild}",
    "requires_apk_update": false
  },
  "apk": {
    "filename": "${manifest.apk.filename}",
    "sha256": "${manifest.apk.sha256.slice(0, 20)}..."
  }
}`}
                    </pre>
                  </div>

                  <div className="flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#111114] p-4">
                    <div className="space-y-2.5 text-xs leading-relaxed text-zinc-300">
                      <p>
                        <strong className="text-white">1. Arka plan denetimi:</strong> Uygulama
                        açılışında sürüm ve build kimliğini kontrol eder.
                      </p>
                      <p>
                        <strong className="text-white">2. Tek dokunuşla OTA:</strong> Service Worker
                        ve Android WebView önbelleği anahtarlarınız korunarak yenilenir.
                      </p>
                      <p>
                        <strong className="text-white">3. İmzalı ilk kurulum:</strong> APK
                        paketleri sürüm referansındaki SHA-256 değeriyle karşılaştırılır; APK imzası ayrı bir kontroldür.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={onQuickDownload}
                      className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#2563eb] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1d4ed8]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>İndirme Bölümüne Git ({manifest.apk.size_label})</span>
                    </button>
                  </div>
                </div>

                <div className="font-mono text-[11px] text-zinc-500">
                  {manifest.apk.package_id} · Bildirilen imza: {manifest.apk.signed_schemes?.join(" / ") || "belirtilmemiş"} · {manifest.apk.min_android}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
