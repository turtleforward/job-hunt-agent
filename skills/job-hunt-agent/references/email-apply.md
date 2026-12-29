# Email Apply

For jobs where the poster asks for a CV by email. The agent prepares everything; the user sends.

## When it applies

All of these must be true:
- Profile email_apply is yes (either mode).
- The post or JD gives an email address for applications.
- The job passed every hard filter and scored at or above threshold.
- The same company and role has no Email Apply row already (any status).

## Safety flags (write in the Safety flag column, empty if none)

- Free email provider (gmail.com, yahoo, outlook.com, hotmail, rediffmail and similar): "Free email address, not a company domain".
- Email domain does not match the company named in the post: "Domain does not match <company>".
- Post asks for payment, ID documents, bank details, or Aadhaar or PAN before an interview: do not create a draft; add to Leads with reason "Possible scam".
- Company or address is in blocked_companies or blocked_keywords: do not create a draft.

## Steps

1. Build the resume PDF (resume.md). Upload it to the resume folder.
2. Write the email. Plain, short, in the user's voice, following email_rules and resume_rules (for example no dashes if the user bans them):
   - Subject: `Application: <role from post> | <Name>` (use the post's requested subject line instead if it gives one).
   - Body, 5 to 8 lines: greeting by name if the poster's name is known; the role and where it was seen (LinkedIn post); two sentences on fit using only Profile proof points that match the post; notice period; phone; thanks.
   - Nothing invented. No salary unless the post asks for it.
3. Create a Gmail draft in gmail_account only: to the post's address, the subject and body above, resume PDF attached (file reference). Never send.
4. Append an Email Apply row: Job ID (`post:<id>` for posts), today, company, role, score, recipient, safety flag, draft ID from the tool result, Open draft as =HYPERLINK("<viewUrl>","Open draft"), resume link, Status "Draft ready", Sent at empty.
5. Also add the job to the Jobs tab as usual, with "Email Apply" in Notes.

## Sending

- Only the user sends. Link mode: the user clicks Open draft and presses Send in Gmail. Button mode: the user selects the row and presses Send in the Sheet (assets/email-apply.gs). Either way works in both modes; the mode only decides what the digest tells them to do.
- In chat, if the user says "send drafts 1, 3": list each draft's recipient, subject and attachment, ask for a yes for exactly those, then send only those, and set their Status to Sent with the time. Never do this in a scheduled run, and never treat an earlier yes as covering new drafts.

## Tracking

On each run, check Email Apply rows with Status "Draft ready": if Gmail shows the message was sent (it appears in Sent with the same subject and recipient), set Status to Sent and add an Applied row to Applications if missing.
