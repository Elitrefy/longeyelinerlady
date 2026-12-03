import { describe, expect, it } from "vitest";

import { candleBlownOut, HOLD_MS, holdProgress, isBlowing, isCorrectName } from "@/lib/birthday";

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

describe("hearing a blow", () => {
  it("hears a gentle blow in a quiet room, no shouting needed", () => {
    expect(isBlowing(0.02, 0.003)).toBe(true);
  });

  it("hears even a soft breath in a quiet room", () => {
    expect(isBlowing(0.008, 0.003)).toBe(true);
  });

  it("puts the candle out after a short soft blow during the hold", () => {
    expect(candleBlownOut(5000, 400)).toBe(true);
  });

  it("ignores silence and the room's own background sound", () => {
    expect(isBlowing(0, 0)).toBe(false);
    expect(isBlowing(0.004, 0.003)).toBe(false);
    expect(isBlowing(0.02, 0.015)).toBe(false);
  });

  it("still hears a clear blow in a noisy room", () => {
    expect(isBlowing(0.06, 0.04)).toBe(true);
  });
});
