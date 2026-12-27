import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { BalloonReveal } from "@/components/HeartBalloon";

describe("balloon reveal", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => ({ matches: false })),
    );
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  function advance(seconds: number) {
    for (let i = 0; i < seconds; i++) act(() => vi.advanceTimersByTime(1000));
  }

  it("automatically goes to the next page after fifteen seconds, not before", () => {
    const next = vi.fn();
    render(<BalloonReveal onContinue={next} />);
    advance(14);
    expect(next).not.toHaveBeenCalled();
    advance(1);
    expect(next).toHaveBeenCalledTimes(1);
  });

  it("allows the countdown to be paused and resumed", () => {
    const next = vi.fn();
    render(<BalloonReveal onContinue={next} />);
    advance(2);
    fireEvent.click(screen.getByRole("button", { name: "Pause countdown" }));
    advance(10);
    expect(next).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Resume countdown" }));
    advance(13);
    expect(next).toHaveBeenCalledTimes(1);
  });

  it("waits for the visitor when reduced motion is preferred", () => {
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => ({ matches: true })),
    );
    const next = vi.fn();
    render(<BalloonReveal onContinue={next} />);
    advance(10);
    expect(next).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Resume countdown" }));
    advance(15);
    expect(next).toHaveBeenCalledTimes(1);
  });
});
