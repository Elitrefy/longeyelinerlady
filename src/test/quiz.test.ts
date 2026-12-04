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

describe("the quiz", () => {
  it("has four questions and no favorite Sharma one", () => {
    expect(QUESTIONS).toHaveLength(4);
    expect(QUESTIONS.some((q) => q.prompt.includes("Sharma"))).toBe(false);
  });
});

describe("Q4: what do I identify as", () => {
  it("only accepts the imaginary concept", () => {
    expect(checkAnswer(question(3), "A normal human being").correct).toBe(false);
    expect(
      checkAnswer(question(3), "An imaginary concept you can never be sure exists.").correct,
    ).toBe(true);
  });
});
