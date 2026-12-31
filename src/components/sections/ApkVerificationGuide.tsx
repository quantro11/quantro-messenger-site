import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, FileCheck2, ShieldCheck, AlertTriangle, FileSearch } from 'lucide-react';
import { verifyLocalApk } from '../../lib/apk-integrity';
import type { ReleaseManifest } from '../../lib/release';

type Result =
  | { state: 'idle' }
  | { state: 'checking' }
  | { state: 'done'; matched: boolean; sha256: string; size: number }
  | { state: 'error'; message: string };

export function ApkVerificationGuide({ manifest }: { manifest: ReleaseManifest }) {
  const [result, setResult] = useState<Result>({ state: 'idle' });
  const generation = useRef(0);
  const input = useRef<HTMLInputElement>(null);
  const metadata = manifest.apk;
  useEffect(() => () => { generation.current++; }, []);

  const chooseFile = async (file?: File) => {
    const current = ++generation.current;
    if (!file) {
      setResult({ state: 'idle' });
      return;
    }
    setResult({ state: 'checking' });
    try {
      const actual = await verifyLocalApk(file, metadata);
      if (current === generation.current) {
        setResult({ state: 'done', matched: actual.matched, sha256: actual.actualSha256, size: actual.sizeBytes });
      }
    } catch (error) {
      if (current === generation.current) {
        setResult({ state: 'error', message: error instanceof Error ? error.message : 'Dosya doğrulanamadı.' });
      }
    }
  };

  const reset = () => {
    generation.current++;
    if (input.current) {
      input.current.value = '';
      input.current.focus();
    }
    setResult({ state: 'idle' });
  };

  const source = manifest.sync_source === 'live'
    ? 'Canlı sürüm servisi'
    : manifest.sync_source === 'local'
      ? 'Bu sitenin paketlenmiş sürüm kaydı'
      : 'Yerleşik yedek sürüm kaydı (canlı teyit yok)';

  return (
    <section className="mt-8 rounded-xl border border-white/10 bg-[#0c0c0f] p-4 sm:p-6" aria-labelledby="apk-local-verify-heading">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-400">
            <ShieldCheck className="h-4 w-4 text-blue-400" aria-hidden="true" /> DOSYA BÜTÜNLÜĞÜ REHBERİ
          </div>
          <h3 id="apk-local-verify-heading" tabIndex={-1} className="mt-2 scroll-mt-20 text-lg font-semibold text-white focus-visible:outline-2 focus-visible:outline-blue-400">Elinizdeki APK'yi kontrol edin.</h3>
          <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-zinc-400">
            İndirmiş olduğunuz dosyanın boyutunu ve SHA-256 özetini aşağıdaki sürüm kaydıyla karşılaştırın.
            Dosya yalnızca tarayıcınızda okunur; gönderilmez, depolanmaz veya çalıştırılmaz.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-md border border-blue-500/25 bg-blue-500/10 px-2.5 py-1.5 font-mono text-[10px] text-blue-200">
          <FileSearch className="h-3.5 w-3.5" aria-hidden="true" /> YEREL KONTROL
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="min-w-0 rounded-lg border border-white/[0.08] bg-[#111114] p-4">
          <h4 className="text-sm font-semibold text-zinc-200">1. Sürüm referansı</h4>
          <dl className="mt-3 grid grid-cols-1 gap-3 text-xs">
            <div>
              <dt className="text-zinc-500">Kaynak</dt>
              <dd data-testid="apk-reference-source" className="mt-0.5 text-zinc-200">{source}</dd>
            </div>
            <div>
              <dt className="text-zinc-500">Dosya · bayt · tarih</dt>
              <dd className="mt-0.5 break-words font-mono text-zinc-200">{metadata.filename} · {metadata.size_bytes.toLocaleString('tr-TR')} bayt · {manifest.release_date}</dd>
            </div>
            <div>
              <dt className="text-zinc-500">SHA-256 (referans)</dt>
              <dd className="mt-0.5 break-all font-mono text-[11px] text-zinc-200">{metadata.sha256}</dd>
            </div>
          </dl>
        </div>
        <div className="min-w-0 rounded-lg border border-white/[0.08] bg-[#111114] p-4">
          <h4 className="text-sm font-semibold text-zinc-200">2. Dosya seçin ve karşılaştırın</h4>
          <label htmlFor="local-apk-file" className="mt-3 block text-xs font-medium text-zinc-300">Cihazınızdan .apk dosyası</label>
          <input
            id="local-apk-file" ref={input} type="file" accept=".apk,application/vnd.android.package-archive" aria-describedby="apk-local-result"
            onChange={(event) => void chooseFile(event.target.files?.[0])}
            className="mt-2 block w-full min-w-0 max-w-full cursor-pointer rounded-md border border-white/15 px-2 py-2 text-xs text-zinc-300 file:mr-2 file:cursor-pointer file:rounded file:border-0 file:bg-white/10 file:px-2 file:py-2 file:text-xs file:text-zinc-100 focus-visible:outline-2 focus-visible:outline-blue-400"
          />
          <div className="mt-3 min-h-8 text-xs leading-relaxed" id="apk-local-result" role="status" aria-live="polite" aria-atomic="true" data-testid="apk-local-result">
            {result.state === 'idle' && <p className="text-zinc-500">Henüz dosya seçilmedi.</p>}
            {result.state === 'checking' && <p className="text-blue-200">Dosya yerel olarak kontrol ediliyor...</p>}
            {result.state === 'error' && <p className="flex items-start gap-2 text-rose-200"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{result.message} Kurmayın.</p>}
            {result.state === 'done' && (
              <>
                <p className={'flex items-start gap-2 ' + (result.matched ? 'text-emerald-200' : 'text-rose-200')}>
                  {result.matched ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /> : <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />}
                  {result.matched ? 'Boyut ve SHA-256 sürüm referansıyla eşleşiyor. Bu, yayımcı kimliği veya kurulum güvenliği kanıtı değildir.' : 'SHA-256 eşleşmedi. Bu dosyayı kurmayın.'}
                </p>
                <div className="mt-2 break-all font-mono text-[11px] text-zinc-300">SHA-256: {result.sha256}</div>
                <div className="mt-1 font-mono text-[11px] text-zinc-400">{result.size.toLocaleString('tr-TR')} bayt</div>
              </>
            )}
          </div>
          {result.state !== 'idle' && <button type="button" onClick={reset} className="mt-2 min-h-11 rounded border border-white/10 px-3 py-2 text-xs text-zinc-300 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-blue-400">Seçimi temizle</button>}
        </div>
      </div>

      <div className="mt-4 rounded-lg border border-amber-500/20 bg-amber-950/15 p-4 text-xs leading-relaxed text-zinc-300">
        <h4 className="flex items-center gap-2 font-semibold text-amber-200">
          <FileCheck2 className="h-4 w-4 shrink-0" aria-hidden="true" /> 3. APK imzası ayrı bir kontroldür
        </h4>
        <p className="mt-2">Sürüm kaydında bildirilen imza şemaları: <strong className="text-zinc-100">{metadata.signed_schemes?.join(' · ') || 'Belirtilmemiş'}</strong>. Tarayıcı bu APK imzasını veya sertifikasını doğrulamaz; manifestte güvenilen imzalayan sertifikasının SHA-256 parmak izi bulunmuyor.</p>
        <p className="mt-2">Android SDK Build Tools ile yerelde imza denetimi yapabilirsiniz:</p>
        <code className="mt-2 block break-all rounded bg-black/30 p-2 font-mono text-[11px] text-zinc-200">apksigner verify --verbose --print-certs &quot;{metadata.filename}&quot;</code>
        <p className="mt-2">İmza denetimi ve bağımsız, güvenilir yayımcı sertifika referansı uyuşmadan dosyayı kurmayın. Android'in imza veya güvenlik uyarılarını atlamayın.</p>
      </div>
    </section>
  );
}
