import React, { useRef } from 'react';
import { Atom, Cpu, Database, KeyRound, Lock, ShieldCheck, Smartphone } from 'lucide-react';
import { AnimatedBeam } from '../ui/AnimatedBeam';
import { QuantroLogo } from '../ui/QuantroLogo';

function ArchNode({
  nodeRef,
  icon,
  title,
  sub,
  highlight = false,
}: {
  nodeRef: React.RefObject<HTMLDivElement | null>;
  icon: React.ReactNode;
  title: string;
  sub: string;
  highlight?: boolean;
}) {
  return (
    <div
      ref={nodeRef}
      className={`relative z-10 flex items-center gap-3 rounded-2xl border px-4 py-3 backdrop-blur-md transition-transform duration-300 hover:scale-[1.02] ${
        highlight
          ? 'border-[#5b8cff]/45 bg-[#10182b]/95 shadow-[0_0_45px_-10px_rgba(91,140,255,0.65)]'
          : 'border-white/10 bg-[#0d1017]/95 shadow-lg'
      }`}
    >
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
          highlight ? 'bg-[#5b8cff]/20 text-[#8cb4ff]' : 'bg-white/[0.05] text-slate-200'
        }`}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <div className="text-xs font-semibold text-white">{title}</div>
        <div className="font-mono text-[10.5px] text-slate-400">{sub}</div>
      </div>
    </div>
  );
}

/**
 * 21st.dev AnimatedBeam Cryptographic Pipeline Showcase
 */
export function ArchitectureBeamSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const qrngRef = useRef<HTMLDivElement>(null);
  const bb84Ref = useRef<HTMLDivElement>(null);
  const rsaRef = useRef<HTMLDivElement>(null);
  const pqcRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const bffRef = useRef<HTMLDivElement>(null);
  const rlsRef = useRef<HTMLDivElement>(null);
  const deviceRef = useRef<HTMLDivElement>(null);

  return (
    <section id="mimari" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#5b8cff]/25 bg-[#5b8cff]/10 px-3 py-1 font-mono text-[11px] text-[#8cb4ff]">
            <Atom className="h-3.5 w-3.5" /> QRSA1 ZERO-TRUST MİMARİ
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Mesajınız Cihazınızdan Çıkmadan Önce 4 Katmanda Mühürlenir
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Sunucu ve veritabanı hiçbir zaman düz metni, özel anahtarları veya medya içeriğini
            göremez. Her mesaj benzersiz kuantum entropisi ve ileriye dönük gizlilik (PFS) ile
            sarılır.
          </p>
        </div>

        <div
          ref={containerRef}
          className="obsidian-card relative mt-12 overflow-hidden rounded-3xl p-6 sm:p-10"
        >
          <div
            aria-hidden="true"
            className="bg-quantum-dots pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_85%)]"
          />

          <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_auto_1fr] lg:gap-12">
            {/* Left Cryptographic Entropy & Key Sources */}
            <div className="space-y-3.5">
              <ArchNode
                nodeRef={qrngRef}
                icon={<Atom className="h-5 w-5 text-[#749eff]" />}
                title="ANU QRNG Vakum Entropisi"
                sub="Kuantum XOR WebCrypto CSPRNG"
              />
              <ArchNode
                nodeRef={bb84Ref}
                icon={<ShieldCheck className="h-5 w-5 text-emerald-400" />}
                title="BB84 QKD Oturum Tuzu"
                sub="≤%11 QBER Eve Dinleyici Kalkanı"
              />
              <ArchNode
                nodeRef={rsaRef}
                icon={<KeyRound className="h-5 w-5 text-[#a79bff]" />}
                title="RSA-OAEP-4096 + ECDH Ratchet"
                sub="Non-Extractable WebCrypto Kasası"
              />
              <ArchNode
                nodeRef={pqcRef}
                icon={<Cpu className="h-5 w-5 text-amber-300" />}
                title="Hybrid PQC Combiner"
                sub="HKDF-SHA-512 3'lü Hibrit Birleştirici"
              />
            </div>

            {/* Center QRSA1 Envelope Hub */}
            <div className="flex justify-center">
              <div
                ref={hubRef}
                className="relative z-10 flex flex-col items-center rounded-3xl border border-[#5b8cff]/50 bg-[#0d1527]/95 px-6 py-6 text-center shadow-[0_0_65px_-12px_rgba(91,140,255,0.75)]"
              >
                <QuantroLogo className="h-14 w-14" />
                <div className="mt-3 text-sm font-bold text-white">QRSA1 Zarfı</div>
                <div className="mt-0.5 font-mono text-[11px] text-emerald-300">
                  AES-256-GCM + AAD
                </div>
                <div className="mt-2 rounded-full border border-white/10 bg-black/40 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                  RSA-PSS İmzalı
                </div>
              </div>
            </div>

            {/* Right Zero-Trust Delivery & Recipient Vault */}
            <div className="space-y-4">
              <ArchNode
                nodeRef={bffRef}
                icon={<Lock className="h-5 w-5 text-[#749eff]" />}
                title="Zero-Trust Vercel BFF"
                sub="HttpOnly AES-GCM Çerez · Sıfır DB Anahtarı"
              />
              <ArchNode
                nodeRef={rlsRef}
                icon={<Database className="h-5 w-5 text-[#a79bff]" />}
                title="PostgreSQL FORCE RLS"
                sub="%100 Parametreli PL/pgSQL · auth.uid()"
              />
              <ArchNode
                nodeRef={deviceRef}
                icon={<Smartphone className="h-5 w-5 text-emerald-400" />}
                title="Alıcı Cihaz & Android APK"
                sub="IndexedDB Kasası · Uygulama İçi Güncelleme"
                highlight
              />
            </div>
          </div>

          {/* Animated SVG Beams (Desktop) */}
          <div className="hidden lg:block">
            <AnimatedBeam containerRef={containerRef} fromRef={qrngRef} toRef={hubRef} curvature={-40} duration={3.4} />
            <AnimatedBeam containerRef={containerRef} fromRef={bb84Ref} toRef={hubRef} curvature={-15} duration={3.8} delay={0.4} gradientStartColor="#34d399" gradientStopColor="#5b8cff" />
            <AnimatedBeam containerRef={containerRef} fromRef={rsaRef} toRef={hubRef} curvature={15} duration={3.6} delay={0.8} gradientStartColor="#a79bff" gradientStopColor="#5b8cff" />
            <AnimatedBeam containerRef={containerRef} fromRef={pqcRef} toRef={hubRef} curvature={42} duration={4.1} delay={1.2} gradientStartColor="#f5b942" gradientStopColor="#34d399" />

            <AnimatedBeam containerRef={containerRef} fromRef={hubRef} toRef={bffRef} curvature={-35} duration={3.5} delay={0.2} />
            <AnimatedBeam containerRef={containerRef} fromRef={hubRef} toRef={rlsRef} curvature={0} duration={3.9} delay={0.7} gradientStartColor="#5b8cff" gradientStopColor="#a79bff" />
            <AnimatedBeam containerRef={containerRef} fromRef={hubRef} toRef={deviceRef} curvature={35} duration={3.3} delay={1.1} gradientStartColor="#5b8cff" gradientStopColor="#34d399" />
          </div>
        </div>
      </div>
    </section>
  );
}
