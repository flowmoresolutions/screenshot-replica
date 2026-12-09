import { useEffect, useRef, useState } from "react";
import { photo } from "@/lib/photos";

const heroVideo = "/videos/homepage-jewelry-hero.mp4";

export function HeroMedia() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setMotionAllowed(!preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (!motionAllowed || failed) return;
    videoRef.current?.play().catch(() => setFailed(true));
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
          ref={videoRef}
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
          onCanPlay={() => setReady(true)}
          onError={() => setFailed(true)}
        />
      )}
    </>
  );
}
