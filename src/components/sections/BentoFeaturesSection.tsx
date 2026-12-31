import React from 'react';
import {
  KeyRound,
  Layers,
  Link2,
  PhoneCall,
  Server,
  ShieldCheck,
} from 'lucide-react';

const CAPABILITIES = [
  {
    icon: KeyRound,
    tag: 'PREKEY · ML-KEM-768',
    title: 'Çevrimdışı PreKey & Post-Kuantum E2EE',
    description:
      'Çevrimdışı PreKey ve hibrit şifreleme mimari hedefleridir; mesaj güvenliği ve kimlik doğrulaması bağımsız kabul bekliyor.',
  },
  {
    icon: ShieldCheck,
    tag: 'ANDROID FLAG_SECURE',
    title: 'Kalkanlı Gizli Odalar & Adli Filigran',
    description:
      'Android ekran koruması, oturum filigranı ve pano temizleme tasarım hedefleridir; hassas görüşmelerde kullanılmamalıdır.',
  },
  {
    icon: Link2,
    tag: 'QINV1 · KURULUMSUZ',
    title: 'Numarasız, Tek Kullanımlık Misafir Daveti',
    description:
      'Misafir daveti ve süreli bağlantı araştırma kapsamındadır; yetkilendirme ve gizlilik doğrulanmadan gerçek kullanıcı veya müvekkil verisi girilmemelidir.',
  },
  {
    icon: Layers,
    tag: 'ÇALIŞMA ALANLARI · ARAMA',
    title: 'İş / Aile Profilleri, E2EE Görevler & Sesli Döküm',
    description:
      'Çalışma alanı, görev kartı ve yerel arama tasarım hedefleridir; gerçek kullanıcı verisi işlenmeden test edilmelidir.',
  },
  {
    icon: PhoneCall,
    tag: 'DTLS-SRTP · WEB PUSH',
    title: 'Aynasız HD Görüntülü Arama & Arka Plan Bildirim',
    description:
      'Görüntülü arama, arka plan bildirimleri ve medya paylaşımı araştırma kapsamındadır. Fiziksel cihaz ve veri koruma kabulü bekliyor.',
  },
  {
    icon: Server,
    tag: 'DOCKER COMPOSE · KVKK',
    title: 'Kurum İçi (On-Premise) & Merkezi Yönetim',
    description:
      'Kurum içi dağıtım ve yönetim araçları taslak mimaridir; kapasite, KVKK uyumu ve gerçek üretim güvenliği doğrulanmadı.',
  },
];

export function BentoFeaturesSection() {
  return (
    <section id="ozellikler" className="border-b border-white/[0.08] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <div className="font-mono text-xs text-zinc-500">02 / YETENEKLER</div>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-white sm:text-3xl">
            Araştırılan iletişim ve yönetim araçları.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Özellikler tasarım ve deneme kapsamını gösterir. Gerçek hukuk, sağlık, finans veya kişisel veriyle kullanıma hazır değildir.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <article key={cap.title} className="bg-[#111114] p-6">
                <div className="flex items-center justify-between gap-2">
                  <Icon className="h-4.5 w-4.5 text-zinc-300" />
                  <span className="font-mono text-[10.5px] text-zinc-500">{cap.tag}</span>
                </div>
                <h3 className="mt-5 text-[15.5px] font-semibold tracking-tight text-white">
                  {cap.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-zinc-400 sm:text-[13.5px]">
                  {cap.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
