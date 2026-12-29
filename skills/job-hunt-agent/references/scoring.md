# Scoring

Scores must be explainable. Claude judges each item as met, partial or not met with evidence; the total is arithmetic.

## Step 1: hard filters (no score, counted in the run funnel)

Apply in this order and count each:
1. Already seen (Jobs tab, last 90 days): same job ID, or same company plus near identical title. The same role listed in several cities in one run counts once; list the other cities in Notes.
1b. Not the user's role family: judge from the title and the JD's main duties, not keywords alone. For a product manager, drop product marketing, product engineering, product analyst, product design, and industry "product managers" that are brand or sales roles (pharma, FMCG). For other families apply the same idea. Count as "Out: other (role family)".
1c. Job type not in job_types (contract, part-time, hourly, freelance or gig listings when the user wants full-time only).
2. Blocked company (Profile blocked_companies, case insensitive, includes group companies) or a blocked keyword in the title or company name.
3. Agency post when include_agencies is no.
4. Industry in industries_avoid. Use the user's own definition in the Notes column (for example "automobile means manufacturing and sales; auto finance is allowed").
5. Location not allowed (locations, remote, onsite_ok, relocation).
6. Salary listed and below min_pay after conversion (see run.md, Salary).
7. No salary listed and show_no_salary is no.
8. Reapply cooling active (gmail-tracking.md).
9. Dealbreaker clearly stated in the JD (night shifts, travel over the limit, and so on).
10. **College pedigree.** Applies when Profile `elite_college` is `no`. Drop the job when the JD or post asks the candidate to come from an elite institute: "Tier 1 institute", "IIT, IIM, ISB, BITS, NIT or equivalent", "premier institute", "top B-school", "Ivy League", "Oxbridge", "target school" and similar wording in any country. Drop it whether the JD calls it required or preferred, and even when the rest of the job is a perfect match.
   - Read the whole JD, the last bullets and the "nice to have" part too. It is often hidden there.
   - It must be about the candidate. "Our founders studied at IIT" is not a reason to drop.
   - "Reputed", "recognised", "good" or "accredited" institute or university is NOT pedigree, required or preferred. Never drop a job for it. Treat the institute part as met by any recognised university. If a specific degree is asked for too (for example "MBA from a reputed institute"), score that degree as a normal requirement. If the same line also names elite institutes ("reputed institutes such as IIT or IIM"), it is pedigree: drop.
   - A plain degree requirement (any bachelor's, any MBA) is not pedigree. Score it as a normal must have.
   - Never score these jobs, never make a resume or a draft for them, and never list them as matches or leads. Count them in the funnel as "college".
   - When `elite_college` names an institute, do not drop. Treat the ask as met if that institute is one they name or clearly equivalent.
   - When it is empty, work it out from `education`, and ask the user to confirm at the next chance.

11. **Fit check.** Do references/fit-check.md: split posts with several roles, then judge the experience range, the level and the real work. Drop what it says to skip and count it as "fit".

Exception: the same job from a second source is NOT a duplicate. Score and show it as its own entry, with "Also posted via" filled on both rows.

## Step 2: six parts

| Part | What is measured | Marking |
|---|---|---|
| Must have requirements | Every item the JD lists as required | met = full, partial = half, not met = 0. Points per item = part weight / number of items. |
| Domain fit | JD industry vs profile industries | same industry = full; adjacent = half; new = up to a quarter |
| Role and seniority | Level and years asked, from fit-check.md | fits = full; "Check", one level off, or years short by up to 2 = half. Years above a closed range are never "met" |
| Responsibilities | What the role owns vs profile responsibilities | share of the JD's main responsibilities with evidence |
| Nice to haves | Preferred items | same marking as must haves; if the JD has none, give half |
| Location and work mode | vs preference | preferred = full; allowed but not preferred = half |

Not on file: when a requirement is a concrete skill the user has never been asked about, mark it not met, write "not on file: <skill>" in the breakdown, and pass it to the skill check. Do not guess either way.

Evidence rule: every "met" or "partial" cites a profile item (proof point, work entry, skill). No evidence means not met. Synonyms and equivalent experience count (for example "full cycle B2B sales" is met by "closed enterprise deals end to end"), but say which item matched.

## Step 3: dealbreaker cap

If a must have falls under the user's `limits`, cap the total at 65.

## Weight presets (out of 100)

| Part | Product | Sales | Marketing | Operations | Engineering | Other |
|---|---|---|---|---|---|---|
| Must haves | 30 | 25 | 25 | 25 | 40 | 30 |
| Domain | 20 | 25 | 20 | 15 | 10 | 20 |
| Role and seniority | 15 | 15 | 15 | 15 | 15 | 15 |
| Responsibilities | 15 | 20 | 20 | 30 | 10 | 15 |
| Nice to haves | 10 | 5 | 10 | 5 | 15 | 10 |
| Location | 10 | 10 | 10 | 10 | 10 | 10 |

The user's Profile `weights` override the preset.

## Bands

| Score | Meaning |
|---|---|
| 90 to 100 | Meets nearly all must haves, same industry, right level |
| 80 to 89 | Strong, one or two small gaps |
| 70 to 79 | Good, clear gaps to explain in interview |
| 50 to 69 | Partial |
| Below 50 | Poor |

## When not to score

Send to Leads instead (with reason) when:
- the JD or post is too short to list requirements (under about 400 characters of real content). If it still passes fit-check.md, show it under "Worth a message", or
- the company or role cannot be identified, or
- the text is a roundup of many companies. One company listing its own openings is not a roundup: split it (fit-check.md, section 1).

## Breakdown format (stored in Jobs "Score breakdown" and shown in the digest)

`Must 21/30 (met: X, Y; partial: Z; missing: W) | Domain 8/20 (reason) | Level 13/15 | Resp 11/15 | Nice 5/10 | Loc 10/10 | Cap: none`

## Calibration

When the user marks jobs right or wrong, find which part caused the mismatch most often and propose moving 5 to 10 points between parts. Show old and new scores for the marked jobs. Apply only if accepted, then write the new weights to Profile.
