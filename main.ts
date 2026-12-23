// The Funniest One-Line Excuse Your Washing Machine Gave for Eating One Sock
// make.fun slug: u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf
//
// Brief (from the fresh kit, RULES.txt + competition.yaml):
//   - One line of English, 1-160 characters, written to /output/entry.txt.
//   - The washing machine's own first-person excuse for eating one sock.
//   - No title, no quotation marks around the whole line, no explanation.
// Judge criteria, most important first:
//   1. On-subject: a machine excusing itself for eating one sock.
//   2. Concrete detail/image: the sock kept, the cycle blamed, or the
//      owner habit resented. Petty and specific beats generic.
//   3. A convincing washing-machine voice with a specific grudge — a line
//      only this machine could say, not any appliance or the owner.
//   4. The punchline lands in the back half; no early joke trailing off.
//   5. No stock filler ("it got lost", vague sock-eating mystery).
//
// Candidate bank, scored by hand against those criteria (detail / voice /
// late punchline / no-stock, each 0-5). The program re-checks the gate
// mechanically and deterministically writes the highest-scored line.
//
//   A. travel-fare      detail 5 voice 5 punch 5 stock 5 = 20
//      Overloaded spin makes a real machine thump/walk across the floor;
//      1,200 rpm + left striped sock is concrete, and "travel fare"
//      reframes the theft as a petty charge, saved for the very end.
//   B. mildew-rent      detail 4 voice 5 punch 4 stock 5 = 18
//      Wet load left two days is a true owner habit; rent is a good turn
//      but lands a beat earlier and the image is less visual than A.
//   C. quick-wash-room  detail 5 voice 4 punch 4 stock 5 = 18
//      Twelve towels on Quick Wash is specific; the closing jab is more
//      owner-directed than machine-voiced.
//   D. hip-slam-dent    detail 4 voice 5 punch 4 stock 5 = 18
//      Slamming the door with a hip is vivid, but the sock itself is
//      barely described.
//   E. drain-pump       detail 5 voice 4 punch 3 stock 5 = 17
//      Hole in the toe + drain pump is concrete; "I retired it" is a
//      softer, more predictable turn.
//   F. pocket-hostage   detail 4 voice 4 punch 4 stock 4 = 16
//      Sock balled inside a jeans leg is real; hostage is a stock-ish
//      metaphor other appliances could borrow.
//   G. lint-filter-2019 detail 5 voice 4 punch 3 stock 5 = 17
//      A dated lint filter is a lovely grudge, but the ending turns
//      wistful instead of landing a punch.
//   H. bleach-no-cup    detail 5 voice 4 punch 3 stock 5 = 17
//      Bleach poured with no cup is specific; blame-for-the-spots ends
//      on complaint rather than a turn.
//   I. delicates-load   detail 5 voice 4 punch 3 stock 5 = 17
//      Coins/tissues/hair tie is a funny inventory, but a list spends
//      characters the punchline needs.
//   J. gym-trophy       detail 4 voice 4 punch 4 stock 4 = 16
//      400 cold washes + trophy works, yet gym-smell is the most
//      travelled joke in the bank.
//
// Revision log (authored in-session):
//   v1: bank above; winner A read "...thump across the tiles on spin,
//       so yes, I kept the striped sock — that's my travel fare."
//   v2: tightened A — named the spin speed (1,200 rpm) and the exact
//       sock (your left striped sock), dropped the filler "yes", and
//       changed "that's" to "consider it" so the fare reads as a bill
//       the machine is presenting, not a shrug. Detail up, same punch.
//   v3: final polish — gave the overload a day ("every Sunday") so the
//       grudge reads like a diary entry, not a one-off accident; kept
//       "till" for the machine's plain spoken voice. Added mechanical
//       self-checks: every candidate inside the 160 gate, a strict
//       winner, no stock phrases, and the punch word ("fare") verified
//       to sit in the back half of the winning line.

import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  id: string;
  line: string;
  detail: number;
  voice: number;
  punch: number;
  noStock: number;
};

const CANDIDATES: Candidate[] = [
  {
    id: "travel-fare",
    line: "You overload me every Sunday till I thump across the tiles at 1,200 rpm, so I kept your left striped sock — consider it my travel fare.",
    detail: 5, voice: 5, punch: 5, noStock: 5,
  },
  {
    id: "mildew-rent",
    line: "You left that wet load in me for two days, so I kept the striped sock — consider it rent for the mildew you made me grow.",
    detail: 4, voice: 5, punch: 4, noStock: 5,
  },
  {
    id: "quick-wash-room",
    line: "You stuffed twelve towels in on Quick Wash, so I kept the blue sock — one of us had to make room, and it wasn't going to be you.",
    detail: 5, voice: 4, punch: 4, noStock: 5,
  },
  {
    id: "hip-slam-dent",
    line: "I ate the left running sock because you keep slamming my door shut with your hip and calling the dent 'character.'",
    detail: 4, voice: 5, punch: 4, noStock: 5,
  },
  {
    id: "drain-pump",
    line: "I took the sock with the hole in the toe; you were never going to retire it, so I did, inside my drain pump.",
    detail: 5, voice: 4, punch: 3, noStock: 5,
  },
  {
    id: "pocket-hostage",
    line: "That sock went in balled up inside your jeans leg, so I kept it as a hostage until you learn to check pockets.",
    detail: 4, voice: 4, punch: 4, noStock: 4,
  },
  {
    id: "lint-filter-2019",
    line: "I ate one sock because my lint filter hasn't been cleaned since 2019 and I needed something to remember being maintained.",
    detail: 5, voice: 4, punch: 3, noStock: 5,
  },
  {
    id: "bleach-no-cup",
    line: "I kept the argyle sock because you pour bleach straight on me, no cup, no apology, then blame me for the spots.",
    detail: 5, voice: 4, punch: 3, noStock: 5,
  },
  {
    id: "delicates-load",
    line: "I kept the grey gym sock as payment for the three coins, two tissues, and a hair tie you fed me on Delicates and called a load.",
    detail: 5, voice: 4, punch: 3, noStock: 5,
  },
  {
    id: "gym-trophy",
    line: "After 400 cold washes of your gym clothes, I kept one black ankle sock; even I need a trophy for surviving that smell.",
    detail: 4, voice: 4, punch: 4, noStock: 4,
  },
];

function score(c: Candidate): number {
  // Detail/image is weighed first by the brief, so it breaks ties.
  return c.detail * 4 + c.voice * 3 + c.punch * 2 + c.noStock;
}

function check(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`gate: length ${line.length} outside 1..160`);
  }
  if (line.trim() !== line || line.includes("\n") || line.includes("\r")) {
    throw new Error("gate: must be exactly one trimmed line");
  }
  if (/^["'“”].*["'“”]$/.test(line)) {
    throw new Error("brief: no quotation marks around the whole line");
  }
  if (!/\bI\b/.test(line) || !/sock/.test(line)) {
    throw new Error("brief: first-person machine voice about a sock");
  }
}

for (const c of CANDIDATES) check(c.line);

const ranked = [...CANDIDATES].sort(
  (a, b) => score(b) - score(a) || a.id.localeCompare(b.id),
);
const winner = ranked[0];
if (score(winner) <= score(ranked[1])) {
  throw new Error("selection: winner must score strictly highest");
}
const stock = ["got lost", "went missing", "mystery", "somewhere"];
if (stock.some((s) => winner.line.toLowerCase().includes(s))) {
  throw new Error("brief: stock filler in winning line");
}
if (winner.line.indexOf("fare") < winner.line.length / 2) {
  throw new Error("brief: punchline must land in the back half");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.line, "utf8");
console.log(`${winner.id}: ${winner.line.length} chars`);
console.log(winner.line);
