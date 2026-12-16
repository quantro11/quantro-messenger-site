import React, { useEffect, useState } from 'react';
import { FALLBACK_MANIFEST, fetchReleaseManifest, type ReleaseManifest } from './lib/release';
import { Navbar } from './components/sections/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { TrustMarquee } from './components/sections/TrustMarquee';
import { ArchitectureBeamSection } from './components/sections/ArchitectureBeamSection';
import { BentoFeaturesSection } from './components/sections/BentoFeaturesSection';
import { PricingSection } from './components/sections/PricingSection';
import { ApkDownloadSection } from './components/sections/ApkDownloadSection';
import { MetricsAndFaqSection } from './components/sections/MetricsAndFaqSection';

export function App() {
  const [manifest, setManifest] = useState<ReleaseManifest>(FALLBACK_MANIFEST);

  useEffect(() => {
    fetchReleaseManifest().then(setManifest).catch(() => {});
  }, []);

  const scrollToDownload = () => {
    document.getElementById('apk-indir')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#050608] text-[#f2f4f8]">
      <Navbar manifest={manifest} />
      <main>
        <HeroSection manifest={manifest} onQuickDownload={scrollToDownload} />
        <TrustMarquee />
        <ArchitectureBeamSection />
        <BentoFeaturesSection />
        <PricingSection />
        <ApkDownloadSection manifest={manifest} />
        <MetricsAndFaqSection manifest={manifest} onQuickDownload={scrollToDownload} />
      </main>
    </div>
  );
}

export default App;
