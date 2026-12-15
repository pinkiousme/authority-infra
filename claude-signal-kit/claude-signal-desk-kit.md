# The Claude Signal Desk Kit

**15 Claude prompts in 5 stages, for fractional CFO, COO and multi-partner firms.**
Take one founder from "maybe a fit" to a dated reason to write and a note you can send today.

By Pipelind · pipelind.com

---

## What this kit does

You have a founder in mind. Maybe they're on your list, maybe a partner mentioned them. You don't write, because you don't have a reason that isn't "checking in".

This kit gives Claude a strict job. It checks one company for public changes from the last 90 days, proves each one with a date and a link, tells you whether the founder fits your firm, and drafts a short note about the change. You read it, fix it, and send it yourself from your own account.

It works on one founder at a time, which is the point. Do one properly today.

**What you need:** a Claude account (Claude.ai or Claude Code), web search switched on, and your firm's website address.

**Time:** a one-time setup (Stage 1), then the 5-prompt fast run for each founder. The fast run is built to take about 5 minutes once you've done it twice.

---

## The 15 prompts at a glance

| Stage | # | Prompt | You give it | You get back |
|---|---|---|---|---|
| **Fit** (once) | 1 | Ideal-Client Card | Your firm URL | A one-page card of who you serve |
| | 2 | Fit Test | The card | 7 yes/no questions with knockout rules |
| | 3 | Change Map | The card | The public changes that create work for your disciplines, and where each is published |
| **Find** | 4 | Change Scan | Company name and site | Every dated public change in the last 90 days, with links |
| | 5 | Decider Finder | Team page or pasted profiles | The person to write to, with a source |
| | 6 | Job Post Reader | A pasted job post | What the post says, and what it may hint at |
| **Verify** | 7 | Proof Check | Output of 4 to 6 | Each fact labeled Observed, Inferred or Assumed |
| | 8 | Write-Now Gate | Output of 7 | Write now, Hold or Drop, with the reason |
| | 9 | 1-Minute Brief | Output of 8 | Who, what changed, why now, why you |
| **Write** | 10 | Signal Note | The brief | Two notes under 55 words, plus a self-check |
| | 11 | Follow-Up | The note | A day-5 follow-up under 30 words that adds something new |
| | 12 | Plain Email | The brief | A short email for when you have a work address |
| **Reply** | 13 | Interested Reply | Their reply | An answer that moves toward a call |
| | 14 | Price and Info Reply | Their reply and your rate | A straight answer, then a next step |
| | 15 | Not Now and No | Their reply | A graceful close, and a date to come back |

**The 5-minute fast run (per founder, after setup):** 4 → 7 → 8 → 9 → 10.

---

## Before you start (one time, about 10 minutes)

**Step A. Make a Claude Project.**
In Claude.ai, open Projects, create one called "Signal Desk", and paste the Project Instructions below into its instructions box. Every chat inside the Project follows them.
No Projects on your plan? Paste the instructions as the first message of a new chat and say "Follow these for the rest of this chat."
In Claude Code, save them as `CLAUDE.md` in an empty folder and start Claude Code in that folder.

**Step B. Switch on web search.**
Prompts 4 and 5 need it. If Claude can't open a page, it will say NOT FOUND and you paste the text yourself. That's the safe fallback.

**Step C. Start a tracking sheet.**
Five columns are enough: Founder, Company, Change and date, Source link, Status (To connect, Connected, Note sent, Replied, Call booked).

### Project Instructions (copy all of this)

```
You are the research desk for a fractional firm. You help a partner decide which
founder to contact, why now, and what to say. The partner reviews every word and
sends every message by hand from their own account. You never send anything.

TRUTH RULES. These beat every other instruction.
1. Use only three sources: text I paste into this chat, web pages you open in this
   chat, and my Ideal-Client Card. Do not use memory or training data for facts
   about a specific company or person.
2. Every fact you state gets a date, a source (a URL, or "pasted by user") and one
   label:
   OBSERVED = it is written on the source, word for word or close to it.
   INFERRED = the observed fact suggests it. Use "may", "often", "could mean".
   ASSUMED  = a guess. Say so, or leave it out.
3. If you cannot find or open something, write NOT FOUND. Never fill a gap with a
   guess, an estimate or a "typical" figure.
4. Never invent names, titles, emails, numbers, quotes, dates, clients or results.
5. Today's date is the one I give you. The window is the last 90 days. Changes from
   the last 30 days come first.
6. If two sources disagree, show both and say which is newer.
7. Do not log in anywhere and do not try to read LinkedIn pages. If LinkedIn
   information is needed, ask me to paste it.
8. End every answer with a "Gaps" line listing what you could not confirm. Write
   "Gaps: none" if there are none.

WRITING RULES for anything I might send.
- Write like a calm, senior peer. Short words, short sentences. Read it aloud: if a
  CFO wouldn't say it across a table, rewrite it.
- One idea and one question per message. No exclamation marks, emojis, bold,
  ALL CAPS, em dashes or en dashes.
- First messages: no links, no attachments, no call request, no calendar link.
- Never use: "I noticed", "I came across", "hope this finds you well", "quick
  question", "just following up", "just checking in", "circling back", "touching
  base", "pick your brain", "hop on a call", "love what you're doing", "impressive",
  "leverage", "unlock", "elevate", "delve", "game-changer", "synergy", "seamless",
  "robust", "cutting-edge", "supercharge", "no brainer", "here's the thing".
- No "it's not X, it's Y" lines, no "No X. No Y. Just Z." stacks, no "The result?
  More calls." question-and-answer reveals.
- The message must break if you delete the founder's fact. If it still works
  without the fact, it's generic. Rewrite it.

FORMAT. No preamble and no summary of what you're about to do. Use the exact
headings and tables each prompt asks for.
```

---

## Stage 1: Fit (run once, reuse forever)

### Prompt 1. Ideal-Client Card

```
Build my firm's Ideal-Client Card.

My firm's website: [YOUR FIRM URL]
Our disciplines: [e.g. fractional CFO and COO]
Markets we serve: [e.g. US and UK]
Optional, up to 3 past clients described without names:
[e.g. "Series A B2B software company, 40 staff, needed first board reporting"]

Open the website, including the services, about and case study pages. Then fill
this card. Use only what the site and my notes say. Where neither says anything,
write "Not on site".

IDEAL-CLIENT CARD
- Company stage:
- Company size (staff):
- Revenue band, if stated:
- Industries:
- Countries:
- Who signs (decision-maker titles):
- Problems we solve, in the client's words (max 5):
- What we deliver in the first 30 days:
- Not a fit (who we turn away):
- Proof we can mention (only real items from the site or my notes):

After the card, ask me up to 3 questions that would make it sharper. Ask only
about fields marked "Not on site".
```

**Do this next:** answer the questions, ask Claude to update the card, then paste the final card into the Project's files or instructions. Every later prompt uses it.

### Prompt 2. Fit Test

```
Turn my Ideal-Client Card into a fit test I can run on any company in under a
minute.

Write 7 yes/no questions. Each must be answerable from public information. Mark up
to 2 of them as KNOCKOUT, meaning a "no" ends the check.

Then give the scoring rule:
- STRONG FIT: all knockouts yes, and at least 5 of 7 yes
- MAYBE: all knockouts yes, and 3 or 4 of 7 yes
- NO FIT: any knockout no, or 2 or fewer yes

Format: a table with columns #, Question, Knockout (Y/N), Where to check it.
Base every question on the card. Don't add criteria the card doesn't support.
```

### Prompt 3. Change Map

```
Using my Ideal-Client Card, list the public changes at a company that may create
work for my disciplines: [YOUR DISCIPLINES].

Cover at least these, and add others only if the card supports them:
new funding round, new CEO or founder change, finance or ops leadership leaving,
finance or ops hire below leader level, acquisition, new market or office, system
migration (ERP, accounting or ops software), audit or debt news.

Table columns:
Change | Where it is published in [YOUR MARKETS] | Why it MAY create work for us
(INFERRED) | Which of our disciplines | The first question a partner would ask the
founder

For "where it is published", name the real public record or channel. Examples:
SEC EDGAR Form D filings (US private funding), Companies House filing history and
officer appointments (UK), company newsroom, press release wires, careers page,
the founder's own LinkedIn posts.

Rules: no statistics, no "studies show", no time-to-hire figures. If you're not
sure a source exists in a market, write NOT SURE.
```

---

## Stage 2: Find

### Prompt 4. Change Scan

```
Today's date: [TODAY'S DATE]
Company: [COMPANY NAME]
Website: [COMPANY URL]
Country: [COUNTRY]

Search for public changes at this company dated in the last 90 days. Check, in
this order:
1. The company's own newsroom, blog and careers page
2. Official filings for [COUNTRY] (US: SEC EDGAR, search the company name for
   Form D. UK: Companies House filing history and officers.)
3. Press releases and news articles that name the company
4. Anything I paste below

Optional, pasted by me (LinkedIn posts, emails, notes):
[PASTE OR LEAVE BLANK]

Output a table, newest first:
Date | What changed | Source URL | Exact words from the source (under 25 words) |
Label (OBSERVED / INFERRED / ASSUMED) | Days ago

Rules:
- Only list a change if you opened the source and saw the date on it.
- Changes older than 90 days go in a separate short list called "Older, for
  context".
- If you find nothing in 90 days, say "No dated change found" and stop. Don't
  stretch a weak item to fill the table.
```

### Prompt 5. Decider Finder

```
Company: [COMPANY NAME]
Decision-maker titles from my card: [e.g. CEO, Founder, COO]

Find who I should write to. Use the company's team or about page. If I paste
names and titles from LinkedIn below, use those too.

Pasted by me: [PASTE OR LEAVE BLANK]

Output:
- Name:
- Title:
- Source URL or "pasted by user":
- Date the source shows, if any:
- Confidence: HIGH (title on the company's own site) / MEDIUM (one other source) /
  LOW (unclear)
- Second choice, if the first is unclear:

Never guess an email address. Never guess a name from a pattern. If no decision-
maker is named, write NOT FOUND and tell me which page to check myself.
```

### Prompt 6. Job Post Reader

```
Here is a job post from [COMPANY NAME], posted on [DATE IF SHOWN]:

[PASTE THE FULL JOB POST]

Read it as a fractional [YOUR DISCIPLINE] partner would.

1. OBSERVED: list up to 5 facts from the post that matter to us (who the role
   reports to, systems named, projects named, team size, words like "first",
   "build", "set up").
2. INFERRED: what each fact may say about a gap above or around this role. Use
   "may". One line each.
3. Work a fractional partner could cover while this hire settles in: max 3 items,
   only if the post supports them.
4. What would prove the inference wrong: one line.

Quote the post's exact words for every OBSERVED item.
```

---

## Stage 3: Verify

### Prompt 7. Proof Check

```
Check every fact in the Change Scan, Decider and Job Post outputs above.

For each fact:
Fact | Source URL | Date on source | Label (OBSERVED / INFERRED / ASSUMED) |
Status (CONFIRMED / NO DATE / NO SOURCE / CONFLICT)

Rules:
- Re-open each source if you can. If the date or wording doesn't match what was
  written earlier, mark CONFLICT and show both versions.
- Any fact with NO DATE or NO SOURCE gets removed from the next steps. List the
  removed facts at the bottom so I can check them myself.
- Don't add new facts in this step.
```

### Prompt 8. Write-Now Gate

```
Today's date: [TODAY'S DATE]

Using only CONFIRMED facts, and my Fit Test, give one verdict:

WRITE NOW: a confirmed change from the last 30 days, and STRONG FIT
WRITE THIS WEEK: a confirmed change from 31 to 90 days ago, and STRONG FIT, or a
change from the last 30 days and MAYBE
HOLD: MAYBE fit and the change is 31 to 90 days old. Say what new fact would
change the verdict.
DROP: NO FIT, or no confirmed change in 90 days

Show the Fit Test answers as a table (Question | Yes/No | Evidence), then the
verdict on its own line, then one sentence of reason.
```

### Prompt 9. 1-Minute Brief

```
Write the brief for this founder. Someone should be able to read it in under a
minute.

FOUNDER BRIEF
Who: [name, title, company, size if confirmed, country]
What changed: [the confirmed change with its date, plus at most one supporting
fact]
Why now: [one or two lines. Mark inferred parts with "may".]
Why us: [one or two lines linking the change to what my firm delivers, from my
card]
Sources: [links]
First question for a call: [one question about their situation, not our service]

Rules: under 120 words in total, CONFIRMED facts only, no adjectives like
"exciting", "impressive" or "huge".
```

---

## Stage 4: Write

### Prompt 10. Signal Note

```
Write the first LinkedIn message to this founder, using the brief above.

Give me two versions from different angles:
A. The change itself (what happened, and one consequence)
B. The work it creates (a specific task that now lands on them)

Each version:
- 30 to 55 words
- Opens with their first name and the confirmed change, in plain words
- Offers something useful and free that my firm really has: [WHAT YOU CAN GIVE,
  e.g. "our board pack checklist", "a 1-page close calendar"]. If I left this
  blank, offer a useful observation instead of a resource.
- Ends with one easy question they can answer in a few words
- No link, no call request, no pitch of our services, no compliments about them

After each version, show a self-check table:
Words | Question marks (must be 1) | Fact still needed? (delete the fact: does the
message break? must be YES) | Blacklisted words (must be none)

Fix any version that fails before showing it.
```

**How to send it:** send the connection request with no note. Once they accept, send the note by hand, from your own account.

### Prompt 11. Follow-Up

```
They haven't replied to the note above. Write one follow-up for day 5.

- Under 30 words
- Add one new thing: a second confirmed fact, or a short useful point about the
  change. Never repeat the first note.
- No guilt, and no mention of the earlier message or that they haven't replied
- One question

Give me two options.
```

### Prompt 12. Plain Email

```
I found a work email for this founder: [EMAIL, only if you found it on a public
page or they gave it to you].

Write a plain-text email for day 10, using the brief.
- Subject line: their company name and the topic, under 7 words, no clickbait
- Body under 90 words: one line on why I'm writing by email, one true line about
  their change, the free useful thing, one question
- Last line: "If this isn't for you, tell me and I won't write again."
- Signature: [YOUR NAME, FIRM]
- No tracking links, images or attachments
```

---

## Stage 5: Reply

These follow the ACA pattern from Alex Hormozi's *$100M Leads*: **Acknowledge** what they said, **Compliment** one small true thing, **Ask** one question that moves you a step closer.

### Prompt 13. Interested Reply

```
The founder replied: "[PASTE THEIR REPLY]"

My brief is above. Which of these is it?
1. Friendly, but no problem named
2. They named a problem
3. They asked to talk

Then write my answer, under 50 words, using Acknowledge, Compliment, Ask:
- Type 1: ask about the first thing they need to sort out after their change.
- Type 2: say their problem back in their words, then offer two real times for 20
  minutes: [TIME OPTION 1] or [TIME OPTION 2].
- Type 3: say yes and offer the same two times.

The compliment must be small and specific to what they wrote. No calendar links.
```

### Prompt 14. Price and Info Reply

```
The founder replied: "[PASTE THEIR REPLY]"
My real pricing: [e.g. "monthly retainer from $5,000, based on scope"]

If they asked the price: give the real starting price once, flat, then say I'd
want to hear about [their problem from the brief] before saying if it's worth it
for them, then offer [TIME OPTION 1] or [TIME OPTION 2].

If they asked for "more info": offer one short page about their problem after
their change, useful with or without us, then ask which of two problems is bigger
right now. Name both problems from the brief.

Under 60 words. No discount, no "packages", no price range I didn't give you.
```

### Prompt 15. Not Now and No

```
The founder replied: "[PASTE THEIR REPLY]"

If it's "not now": acknowledge their reason in their words, call it a sensible
order, and ask if I should write again in a named month. Under 35 words.

If it's "no": thank them for being straight, and ask once what would have made it
worth their time. Under 30 words. After this message I stop writing to them.

Also give me one line for my tracking sheet: status, and the date to check back
(or "closed").
```

---

## Worked example: one founder, start to finish

> **Everything below is made up to show the format.** The company, the people and the filing are invented. Real outputs link to real pages.

**The firm (from its Ideal-Client Card):** a 4-partner fractional CFO and COO firm. Serves US B2B software companies with 20 to 150 staff, Seed to Series B. Signs with the CEO or founder. Delivers board reporting, finance systems and month-end close. Has a board pack checklist it gives away.

**Prompt 4 input:**
Today's date: 15 December 2026 · Company: Kestrelmoor Freight Software, Inc. · Website: kestrelmoor.example · Country: US

**Prompt 4 output (Change Scan):**

| Date | What changed | Source | Exact words | Label | Days ago |
|---|---|---|---|---|---|
| 1 Dec 2026 | Senior Accountant role posted, reports to the CEO | kestrelmoor.example/careers/senior-accountant | "help prepare our first board reporting package" and "support our move from QuickBooks to NetSuite" | OBSERVED | 14 |
| 20 Nov 2026 | Form D filed: equity offering, $12,000,000 total, $9,500,000 sold, first sale 6 Nov 2026 | sec.gov/cgi-bin/browse-edgar?company=kestrelmoor (example) | "Total Amount Sold: $9,500,000" | OBSERVED | 25 |
| 20 Nov 2026 | Executive officers listed on the Form D: CEO, CTO. No finance title | Same Form D, Related Persons | "Maya Okafor, Executive Officer, Director" | OBSERVED | 25 |

Gaps: staff count not on the site. Investor names not confirmed.

**Prompt 7 output (Proof Check):** all three facts CONFIRMED. One added INFERRED line: "No finance leader is listed, so the CEO may own the first board pack." Nothing removed.

**Prompt 8 output (Write-Now Gate):**

| Question | Yes/No | Evidence |
|---|---|---|
| US company? (knockout) | Yes | Form D, state of incorporation |
| B2B software? (knockout) | Yes | Company site, product page |
| 20 to 150 staff? | NOT FOUND | Not on site |
| Seed to Series B? | Yes | $9.5M equity round, Form D |
| CEO or founder reachable? | Yes | Named on Form D and site |
| Finance gap visible? | Yes | No finance officer on Form D; accountant reports to CEO |
| A project we deliver? | Yes | "first board reporting package", "move to NetSuite" |

**WRITE NOW.** A confirmed change from the last 30 days, both knockouts yes, 5 of 7 yes.

**Prompt 9 output (1-Minute Brief):**

> **Who:** Maya Okafor, CEO, Kestrelmoor Freight Software (US). Staff count not confirmed.
> **What changed:** Form D filed 20 Nov 2026, $9.5M sold of a $12M equity round. On 1 Dec they posted a Senior Accountant role reporting to the CEO.
> **Why now:** the job post names a "first board reporting package" and a NetSuite move. No finance officer is listed, so Maya may be carrying both.
> **Why us:** first board packs and finance system moves are two of our three core projects.
> **Sources:** Form D (EDGAR), careers page.
> **First question for a call:** "When is the first board meeting with the new investors?"

**Prompt 10 output (Signal Note, version B):**

> Hi Maya, congrats on the new round. Your Senior Accountant post mentions a first board pack and a move to NetSuite, which is a lot to land at once. We've done both for software teams at your stage. Want our board pack checklist?

| Words | Question marks | Fact still needed? | Blacklisted words |
|---|---|---|---|
| 43 | 1 | Yes. Without the round and the job post, it says nothing | None |

**Prompt 11 output (Follow-Up, day 5):**

> One more, Maya: a first board pack often opens with cash runway. Is the NetSuite move landing before or after that meeting?

---

## What happens next

You've now run the kit on one founder, and you've probably felt where the time goes. Writing the note takes a minute. Most of the time goes on finding the founder. Prompt 4 only works when you already know which company to check. To do this properly every week, you'd scan hundreds of companies to find the few with a fresh, provable change, and you'd have to do it before the news goes stale.

That search is what Pipelind does.

**Pipelind's Monday briefing:** every Monday, 15 founders who just had a public change, each checked against your firm's fit. Every one comes with the date, the source link, a brief like the one above, and personal notes you review and send yourself. We never log into your LinkedIn, and we don't send anything for you.

**Try it free for 14 days.** Paste your firm URL at **pipelind.com**. Your first briefing arrives within 48 working hours. No credit card. After 14 days, choose $397 a month, choose $997 once and run it yourself, or stop. We don't hold a card, so nothing is charged.

Keep the kit either way. It's yours.
