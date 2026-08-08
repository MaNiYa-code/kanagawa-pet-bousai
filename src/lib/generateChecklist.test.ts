import { describe, expect, it } from "vitest";
import { generateChecklist } from "./generateChecklist";
import type { Municipality } from "../data/municipalities";

function makeMunicipality(overrides: Partial<Municipality>): Municipality {
  return {
    slug: "test-shi",
    name: "テスト市",
    nameEn: "TEST",
    confirmationStatus: "confirmed",
    evacuationType: "separate_space",
    facility: null,
    acceptanceConditions: null,
    stockpileDays: null,
    excludedAnimals: null,
    sourceUrl: "https://example.jp",
    lastConfirmed: "2026-08-01",
    ...overrides,
  };
}

describe("generateChecklist", () => {
  it("needs_research overrides every other rule and returns only the two fixed items", () => {
    const m = makeMunicipality({
      confirmationStatus: "needs_research",
      evacuationType: "same_room",
      stockpileDays: 7,
      excludedAnimals: ["特定動物"],
    });
    const items = generateChecklist(m);
    expect(items.map((i) => i.key)).toEqual(["id-tag", "cage"]);
  });

  it("no_policy also overrides other rules", () => {
    const m = makeMunicipality({ confirmationStatus: "no_policy", stockpileDays: 5 });
    const items = generateChecklist(m);
    expect(items.map((i) => i.key)).toEqual(["id-tag", "cage"]);
  });

  it("confirmed municipality with stockpileDays shows the stockpile item with the correct day count", () => {
    const m = makeMunicipality({ stockpileDays: 5 });
    const items = generateChecklist(m);
    const stockpile = items.find((i) => i.key === "stockpile");
    expect(stockpile?.title).toBe("フード・水（5日分）");
  });

  it("confirmed municipality with stockpileDays=null omits the stockpile item entirely", () => {
    const m = makeMunicipality({ stockpileDays: null });
    const items = generateChecklist(m);
    expect(items.find((i) => i.key === "stockpile")).toBeUndefined();
  });

  it("confirmed municipality with excludedAnimals shows the excluded-animals item", () => {
    const m = makeMunicipality({ excludedAnimals: ["特定動物", "爬虫類"] });
    const items = generateChecklist(m);
    const excluded = items.find((i) => i.key === "excluded-animals");
    expect(excluded?.description).toBe("特定動物、爬虫類");
  });

  it("confirmed municipality with excludedAnimals=[] omits the excluded-animals item", () => {
    const m = makeMunicipality({ excludedAnimals: [] });
    const items = generateChecklist(m);
    expect(items.find((i) => i.key === "excluded-animals")).toBeUndefined();
  });

  it("evacuationType same_room shows the same-room notice", () => {
    const m = makeMunicipality({ evacuationType: "same_room" });
    const items = generateChecklist(m);
    expect(items.find((i) => i.key === "same-room-notice")).toBeDefined();
  });

  it("evacuationType separate_space does not show the same-room notice", () => {
    const m = makeMunicipality({ evacuationType: "separate_space" });
    const items = generateChecklist(m);
    expect(items.find((i) => i.key === "same-room-notice")).toBeUndefined();
  });

  it("evacuationType car_only does not show the same-room notice", () => {
    const m = makeMunicipality({ evacuationType: "car_only" });
    const items = generateChecklist(m);
    expect(items.find((i) => i.key === "same-room-notice")).toBeUndefined();
  });

  it("always includes the two fixed items for confirmed municipalities", () => {
    const m = makeMunicipality({});
    const items = generateChecklist(m);
    expect(items.map((i) => i.key)).toContain("id-tag");
    expect(items.map((i) => i.key)).toContain("cage");
  });
});
