import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { FALLBACK_MANIFEST, downloadVerifiedApk, fetchReleaseManifest } from '../src/lib/release.ts';
const bytes=Buffer.from('DUMMY NOT APK');
const hash=createHash('sha256').update(bytes).digest('hex');
const fixture={...FALLBACK_MANIFEST, latest_version:'99.0.0', sync_source:'local', apk:{...FALLBACK_MANIFEST.apk,filename:'quantro-messenger-v99.0.0.apk',size_bytes:bytes.length,sha256:hash}};
test('aborted before fetch never attempts network or blob',async t=>{
 const c=new AbortController(); c.abort();
 let requests=0,blobs=0;
 t.mock.method(globalThis,'fetch',async()=>{requests++;return new Response(bytes)});
 t.mock.method(URL,'createObjectURL',()=>{blobs++;return 'blob:dummy'});
 await assert.rejects(downloadVerifiedApk(fixture,()=>{},c.signal), {name:'AbortError'});
 assert.equal(requests,0);assert.equal(blobs,0);
});
test('late fetch despite aborted signal cannot create old blob',async t=>{
 const c=new AbortController(); let settle;
 const pending=new Promise(r=>settle=r); let blobs=0;
 t.mock.method(globalThis,'fetch',async(_url,options)=>{assert.equal(options.credentials,'omit');assert.equal(options.signal,c.signal);await pending;return new Response(bytes)});
 t.mock.method(URL,'createObjectURL',()=>{blobs++;return 'blob:dummy'});
 const result=downloadVerifiedApk(fixture,()=>{},c.signal);
 c.abort(); settle();
 await assert.rejects(result,{name:'AbortError'});assert.equal(blobs,0);
});
test('late successful digest despite aborted signal cannot save old reference',async t=>{
 const c=new AbortController();let settle,entered;
 const before=new Promise(r=>entered=r); const pending=new Promise(r=>settle=r);let blobs=0;
 t.mock.method(globalThis,'fetch',async()=>new Response(bytes));
 t.mock.method(globalThis.crypto.subtle,'digest',async()=>{entered();await pending;return Uint8Array.from(Buffer.from(hash,'hex')).buffer;});
 t.mock.method(URL,'createObjectURL',()=>{blobs++;return 'blob:dummy'});
 const result=downloadVerifiedApk(fixture,()=>{},c.signal);
 await before;c.abort();settle();await assert.rejects(result,{name:'AbortError'});
 assert.equal(blobs,0);
});
test('public release manifest request is credentialless',async t=>{
 t.mock.method(globalThis,'fetch',async(_url,options)=>{assert.equal(options.credentials,'omit');return new Response(JSON.stringify({...fixture,apk:{...fixture.apk,absolute_url:undefined}}));});
 const data=await fetchReleaseManifest();assert.equal(data.latest_version,'99.0.0');assert.equal(data.sync_source,'live');
});
