# The Claude Pre-Call Diagnostic Team for Fractional Firms

Free guide from Saurabh M., Pipelind (pipelind.com). All examples use fictional companies.

I'm Saurabh. I spent 16+ years building ERP systems, much of it on the buyer's side of vendor pitches. I took a lot of first calls. I only remember the ones where the other person already knew something real about our business.

Most discovery calls go the other way. The first 15 minutes go on explaining what your firm does, and the partner on the call knows almost nothing about their business. By the time the conversation gets useful, the call is half over.

This is the team of 7 Claude agents I'd give every partner in a fractional firm to fix that. You give it a company name and your method, so each partner prepares the same way. It hands back a one-page diagnostic in your firm's methodology, the 3 questions to open with, a scorecard from the call notes and the recap email. You check every line. Nothing reaches the prospect until you send it.

It takes about 20 minutes per call once it's set up. Use it as is.

## What you get

- A one-page pre-call diagnostic on every booked prospect, in your own stage names
- 3 opening questions that show your method in the first 5 minutes
- A 60-second way to explain how you work, so the 15-minute version goes
- A stage scorecard from your call notes, with a quote behind every score
- A same-day recap email in your voice, ready for you to send

## What you need

- Claude Pro or Team, with web search turned on
- One Claude Project called Pre-Call Diagnostic
- Your method card, filled in once (template in the kit, about 15 minutes)
- Your signal library (a starter version is in the kit)
- For each call: the company name, their website, the person's LinkedIn and whatever they wrote when they booked

## Set up once

1. Create a Claude Project called Pre-Call Diagnostic and paste claude-project-instructions.md into its instructions.
2. Fill in templates/method-card.md: your stages, what you check at each one, and the question you always ask. Upload it to the Project.
3. Read templates/signal-library.md, add the signals you trust, delete the ones you don't, and upload it too.
4. For each booked call, open a new chat in the Project and run agents 1 to 5 the day before. Run 6 and 7 after the call.

## The team

- **Read:** Company Reader, Signals Reader
- **Find:** Gap Finder
- **Prepare:** Brief Builder, Question Writer
- **Call + follow up:** Call Notes Agent, Follow-up Agent

## Agent 1: Company Reader (Read)

Builds a sourced snapshot of the business from its website, its news and what the person told you when they booked.

**When it runs:** The day before each call. About 3 minutes.

**What goes in:** Company name, website, the person's LinkedIn URL and their booking note.

**The prompt:**

```
You are my Company Reader. I'm a partner at a fractional executive firm with a first call booked. Our discipline is [finance / operations / marketing / other]. Use web search.

Company: [name]
Website: [url]
Person: [name, role, LinkedIn URL]
What they wrote when they booked: [paste it, or write NONE]

Read their website (home, about, pricing, careers, news or blog), recent press about the company, and the person's public LinkedIn profile. Then give me:

1. What they sell, to whom, and how they charge (subscription, project, product, mixed). One line each.
2. Where they operate: countries and entities you can see.
3. Size and stage, ONLY if a source states it (headcount, funding stage, revenue). Otherwise write UNKNOWN.
4. Who the person is: role, how long in it, anything they've said publicly about our discipline, growth or hiring.
5. What they asked for when they booked, in their words.

Rules: put the source URL after every line. If you can't find something, write UNKNOWN. Never estimate revenue, margin, headcount or valuation. No adjectives about the company.
```

**Worked example (Finance example · Halden Robotics, a fictional prospect, prepared by the fictional Meridian CFO Advisory):**

```
Halden Robotics (fictional) · sample output
- Sells: warehouse picking robots to mid-size 3PLs, sold as hardware plus a monthly software fee. [halden.example/pricing]
- Operates: UK HQ; US entity opened this year. [halden.example/news/us-launch]
- Size and stage: Series A (stated). Headcount UNKNOWN. Revenue UNKNOWN. [press release, 4 months ago]
- Person: Priya Nair, co-founder and CEO since 2019. Posted in October about "finally getting serious about unit economics." [LinkedIn]
- Booked because: "Board wants a proper forecast before Q2 and our finance lead has left." 
```

**Check before you move on:** Every line has a link, and anything you'd have to guess says UNKNOWN.

**How it fails:** It fills gaps with confident estimates ("likely around 50 staff"). Delete the line and remind it of the rules. A wrong number in your brief is worse than a blank.

## Agent 2: Signals Reader (Read)

Finds the events of the last 12 months that change what the function you'd lead has to do.

**When it runs:** The day before each call, straight after the Company Reader.

**What goes in:** The Company Reader output and your signal library.

**The prompt:**

```
You are my Signals Reader. Use web search, the company snapshot above and my signal library in this project.

Look for events in the last 12 months that change what this company needs from our discipline. Check at least:
- Funding rounds, new investors or new board members
- A senior leader in our discipline leaving or joining (for example a CFO, COO, CMO or head of department)
- Job posts in our discipline (for example Controller, Operations Manager or Marketing Manager)
- New countries, new entities, acquisitions
- Big hiring pushes or layoffs
- New product lines or a pricing change
- Anything about an audit, a refinancing or a sale

For each event give me: what happened, the date, the source URL, and which signal in my library it matches. If it matches none, write NOT IN MY LIBRARY and don't explain what it means.

Then list the 3 events that matter most for my first call, and why, using only the meanings in my signal library.
```

**Worked example (Finance example · Halden Robotics, a fictional prospect, prepared by the fictional Meridian CFO Advisory):**

```
- Series A closed · 4 months ago · [press] · matches: FUNDING ROUND
- Head of Finance left · October · [LinkedIn] · matches: FINANCE LEADER DEPARTURE
- Financial Controller role posted · 3 weeks ago · [careers page] · matches: CONTROLLER POSTING
- US entity opened · this year · [news] · NOT IN MY LIBRARY

Top 3 for the call:
1. Finance lead gone, board expectations up: reporting doesn't pause while they hire.
2. Controller posting: the finance function is being rebuilt, and nobody senior is leading it yet.
3. Series A: first year of reporting to a board.
```

**Check before you move on:** Each event has a date and a source. The meaning of each one comes from your library, not from Claude.

**How it fails:** It reports old news or recycles the same press release three times. Ask it to drop anything older than 12 months and merge duplicates.

## Agent 3: Gap Finder (Find)

Maps every signal to a stage in your method and says where the company probably is, with confidence and evidence.

**When it runs:** Once per call, after agents 1 and 2.

**What goes in:** Both outputs above and your method card.

**The prompt:**

```
You are my Gap Finder. Use my method card, the company snapshot and the signals above.

For each stage of my method, in my order and using my stage names:
- What the evidence suggests about this company at this stage. Quote the signal or snapshot line.
- Confidence: HIGH (2+ independent sources), MEDIUM (1 source), LOW (inference only).
- What I can't know until I ask.

Then:
1. The stage where they most likely are, and the stage most likely to hurt them next.
2. 2 or 3 hypotheses I should test on the call. Write each as "I think X, because Y. If I'm wrong, Z would be true."
3. Mark every inference as GUESS.

Rules: these are hypotheses, not findings. Don't invent numbers. Don't use any stage, check or benchmark that isn't on my method card.
```

**Worked example (Finance example · Halden Robotics, a fictional prospect, prepared by the fictional Meridian CFO Advisory):**

```
Stage 1 Cash visibility · MEDIUM · Booking note asks for "a proper forecast". GUESS: no rolling 13-week view.
Stage 2 Margin · LOW · Hardware plus software fee; margin by line UNKNOWN.
Stage 3 Forecast · HIGH · Board asked for a forecast (booking note) + finance lead left (LinkedIn).
Stage 4 Board-ready · MEDIUM · First board year after the Series A.

Most likely here: Stage 3. Most likely to hurt next: Stage 4.
Hypothesis 1: I think the forecast lives in the founder's spreadsheet, because the finance lead left in October. If I'm wrong, someone else owns it and I should ask who.
```

**Worked example (Operations example · Fernhill Kitchens, a fictional prospect, prepared by the fictional Tarn & Vale Partners):**

```
Stage 1 Ownership · MEDIUM · Booking note says "everything still comes to me".
Stage 2 Delivery · HIGH · 3 recent reviews mention late installs + an Operations Manager role posted.
Stage 3 Capacity · LOW · GUESS: new work is agreed before anyone checks the install calendar.

Most likely here: Stage 2. Most likely to hurt next: Stage 3.
Hypothesis 1: I think install dates are set by sales, because the late reviews started after the second showroom opened. If I'm wrong, the delay is in supply and I should ask about suppliers.
```

**Check before you move on:** Read it as the prospect would. If any line would feel presumptuous coming from a stranger, soften it or cut it.

**How it fails:** It turns a LOW-confidence guess into a confident diagnosis. Anything without two sources stays a question for the call, not a claim.

## Agent 4: Brief Builder (Prepare)

Writes the one-page diagnostic you read in 2 minutes before the call.

**When it runs:** Once per call, the day before.

**What goes in:** Outputs from agents 1 to 3.

**The prompt:**

```
You are my Brief Builder. Turn everything above into a one-page pre-call diagnostic using the pre-call brief template in this project.

Fill in:
- The business in 2 lines.
- The 3 signals that matter, each with a date.
- Where I think they are in my method, and why, in 3 lines. Keep the confidence labels.
- The one thing I'd look at first if they hired me tomorrow.
- What they asked for when they booked, in their words.
- What NOT to bring up yet, and why.
- Unknowns I need to ask about.

Rules: one page, under 300 words. Keep every source link at the bottom. If it doesn't fit, cut the least important signal, never the unknowns.
```

**Worked example (Finance example · Halden Robotics, a fictional prospect, prepared by the fictional Meridian CFO Advisory):**

```
PRE-CALL DIAGNOSTIC · Halden Robotics (fictional) · Thu 10:00
Business: robots plus monthly software for 3PLs. UK, new US entity.
Signals: Series A (4 mo) · Head of Finance left (Oct) · Controller posted (3 wks)
Where I think they are: Stage 3, Forecast (HIGH). Board pressure arrives as Stage 4.
First thing I'd look at: whether hardware and software are forecast separately.
They asked for: "a proper forecast before Q2."
Don't bring up yet: the US entity's tax setup. They haven't mentioned it.
Unknowns: revenue, headcount, who owns the numbers today.
```

**Check before you move on:** Could you walk into the call with only this page? If you'd still want to open their website, something is missing.

**How it fails:** It turns into a company profile. The brief is about the function you'd lead, seen through your method, not about their product.

## Agent 5: Question Writer (Prepare)

Writes 3 opening questions that test your hypotheses, plus a 60-second way to explain how you work.

**When it runs:** Once per call, right after the brief.

**What goes in:** The brief and your method card.

**The prompt:**

```
You are my Question Writer. Use the brief above and my method card.

1. Write 3 opening questions for the call.
   - Each one tests one hypothesis from the brief and belongs to one stage of my method. Name the stage.
   - A CEO can answer it without looking anything up.
   - It shows I've done my homework without reciting it back to them.
   - Under 20 words. Plain words, no jargon.
   Under each question: "Listen for" (what answer confirms the hypothesis) and "If not" (the follow-up if I'm wrong).

2. Write my "how I work" in 60 seconds, in my voice: my method's stages by name, in order, and where this company probably sits. End with a question back to them. Under 120 words.

Use only my method card and the brief. No claims about results.
```

**Worked example (Finance example · Halden Robotics, a fictional prospect, prepared by the fictional Meridian CFO Advisory):**

```
1. "Who updates the forecast today, and when did the board last see it?" (Stage 3)
   Listen for: the founder, or "it's been a while". If not: ask what the board saw instead.
2. "When you hire the Controller, what do you want off your desk first?" (Stage 1)
3. "Do you look at the hardware and the software fee as one number or two?" (Stage 2)

How I work, 60 seconds: "I work in four stages: cash visibility, margin, forecast, then board-ready. From what you've told me, you're mostly in forecast, with the board already asking for stage four. Is that how it feels from your side?" 
```

**Worked example (Operations example · Fernhill Kitchens, a fictional prospect, prepared by the fictional Tarn & Vale Partners):**

```
1. "Who decides the install date a customer gets told?" (Stage 2)
   Listen for: sales, or "it depends". If not: ask what usually moves the date.
2. "What still can't happen unless you say yes?" (Stage 1)
3. "How do you know you have room before you take a new order?" (Stage 3)
```

**Check before you move on:** Say the 3 questions out loud. If one sounds like an interview question you'd find online, rewrite it.

**How it fails:** Questions that show off what you found ("I saw you raised a Series A..."). Turn them around so the prospect does the telling.

## Agent 6: Call Notes Agent (Call + follow up)

Turns your notes or transcript into a stage scorecard with a quote behind every score.

**When it runs:** Within an hour of the call.

**What goes in:** Your notes or the call transcript, plus the brief.

**The prompt:**

```
You are my Call Notes Agent. My notes or transcript from the call are below. The brief is above.

Give me:
1. For each stage of my method: a score from 1 to 5 using the labels on my method card, and the quote or note that justifies it. If it wasn't discussed, write NOT DISCUSSED instead of a score.
2. Each hypothesis from the brief: CONFIRMED, WRONG or OPEN, with the quote.
3. Every number they said out loud, exactly as they said it.
4. What they want, in their words.
5. Agreed next steps, each with an owner and a date.
6. What I still don't know.

Rules: never infer a number they didn't say. Never score a stage that wasn't discussed.

[Paste your notes or transcript here]
```

**Worked example (Finance example · Halden Robotics, a fictional prospect, prepared by the fictional Meridian CFO Advisory):**

```
Stage 1 Cash visibility · 2 · "I check the bank balance every Friday."
Stage 2 Margin · NOT DISCUSSED
Stage 3 Forecast · 1 · "The forecast is my spreadsheet from the raise."
Stage 4 Board-ready · 2 · "The last board pack took me a weekend."
Hypothesis 1 (founder owns the forecast): CONFIRMED.
Numbers said: "about 9 months of runway".
Next step: send a one-page forecast outline · me · Friday.
```

**Check before you move on:** Every score has a quote. If you can't remember them saying it, it isn't in the scorecard.

**How it fails:** It scores every stage to look complete. NOT DISCUSSED is an honest answer and tells you what to ask next time.

## Agent 7: Follow-up Agent (Call + follow up)

Drafts the same-day recap in your voice, the day-5 nudge and the note for your CRM.

**When it runs:** Straight after the Call Notes Agent.

**What goes in:** The call scorecard and your voice notes (or 3 of your sent emails).

**The prompt:**

```
You are my Follow-up Agent. Draft only. Never send.

Using the call scorecard above, write:
1. A recap email for today, under 150 words:
   - What I heard, in their words (2 or 3 lines).
   - The one thing I'd look at first, and why, tied to one stage of my method.
   - The next step we agreed, with a date. If we agreed none, suggest one small next step.
2. A day-5 nudge if they haven't replied: 2 lines, one question, no pressure.
3. A CRM note: stage scores, confirmed hypotheses, next step, date.

Rules: sound like me (my sent emails are below). No "just checking in", no "circling back", no fake urgency. No figure they didn't give me.

[Paste 3 emails you've sent, so it learns your tone]
```

**Worked example (Finance example · Halden Robotics, a fictional prospect, prepared by the fictional Meridian CFO Advisory):**

```
Subject: Your forecast, and the one thing I'd look at first

Priya, thanks for today. What I heard: the forecast is still the spreadsheet from the raise, the last board pack took you a weekend, and you'd like the Controller to take the weekly cash check off your desk.

The first thing I'd look at is splitting the hardware and the software fee in the forecast. They behave differently, and the board will ask.

As agreed, I'll send a one-page forecast outline by Friday.

Day-5 nudge: "Priya, did the outline land? Happy to walk through it in 15 minutes if that's easier." 
```

**Check before you move on:** You send the recap yourself, the same day, after reading it out loud once.

**How it fails:** The recap turns into a proposal. Keep it to what you heard and one next step. The proposal comes after they reply.

## Your rhythm

- **Once, 15 minutes:** Fill in your method card and trim the signal library.
- **Day before each call, 20 minutes:** Run agents 1 to 5. Read the brief. Cut anything you can't stand behind.
- **5 minutes before the call:** Read the brief and your 3 questions. Nothing else.
- **Within an hour after:** Run agents 6 and 7. Send the recap yourself the same day.

## Ground rules

- Nothing reaches the prospect until you send it yourself.
- Public sources only. Don't upload anything a prospect shared in confidence into a tool your engagement letter doesn't cover.
- No numbers you can't link to a source or to something they said.
- UNKNOWN, GUESS and NOT DISCUSSED are answers. Never let an agent fill them in.
- The brief is a set of hypotheses. On the call, ask before you tell.

## What this team can't do

Run it on three calls and you'll notice something.

The brief is good. The questions land. Prospects say things like "you've really done your homework." And every bit of it starts after someone has already decided to book.

The prospects who never booked never saw any of it. They read your posts, nodded, and moved on, because nothing let them see your method work on their own business.

Look at what you filled in to make this team run: your stages, what you check at each one, the signals that point to each stage, and the questions you always open with.

That's most of what a prospect-facing assessment needs. Put those questions in front of the prospect before the call, score their answers against your stages, and the diagnostic arrives in your inbox with their name, their company and their weakest stage. They book already knowing where they stand by your standards.

That's what I build for fractional firms: the assessment on your firm's methodology, the email step that sends you their answers, and 15 posts in the Managing Partner's voice that point readers to it.

Send me your firm's website or LinkedIn URL. Within 48 hours I'll send back a working preview of that assessment, built on your firm's methodology. Nothing to pay, no call needed. If it isn't right, you owe nothing.

- Free 48-hour preview: https://www.pipelind.com/#request
- Or 30 minutes with me: https://calendly.com/saurabh_zentro/30-min
