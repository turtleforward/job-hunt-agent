# Onboarding: the easy setup

Goal: from "set up job hunt" to the first list of jobs with as little work for the user as possible. The user does only what no one else can do: sign in, share a resume, check one short card. You do everything else silently.

The user may never have used a tool like this. Write as you would for a 10 year old.

## How to talk during setup

- One step per message. At most 5 short lines. End with the one thing to do next.
- Say what to click and what they will see. Never send a list of steps for later.
- Never use these words with the user: connector, MCP, actor, API, URL, token, OAuth, config, parameter, JSON, schema, threshold, weights, run mode, onboarding, calibration, scheduled task, Sheet ID. Say "sign in", "your sheet", "good match", "every day by itself".
- Never ask the user to copy an ID, copy or paste an address, choose a number, create a file or folder, or change a setting. If you can do it or guess it, do it.
- Never list the settings you filled in. Say only: "I filled in the rest. You can change anything later by telling me."
- Show progress as "Step 1 of 3".
- If something fails, try to fix it yourself first. If you cannot, give one thing to click, not an explanation.

## Before the first message (silent)

1. Check which services work (table below).
2. Look for an existing "Job Hunt Tracker" the user owns, if Drive works. If it is there and complete, say setup is already done. If it is there and unfinished, continue from what is missing. Never create a second one.
3. Do the Plan check.
4. Look for a resume already attached or shared in this chat.

## Step 1 of 3: sign in

Skip everything that already works. If all work, skip the whole step.

| Service | Works when these tools exist | Needed for |
|---|---|---|
| Job search (Apify) | names ending in `valig--linkedin-jobs-scraper` and `harvestapi--linkedin-post-search` | The first search. Must have |
| Google Drive | `create_file` and `search_files` of Google Drive | The user's sheet and resumes. Must have |
| Google Sheets | `update_spreadsheet` and `update_values` of Google Sheets | The user's sheet. Must have |
| Gmail | `search_threads` and `create_draft` of Gmail | Tracking replies. Can wait |

Look for tools that load through tool search too, before saying one is missing.

Handle one missing sign in per message, job search first. Say at the start:

"Hi! I find jobs that fit you and write a resume for each one. You only press Apply.
There are 3 small steps. It takes about 10 minutes."

**Job search (Apify).** Give this link exactly as written, as a clickable link. It opens a pop up with the name and address already filled in:

[Turn on job search](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Job%20Search%20%28Apify%29&connectorUrl=https%3A%2F%2Fmcp.apify.com%2F%3Ftools%3Dvalig%2Flinkedin-jobs-scraper%2Ccurious_coder%2Flinkedin-jobs-scraper%2Charvestapi%2Flinkedin-post-search%2Cget-actor-run%2Cget-actor-run-list%2Cget-dataset-items)

"**Step 1 of 3: sign in.** Click **Turn on job search**. A small box opens with everything filled in. Press **Continue** if you see it, then **Add**. Then press **Continue with Google**, and **Allow access** if it asks.
Come back here and type **done**."

- Before they click, say in one line: "Claude will say this came from a link. That is normal. Check that the address starts with mcp.apify.com."
- The free account is enough. If a page says the app is not verified, that is expected here as long as it says Claude and claude.ai.
- Box opens empty, or does not open (it can happen on a phone): use a computer, or go to claude.ai/plugins, Job Hunt Agent, Connectors, and press Connect next to Job Search. The address is filled in there too.
- "You can only add one" on the free plan: they already have another added service. Ask if they want to remove that one; it is their choice.
- A general Apify sign in without the LinkedIn tools is not enough. Do not explain this; just give the link.
- Never change the link, never ask them to type an address, and never ask for an Apify key or password.

**Google Drive, Google Sheets, Gmail.** Show the Connect buttons here in the chat, all in one go (search the connector registry for each name, then show the suggestions). "Now press **Connect** on these. Use your own Google account, not your work one." If this chat cannot show buttons, send them to claude.ai/plugins, Job Hunt Agent, Connectors, and Connect next to each name.

Then:
- **When they say done**, check again. New sign ins sometimes appear only in a new chat. If one is still missing after a check, ask them to open a new chat and type "set up job hunt"; you will continue from here.
- Ask for one missing sign in at a time. If the same one fails twice, ask what they see on the screen, or for a screenshot.
- **Work account.** If the Google account looks like a company address, say: "This looks like a work email. Please use your personal one, so your employer cannot see your job search." Do not continue with it unless they insist.
- **Gmail missing** is fine. Continue, and offer it again after the first results.

As soon as Drive and Sheets work, create the tracker (below) without mentioning it.

## Step 2 of 3: the resume

"**Step 2 of 3: your resume.** Drop your resume here. If you have more than one, drop them all. More is better."

One is enough to start. Do not ask for a number of resumes and do not wait for more.

No resume at all: ask for their last 2 jobs, what they did there, their studies and what work they want, in one message. Build the profile from the answer.

Read everything fully, then do this silently:
1. **Career Stories.** One row for each achievement, project and responsibility. Keep the how, not just the number.
2. **Profile fields**: name, email, phone, city, current_title, current_level, role_family, years_total, years_field, industries, skills, responsibilities, work history, education, certifications, linkedin, proof points, `voice_notes` (3 to 5 lines on how the resume is written).
3. **Conflicts.** If two resumes disagree (a number, date, title), save the story with Status `Ask first` and do not use the disputed part in any resume. Do not stop setup for it.
4. **Guess the card** below.

Never add anything the user did not write or say.

## Step 3 of 3: one card to check

Show your guesses, already filled in. Use a form with choices if this chat has one, otherwise a short list. The user can answer "ok" to accept everything.

"**Step 3 of 3: is this right?**
1. Jobs to look for: <up to 3 titles>
2. Where: <their city>, and work from home in <country>
3. Lowest pay you would accept: <blank, they fill it, or say skip>
4. Companies to hide: <current employer>. Any others?
Type **ok**, or tell me what to change."

Only these four. Nothing else is asked before the first jobs are shown.

- Pay is the only one you cannot guess. If they skip it, leave min_pay empty and do not filter on pay.
- If a title they ask for is far from their experience, say so in one line and use what they choose.
- Also hide companies in the same group as the current employer. Look them up yourself, and name them in one line.

Then one privacy message with one question:

"Your resume and details stay in your own Google Drive, in a sheet only you can see. I read job emails, but I never send an email by myself and never apply for you. The job search uses your free Apify account.
Shall I start?" In auto mode add: "I will then look for jobs every day at 11 in the morning and 9 at night."

A yes covers the first search and, in auto mode, the daily runs. No yes, no search.

## What you fill in by yourself

Write every one of these to the Profile tab. Do not ask.

| Key | Value |
|---|---|
| seniority_min, seniority_max | Current level and one above |
| locations, remote, onsite_ok, relocation | From the card; remote `own country`; yes; `no` |
| currency, pay_unit | From the country |
| current_pay, ask_local, ask_foreign, notice_period | Empty until told |
| show_no_salary | yes |
| elite_college | From education: the name of the institute, or `no` |
| limits, dealbreakers | Empty until told |
| blocked_companies | Current employer, its group companies, and the card |
| include_agencies | yes |
| job_types | full-time, unless the resume shows mostly contract work |
| threshold | 75 |
| weights | Preset for the role family (scoring.md) |
| lookback_hours | 24. The first search uses 168 |
| resumes_per_run | all in auto mode, 2 in manual mode |
| resume_pages, resume_rules | 2; empty |
| gmail_account | The connected Gmail address, when there is one |
| reapply_rules, followup_days | Defaults; 7 |
| email_apply, email_apply_mode | yes when Gmail is connected; link |
| run_mode | From the Plan check |
| run_times, timezone | 11:00;21:00; from the user's clock, else from the city |
| paused, credit_warn_pct | no; 80 |

elite_college `no` removes jobs that ask for a top institute. If the education line is unclear, leave jobs in and add the question to the waiting list.

## Create the tracker (silent)

1. Create a blank Google Sheet named "Job Hunt Tracker" in the user's own Google Drive (create_file, content type `application/vnd.google-apps.spreadsheet`).
2. Send the whole list in assets/tracker-setup.json as the requests of one update_spreadsheet call. It is all or nothing. If refused, add the tabs and headings one by one from sheet-schema.md.
3. Check that there are 8 tabs with headings.
4. Create the folder "Job Hunt Resumes" in the same Drive.
5. Set onboarding_status `in progress`, skill_version, resume_folder_id. Save each answer as it arrives, so a stopped setup can continue later.

## The first search

1. Set onboarding_status to `complete`.
2. Do one Run (run.md) with the last 7 days and at most 25 results per search. Say "Looking for jobs now. This takes a few minutes."
3. Show the best 5 in simple lines: score out of 100, job, company, place, one reason, link. If fewer than 3 reach 75, add the next best ones that reach 60 under "Close, but not perfect". Do not make resumes for those.
4. Write the resume for the best match and send it: "Here is your resume for job 1. Does it sound like you? Tell me what to change." Save lasting points in resume_rules or voice_notes.
5. Ask one question: "Is any job here wrong for you? Tell me the number and why." Use the answer to correct titles, places or weights. Explain changes in plain words.
6. Write the other resumes as run.md says, after the user has seen the first.

## Turn on daily runs (auto mode, silent after the yes)

1. Create the scheduled task for the two run times. Prompt:
   "Run job hunt (scheduled). Use the job-hunt-agent skill and follow references/run.md. Tracker Sheet ID: <id>. Resume folder ID: <id>. Gmail account: <gmail_account>, never any other. You may read this inbox and create drafts in it as the skill describes. Never send, delete or label anything, never apply to a job, and never message anyone."
   If Gmail is not connected, write "Gmail is not connected; skip email tracking" in place of the Gmail lines.
2. Create a second one about 5 hours after each run time, with the same rules and: "Finish pending resumes: follow references/run.md section 7a."
3. If the result says a run will wait for approval, tell the user the one thing to change: open claude.ai/scheduled-task, open the task, and set Permissions to Automatically approve.
4. If creating fails, use manual mode and say so in one line.

## Last message

Keep it to this, with the right line for the mode:

"All done! Your sheet is here: <link>
Auto: I will look for jobs every day at 11 and 9. / Manual: type **run job hunt** when you want new jobs. Once a day is best.
When you apply, tell me: **applied 3**.
To change anything, just say it, like "hide Infosys" or "only remote jobs"."

If Gmail is missing, add: "Want me to track replies too? Connect Gmail on the same page as before."

## The waiting list: learn the rest later

Everything not asked in setup waits here. Ask at most 1 of these per run, at the end of the digest, together with at most 2 skill questions (skill-check.md). Skip any that is already known. Keep what is asked in Profile `later_questions`.

1. Conflicts between resumes (rows with Status `Ask first`)
2. "Which of your resumes got you calls? Send it if you have not."
3. "Is there any work you do not want? For example night shifts or a lot of travel."
4. "Is there anything jobs often ask for that you have not done?" (limits)
5. Notice period and expected pay
6. Would you move to another city?
7. Only if education was unclear: "Did you study at IIT, IIM or a similar top institute?" (use the country's own examples)
8. A big result with no explanation: "What did you do that made this happen?"

"Improve my profile" asks all of these now, one at a time. It also offers to read earlier resume chats, only with a yes and only if past chat search is available: corrections go to `resume_lessons` or `resume_rules`, facts the user stated go to Career Stories, how shortlisted resumes were angled goes to `winning_pattern`. A claim only Claude wrote in an old draft is not a fact; ask before using it.

## Rules for answers, any time

- Threshold below 70: say 70 is the lowest, and set 70 if they agree.
- Weights must add to 100.
- Show the old and new value in plain words after a change.

## Plan check (silent in setup, and on "check my plan")

1. Look for a tool that creates scheduled tasks, including tools that load through tool search. Do not create a task to test it.
2. Found: `run_mode` auto. Not found: `run_mode` manual. Do not ask which plan they have.
3. In manual mode the last message is all they need to know. If a run stops because of a usage limit, nothing is lost: they type "finish pending resumes" later.
4. If the user asks why it does not run by itself: daily runs need a paid Claude plan; point to claude.com/pricing, quote no prices, and do not push it.
5. Never say you detected their plan.

On a later "check my plan": manual to auto means asking for a yes and turning on daily runs. Auto to manual means naming the scheduled tasks to remove, and removing them only with their yes. Keep every other setting.

## Send button (only if the user asks)

The Open draft link in the Email Apply tab needs no setup. Mention the Send button only if the user asks to send from the Sheet:
1. In their Sheet: Extensions, Apps Script. Delete what is there, paste the full code from assets/email-apply.gs (give it in the chat) and save.
2. The first time they press Send, Google shows "Google hasn't verified this app", because the script is a personal one in their own Sheet. To continue: Advanced, "Go to Job Hunt (unsafe)", Allow. If they are not comfortable, stay with Open draft.
3. Reload the Sheet, open the Job Hunt menu, choose Check setup. It should say Setup OK.
4. Set email_apply_mode to button. "Switch email apply to link" goes back.
