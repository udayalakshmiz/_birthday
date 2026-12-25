import { useState } from 'react';
import { Menu, Sparkles, Pause, Play, X } from 'lucide-react';
import { birthdayContent } from '../data/birthdayContent';

/**
 * Navbar
 * Sleek translucent floating pill navigation with instant chapter switching
 * (no page scroll), reduced-motion toggle, and a responsive mobile drawer.
 */
export default function Navbar({
  chapters = [],
  activeIndex = 0,
  onNavigate,
  reducedMotion,
  onToggleReducedMotion,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSelect = (idx) => {
    onNavigate?.(idx);
    setMenuOpen(false);
  };

  // Show the main chapter links in the top bar (skip Entrance since brand logo links there)
  const navChapters = chapters
    .map((chapter, index) => ({ ...chapter, index }))
    .filter((chapter) => chapter.id !== 'welcome');

  return (
    <>
      <nav className="navbar" aria-label="Primary navigation">
        <button
          type="button"
          className="navbar-brand"
          onClick={() => handleSelect(0)}
          aria-label="Return to Entrance"
        >
          <Sparkles size={16} strokeWidth={1.8} />
          <span>{birthdayContent.siteTitle}</span>
        </button>

        <div className="navbar-links">
          {navChapters.map((chapter) => (
            <button
              key={chapter.id}
              type="button"
              className={`navbar-link ${chapter.index === activeIndex ? 'is-active' : ''}`}
              onClick={() => handleSelect(chapter.index)}
            >
              {chapter.label}
            </button>
          ))}
        </div>

        <div className="navbar-actions">
          <button
            type="button"
            className={`icon-pill-btn ${reducedMotion ? 'is-active' : ''}`}
            onClick={onToggleReducedMotion}
            title={reducedMotion ? 'Enable animations' : 'Reduce motion'}
            aria-label={reducedMotion ? 'Enable animations' : 'Reduce motion'}
            aria-pressed={reducedMotion}
          >
            {reducedMotion ? <Play size={13} /> : <Pause size={13} />}
            <span className="motion-label">
              {reducedMotion ? 'Motion Off' : 'Motion On'}
            </span>
          </button>

          <button
            type="button"
            className="navbar-mobile-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="mobile-menu-drawer" role="dialog" aria-label="Mobile navigation">
          {chapters.map((chapter, index) => (
            <button
              key={chapter.id}
              type="button"
              className={`navbar-link ${index === activeIndex ? 'is-active' : ''}`}
              onClick={() => handleSelect(index)}
              style={{ textAlign: 'left' }}
            >
              {chapter.label}
            </button>
          ))}
        </div>
      )}
    </>
  );
}
