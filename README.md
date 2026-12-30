# Job Hunt Agent

![Job Hunt Agent by turtleforward. A turtle draws a briefcase with its line. Finds fresh jobs, scores them and writes your resume. You press Apply.](banner.png)

Created and maintained by **[TurtleForward](https://github.com/turtleforward)**. Small steps. FORWARD 100.

**A free job finder that runs inside Claude.** It finds new LinkedIn jobs that fit you, gives each one a score, and writes a resume for the good ones. **You press Apply.** It works for any kind of job.

**[What it does](#what-it-does)** | **[Sample results](#sample-results)** | **[Add it to Claude](#add-it-to-claude-3-steps-about-15-minutes)** | **[Things you can say](#things-you-can-say)** | **[Release notes](RELEASE_NOTES.md)** | **[Your data](#privacy-your-data)**

## What it does

1. **Learns about you.** It reads your resume and asks a few short questions: the job you want, where, your lowest pay, what to avoid, and how close a match should be.
2. **Finds new jobs.** It looks at fresh LinkedIn jobs and hiring posts. It removes repeats, companies you hide and jobs below your pay.
3. **Scores each job out of 100.** You see why it got that score and what you are missing.
4. **Writes a resume for every good match.** A PDF made for that one job, using only what you have really done. You do not need to ask for it.
5. **Keeps track.** All jobs, resumes and replies go in one sheet in your own Google Drive. It reads your job emails to see where you applied and who replied: interview, next round or rejection.

You check the resume, open the job and apply yourself.

## Sample results

Asha is not a real person, and the companies and numbers are made up. The pictures are a simple view of what you get in the chat and in your sheet.

**1. Jobs that fit, with a clear score**

![Sample list of three jobs with scores 91, 84 and 78, the reason for each score, what is missing, and a resume for each one.](examples/sample-jobs.png)

**2. A resume written for that job**

This one was made with the same resume builder the agent uses. [Open the sample PDF](examples/sample-resume.pdf).

<img src="examples/sample-resume.png" alt="Sample one page resume for a Senior Accountant job, with a summary, matching skills, experience, tools and education." width="560">

**3. Everything in one sheet**

![Sample tracker with five jobs, their scores, resume links and status: Applied, To apply, Interview and Rejected.](examples/sample-tracker.png)

## Add it to Claude: 3 steps, about 15 minutes

Use a computer. You need a [Claude](https://claude.ai) account (free is fine), your own Google account and your resume.

![Step 1, add it: type the name and press Add. Step 2, job search: a box opens already filled in, press Add. Step 3, say hello: type set up job hunt in a new chat and drop your resume.](steps.png)

### Step 1: Add it

1. Open **[claude.ai/plugins](https://claude.ai/plugins)**.
2. Press **Add**, then **Add marketplace**.
3. Copy this, paste it in the box and press the button to add it:

   ```
   turtleforward/job-hunt-agent
   ```

4. Find **Job Hunt Agent** and press **Add**.

### Step 2: Turn on job search

**[Click here to turn on job search](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Job%20Search%20%28Apify%29&connectorUrl=https%3A%2F%2Fmcp.apify.com%2F%3Ftools%3Dvalig%2Flinkedin-jobs-scraper%2Ccurious_coder%2Flinkedin-jobs-scraper%2Charvestapi%2Flinkedin-post-search%2Cget-actor-run%2Cget-actor-run-list%2Cget-dataset-items)**

A small box opens. Everything is already filled in.

1. Press **Continue** if you see it, then **Add**.
2. Press **Continue with Google** and choose your own account, not your work one.
3. If it asks, press **Allow access**.

Claude will tell you that this came from a link. That is normal. The address must start with `mcp.apify.com`. This makes your free job search account.

### Step 3: Say hello

1. Open a **new chat** in Claude.
2. Type **set up job hunt** and press Enter.
3. Press **Connect** on the Google buttons it shows you: Drive, Sheets and Gmail. For Gmail, use the email you apply for jobs with.
4. Drop your resume when it asks.
5. Answer 4 short cards: about you, the job you want, pay and things to avoid, and what is a good match for you. Most answers are already filled in from your resume.

That is all. It makes your sheet, finds your first jobs and writes a resume for each good match by itself.

### Stuck?

| What you see | What to do |
|---|---|
| The job search box is empty or does not open | Open claude.ai/plugins, then **Job Hunt Agent**, then **Connectors**. Press **Connect** next to Job Search |
| It says a sign in is missing, but you did it | Open a new chat and type **set up job hunt** again |
| Claude does not know what "set up job hunt" means | Open claude.ai/plugins and check that Job Hunt Agent is switched on |
| It says it cannot make files | In Claude, open Settings, then Capabilities, and switch on code execution |
| Add marketplace does not work | Download **job-hunt-agent.zip** from the [Releases page](https://github.com/turtleforward/job-hunt-agent/releases/latest). Do not unzip it. In claude.ai/plugins press **Add**, then **Upload plugin**, and choose it |
| It stopped before all resumes were done | Type **continue**. If you reached your Claude limit, come back when it resets and type **finish pending resumes** |
| It does not see my applications | Check that you connected the Gmail you apply with, then say `any replies?`. LinkedIn Easy Apply often sends no email: choose **Yes** in the Applied column of your sheet, or say `applied 3` |
| You had an older version | Remove the old job-hunt-agent first. Your sheet and history stay |
| Something else | Send Claude a picture of your screen and ask "what do I press?" |

## Things you can say

| Say | What happens |
|---|---|
| `run job hunt` | Looks for jobs now |
| `resume for job 4` | Writes one resume |
| `applied 3` | Remembers that you applied for job 3 |
| `any replies?` | Checks your job emails now |
| `track for me` | Helps you turn on tracking that works even when Claude is closed |
| `hide <company>` | Never shows that company again |
| `only remote jobs` | Changes what it looks for. Say any change like this |
| `improve my profile` | Shows your 4 cards again and asks a few more questions |
| `show me jobs above 80` | Changes how close a job must be (70 is the lowest) |
| `why did job 3 score 72` | Explains the score |
| `finish pending resumes` | Writes the resumes still waiting |
| `pause job hunt` | Stops until you say resume job hunt |

## How your applications are tracked

- **In every chat about your job hunt**, it first checks your job emails and updates your sheet. You do not need to ask. The first time, it looks back 60 days.
- **On a paid plan**, this also happens by itself every day.
- **On the free plan**, Claude cannot start by itself. You can turn on a small free helper in your own Google Sheet that checks your job emails every 6 hours, even when Claude is closed. Type `track for me` and follow the steps. It takes about 3 minutes, once.
- **No email?** Many LinkedIn Easy Apply jobs send none. Choose **Yes** in the Applied column of your sheet.

About the helper: Google will ask you to allow it to read, send and delete email, because it has only one kind of permission for this. The automatic check only reads. It never sends or deletes. You can [read its code](skills/job-hunt-agent/assets/job-hunt.gs), and you do not have to use it.

## Free or paid Claude?

Both work.

- **Free:** you type `run job hunt` when you want new jobs. It finds the jobs and writes a resume for every good match in one go. Claude has a usage limit. If it stops halfway, nothing is lost: come back later, say `run job hunt`, and it finishes the waiting resumes first. The free plan allows one added service of your own, and the job search uses it.
- **Paid:** it runs by itself every day, and writes a resume for every good match.

## What it will never do

- It never applies for you.
- It never sends an email by itself. It prepares a draft for you to check and send.
- It never asks for your LinkedIn password.

## Privacy: your data

- Your resume and details stay in your own Google Drive, in a sheet called "Job Hunt Tracker" and a folder called "Job Hunt Resumes". Only you can see them.
- Claude reads them to do the work. If you connect Gmail, it reads job emails to track your applications and replies.
- Apify gets your search words, such as the job title and city.
- To remove everything, delete the sheet and the folder, remove Job Hunt Agent in Claude, and disconnect the sign ins.

## Good to know

- A score is a guide, not a promise of a call.
- It cannot see if a job has already closed.
- The helper in the sheet uses fixed rules, so it can sometimes read an email wrongly. Claude corrects it the next time you chat.

## Is this the original?

Only what **turtleforward** publishes on this page is official. A copy from anywhere else may have been changed.

## Questions and problems

Open an [issue](https://github.com/turtleforward/job-hunt-agent/issues). Issues are public, so please do not post your resume, email, phone number or sheet link there.

## Licence

Free for personal use. You may not change it, sell it or publish it elsewhere without written permission. See [LICENSE](LICENSE).

Not connected with or approved by LinkedIn, Google, Apify or Anthropic. Follow the terms of the services you use.
