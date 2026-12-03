// The birthday quiz on page 3: the questions, their accepted answers and what
// she is told after each try. The page only renders what this file decides.

type Won = { title: string; body: string; button: string };

type Shared = {
  eyebrow: string;
  prompt: string;
  /** A screen shown before the question, to build suspense. */
  buildup?: { title: string; body: string; button: string };
  won: Won;
};

export type ChoiceQuestion = Shared & { kind: "choice"; options: string[]; answer: string };
export type TextQuestion = Shared & {
  kind: "text";
  accepted: string[];
  /** Wrong answers that get their own reply instead of the usual one. */
  special: { answer: string; message: string }[];
};
export type Question = ChoiceQuestion | TextQuestion;

export type Verdict = { correct: boolean; message: string };

const WRONG_CHOICE = "Wrong answer, try again.";
const WRONG_TEXT = "Nope, that's not it. Try again.";

function giftWon(which: string): Won {
  return {
    title: "Congratulations!",
    body: `You got it. Now go ask me for your ${which} gift, and only press continue once it's in your hands.`,
    button: "Got my gift, continue",
  };
}

export const QUESTIONS: Question[] = [
  {
    kind: "choice",
    eyebrow: "Question 1",
    prompt: "What would you like as your gift?",
    options: ["Karan Aujla concert ticket", "International trip", "NEET 720/720 marks", "Me"],
    answer: "Me",
    won: {
      title: "Correct!",
      body: "Took you long enough. Excellent choice, obviously.",
      button: "Continue",
    },
  },
  {
    kind: "text",
    eyebrow: "Now time for the actual gifts",
    prompt:
      "First gift will be awarded after you answer this riddle: I'm five years old and never getting any older. I hate green peppers, I'd do anything for Chocobi, and Action Kamen is my hero. My dog is a white fluffball called Shiro, and my mum's fist knows my head very well. Who am I?",
    accepted: ["shinchan"],
    special: [],
    won: giftWon("first"),
  },
  {
    kind: "text",
    eyebrow: "Question 3",
    prompt: "What's the thing that I owe you as a gift from 2 months?",
    accepted: ["chocolate"],
    special: [],
    won: giftWon("second"),
  },
  {
    kind: "text",
    eyebrow: "Question 4",
    prompt: "Enter the name of your favorite 'Sharma' to get the next gift",
    accepted: ["anvesha", "anvesha didi"],
    special: [
      {
        answer: "atharv",
        message: "Oops, I meant 2nd favorite (no way u think i am the best hehe). Try again.",
      },
    ],
    won: giftWon("third"),
  },
  {
    kind: "choice",
    eyebrow: "The final question",
    prompt: "What do I identify as?",
    options: ["A normal human being", "An imaginary concept you can never be sure exists."],
    answer: "An imaginary concept you can never be sure exists.",
    buildup: {
      title: "One gift left…",
      body: "At last, to receive the last gift, you must answer the hardest question of them all. Many have tried. Deep breath. No pressure. (Lots of pressure.)",
      button: "I'm ready",
    },
    won: {
      title: "You cracked it!",
      body: "That was the hardest one, and you still got it. Go receive your last gift from me, then press continue.",
      button: "Got my last gift, continue",
    },
  },
];

// Letter case, spaces and hyphens never matter: "Shin-Chan" is "shinchan".
function normalize(text: string): string {
  return text.toLowerCase().replace(/[\s-]+/g, "");
}

export function checkAnswer(question: Question, input: string): Verdict {
  if (question.kind === "choice") {
    const correct = input === question.answer;
    return { correct, message: correct ? "" : WRONG_CHOICE };
  }
  const given = normalize(input);
  if (question.accepted.some((answer) => normalize(answer) === given)) {
    return { correct: true, message: "" };
  }
  const special = question.special.find((entry) => normalize(entry.answer) === given);
  return { correct: false, message: special?.message ?? WRONG_TEXT };
}

export const FAREWELL = {
  title: "Hope you enjoyed",
  paragraphs: [
    "You are the besttt person I met THIS year (we do NOT talk about THAT place).",
    "So what if you NEVER WATCH MY SENT REELS, I still love talking to you especially the part where you go on a rant hating on anything and everything or the part where you make me interested in all the drama going on in the big boss house even though I've never watched a single ep or the part where we have a very random but deep conversation at 3 AM (aise logo se jinn chipak jaate hain).",
    "Anyways, I hope you have the best birthday and then the best year possible to make up for all the shit you went through this year (you WILL since now you've met me).",
    "Anyways, I'd like to end my yap by saying just one thing at the end-",
  ],
  signOff: "'gracias por estos'",
};
