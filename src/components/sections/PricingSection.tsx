import React from 'react';
import { Check, Minus, X } from 'lucide-react';
import { GITHUB_REPO_URL, LIVE_APP_URL } from '../../lib/release';

const PLANS = [
  {
    id: 'free',
    name: 'Quantro Free',
    audience: 'Bireysel',
    priceTr: '0 TL',
    priceUsd: '$0',
    period: '/ süresiz',
    desc: 'Kişisel kullanım için reklamsız, izleyicisiz post-kuantum mesajlaşma.',
    highlight: false,
    cta: 'Ücretsiz Başla',
    href: LIVE_APP_URL,
    perks: [
      'NIST FIPS 203 ML-KEM-768 + RSA-4096 E2EE',
      'Sınırsız mesaj, sesli ve aynasız görüntülü arama',
      'Kalkanlı gizli oda ve WhatsApp sticker aktarımı',
      '50 MB parçalı E2EE dosya paylaşımı',
    ],
  },
  {
    id: 'pro',
    name: 'Quantro Pro',
    audience: 'Profesyonel',
    priceTr: '149 TL',
    priceUsd: '$4.99',
    period: '/ ay',
    desc: 'Avukat, doktor, danışman ve bağımsız uzmanlar için genişletilmiş kapasite.',
    highlight: false,
    cta: "Pro'ya Geç",
    href: LIVE_APP_URL,
    perks: [
      '2 GB’a kadar parçalı E2EE dosya ve şifreli bulut yedeği',
      'Sınırsız çalışma alanı (İş / Aile / Müvekkil)',
      'Cihaz içi sesli döküm arama ve zamanlanmış mesaj',
      'Özel takma ad davet bağlantısı ve öncelikli TURN',
    ],
  },
  {
    id: 'teams',
    name: 'Vault Teams',
    audience: 'Kurumsal · B2B',
    priceTr: '290 TL',
    priceUsd: '$9.90',
    period: '/ kullanıcı / ay',
    desc: 'KVKK ve GDPR uyumlu hukuk büroları, klinikler, finans ve Ar-Ge ekipleri.',
    highlight: true,
    cta: 'Ekibini Kur',
    href: LIVE_APP_URL,
    perks: [
      'Merkezi yönetim paneli (koltuk ve anında oturum iptali)',
      'Zorunlu Android FLAG_SECURE ve kurumsal filigran',
      'Müvekkil/hasta için kurulumsuz tek kullanımlık misafir odası',
      'KVKK / GDPR metadata denetim günlüğü ve JSON dışa aktarım',
    ],
  },
  {
    id: 'sovereign',
    name: 'Sovereign',
    audience: 'On-Premise',
    priceTr: 'Özel Lisans',
    priceUsd: '$15K+/yıl',
    period: '/ kurum',
    desc: 'Savunma, banka ve kamu kurumları için kendi altyapınızda kapalı devre kurulum.',
    highlight: false,
    cta: 'Docker Paketini İncele',
    href: `${GITHUB_REPO_URL}/blob/main/docker-compose.sovereign.yml`,
    perks: [
      'Tek komut Docker Compose / Kubernetes dağıtımı',
      'Kendi PostgreSQL 16, Redis 7, 50K+ WS ve coturn TURN',
      'Tam veri egemenliği: tek bayt kurum dışına çıkmaz',
      'Kurumsal SSO, özel SLA ve güvenlik danışmanlığı',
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
    feature: 'Post-kuantum KEM (ML-KEM-768) + grup E2EE',
    quantro: 'Standart',
    whatsapp: 'partial',
    telegram: 'no',
    signal: 'yes',
    slack: 'no',
  },
  {
    feature: 'Kurulumsuz, numarasız tek kullanımlık misafir odası',
    quantro: '1 Tık Web',
    whatsapp: 'no',
    telegram: 'no',
    signal: 'no',
    slack: 'no',
  },
  {
    feature: 'Zorunlu ekran görüntüsü engeli (FLAG_SECURE) + filigran',
    quantro: 'Oda & Kurum',
    whatsapp: 'no',
    telegram: 'no',
    signal: 'partial',
    slack: 'no',
  },
  {
    feature: 'Çalışma alanları + sohbet içi E2EE görev kartları + sesli arama',
    quantro: 'Dahili E2EE',
    whatsapp: 'no',
    telegram: 'partial',
    signal: 'no',
    slack: 'partial',
  },
  {
    feature: 'Tek komut kurum içi (On-Premise Docker) + KVKK denetim paneli',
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
      <span className="inline-flex items-center justify-center text-emerald-400" aria-label="Var">
        <Check className="h-4 w-4" />
      </span>
    );
  }
  if (state === 'partial') {
    return (
      <span className="inline-flex items-center justify-center text-zinc-400" aria-label="Kısmi">
        <Minus className="h-4 w-4" />
      </span>
    );
  }
  return (
    <span className="inline-flex items-center justify-center text-zinc-600" aria-label="Yok">
      <X className="h-4 w-4" />
    </span>
  );
}

export function PricingSection() {
  return (
    <section id="fiyatlandirma" className="border-b border-white/[0.08] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <div className="font-mono text-xs text-zinc-500">03 / PLANLAR &amp; KARŞILAŞTIRMA</div>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-white sm:text-3xl">
            Bireysel kullanıcıya ücretsiz. Ekipler ve kurumlar için şeffaf lisans.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Quantro veri satmaz ve reklam göstermez. Sürdürülebilir gelir modeli Pro kapasite
            paketleri, Vault Teams koltuk lisansı ve Sovereign kurum içi dağıtımından gelir.
          </p>
        </div>

        {/* 4-Column Pricing Table */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`flex flex-col justify-between rounded-xl border p-6 ${
                plan.highlight
                  ? 'border-[#3b82f6]/60 bg-[#121621]'
                  : 'border-white/[0.08] bg-[#111114]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-zinc-400">{plan.audience}</span>
                  {plan.highlight && (
                    <span className="rounded bg-[#2563eb]/20 px-2 py-0.5 font-mono text-[10px] font-medium text-blue-300">
                      Önerilen
                    </span>
                  )}
                </div>

                <h3 className="mt-3 text-lg font-semibold text-white">{plan.name}</h3>

                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="text-2xl font-semibold tracking-tight text-white">
                    {plan.priceTr}
                  </span>
                  <span className="font-mono text-xs text-zinc-500">{plan.period}</span>
                </div>
                <div className="mt-0.5 font-mono text-[11px] text-zinc-500">
                  Global: {plan.priceUsd}
                </div>

                <p className="mt-3 text-xs leading-relaxed text-zinc-400">{plan.desc}</p>

                <ul className="mt-5 space-y-2.5 border-t border-white/[0.08] pt-4 text-xs text-zinc-300">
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
                className={`mt-6 inline-flex w-full items-center justify-center rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors ${
                  plan.highlight
                    ? 'bg-[#2563eb] text-white hover:bg-[#1d4ed8]'
                    : 'border border-white/12 bg-white/[0.03] text-zinc-100 hover:bg-white/[0.08]'
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        {/* Clean Architectural Comparison Matrix */}
        <div className="mt-10 overflow-hidden rounded-xl border border-white/[0.08] bg-[#111114]">
          <div className="border-b border-white/[0.08] px-5 py-3.5">
            <h3 className="text-sm font-semibold text-white">Mimari Karşılaştırma</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[660px] text-left text-xs">
              <thead>
                <tr className="border-b border-white/[0.08] font-mono text-[11px] text-zinc-500">
                  <th className="px-5 py-3 font-medium">YETENEK</th>
                  <th className="px-4 py-3 text-center font-medium text-white">QUANTRO v24</th>
                  <th className="px-4 py-3 text-center font-medium">WHATSAPP</th>
                  <th className="px-4 py-3 text-center font-medium">TELEGRAM</th>
                  <th className="px-4 py-3 text-center font-medium">SIGNAL</th>
                  <th className="px-4 py-3 text-center font-medium">SLACK / TEAMS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {COMPARE_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-white/[0.02]">
                    <td className="px-5 py-3.5 text-zinc-200">{row.feature}</td>
                    <td className="px-4 py-3.5 text-center font-mono text-[11px] font-medium text-emerald-400">
                      {row.quantro}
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
