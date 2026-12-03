import { describe, expect, it } from "vitest";

import { checkAnswer, QUESTIONS, type Question } from "@/lib/quiz";

function question(index: number): Question {
  const found = QUESTIONS[index];
  if (!found) throw new Error(`no question ${index + 1}`);
  return found;
}

describe("Q1: what would you like as your gift", () => {
  it("calls every option except Me a wrong answer", () => {
    for (const option of ["Karan Aujla concert ticket", "International trip", "NEET 720/720 marks"]) {
      expect(checkAnswer(question(0), option)).toEqual({
        correct: false,
        message: "Wrong answer, try again.",
      });
    }
  });

  it("accepts Me", () => {
    expect(checkAnswer(question(0), "Me").correct).toBe(true);
  });
});

describe("Q2: the Shin chan riddle", () => {
  it("accepts shinchan, shin chan and shin-chan in any letter case", () => {
    for (const answer of ["shinchan", "shin chan", "shin-chan", "ShinChan", "SHIN CHAN", " Shin-Chan "]) {
      expect(checkAnswer(question(1), answer).correct).toBe(true);
    }
  });

  it("rejects anything else", () => {
    for (const answer of ["", "doraemon", "shin", "shiro"]) {
      expect(checkAnswer(question(1), answer).correct).toBe(false);
    }
  });
});

describe("Q3: the gift owed for 2 months", () => {
  it("accepts chocolate in any letter case and nothing else", () => {
    expect(checkAnswer(question(2), "Chocolate").correct).toBe(true);
    expect(checkAnswer(question(2), "CHOCOLATE").correct).toBe(true);
    expect(checkAnswer(question(2), "flowers").correct).toBe(false);
  });
});

describe("Q4: favorite Sharma", () => {
  it("accepts anvesha and anvesha didi", () => {
    for (const answer of ["anvesha", "Anvesha", "anvesha didi", "Anvesha Didi"]) {
      expect(checkAnswer(question(3), answer).correct).toBe(true);
    }
  });

  it("answers atharv with the 2nd favorite line and asks again", () => {
    const verdict = checkAnswer(question(3), "Atharv");
    expect(verdict.correct).toBe(false);
    expect(verdict.message).toContain(
      "Oops, I meant 2nd favorite (no way u think i am the best hehe)",
    );
  });

  it("asks any other name to try again without that line", () => {
    const verdict = checkAnswer(question(3), "rahul");
    expect(verdict.correct).toBe(false);
    expect(verdict.message).not.toContain("2nd favorite");
  });
});

describe("Q5: what do I identify as", () => {
  it("only accepts the imaginary concept", () => {
    expect(checkAnswer(question(4), "A normal human being").correct).toBe(false);
    expect(
      checkAnswer(question(4), "An imaginary concept you can never be sure exists.").correct,
    ).toBe(true);
  });
});
