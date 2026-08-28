import { useEffect, useRef, useState } from 'react';
import { slides } from '@/slideLoader';

const SCENE_DURATIONS = [
  5200, 3200, 3000, 2800, 3400,
  3600, 3000, 3600, 3400, 3400,
  3200, 3400, 4200, 3400, 3400,
  3200, 3800, 3400, 3500, 3600,
  3800, 4300, 4200, 4000, 5200,
] as const;

const clampIndex = (value: number) =>
  Math.max(0, Math.min(slides.length - 1, value));

export default function CinematicExperience() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [outgoingIndex, setOutgoingIndex] = useState<number | null>(null);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const exitTimerRef = useRef<number | null>(null);
  const base = import.meta.env.BASE_URL;

  const goTo = (nextIndex: number) => {
    const target = clampIndex(nextIndex);
    if (target === currentIndex) {
      setPlaying(true);
      return;
    }

    setOutgoingIndex(currentIndex);
    setCurrentIndex(target);
    setProgress(0);
    setPlaying(true);

    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
    }
    exitTimerRef.current = window.setTimeout(
      () => setOutgoingIndex(null),
      reducedMotion ? 0 : 760,
    );
  };

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mediaQuery.matches);
    update();
    mediaQuery.addEventListener('change', update);
    return () => mediaQuery.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    return () => {
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!playing) return;

    const duration = reducedMotion ? 1200 : SCENE_DURATIONS[currentIndex];
    const startedAt = performance.now();
    const progressTimer = window.setInterval(() => {
      setProgress(Math.min(1, (performance.now() - startedAt) / duration));
    }, 80);
    const advanceTimer = window.setTimeout(() => {
      goTo((currentIndex + 1) % slides.length);
    }, duration);

    return () => {
      window.clearInterval(progressTimer);
      window.clearTimeout(advanceTimer);
    };
  }, [currentIndex, playing, reducedMotion]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight' || event.key === 'PageDown') {
        event.preventDefault();
        goTo((currentIndex + 1) % slides.length);
      } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault();
        goTo((currentIndex - 1 + slides.length) % slides.length);
      } else if (event.key === ' ') {
        event.preventDefault();
        setPlaying((value) => !value);
      } else if (event.key === 'Escape') {
        window.location.href = base;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [base, currentIndex]);

  useEffect(() => {
    const activeVideo = document.querySelector(
      '.cinema-slide-enter video',
    ) as HTMLVideoElement | null;
    if (!activeVideo) return;

    activeVideo.controls = false;
    activeVideo.muted = true;
    activeVideo.loop = true;
    activeVideo.playsInline = true;
    void activeVideo.play().catch(() => undefined);
  }, [currentIndex]);

  if (slides.length === 0) return null;

  const activeSlide = slides[currentIndex] ?? slides[0];
  const outgoingSlide =
    outgoingIndex === null ? null : slides[outgoingIndex] ?? null;
  const ActiveSlide = activeSlide.Component;
  const OutgoingSlide = outgoingSlide?.Component;

  return (
    <main className={`cinema-shell${reducedMotion ? ' reduced-motion' : ''}`}>
      <div className="cinema-ambient" aria-hidden="true">
        <div className="cinema-orb cinema-orb-one" />
        <div className="cinema-orb cinema-orb-two" />
        <div className="cinema-grid" />
        <div className="cinema-trail cinema-trail-one" />
        <div className="cinema-trail cinema-trail-two" />
      </div>

      <div className="cinema-brand-watermark" aria-hidden="true">
        <img
          src={base + 'media/platapay-logo.jpeg'}
          crossOrigin="anonymous"
          alt=""
        />
      </div>

      <div className="cinema-stage">
        {OutgoingSlide && (
          <div className="cinema-slide cinema-slide-exit" aria-hidden="true">
            <OutgoingSlide />
          </div>
        )}
        <div
          key={`${activeSlide.id}-${currentIndex}`}
          className="cinema-slide cinema-slide-enter"
        >
          <ActiveSlide />
        </div>
      </div>

      <header className="cinema-topbar">
        <img
          src={base + 'media/platapay-logo.jpeg'}
          crossOrigin="anonymous"
          className="cinema-topbar-logo"
          alt="PlataPay"
        />
        <div className="cinema-mode-label">
          <span>LIVE CINEMA MODE</span>
          <strong>{activeSlide.title}</strong>
        </div>
        <a className="cinema-exit-link" href={base}>
          REGULAR DECK
        </a>
      </header>

      <footer className="cinema-controls" aria-label="Presentation controls">
        <button
          type="button"
          className="cinema-control-button"
          onClick={() => setPlaying((value) => !value)}
          aria-label={playing ? 'Pause presentation' : 'Play presentation'}
        >
          {playing ? 'PAUSE' : 'PLAY'}
        </button>
        <button
          type="button"
          className="cinema-control-button"
          onClick={() => goTo((currentIndex - 1 + slides.length) % slides.length)}
          aria-label="Previous slide"
        >
          PREV
        </button>
        <div
          className="cinema-progress"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={slides.length}
          aria-valuenow={currentIndex + progress}
          aria-label={`Slide ${currentIndex + 1} of ${slides.length}`}
        >
          <span
            className="cinema-progress-fill"
            style={{
              width: `${((currentIndex + progress) / slides.length) * 100}%`,
            }}
          />
        </div>
        <button
          type="button"
          className="cinema-control-button"
          onClick={() => goTo((currentIndex + 1) % slides.length)}
          aria-label="Next slide"
        >
          NEXT
        </button>
        <span className="cinema-slide-count">
          {String(currentIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
        </span>
      </footer>
    </main>
  );
}