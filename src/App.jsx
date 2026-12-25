import { useCallback, useEffect, useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import LoadingScreen from './components/LoadingScreen';
import StarfieldCanvas from './components/StarfieldCanvas';
import Navbar from './components/Navbar';
import WelcomeSection from './components/WelcomeSection';
import BirthdaySection from './components/BirthdaySection';
import MemoriesGallery from './components/MemoriesGallery';
import StickerShowcase from './components/StickerShowcase';
import Timeline from './components/Timeline';
import Chapter21 from './components/Chapter21';
import BirthdayLetter from './components/BirthdayLetter';
import GiftBox from './components/GiftBox';
import MusicPlayer from './components/MusicPlayer';
import CuteCharm from './components/CuteCharm';
import BalloonCharm from './components/BalloonCharm';
import AmbientBalloons from './components/AmbientBalloons';
import SiteCornerBalloons from './components/SiteCornerBalloons';
import { birthdayContent } from './data/birthdayContent';
import { useReducedMotion } from './hooks/useReducedMotion';

const CHAPTERS = [
  { id: 'welcome', label: 'Entrance' },
  { id: 'birthday', label: "Nithinu's Bday" },
  { id: 'memories', label: 'Memories' },
  { id: 'stickers', label: 'Stickers' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'chapter-21', label: 'Journey' },
  { id: 'letter', label: 'Letter' },
  { id: 'surprise', label: 'Surprise' },
];

function CelestialDivider() {
  return (
    <div className="celestial-divider" aria-hidden="true">
      <Sparkles size={15} strokeWidth={1.5} />
    </div>
  );
}

/**
 * App.jsx
 * Full continuous vertical scrolling experience across all 8 chapters.
 * Scroll naturally with mouse wheel / trackpad / touch, or jump smoothly
 * using the Navbar, right-side constellation dots, or quick-scroll pill.
 */
export default function App() {
  const { reducedMotion, toggleReducedMotion } = useReducedMotion();
  const [isLoading, setIsLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 950);
    return () => clearTimeout(timer);
  }, []);

  const scrollToChapter = useCallback(
    (index) => {
      const clamped = Math.max(0, Math.min(CHAPTERS.length - 1, index));
      const target = document.getElementById(CHAPTERS[clamped].id);
      if (target) {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion]
  );

  // Track which chapter is currently visible while scrolling
  useEffect(() => {
    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(Boolean);
    if (!sections.length || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length) {
          const idx = CHAPTERS.findIndex((c) => c.id === visible[0].target.id);
          if (idx !== -1) setActiveIndex(idx);
        }
      },
      { threshold: [0.2, 0.45, 0.7] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="universe-app">
      {/* Ambient twinkling midnight-blue night sky & drifting balloons */}
      <StarfieldCanvas reducedMotion={reducedMotion} />
      <AmbientBalloons reducedMotion={reducedMotion} />
      <SiteCornerBalloons />

      {/* Dreamy opening loader */}
      <LoadingScreen isVisible={isLoading} />

      {/* Floating glass pill navigation */}
      <Navbar
        chapters={CHAPTERS}
        activeIndex={activeIndex}
        onNavigate={scrollToChapter}
        reducedMotion={reducedMotion}
        onToggleReducedMotion={toggleReducedMotion}
      />

      {/* Connected Smooth-Scrolling Birthday Journey */}
      <main className="universe-main">
        {/* Section 1: The Magical Entrance */}
        <WelcomeSection
          reducedMotion={reducedMotion}
          onEnterSurprise={() => scrollToChapter(1)}
        />

        <CelestialDivider />

        {/* Section 2: Welcome to Chapter 21 */}
        <BirthdaySection reducedMotion={reducedMotion} />

        <CelestialDivider />

        {/* Section 3: Our Little Universe — Scrapbook Memories Gallery */}
        <MemoriesGallery reducedMotion={reducedMotion} />

        <CelestialDivider />

        {/* Section 4: Custom Photo Stickers Board */}
        <StickerShowcase reducedMotion={reducedMotion} />

        <CelestialDivider />

        {/* Section 5: Our Little Timeline */}
        <Timeline reducedMotion={reducedMotion} />

        <CelestialDivider />

        {/* Section 6: Chapter 21 — His New Journey */}
        <Chapter21 reducedMotion={reducedMotion} />

        <CelestialDivider />

        {/* Section 7: A Letter From Me (Interactive Envelope) */}
        <BirthdayLetter reducedMotion={reducedMotion} />

        <CelestialDivider />

        {/* Section 8: One Last Surprise — Interactive 3D Gift Box */}
        <GiftBox reducedMotion={reducedMotion} />
      </main>

      {/* Right-side constellation dots to jump up/down to any chapter */}
      <div className="chapter-dots" aria-label="Section navigation dots">
        {CHAPTERS.map((chapter, idx) => (
          <button
            key={chapter.id}
            type="button"
            className={`chapter-dot ${idx === activeIndex ? 'is-active' : ''}`}
            onClick={() => scrollToChapter(idx)}
            aria-label={`Scroll to ${chapter.label}`}
            title={chapter.label}
          />
        ))}
      </div>

      {/* Optional Floating Background Music Player (never autoplays) */}
      <MusicPlayer />

      {/* Minimal Sign-off Footer with tiny penguin, kitten & balloon companions */}
      <footer className="site-footer">
        <div className="footer-charms-row" aria-hidden="true">
          <BalloonCharm variant="duo" tone="silver" size={62} rotation={-8} animation="float" duration={6.6} />
          <CuteCharm name="penguin-heart" size={64} rotation={-5} animation="bob" duration={5.4} />
          <CuteCharm name="kitten-wave" size={62} rotation={6} animation="sway" duration={5.9} delay={0.3} />
          <BalloonCharm variant="heart" tone="ice" size={50} rotation={8} animation="sway" duration={6.2} delay={0.2} />
        </div>
        <p className="footer-text">
          <Heart size={14} fill="currentColor" strokeWidth={1.2} />
          <span>{birthdayContent.footer.text}</span>
        </p>
        <p className="footer-date">{birthdayContent.footer.date}</p>
      </footer>
    </div>
  );
}
