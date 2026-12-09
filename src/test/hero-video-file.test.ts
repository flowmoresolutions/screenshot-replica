import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("portable homepage video", () => {
  it("includes the actual unchanged optimized MP4 at the required public path", () => {
    const video = readFileSync("public/videos/homepage-jewelry-hero.mp4");
    expect(video.length).toBe(2889613);
    expect(video.toString("ascii", 4, 8)).toBe("ftyp");
    expect(createHash("sha256").update(video).digest("hex")).toBe(
      "3307e3947f6d61cde3bfaa6212e1bcbf8408c2a90ba081269b7abb995adfe7f7",
    );
  });
});