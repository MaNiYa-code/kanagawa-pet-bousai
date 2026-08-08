import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import ShareButton from "./ShareButton";

describe("ShareButton", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it("uses navigator.share when available and never falls back to clipboard", async () => {
    const shareMock = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "share", { value: shareMock, configurable: true });
    const writeTextMock = vi.fn();
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: writeTextMock },
      configurable: true,
    });

    render(<ShareButton title="t" url="https://example.jp/x" />);
    fireEvent.click(screen.getByRole("button"));
    await waitFor(() => expect(shareMock).toHaveBeenCalledWith({ title: "t", url: "https://example.jp/x" }));
    expect(writeTextMock).not.toHaveBeenCalled();
  });

  it("silently does nothing when the user cancels the native share sheet (AbortError)", async () => {
    const shareMock = vi.fn().mockRejectedValue(new DOMException("cancelled", "AbortError"));
    Object.defineProperty(navigator, "share", { value: shareMock, configurable: true });
    const writeTextMock = vi.fn();
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: writeTextMock },
      configurable: true,
    });

    render(<ShareButton title="t" url="https://example.jp/x" />);
    fireEvent.click(screen.getByRole("button"));
    await waitFor(() => expect(shareMock).toHaveBeenCalled());
    expect(writeTextMock).not.toHaveBeenCalled();
    expect(screen.getByRole("button")).toHaveTextContent("共有する");
  });

  it("falls back to clipboard when navigator.share rejects for a non-cancel reason", async () => {
    const shareMock = vi.fn().mockRejectedValue(new DOMException("blocked", "NotAllowedError"));
    Object.defineProperty(navigator, "share", { value: shareMock, configurable: true });
    const writeTextMock = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: writeTextMock },
      configurable: true,
    });

    render(<ShareButton title="t" url="https://example.jp/x" />);
    fireEvent.click(screen.getByRole("button"));
    await waitFor(() => expect(writeTextMock).toHaveBeenCalledWith("https://example.jp/x"));
    await waitFor(() => expect(screen.getByRole("button")).toHaveTextContent("コピーしました"));
  });

  it("stays on the un-copied label when clipboard.writeText rejects", async () => {
    Object.defineProperty(navigator, "share", { value: undefined, configurable: true });
    const writeTextMock = vi.fn().mockRejectedValue(new Error("denied"));
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: writeTextMock },
      configurable: true,
    });

    render(<ShareButton title="t" url="https://example.jp/x" />);
    fireEvent.click(screen.getByRole("button"));
    await waitFor(() => expect(writeTextMock).toHaveBeenCalled());
    expect(screen.getByRole("button")).toHaveTextContent("共有する");
  });

  it("reverts the label back to 共有する after 2 seconds", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    Object.defineProperty(navigator, "share", { value: undefined, configurable: true });
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: vi.fn().mockResolvedValue(undefined) },
      configurable: true,
    });

    render(<ShareButton title="t" url="https://example.jp/x" />);
    fireEvent.click(screen.getByRole("button"));
    await waitFor(() => expect(screen.getByRole("button")).toHaveTextContent("コピーしました"));
    vi.advanceTimersByTime(2000);
    await waitFor(() => expect(screen.getByRole("button")).toHaveTextContent("共有する"));
  });
});
