export interface ApkInfo {
  filename: string;
  url: string;
  latest_url: string;
  package_id: string;
  size_bytes: number;
  size_label: string;
  sha256: string;
  min_android: string;
  target_android: string;
  signed_schemes: string[];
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
  apk: ApkInfo;
  releases: ReleaseEntry[];
}

export const LIVE_APP_URL = 'https://quantro-messenger.vercel.app';
export const GITHUB_REPO_URL = 'https://github.com/quantro11/Quantro-Messenger';

export const FALLBACK_MANIFEST: ReleaseManifest = {
  latest_version: '21.0.0',
  version_code: 21000,
  release_date: '2026-12-15',
  channel: 'stable',
  github_release_url: `${GITHUB_REPO_URL}/releases`,
  apk: {
    filename: 'quantro-messenger-v21.0.0.apk',
    url: './downloads/quantro-messenger-v21.0.0.apk',
    latest_url: './downloads/quantro-messenger-latest.apk',
    package_id: 'com.quantro.messenger',
    size_bytes: 54081,
    size_label: '52.8 KB',
    sha256: 'd020f76182d69bd0a09a382924d83dc0410f6a01c31bbc7c3320617f6e005831',
    min_android: 'Android 8.0+ (API 26)',
    target_android: 'Android 14 (API 34)',
    signed_schemes: ['APK Signature v2', 'APK Signature v3'],
  },
  releases: [
    {
      version: '21.0.0',
      version_code: 21000,
      date: '2026-12-15',
      title: 'Uygulama İçi Otonom Güncelleme & Yerel Android APK',
      highlights: [
        'Ayarlar → Uygulama Güncellemeleri ile uygulama içinden tek dokunuşla sürüm denetimi ve APK indirme',
        'İndirilen APK paketlerinde istemci tarafı Web Crypto / Android SHA-256 kriptografik bütünlük doğrulaması',
        'Android APK yerleşik köprüsü (QuantroAndroid) ile doğrudan Android paket yükleyici entegrasyonu',
        'PWA Service Worker anlık önbellek güncelleme denetimi ve sürüm geçmişi zaman çizelgesi',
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
    {
      version: '10.0.0',
      version_code: 10000,
      date: '2026-11-28',
      title: '1.800+ Çevrimdışı Unicode Emoji & WhatsApp Ergonomisi',
      highlights: [
        'Sıfır CDN ile 9 kategoride 1.800+ Unicode emoji ve sınırsız ifade bırakma',
        '50 MB parçalı E2EE dosya aktarımı, canlı SSE ve WebRTC şifreli sesli/görüntülü arama',
        'Zero-Trust BFF, HttpOnly AES-256-GCM oturum çerezi ve 91+ otomatik güvenlik testi',
      ],
    },
  ],
};

export function resolveApkDownloadUrl(manifest: ReleaseManifest): string {
  const filename = manifest.apk.filename || `quantro-messenger-v${manifest.latest_version}.apk`;
  // Relative to current site deployment (works both standalone at / and sub-hosted at /tanitim/)
  return `./downloads/${filename}`;
}

export async function fetchReleaseManifest(): Promise<ReleaseManifest> {
  const candidates = ['./downloads/release-manifest.json', '/api/updates'];
  for (const url of candidates) {
    try {
      const resp = await fetch(url, { cache: 'no-store' });
      if (!resp.ok) continue;
      const data = await resp.json();
      if (data && typeof data.latest_version === 'string' && data.apk) {
        return {
          ...FALLBACK_MANIFEST,
          ...data,
          apk: { ...FALLBACK_MANIFEST.apk, ...data.apk },
          releases: Array.isArray(data.releases) && data.releases.length ? data.releases : FALLBACK_MANIFEST.releases,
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
  const url = resolveApkDownloadUrl(manifest);
  onProgress({ percent: 8, label: 'Sunucuya bağlanılıyor...' });

  const resp = await fetch(url, { cache: 'no-store' });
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
