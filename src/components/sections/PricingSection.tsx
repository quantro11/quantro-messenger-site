import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Check, Crown, Minus, Server, ShieldCheck, Sparkles, X } from 'lucide-react';
import { LIVE_APP_URL, GITHUB_REPO_URL } from '../../lib/release';
import { BorderBeam } from '../ui/BorderBeam';
import { GlowingEffect } from '../ui/GlowingEffect';

const PLANS = [
  {
    id: 'free',
    name: 'Quantro Free',
    badge: 'BİREYSEL',
    priceTr: '0 TL',
    priceUsd: '$0',
    period: '/ sonsuza dek',
    desc: 'Kişisel iletişim için sıfır reklam, sıfır izleyici ve gerçek post-kuantum gizlilik.',
    highlight: false,
    cta: 'Ücretsiz Başla',
    href: LIVE_APP_URL,
    perks: [
      'Gerçek NIST FIPS 203 ML-KEM-768 + RSA-4096 E2EE',
      'Sınırsız mesaj, sesli & aynasız görüntülü arama',
      'Kalkanlı gizli oda & WhatsApp sticker aktarımı',
      '50 MB parçalı E2EE dosya paylaşımı',
    ],
  },
  {
    id: 'pro',
    name: 'Quantro Pro',
    badge: 'PROFESYONEL',
    priceTr: '149 TL',
    priceUsd: '$4.99',
    period: '/ ay',
    desc: 'Avukat, doktor, danışman ve üst düzey bireysel profesyoneller için.',
    highlight: false,
    cta: "Pro'ya Geç",
    href: LIVE_APP_URL,
    perks: [
      '2 GB’a kadar parçalı E2EE dosya & bulut .qbackup',
      'Sınırsız çalışma alanı (İş / Aile / Müvekkil)',
      'Sınırsız cihaz içi sesli döküm arama & zamanlama',
      'Özel takma ad davet linki & öncelikli TURN hattı',
    ],
  },
  {
    id: 'teams',
    name: 'Vault Teams',
    badge: 'EN POPÜLER · B2B',
    priceTr: '290 TL',
    priceUsd: '$9.90',
    period: '/ kullanıcı / ay',
    desc: 'KVKK & GDPR uyumlu hukuk büroları, klinikler, finans ve Ar-Ge ekipleri için.',
    highlight: true,
    cta: 'Ekibini Kur',
    href: LIVE_APP_URL,
    perks: [
      'Merkezi Yönetim Paneli (koltuk + anında oturum iptali)',
      'Zorunlu Android FLAG_SECURE & şirket filigranı',
      'Müvekkil/Hasta için kurulumsuz tek kullanımlık misafir odası',
      'KVKK / GDPR metadata denetim günlüğü & JSON rapor',
    ],
  },
  {
    id: 'sovereign',
    name: 'Sovereign',
    badge: 'ON-PREMISE · KURUM',
    priceTr: 'Özel Lisans',
    priceUsd: '$15K+/yıl',
    period: '/ kurum',
    desc: 'Savunma, banka, holding ve kamu kurumları için tamamen kapalı devre sunucu.',
    highlight: false,
    cta: 'Docker Stack İncele',
    href: `${GITHUB_REPO_URL}/blob/main/docker-compose.sovereign.yml`,
    perks: [
      'Tek komut Docker Compose / Kubernetes kurulum',
      'Kendi PostgreSQL 16 + Redis 7 + 50K+ WS + coturn TURN',
      'Tam veri egemenliği: tek byte kurum dışına çıkmaz',
      'Özel SLA, kurumsal SSO ve güvenlik danışmanlığı',
    ],
  },
];

type Cell = 'yes' | 'no' | 'partial';

const COMPARE_ROWS: Array<{
  feature: string;
  quantro: string;
  whatsapp: Cell;
  telegram: Cell;
  signal: Cell;
  slack: Cell;
}> = [
  {
    feature: 'Gerçek Post-Kuantum KEM (ML-KEM-768) + Grup E2EE',
    quantro: 'Standart',
    whatsapp: 'partial',
    telegram: 'no',
    signal: 'yes',
    slack: 'no',
  },
  {
    feature: 'Kurulumsuz, Numarasız Tek Kullanımlık Müvekkil/Misafir Odası',
    quantro: '1 Tık Web',
    whatsapp: 'no',
    telegram: 'no',
    signal: 'no',
    slack: 'no',
  },
  {
    feature: 'Zorunlu Ekran Görüntüsü Engeli (FLAG_SECURE) + Adli Filigran',
    quantro: 'Oda & Kurum',
    whatsapp: 'no',
    telegram: 'no',
    signal: 'partial',
    slack: 'no',
  },
  {
    feature: 'Çalışma Alanları + Sohbet İçi Şifreli Görev Kartları + Sesli Arama',
    quantro: 'Dahili E2EE',
    whatsapp: 'no',
    telegram: 'partial',
    signal: 'no',
    slack: 'partial',
  },
  {
    feature: 'Tek Komut Kurum İçi (On-Premise Docker) + KVKK Denetim Paneli',
    quantro: 'Tam Egemen',
    whatsapp: 'no',
    telegram: 'no',
    signal: 'no',
    slack: 'no',
  },
];

function StatusIcon({ state }: { state: Cell }) {
  if (state === 'yes') {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
        <Check className="h-3.5 w-3.5" />
      </span>
    );
  }
  if (state === 'partial') {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-amber-500/15 text-amber-300">
        <Minus className="h-3.5 w-3.5" />
      </span>
    );
  }
  return (
    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-rose-500/15 text-rose-400">
      <X className="h-3.5 w-3.5" />
    </span>
  );
}

export function PricingSection() {
  return (
    <section id="fiyatlandirma" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#5b8cff]/30 bg-[#5b8cff]/10 px-3.5 py-1 font-mono text-[11px] text-[#8cb4ff]">
            <Crown className="h-3.5 w-3.5" /> ŞEFFAF LİSANSLAMA &amp; KURUMSAL EGEMENLİK
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Bireysel İçin Ücretsiz, Kurumlar İçin Egemen Kasa
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Temel ML-KEM-768 uçtan uca şifreleme herkese ücretsizdir. Hukuk, sağlık, finans ve
            Ar-Ge ekipleri için merkezi yönetim, zorunlu ekran kalkanı ve kurum içi Docker paketi.
          </p>
        </div>

        {/* 4-Tier Plan Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((plan) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4 }}
              className={`relative flex flex-col justify-between overflow-hidden rounded-3xl border p-6 ${
                plan.highlight
                  ? 'border-[#5b8cff]/50 bg-[#0d1426]/95 shadow-[0_24px_60px_-24px_rgba(91,140,255,0.45)]'
                  : 'border-white/[0.08] bg-[#0a0c12]/90'
              }`}
            >
              {plan.highlight ? (
                <BorderBeam size={180} duration={9} colorFrom="#5b8cff" colorTo="#34d399" />
              ) : (
                <GlowingEffect spread={40} proximity={70} borderWidth={1.4} />
              )}

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-[#8cb4ff]">
                    {plan.badge}
                  </span>
                  {plan.id === 'teams' && <Building2 className="h-4 w-4 text-emerald-400" />}
                  {plan.id === 'sovereign' && <Server className="h-4 w-4 text-[#a79bff]" />}
                  {plan.id === 'pro' && <Sparkles className="h-4 w-4 text-amber-300" />}
                  {plan.id === 'free' && <ShieldCheck className="h-4 w-4 text-emerald-400" />}
                </div>

                <h3 className="mt-4 text-lg font-bold text-white">{plan.name}</h3>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="text-3xl font-bold tracking-tight text-white">
                    {plan.priceTr}
                  </span>
                  <span className="text-xs text-slate-400">{plan.period}</span>
                </div>
                <div className="mt-0.5 font-mono text-[11px] text-slate-500">
                  Global: {plan.priceUsd} {plan.period}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-400">{plan.desc}</p>

                <ul className="mt-5 space-y-2.5 text-xs text-slate-200">
                  {plan.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={plan.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`relative z-10 mt-6 inline-flex w-full items-center justify-center rounded-2xl px-4 py-3 text-xs font-semibold transition-all ${
                  plan.highlight
                    ? 'bg-[#5b8cff] text-white hover:bg-[#749eff]'
                    : 'border border-white/12 bg-white/[0.04] text-white hover:bg-white/[0.1]'
                }`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>

        {/* Category-of-One Comparison Matrix */}
        <div className="mt-14 overflow-hidden rounded-3xl border border-white/[0.08] bg-[#090b10]/95">
          <div className="border-b border-white/[0.07] px-6 py-4">
            <div className="font-mono text-[11px] text-emerald-400">
              NEDEN QUANTRO MESSENGER v24.0?
            </div>
            <h3 className="mt-1 text-lg font-bold text-white">
              Muadilleriyle Birebir Mimari Karşılaştırma
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-xs">
              <thead>
                <tr className="border-b border-white/[0.07] font-mono text-[11px] text-slate-400">
                  <th className="px-6 py-3.5">KRİTİK YETENEK</th>
                  <th className="px-4 py-3.5 text-center text-[#8cb4ff]">QUANTRO v24</th>
                  <th className="px-4 py-3.5 text-center">WHATSAPP</th>
                  <th className="px-4 py-3.5 text-center">TELEGRAM</th>
                  <th className="px-4 py-3.5 text-center">SIGNAL</th>
                  <th className="px-4 py-3.5 text-center">SLACK / TEAMS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {COMPARE_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-white/[0.02]">
                    <td className="px-6 py-3.5 font-medium text-slate-200">{row.feature}</td>
                    <td className="px-4 py-3.5 text-center">
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-emerald-300">
                        <Check className="h-3 w-3" /> {row.quantro}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      <StatusIcon state={row.whatsapp} />
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      <StatusIcon state={row.telegram} />
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      <StatusIcon state={row.signal} />
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      <StatusIcon state={row.slack} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
