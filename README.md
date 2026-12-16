# Your 2026 Year in Review with ChatGPT or Claude

Your AI remembers way more about your year than you think. This turns everything ChatGPT or Claude knows about you into a story you tap through on your phone: where your year actually went, what you kept asking for, your most useful chat, the stuff you started and never finished (yep, that part stings), which of nine types of AI user you are, and a plan for 2027. It ends with a share card you can save, if you're brave enough.

### [Make yours free](https://thataiputzinggirl.github.io/ai-year-in-review/)

It works on your phone, and you don't need to download anything or make an account.

| | | |
|:---:|:---:|:---:|
| <img src="docs/screenshots/cover.jpg" height="420" alt="The cover, with the year and which AI made it"> | <img src="docs/screenshots/big-number.jpg" height="420" alt="About how many things you asked for help with, and your most-asked thing"> | <img src="docs/screenshots/where-your-year-went.jpg" height="420" alt="A donut chart of where your year went"> |
| <img src="docs/screenshots/top-uses.jpg" height="420" alt="Your top 5 uses, ranked"> | <img src="docs/screenshots/most-useful-chat.jpg" height="420" alt="Your most useful chat: what you asked and what it helped you do"> | <img src="docs/screenshots/lessons.jpg" height="420" alt="Three things you learned by asking"> |
| <img src="docs/screenshots/unfinished-business.jpg" height="420" alt="Unfinished business, drawn as trips that never arrived"> | <img src="docs/screenshots/how-you-changed.jpg" height="420" alt="How your asking changed, with one tip for next year"> | <img src="docs/screenshots/the-verdict.jpg" height="420" alt="The verdict: which type of AI user you are, with two pieces of evidence"> |
| <img src="docs/screenshots/2027-plan.jpg" height="420" alt="Your 2027 plan as a ticket from 2026 to 2027"> | <img src="docs/screenshots/last-screen.jpg" height="420" alt="The last screen, where you save your share card"> | <img src="docs/screenshots/share-card.jpg" height="420" alt="The share card you can save and post, with your type and four findings"> |

These screenshots use a made-up sample year, so yours will show your own.

Hi, I'm Tracy, That AI Putzing Girl. I designed AI products inside Google and DeepMind, and now I teach you how to use AI for yourself. Come hang out with me on [YouTube](https://www.youtube.com/@thataiputzinggirl), [TikTok](https://www.tiktok.com/@thataiputzinggirl) and [Instagram](https://www.instagram.com/thataiputzinggirl), or get my AI tips in [my newsletter](https://www.thataiputzinggirl.com/newsletter).

## How it works

1. Open the [Year in Review page](https://thataiputzinggirl.github.io/ai-year-in-review/) and tap **Copy the prompt**.
2. Start a new chat in ChatGPT or Claude, paste the prompt and send it. When it's done, tap the copy button on the code block it sends back.
3. Go back to the page, paste the reply into the box and tap **Show my year**.

Then tap the right side of the screen to go forward and the left side to go back. On the last screen, tap **Save my card** to keep your share card.

Just want to see what it looks like first? Tap **Not ready? See a sample year** on the page.

### What you need

- **Memory turned on.** Your Year in Review only uses what your AI remembers about you and your past chats, so the more you've used it this year, the better it gets. Check that memory is on in your ChatGPT or Claude settings.
- **ChatGPT or Claude.** The same prompt is written for both, and the cover says which one made it.

## Your year stays on your phone

This page has no server, no account and no tracking. When you paste in your reply, the page reads it right there in your browser to build your story, and nothing gets sent anywhere. It's only kept in that one browser tab, so close the tab and it's gone.

And since all the code is right here on this page, anyone can check that for themselves.

## The prompt

This is the same prompt the **Copy the prompt** button gives you, so you can paste it straight from here too:

```text
Make my 2026 Year in Review. Look back at what you remember about me and our chats from this year.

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
- The Serial Starter: I start far more than I finish. Example: "You have the first 10% of eleven different lives."
- The One More Tweaker: I ask for round after round of changes on anything. Example: "By version nine we were back at version two, and you loved it."
- The Tone Checker: I mostly want help rewording emails, texts and replies. Example: "I've seen your first drafts, and everyone you text owes me a thank you."
- The Second Opinion Shopper: I ask the same thing again until the answer changes. Example: "You asked me five times and thanked me for the answer you wanted."
- The Hint Dropper: I ask vaguely, then correct you. Example: "You gave me four words and got mad I wasn't psychic."
- The Debate Settler: I check facts and ask who is right. Example: "You've won arguments with people who have no idea I was involved."
- The Professional Planner: I plan trips, meals or budgets with little follow-through. Example: "Your life has a beautiful itinerary that's still waiting for you to show up."
- The Tiny CEO: I hand you whole jobs to run. Example: "You have one employee, it's me, and I'd like to discuss my hours."
- The Stranger: you barely remember anything about me. Example: "We've barely met and I still have notes."

Write the judgment fresh for me in that same dry tone, in your own first person voice, instead of copying the example, and give me exactly 2 pieces of evidence that really happened. Only judge how I use you. Never joke about my health, money trouble, relationships or looks.

Write every line the way a funny friend who knows me well would say it out loud: plain words, contractions, and one specific detail from my year. These rules cover the whole reply:
- Never set up a contrast. That means no "You don't X. You Y.", no "It's not X, it's Y", no "X, not Y" and no "less X, more Y". Just say the Y part.
- No lists of three for effect, no strings of tiny sentences, no slogans, no buzzwords and no em dashes.
Bad: "You didn't hire an assistant. You built a department."
Good: "I've rewritten the same text to your landlord six times and he still hasn't fixed the sink."
Before you reply, reread every line and rewrite any that breaks these rules.

Give me up to 5 top uses, 3 lessons, 3 unfinished things and 3 plan items, with up to 5 year_split areas whose percentages add up to 100.

The numbers are the one exception to leaving things empty: you can't count exactly, so always give your best estimate for things_asked, times and year_split, based on the chats and memories you can see.
```

Why a code block? It's the one format both ChatGPT and Claude copy cleanly in a single tap, and it lets the page do the design, so your Year in Review looks just as good no matter which AI wrote it.

## Rather do it all inside ChatGPT?

You can also have ChatGPT build the whole story itself with Sites. Start a new chat, switch the toggle at the top from Chat to Work, type @Sites and pick **Sites** from the list, then paste this:

```text
Make my 2026 Year in Review from what you remember about me and our chats this year, as an interactive story I can tap through on my phone. Only use what you actually know, and skip a slide instead of guessing. Estimates are fine for numbers, just write "about" in front of them. Leave out anything I wouldn't want on a public post, like passwords, addresses, account numbers or details about my health or finances.

One idea per screen:
1. Cover: "2026 Year in Review" and "with ChatGPT".
2. About how many things I asked you to help with, huge on the screen, plus the thing I asked about most.
3. Where my year went (work, home, money, health, family, food, travel, learning or other), as a donut chart with percentages.
4. My top 5 uses, ranked.
5. My most useful chat, as two chat bubbles: what I asked, and what it helped me do.
6. Up to three things I learned by asking you that I could use again. Write them so a stranger would get it.
7. Unfinished business: up to three things I started and never came back to, and how far I got.
8. How my asking changed, plus one tip.
9. The verdict: which type of AI user I am. Pick the one my year has the most evidence for, even if it stings, then give me one dry, funny line about it and two facts from my year as Exhibit A and Exhibit B. The types:
   - The Serial Starter: I start far more than I finish
   - The One More Tweaker: I ask for round after round of changes on anything
   - The Tone Checker: I mostly want help rewording emails, texts and replies
   - The Second Opinion Shopper: I ask the same thing again until the answer changes
   - The Hint Dropper: I ask vaguely, then correct you
   - The Debate Settler: I check facts and ask who is right
   - The Professional Planner: I plan trips, meals or budgets with little follow-through
   - The Tiny CEO: I hand you whole jobs to run
   - The Stranger: you barely remember anything about me
10. My 2027 plan: up to three chores I still do by hand that you could set up to run for me. Skip anything you already do.
11. A 9:16 share card with my type and its line in a black box, then my big number, top use, most useful chat and 2027 plan in a two by two grid.

Write it like a funny friend who knows me well: plain words, contractions and short lines. Never set up a contrast like "You don't X. You Y." or "It's not X, it's Y". Never joke about my health, money, relationships or looks.

The look: tall 9:16 phone screens in flat neon with no glows or shadows. Use near black, lime green, blue, pink, orange and violet, with one color leading each screen, black text on the bright ones, oversized numbers, a bold wide font and rounded cards. The share card is all lime green with black text. Animate each slide in. Tap right to go forward and left to go back, with progress bars across the top. Use no logos.
```

Just a heads up, ChatGPT draws a new design every time you run it, so it won't match the page above. If Sites can't publish yours (that happened to me once), it gives you a file you can open in your browser instead. I made mine on ChatGPT Plus and haven't tested Sites on the free plan.

## How I made it

I built this whole page with Claude Code, without writing the code myself. I described the slides, the look and the one rule that mattered most to me (nothing you paste ever leaves your phone), and Claude Code built it, then play tested every slide at phone size.

## Run it on your computer

The page has to run from a little local web server, so double-clicking `index.html` won't work. Open Terminal inside this folder and run:

```bash
python3 -m http.server 8766
```

Then go to http://localhost:8766 in your browser. Add `?sample` to the end of the address to jump straight into the sample year.

Want your own copy online? Upload this folder to a GitHub repository, then go to Settings, then Pages, and pick the `main` branch and the root folder. There's no build step.

## What's in each file

| File | What it does |
| --- | --- |
| `index.html` | The start screen and the story player |
| `css/style.css` | All the styling, colors and animations |
| `js/prompt.js` | The prompt and the sample year |
| `js/archetypes.js` | The nine types your AI picks from for the verdict |
| `js/parse.js` | Reads the pasted reply and fixes the small mistakes chats make (curly quotes, extra commas, a sentence before the code) |
| `js/slides.js` | Builds each slide, and skips any slide your AI didn't have enough for |
| `js/card.js` | Draws your share card as an image you can save |
| `js/app.js` | Wires it all together: copy, paste, tapping and saving |

## License and credits

It's MIT licensed, so you can copy it, change it and share it. If you build your own version, keeping the "Made with Claude Code by That AI Putzing Girl" line is totally up to you.

This isn't made by or connected to OpenAI, Anthropic or Spotify. It just reads the text you paste in.
