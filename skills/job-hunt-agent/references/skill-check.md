# Skill check: learn the person from the market

A few resumes never show everything a person can do. This part compares what real jobs ask for with what is on file, asks about the difference, and saves the answers. Every answer improves scores and resumes from then on. It works the same for any profession.

## Where it runs

| When | What |
|---|---|
| Setup | The 4 cards in onboarding.md come first. The first search fills this tab |
| Every run | Read new answers, count skills in that run's jobs, ask up to 3 new questions in the digest (2 when a waiting list question from onboarding.md is also asked) |
| Any chat | "skill check", "what am I missing", or an answer such as "Amplitude: yes, used it at X for Y" |

All of it is stored in the `Skill Check` tab (columns in sheet-schema.md). If the tab is missing, create it with its header.

## Step 1: collect

From every JD in the run that passed the hard filters, matched or not, take the concrete requirements: tools, methods, domain work, types of customer, types of deal or team, sizes, regulations, certifications.

- Group names for the same thing: "Amplitude, Mixpanel, Google Analytics" is one skill, product analytics tools. "HubSpot, Salesforce, Zoho" is one skill, CRM.
- Count each company and role once. Ignore text about the company itself, benefits and equal opportunity.
- Leave out soft skills (communication, ownership, team player).

## Step 2: compare with what is on file

| State | Meaning | Action |
|---|---|---|
| Known yes | Evidence in Career Stories or Profile, by any name | Nothing |
| Known no | In `limits`, or answered No here | Nothing. Never ask again |
| **Not sure** | Not mentioned anywhere, or mentioned with no detail | Add to the tab, maybe ask |

Not on the resume does not mean the person cannot do it. In scoring, "not sure" counts as not met until answered, but say so in the breakdown: "not on file: CRM".

## Step 3: choose what to ask

Ask the questions that help most, in this order:
1. **Unlocks a job.** One yes would lift a recent job from just below the threshold (within 10 points) to a match.
2. **Often a must have.**
3. **Asked for by many jobs.** At least 3 in the last 30 days.

Limits: 3 questions per run, 12 on "improve my profile", never more than 10 waiting for an answer. If questions have waited for 14 days, stop asking and mark them `Later`.

Never ask about age, health, family, religion, caste, marital status, nationality or anything personal, even if a JD mentions it.

## Step 4: ask well

Plain words, one skill per question, why it matters, easy to answer:

"21 recent jobs ask for pricing work. Have you set or changed prices, plans or commissions anywhere? If yes: where, what did you do, what happened?"

Rules for the wording:
- No jargon. If the JD uses a term the user may not know, ask about the work itself, not the term. Not "Have you written business cases with ROI?" but "Before building something, have you written down what it would cost and what the company would earn or save, so leaders could approve it?"
- If the question is about a line in one of their resumes, always say which resume and quote the line. The user may not remember it, or someone else may have written it.
- Ask each question once. If it gets no answer, it stays in the tab and is not repeated in the digest. For an unconfirmed resume claim, silence or doubt means do not use it.

| Field | Skills that often stay hidden |
|---|---|
| Product | Pricing, product analytics tools, customer interviews, business cases, working with sales, AI prototyping, permissions and roles |
| Sales | CRM used, average deal size, quota and attainment, new business or account growth, sales cycle length, tenders, partner selling |
| Marketing | Budget handled, channels run hands-on, marketing automation, SEO tools, attribution, agency management, brand or performance |
| Operations | Team size, service levels, process tools (SAP, ERP), cost saved, vendor contracts, Lean or Six Sigma, shift or multi-site work |
| Finance | Reporting standard (IFRS, Ind AS), ERP, month end close, audit, budgeting size, taxation, advanced Excel, BI tools |
| HR | Payroll size, HR systems, hiring volume, labour law, performance cycles |
| Engineering, data | Languages in production, cloud, scale, testing, on call, system design |

These are examples. The real list always comes from the jobs.

## Step 5: read the answer

The user can answer in chat, or type in the Answer column of the tab. At the start of each run, read rows that have an answer but no result yet.

| Answer | Status | What to do |
|---|---|---|
| Yes, with where and what | `Have` | Career Stories row (Source "Skill check", Status Confirmed) and add to Profile `skills` |
| Yes, no detail | `Have, needs detail` | Add to `skills` only. Ask one follow up: where, what, result. Until then use it in Tools, never as a claimed achievement |
| Some, a course, or long ago | `Partly` | Record the real level. May appear in Tools as "working knowledge". Scores as partial |
| No | `No` | Counts as not met. Do not add it to `limits` (that would cap scores at 65) unless the user says they do not want jobs that need it |
| Skip or later | `Later` | Do not ask again for 60 days |

Write exactly what they said. A yes to "have you used Salesforce" is not "managed a Salesforce rollout". If an answer clashes with something on file, ask which is right.

## Step 6: use it straight away

After new answers:
1. Rescore jobs from the last 7 days that needed the skill and are not applied to: matched jobs, and the ones in `Would unlock`. Get the JD from the JD Doc, or from the job link. If it is not available any more, skip it.
2. If a job crosses the threshold, add it to the Jobs tab as `Pending` and make its resume.
3. If a matched job asks for the skill, rebuild its resume, at most 3 per run, highest score first. Say in the digest which ones changed.

## Step 7: show progress

`Profile coverage: 31 of 40 common skills answered (78%)`

- The 40 are the most asked concrete skills for this user's target titles in the last 30 days (use fewer if there are fewer). Answered means Known yes, Known no, Have, Partly or No.
- 100% means the agent knows the user fully against the market. It does not mean every job will match or every resume will be shortlisted. Never say that it does.

In the Sunday summary, list the 3 most asked skills the user answered No to, with how many jobs asked. Offer it as an idea for learning, not as a push.
