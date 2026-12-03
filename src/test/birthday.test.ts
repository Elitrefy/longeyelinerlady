import { describe, expect, it } from "vitest";

import { candleBlownOut, HOLD_MS, holdProgress, isCorrectName } from "@/lib/birthday";

describe("name check", () => {
  it("accepts Gaagi in any letter case", () => {
    for (const name of ["Gaagi", "gaagi", "GAAGI", "gAaGi", "  Gaagi "]) {
      expect(isCorrectName(name)).toBe(true);
    }
  });

  it("rejects any other answer", () => {
    for (const name of ["", "Gagi", "Gaagii", "Ga agi", "someone"]) {
      expect(isCorrectName(name)).toBe(false);
    }
  });
});

describe("candle hold", () => {
  it("needs a full 5 seconds", () => {
    expect(HOLD_MS).toBe(5000);
    expect(holdProgress(4999)).toBeLessThan(1);
    expect(holdProgress(5000)).toBe(1);
  });
});

describe("blowing out the candle", () => {
  it("stays lit when the button is held but no blow is heard", () => {
    expect(candleBlownOut(5000, 0)).toBe(false);
  });

  it("stays lit when they blow but let go before 5 seconds", () => {
    expect(candleBlownOut(3000, 3000)).toBe(false);
  });

  it("goes out after a 5 second hold with a real blow", () => {
    expect(candleBlownOut(5000, 1500)).toBe(true);
  });
});
