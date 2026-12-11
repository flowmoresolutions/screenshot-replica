import { act, cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SeasonalSnowfall } from "@/components/mbee/SeasonalSnowfall";
import { isSnowfallSeason } from "@/lib/seasonal-snow";

afterEach(() => { cleanup(); vi.useRealTimers(); vi.restoreAllMocks(); });

describe("seasonal snowfall window", () => {
  it("starts on December 11, 2026, not before", () => {
    expect(isSnowfallSeason(Date.parse("2026-12-10T23:59:59.999Z"))).toBe(false);
    expect(isSnowfallSeason(Date.parse("2026-12-11T00:00:00Z"))).toBe(true);
  });

  it("ends after exactly 21 days on January 1, 2027", () => {
    expect(Date.parse("2027-01-01T00:00:00Z") - Date.parse("2026-12-11T00:00:00Z")).toBe(21 * 86_400_000);
    expect(isSnowfallSeason(Date.parse("2026-12-31T23:59:59.999Z"))).toBe(true);
    expect(isSnowfallSeason(Date.parse("2027-01-01T00:00:00Z"))).toBe(false);
    expect(isSnowfallSeason(Date.parse("2027-12-11T00:00:00Z"))).toBe(false);
  });

  it("removes snowfall at the deadline on a page left open", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-31T23:59:59Z"));
    const { container } = render(<SeasonalSnowfall />);
    expect(container.childElementCount).toBe(1);
    act(() => { vi.advanceTimersByTime(1000); });
    expect(container.childElementCount).toBe(0);
  });

  it("disables snowfall when reduced motion is requested", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-11T12:00:00Z"));
    vi.spyOn(window, "matchMedia").mockReturnValue({
      matches: true, media: "(prefers-reduced-motion: reduce)", onchange: null,
      addEventListener: vi.fn(), removeEventListener: vi.fn(),
      addListener: vi.fn(), removeListener: vi.fn(), dispatchEvent: vi.fn(),
    });
    const { container } = render(<SeasonalSnowfall />);
    expect(container.childElementCount).toBe(0);
  });
});