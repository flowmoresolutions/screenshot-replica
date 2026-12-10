import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { HeroMedia } from "@/components/mbee/HeroMedia";

function setReducedMotion(matches: boolean) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  });
}

describe("homepage hero media", () => {
  it("uses the local, natively muted, inline, looping homepage video when motion is allowed", async () => {
    setReducedMotion(false);
    Object.defineProperty(HTMLMediaElement.prototype, "play", {
      configurable: true,
      value: vi.fn().mockResolvedValue(undefined),
    });
    const { container } = render(<HeroMedia />);
    await waitFor(() => expect(container.querySelector("video")).toBeInTheDocument());
    const video = container.querySelector("video");
    expect(video).toHaveAttribute("src", "/videos/homepage-jewelry-hero.mp4");
    expect(video).toHaveProperty("muted", true);
    expect(video).toHaveProperty("defaultMuted", true);
    expect(video).toHaveAttribute("loop");
    expect(video).toHaveAttribute("playsinline");
    expect(video).toHaveAttribute("autoplay");
    expect(video).toHaveAttribute("preload", "auto");

    fireEvent.playing(video!);
    expect(video).toHaveAttribute("data-ready", "true");
  });

  it("keeps the video mounted and retries after an autoplay rejection", async () => {
    setReducedMotion(false);
    const play = vi
      .fn()
      .mockRejectedValueOnce(new DOMException("Autoplay blocked", "NotAllowedError"))
      .mockResolvedValue(undefined);
    Object.defineProperty(HTMLMediaElement.prototype, "play", {
      configurable: true,
      value: play,
    });

    const { container } = render(<HeroMedia />);
    await waitFor(() => expect(play).toHaveBeenCalled());
    await act(async () => Promise.resolve());
    expect(container.querySelector("video")).toBeInTheDocument();
    expect(container.querySelector("video")).toHaveAttribute("data-ready", "false");
    expect(screen.getByRole("img")).toBeInTheDocument();

    fireEvent.keyDown(document.body, { key: "Enter" });
    await waitFor(() => expect(play).toHaveBeenCalledTimes(2));
    expect(container.querySelector("video")).toBeInTheDocument();
  });

  it("keeps the still image and never loads video when reduced motion is requested", async () => {
    setReducedMotion(true);
    const { container } = render(<HeroMedia />);
    await waitFor(() => expect(window.matchMedia).toHaveBeenCalled());
    expect(container.querySelector("video")).not.toBeInTheDocument();
    expect(screen.getByRole("img")).toHaveAttribute("src", expect.stringMatching(/^\/images\//));
  });
});
