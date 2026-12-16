// The prompt people paste into ChatGPT or Claude, plus a sample year for the demo button.
// Every field asks for a word count, so the slides stay short and punchy.
// The page reads whatever that chat sends back, so this must stay in step with slides.js.

export const PROMPT = `Make my 2026 Year in Review. Look back at what you remember about me and our chats from this year.

Only use what you actually know. If you don't know something, leave it empty instead of guessing. Talk to me as "you", keep it playful and very short, and leave out anything private like passwords, addresses or account numbers.

Reply with one code block and nothing else, filled in using this exact format:

{
  "made_with": "ChatGPT or Claude, whichever you are",
  "name": "my first name, or empty",
  "year": 2026,
  "things_asked": "about how many separate things I asked you to help with, as a number",
  "most_asked": {"thing": "the one thing I asked you about most, 2 to 5 words", "times": "about how many times, as a number"},
  "year_split": [{"area": "one word: work, home, money, health, family, food, travel, learning or other", "percent": 0}],
  "top_uses": ["what I used you for, 2 to 5 words"],
  "most_useful_chat": {"asked": "my question, 12 words max", "helped_you": "what it helped me do, 10 words max"},
  "lessons": ["something I learned by asking you, 10 words max"],
  "unfinished": [{"thing": "something I started asking about and never came back to, 2 to 5 words", "stage": "asked once, partway or almost done"}],
  "how_you_changed": {"then": "how I asked in January, 6 words max", "now": "how I ask now, 6 words max", "tip": "one tip, 10 words max"},
  "plan_2027": [{"task": "an everyday task you could take off my plate, 2 to 5 words", "how": "how you would do it, 8 words max"}],
  "headline": "one playful line that sums up my year, 10 words max"
}

My most useful chat is the one that led to a real result in my life: something I did, decided, fixed or saved because of it. For each unfinished thing, pick the stage from whether I came back to it.

Give me up to 5 top uses, 3 lessons, 3 unfinished things and 3 plan items, with up to 5 year_split areas whose percentages add up to 100.`;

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
    "Specific questions get better answers.",
    "Leftovers can always become fried rice.",
    "A budget is a plan, not a punishment."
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
  plan_2027: [
    { task: "Sorting your inbox", how: "I sum it up and draft replies" },
    { task: "The grocery list", how: "Tell me meals, I sort by aisle" },
    { task: "Tracking your spending", how: "Paste it in, I find the leaks" }
  ],
  headline: "Mostly emails, some fried rice and one good raise."
};
