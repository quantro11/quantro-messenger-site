import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCheck,
  Download,
  Eye,
  EyeOff,
  Lock,
  Radio,
  RefreshCw,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { LIVE_APP_URL, type ReleaseManifest } from '../../lib/release';
import { HeroSpotlight } from '../ui/Spotlight';
import { BackgroundBeams } from '../ui/BackgroundBeams';
import { ShimmerButton } from '../ui/ShimmerButton';
import { ContainerScroll } from '../ui/ContainerScroll';
import { BorderBeam } from '../ui/BorderBeam';
import { QuantroLogo } from '../ui/QuantroLogo';

type PreviewTab = 'chat' | 'bb84' | 'updater';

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

  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      {/* 21st.dev Atmospheric Dark Layers: Grid + HeroSpotlight + BackgroundBeams */}
      <div
        aria-hidden="true"
        className="bg-quantum-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_18%,black_30%,transparent_100%)]"
      />
      <HeroSpotlight className="-top-44 left-0 md:-top-24 md:left-48" fill="#5b8cff" />
      <BackgroundBeams className="opacity-65" />

      {/* Subtle ambient top horizon aura */}
      <div
        aria-hidden="true"
        className="animate-aurora pointer-events-none absolute top-[-140px] left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(91,140,255,0.22)_0%,rgba(139,127,240,0.1)_42%,transparent_72%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top Announcement Pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center"
        >
          <a
            href="#apk-indir"
            className="group inline-flex items-center gap-2 rounded-full border border-[#5b8cff]/30 bg-[#101522]/85 px-4 py-1.5 text-xs font-medium text-slate-200 shadow-[0_0_30px_-8px_rgba(91,140,255,0.5)] backdrop-blur-md transition-all hover:border-[#749eff]/50"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#749eff]" />
            <span>
              v{manifest.latest_version} Yayında — Gerçek NIST FIPS 203 ML-KEM-768 Post-Kuantum E2EE, Kurumsal Yönetim &amp; OTA
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover:translate-x-0.5" />
          </a>
        </motion.div>

        {/* Hero Headline */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="mx-auto mt-7 max-w-4xl text-center"
        >
          <h1 className="bg-gradient-to-b from-white via-[#eef3ff] to-[#8ea4cf] bg-clip-text text-4xl font-bold tracking-[-0.035em] text-transparent sm:text-6xl lg:text-[68px] lg:leading-[1.06]">
            Kuantum Çağı İçin Tasarlanan
            <br />
            <span className="bg-gradient-to-r from-[#749eff] via-[#a79bff] to-[#34d399] bg-clip-text text-transparent">
              Sıfır Güvenli Mesajlaşma.
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            Gerçek NIST FIPS 203 ML-KEM-768 Post-Kuantum KEM, RSA-OAEP-4096, ECDH Double Ratchet,
            Android FLAG_SECURE kalkanlı odalar, numarasız kurulumsuz misafir davetleri ve tek komut
            On-Premise Docker egemenliği — tek platformda.
          </p>
        </motion.div>

        {/* Dual Premium CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.16 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
        >
          <ShimmerButton onClick={onQuickDownload} className="px-7 py-3.5 text-[15px]">
            <Download className="h-4 w-4 text-[#8cb4ff]" />
            <span>Android APK İndir</span>
            <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
              v{manifest.latest_version}
            </span>
          </ShimmerButton>

          <a
            href={LIVE_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-6 py-3.5 text-[15px] font-medium text-slate-100 backdrop-blur-md transition-all hover:border-white/25 hover:bg-white/[0.09]"
          >
            <span>Web&apos;de Hemen Aç</span>
            <ArrowUpRight className="h-4 w-4 text-slate-400" />
          </a>
        </motion.div>

        {/* Spec Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[11.5px] text-slate-400"
        >
          <span className="inline-flex items-center gap-1.5">
            <Lock className="h-3.5 w-3.5 text-[#5b8cff]" /> NIST ML-KEM-768 + RSA-4096
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> SHA-256 İmzalı APK
          </span>
          <span className="inline-flex items-center gap-1.5">
            <RefreshCw className="h-3.5 w-3.5 text-[#a79bff]" /> Uygulama İçi Güncelleme
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Radio className="h-3.5 w-3.5 text-emerald-400" /> 115+ Otomatik Güvenlik Testi
          </span>
        </motion.div>

        {/* 21st.dev ContainerScroll + BorderBeam Interactive App Showcase */}
        <div className="mt-14 sm:mt-16">
          <ContainerScroll>
            <div className="obsidian-card relative overflow-hidden rounded-[26px] p-2 sm:p-3">
              <BorderBeam size={180} duration={9} colorFrom="#5b8cff" colorTo="#34d399" />
              <BorderBeam
                size={160}
                duration={9}
                delay={4.5}
                colorFrom="#8b7ff0"
                colorTo="#5b8cff"
                reverse
              />

              {/* Window Chrome & Interactive Tab Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-t-[19px] border-b border-white/[0.07] bg-[#0b0d13] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="ml-2 font-mono text-[11px] text-slate-400">
                    quantro-messenger.vercel.app
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Uygulama önizleme sekmeleri"
                  className="flex items-center gap-1 rounded-xl border border-white/[0.08] bg-black/40 p-1"
                >
                  {[
                    { id: 'chat' as const, label: 'Kuantum Sohbet' },
                    { id: 'bb84' as const, label: 'BB84 Simülatörü (Eğitim)' },
                    { id: 'updater' as const, label: 'Uygulama İçi Güncelleme' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={activeTab === tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-medium transition-all ${
                        activeTab === tab.id
                          ? 'bg-[#5b8cff]/20 text-white shadow-[inset_0_0_0_1px_rgba(91,140,255,0.45)]'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Interactive Mockup Canvas */}
              <div className="min-h-[410px] rounded-b-[19px] bg-[#080a0f]">
                {activeTab === 'chat' && (
                  <div className="grid min-h-[410px] grid-cols-1 md:grid-cols-[270px_1fr]">
                    {/* Sidebar */}
                    <div className="hidden flex-col border-r border-white/[0.07] bg-[#0c0e14] p-3 md:flex">
                      <div className="mb-3 flex items-center justify-between px-1">
                        <div className="flex items-center gap-2">
                          <QuantroLogo className="h-7 w-7" />
                          <span className="text-sm font-semibold text-white">Quantro</span>
                        </div>
                        <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                          QRSA1
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        {[
                          {
                            name: 'Dr. Elif Kaya',
                            msg: 'BB84 oturum tuzu doğrulandı 🔒',
                            time: '21:36',
                            active: true,
                            unread: 0,
                          },
                          {
                            name: 'Quantro AR-GE Çekirdek',
                            msg: `v${manifest.latest_version} OTA güncellemesi hazır 🚀`,
                            time: '21:14',
                            active: false,
                            unread: 2,
                          },
                          {
                            name: 'Kişisel Şifreli Notlar',
                            msg: 'RSA-4096 kurtarma özeti...',
                            time: 'Dün',
                            active: false,
                            unread: 0,
                          },
                        ].map((room) => (
                          <div
                            key={room.name}
                            className={`rounded-xl px-3 py-2.5 transition-colors ${
                              room.active
                                ? 'border border-[#5b8cff]/30 bg-[#5b8cff]/10'
                                : 'border border-transparent hover:bg-white/[0.03]'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-semibold text-slate-100">
                                {room.name}
                              </span>
                              <span className="font-mono text-[10px] text-slate-500">
                                {room.time}
                              </span>
                            </div>
                            <div className="mt-1 flex items-center justify-between gap-2">
                              <span className="truncate text-[11.5px] text-slate-400">
                                {room.msg}
                              </span>
                              {room.unread > 0 && (
                                <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#5b8cff] px-1 text-[10px] font-semibold text-white">
                                  {room.unread}
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-auto rounded-xl border border-white/[0.06] bg-white/[0.02] p-2.5">
                        <div className="font-mono text-[10px] text-slate-400">GÜVENLİK NUMARASI</div>
                        <div className="mt-1 font-mono text-[11px] tracking-wider text-emerald-300/90">
                          48291 04921 88310 67204
                        </div>
                      </div>
                    </div>

                    {/* Chat Pane */}
                    <div className="flex flex-col justify-between p-4 sm:p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-3">
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#5b8cff]/35 to-[#8b7ff0]/35 text-xs font-semibold text-white ring-1 ring-white/15">
                            EK
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5 text-sm font-semibold text-white">
                              Dr. Elif Kaya
                              <Lock className="h-3.5 w-3.5 text-emerald-400" />
                            </div>
                            <div className="text-[11px] text-emerald-400">
                              Çevrimiçi · Double Ratchet PFS aktif
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setInspectCipher((v) => !v)}
                          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                            inspectCipher
                              ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                              : 'border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/20'
                          }`}
                        >
                          {inspectCipher ? (
                            <EyeOff className="h-3.5 w-3.5" />
                          ) : (
                            <Eye className="h-3.5 w-3.5" />
                          )}
                          <span>{inspectCipher ? 'Düz Metni Göster' : 'Sunucunun Gördüğünü İncele'}</span>
                        </button>
                      </div>

                      <div className="my-5 space-y-3">
                        <div className="mx-auto w-fit rounded-full border border-white/[0.07] bg-white/[0.03] px-3 py-1 font-mono text-[10.5px] text-slate-400">
                          ANU QRNG Entropisi · 7.98 bit/byte · QBER %0.0
                        </div>

                        <div className="flex justify-start">
                          <div className="max-w-[82%] rounded-2xl rounded-bl-md border border-white/[0.07] bg-[#141720] px-4 py-2.5 text-sm text-slate-100">
                            {inspectCipher ? (
                              <code className="block break-all font-mono text-[11px] text-emerald-300/90">
                                QRSA1:eyJ2IjoxLCJhbGciOiJSU0EtT0FFUC00MDk2K0FFUy0yNTYtR0NNIiwiZGhQdWIiOiJFQ0RILVAyNTYiLCJjdCI6ImY4YTlkYzIx...==
                              </code>
                            ) : (
                              `Yeni v${manifest.latest_version} güncellemesini yeni APK indirmeden uygulama içi OTA ile 2 saniyede kurdum. WhatsApp sticker paketleri de aktarıldı!`
                            )}
                            <div className="mt-1 text-right font-mono text-[10px] text-slate-500">
                              21:34
                            </div>
                          </div>
                        </div>

                        <div className="flex justify-end">
                          <div className="max-w-[82%] rounded-2xl rounded-br-md border border-[#5b8cff]/35 bg-[#1e2f52] px-4 py-2.5 text-sm text-[#eef3ff]">
                            {inspectCipher ? (
                              <code className="block break-all font-mono text-[11px] text-[#9ec0ff]">
                                QRSA1:eyJ2IjoxLCJwZnMiOnRydWUsInFybmdTcmMiOiJhbnUtcXJuZyIsIml2IjoiM2U3YTE5ZGIiLCJzaWciOiJSU0EtUFNTIn0=
                              </code>
                            ) : (
                              'Harika! Sunucu yalnızca AES-256-GCM şifreli QRSA1 zarfını saklıyor; ne metin ne de 50 MB parçalı ekler asla çözülemiyor.'
                            )}
                            <div className="mt-1 flex items-center justify-end gap-1 font-mono text-[10px] text-[#9ec0ff]">
                              <span>21:36</span>
                              <CheckCheck className="h-3.5 w-3.5 text-[#749eff]" />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#10131b] px-3.5 py-2.5 text-xs text-slate-400">
                        <span>Mesaj yazın... (Shift+Enter yeni satır · 1.800+ emoji)</span>
                        <span className="rounded-lg bg-[#5b8cff] px-3 py-1 font-semibold text-white">
                          QRSA1 Gönder
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'bb84' && (
                  <div className="flex min-h-[410px] flex-col justify-between p-6">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.07] pb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-white">
                          Canlı BB84 QKD Oturum &amp; Dinleyici (Eve) Simülatörü
                        </h3>
                        <p className="mt-1 text-xs text-slate-400">
                          Shor–Preskill %11 QBER güvenlik eşiğiyle kuantum kanal bütünlüğünü test
                          edin.
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setEveActive(false)}
                          className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                            !eveActive
                              ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/40'
                              : 'bg-white/[0.05] text-slate-400 hover:text-white'
                          }`}
                        >
                          Temiz Kuantum Kanalı
                        </button>
                        <button
                          type="button"
                          onClick={() => setEveActive(true)}
                          className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                            eveActive
                              ? 'bg-rose-500/20 text-rose-300 ring-1 ring-rose-400/40'
                              : 'bg-white/[0.05] text-slate-400 hover:text-white'
                          }`}
                        >
                          Eve Dinleyici Müdahalesi
                        </button>
                      </div>
                    </div>

                    <div className="my-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5">
                        <div className="font-mono text-[10px] text-slate-400">KÜBİT SAYISI</div>
                        <div className="mt-1 font-mono text-xl font-semibold text-white">256 q</div>
                      </div>
                      <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5">
                        <div className="font-mono text-[10px] text-slate-400">QBER ORANI</div>
                        <div
                          className={`mt-1 font-mono text-xl font-semibold ${
                            eveDetected ? 'text-rose-400' : 'text-emerald-400'
                          }`}
                        >
                          %{qber.toFixed(1)}
                        </div>
                      </div>
                      <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5">
                        <div className="font-mono text-[10px] text-slate-400">GÜVENLİK EŞİĞİ</div>
                        <div className="mt-1 font-mono text-xl font-semibold text-[#749eff]">
                          ≤ %11.0
                        </div>
                      </div>
                      <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5">
                        <div className="font-mono text-[10px] text-slate-400">KANAL KARARI</div>
                        <div
                          className={`mt-1 flex items-center gap-1.5 text-sm font-semibold ${
                            eveDetected ? 'text-rose-400' : 'text-emerald-400'
                          }`}
                        >
                          {eveDetected ? (
                            <>
                              <ShieldAlert className="h-4 w-4" /> ANAHTAR İPTAL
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
                      className={`rounded-xl border p-4 text-xs leading-relaxed ${
                        eveDetected
                          ? 'border-rose-500/35 bg-rose-500/10 text-rose-200'
                          : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
                      }`}
                    >
                      {eveDetected
                        ? 'UYARI: Kanalda intercept-resend dinleyici (Eve) tespit edildi (QBER %24.8 > %11). Oturum tuzu otomatik olarak reddedildi ve yeni kuantum el sıkışma başlatıldı.'
                        : 'KANAL TEMİZ: Alice ve Bob polarizasyon bazları %100 eşleşti. 128-bit BB84 oturum tuzu HKDF-SHA-512 ile RSA-4096 + ECDH Double Ratchet anahtarına bağlandı.'}
                    </div>
                  </div>
                )}

                {activeTab === 'updater' && (
                  <div className="flex min-h-[410px] flex-col justify-between p-6">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.07] pb-4">
                      <div className="flex items-center gap-3">
                        <QuantroLogo className="h-11 w-11" />
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-base font-semibold text-white">
                              Uygulama İçi Güncelleme Merkezi
                            </h3>
                            <span className="rounded-full bg-[#5b8cff]/20 px-2.5 py-0.5 font-mono text-[10.5px] text-[#8cb4ff]">
                              v{manifest.latest_version}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-slate-400">
                            Ayarlar → Uygulama güncellemeleri · Android APK &amp; PWA senkron
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
                        <Shield className="h-3.5 w-3.5" /> SHA-256 Doğrulamalı
                      </span>
                    </div>

                    <div className="my-5 grid gap-4 md:grid-cols-2">
                      <div className="rounded-xl border border-white/[0.08] bg-[#0d1018] p-4">
                        <div className="font-mono text-[10.5px] text-[#749eff]">
                          OTA CANLI GÜNCELLEME + ANDROID KÖPRÜSÜ
                        </div>
                        <ul className="mt-3 space-y-2 text-xs text-slate-300">
                          {[
                            'Yeni APK indirmeden uygulama içinden OTA anlık önbellek güncellemesi',
                            'Canlı /api/updates + GitHub CI/CD ile uygulama ve tanıtım sitesi otomatik senkron',
                            'İlk kurulum için SHA-256 kriptografik doğrulamalı imzalı Android APK',
                            'Tek dokunuşla Android FileProvider Paket Yükleyici & önbellek temizleme köprüsü',
                          ].map((line) => (
                            <li key={line} className="flex items-start gap-2">
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0d1018] p-4">
                        <div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-white">
                              {manifest.apk.filename}
                            </span>
                            <span className="font-mono text-emerald-400">100%</span>
                          </div>
                          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                            <div className="h-full w-full rounded-full bg-gradient-to-r from-[#5b8cff] to-[#34d399]" />
                          </div>
                          <div className="mt-2 font-mono text-[10.5px] text-slate-400">
                            SHA-256: {manifest.apk.sha256.slice(0, 26)}…
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={onQuickDownload}
                          className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#5b8cff] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#749eff]"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>Resmi APK Paketini Şimdi İndir ({manifest.apk.size_label})</span>
                        </button>
                      </div>
                    </div>

                    <div className="font-mono text-[11px] text-slate-500">
                      Paket Kimliği: {manifest.apk.package_id} · İmza: APK Signature v2 + v3 · Min:{' '}
                      {manifest.apk.min_android}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </ContainerScroll>
        </div>
      </div>
    </section>
  );
}
