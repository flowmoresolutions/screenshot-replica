import { render } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { HomeHeroBackground, heroVideoSrc } from "@/components/mbee/HomeHero";

function setReducedMotion(matches: boolean) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches, media: query, addEventListener: vi.fn(), removeEventListener: vi.fn(),
    })),
  });
}

describe("homepage hero video", () => {
  it("server HTML carries the native autoplay attributes and the local MP4", () => {
    const html = renderToString(<HomeHeroBackground />);
    for (const attr of ["autoplay", "muted", "loop", "playsinline"]) expect(html).toMatch(new RegExp(`<video[^>]* ${attr}[ >]`));
    expect(html).toContain(`src="${heroVideoSrc}" type="video/mp4"`);
    expect(heroVideoSrc).toBe("/videos/homepage-jewelry-hero.mp4");
    expect(html).toMatch(/<img[^>]*class="hero-fallback"[^>]*src="\/images\//);
  });

  it("starts muted playback when motion is allowed", () => {
    setReducedMotion(false);
    const play = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(HTMLMediaElement.prototype, "play", { configurable: true, value: play });
    const { container } = render(<HomeHeroBackground />);
    expect(play).toHaveBeenCalled();
    expect(container.querySelector("video")).toHaveProperty("muted", true);
  });

  it("does not play when reduced motion is requested", () => {
    setReducedMotion(true);
    const play = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(HTMLMediaElement.prototype, "play", { configurable: true, value: play });
    Object.defineProperty(HTMLMediaElement.prototype, "pause", { configurable: true, value: vi.fn() });
    render(<HomeHeroBackground />);
    expect(play).not.toHaveBeenCalled();
  });
});
