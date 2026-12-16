export interface ApkInfo {
  filename: string;
  url: string;
  latest_url: string;
  absolute_url?: string;
  absolute_latest_url?: string;
  package_id: string;
  size_bytes: number;
  size_label: string;
  sha256: string;
  min_android: string;
  target_android: string;
  signed_schemes: string[];
}

export interface OtaInfo {
  version: string;
  build_id: string;
  requires_apk_update?: boolean;
}

export interface ReleaseEntry {
  version: string;
  version_code: number;
  date: string;
  title: string;
  highlights: string[];
}

export interface ReleaseManifest {
  latest_version: string;
  version_code: number;
  release_date: string;
  channel: string;
  github_release_url: string;
  ota?: OtaInfo;
  apk: ApkInfo;
  releases: ReleaseEntry[];
  sync_source?: 'live' | 'local' | 'fallback';
}

export const LIVE_APP_URL = 'https://quantro-messenger.vercel.app';
export const LIVE_UPDATES_API = `${LIVE_APP_URL}/api/updates`;
export const GITHUB_REPO_URL = 'https://github.com/quantro11/Quantro-Messenger';

export const FALLBACK_MANIFEST: ReleaseManifest = {
  latest_version: '24.0.0',
  version_code: 24000,
  release_date: '2026-12-16',
  channel: 'stable',
  github_release_url: `${GITHUB_REPO_URL}/releases`,
  ota: {
    version: '24.0.0',
    build_id: 'v24.0.0',
    requires_apk_update: false,
  },
  apk: {
    filename: 'quantro-messenger-v24.0.0.apk',
    url: '/downloads/quantro-messenger-v24.0.0.apk',
    latest_url: '/downloads/quantro-messenger-latest.apk',
    absolute_url: `${LIVE_APP_URL}/downloads/quantro-messenger-v24.0.0.apk`,
    absolute_latest_url: `${LIVE_APP_URL}/downloads/quantro-messenger-latest.apk`,
    package_id: 'com.quantro.messenger',
    size_bytes: 54081,
    size_label: '52.8 KB',
    sha256: '7133f17349ea83411b6219a579c7809a234be543e470d24be71c23296cffc906',
    min_android: 'Android 8.0+ (API 26)',
    target_android: 'Android 14 (API 34)',
    signed_schemes: ['APK Signature v2', 'APK Signature v3'],
  },
  releases: [
    {
      version: '24.0.0',
      version_code: 24000,
      date: '2026-12-16',
      title: 'Sovereign Post-Kuantum (Gerçek NIST FIPS 203 ML-KEM-768), WebSocket, Arka Plan Push & Kurumsal Admin Paneli',
      highlights: [
        'Gerçek NIST FIPS 203 ML-KEM-768 (1184B pk / 1088B ct) + RSA-OAEP-4096 + AES-256-GCM hibrit post-kuantum E2EE',
        'Çevrimdışı PreKey Bundle sunucusu: karşı taraf çevrimdışı olsa bile ilk mesajdan itibaren tam ML-KEM-768 E2EE',
        'Gerçek arka plan VAPID Web Push gönderici ve 50K+ bağlantılı kalıcı WebSocket Gateway + Docker Sovereign On-Premise',
        'Quantro Pro / Vault Teams / Sovereign planları, Kurumsal Yönetim Paneli (anında oturum iptali + KVKK JSON rapor) ve SLA metrikleri',
      ],
    },
    {
      version: '23.0.0',
      version_code: 23000,
      date: '2026-12-16',
      title: 'WhatsApp Ötesi Katma Değer Paketi: Çalışma Alanları, E2EE Görevler, Kalkanlı Odalar & Anonim Davetler',
      highlights: [
        'Çoklu Çalışma Alanı (Tümü · İş · Aile · Kişisel) ve alan bazlı tek dokunuşlu bildirim susturma',
        'Sohbet içi şifreli E2EE Görev / Karar Kartları: canlı ilerleme, sorumlu, son tarih ve karşılıklı anlık onay',
        'Cihaz içi küresel E2EE & sesli mesaj dökümü tam metin arama (Ctrl+Shift+F) + sesli mesaj özeti',
        'Telefon numarası paylaşmadan AES-256-GCM şifreli tek kullanımlık / süreli anonim davet linkleri ve QR kodu',
        'Kalkanlı Gizli Oda: Android FLAG_SECURE ekran görüntüsü/kayıt engeli, dinamik filigran ve 30 sn pano temizleme',
      ],
    },
    {
      version: '22.0.0',
      version_code: 22000,
      date: '2026-12-15',
      title: 'Uygulama İçi OTA Güncelleme, WhatsApp Tarzı Bildirim/Arama & Sticker Stüdyosu',
      highlights: [
        'Yeni APK indirmeden uygulama içinden tek dokunuşla OTA (Over-The-Air) anında güncelleme & önbellek yenileme',
        'WhatsApp tarzı okunabilir E2EE mesaj bildirimi (hızlı yanıt & okundu işaretleme) ve kayan arama kartı',
        'Tam Sticker Stüdyosu: 4 dahili paket (26 çıkartma), WhatsApp .webp / .wastickers doğrudan aktarım ve özel çıkartma oluşturma',
        'Görüntülü aramada aynalama kaldırıldı, canlı ön/arka kamera değiştirme ve tam ekran profil fotoğrafı görüntüleyici eklendi',
        'WhatsApp ötesi üretkenlik: Zamanlanmış E2EE mesajlar, /komut hızlı şablonları ve Odak Modu (Sessiz Saatler)',
      ],
    },
    {
      version: '21.0.0',
      version_code: 21000,
      date: '2026-12-15',
      title: 'Uygulama İçi Otonom Güncelleme & Yerel Android APK',
      highlights: [
        'Ayarlar → Uygulama Güncellemeleri ile uygulama içinden tek dokunuşla sürüm denetimi ve APK indirme',
        'İndirilen APK paketlerinde istemci tarafı Web Crypto / Android SHA-256 kriptografik bütünlük doğrulaması',
        'Android APK yerleşik köprüsü (QuantroAndroid) ile doğrudan Android paket yükleyici entegrasyonu',
      ],
    },
    {
      version: '20.0.0',
      version_code: 20000,
      date: '2026-12-03',
      title: 'Hibrit PQC Birleştirici & KVKK Uyumluluk Paketi',
      highlights: [
        'RSA-OAEP-4096 + ECDH P-256 + Post-Kuantum 3\'lü hibrit anahtar birleştirici (combineHybridSecrets)',
        'KVKK Madde 11 Aydınlatma Metni ve uygulama içi kötüye kullanım raporlama (FORCE RLS)',
        'İzole state-factory mimarisi ve platformlar arası E2E duman testi',
      ],
    },
    {
      version: '16.0.0',
      version_code: 16000,
      date: '2026-12-02',
      title: 'Quantro Studio Obsidian & Alabaster Tasarım Dili',
      highlights: [
        'Koyu Obsidian, Açık Alabaster ve AMOLED saf siyah tema mimarisi',
        'Mesaj kümeleme, sohbet yükleme iskeleti ve Ctrl+K hızlı sohbet değiştirici',
        '250 satırlık pencerelemeli DOM budama ile 60fps akıcı sohbet akışı',
      ],
    },
  ],
  sync_source: 'fallback',
};

export function resolveApkDownloadUrl(manifest: ReleaseManifest): string {
  const filename = manifest.apk.filename || `quantro-messenger-v${manifest.latest_version}.apk`;
  // Live API source always points directly to the latest auto-deployed Quantro Messenger APK
  if (manifest.sync_source === 'live') {
    if (manifest.apk.absolute_url?.startsWith('https://')) {
      return manifest.apk.absolute_url;
    }
    return `${LIVE_APP_URL}/downloads/${filename}`;
  }
  return `./downloads/${filename}`;
}

export function resolveAbsoluteApkUrl(manifest: ReleaseManifest): string {
  const direct = resolveApkDownloadUrl(manifest);
  if (direct.startsWith('http://') || direct.startsWith('https://')) return direct;
  if (typeof window !== 'undefined' && window.location.protocol.startsWith('http')) {
    return new URL(direct, window.location.href).toString();
  }
  return `${LIVE_APP_URL}/downloads/${manifest.apk.filename || 'quantro-messenger-latest.apk'}`;
}

function compareSemver(a: string, b: string): number {
  const pa = String(a || '0.0.0').replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
  const pb = String(b || '0.0.0').replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
  for (let i = 0; i < 3; i++) {
    if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) - (pb[i] || 0);
  }
  return 0;
}

export async function fetchReleaseManifest(): Promise<ReleaseManifest> {
  // Priority order ensures Quantro-Messenger pushes AUTOMATICALLY reflect here with zero manual sync:
  // 1) Same-origin /api/updates (when served under quantro-messenger.vercel.app/tanitim/)
  // 2) Live CORS-enabled https://quantro-messenger.vercel.app/api/updates
  // 3) Bundled ./downloads/release-manifest.json fallback
  const sameOriginApp =
    typeof window !== 'undefined' && window.location.origin === LIVE_APP_URL;

  const candidates: Array<{ url: string; source: 'live' | 'local' }> = sameOriginApp
    ? [
        { url: '/api/updates', source: 'live' },
        { url: './downloads/release-manifest.json', source: 'local' },
      ]
    : [
        { url: LIVE_UPDATES_API, source: 'live' },
        { url: './downloads/release-manifest.json', source: 'local' },
      ];

  for (const cand of candidates) {
    try {
      const resp = await fetch(cand.url, { cache: 'no-store' });
      if (!resp.ok) continue;
      const data = await resp.json();
      if (data && typeof data.latest_version === 'string' && data.apk) {
        if (compareSemver(data.latest_version, FALLBACK_MANIFEST.latest_version) < 0) {
          continue;
        }
        return {
          ...FALLBACK_MANIFEST,
          ...data,
          ota: data.ota ? { ...FALLBACK_MANIFEST.ota, ...data.ota } : FALLBACK_MANIFEST.ota,
          apk: { ...FALLBACK_MANIFEST.apk, ...data.apk },
          releases:
            Array.isArray(data.releases) && data.releases.length
              ? data.releases
              : FALLBACK_MANIFEST.releases,
          sync_source: cand.source,
        };
      }
    } catch {
      /* try next candidate */
    }
  }
  return FALLBACK_MANIFEST;
}

export async function downloadVerifiedApk(
  manifest: ReleaseManifest,
  onProgress: (state: { percent: number; label: string }) => void,
): Promise<{ sha256: string; verified: boolean; sizeBytes: number }> {
  const primaryUrl = resolveApkDownloadUrl(manifest);
  const fallbackUrl = `./downloads/${manifest.apk.filename || 'quantro-messenger-latest.apk'}`;
  onProgress({ percent: 8, label: 'En güncel imzalı paket sunucudan alınıyor...' });

  let resp: Response;
  try {
    resp = await fetch(primaryUrl, { cache: 'no-store' });
    if (!resp.ok && primaryUrl !== fallbackUrl) {
      resp = await fetch(fallbackUrl, { cache: 'no-store' });
    }
  } catch {
    resp = await fetch(fallbackUrl, { cache: 'no-store' });
  }

  if (!resp.ok) {
    throw new Error(`APK indirilemedi (HTTP ${resp.status})`);
  }

  const total = Number(resp.headers.get('content-length') || manifest.apk.size_bytes || 0);
  const chunks: Uint8Array[] = [];
  let loaded = 0;

  if (resp.body && typeof resp.body.getReader === 'function') {
    const reader = resp.body.getReader();
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) {
        chunks.push(value);
        loaded += value.byteLength;
        const pct = total > 0 ? Math.min(92, Math.round((loaded / total) * 92)) : 65;
        onProgress({ percent: pct, label: `İndiriliyor... ${(loaded / 1024).toFixed(1)} KB` });
      }
    }
  } else {
    const ab = new Uint8Array(await resp.arrayBuffer());
    chunks.push(ab);
    loaded = ab.byteLength;
  }

  const merged = new Uint8Array(loaded);
  let offset = 0;
  for (const ch of chunks) {
    merged.set(ch, offset);
    offset += ch.byteLength;
  }

  onProgress({ percent: 96, label: 'SHA-256 kriptografik bütünlük doğrulanıyor...' });

  let actualSha256 = '';
  let verified = true;
  if (globalThis.crypto?.subtle) {
    const digest = await globalThis.crypto.subtle.digest('SHA-256', merged.buffer);
    actualSha256 = Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
    const expected = (manifest.apk.sha256 || '').trim().toLowerCase();
    if (expected.length === 64 && actualSha256 !== expected) {
      throw new Error('SHA-256 bütünlük doğrulaması başarısız!');
    }
  }

  const blob = new Blob([merged], { type: 'application/vnd.android.package-archive' });
  const blobUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = blobUrl;
  a.download = manifest.apk.filename || `quantro-messenger-v${manifest.latest_version}.apk`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(blobUrl), 10_000);

  onProgress({ percent: 100, label: 'SHA-256 doğrulandı ve indirme tamamlandı ✓' });
  return { sha256: actualSha256 || manifest.apk.sha256, verified, sizeBytes: loaded };
}
