import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ReasonsDeck } from "@/components/ReasonsDeck";

afterEach(cleanup);

describe("reasons presentation", () => {
  it("advances through all four slides with the full-page next control", () => {
    render(<ReasonsDeck onEnd={vi.fn()} />);

    expect(screen.getByRole("heading", { name: "Reasons I should be your boyfriend" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Show the next slide" }));
    expect(screen.getByRole("heading", { name: "We, yes WE, like talking to each other daily!" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Show the next slide" }));
    expect(screen.getByRole("heading", { name: /I can stress you out with my annoying jokes/ })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Show the next slide" }));
    expect(screen.getByRole("heading", { name: "I really like you" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Show the next slide" })).not.toBeInTheDocument();
  });

  it("uses End ppt on the last slide to leave the presentation", () => {
    const onEnd = vi.fn();
    render(<ReasonsDeck onEnd={onEnd} />);

    for (let slide = 0; slide < 3; slide += 1) {
      fireEvent.click(screen.getByRole("button", { name: "Show the next slide" }));
    }
    expect(onEnd).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "End ppt" }));
    expect(onEnd).toHaveBeenCalledTimes(1);
  });
});
