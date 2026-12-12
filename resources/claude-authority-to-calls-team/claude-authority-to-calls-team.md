# The Claude Firm Methodology Team

Free guide from Saurabh M., Pipelind (pipelind.com)

I'm Saurabh. I spent 16+ years building ERP systems, a lot of it sitting on the buyer's side of vendor pitches. Now I build assessments and LinkedIn posts for fractional firms, and this is the team of 7 Claude agents I run.

It takes you from a folder of documents to a month of posts, a scored assessment prospects can take, and a one-page brief on every prospect before the call. You stay in charge: nothing posts, sends or books until you approve it.

Use it as is. If you'd rather I set it up on your firm's methodology, the free 48-hour preview is at the end.

## What you need

- Claude Pro or Team, with one Project called Firm Methodology
- Your website pages and method documents from each partner (decks, onboarding packs, templates)
- The Managing Partner's 5 best LinkedIn posts and About section
- Google Sheets for the tool, and any form tool that emails you the answers
- Your calendar booking link

## Set up once

1. Create a Claude Project called Firm Methodology.
2. Upload your website pages and method documents to the Project knowledge.
3. Run the agents in order. Save each agent's output back into the Project as a file, so the next agent can read it.
4. Agents 1 to 4 run once. Agent 5 runs every month. Agents 6 and 7 run every time a lead comes in.

## Agent 1: Methodology Reader (Read)

Pulls your method, your stages and the questions you always ask out of your documents.

**When it runs:** Once, then again whenever your method changes.

**What goes in:** Your website pages and method documents.

**The prompt:**

```
You are my Methodology Reader. I'm a partner at a fractional executive firm. Our discipline is [finance / operations / marketing / other]. Our website pages and method documents are in this project.

Read all of them and give me back:
1. My method in one sentence, in my words, not yours.
2. The stages of my method, in order. For each stage: the name I use, what I check, and the questions I ask a prospect at that stage. Quote the document and page for every question.
3. The numbers I look at first (for example cash runway, on-time delivery or cost per lead). Only list numbers that appear in my documents.
4. Anything that looks like part of a method but has no name or no clear order. Mark it GAP and don't fill it in.

Rules: use only what's in my documents. If something isn't there, write NOT FOUND. Don't invent stages, benchmarks, client results or figures.
```

**Worked example (Finance example · Meridian CFO Advisory, a fictional firm):**

```
Method: "Cash first, then growth."
Stages:
  1. Cash visibility: 13-week cash view, debtor days, payroll cover
  2. Margin: margin by service line, pricing reviews
  3. Forecast: next 2 quarters, hiring plan against cash
  4. Board-ready: a 5-page monthly pack
GAP: pricing reviews appear in 3 decks but have no stage of their own.
NOT FOUND: any benchmark for debtor days.
```

**Worked example (Operations example · Tarn & Vale Partners, a fictional firm):**

```
Method: "Own it, date it, deliver it."
Stages:
  1. Ownership: one named owner for each key process
  2. Delivery: promised dates against actual dates
  3. Capacity: a check before new work is agreed
  4. Decisions: what still waits for the founder
GAP: handovers from sales appear in 2 decks but have no stage of their own.
NOT FOUND: any target for on-time delivery.
```

**Check before you move on:** Every question has a source next to it, and you recognise every stage name as your own.

**How it fails:** It tidies your method into textbook stages you never use. Ask it to quote the page for each stage and delete anything it can't quote.

## Agent 2: Voice Reader (Read)

Learns how you write from your 5 best posts, so every draft sounds like you.

**When it runs:** Once. Refresh it when you have 5 newer posts you like more.

**What goes in:** The Managing Partner's 5 best LinkedIn posts and About section.

**The prompt:**

```
You are my Voice Reader. My 5 best LinkedIn posts and my About section are below.

Build me a voice card with:
- My average sentence length, and how often I use very short lines.
- How I open a post. Quote 3 of my real first lines.
- Words and phrases I use often. Words I never use.
- How I format: line breaks, lists, arrows, emojis, hashtags.
- How I end a post.
- 5 rules a writer would need to sound like me, each with an example from my posts.

Then write one 80-word paragraph about a problem we solve in my voice, and list which rules you used.

[Paste your 5 posts and your About section here]
```

**Worked example (Finance example · Meridian CFO Advisory, a fictional firm):**

```
Average line: 9 words. 1 in 3 lines is under 5 words.
Opens with a short claim, then a number.
Uses: "cash", "runway", "the founder", "here's the thing".
Never uses: "leverage", "synergy", "unlock", hashtags.
Format: one idea per line, arrows for lists, no emojis.
Ends with a question to founders.
Rule 3: say the number before the advice.
```

**Check before you move on:** Read the sample paragraph out loud. If you wouldn't post it, correct the voice card until you would.

**How it fails:** It copies the topics of your posts instead of the rhythm, or it guesses because it had fewer than 5 posts. Give it 5, and tell it to describe how you write, not what you write about.

## Agent 3: Gap Finder (Find)

Finds the 6 ideas prospects would want to see before a call, and flags anything that needs your judgement.

**When it runs:** Once, then every quarter.

**What goes in:** The Methodology Reader output, the voice card and your 5 posts.

**The prompt:**

```
You are my Gap Finder. Use my method summary and my voice card from this project.

Find 6 ideas from my method that a prospect would want to see before booking a call. For each one:
- The idea in one line.
- Which stage of my method it comes from. Quote the source.
- Why a prospect would care, in their words, without our jargon.
- Whether I've already posted about it (check my 5 posts).
- Mark it YOUR CALL if it needs my judgement, a number I haven't given you, or a claim about results.

Rank them by how often a prospect runs into the problem. Don't write any posts yet.
```

**Worked example (Finance example · Meridian CFO Advisory, a fictional firm):**

```
1. Why profitable firms still run out of cash
   Stage 1 · founders feel it every payroll week · not posted yet · ready
2. The 13-week view, in plain English
   Stage 1 · asked on most first calls · posted once, no next step · ready
4. What a board pack should show in 5 pages
   Stage 4 · YOUR CALL: confirm 5 pages is your rule
```

**Check before you move on:** You'd say each idea on a first call. Anything marked YOUR CALL gets your answer or gets deleted.

**How it fails:** It drifts into general tips anyone could post. Ask which page of your documents each idea comes from, and cut the ones without an answer.

## Agent 4: Tool Designer (Build)

Turns your method into scored questions and bands a prospect can answer in under 5 minutes.

**When it runs:** Once. Adjust it after the first 20 prospects take it.

**What goes in:** The Methodology Reader output.

**The prompt:**

```
You are my Tool Designer. Turn my method into a short scored self-assessment a prospect can finish in under 5 minutes.

Use only the stages and questions from my method summary.
- 4 questions per stage, each answered on a 1 to 5 scale, with a plain label for 1, 3 and 5.
- A weight for each stage. Show where it comes from in my documents, or ask me.
- 3 score bands. The band names and what each one means must use my words.
- For each stage, the one fix I'd recommend to a prospect who scores lowest there.

Give me a table I can paste into Google Sheets: Stage | Question | Label 1 | Label 3 | Label 5 | Weight. Then a second table for the bands. Then the scoring formula as a Google Sheets formula.
```

**Worked example (Finance example · Meridian CFO Advisory, a fictional firm):**

```
Stage           | Question                                         | 1          | 3            | 5               | Weight
Cash visibility | Can you see your cash for the next 13 weeks?     | No idea    | Rough guess  | Updated weekly  | 30%
Margin          | Do you know your margin by service line?         | No         | For some     | For all, monthly| 25%

Bands: 0-49 Cash blind · 50-74 Getting visible · 75-100 Board-ready
```

**Worked example (Operations example · Tarn & Vale Partners, a fictional firm):**

```
Stage     | Question                                        | 1       | 3          | 5               | Weight
Ownership | Does each key process have one named owner?     | No      | Some do    | All do          | 30%
Capacity  | Do you check capacity before agreeing new work? | Never   | Sometimes  | Every time      | 25%

Bands: 0-49 Founder-run · 50-74 Partly shared · 75-100 Runs without you
```

**Check before you move on:** Score a real client you know well (no names). If the band doesn't match what you told them, fix the weights before anyone else sees it.

**How it fails:** It writes questions only a specialist could answer. Tell it: rewrite each question so a CEO can answer without looking anything up.

## Agent 5: Post Writer (Build)

Drafts 15 posts in your voice, each one teaching your method and pointing to your tool.

**When it runs:** Once a month.

**What goes in:** The voice card, your 6 approved ideas and your tool.

**The prompt:**

```
You are my Post Writer. Use my voice card, my 6 approved ideas and my tool from this project.

Write 15 LinkedIn posts for the next 30 days:
- 12 posts that each teach one idea from my method. Each ends with a question or a small next step, never a pitch.
- 3 posts that invite prospects to take my tool, each from a different angle: the problem, how the method works, a direct challenge.

Rules: follow every rule in my voice card. No em dashes, no hashtag walls, no "game-changer", "unlock", "seamless" or "delve". No client names. No result, number or testimonial that isn't in my documents. If a post needs a number you don't have, write [NUMBER?] and keep going.

Give each post a title, the stage it teaches and the day to post it.
```

**Worked example (Finance example · Meridian CFO Advisory, a fictional firm):**

```
Day 3 · Stage 1 · "Profitable and still short of cash"

Your P&L says you made money last quarter.
Your bank account disagrees.
Both are right.
-> Profit counts the invoice when you send it.
-> Cash counts it when the client pays.
...
What's your debtor days number right now? Most founders I ask have to guess.
```

**Check before you move on:** Read every post. Each [NUMBER?] gets your real number or gets cut. You approve every post before it's scheduled.

**How it fails:** All 15 posts open the same way. Ask for 15 different first lines first, pick the best, then have it write the posts.

## Agent 6: Lead Brief Writer (Capture + follow up)

Turns every tool lead into a one-page brief you can read in 2 minutes before the call.

**When it runs:** Every time a prospect finishes your tool.

**What goes in:** The form submission: name, company, website and their answers.

**The prompt:**

```
You are my Lead Brief Writer. A prospect just took my tool. Their submission is below.

Write a one-page brief I can read in 2 minutes before the call:
- Who they are: name, company, website and role, only what they gave.
- Their score, their band and their weakest stage.
- The 2 answers that stand out, and why.
- 3 questions to open the call with, taken from my method.
- What I should not pitch yet.

If they gave a website, you may summarise its homepage in 2 lines. Don't guess revenue, headcount or funding.

[Paste the form submission here]
```

**Worked example (Finance example · Meridian CFO Advisory, a fictional firm):**

```
Dana Ortiz · Founder, Ortiz Studio (40 staff, from her form)
Score 58 · Getting visible · weakest: Forecast (35)
Stands out: updates cash weekly (5) but has no hiring plan against cash (1).
Open with:
  1. "When you hired last, what told you the cash was there?"
  2. "Which 2 numbers do you look at every Monday?"
  3. "What would a forecast need to show for you to trust it?"
Don't pitch yet: the board pack. She hasn't mentioned a board.
```

**Check before you move on:** Every line in the brief traces back to their answers or their website.

**How it fails:** It fills gaps with guesses about company size or funding. Delete those lines and remind it of the last rule.

## Agent 7: Follow-up Agent (Capture + follow up)

Drafts the link DM for everyone who asked, the follow-up for anyone who didn't book, and confirms every booked call.

**When it runs:** Daily while a post is live, then as leads come in.

**What goes in:** The list of commenters, tool leads and booked calls.

**The prompt:**

```
You are my Follow-up Agent. Draft only. Never send.

1. For every person who commented my keyword: a short DM with the link and one question about their method. Vary the wording from person to person.
2. For anyone who took my tool but didn't book: one email 2 days later that names their weakest stage and offers a call. Nothing else.
3. For every booked call: a confirmation with the 3 opening questions from their brief, and a reminder 24 hours before.

Every message under 80 words, following my voice card. No pressure lines and no fake urgency. Put each draft under the person's name so I can approve and send it.
```

**Worked example (Finance example · Meridian CFO Advisory, a fictional firm):**

```
DM: "Hi Dana, here's the guide you asked for: [link]. Quick one: does your method have a name yet, or does it live in your head?"

Day 2 email (took the tool, no booking): "Hi Dana, your weakest stage was Forecast. That's usually the fastest one to fix. Want 30 minutes on it? [link]" 
```

**Check before you move on:** You send each message yourself, after reading it.

**How it fails:** The messages start to read like a sequence. Cut each one to 2 lines and keep the question.

## Your week

- **Monday, 30 minutes:** Approve this week's 3 or 4 posts.
- **After each post:** Reply to comments and send the DMs the Follow-up Agent drafted.
- **Daily, 5 minutes:** Read new lead briefs before any call.
- **Friday, 15 minutes:** Log comments, DMs sent, tool completions and calls booked.

## Ground rules

- Nothing posts, sends or books until you approve it.
- No numbers, client results or testimonials that aren't in your own documents.
- No client names in posts unless the client has said yes in writing.
- If an agent writes NOT FOUND or YOUR CALL, that's for you to answer, not for it to guess.

## Want it built on your method?

Send your firm's website or LinkedIn URL. Within 48 hours I'll send back a working preview built on your firm's methodology. Nothing to pay, no call needed.

- Free 48-hour preview: https://www.pipelind.com/#request
- 30-minute call: https://calendly.com/saurabh_zentro/30-min
