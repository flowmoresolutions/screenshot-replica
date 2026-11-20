import { existsSync, readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { photos, photo } from "@/lib/photos";

describe("Portable original website images", () => {
  it("includes all 29 original images as unique physical local files", () => {
    expect(photos).toHaveLength(29);
    expect(new Set(photos.map((image) => image.src)).size).toBe(29);
    for (const image of photos) {
      expect(image.src.startsWith("/images/")).toBe(true);
      const path = resolve("public", image.src.slice(1));
      expect(existsSync(path), image.src).toBe(true);
      expect(readFileSync(path).byteLength).toBeGreaterThan(0);
    }
  });
  it("preserves the requested official logo and portrait filenames", () => {
    expect(photo(28).src).toBe("/images/logo/M_Bee_Jewelry_logo.svg");
    expect(photo(0).src).toBe("/images/client/Megan.jpeg");
  });
  it("populates all four requested image folders", () => {
    for (const folder of ["logo", "client", "jewelry", "gallery"]) {
      expect(readdirSync(resolve("public/images", folder)).length).toBeGreaterThan(0);
    }
  });
});