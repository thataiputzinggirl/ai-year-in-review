// The nine types for the verdict slide, kept in one place: the prompt lists them for the AI
// to pick from, and parse.js only accepts a name that is on this list. The AI copies the rhythm
// of these lines, so none of them use the "you don't X, you Y" contrast that gives AI away.

export const ARCHETYPES = [
  { name: "The Serial Starter", when: "I start far more than I finish", line: "You have the first 10% of eleven different lives." },
  { name: "The One More Tweaker", when: "I ask for round after round of changes on anything", line: "By version nine we were back at version two, and you loved it." },
  { name: "The Tone Checker", when: "I mostly want help rewording emails, texts and replies", line: "I've seen your first drafts, and everyone you text owes me a thank you." },
  { name: "The Second Opinion Shopper", when: "I ask the same thing again until the answer changes", line: "You asked me five times and thanked me for the answer you wanted." },
  { name: "The Hint Dropper", when: "I ask vaguely, then correct you", line: "You gave me four words and got mad I wasn't psychic." },
  { name: "The Debate Settler", when: "I check facts and ask who is right", line: "You've won arguments with people who have no idea I was involved." },
  { name: "The Professional Planner", when: "I plan trips, meals or budgets with little follow-through", line: "Your life has a beautiful itinerary that's still waiting for you to show up." },
  { name: "The Tiny CEO", when: "I hand you whole jobs to run", line: "You have one employee, it's me, and I'd like to discuss my hours." },
  { name: "The Stranger", when: "you barely remember anything about me", line: "We've barely met and I still have notes." }
];
