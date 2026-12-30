# Release notes

What changed in each version of Job Hunt Agent, newest first.

## 1.7.0

**29 December 2026 | Better job picks**

**In short:** The agent now reads each job properly before showing it to you. You should see fewer jobs that don't suit you, and fewer good ones missed.

### New

- **Checks if a job really suits you.** Before giving a score, it looks at the experience asked, the real level of the role and the actual work.

  | The job asks for | What happens |
  |---|---|
  | 5+, 7+ or 10+ years, and the title suits you | Always looked at, as there is no upper limit |
  | A range that includes your experience | Looked at |
  | A range far below you, like 5 to 8 years when you have 12 | Skipped |

- **Skipped tab in your sheet.** See which jobs were skipped and why. If it got one wrong, tell it: "that skipped one was good".
- **"Worth a message".** Short hiring posts that suit you now get their own list, with who to contact.
- **Tells you about new versions.** It checks once every 7 days and asks if you want to update.

### Better

- **Finds more hiring posts.** It also searches other names for your level. For example, a senior product manager also gets associate director roles.
- **Reads posts with many jobs.** When one company lists several openings, it checks each one. Before, it skipped the whole post.

### New things you can say

| Say | What happens |
|---|---|
| `show skipped` | Shows skipped jobs and the reasons |
| `apply to lead 1` | Writes the resume and message for a "Worth a message" job |
| `job 3 is no use` | It learns what you don't want |
| `check for updates` | Checks for a new version now |

### Good to know

- It can still get a job wrong. Check the Skipped tab now and then, and tell it.
- If a job asks for far fewer years than you have and shows no pay, check the pay before you apply.
- You still press Apply yourself. It never applies for you.

### How to update

- **Added from GitHub:** open [claude.ai/plugins](https://claude.ai/plugins), press **Add**, then **Manage marketplaces**. Open the menu next to **turtleforward** and press **Check for updates**. Then start a new chat.
- **Added as a file:** remove the old one and add the new zip from the [Releases page](https://github.com/turtleforward/job-hunt-agent/releases/latest).

Your sheet, resumes and history stay as they are.
