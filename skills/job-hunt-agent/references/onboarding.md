# Onboarding: the easy setup

Goal: from "set up job hunt" to the first list of jobs with as little work for the user as possible. The user does only what no one else can do: sign in, share a resume, answer 4 short cards. You do everything else silently.

The user may never have used a tool like this. Write as you would for a 10 year old.

## How to talk during setup

- One step per message. At most 5 short lines. End with the one thing to do next.
- Say what to click and what they will see. Never send a list of steps for later.
- Never use these words with the user: connector, MCP, actor, API, URL, token, OAuth, config, parameter, JSON, schema, threshold, weights, run mode, onboarding, calibration, scheduled task, Sheet ID. Say "sign in", "your sheet", "good match", "every day by itself".
- Never ask the user to copy an ID, copy or paste an address, work out a number, create a file or folder, or change a setting. If you can do it or guess it, do it.
- The 4 cards in Step 3 are the only settings you talk about. For the others say only: "You can change anything later by telling me."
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
| Gmail | `search_threads` and `create_draft` of Gmail | Tracking applications and replies. Ask for it together with the others |

Look for tools that load through tool search too, before saying one is missing.

Handle one missing sign in per message, job search first. Say at the start:

"Hi! I find jobs that fit you and write a resume for each one. You only press Apply.
There are 3 small steps. It takes about 15 minutes."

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
- **Gmail missing:** ask once more, with the reason: "With Gmail I can see by myself which jobs you applied for, and who replied. I only read job emails." If they still say no, continue. Without it nothing is tracked by itself, so say that plainly and ask again after the first results.
- **Right inbox:** ask "Is <address> the email you use to apply for jobs?" If they use another one, ask them to connect that one. This is the most common reason that nothing is tracked.

As soon as Drive and Sheets work, create the tracker (below) without mentioning it.

## Step 2 of 3: the resume

"**Step 2 of 3: your resume.** Drop your resume here. If you have more than one, drop them all. More is better."

One is enough to start. Do not ask for a number of resumes and do not wait for more.

No resume at all: ask for their last 2 jobs, what they did there, their studies and what work they want, in one message. Build the profile from the answer.

Read everything fully, then do this silently:
1. **Career Stories.** One row for each achievement, project and responsibility. Keep the how, not just the number.
2. **Profile fields**: name, email, phone, city, current_title, current_level, role_family, years_total, years_field, industries, skills, responsibilities, work history, education, certifications, linkedin, proof points, `voice_notes` (3 to 5 lines on how the resume is written).
3. **Conflicts.** If two resumes disagree (a number, date, title), save the story with Status `Ask first` and do not use the disputed part in any resume. Do not stop setup for it.
4. **Fill in your guesses** for the 4 cards below.

Never add anything the user did not write or say.

## Step 3 of 3: the questions

Say: "**Step 3 of 3: a few questions.** 4 short cards, about 3 minutes. I filled in what I found in your resume. Tap to change, or type **ok** if a card is right. You can skip any question."

**Always ask all 4 cards, one card per message, and wait for the answer to each.** Never skip a card, never merge them, and never replace one with your own guesses. This holds on every plan. The user must see and approve what the agent believes about them and what counts as a match.

- Use a form with tap choices if this chat has one (up to 4 questions per form). Otherwise number the questions, with the choices as a, b, c, so the user can answer "1a 2c 3 ok".
- Every question shows your guess, marked (from your resume) or (suggested).
- "ok" accepts the card. "Skip" keeps the guess, or leaves it empty where there is none.
- Save each card to the sheet as soon as it is answered, and note it in `setup_cards` (for example `1;2`). If setup stops, continue with the next card.
- If the user says they are in a hurry, still show cards 2 and 4. Put 1 and 3 on the waiting list.

### Card 1 of 4: about you

First 4 or 5 lines under "This is what I understood": current job and years, main skills, 3 best results with their numbers, education.
1. Is this right? What should I correct?
2. What have you done that is not in your resume? For example a project, a tool, a team you led. (Ask one follow up if the answer has a result but not how it was done.)
3. Is there something jobs in your field often ask for that you have not done? I will never claim it for you.
4. Which of your resumes got you interview calls? (Only with 2 or more resumes. With one: "Has this resume got you calls?")

Saves to: profile fields, Career Stories, `limits`, `best_resumes`. Ask about a number that differs between two resumes here too, in place of question 4.

### Card 2 of 4: the job you want

1. Which jobs should I look for? <up to 4 guessed titles, choose several, or add your own>
2. Which level? Same as now / One step up / Both (suggested)
3. Where, and how? <their city> / Other cities / Work from home / I can move. Choose several.
4. What kind of work? Full-time (suggested) / Contract / Part-time / Freelance. Choose several.

Saves to: `target_titles`, `seniority_min`, `seniority_max`, `locations`, `remote`, `onsite_ok`, `relocation`, `job_types`. If a title is far from their experience, say so in one line and use what they choose.

### Card 3 of 4: pay and things to avoid

1. Lowest yearly pay you would accept? And what would you like to get?
2. How soon can you join? Now / 15 days / 30 days / 60 days / 90 days
3. Companies or industries to hide? <current employer> is already hidden.
4. Anything you do not want? Night shifts / A lot of travel / Jobs through agencies / Jobs that do not show pay. Choose several, or none.

Saves to: `min_pay`, `ask_local`, `ask_foreign`, `notice_period`, `blocked_companies`, `industries_avoid`, `dealbreakers`, `include_agencies`, `show_no_salary`. Hide companies in the same group as the current employer too. Look them up yourself and name them in one line. No pay given: leave `min_pay` empty and do not filter on pay.

### Card 4 of 4: what is a good match for you

Say first: "I give every job a score out of 100. It shows how well the job fits you."
1. How close should a job be before I show it?
   - 70: more jobs, some gaps
   - 75: a good balance (suggested)
   - 80: fewer jobs, closer fit
   - 90: only near perfect jobs, some days none
2. What matters most to you? Choose up to 2, or "all the same" (suggested).
   - My skills match what they ask
   - Same industry as mine
   - The right level
   - The daily work is what I do now
   - The place
3. Did you study at <2 or 3 top institutes of their country> or a similar one? If not, I will hide jobs that accept only those. (Only when the education line does not already answer it.)

Saves to: `threshold`, `weights`, `elite_college`.

Weights from question 2: start with the preset for the role family (scoring.md). One choice: add 10 to that part. Two choices: add 5 to each. Take the 10 from the largest part that was not chosen. Check that the total is 100. "All the same" keeps the preset.
Parts: skills = must haves, industry = domain, level = role and seniority, daily work = responsibilities, place = location.

### Show the result and start

"**This is what I will look for**
Jobs: <titles>, <level>
Where: <places>
Pay: from <min>, or not set
Hidden: <companies, industries, things to avoid>
Good match: <threshold> or more out of 100. Most important: <choice>
For every good match I write a resume by myself.

Your resume and details stay in your own Google Drive, in a sheet only you can see. I read job emails, but I never send an email by myself and never apply for you. The job search uses your free Apify account.
**Shall I start?**"

In auto mode add: "I will then look for jobs every day at 11 in the morning and 9 at night."

A yes covers the first search, the resumes for all matches and, in auto mode, the daily runs. No yes, no search. If they change something, update it and show only the changed line.

## What you fill in by yourself

These are not asked. Write every one to the Profile tab. A card answer always wins over a value here.

| Key | Value |
|---|---|
| currency, pay_unit | From the country |
| current_pay | Empty until told |
| Any card question that was skipped | The suggested choice. With no suggestion, empty |
| lookback_hours | 24. The first search uses 168 |
| resumes_per_run | all, on every plan |
| resume_pages, resume_rules | 2; empty |
| gmail_account | The connected Gmail address, when there is one |
| reapply_rules, followup_days | Defaults; 7 |
| email_apply, email_apply_mode | yes when Gmail is connected; link |
| run_mode | From the Plan check |
| run_times, timezone | 11:00;21:00; from the user's clock, else from the city |
| paused, credit_warn_pct | no; 80 |

elite_college `no` removes jobs that ask for a top institute. If it was skipped and the education line is unclear, leave those jobs in.

## Create the tracker (silent)

1. Create a blank Google Sheet named "Job Hunt Tracker" in the user's own Google Drive (create_file, content type `application/vnd.google-apps.spreadsheet`).
2. Send the whole list in assets/tracker-setup.json as the requests of one update_spreadsheet call. It is all or nothing. If refused, add the tabs and headings one by one from sheet-schema.md.
3. Check that there are 9 tabs with headings.
4. Create the folder "Job Hunt Resumes" in the same Drive.
5. Set onboarding_status `in progress`, skill_version, resume_folder_id. Save each answer as it arrives, so a stopped setup can continue later.

## The first search

1. Set onboarding_status to `complete`.
2. Do one Run (run.md) with the last 7 days and at most 25 results per search. Say "Looking for jobs now. This takes a few minutes."
3. If Gmail is connected, look back 60 days for applications they already made (gmail-tracking.md) and say how many you found: "I also found <n> jobs you applied for before."
   Then show the best 5 in simple lines: score out of 100, job, company, place, one reason, link. If fewer than 3 reach the user's own match score, add the next best ones that reach 60 under "Close, but not perfect". Do not make resumes for those.
4. Straight after the list, in the same reply, write the resume for every match, best first (run.md, section 7). Do not stop after the first one and do not ask if they want them. Send each PDF in the chat as it is ready.
5. At the end ask two things: "Do the resumes sound like you? Tell me what to change." and "Is any job here wrong for you? Tell me the number and why." Save lasting points in resume_rules or voice_notes, and use the answers to correct titles, places or weights. Offer to redo the resumes only if the correction affects them.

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
Auto: I will look for jobs every day at 11 and 9. / Manual: type **run job hunt** when you want new jobs. Once a day is best. I find the jobs and write the resumes in one go.
When you apply, tell me: **applied 3**.
To change anything, just say it, like "hide Infosys" or "only remote jobs"."

If Gmail is missing, add: "I cannot track your applications yet. Connect Gmail on the same page as before, and I will."

In manual mode with Gmail connected, add: "I check your job emails every time you come here. Want it to happen by itself, even when Claude is closed? It is free and takes about 3 minutes, once. Type **track for me**."

## The waiting list: learn the rest later

What was skipped in the 4 cards waits here, with a few extra questions. Ask at most 1 of these per run, at the end of the digest, together with at most 2 skill questions (skill-check.md). Skip any that is already known. Keep what is asked in Profile `later_questions`.

1. Conflicts between resumes (rows with Status `Ask first`)
2. Any card question that was skipped, most useful first: things they have not done, lowest pay, things to avoid, resumes that got calls
3. "Which industries do you like most?" (`industries_preferred`)
4. A big result with no explanation: "What did you do that made this happen?"

"Improve my profile" shows the 4 cards again with the current answers, then asks the rest one at a time.

**Users who were set up before version 1.6.0** (no `setup_cards` in the Profile): do not repeat the setup. On their next run in a chat, say once: "I have 4 short cards to set your match rules better. Want to do them now? 3 minutes." Prefill them with what is on file. If they say no, write `setup_cards` as `declined` and do not ask again.

"Improve my profile" also offers to read earlier resume chats, only with a yes and only if past chat search is available: corrections go to `resume_lessons` or `resume_rules`, facts the user stated go to Career Stories, how shortlisted resumes were angled goes to `winning_pattern`. A claim only Claude wrote in an old draft is not a fact; ask before using it.

## Rules for answers, any time

- Threshold below 70: say 70 is the lowest, and set 70 if they agree.
- Weights must add to 100.
- Show the old and new value in plain words after a change.

## Plan check (silent in setup, and on "check my plan")

1. Look for a tool that creates scheduled tasks, including tools that load through tool search. Do not create a task to test it.
2. Found: `run_mode` auto. Not found: `run_mode` manual. Do not ask which plan they have.
3. In manual mode the last message is all they need to know. If a run stops because of a usage limit, nothing is lost: the next message about the job hunt finishes the waiting resumes first (run.md, section 7a).
4. If the user asks why it does not run by itself: daily runs need a paid Claude plan; point to claude.com/pricing, quote no prices, and do not push it.
5. Never say you detected their plan.

On a later "check my plan": manual to auto means asking for a yes and turning on daily runs. Auto to manual means naming the scheduled tasks to remove, and removing them only with their yes. Keep every other setting.

## Send button (only if the user asks)

The Open draft link in the Email Apply tab needs no setup. Mention the Send button only if the user asks to send from the Sheet:
1. If they already turned on automatic tracking (gmail-tracking.md), the code is there. Go to step 3. Otherwise do steps 1 to 4 there first.
2. If they are not comfortable with the Google permission, stay with Open draft.
3. Reload the Sheet, open the Job Hunt menu, choose Check setup. It should say Setup OK.
4. Set email_apply_mode to button. "Switch email apply to link" goes back.
