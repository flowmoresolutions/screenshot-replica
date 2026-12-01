import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
const files = ["src/lib/content.ts", "src/components/mbee/pages.tsx", "src/components/mbee/shared.tsx"];
describe("materials copy", () => {
  it("never mentions sterling silver or semi-precious stones", () => {
    for (const f of files) expect(readFileSync(f, "utf8")).not.toMatch(/sterling silver|semi-precious/i);
  });
});
