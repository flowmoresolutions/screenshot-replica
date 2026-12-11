// UTC makes the seasonal window identical for visitors in every timezone.
export const snowfallStartsAt = Date.parse("2026-12-11T00:00:00Z");
export const snowfallEndsAt = Date.parse("2027-01-01T00:00:00Z");

export function isSnowfallSeason(now = Date.now()): boolean {
  return now >= snowfallStartsAt && now < snowfallEndsAt;
}