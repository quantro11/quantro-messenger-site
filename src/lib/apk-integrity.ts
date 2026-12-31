/** Only integrity against an explicit published reference, never signer identity. */
const MAX_APK_BYTES = 100 * 1024 * 1024;

export interface ApkExpectation {
  filename: string;
  sha256: string;
  size_bytes: number;
}

export function assertApkExpectation(meta: ApkExpectation): ApkExpectation {
  if (!meta || typeof meta.filename !== 'string' ||
      !/^quantro-messenger-v\d+\.\d+\.\d+\.apk$/.test(meta.filename)) {
    throw new Error('Geçerli sürüme bağlı APK dosya adı bulunamadı.');
  }
  if (typeof meta.sha256 !== 'string' || !/^[a-fA-F0-9]{64}$/.test(meta.sha256)) {
    throw new Error('Geçerli 64 haneli SHA-256 referansı yok; doğrulama yapılamaz.');
  }
  if (!Number.isSafeInteger(meta.size_bytes) || meta.size_bytes < 1 || meta.size_bytes > MAX_APK_BYTES) {
    throw new Error('Geçerli APK boyut referansı yok veya 100 MiB sınırı aşıldı.');
  }
  return { filename: meta.filename, sha256: meta.sha256.toLowerCase(), size_bytes: meta.size_bytes };
}

export function requireSha256(): SubtleCrypto {
  const subtle = globalThis.crypto?.subtle;
  if (!subtle || typeof subtle.digest !== 'function') {
    throw new Error('Bu ortamda SHA-256 doğrulaması kullanılamıyor. Güvenli bir tarayıcı kullanın.');
  }
  return subtle;
}

export async function verifyApkBytes(
  buffer: ArrayBuffer,
  metadata: ApkExpectation,
): Promise<{ actualSha256: string; matched: boolean; sizeBytes: number }> {
  const expected = assertApkExpectation(metadata);
  if (buffer.byteLength !== expected.size_bytes) {
    throw new Error(`Dosya boyutu farklı: ${buffer.byteLength} / ${expected.size_bytes} bayt.`);
  }
  const digest = await requireSha256().digest('SHA-256', buffer);
  const actualSha256 = Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0')).join('');
  return { actualSha256, matched: actualSha256 === expected.sha256, sizeBytes: buffer.byteLength };
}

// File picker check: reject wrong size/type before reading the local file.
export async function verifyLocalApk(file: File, metadata: ApkExpectation) {
  const expected = assertApkExpectation(metadata);
  requireSha256();
  if (!/\.apk$/i.test(file.name)) {
    throw new Error('Yalnızca .apk uzantılı dosya seçin.');
  }
  if (file.size !== expected.size_bytes) {
    throw new Error(`Dosya boyutu farklı: ${file.size} / ${expected.size_bytes} bayt.`);
  }
  return verifyApkBytes(await file.arrayBuffer(), expected);
}
