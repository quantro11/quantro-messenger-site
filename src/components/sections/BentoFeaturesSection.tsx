import React from 'react';
import { motion } from 'framer-motion';
import {
  FileLock2,
  Globe2,
  Lock,
  PhoneCall,
  RefreshCw,
  ShieldCheck,
  Smile,
  Sparkles,
} from 'lucide-react';
import { GlowingEffect } from '../ui/GlowingEffect';
import { CursorSpotlight } from '../ui/Spotlight';

interface BentoCardProps {
  className?: string;
  badge: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  children?: React.ReactNode;
}

function BentoCard({ className = '', badge, title, description, icon, children }: BentoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45 }}
      className={`group relative rounded-3xl border border-white/[0.08] bg-[#0a0c11]/90 p-6 transition-colors hover:border-white/[0.15] ${className}`}
    >
      {/* 21st.dev Cursor-Tracking Glowing Border + Spotlight */}
      <GlowingEffect spread={46} proximity={84} borderWidth={1.6} />
      <CursorSpotlight size={260} className="from-[#5b8cff]/20 via-[#8b7ff0]/10 to-transparent" />

      <div className="relative z-10 flex h-full flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#749eff]">
              {icon}
            </div>
            <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10.5px] text-slate-400">
              {badge}
            </span>
          </div>

          <h3 className="mt-4 text-lg font-semibold tracking-tight text-white">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">{description}</p>
        </div>

        {children && <div className="mt-5">{children}</div>}
      </div>
    </motion.div>
  );
}

export function BentoFeaturesSection() {
  return (
    <section id="ozellikler" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
            <Sparkles className="h-3.5 w-3.5" /> KURUMSAL SINIF YETENEKLER
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Güvenlikten Ödün Vermeyen Amiral Gemisi Deneyim
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Alıştığınız modern mesajlaşma ergonomisi, sıfır harici CDN ve askeri düzeyde kuantum
            kriptografi ile birleşiyor.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-6">
          {/* Card 1 — Large 4 cols */}
          <BentoCard
            className="md:col-span-4"
            badge="QRSA1 + PFS"
            icon={<Lock className="h-5 w-5" />}
            title="RSA-4096, ECDH Double Ratchet & 60 Haneli Güvenlik Numarası"
            description="Her konuşmada ileriye dönük gizlilik (PFS) ile anahtarlar her mesajda ilerler, eski zincir anahtarları bellekten sıfırlanır. İki taraf 60 haneli deterministik Güvenlik Numarasıyla kimliğini doğrulayabilir."
          >
            <div className="grid grid-cols-3 gap-2 rounded-2xl border border-white/[0.07] bg-black/40 p-3 font-mono text-xs text-emerald-300/90 sm:grid-cols-6">
              {['48291', '04921', '88310', '67204', '19385', '72014'].map((seg) => (
                <div
                  key={seg}
                  className="rounded-lg border border-white/[0.06] bg-white/[0.03] py-2 text-center tracking-wider"
                >
                  {seg}
                </div>
              ))}
            </div>
          </BentoCard>

          {/* Card 2 — 2 cols */}
          <BentoCard
            className="md:col-span-2"
            badge="FLAG_SECURE · ANONİM DAVET"
            icon={<ShieldCheck className="h-5 w-5 text-emerald-400" />}
            title="Kalkanlı Gizli Odalar & Numarasız Davet Linkleri"
            description="Android FLAG_SECURE ekran görüntüsü engeli, dinamik filigran, 30 sn pano temizleme ve telefon numarası paylaşmadan AES-256-GCM şifreli tek kullanımlık davet linkleri."
          >
            <div className="space-y-1.5 rounded-2xl border border-white/[0.07] bg-black/40 p-3 font-mono text-[11px]">
              <div className="flex items-center justify-between text-slate-300">
                <span>script-src</span>
                <span className="text-emerald-400">&apos;self&apos;</span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span>connect-src</span>
                <span className="text-emerald-400">&apos;self&apos;</span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span>Session Cookie</span>
                <span className="text-[#749eff]">HttpOnly · Strict</span>
              </div>
            </div>
          </BentoCard>

          {/* Card 3 — 2 cols */}
          <BentoCard
            className="md:col-span-2"
            badge="DTLS-SRTP · AYNASIZ"
            icon={<PhoneCall className="h-5 w-5 text-[#a79bff]" />}
            title="Aynasız HD Görüntülü Arama & Kayan Bildirimler"
            description="Aynalama olmadan gerçek görüntü, canlı ön/arka kamera değişimi, WhatsApp tarzı okunabilir bildirimler, hızlı yanıt ve tek tıkla arama reddetme mesajları."
          >
            <div className="flex items-center justify-between rounded-2xl border border-white/[0.07] bg-black/40 px-4 py-3">
              <div className="flex items-end gap-1">
                {[12, 22, 16, 28, 19, 25, 14, 21, 12].map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${h}px` }}
                    className="w-1.5 rounded-full bg-gradient-to-t from-[#5b8cff] to-emerald-400 opacity-85"
                  />
                ))}
              </div>
              <span className="font-mono text-[11px] text-emerald-300">IP Korumalı · HD</span>
            </div>
          </BentoCard>

          {/* Card 4 — 2 cols */}
          <BentoCard
            className="md:col-span-2"
            badge="50 MB CHUNKED"
            icon={<FileLock2 className="h-5 w-5 text-[#749eff]" />}
            title="50 MB Parçalı E2EE Medya & Tek Seferlik"
            description="Fotoğraf, video ve belgeler yüklenmeden önce 2 MB'lık parçalar hâlinde AES-256-GCM + SHA-256 ile cihazda şifrelenir. Tek seferlik görüntüleme dahildir."
          >
            <div className="space-y-2 rounded-2xl border border-white/[0.07] bg-black/40 p-3">
              <div className="flex items-center justify-between font-mono text-[10.5px] text-slate-300">
                <span>QRSA1-CHUNK #01..#25</span>
                <span className="text-emerald-400">SHA-256 OK</span>
              </div>
              <div className="grid grid-cols-5 gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <div
                    key={n}
                    className="h-2 rounded-full bg-gradient-to-r from-[#5b8cff] to-[#34d399]"
                  />
                ))}
              </div>
            </div>
          </BentoCard>

          {/* Card 5 — 2 cols */}
          <BentoCard
            className="md:col-span-2"
            badge="İŞ · AİLE · GÖREV · ARAMA"
            icon={<Smile className="h-5 w-5 text-amber-300" />}
            title="Çalışma Alanları, E2EE Görevler & Sesli Döküm Arama"
            description="İş/Aile/Kişisel alan profilleri, sohbet içi şifreli görev kartları, cihaz içi küresel metin/sesli döküm arama, WhatsApp sticker aktarımı ve zamanlanmış mesajlar."
          >
            <div className="flex flex-wrap gap-1.5">
              {['🔒', '⚛️', '🇹🇷', '🛡️', '🚀', '✨', '❤️‍🔥'].map((em) => (
                <span
                  key={em}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-sm"
                >
                  {em}
                </span>
              ))}
              <span className="inline-flex items-center gap-1 rounded-xl border border-[#5b8cff]/30 bg-[#5b8cff]/10 px-2.5 font-mono text-[10.5px] text-[#8cb4ff]">
                <Globe2 className="h-3 w-3" /> 10 Dil
              </span>
            </div>
          </BentoCard>

          {/* Card 6 — Full 6 cols highlighting the new In-App Update Engine */}
          <BentoCard
            className="md:col-span-6"
            badge="YENİ · v23.0.0 OTA"
            icon={<RefreshCw className="h-5 w-5 text-emerald-400" />}
            title="APK Gerektirmeyen Uygulama İçi OTA Güncelleme & Otomatik CI Senkronu"
            description="Yeni bir güncelleme çıktığında her defasında yeni APK indirmeye son: Ayarlar → Uygulama güncellemeleri üzerinden tek dokunuşla OTA olarak uygulama içinden güncelleyin. Tanıtım sitesi ve indirme bağlantıları da CI/CD ile otomatik senkronize kalır."
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                {
                  step: '01 · OTA İNDİR',
                  title: 'Yeni APK Gerekmez',
                  sub: 'Uygulama açılışta /api/updates build kimliğini denetler, yeni sürümleri doğrudan önbelleğe çeker.',
                },
                {
                  step: '02 · DOĞRULA',
                  title: 'SHA-256 & Otomatik CI',
                  sub: 'Her sürümde APK CI/CD ile yeniden imzalanır, SHA-256 özeti ve canlı indirme bağlantısı otomatik güncellenir.',
                },
                {
                  step: '03 · UYGULA',
                  title: 'Anında Yenileme',
                  sub: 'Android WebView önbelleği ve Service Worker tek dokunuşla tazelenir, mesajlarınız ve anahtarlarınız korunur.',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-white/[0.07] bg-black/35 p-4"
                >
                  <div className="font-mono text-[10.5px] font-semibold text-[#749eff]">
                    {item.step}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-white">{item.title}</div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{item.sub}</p>
                </div>
              ))}
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}
