import { beforeEach, describe, expect, it } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import MunicipalitySelect from "./MunicipalitySelect";
import type { Municipality } from "../data/municipalities";

const municipalities: Municipality[] = [
  {
    slug: "fujisawa-shi",
    name: "藤沢市",
    nameEn: "FUJISAWA",
    confirmationStatus: "confirmed",
    evacuationType: "same_room",
    facility: null,
    acceptanceConditions: null,
    stockpileDays: null,
    excludedAnimals: null,
    sourceUrl: "https://example.jp",
    lastConfirmed: "2026-08-01",
  },
];

describe("MunicipalitySelect", () => {
  beforeEach(() => {
    // jsdom doesn't implement navigation; stub location.href as a writable field.
    Object.defineProperty(window, "location", {
      value: { href: "" },
      writable: true,
      configurable: true,
    });
  });

  it("navigates to the selected municipality slug", () => {
    render(<MunicipalitySelect municipalities={municipalities} />);
    fireEvent.change(screen.getByLabelText("市町村を選択"), {
      target: { value: "fujisawa-shi" },
    });
    expect(window.location.href).toBe("/fujisawa-shi");
  });

  it("does not navigate when the value is empty", () => {
    render(<MunicipalitySelect municipalities={municipalities} />);
    fireEvent.change(screen.getByLabelText("市町村を選択"), { target: { value: "" } });
    expect(window.location.href).toBe("");
  });
});
