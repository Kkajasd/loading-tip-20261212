// Funniest Loading Screen Tip for Real Life Wins
// Gate: /output/entry.txt, UTF-8, 1-160 chars, not only whitespace;
// task: one sentence, at most 25 words, loading-screen voice.
//
// Candidate tips, weighed against the judge criteria in order
// (1 single sentence <=25 words as a real-life loading tip;
//  2 laugh from a small familiar adult chore/indignity, not generic
//    tired/busy; 3 one clean turn, lands on first read;
//  4 second person, short, fake helpfulness; 5 quotable on re-read):
//
// A. "Tip: Open your mail daily; unopened bills gain experience points."
//    Clean game logic and short, but "gain experience points" is a
//    generic RPG joke that could attach to almost any chore, so the
//    specific adult indignity (criterion 2) is weaker than it looks.
//
// B. "Tip: Pay rent early to unlock the rare achievement: not thinking
//    about rent." Rent day is specific and the turn is tidy, but the
//    payoff is an absence rather than an image, so it is less quotable
//    (criterion 5) and "rare achievement" is a well-worn frame.
//
// C. "Tip: Answer emails quickly, or they will reproduce in your inbox
//    overnight." Familiar and second person, but "reproduce" is a vague
//    escalation with no concrete picture; the turn (criterion 3) is
//    more gross than funny and it reads like a complaint in disguise.
//
// D. "Tip: Fold the laundry while it is warm, before it becomes a pile
//    of clothes on a chair." The chair-pile is the most specific,
//    instantly recognised adult failure here (criterion 2), and the
//    fake-helpful timing advice gives real loading-screen voice
//    (criterion 4). Weakness: "becomes a pile of clothes on a chair"
//    explains the joke instead of turning it; it needs a sharper verb
//    and a tighter ending to land on first read (criteria 3 and 5).
//
// Pick: D, for the concrete image.
//
// Revision pass on D:
// - "becomes a pile of clothes on a chair" describes the scene; the
//   joke should name what the pile turns into. "Evolves" borrows the
//   game's own verb, so the loading-screen voice does the turning
//   (criterion 4 feeding criterion 3) instead of a plain "becomes".
// - "a second wardrobe on the chair" is the quotable landing: everyone
//   already owns this piece of furniture, and calling it a wardrobe
//   is the fake-helpful reframing a loading tip would use. It also
//   drops the explanatory "pile of clothes", so the sentence ends on
//   the image rather than on its own explanation (criterion 5).
// - "it is warm" -> "it's warm": loading tips are clipped, and the
//   contraction keeps the advice sounding spoken, not written.
// Final line is 17 words, one sentence, second person implied by the
// imperative "Fold" after "Tip:" — short enough to read at a glance
// while a level loads, which is the whole format.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Tip: Fold the laundry while it's warm, before it evolves into a second wardrobe on the chair.";

const chars = [...line].length;
const words = line.trim().split(/\s+/).filter(Boolean).length;

if (chars < 1 || chars > 160) {
  throw new Error(`entry must be 1-160 characters, got ${chars}`);
}
if (words > 25) {
  throw new Error(`entry must be at most 25 words, got ${words}`);
}
if (line.trim().length === 0 || /[\r\n]/.test(line)) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`wrote /output/entry.txt (${chars} chars, ${words} words)`);
console.log(line);
