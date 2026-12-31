# Quantro Messenger — Tanıtım Sitesi & APK İndirme Merkezi

**Quantro Messenger** için **21st.dev** premium koyu obsidian bileşen kompozitiyle geliştirilmiş tanıtım sitesi ve SHA-256 doğrulamalı Android APK indirme merkezi.

## Kullanılan 21st.dev Tasarım Kompoziti

- **HeroSpotlight & CursorSpotlight** (`aceternity/spotlight` + `ibelick/spotlight`)
- **BackgroundBeams** (`aceternity/background-beams`)
- **ContainerScroll** (`aceternity/container-scroll-animation`) — 3D perspektifli canlı sohbet, BB84 Eve testi ve uygulama içi güncelleyici önizlemesi
- **BorderBeam** (`magicui/border-beam`)
- **AnimatedBeam** (`magicui/animated-beam`) — QRSA1 4 katmanlı kuantum kripto mimarisi akışı
- **GlowingEffect Bento Grid** (`aceternity/glowing-effect`) — imleç açısını takip eden dinamik kenarlık ışıltılı 6'lı özellik ızgarası
- **ShimmerButton, Marquee & NumberTicker** (`magicui/shimmer-button`, `magicui/marquee`, `magicui/number-ticker`)
- **APK İndirme Merkezi** — Web Crypto SHA-256 doğrulamalı indirme, canlı ilerleme çubuğu, tek tıkla SHA-256 kopyalama ve telefonla taranabilir, doğrulama rehberine yönlendiren QR kod; cihazda mevcut APK boyut/SHA-256 kontrolü ve ayrı imza/sertifika rehberi

## Komutlar

```bash
npm install
npm run dev           # Yerel geliştirme sunucusu
npm test              # Yerel bütünlük/ref. kaydı ve fail-closed indirme testleri
npm run build         # Bağımsız üretim derlemesi (dist/)
npm run build:subpath # /tanitim/ alt yolu için üretim derlemesi
```

**Doğrulama sınırı:** Eşleşen SHA-256 yalnızca sürüm referansıyla dosya bütünlüğünü gösterir; yayımcı güvenini veya APK imzasını doğrulamaz. APK indirmesi geçerli sürüm, tam boyut ve Web Crypto SHA-256 kontrolü olmadan kaydedilmez. Sürüm kaynağı canlı/paketlenmiş/yedek olarak etiketlenir. Gerçek imzalayan sertifikası parmak izi manifestte bulunmadığından güvenilen bağımsız referans gerekir. Yerel dosya seçici APK dosyasını çalıştırmaz, yüklemez veya kalıcı depolamaz.
