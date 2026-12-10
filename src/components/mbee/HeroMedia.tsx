import { useCallback, useEffect, useRef, useState } from "react";
import { photo } from "@/lib/photos";

const heroVideo = "/videos/homepage-jewelry-hero.mp4";

export function HeroMedia() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  const setVideoRef = useCallback((video: HTMLVideoElement | null) => {
    videoRef.current = video;
    if (video) {
      // Set the native properties before playback for desktop WebKit and mobile Safari.
      video.defaultMuted = true;
      video.muted = true;
    }
  }, []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setMotionAllowed(!preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (!motionAllowed || failed) return;
    const video = videoRef.current;
    if (!video) return;

    const attemptPlay = () => {
      if (!video.paused && !video.ended) return;
      video.defaultMuted = true;
      video.muted = true;
      const playback = video.play();
      if (playback) {
        void playback.catch(() => {
          // Autoplay rejection is not a media failure. Keep the video mounted and
          // the poster visible; playback retries when ready, visible, or interacted with.
        });
      }
    };
    const retryWhenVisible = () => {
      if (document.visibilityState === "visible") attemptPlay();
    };

    attemptPlay();
    video.addEventListener("canplay", attemptPlay);
    document.addEventListener("visibilitychange", retryWhenVisible);
    window.addEventListener("pointerdown", attemptPlay, { passive: true });
    window.addEventListener("touchstart", attemptPlay, { passive: true });
    window.addEventListener("keydown", attemptPlay);

    return () => {
      video.removeEventListener("canplay", attemptPlay);
      document.removeEventListener("visibilitychange", retryWhenVisible);
      window.removeEventListener("pointerdown", attemptPlay);
      window.removeEventListener("touchstart", attemptPlay);
      window.removeEventListener("keydown", attemptPlay);
    };
  }, [motionAllowed, failed]);

  return (
    <>
      <img
        className="hero-media hero-poster"
        src={photo(18).src}
        alt="A thoughtful collection of gold and diamond rings"
        fetchPriority="high"
      />
      {motionAllowed && !failed && (
        <video
          ref={setVideoRef}
          className="hero-media hero-video"
          data-ready={ready}
          src={heroVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setReady(true)}
          onError={() => setFailed(true)}
        />
      )}
    </>
  );
}
