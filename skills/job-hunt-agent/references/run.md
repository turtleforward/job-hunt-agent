# Run

A run can be scheduled or started by the user ("run job hunt"). Follow every step. Never skip the funnel, health and credit report, even when nothing matched.

## 1. Load

1. Open the tracker Sheet (ID from the task prompt, else search Drive for "Job Hunt Tracker").
2. Read the Profile tab. If onboarding_status is not complete, stop and say setup is needed. The first search in setup is allowed; it uses the limits in onboarding.md, The first search.
3. If paused is yes: write a Run Log row with Warnings "paused", tell the user "Job hunt is paused. Say resume job hunt to restart.", and stop.
4. Read the Career Stories tab. If it is missing or empty, say so in Warnings and use Profile proof points.
5. Read Jobs (last 90 days) for the seen list, and Applications for cooling.
6. In manual mode, look for `Pending` resumes from an earlier run and finish them first (section 7a).
7. Read the Skill Check tab. Process new answers first (skill-check.md, Steps 5 and 6), so this run already uses them.

## 2. Health and credit check

1. Apify credit: read `https://api.apify.com/v2/users/me/limits` through the Apify connector's resource reader if available. Otherwise sum this month's run costs from get-actor-run-list. Compute used percent of the monthly limit.
   - At or over credit_warn_pct (default 80): warn, and reduce this run to the main jobs scraper only, half the result limit, no posts search.
   - At 100 percent or blocked: skip searching, warn clearly, still do Gmail tracking and the report.
2. Scraper health is recorded as each scraper runs: OK, empty, or failed (with error text).

## 3. Search

Build searches from Profile:
- Keywords: each target title (combine close titles, at most 4 searches).
- Location: each allowed country or city.
- Remote: LinkedIn's remote URL filter is not applied by the scrapers, so run a separate search with "remote" added to the keywords (for example "Senior Product Manager remote") and the user's country as location. Confirm remote from the JD text or work mode before treating a job as remote. Record in the Run Log if remote jobs were found.
- Freshness: URL parameter `f_TPR=r<lookback_hours x 3600>` (valig: urlParam; curious_coder: datePosted past24Hours or pastWeek, then drop older items by postedDate).
- Manual mode (`run_mode` manual): use the hours since last_run_at in place of lookback_hours, at least 24 and at most 168 (7 days). If the last run was longer ago, say which days were not covered.
- Limit 50 per search. In manual mode, 25.

Main: `valig--linkedin-jobs-scraper` with keywords, location, urlParam, limit, and titleInclude from target_titles.
Backup: if the main scraper fails, or returns zero items with an error, run `curious_coder--linkedin-jobs-scraper` with the same inputs. Record both statuses.
Posts: `harvestapi--linkedin-post-search`. Build 6 queries that cover the person, not only their title list:
1. and 2. Their two main titles.
3. and 4. Other titles used for the same level, including ones not in target_titles. Work them out for the person's own profession. For a senior product manager: "associate director" product, "principal product manager", "group product manager". For an account executive: "enterprise sales manager", "key account manager". For a senior accountant: "finance manager", "assistant controller".
5. The plain role with their best industry, the way recruiters write: `"hiring" "product manager" "share your" fintech`.
6. The plain role with a second industry or their main work, for example lending or payments.
Rules that testing showed to matter:
- Put titles in quotes. Without quotes most results have nothing to do with hiring.
- Add the country in only half of the queries. Many posts name only a city, and the country word hides them.
- postedLimit 24h, sortBy relevance, maxPosts 10. Do not set authorKeywords (it returns nothing).
- Two runs a day: use queries 1, 3 and 5 in one run and 2, 4 and 6 in the other. All 6 are covered every day at the cost of 3. Manual mode, or one run a day: use all 6, with postedLimit week if the last run was over a day ago.
Remove job board and job alert accounts, repeated authors and people looking for work. Never drop a post because it lists several roles, or because the title is not in the list: use fit-check.md.

Fetch results with get-dataset-items in pages of 25 (pages over 256 KB fail), only the fields needed: id, url, title, companyName, location, postedDate, salary, applyType, applicationsCount, description, workType, recruiterName. For posts: linkedinUrl, author.name, author.info, postedAt.postedAgoText, content.

## 4. Prepare each item

- Posted date: use `postedDate` (a date, no time). Ignore `postedTimeAgo`; it can show the repost time. Flag "likely repost" when the job ID is more than 30,000,000 below the highest job ID in the run.

- Job listings: use the JD text. Take the real title from the JD if it differs from the listing title.
- Before any scoring, check every JD and post for a college pedigree ask (scoring.md, hard filter 10).
- Posts: if one company or recruiter lists several openings, split them and treat each role on its own (fit-check.md, section 1). Extract role, company, location, contact email or DM route, years asked and requirements. Roundups of many companies, newsletters and unknown companies go to Leads with the reason.
- Salary: parse ranges, monthly or hourly figures and currencies. Convert to yearly in the user's currency and unit. Get today's rate with one web search per currency per run (for example "USD to INR today"), write it to Profile fx_rates with the date, and reuse it within the run. Use the midpoint of a range for the floor check. Mark converted values with "approx".

## 5. Filter and score

1. Apply hard filters in scoring.md order, ending with the fit check (fit-check.md). Read the whole text each time. Count each reason.
2. Score the rest with scoring.md and the Profile weights.
3. Keep jobs at or above threshold. Sort by score, highest first.
4. Skill check: do skill-check.md Steps 1 to 3 on every JD that passed the hard filters, including those below the threshold. Update the tab and pick up to 3 questions.

## 6. Gmail tracking

Do this **before the search** when the user started the run in a chat, so it is done even if a usage limit stops the run later. In a scheduled run the order does not matter.

Follow gmail-tracking.md, all four searches. The period is since `last_tracked_at`, or the last 60 days the first time. Update Applications, add rows for jobs marked Yes in the Applied column, and write `last_tracked_at`.

If Gmail is not connected, do only the Applied column, skip 7b, write "Gmail not connected" in Warnings, and say in the digest: "I cannot see your job emails yet. Connect Gmail to track replies."

## 7. Resumes: every match gets one, without being asked

This is part of every run, on every plan, scheduled or started in a chat. **A run is not finished while a match has no resume.** Never ask "Do you want a resume?", never wait for the user to ask, and never end a run with an offer to write them.

When the user started the run in a chat, first show a short list (score, job, company, link) and say: "Found <n> good matches. I am writing a resume for each one now, best first. You do not need to do anything." Then continue in the same reply. The list comes first so that nothing is lost if a usage limit stops the work.

1. **Save first.** Before writing any resume, write all matched jobs to the Jobs tab with Resume file = `Pending`, and the JD text to a Google Doc named `JD <job id>` in a `JDs` subfolder of the resume folder. Then nothing is lost if the session stops.
2. Work through every `Pending` row, highest score first, including rows left from earlier runs (up to 7 days old). One job at a time, following every step of resume.md. Do not reuse one resume with small edits.
3. After each resume, upload it and replace `Pending` with its download link straight away, before starting the next. In a chat, send the PDF there too.
4. Continue until none are left. Only stop early if the user themself asked for a limit (`resumes_per_run` is a number they chose); leave the rest `Pending`.
5. If a very long reply has to end before all are done, end with: "<n> resumes left. Type **continue**." Continue from the first `Pending` row.
6. **If PDFs cannot be made** (code cannot run in this chat), do not skip the resume. Write it as a Google Doc in the resume folder with the same content and order, put its link in the Resume cell, and say once: "I made these as Google Docs. For PDFs, open Settings, then Capabilities, and switch on code execution."

Older setups: `resumes_per_run` was set to 2 on the free plan by versions before 1.6.0, not by the user. If skill_version is below 1.6.0 and run_mode is manual and the value is 2, change it to `all` and say so in one line. Then set skill_version to 1.6.0.

## 7a. Catch up run

A scheduled catch up run ("finish pending resumes") exists because a session stops when the user's Claude usage limit is reached. It cannot wait inside the same session. In manual mode there is no scheduled catch up. **The next time the user says anything about the job hunt, in any chat, finish the `Pending` rows (up to 7 days old) by yourself, then do what they asked.** Say "First I am finishing <n> resumes from last time." They can also type "finish pending resumes". Step 1 is skipped. Each catch up run:
1. Reads the Jobs tab. If the latest Run Log row is missing for a run that should have happened in the last 6 hours, does the full run.
2. Otherwise finishes `Pending` rows as in step 7. If the JD Doc is missing, tries the scraper dataset or marks the row `JD missing`.
3. If nothing is pending, stops at once with one line, so it costs almost no usage.
Never makes a second resume for a row that has a link.

## 7b. Email Apply (only when Profile email_apply is yes)

For each matched post or JD that asks for a CV by email: follow references/email-apply.md to create the resume, the Gmail draft and the Email Apply row.

## 8. Write to the Sheet

- Jobs: one row per shown job (matched only). Leave the Applied column empty; it belongs to the user. Link column: the plain LinkedIn URL.
- Leads: one row per unscored lead.
- Skipped: one row per job in the right line of work that was dropped, with a plain reason (fit-check.md, section 6). Add the tab if it is missing.
- Run Log: one row with all counts, scraper statuses, credit used, warnings.
- Profile: update last_run_at.

## 9. Digest (the run's final message)

```
Job hunt, <date> <time>

Searched <n> | Already seen <n> | Filtered out <n> (location <n>, salary <n>, blocked <n>, cooling <n>, college <n>, experience or level <n>, other <n>) | Scored <n> | Matched <n>
Scrapers: jobs OK, backup not needed, posts OK | Apify credit: <x>% used
<warnings, if any>

Matches (threshold <t>)
1. <score> | <title from JD>, <company> | <location, mode> | posted <date><, likely repost> | salary <value or "not listed"> | Easy Apply yes/no
   Why: <one line from the breakdown>
   Apply: <link> | Download resume: <one click link>
   Resume verdict: <one line, honest about gaps>
   <"Also posted via <source>" if relevant>
   <"Recruiter: <email>" if found>

Worth a message (short posts that fit you)
1. <role>, <company> | <place> | asks <years> | <contact> | <why it suits them> | <link>
   Type "apply to lead 1" and I will write the resume and the message.

Skipped, closest 3 of <n>: <role, company: plain reason> (all are in the Skipped tab)

Applications update (checked <n> emails since <date>)
- <company>, <title>: <old status> to <new status> (<email subject>)
- Check manually: <emails that were unclear>

Email drafts ready: <n> (link mode: open the Email Apply tab, click Open draft, press Send in Gmail. Button mode: select the row and press Send)
- <score> | <role>, <company> | to <recipient> | <safety flag if any>

Follow ups drafted: <n>
- <company>, <role>: applied <date>, draft is in Gmail

Interviews: <company>, <role>, <date if given>: prep note <link>

Quick questions to improve your profile (answer here or in the Skill Check tab)
1. <question, with how many jobs asked, and the job it would unlock if any>
<at most 1 question from the waiting list in onboarding.md>
Profile coverage: <n> of <m> common skills answered (<x>%)
<"Updated after your answers: <jobs rescored or resumes rebuilt>" if any>

<n> other leads were not good enough to score. Say "show leads" to see them.
<scheduled runs only: "New version <x> is ready (you have <y>). Open a chat and type check for updates." when update-check.md says so>
```

If zero matches, keep the funnel and health lines, then say "No new matches this run" and the top reason jobs were filtered.

In a chat, after the digest: the update card, if update-check.md says `ask`.

## 9b. Learn from results

When a Jobs row leads to an Interview, Assessment or Next round, add "Shortlisted" to its Notes and add the resume to `best_resumes`. Compare shortlisted resumes with ones that got no reply and suggest a change only when there are at least 5 shortlists.

## 10. Weekly summary (last run on Sunday; in manual mode, the first run after 7 days without one)

Add to the digest: applications this week, replies, interviews, rejections, shortlist rate (shortlists divided by applications), and the same rate by score band (70s, 80s, 90s), role type and days between posting and applying. Say what the numbers suggest only when there are at least 10 applications. Add the skill gap lines from skill-check.md, Step 7.

## Failure handling

- A scraper fails: try the backup; report it.
- Both job scrapers fail: report clearly, still run Gmail tracking.
- Sheet unreachable: report in the digest and stop; do not lose results, list them in the message.
- Gmail unreachable: report, skip tracking, and note that cooling checks used the last known Applications data.
