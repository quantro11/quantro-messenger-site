import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=name=>fs.readFileSync(new URL('../src/components/sections/'+name,import.meta.url),'utf8');
test('public hero, architecture and FAQ disclaim unverified security and sensitive use',()=>{
 const hero=read('HeroSection.tsx'),arch=read('ArchitectureBeamSection.tsx'),faq=read('MetricsAndFaqSection.tsx'),pricing=read('PricingSection.tsx');
 assert.match(hero,/uçtan uca güvenliği bağımsız olarak doğrulanmadı/i);
 assert.match(hero,/Temsili arayüz/);assert.match(arch,/bağımsız doğrulanmadı/);
 assert.match(faq,/sunucunun erişemeyeceği bağımsız olarak doğrulanmadı/i);
 assert.match(pricing,/fiyatlar ve özellikler plan taslağıdır/i);
 assert.doesNotMatch(hero,/Zero-Leak|112 \/ 112 Test|Sunucu düz\s+metni hiçbir zaman görmez/);
 assert.doesNotMatch(arch,/Özel anahtarlar cihazda kalır\./);
 assert.doesNotMatch(faq,/Hayır\. Tüm metinler/);
 assert.doesNotMatch(pricing,/tek bayt kurum dışına çıkmaz/);
});
