import React, { useState } from 'react';
import { ArrowUpRight, ChevronDown, Download, Github } from 'lucide-react';
import { GITHUB_REPO_URL, LIVE_APP_URL, type ReleaseManifest } from '../../lib/release';
import { QuantroLogo } from '../ui/QuantroLogo';

const FAQ_ITEMS = [
  {
    q: 'Quantro Messenger mesajlarımı sunucu okuyabilir mi?',
    a: 'Hayır. Tüm metinler, yanıtlar, görev kartları ve 50 MB\'a kadar dosya ekleri cihazınızda NIST FIPS 203 ML-KEM-768 + RSA-OAEP-4096 + ECDH Double Ratchet + AES-256-GCM ile şifrelenir. Sunucu yalnızca şifreli zarfları taşır ve saklar.',
  },
  {
    q: 'Android APK paketinin bütünlüğünü nasıl doğrulayabilirim?',
    a: 'İndirme bölümündeki yerel dosya kontrolü boyutu ve SHA-256 özetini yayımlanan sürüm kaydıyla karşılaştırır. APK imzası ve yayımcı sertifikası ayrı doğrulanmalıdır; referansla eşleşme tek başına kurulum güvenliği kanıtı değildir.',
  },
  {
    q: 'Her güncellemede yeniden APK indirmem gerekir mi?',
    a: 'Her zaman değil. Sürüm kaydında APK güncellemesi gerekiyor mu kontrol edin. OTA önbellek yenilemesi yerel Android paketi veya imzası değişikliklerinin yerine geçmez.',
  },
  {
    q: 'iPhone veya masaüstünde nasıl kullanılır?',
    a: 'Quantro Messenger harici CDN kullanmayan tam bir PWA uygulamasıdır. Safari, Chrome veya Edge üzerinden quantro-messenger.vercel.app adresini açıp "Ana Ekrana Ekle / Yükle" seçeneğiyle kurabilirsiniz.',
  },
  {
    q: 'Kurum içi (On-Premise) kurulum ve KVKK uyumluluğu nasıl sağlanıyor?',
    a: 'Depoda yer alan docker-compose.sovereign.yml ile PostgreSQL 16, Redis 7, 50K+ WebSocket Gateway ve coturn TURN kendi sunucunuzda ayağa kalkar. Yönetim panelinden oturum iptali ve 6698 sayılı KVKK uyumlu JSON denetim raporu alınabilir.',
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
      {/* FAQ */}
      <section id="sss" className="border-b border-white/[0.08] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.4fr]">
            <div>
              <div className="font-mono text-xs text-zinc-500">05 / SSS</div>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-white sm:text-3xl">
                Sık sorulan sorular.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Kriptografi, Android APK doğrulaması, OTA güncellemeleri ve kurum içi dağıtım
                hakkında teknik yanıtlar.
              </p>
            </div>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left"
                    >
                      <span className="text-sm font-medium text-white sm:text-[15px]">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-white' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-4 text-sm leading-relaxed text-zinc-400">{item.a}</div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Understated Final Action Band */}
      <section className="border-b border-white/[0.08] bg-[#0e0e11] py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
              Quantro Messenger&apos;ı hemen deneyin.
            </h2>
            <p className="mt-1.5 text-sm text-zinc-400">
              Android APK sürüm kaydı (v{manifest.latest_version}) veya tarayıcı üzerinden kurulumsuz
              erişim.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onQuickDownload}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#2563eb] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1d4ed8]"
            >
              <Download className="h-4 w-4" />
              <span>Android APK İndir</span>
            </button>
            <a
              href={LIVE_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/14 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:bg-white/[0.07]"
            >
              <span>Web&apos;de Aç</span>
              <ArrowUpRight className="h-4 w-4 text-zinc-400" />
            </a>
          </div>
        </div>
      </section>

      {/* Honest Minimal Footer */}
      <footer className="py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-2.5">
            <QuantroLogo className="h-7 w-7" />
            <div>
              <div className="text-sm font-semibold text-white">Quantro Messenger</div>
              <div className="font-mono text-[11px] text-zinc-500">
                v{manifest.latest_version} · MIT Lisansı
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-zinc-400">
            <a href="#mimari" className="hover:text-white">
              Güvenlik
            </a>
            <a href="#ozellikler" className="hover:text-white">
              Özellikler
            </a>
            <a href="#fiyatlandirma" className="hover:text-white">
              Planlar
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
              Web Uygulaması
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
        </div>
      </footer>
    </>
  );
}
