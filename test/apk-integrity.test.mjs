import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { assertApkExpectation, verifyApkBytes, verifyLocalApk } from '../src/lib/apk-integrity.ts';
import { FALLBACK_MANIFEST, resolveApkDownloadUrl, resolveDownloadPageUrl, downloadVerifiedApk, fetchReleaseManifest, LIVE_APP_URL } from '../src/lib/release.ts';

const manifest = JSON.parse(fs.readFileSync(new URL('../public/downloads/release-manifest.json', import.meta.url), 'utf8'));
const bytes = fs.readFileSync(new URL('../public/downloads/' + manifest.apk.filename, import.meta.url));
const alias = fs.readFileSync(new URL('../public/downloads/quantro-messenger-latest.apk', import.meta.url));
const buffer = data => Uint8Array.from(data).buffer;
const actualSha = createHash('sha256').update(bytes).digest('hex');
const candidate = extra => ({ ...manifest, sync_source: 'local', ...extra });
const mutate = extra => ({ ...manifest.apk, ...extra });

test('bundled APK aliases match exact size and SHA-256 metadata, fallback matches too', async () => {
  assert.equal(bytes.length, manifest.apk.size_bytes);
  assert.deepEqual(bytes, alias);
  assert.equal(actualSha, manifest.apk.sha256);
  assert.deepEqual(assertApkExpectation(FALLBACK_MANIFEST.apk), assertApkExpectation(manifest.apk));
  assert.deepEqual(await verifyApkBytes(buffer(bytes), manifest.apk), { actualSha256: actualSha, matched: true, sizeBytes: bytes.length });
});

test('invalid filename, hash, byte size and missing metadata are rejected', () => {
  for (const partial of [
    { filename: '../abc.apk' }, { filename: 'quantro-messenger-latest.apk' }, { filename: 'x.apk' },
    { sha256: '' }, { sha256: 'z'.repeat(64) }, { sha256: 'f'.repeat(63) }, { sha256: null },
    { size_bytes: 0 }, { size_bytes: -1 }, { size_bytes: '54081' }, { size_bytes: NaN },
    { size_bytes: 100 * 1024 * 1024 + 1 },
  ]) assert.throws(() => assertApkExpectation(mutate(partial)));
  assert.throws(() => assertApkExpectation(null));
});

test('local file matches or fails exactly; wrong type/size rejected before reading', async () => {
  const sameBytesNewName = new File([bytes], 'mevcut-dosya.apk');
  assert.equal((await verifyLocalApk(sameBytesNewName, manifest.apk)).matched, true);
  const corrupted = Buffer.from(bytes); corrupted[0] ^= 1;
  const bad = await verifyLocalApk(new File([corrupted], 'bad.apk'), manifest.apk);
  assert.equal(bad.matched, false);
  assert.notEqual(bad.actualSha256, actualSha);
  let reads = 0;
  for (const fakeFile of [
    { name: 'x.jpg', size: bytes.length, arrayBuffer: () => { reads++; throw Error(); } },
    { name: 'x.apk', size: bytes.length + 1, arrayBuffer: () => { reads++; throw Error(); } },
  ]) await assert.rejects(verifyLocalApk(fakeFile, manifest.apk));
  assert.equal(reads, 0);
});

test('strict source resolution rejects live redirects, filename version mismatch and package mismatch', () => {
  assert.equal(resolveApkDownloadUrl(candidate()), './downloads/' + manifest.apk.filename);
  const live = candidate({ sync_source: 'live' });
  assert.equal(resolveApkDownloadUrl(live), LIVE_APP_URL + '/downloads/' + manifest.apk.filename);
  assert.throws(() => resolveApkDownloadUrl({ ...live, apk: mutate({ absolute_url: 'https://example.invalid/downloads/test.apk' }) }));
  assert.throws(() => resolveApkDownloadUrl({ ...live, apk: mutate({ absolute_url: LIVE_APP_URL + '/downloads/quantro-messenger-latest.apk' }) }));
  assert.throws(() => resolveApkDownloadUrl(candidate({ latest_version: '25.0.0' })));
  assert.throws(() => resolveApkDownloadUrl(candidate({ apk: mutate({ package_id: 'another.pkg' }) })));
  assert.equal(resolveDownloadPageUrl(), LIVE_APP_URL + '/tanitim/#apk-indir');
});

test('incomplete live references cannot inherit old hash or stale URL (mock Fetch only)', async (t) => {
  const live = structuredClone(manifest);
  live.latest_version = '25.0.0'; live.apk.filename = 'quantro-messenger-v25.0.0.apk';
  delete live.apk.sha256;
  const calls = [];
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    calls.push([url, options.redirect]);
    return new Response(JSON.stringify(calls.length === 1 ? live : manifest), { status: 200 });
  });
  const result = await fetchReleaseManifest();
  assert.equal(result.sync_source, 'local');
  assert.equal(result.latest_version, manifest.latest_version);
  assert.equal(result.apk.sha256, manifest.apk.sha256);
  assert.deepEqual(calls.map(c=>c[1]), ['error','error']);
});

test('valid live metadata has no inherited stale URL or signature claims (synthetic manifest)', async (t) => {
  const live = structuredClone(manifest);
  live.latest_version = '25.0.0'; live.apk.filename = 'quantro-messenger-v25.0.0.apk';
  delete live.apk.signed_schemes;
  t.mock.method(globalThis, 'fetch', async () => new Response(JSON.stringify(live), { status: 200 }));
  const result = await fetchReleaseManifest();
  assert.equal(result.sync_source, 'live');
  assert.equal(result.apk.absolute_url, undefined);
  assert.deepEqual(result.apk.signed_schemes, []);
  assert.equal(resolveApkDownloadUrl(result), LIVE_APP_URL + '/downloads/quantro-messenger-v25.0.0.apk');
});

test('missing WebCrypto or malformed expected digest stops before network/Blob creation', async (t) => {
  let fetches = 0, blobs = 0;
  t.mock.method(globalThis, 'fetch', async () => { fetches++; return new Response(bytes); });
  t.mock.method(URL, 'createObjectURL', () => { blobs++; return 'blob:mock'; });
  await assert.rejects(downloadVerifiedApk(candidate({ apk: mutate({ sha256: 'bad' }) }), () => {}), /SHA-256/);
  const descriptor = Object.getOwnPropertyDescriptor(globalThis,'crypto');
  Object.defineProperty(globalThis, 'crypto', { value: undefined, configurable: true });
  try {
    await assert.rejects(downloadVerifiedApk(candidate(), () => {}), /SHA-256 doğrulaması kullanılamıyor/);
  } finally {Object.defineProperty(globalThis, 'crypto', descriptor);}
  assert.equal(fetches,0); assert.equal(blobs,0);
});

test('wrong-size, oversized response or same-size SHA mismatch never creates downloadable Blob', async(t) => {
  const corrupted = Buffer.from(bytes); corrupted[0] ^= 1;
  let body = Buffer.concat([bytes, Buffer.from([0])]);
  let blobs = 0;
  t.mock.method(globalThis,'fetch',async () => new Response(body));
  t.mock.method(URL,'createObjectURL',() => { blobs++; return 'blob:mock'; });
  await assert.rejects(downloadVerifiedApk(candidate(),()=>{}), /boyutu/);
  body = bytes.subarray(0,bytes.length-1);
  await assert.rejects(downloadVerifiedApk(candidate(),()=>{}), /boyutu/);
  body = corrupted;
  await assert.rejects(downloadVerifiedApk(candidate(),()=>{}), /SHA-256 referansı eşleşmedi/);
  assert.equal(blobs,0);
});

test('matched local reference is saved exactly once in synthetic DOM, with truthful status', async(t) => {
  let clicked=0, removed=0, savedBlob, options;
  const status = [];
  t.mock.method(globalThis,'fetch',async (_url,init) => {options=init;return new Response(bytes,{headers:{'content-length': String(bytes.length)}});});
  t.mock.method(URL,'createObjectURL',blob=>{savedBlob=blob;return 'blob:mock';});
  t.mock.method(URL,'revokeObjectURL',()=>{});
  t.mock.method(globalThis,'setTimeout',(fn)=>{fn();});
  const anchor = { href:'', download:'', click(){clicked++;},remove(){removed++;} };
  globalThis.document={createElement:()=>anchor,body:{appendChild:()=>{}}};
  try {
    const result=await downloadVerifiedApk(candidate(),s=>status.push(s));
    assert.deepEqual(result,{sha256:actualSha,verified:true,sizeBytes:bytes.length});
    assert.equal(options.redirect,'error');
    assert.equal(clicked,1);assert.equal(removed,1);
    assert.equal(anchor.download,manifest.apk.filename);
    assert.deepEqual(Buffer.from(await savedBlob.arrayBuffer()),bytes);
    assert.match(status.at(-1).label,/referansı eşleşti/);
    assert.equal(status.at(-1).percent,100);
  } finally {delete globalThis.document;}
});

test('guide entry point, no raw APK link and no file upload path', () => {
  const section=fs.readFileSync(new URL('../src/components/sections/ApkDownloadSection.tsx',import.meta.url),'utf8');
  const guide=fs.readFileSync(new URL('../src/components/sections/ApkVerificationGuide.tsx',import.meta.url),'utf8');
  assert.match(section, /QrCodeSvg value=\{downloadPageUrl\}/);
  assert.doesNotMatch(section,/href=\{apkAbsoluteUrl\}|download=\{manifest.apk.filename\}/);
  assert.match(guide,/type="file"/);
  assert.match(guide,/manifestte güvenilen imzalayan sertifikasının SHA-256 parmak izi bulunmuyor/);
  assert.match(guide,/apksigner verify --verbose --print-certs/);
  assert.doesNotMatch(guide,/\b(fetch|XMLHttpRequest|localStorage|sessionStorage|sendBeacon|WebSocket|FormData)\b/);
});

test('network error or declared length mismatch has no alternative raw download path', async(t) => {
  let fetches=0, blobs=0, fail=true;
  t.mock.method(globalThis,'fetch',async(url,options)=>{
    fetches++;
    assert.equal(url,LIVE_APP_URL+'/downloads/'+manifest.apk.filename);
    assert.equal(options.redirect,'error');
    if(fail)throw Error('offline');
    return new Response(bytes,{headers:{'content-length':String(bytes.length+1)}});
  });
  t.mock.method(URL,'createObjectURL',()=>{blobs++;return 'blob:mock';});
  const live=candidate({sync_source:'live'});
  await assert.rejects(downloadVerifiedApk(live,()=>{}),/offline/);
  assert.equal(fetches,1);
  fail=false;
  await assert.rejects(downloadVerifiedApk(live,()=>{}),/bildirdiği dosya boyutu/);
  assert.equal(fetches,2);assert.equal(blobs,0);
});

test('download guide QR preserves authorized current landing path and removes query strings',()=>{
  globalThis.window={location:{protocol:'https:',href:'https://quantro-messenger.vercel.app/tanitim/?foo=synthetic#old'}};
  try {
    assert.equal(resolveDownloadPageUrl(),LIVE_APP_URL+'/tanitim/#apk-indir');
  }finally{delete globalThis.window;}
});
