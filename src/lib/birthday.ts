// The name that opens the site, compared without regard to letter case.
const ACCEPTED_NAME = "gaagi";

// How long the button must be held before the candle goes out.
export const HOLD_MS = 5000;

const UNLOCK_KEY = "birthday-unlocked";

export function isCorrectName(input: string): boolean {
  return input.trim().toLowerCase() === ACCEPTED_NAME;
}

/** Progress from 0 to 1 for a hold that has lasted `elapsedMs`. */
export function holdProgress(elapsedMs: number): number {
  return Math.min(1, Math.max(0, elapsedMs / HOLD_MS));
}

export function isUnlocked(): boolean {
  try {
    return window.sessionStorage.getItem(UNLOCK_KEY) === "1";
  } catch {
    return false;
  }
}

export function unlock(): void {
  try {
    window.sessionStorage.setItem(UNLOCK_KEY, "1");
  } catch {
    // Storage unavailable: the visitor will simply be asked again.
  }
}

// Loudness (0 to 1) above which the microphone counts as hearing a blow.
export const BLOW_LEVEL = 0.1;

// How much blowing must be heard during the hold for the candle to go out.
export const MIN_BLOW_MS = 600;

export function isBlowing(level: number): boolean {
  return level >= BLOW_LEVEL;
}

/** The candle goes out only after a full hold during which enough blowing was heard. */
export function candleBlownOut(heldMs: number, blowMs: number): boolean {
  return heldMs >= HOLD_MS && blowMs >= MIN_BLOW_MS;
}
