import { useEffect, useRef } from "react";
import { photo } from "@/lib/photos";

export const heroVideoSrc = "/videos/homepage-jewelry-hero.mp4";

/**
 * Full-width homepage background video.
 * The <video> markup is written as raw HTML so the server-rendered page already carries
 * the native `muted autoplay loop playsinline` attributes (React omits `muted` from SSR
 * output, which makes desktop Chrome/Edge/Firefox refuse autoplay before hydration).
 */
export function heroVideoMarkup(poster: string) {
  return `<video class="hero-video" autoplay muted loop playsinline webkit-playsinline disablepictureinpicture disableremoteplayback preload="auto" poster="${poster}" aria-hidden="true" tabindex="-1"><source src="${heroVideoSrc}" type="video/mp4"></video>`;
}

export function HomeHeroBackground() {
  const poster = photo(18).src;
  const holder = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = holder.current?.querySelector("video");
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const markPlaying = () => video.setAttribute("data-playing", "true");
    const markFailed = () => holder.current?.setAttribute("data-failed", "true");
    const play = () => {
      if (reduce.matches) return video.pause();
      video.muted = true;
      video.defaultMuted = true;
      void video.play()?.catch(() => undefined);
    };
    const onMotionChange = () => (reduce.matches ? video.pause() : play());
    video.addEventListener("playing", markPlaying);
    video.addEventListener("error", markFailed, true);
    video.querySelector("source")?.addEventListener("error", markFailed);
    reduce.addEventListener("change", onMotionChange);
    window.addEventListener("pointerdown", play, { once: true });
    if (!video.paused) markPlaying();
    play();
    return () => {
      video.removeEventListener("playing", markPlaying);
      video.removeEventListener("error", markFailed, true);
      reduce.removeEventListener("change", onMotionChange);
      window.removeEventListener("pointerdown", play);
    };
  }, []);

  return (
    <div className="hero-background" aria-hidden="true">
      <img className="hero-fallback" src={poster} alt="" fetchPriority="high" />
      <div
        ref={holder}
        className="hero-video-holder"
        dangerouslySetInnerHTML={{ __html: heroVideoMarkup(poster) }}
      />
      <div className="hero-overlay" />
    </div>
  );
}
