# Resume building

One resume per matched job, written for that role. The test: would the hiring manager for this exact role shortlist it? A generic snapshot with a new summary fails.

Everything comes from the Profile and Career Stories tabs. Nothing is invented, ever.

Read references/resume-playbook.md as well. It holds the techniques taken from resumes that really got interview calls. Profile `resume_lessons` and `resume_rules` hold what this user has corrected before; they win over anything here.

## Step 1: map the JD to evidence (never skip)

Read the whole JD. Start with the parts called "What you will do", "What we are looking for" or "What you need to be successful": that is what the screener checks. Then make this table for yourself before writing a word:

| They ask for (their words) | Best proof (Career Stories row) | Strength: strong, partial, none |
|---|---|---|

Cover every requirement, 8 to 15 rows, the nice to haves too. Sometimes the user's strongest match hides there.

Then decide four things:
1. **The anchor.** The one overlap that makes this person an obvious call. The headline, the first summary sentence, the first competency and the first bullet all point at it. Example: the company connects to loan systems and the user runs one.
2. **The first eliminator.** A named platform, licence or language marked as required that the user lacks. Say it in the Notes. Never hide it. If the JD asks for an elite college and the user has none, stop: this job should not be here (scoring.md, hard filter 10). Remove the row, make no resume and count it as "college".
3. **The role type.**

| Role type | Lead with | Play down |
|---|---|---|
| Head, Director, VP, founding roles | Vision, business and P&L, building teams, working with CEO and board, zero to scale. Founder or leadership stories first | Backlog, sprint and document counts, tool lists |
| Senior, Lead, Principal, Staff | Hard problems solved, depth in the product or craft area, results, influence without authority | Broad statements about vision |
| Business owner roles (bank product, sales, category, operations head) | Revenue, portfolio, targets, partners, channels, cost, risk | Feature delivery |
| Specialist or technical | The exact domain and stack asked for, scale, quality | Everything unrelated |

4. **The register.** Startup, founder-led or high ownership role: summary title "Why I Am the Right Fit", first person, close to how the company talks. Large company, bank or formal employer: "Professional Summary", no "I".

## Step 2: choose the evidence

- Every strong and partial row gets its proof into the resume. Rows with none stay out and go in the verdict. Never stretch.
- A result needs its how. "Improved conversion 33%" alone is weak. Say what was found, what was done, what changed, and how it was measured if that is on file.
- **Give space to the job that matches, not only the latest one.** If an older role is the closest match, it gets 3 to 5 bullets and the current role gives up space.
- One line about each thing is not enough. Recent role 7 to 9 bullets, main earlier role 4 to 7, others 2 to 3, as long as Career Stories supports them.
- Do not lean on a topic the JD does not ask for (AI is the common mistake). One short line at most.

## Step 3: write, in the shape that gets calls

The user's shortlisted resumes (Profile `best_resumes`, `winning_pattern`) are the model for structure, keyword depth and detail. Default:

1. **Headline:** the JD's job title (when the user's experience supports it), then 2 to 4 domain keywords from the JD, then years. It must fit on one line.
2. **Summary:** 4 to 6 lines. Opens with the anchor. Current ownership, 3 strongest results, the working style they ask for. For the "Right Fit" version, end with one honest line on why this company's problem.
3. **Core Competencies Matched to This Role:** 6 to 9 labelled lines. Each label is a JD requirement in its own words. After the colon: a full sentence with what was done, where, and the number.
4. **Experience:** title and dates, then a tag line with company, location and 3 to 5 industry keywords chosen for this JD. Order bullets by the JD's priorities, not by date or by size of number.
5. **Early roles in one line, Tools, Education and Certifications.**

Usually two pages, 650 to 1,000 words, for people with 8+ years. One page for shorter careers or when the user asks.

Keywords and ATS:
- List 15 to 25 terms from the JD: title, domain, skills, tools, methods, regulations. Write them to kw.txt, one per line, alternatives split by `|`. Mark terms the user cannot claim with `?`.
- Every true term must appear in the text, the important ones in both competencies and experience. Use the JD's spelling (AML-CTF, end-to-end, A/B testing). Never hide keywords, never list a term without proof.
- Do not promise a pass. ATS software mostly parses and searches; a recruiter still decides.

Style:
- Plain and specific, in the user's voice (`voice_notes`). Avoid: results driven, passionate, spearheaded, synergy, dynamic.
- Bullets: result, how it was measured, what was done to get it. Or problem found, action, result. Mix the two shapes so the page does not read like a form.
- Every bullet opens differently. No opening word more than twice in the whole resume, and never a stock opener such as "Accomplished" repeated down the page.
- Present the person as someone who gets things done: own, built, launched, cut, grew. Not "responsible for" or "involved in".

## Step 4: build and check

Write the content as JSON, dump the Profile and Career Stories tabs to a text file, then run:

`python3 scripts/build_resume.py content.json facts.txt "<file name>.pdf" --max-pages <resume_pages> --keywords kw.txt` and add `--no-dashes` if resume_rules bans em and en dashes (normal hyphens in words are fine).

```json
{"name": "", "contact": "City | phone | email | linkedin", "headline": "Title | Domain | Domain | 12+ Years",
 "summary_title": "Professional Summary or Why I Am the Right Fit", "summary": ["paragraph"],
 "competencies_title": "Core Competencies for this Role", "competencies": ["**Label:** proof"],
 "experience": [{"title": "", "dates": "Mar 2023 to present", "company": "", "location": "",
                 "tags": ["B2C Fintech", "Payments"], "bullets": [""]}],
 "early_roles": ["**Title**, Company, dates"],
 "tools": [""], "education": [""]}
```

The script fixes the design, checks every number, company and date against the facts, reports JD term coverage, and flags banned dashes, leftover placeholders and badly filled pages. Fix what it reports until it exits with 0. Then turn the PDF into an image (`pdftoppm -r 75 -png`) and look at it.

The script cannot judge meaning. Check these yourself:
- Nothing in `limits` is claimed or implied.
- Each number sits with the right company and claim.
- resume_rules are followed.
- Work still in progress is described as in progress.
- Each fact sits with the right company, customer type and product. Mixing these up is the most common mistake and costs trust in the interview.
- Work built by someone else, or marked confidential, is worded as the user's part only, with no vendor names or internal rules.

## Step 5: hiring manager review

Read it as the person hiring for this role, with 30 seconds and 200 other resumes. Ask: is it clear in the first third why this person fits? Is there a story here, or only a list? Would I call? If not, rewrite once, starting from Step 1.

Then write the verdict for the Jobs tab Notes in this shape: "Leads with: <anchor>. Gaps: <gaps>. <n of m> terms." Example: "Leads with: runs a live loan platform. Gaps: Salesforce is required and you have not used it. 21 of 24 terms."

## Step 6: learn from corrections

When the user corrects a resume, fix it, then ask yourself if it applies next time. If yes, add it to Profile `resume_lessons` in one short line (or `resume_rules` for formatting). When they confirm a new fact, add it to Career Stories with status Confirmed. The user should never have to give the same correction twice.

## Output

- File name: `<Name> Resume <Company> <Short title>.pdf`, only letters, digits, spaces, dot, underscore and hyphen.
- Upload to the Drive resume folder with contentMimeType application/pdf and disableConversionToGoogleType true. Without it Drive turns the PDF into a Google Doc and breaks the layout.
- In the Jobs tab, write the Resume cell with update_formulas as a one click download:
  `=HYPERLINK("https://drive.google.com/uc?export=download&id=<file id>&authuser=<gmail_account>","Download resume")`
- In the digest, give the same link next to the Apply link.
- In a chat session, also send the PDF as a file.
