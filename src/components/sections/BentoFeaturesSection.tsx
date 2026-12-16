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
      'Karşı taraf çevrimdışı olsa bile yayınlanan PreKey demeti üzerinden ilk mesajdan itibaren ML-KEM-768 + RSA-4096 şifrelemesi başlar. 60 haneli Güvenlik Numarası ile kimlik doğrulaması yapılabilir.',
  },
  {
    icon: ShieldCheck,
    tag: 'ANDROID FLAG_SECURE',
    title: 'Kalkanlı Gizli Odalar & Adli Filigran',
    description:
      'Hassas görüşmeler için Android FLAG_SECURE ile ekran görüntüsü ve kayıt engellenir. Dinamik oturum filigranı ve 30 saniyelik otomatik pano temizleme dahildir.',
  },
  {
    icon: Link2,
    tag: 'QINV1 · KURULUMSUZ',
    title: 'Numarasız, Tek Kullanımlık Misafir Daveti',
    description:
      'Telefon numaranızı paylaşmadan AES-256-GCM şifreli süreli davet bağlantısı veya QR kod oluşturun. Müvekkil veya misafir uygulama kurmadan tek tıkla şifreli odaya girer.',
  },
  {
    icon: Layers,
    tag: 'ÇALIŞMA ALANLARI · ARAMA',
    title: 'İş / Aile Profilleri, E2EE Görevler & Sesli Döküm',
    description:
      'Sohbetleri çalışma alanlarına ayırıp alan bazlı susturun. Sohbet içinde şifreli görev/karar kartları oluşturun ve tüm çözülmüş mesajlar ile sesli dökümlerde cihaz içi tam metin arama (Ctrl+Shift+F) yapın.',
  },
  {
    icon: PhoneCall,
    tag: 'DTLS-SRTP · WEB PUSH',
    title: 'Aynasız HD Görüntülü Arama & Arka Plan Bildirim',
    description:
      'Aynalama olmadan doğal ön/arka kamera geçişli görüntülü görüşmeler, VAPID arka plan uyandırma bildirimleri, WhatsApp .webp/.wastickers aktarımı ve 50 MB parçalı şifreli medya paylaşımı.',
  },
  {
    icon: Server,
    tag: 'DOCKER COMPOSE · KVKK',
    title: 'Kurum İçi (On-Premise) & Merkezi Yönetim',
    description:
      'Tek komutluk Docker Compose paketiyle PostgreSQL 16, Redis 7, 50K+ WebSocket Gateway ve coturn TURN kendi sunucunuzda çalışır. Kurumsal panelden koltuk yönetimi, anında oturum iptali ve KVKK JSON raporu alınır.',
  },
];

export function BentoFeaturesSection() {
  return (
    <section id="ozellikler" className="border-b border-white/[0.08] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <div className="font-mono text-xs text-zinc-500">02 / YETENEKLER</div>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-white sm:text-3xl">
            Günlük iletişim ve kurumsal gizlilik için pratik araçlar.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Bireysel sohbet akışını korurken hukuk, sağlık, finans ve Ar-Ge ekiplerinin ihtiyaç
            duyduğu kontrol katmanlarını ekler.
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
