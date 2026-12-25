import { Sparkles } from 'lucide-react';
import { birthdayContent } from '../data/birthdayContent';

/**
 * LoadingScreen
 * Brief dreamy midnight-blue shimmer screen displayed while fonts and
 * the opening scene settle.
 */
export default function LoadingScreen({ isVisible }) {
  return (
    <div
      className={`loading-screen ${isVisible ? '' : 'is-hidden'}`}
      role="status"
      aria-live="polite"
      aria-hidden={!isVisible}
    >
      <div className="loading-star-ring">
        <Sparkles size={30} strokeWidth={1.4} className="loading-star-icon" />
      </div>
      <div className="loading-title">{birthdayContent.siteTitle}</div>
      <div className="loading-subtitle">Preparing your little universe</div>
    </div>
  );
}
