import { describe, expect, it } from "vitest";
import { cn } from "@/lib/utils";

describe("cn utility", () => {
  it("merges conditional class names cleanly", () => {
    const isActive = true;
    const isDisabled = false;
    expect(cn("base-class", isActive && "active", isDisabled && "disabled")).toBe(
      "base-class active",
    );
  });

  it("resolves conflicting Tailwind utility classes in favor of the last class", () => {
    expect(cn("px-2 py-1 text-sm", "px-4 text-lg")).toBe("py-1 px-4 text-lg");
  });

  it("ignores null, undefined, and empty values", () => {
    expect(cn("flex", undefined, null, "", "items-center")).toBe("flex items-center");
  });
});
