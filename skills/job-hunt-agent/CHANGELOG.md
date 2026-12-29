# Changelog

All changes need the maintainer's approval before a new version is shared.

## 1.7.0 (2026-12-29)

- Checks for a new version once every 7 days. If there is one, a card asks: Update now, Remind me in 7 days, or Skip this version.
- New command "check for updates".
- New fit check before scoring. It reads the experience range (5+, 7+ or 10+ has no ceiling and is always looked at when the title fits; 5 to 8 is a closed range), the level behind the title and the real work, and drops jobs written for someone more junior.
- Posts where one company lists several openings are now split and checked role by role. Before, they were dropped as job lists.
- Post search covers other titles for the same level, and the plain role with the person's industries.
- Short posts that fit are shown under "Worth a message".
- New Skipped tab: every dropped job with a plain reason. The user can correct it, and the agent learns.

## 1.6.0 (2026-12-29)

- Setup now asks proper questions about the person and what counts as a good match: 4 short cards with the answers already filled in from the resume. The user sees a summary and approves it before the first search.
- The user chooses their own match score (70, 75, 80 or 90) and what matters most.
- Resumes for all matches are written by themselves on the free plan too. Before, only 2 were made and the rest waited for the user to ask.
- If a usage limit stops the work, the waiting resumes are finished first the next time the user comes back.
- If PDFs cannot be made, the resume comes as a Google Doc.
- Application tracking fixed. It searched for a few exact phrases and only the last 7 days, so most emails were missed. It now covers the common hiring systems, many more phrases and the last 60 days.
- Tracking now happens by itself whenever the user is in a job hunt chat, on every plan.
- New optional helper for the user's own Sheet: checks Gmail every 6 hours without Claude, also on the free plan. The Send button is in the same file (assets/job-hunt.gs, was email-apply.gs).
- New Applied column in the Jobs tab, for LinkedIn Easy Apply jobs that send no email.
- Gmail is now part of the first sign in.

## 1.5.0 (2026-12-29)

- Setup is now 3 steps: sign in, share a resume, check one short card. It was more than 25 questions.
- The package now brings its four sign ins with it. Job search opens as a pop up with the address and search tools already filled in; the user only confirms.
- The agent makes the Sheet, folder, settings and daily runs by itself.
- Gmail can be connected later. The other questions come one at a time after the first jobs.
- Now a plugin, added by typing its name in Claude. It can update itself.

## 1.4.0 (2026-12-26)

- The tracker Sheet is now created fresh in each user's own Google Drive. The skill no longer copies or links to a shared template.
- The optional Send button now needs a one time code paste. Opening the draft in Gmail works as before.

## 1.3.0 (2026-12-26)

- Works for free and paid Claude plans. Setup checks if daily runs are possible, asks if unsure, and guides the user to automatic or manual runs.
- Manual mode: the user types "run job hunt". Each run looks back to the last one, makes 2 resumes by default and keeps the rest waiting.
- README added, with a free and paid comparison.
- New command "check my plan" for people who change plan.
- Versions 1.1.2 and 1.2.0 were drafts and are not part of this one.

## 1.1.1 (2026-12-26)

- Skill questions use plain words, say where a claim came from, and are asked only once.

## 1.1.0 (2026-12-26)

- Skill check: the agent compares what real jobs ask for with what is on file, asks about skills it cannot see, and saves the answers. Works for any profession.
- Runs during onboarding (up to 12 questions) and in every run (up to 3).
- After a yes, recent jobs are rescored and resumes rebuilt. A no is never asked again.
- New Skill Check tab, and a Profile coverage number in each digest.

## 1.0.9 (2026-12-25)

- "Reputed institute" jobs are always kept. Only premier or elite institute asks are removed.

## 1.0.8 (2026-12-25)

- Jobs that ask for an elite college (Tier 1, IIT, IIM, ISB, BITS and similar) are removed completely for users who did not go to one. No score, no resume, no lead. The digest shows how many were removed.
- Onboarding asks about this. New Profile key elite_college.

## 1.0.7 (2026-12-25)

- Resume playbook added, learned from about 50 earlier tailored resumes and the corrections made to them.
- Every resume now starts with a table matching each JD requirement to proof, and one anchor that leads the page.
- Summary style follows the company: "Why I Am the Right Fit" for startups, "Professional Summary" for formal employers.
- Space goes to the job that matches the role, even an older one.
- The script now flags repeated opening words, repeated phrases, thin roles and tired phrases.
- New Profile key resume_lessons: a correction given once is remembered.
- Onboarding can learn from the user's earlier resume chats, with their permission.

## 1.0.6 (2026-12-25)

- Every matching job gets a resume by default. The old limit of 5 a run is now optional.
- Matches are saved as Pending first, so nothing is lost if a Claude usage limit stops the run.
- Catch up runs finish pending resumes automatically.

## 1.0.5 (2026-12-25)

- Resume format rebuilt on resumes that actually got calls: job title headline, matched competencies, keyword tag lines, fuller experience.
- JD keyword coverage check, with honest gaps shown separately.
- Onboarding records the winning pattern from shortlisted resumes.
- Shortlist rate tracked by score band, role type and speed of applying.

## 1.0.4 (2026-12-25)

- Onboarding opens with the time needed, what the user gets for it and what to keep ready.
- Onboarding asks for 5 best resumes (minimum 2), finds conflicts between them, and writes one sample resume for approval before going live.
- New Career Stories tab: what was done and how, not only the numbers. Every resume is built from it.
- Resume writing rebuilt: role type first, evidence matched to the JD, hiring manager review, one or two pages, fixed professional design, automatic fact checks (scripts/build_resume.py).
- One click resume download links.
- Follow up drafts after 7 days, interview prep notes, Sunday summary.
- Post search no longer filters by author, which was returning nothing.

## 1.0.3 (2026-12-24)

- Email Apply now has two ways to send: Open draft link (default, no setup) and the Send button (optional).
- New users get their tracker by copying a master template that already holds every tab and the Send button script, so nobody pastes code.
- Onboarding explains Google's "unverified app" screen honestly and keeps Open draft as the safe default.
- New Profile key email_apply_mode.

## 1.0.2 (2026-12-24)

- Email Apply: for hiring posts or JDs that ask for a CV by email and pass the threshold, the agent creates the tailored resume and a Gmail draft with it attached, with safety flags on the address.
- New Email Apply tab and an Apps Script Send button (assets/email-apply.gs). The user selects a row and presses Send; a pop-up shows recipient, subject and attachment before anything goes out; a row cannot be sent twice; sends are logged as Applied.
- "send drafts" chat command, only with per-draft confirmation, never in scheduled runs.
- Onboarding step for Email Apply setup.

## 1.0.1 (2026-12-23)

From the first calibration run.
- Posted date stored instead of "x ago" text; reposts flagged by older job ID.
- Remote search uses a separate "remote" keyword search; LinkedIn's remote URL filter was being ignored.
- Role family check before scoring (drops product marketing, product engineering, analyst and similar).
- Job type filter (full-time by default; gigs and part-time dropped unless wanted).
- Same role in several cities counts once.
- Industries to avoid follow the user's own definition.
- Better hiring post search: exact titles in quotes, author filter.
- New commands: block, unblock, block keyword, avoid industry.
- Dataset reads in pages of 25.

## 1.0.0 (2026-12-23)

First version.
- Onboarding with 25 question matrix, privacy notice, profile card, calibration, go live.
- Search via Apify: valig jobs scraper (main), curious_coder (backup), harvestapi post search.
- Seen list de-duplication over 90 days; same job from two sources shown twice.
- Transparent six part scoring with presets per role family, dealbreaker cap 65, threshold 70 to 100.
- Funnel counts, scraper health and Apify credit (warning at 80%) on every run.
- Unscored leads kept separately, shown on request.
- Salary conversion at the day's rate.
- Gmail read only tracking and reapply rules.
- Tailored PDF resumes from verified profile only, user set resume rules.
- Google Sheet storage, pause and resume.
