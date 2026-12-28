import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { HearMeOut } from "@/components/HearMeOut";

afterEach(cleanup);

describe("hear-me-out choices", () => {
  it("starts with both choices side by side", () => {
    render(<HearMeOut onContinue={vi.fn()} />);
    const no = screen.getByRole("button", { name: "No I wont" });
    const yes = screen.getByRole("button", { name: "Ok I will" });
    expect(no.style.top).toBe("0px");
    expect(yes).toHaveClass("top-0");
    expect(no.style.left).not.toBe(yes.style.left);
  });

  it("moves No away on pointer approach and touch, without continuing", () => {
    const next = vi.fn();
    render(<HearMeOut onContinue={next} />);
    const no = screen.getByRole("button", { name: "No I wont" });
    const initial = no.style.cssText;
    fireEvent.pointerEnter(no);
    expect(no.style.cssText).not.toBe(initial);
    const approached = no.style.cssText;
    fireEvent.pointerDown(no);
    expect(no.style.cssText).not.toBe(approached);
    expect(next).not.toHaveBeenCalled();
  });

  it("does not allow the No choice to continue via keyboard or click", () => {
    const next = vi.fn();
    render(<HearMeOut onContinue={next} />);
    const no = screen.getByRole("button", { name: "No I wont" });
    const initial = no.style.cssText;
    fireEvent.focus(no);
    expect(no.style.cssText).not.toBe(initial);
    fireEvent.click(no);
    expect(next).not.toHaveBeenCalled();
  });

  it("continues only when Ok I will is pressed", () => {
    const next = vi.fn();
    render(<HearMeOut onContinue={next} />);
    fireEvent.click(screen.getByRole("button", { name: "Ok I will" }));
    expect(next).toHaveBeenCalledTimes(1);
  });
});