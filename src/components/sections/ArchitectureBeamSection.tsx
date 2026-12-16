import React from 'react';
import { ArrowRight } from 'lucide-react';

const PIPELINE_STEPS = [
  {
    step: '01',
    title: 'Post-Kuantum Anahtar Kapsülleme',
    spec: 'NIST FIPS 203 ML-KEM-768 + RSA-OAEP-4096',
    detail:
      'Her alıcının çevrimdışı PreKey demetiyle 1088 baytlık ML-KEM-768 kapsülü üretilir ve RSA-OAEP-4096 ile HKDF-SHA-512 üzerinden birleştirilir.',
  },
  {
    step: '02',
    title: 'İleri Gizlilik & Zarf Mühürleme',
    spec: 'ECDH P-256 Double Ratchet + AES-256-GCM',
    detail:
      'Her mesaj yeni zincir anahtarı türetir. Şifreli metin oda kimliğine AAD ile bağlanır ve RSA-PSS ile imzalanır.',
  },
  {
    step: '03',
    title: 'Sıfır Bilgi İletimi',
    spec: 'Zero-Trust BFF · PostgreSQL FORCE RLS',
    detail:
      'Tarayıcıya hiçbir veritabanı anahtarı gönderilmez. Kimlik doğrulama AES-256-GCM şifreli HttpOnly çerezle, veri erişimi parametreli PL/pgSQL ile yürür.',
  },
  {
    step: '04',
    title: 'Cihaz İçi Çözümleme & Koruma',
    spec: 'Non-Extractable WebCrypto · FLAG_SECURE',
    detail:
      'Özel anahtarlar cihazda kalır. Kalkanlı odalarda Android FLAG_SECURE ekran görüntüsünü ve kaydını işletim sistemi düzeyinde engeller.',
  },
];

const SPEC_ROWS = [
  { label: 'Post-Kuantum KEM', value: 'ML-KEM-768 (1184 B açık anahtar, 1088 B kapsül, @noble/post-quantum)' },
  { label: 'Klasik Asimetrik + İmza', value: 'RSA-OAEP-4096 (SHA-256) + RSA-PSS-4096' },
  { label: 'Simetrik & Ratchet', value: 'AES-256-GCM (AAD bağlı) · ECDH P-256 DH Ratchet + HMAC-SHA-512' },
  { label: 'Parçalı Medya E2EE', value: '2 MB bloklarla istemci tarafı AES-256-GCM + SHA-256 bütünlük (50 MB / Pro 2 GB)' },
  { label: 'Oturum & İçerik Güvenliği', value: 'HttpOnly + SameSite=Strict AES-256-GCM çerez · CSP script-src \'self\' (0 CDN)' },
  { label: 'Gerçek Zamanlı İletim', value: '50K+ bağlantılı kalıcı WebSocket Gateway (Docker) + otomatik SSE yedeği' },
];

export function ArchitectureBeamSection() {
  return (
    <section id="mimari" className="border-b border-white/[0.08] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <div className="font-mono text-xs text-zinc-500">01 / GÜVENLİK MİMARİSİ</div>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-white sm:text-3xl">
            Mesaj cihazınızdan çıkmadan dört katmanda şifrelenir.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Sunucu ve veritabanı yalnızca şifreli zarfları taşır. Özel anahtarlar, sohbet metni ve
            medya içeriği sunucu tarafında hiçbir aşamada açılmaz.
          </p>
        </div>

        {/* Clean 4-Step Pipeline */}
        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-2 lg:grid-cols-4">
          {PIPELINE_STEPS.map((item, idx) => (
            <div key={item.step} className="flex flex-col justify-between bg-[#111114] p-5">
              <div>
                <div className="flex items-center justify-between font-mono text-xs text-zinc-500">
                  <span>{item.step}</span>
                  {idx < PIPELINE_STEPS.length - 1 && (
                    <ArrowRight className="hidden h-3.5 w-3.5 text-zinc-600 lg:block" />
                  )}
                </div>
                <h3 className="mt-4 text-[15px] font-semibold text-white">{item.title}</h3>
                <div className="mt-1.5 font-mono text-[11px] text-blue-400">{item.spec}</div>
                <p className="mt-3 text-xs leading-relaxed text-zinc-400">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Concise Technical Specification Table */}
        <div className="mt-8 overflow-hidden rounded-xl border border-white/[0.08] bg-[#111114]">
          <div className="border-b border-white/[0.08] px-5 py-3 font-mono text-[11px] text-zinc-400">
            KRİPTOGRAFİK &amp; ALTYAPI ÖZETİ
          </div>
          <dl className="divide-y divide-white/[0.06]">
            {SPEC_ROWS.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-1 gap-1 px-5 py-3 text-xs sm:grid-cols-[220px_1fr] sm:gap-4"
              >
                <dt className="font-medium text-zinc-300">{row.label}</dt>
                <dd className="font-mono text-zinc-400">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
