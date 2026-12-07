import React from 'react';
import { usePageScroll } from './hooks/useScrollProgress';
import { ScrollJourneyBar } from './components/ScrollJourneyBar';
import { HeroSection } from './components/HeroSection';
import { ScrollTimelineSection } from './components/ScrollTimelineSection';
import { PhotoGallerySection } from './components/PhotoGallerySection';
import { LoveLetterSection } from './components/LoveLetterSection';
import { LoveCheckSection } from './components/LoveCheckSection';
import { CreativeWidgetsSection } from './components/CreativeWidgetsSection';
import { MusicBoxWidget } from './components/MusicBoxWidget';
import { FooterSection } from './components/FooterSection';

export default function App() {
  const scrollProgress = usePageScroll();

  return (
    <>
      <ScrollJourneyBar scrollProgress={scrollProgress} />
      <main>
        <HeroSection />
        <ScrollTimelineSection />
        <PhotoGallerySection />
        <LoveLetterSection />
        <LoveCheckSection />
        <CreativeWidgetsSection />
      </main>
      <FooterSection />
      <MusicBoxWidget />
    </>
  );
}
