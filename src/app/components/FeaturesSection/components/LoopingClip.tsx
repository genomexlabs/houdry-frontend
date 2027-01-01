"use client";

import { useEffect, useRef, useState } from "react";

export function LoopingClip({
  src,
  poster,
  label,
}: {
  src: string;
  poster: string;
  label: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [activeSrc, setActiveSrc] = useState<string | undefined>(undefined);

  useEffect(() => {
    const video = videoRef.current;
    const wrap = wrapRef.current;
    if (!video || !wrap) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) {
          video.pause();
          return;
        }
        setActiveSrc(src);
        if (reduceMotion) return;
        void video.play().catch(() => {
          // Autoplay can be blocked until a gesture; muted loop still retries.
        });
      },
      { rootMargin: "200px 0px", threshold: 0.2 },
    );

    io.observe(wrap);
    return () => io.disconnect();
  }, [src]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !activeSrc) return;
    if (video.getAttribute("src") !== activeSrc) {
      video.src = activeSrc;
    }
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return;
    void video.play().catch(() => {
      // Source may still be loading; the observer play retries on intersect.
    });
  }, [activeSrc]);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const next = !muted;
    video.muted = next;
    setMuted(next);
    if (video.paused) {
      void video.play();
    }
  };

  return (
    <div
      ref={wrapRef}
      className="relative overflow-hidden rounded-[16px] bg-black"
    >
      <video
        ref={videoRef}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        className="aspect-video h-auto w-full object-contain"
        aria-label={label}
      />
      <button
        type="button"
        onClick={toggleMute}
        className="absolute bottom-3 right-3 rounded-full border border-white/20 bg-black/60 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-opacity hover:bg-black/80"
        aria-label={muted ? `Unmute ${label}` : `Mute ${label}`}
      >
        {muted ? "Unmute" : "Mute"}
      </button>
    </div>
  );
}
