# Job Hunt Agent

![Job Hunt Agent by turtleforward. A turtle draws a briefcase with its line. Finds fresh jobs, scores them and writes your resume. You press Apply.](banner.png)

Created and maintained by **[TurtleForward](https://github.com/turtleforward)**. Small steps. FORWARD 100.

It finds new LinkedIn jobs that fit you, gives each one a score, and writes a resume for the good ones. **You press Apply.** It works for any kind of job.

## Set it up: 3 steps, about 10 minutes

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
3. Press **Connect** on the Google buttons it shows you.
4. Drop your resume when it asks.

That is all. It makes your sheet, your settings and your first list of jobs by itself.

### Stuck?

| What you see | What to do |
|---|---|
| The job search box is empty or does not open | Open claude.ai/plugins, then **Job Hunt Agent**, then **Connectors**. Press **Connect** next to Job Search |
| It says a sign in is missing, but you did it | Open a new chat and type **set up job hunt** again |
| Claude does not know what "set up job hunt" means | Open claude.ai/plugins and check that Job Hunt Agent is switched on |
| It says it cannot make files | In Claude, open Settings, then Capabilities, and switch on code execution |
| Add marketplace does not work | Download **job-hunt-agent.zip** from the [Releases page](https://github.com/turtleforward/job-hunt-agent/releases/latest). Do not unzip it. In claude.ai/plugins press **Add**, then **Upload plugin**, and choose it |
| You had an older version | Remove the old job-hunt-agent first. Your sheet and history stay |
| Something else | Send Claude a picture of your screen and ask "what do I press?" |

## Things you can say

| Say | What happens |
|---|---|
| `run job hunt` | Looks for jobs now |
| `resume for job 4` | Writes one resume |
| `applied 3` | Remembers that you applied for job 3 |
| `hide <company>` | Never shows that company again |
| `only remote jobs` | Changes what it looks for. Say any change like this |
| `improve my profile` | Asks a few questions to make your resumes better |
| `why did job 3 score 72` | Explains the score |
| `finish pending resumes` | Writes the resumes still waiting |
| `pause job hunt` | Stops until you say resume job hunt |

## Free or paid Claude?

Both work.

- **Free:** you type `run job hunt` when you want new jobs. It writes 2 resumes each time to start with. Claude has a usage limit; if it stops, nothing is lost. The free plan allows one added service of your own, and the job search uses it.
- **Paid:** it runs by itself every day, and writes a resume for every good match.

## What it will never do

- It never applies for you.
- It never sends an email by itself. It prepares a draft for you to check and send.
- It never asks for your LinkedIn password.

## Privacy: your data

- Your resume and details stay in your own Google Drive, in a sheet called "Job Hunt Tracker" and a folder called "Job Hunt Resumes". Only you can see them.
- Claude reads them to do the work. If you connect Gmail, it reads job emails to track replies.
- Apify gets your search words, such as the job title and city.
- To remove everything, delete the sheet and the folder, remove Job Hunt Agent in Claude, and disconnect the sign ins.

## Good to know

- A score is a guide, not a promise of a call.
- It cannot see if a job has already closed.
- LinkedIn Easy Apply often sends no email, so tell it when you use it ("applied 3").

## Is this the original?

Only what **turtleforward** publishes on this page is official. A copy from anywhere else may have been changed.

## Questions and problems

Open an [issue](https://github.com/turtleforward/job-hunt-agent/issues). Issues are public, so please do not post your resume, email, phone number or sheet link there.

## Licence

Free for personal use. You may not change it, sell it or publish it elsewhere without written permission. See [LICENSE](LICENSE).

Not connected with or approved by LinkedIn, Google, Apify or Anthropic. Follow the terms of the services you use.
