import { describe, expect, it } from "vitest";
import { carePolicy, contact } from "@/lib/content";
describe("Verified M Bee Jewelry policies", () => {
  it("limits repairs to M Bee purchases", () => {
    expect(carePolicy.repairEligibility).toBe("Only jewelry purchased from M Bee Jewelry");
  });
  it("sets an approximate two to four week repair window", () => {
    expect(carePolicy.repairWeeks).toEqual([2, 4]);
  });
  it("offers complimentary client cleaning and polishing", () => {
    expect(carePolicy.cleaning).toBe(
      "Complimentary cleaning and polishing for M Bee Jewelry clients",
    );
  });
  it("covers manufacturing defects in custom jewelry warranties", () => {
    expect(carePolicy.warranty).toContain("manufacturing defects");
  });
  it("keeps verified weekday hours", () => {
    expect(contact.hours).toBe("Monday–Friday: 9 AM–5 PM");
  });
  it("keeps weekends closed", () => {
    expect(contact.weekends).toBe("Saturday–Sunday: Closed");
  });
});
