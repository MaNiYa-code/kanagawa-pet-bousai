import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getFreshness } from "./freshness";

describe("getFreshness", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-08-07T00:00:00Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("returns green for 0 days elapsed", () => {
    expect(getFreshness("2026-08-07")?.level).toBe("green");
  });

  it("returns green at the 30-day boundary", () => {
    expect(getFreshness("2026-07-08")?.level).toBe("green");
  });

  it("returns amber at 31 days elapsed", () => {
    expect(getFreshness("2026-07-07")?.level).toBe("amber");
  });

  it("returns amber at the 90-day boundary", () => {
    expect(getFreshness("2026-05-09")?.level).toBe("amber");
  });

  it("returns gray at 91+ days elapsed", () => {
    expect(getFreshness("2026-05-08")?.level).toBe("gray");
  });

  it("returns null for a null input (no last-confirmed date)", () => {
    expect(getFreshness(null)).toBeNull();
  });

  it("returns null for an invalid date string rather than throwing", () => {
    expect(() => getFreshness("not-a-date")).not.toThrow();
    expect(getFreshness("not-a-date")).toBeNull();
  });

  it("returns null for a future date rather than a negative day count", () => {
    expect(getFreshness("2026-09-01")).toBeNull();
  });
});
