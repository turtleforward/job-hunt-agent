# Fit check: would this job really suit this person?

Do this for every job and post **before scoring**, for every user and every profession. All numbers and titles come from that user's own Profile; the ones below are only examples. Matching words is not enough. Read the whole text the way a good recruiter would and ask two questions:

1. Would the person hiring call someone with this background for this role?
2. Is this role worth this person's time, or is it a step down?

If either answer is clearly no, do not score it, do not write a resume, and record why (section 6).

## 1. One post can hold several jobs

- **One company or recruiter listing its own openings** ("We are hiring: QA Engineer, Product Manager 5+ years, Associate Director Product 10+ years"): split it. Treat each role as its own item and check each one. Never drop the post because it lists many roles or because the first ones do not fit. If two roles fit, keep the more senior one and name the other in Notes.
- **Roundups from job boards, alert accounts and coaches** (many companies, one line each): Leads, as before.

## 2. Experience asked for

Find **every** mention of years, in the headline and in the text. Ignore years that are not about the candidate: company age, contract length, "15 years full time education".

First sort each mention:

| What it is | Examples | How to use it |
|---|---|---|
| The main ask | "Experience: 5-8 years", "10+ years in product management" | The table below |
| A part of it | "including 3 to 5 years leading a team", "2+ years in robotics" | A normal must have, never a ceiling |

Then compare the main ask with **both** of the person's numbers: `years_field` (years in this kind of work) and `years_total`. It fits if **either** number fits.

| The ask | What it tells you | Fits when |
|---|---|---|
| Open: "5+", "7+", "10+", "at least 7", "minimum 10", or one number like "8 years" | No ceiling. More experience is welcome, however low the number is | They have at least that many |
| Closed range: "5-8", "4 to 6 years" | They want someone at that stage, at that pay. Being far above it is a no | A number is inside the range |
| Soft range: "5-8+", "8-10+", "typically 5-10", "ideally" | A small stretch is fine | A number is inside, or up to a quarter above the top |
| No years given | Judge the level in section 3 | |

Example, someone with 12 years in the field and 16 in total. For someone with 4 years, "3-5 years" fits and "10+" does not:

| Ask | Result |
|---|---|
| 10+ years, Associate Director | Fits. No ceiling |
| 5+, 7+ or 8+ years, with a title they want | Fits. No ceiling, so always look at it |
| 9-12, 10-15 or 12-15 years | Fits. Inside the range |
| 8-10+ years | Check. Soft, and 12 is just above |
| 5-8 years, or 5-8+ years | Skip. Built for someone more junior |
| 4-6 years, even if the title says Senior | Skip |
| 18+ years | Skip. Too few years |

- Never write "5 to 10 years: met, has 12". Above a closed range is **not** met.
- The headline and the text disagree ("10+ years" on top, "9-12 years" below): it fits if either one fits. Say so in Notes.
- **Open number and a title they want** (in `target_titles`, or the same level by another name): it always goes to scoring with full marks for years. Never skip it or mark it down because they have far more years than the number. If the pay is not listed and the number is under half of their years, add one line to Notes: "Asks only 5+, so check the pay."
- An open number with a title that is **not** theirs and sounds lower ("3+ years, Product Manager" for a senior product manager): decide with section 3.
- When the person is below the ask by up to 2 years, score it with half marks for level, as before. More than 2 below: skip.

`experience_rule` in the Profile can change this: `skip` (default) or `show`, for people who are happy to take a role below their level. With `show`, keep the job and give half marks for level.

## 3. Level: read the job, not the title

Titles mean different things in different places. A Vice President at a bank can be one step above a senior manager. A Head of Product at a 10 person startup may be the first product hire. "Associate Director", "Director", "AVP", "Group", "Principal", "Lead" and "Head" can all be right for the same person, even if their list of titles names only some of them.

Look at: who it reports to, team led, budget or profit owned, years asked, pay, and whether the work is deciding or doing tasks. Then:
- At their level or one step up: fits.
- Clearly below what they do now: skip, "too junior". This does not apply to an open number with a title they want.
- Two or more steps above anything they have done: skip, "too senior".

A title outside `target_titles` is fine when the level and work fit. Never drop a job only because of its title.

## 4. What the job really is

- The day to day work must be the person's kind of work. "Product manager" can mean brand sales, factory planning or software.
- A must have the person cannot honestly claim **and** that is the heart of the job (years of selling, writing code, a licence): skip, and name it.
- One missing item that is not the heart of the job is only a gap. Score it.

## 5. The decision

| Decision | Next |
|---|---|
| **Fits** | Score it |
| **Check** (soft range, thin text, mixed signs) | Score it with half marks for level, and write the doubt in the `Why` line |
| **Skip** | Record it. No score, no resume |

**Short posts that fit.** Many good posts are only a few lines. When the role, company, place and experience are there and all fit, do not bury the post in Leads. Show it in the digest under "Worth a message", with who to contact and one line on why it suits them. Say: "Type **apply to lead 1** and I will write the resume and the message." If they do, treat it as a match: use what the post says, look for the full job description on the company's page first, and never invent requirements.

## 6. Keep a record

Write every skipped job that was in the right line of work to the `Skipped` tab with a plain reason, for example "Asks 5 to 8 years, you have 12" or "Must have sold to large companies". Leave out noise such as ads, job seekers and unrelated work. The digest shows the count and the 3 closest ones.

When the user says a skipped job was good, or a match was useless, ask what made the difference if they did not say. Save it in `fit_lessons` in one general line, and use it from then on. Example: "Jobs that need weekend shifts are no use, even with the right title."
