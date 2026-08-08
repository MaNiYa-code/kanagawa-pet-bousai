import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import FreshnessBadge from "./FreshnessBadge";

describe("FreshnessBadge", () => {
  beforeEach(() => {
    vi.setSystemTime(new Date("2026-08-07T00:00:00Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders the green freshness label for a recent date", async () => {
    render(<FreshnessBadge lastConfirmed="2026-08-01" />);
    await waitFor(() => expect(screen.getByText(/確認済み・6日前/)).toBeInTheDocument());
  });

  it("renders nothing for a null lastConfirmed (no crash)", () => {
    const { container } = render(<FreshnessBadge lastConfirmed={null} />);
    expect(container.querySelector(".status-item")).toBeNull();
  });

  it("renders nothing for an invalid date string (no crash)", () => {
    const { container } = render(<FreshnessBadge lastConfirmed="not-a-date" />);
    expect(container.querySelector(".status-item")).toBeNull();
  });
});
