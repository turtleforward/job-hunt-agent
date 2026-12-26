# Job Hunt Agent

![Job Hunt Agent by turtleforward. A turtle draws a briefcase with its line. Finds fresh jobs, scores them and writes your resume. You press Apply.](banner.png)

Created and maintained by **[TurtleForward](https://github.com/turtleforward)**. Small steps. FORWARD 100.

**[Download the latest version](https://github.com/turtleforward/job-hunt-agent/releases/latest)**

A personal job finder for Claude. It learns who you are, finds fresh LinkedIn jobs and hiring posts, scores each one against your real experience, writes a tailored PDF resume for good matches, and tracks your applications in a Google Sheet. It works for any profession.

You always apply yourself. The agent never applies, never sends an email and never messages anyone. It can only prepare Gmail drafts for you to check.

## Free or paid Claude plan?

It works on both. What changes is how it runs.

| | Free plan | Paid plan |
|---|---|---|
| Finding and scoring jobs | Yes | Yes |
| Tailored resumes | Yes, 2 per run to start with | Yes, for every match |
| Application tracking and drafts | Yes | Yes |
| How it runs | You open Claude and type "run job hunt" | By itself, twice a day |
| Finishing resumes when the usage limit is reached | You type "finish pending resumes" later | By itself |
| Setup | Best done in 3 short sittings | One sitting, about 20 minutes |

Good to know on the free plan:
- Usage is limited every few hours and every week. If a run stops halfway, nothing is lost. Continue when your limit resets.
- You can add only one custom connector, and Apify needs it. If you already use that place for something else, you have to choose.
- Plans and limits change. Check claude.com/pricing.

You do not have to know which one applies to you. The agent checks during setup and guides you. If you change plan later, say "check my plan".

## What you need

1. A Claude account with code execution turned on.
2. Your personal Gmail, Google Drive and Google Sheets connected to Claude.
3. A free Apify account (apify.com). It does the job search. The free monthly credit is normally enough.
4. Your 5 best resumes (2 is the minimum), your current and expected pay, and a list of companies to avoid.

## Install

1. On the [Releases page](https://github.com/turtleforward/job-hunt-agent/releases/latest), open **Assets** and download `job-hunt-agent.zip`. Do not unzip it. Do not use "Source code"; that is not the skill.
2. In Claude, open Settings, Capabilities and turn on code execution (it may be called "Create and edit files").
3. Open **Plugins** in the sidebar, click **Add**, then **Upload plugin**, and choose the zip. If you see **Customize** in place of Plugins: Customize, Skills, +, Create skill, Upload a skill.
4. Make sure the skill is switched on.
5. Start a new chat and type: **set up job hunt**

You can stop the setup any time and continue later.

To update, download the newest zip and upload it the same way. Your Sheet, profile and settings stay as they are.

## Things you can say

| Say | What happens |
|---|---|
| `run job hunt` | Searches now |
| `finish pending resumes` | Writes resumes still waiting |
| `resume for job 4` | Writes one resume |
| `applied 3` | Marks job 3 as applied |
| `block <company>` | Never shows that company again |
| `update my profile` | Changes your details or settings |
| `why did job 3 score 72` | Explains the score |
| `check my plan` | Switches between automatic and manual runs |
| `pause job hunt` | Stops until you say resume job hunt |

## Your data

Your tracker and resumes are saved only in your own Google Drive: one Sheet called "Job Hunt Tracker" and one folder of resumes. The Sheet is created fresh in your Drive and is private to you. Claude reads your details to do the work, and Apify receives your search words. Your LinkedIn login is never used. To remove everything, delete the Sheet and the folder, delete any scheduled tasks, and disconnect the connectors.

## Limits to know

- Scores are a guide, not a promise of a call.
- It cannot see if a LinkedIn job has already closed.
- LinkedIn Easy Apply often sends no email, so tell the agent when you use it ("applied 3").

## Is this the original?

Only versions published on this page by **turtleforward** are official. A copy from anywhere else may have been changed.

- Download only from the [Releases page](https://github.com/turtleforward/job-hunt-agent/releases).
- Published files are locked and cannot be replaced later. Every change is a new version.
- If you use the GitHub command line, you can check a file:

```
gh release verify v1.4.0 -R turtleforward/job-hunt-agent
gh release verify-asset v1.4.0 job-hunt-agent.zip -R turtleforward/job-hunt-agent
```

## Suggestions and problems

Open an [issue](https://github.com/turtleforward/job-hunt-agent/issues). Please do not post your resume, email, phone number or Sheet link there; issues are public.

## Licence

Free for personal use. You may not change it, sell it or publish it elsewhere without written permission. See [LICENSE](LICENSE).

Not connected with or approved by LinkedIn, Google, Apify or Anthropic. Follow the terms of the services you use.
