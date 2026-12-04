import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

interface ScrollVideoBackgroundProps {
  src: string;
  children?: React.ReactNode;
  className?: string;
}

export function ScrollVideoBackground({ src, children, className = '' }: ScrollVideoBackgroundProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [debugInfo, setDebugInfo] = useState({ time: 0, duration: 0, ready: false });

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
  }, []);

  // Force pause immediately and on every render - video must NEVER autoplay
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    
    // Immediately pause
    video.pause();
    
    // Also pause on any play attempt (belt and suspenders)
    const preventPlay = () => video.pause();
    video.addEventListener('play', preventPlay);
    
    return () => {
      video.removeEventListener('play', preventPlay);
    };
  }, []);

  useGSAP(
    () => {
      const container = containerRef.current;
      const video = videoRef.current;
      if (!container || !video) return;

      let ctx: gsap.Context | null = null;

      const setup = () => {
        const duration = video.duration;
        if (!duration || !isFinite(duration)) return;

        // Force pause and set to end frame (top of building)
        video.pause();
        video.currentTime = duration - 0.1;
        setDebugInfo({ time: duration, duration, ready: true });

        ctx = gsap.context(() => {
          // Animate from END (top of building) to START (base of building)
          gsap.fromTo(
            video,
            { currentTime: duration - 0.1 },
            {
              currentTime: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: container,
                start: 'top top',
                end: 'bottom bottom',
                scrub: 1.5, // "Butter smooth" - 1.5s catch-up delay
                onUpdate: () => {
                  setDebugInfo((prev) => ({
                    ...prev,
                    time: video.currentTime,
                  }));
                },
              },
            }
          );
        }, container);
      };

      if (video.readyState >= 1) {
        setup();
      } else {
        video.addEventListener('loadedmetadata', setup, { once: true });
      }

      return () => {
        ctx?.revert();
        ScrollTrigger.getAll().forEach((st) => st.kill());
      };
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className={`scroll-container relative min-h-[500vh] ${className}`}>
      {/* Layer 1: Fixed Video Background (z-0) */}
      <video
        ref={videoRef}
        src={src}
        muted
        playsInline
        preload="auto"
        className="fixed inset-0 w-full h-full object-cover z-0 pointer-events-none"
      />

      {/* Subtle overlay for text readability */}
      <div className="fixed inset-0 z-[1] bg-gradient-to-b from-slate-900/40 via-transparent to-slate-900/50 pointer-events-none" />

      {/* Layer 2: Content Overlay (z-10) */}
      <div className="relative z-10">
        {children}
      </div>

      {/* Debug HUD */}
      <div className="fixed top-20 right-4 z-50 rounded-md border border-border bg-background/80 px-3 py-2 text-xs text-foreground backdrop-blur">
        <div>Time: {debugInfo.time.toFixed(2)}s</div>
        <div>Duration: {debugInfo.duration.toFixed(2)}s</div>
        <div>Ready: {debugInfo.ready ? '✓' : '...'}</div>
      </div>
    </div>
  );
}
