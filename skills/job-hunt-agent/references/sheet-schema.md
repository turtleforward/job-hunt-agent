# Sheet schema: "Job Hunt Tracker"

One Google Sheet per user, in their own Drive. Eight tabs. Row 1 is the header and is frozen.

## Profile

Columns: `Setting | Value | Notes`. One setting per row. Lists are separated by `;`.

| Setting | Meaning |
|---|---|
| onboarding_status | `not started`, `in progress`, `complete` |
| skill_version | Version that wrote this profile, e.g. 1.0.0 |
| name, email, phone, city | Basics |
| gmail_account | Personal Gmail used for tracking |
| role_family | product, sales, marketing, operations, engineering, or other (write it) |
| current_title, current_level | From resume |
| years_total, years_field | Numbers |
| industries | Industries worked in |
| skills | Skills and tools with evidence |
| linkedin | Profile link for the resume contact line |
| best_resumes | Sample resumes given at onboarding, and which got calls for what |
| winning_pattern | Structure shared by the resumes that got calls |
| voice_notes | How the user's best resume sounds |
| resume_lessons | Corrections the user has given on past resumes, one short line each. Read before every resume |
| proof_point_1 ... proof_point_n | One verified achievement per row, with company and number |
| responsibilities | Things the user has owned |
| work_history | Company, title, dates; one entry per row as work_1, work_2 ... |
| education | As the user wants it shown |
| elite_college | `no`, or the name of the elite institute they graduated from (IIT, IIM, ISB, BITS, Ivy League and so on). `no` drops every job that asks for one |
| certifications | List |
| limits | Things the user cannot honestly claim |
| dealbreakers | Hard nos (night shift, travel over X%, and so on) |
| target_titles | Up to 8 |
| seniority_min, seniority_max | Levels |
| industries_preferred, industries_avoid | Lists |
| locations | Countries and cities allowed |
| remote | `own country`, `global`, or `no` |
| onsite_ok | yes or no |
| relocation | `no`, or where |
| currency | e.g. INR |
| pay_unit | e.g. LPA, per year |
| current_pay, min_pay | Numbers in currency and unit. Empty min_pay means no pay filter |
| ask_local, ask_foreign | Expected ask |
| notice_period | e.g. 30 days |
| show_no_salary | yes or no |
| blocked_companies | List, including group companies |
| include_agencies | yes or no |
| blocked_keywords | Words that block a job if found in its title or company name |
| followup_days | Days without a reply before a follow up is drafted. Default 7, 0 turns it off |
| email_apply | yes or no. Default yes once Gmail is connected |
| email_apply_mode | `link` (default: user opens the draft and presses Send in Gmail) or `button` (Send button in the Sheet, needs a one time code paste and one Google permission) |
| email_rules | Optional writing rules for the intro email (tone, words to avoid) |
| job_types | Default `full-time`. Add `contract`, `part-time` or `freelance` only if the user wants them |
| threshold | 70 to 100 |
| weights | Six numbers that add to 100: must_have; domain; seniority; responsibilities; nice_to_have; location |
| lookback_hours | 24 to 72 |
| resumes_per_run | `all` (default on every plan), or a number only if the user asked for a limit |
| resume_pages | Longest allowed, default 2 |
| resume_rules | Free text rules from the user |
| reapply_rules | Default: same role 6 months; any shortlist or interview at company 6 months |
| run_mode | `auto` (scheduled tasks, paid plans) or `manual` (the user starts each run). Missing means auto |
| run_times, timezone | e.g. 11:00;21:00 and Asia/Kolkata |
| setup_cards | Which of the 4 setup cards are answered, e.g. `1;2;3;4`, or `declined` |
| later_questions | Waiting list questions already asked, with dates |
| paused | yes or no |
| credit_warn_pct | Default 80 |
| resume_folder_id | Drive folder for resume PDFs |
| last_run_at | ISO time of the last completed run |
| last_tracked_at | ISO time of the last Gmail check by Claude |
| tracking_mode | `sheet` when the Sheet helper checks Gmail by itself. Written by the helper |
| tracking_last_check | Time of the helper's last check. Written by the helper |
| update_checked_at | ISO time of the last check for a new version |
| update_latest | Newest version seen on GitHub |
| update_answer | Last answer on the update card: `now <time>`, `later <time>`, `skip <version>`, or empty |
| experience_rule | `skip` (default): drop jobs whose closed experience range is below the person. `show`: keep them with half marks for level |
| fit_lessons | Short general lines on what makes a job useful or useless to this person, learned from their feedback |
| fx_rates | Last rates used, e.g. USD=90.1;EUR=97.3 with date |

## Career Stories

`Company | Theme | Situation | What I did | What changed | Numbers | Source | Status`

- The source for every resume. One row per achievement, project or responsibility.
- Status: Confirmed (the user said or confirmed it) or From resume (taken from a resume they shared). Both may be used. Ask first: two resumes disagree; leave the disputed part out of every resume until the user answers. Rows marked Do not use are never used.

## Skill Check

`Skill | Asked by (jobs) | Example companies | Must or nice | Question | Answer | Status | Would unlock | First seen | Last seen`

- Asked by: number of different jobs in the last 30 days. Update it each run, do not add a second row for the same skill.
- Answer: the user can type here in plain words. Never overwrite it.
- Status: `Ask`, `Asked`, `Have`, `Have, needs detail`, `Partly`, `No`, `Later`.
- Would unlock: jobs just below the threshold that need this skill, as "Company, score, link". Clear entries older than 7 days.

## Jobs

`Job ID | Date shown | Title (from JD) | Company | Location | Work mode | Source | Link | Posted date | Score | Score breakdown | Salary (INR/yr) | Also posted via | Easy Apply | Recruiter email | Resume file | Notes | Applied`

- Job ID: LinkedIn job ID for listings, `post:<activity id>` for posts.
- Posted date: the date from the listing, plus "(likely repost, older job ID)" when flagged. Never store "x minutes ago" text.
- Salary column holds the converted yearly figure in the user's currency, whatever the header says.
- Applied: the user chooses Yes when they apply. Read it in every run; never fill it in.
- This tab is also the seen list. Rows older than 90 days are ignored for de-duplication.

## Applications

`Job ID | Company | Title | Date applied | Status | Last email date | Last email subject | Next step | Cooling until | Notes`

Status values: Applied, Assessment, Interview, Next round, Rejected, Offer, Check manually.

## Run Log

`Run time | Searched | Already seen | Out: location | Out: salary | Out: blocked | Out: cooling | Out: other | Scored | Matched | Resumes made | Jobs scraper | Backup scraper | Posts scraper | Apify credit used | Warnings`

## Email Apply

`Job ID | Date | Company | Role | Score | Recipient | Safety flag | Draft ID | Open draft | Resume link | Status | Sent at`

- One row per Gmail draft created for a hiring post with an email address.
- Open draft: a clickable link to the Gmail draft (=HYPERLINK(viewUrl, "Open draft")).
- Status: Draft ready, Sent, Draft missing. Sent is set by the Send button, by a confirmed "send drafts" in chat, or by the next run when it sees the email in Gmail Sent.
- Column order must not change; the script depends on it.

## Leads

`Date found | Post author | Role mentioned | Company | Link | Contact (email/DM) | Why not scored`

## Skipped

`Date | Role | Company | Place | Experience asked | Reason | Link | Source`

- Jobs in the right line of work that were dropped before scoring, so the user can see and correct the judgment. Older trackers do not have this tab: add it with this header the first time.
- Delete rows older than 30 days.
