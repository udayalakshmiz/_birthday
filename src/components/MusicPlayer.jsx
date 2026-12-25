import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { birthdayContent } from '../data/birthdayContent';
import { resolveMusic } from '../hooks/useAssetLoader';

/**
 * MusicPlayer
 * Floating background music player configured to play as soon as the site opens.
 * - Attempts immediate autoplay on mount.
 * - If the browser blocks unmuted autoplay on a fresh visit, automatically starts
 *   on the visitor's very first click/tap/keypress anywhere on the page.
 * - Respects manual Pause so it won't unexpectedly restart after you pause it.
 */
export default function MusicPlayer() {
  const audioRef = useRef(null);
  const userPausedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [notice, setNotice] = useState('');

  const { title, subtitle, fileName, directUrl } = birthdayContent.music;
  const audioSrc = resolveMusic(fileName, directUrl);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(() => setNotice(''), 4200);
    return () => clearTimeout(timer);
  }, [notice]);

  // Attempt immediate autoplay on load, with graceful first-interaction fallback
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !audioSrc) return undefined;

    let unlocked = false;
    const events = ['pointerdown', 'keydown', 'touchstart'];

    const removeListeners = () => {
      events.forEach((evt) => window.removeEventListener(evt, unlockOnFirstGesture));
    };

    const tryPlay = async () => {
      if (unlocked || userPausedRef.current) return;
      try {
        await audio.play();
        unlocked = true;
        removeListeners();
      } catch {
        // Browser blocked unmuted autoplay; wait for first user interaction
      }
    };

    const unlockOnFirstGesture = (event) => {
      // Let the Play/Pause/Mute buttons handle their own clicks cleanly
      if (event.target?.closest?.('.music-player')) return;
      tryPlay();
    };

    // 1. Try playing immediately when the page loads
    tryPlay();

    // 2. Fallback: unlock cleanly on the very first tap/click/key anywhere
    events.forEach((evt) =>
      window.addEventListener(evt, unlockOnFirstGesture, { passive: true })
    );

    return () => {
      removeListeners();
    };
  }, [audioSrc]);

  const handleTogglePlay = async () => {
    if (!audioSrc) {
      setNotice('Add your MP3 to src/assets/music/ and set music.fileName in birthdayContent.js');
      return;
    }

    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      userPausedRef.current = true;
      audio.pause();
    } else {
      userPausedRef.current = false;
      try {
        await audio.play();
      } catch {
        setNotice('Could not play audio file. Please check the file path in birthdayContent.js.');
      }
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (audioRef.current) {
      audioRef.current.muted = nextMuted;
    }
  };

  return (
    <div className="music-player" aria-label="Background music player">
      {notice && (
        <div className="music-notice" role="status">
          {notice}
        </div>
      )}

      {audioSrc && (
        <audio
          ref={audioRef}
          src={audioSrc}
          autoPlay
          loop
          preload="auto"
          muted={isMuted}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />
      )}

      <div className="music-pill">
        <button
          type="button"
          className="music-btn"
          onClick={handleTogglePlay}
          aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        >
          {isPlaying ? <Pause size={16} /> : <Play size={16} style={{ marginLeft: '2px' }} />}
        </button>

        <div className="music-info">
          <span className="music-title">{title}</span>
          <span className="music-sub">
            {audioSrc ? (isPlaying ? 'Now playing' : subtitle) : 'No song added yet'}
          </span>
        </div>

        <div className={`music-eq ${isPlaying && !isMuted ? 'is-playing' : ''}`} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <button
          type="button"
          className="music-mute-btn"
          onClick={handleToggleMute}
          aria-label={isMuted ? 'Unmute music' : 'Mute music'}
        >
          {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
        </button>
      </div>
    </div>
  );
}
