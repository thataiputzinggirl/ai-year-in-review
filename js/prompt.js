// The prompt people paste into ChatGPT or Claude, plus a sample year for the demo button.
// Every field asks for a word count, so the slides stay short and punchy.
// The page reads whatever that chat sends back, so this must stay in step with slides.js.

import { ARCHETYPES } from "./archetypes.js";

const TYPES = ARCHETYPES.map((a) => `- ${a.name}: ${a.when}. Example: "${a.line}"`).join("\n");

export const PROMPT = `Make my 2026 Year in Review. Look back at what you remember about me and our chats from this year.

Only use what you actually know. If you don't know something, leave it empty instead of guessing. Talk to me as "you", keep it playful and very short, and leave out anything I wouldn't want on a public post, like passwords, addresses, account numbers or details about my health or finances.

Reply with one code block and nothing else, filled in using this exact format:

{
  "made_with": "ChatGPT or Claude, whichever you are",
  "name": "my first name, or empty",
  "year": 2026,
  "things_asked": "about how many separate things I asked you to help with, as a number",
  "most_asked": {"thing": "the one thing I asked you about most, 2 to 5 words", "times": "about how many times, as a number"},
  "year_split": [{"area": "one word: work, home, money, health, family, food, travel, learning or other", "percent": 0}],
  "top_uses": ["what I used you for, 2 to 5 words"],
  "most_useful_chat": {"asked": "what I asked you, in my words, 12 words max", "helped_you": "what it helped me do, 10 words max"},
  "lessons": ["something I know or can do now because I asked you, 12 words max"],
  "unfinished": [{"thing": "something I started asking about and never came back to, 2 to 5 words", "stage": "asked once, partway or almost done"}],
  "how_you_changed": {"then": "how I asked in January, 6 words max", "now": "how I ask now, 6 words max", "tip": "one tip, 10 words max"},
  "verdict": {"type": "one name from the list below", "judgment": "your snarky judgment of how I use you, 14 words max", "evidence": ["a short fact from my year that proves it, 8 words max"]},
  "plan_2027": [{"task": "a chore I still do by hand, 2 to 5 words", "how": "how you would run it for me, 10 words max"}],
  "headline": "one playful line that sums up my year, 10 words max"
}

My most useful chat is the one that led to a real result in my life: something I did, decided, fixed or saved because of it. Only end it with a question mark if I asked a real question.

Lessons are about me. Pick things I learned that I could use again, and write each one so a stranger would get it with no background. Skip anything you learned about me, your own limits, and technical details or names only I would recognize. Good: "You can spot a scam email by checking who sent it."

For the 2027 plan, look for chores I keep doing by hand with your help: things I paste in again and again, ask for every week, or finish myself after you draft them. Suggest a way to set each one up so it mostly runs without me, using something you can really do, like a saved template, a scheduled task or a connected app. Skip anything you already do for me or that already runs on its own. Pick ideas I probably haven't thought of.

For each unfinished thing, pick the stage from whether I came back to it.

For the verdict, pick the one type my year has the most evidence for, even if it stings. Don't flatter me:
${TYPES}

Write the judgment fresh for me in that same dry tone, in your own first person voice, instead of copying the example, and give me exactly 2 pieces of evidence that really happened. Only judge how I use you. Never joke about my health, money trouble, relationships or looks.

Write every line the way a funny friend who knows me well would say it out loud: plain words, contractions, and one specific detail from my year. These rules cover the whole reply:
- Never set up a contrast. That means no "You don't X. You Y.", no "It's not X, it's Y", no "X, not Y" and no "less X, more Y". Just say the Y part.
- No lists of three for effect, no strings of tiny sentences, no slogans, no buzzwords and no em dashes.
Bad: "You didn't hire an assistant. You built a department."
Good: "I've rewritten the same text to your landlord six times and he still hasn't fixed the sink."
Before you reply, reread every line and rewrite any that breaks these rules.

Give me up to 5 top uses, 3 lessons, 3 unfinished things and 3 plan items, with up to 5 year_split areas whose percentages add up to 100.

The numbers are the one exception to leaving things empty: you can't count exactly, so always give your best estimate for things_asked, times and year_split, based on the chats and memories you can see.`;

export const SAMPLE = {
  made_with: "ChatGPT",
  name: "Jordan",
  year: 2026,
  things_asked: 212,
  most_asked: { thing: "Fixing emails", times: 40 },
  year_split: [
    { area: "Work", percent: 34 },
    { area: "Home", percent: 22 },
    { area: "Food", percent: 16 },
    { area: "Money", percent: 12 },
    { area: "Travel", percent: 9 },
    { area: "Other", percent: 7 }
  ],
  top_uses: ["Fixing emails", "Weeknight dinners", "Explaining money stuff", "The Portland trip", "Settling debates"],
  most_useful_chat: {
    asked: "How do I ask for a raise without making it weird?",
    helped_you: "You walked in with a plan and got the raise."
  },
  lessons: [
    "You can ask for a raise with numbers to back it up.",
    "You can turn almost any leftovers into fried rice.",
    "You know which bills you can call and lower."
  ],
  unfinished: [
    { thing: "Learning Spanish", stage: "asked once" },
    { thing: "The garage clean out", stage: "partway" },
    { thing: "Your side business name", stage: "almost done" }
  ],
  how_you_changed: {
    then: "\"good pasta recipe\"",
    now: "Who it's for, what you have",
    tip: "Paste an example of what you like."
  },
  verdict: {
    type: "The Tone Checker",
    judgment: "I've seen your first drafts, and everyone you text owes me a thank you.",
    evidence: ["About 40 emails, all reworded", "One raise request, six versions"]
  },
  plan_2027: [
    { task: "Rewriting the same emails", how: "One saved template that sounds like you" },
    { task: "The weekly grocery list", how: "Ready every Sunday, sorted by aisle" },
    { task: "Checking your spending", how: "Drop in one statement, get the same report" }
  ],
  headline: "Mostly emails, some fried rice and one good raise."
};
