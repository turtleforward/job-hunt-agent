/**
 * Job Hunt Agent: helper for your own tracker Sheet (version 1.6.0)
 *
 * What it does
 * 1. Automatic tracking: checks your Gmail every 6 hours for emails about your job
 *    applications and updates the Applications tab. It only reads emails.
 * 2. Send button (optional): sends a draft only when you select its row, press Send
 *    and confirm the pop-up. Nothing is ever sent by the automatic check.
 *
 * Paste this whole file into the Sheet: Extensions > Apps Script. Then press Run once.
 * It works only inside your own Sheet and Gmail. Nothing goes to anyone else.
 */

const EVERY_HOURS = 6;
const FIRST_CHECK_DAYS = 60;

/** Press Run on this one. It asks for your permission, then starts the automatic check. */
function startTracking() {
  stopTracking();
  ScriptApp.newTrigger('trackEmails').timeBased().everyHours(EVERY_HOURS).create();
  const n = trackEmails();
  tell_('Automatic tracking is on. Emails that changed your list: ' + n + '. Next check in ' + EVERY_HOURS + ' hours.');
}

function stopTracking() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'trackEmails') ScriptApp.deleteTrigger(t);
  });
}

function tell_(text) {
  console.log(text);
  try { SpreadsheetApp.getActive().toast(text, 'Job Hunt', 10); } catch (e) { /* sheet not open */ }
}

const FROM_JOB_SYSTEMS = 'from:{greenhouse-mail.io greenhouse.io lever.co myworkday.com ashbyhq.com smartrecruiters.com ' +
  'bamboohr.com icims.com workablemail.com workable.com zohorecruit.com zohorecruit.in successfactors.com jobvite.com ' +
  'teamtailor-mail.com recruitee.com darwinbox.in keka.com freshteam.com turbohire.co oraclecloud.com eightfold.ai ' +
  'avature.net breezy.hr personio.com indeedapply@indeed.com}';
const JOB_SUBJECTS = 'subject:{application applying applied candidacy interview assessment shortlisted "your interest" "next steps"}';
const JOB_WORDS = '{"thank you for applying" "thanks for applying" "received your application" "your application for" ' +
  '"your application to" "application was sent to" "thank you for your interest in" "thanks for your interest in" ' +
  '"not to move forward" "move forward with other" "other candidates" "regret to inform" "schedule an interview" ' +
  '"offer letter"}';

/** Runs by itself. Reads emails, updates the Applications tab. Returns how many rows changed. */
function trackEmails() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return 0;
  try {
    const ss = SpreadsheetApp.getActive();
    const sheet = ss.getSheetByName('Applications');
    if (!sheet) { tell_('The Applications tab is missing.'); return 0; }
    const props = PropertiesService.getDocumentProperties();
    const last = Number(props.getProperty('lastCheck') || 0);
    const started = Date.now();
    // Go back 1 extra day, so an email that arrived late is not missed.
    const since = last ? last - 86400000 : started - FIRST_CHECK_DAYS * 86400000;
    const days = Math.ceil((started - since) / 86400000) + 1;

    const found = {};
    [FROM_JOB_SYSTEMS, JOB_SUBJECTS, JOB_WORDS].forEach(function (q) {
      for (let start = 0; start < 300; start += 100) {
        const threads = GmailApp.search(q + ' -in:sent -in:chats newer_than:' + days + 'd', start, 100);
        threads.forEach(function (t) { found[t.getId()] = t; });
        if (threads.length < 100) break;
      }
    });
    const mails = [];
    Object.keys(found).forEach(function (id) {
      found[id].getMessages().forEach(function (m) {
        if (m.getDate().getTime() >= since && !m.isDraft()) {
          mails.push({ from: m.getFrom(), subject: m.getSubject(), body: m.getPlainBody(), date: m.getDate() });
        }
      });
    });
    mails.sort(function (a, b) { return a.date - b.date; });

    const jobs = readJobs_(ss);
    const rows = (sheet.getLastRow() > 1 ? sheet.getRange(2, 1, sheet.getLastRow() - 1, 10).getValues() : [])
      .map(function (v, i) { return { at: i + 2, v: v, changed: {} }; });
    mails.forEach(function (m) {
      const r = readMail_(m);
      if (r) saveResult_(rows, jobs, r);
    });
    jobs.forEach(function (j) { if (/^y/i.test(String(j.applied))) saveTicked_(rows, j); });

    // Write only the cells that changed, so your own notes and links stay.
    let changed = 0;
    rows.forEach(function (row) {
      if (!row.at) { sheet.appendRow(row.v); changed++; return; }
      const cols = Object.keys(row.changed);
      cols.forEach(function (c) { sheet.getRange(row.at, Number(c) + 1).setValue(row.v[c]); });
      if (cols.length) changed++;
    });
    props.setProperty('lastCheck', String(started));
    setProfile_(ss, 'tracking_mode', 'sheet');
    setProfile_(ss, 'tracking_last_check', new Date(started).toISOString());
    return changed;
  } finally {
    lock.releaseLock();
  }
}

// Columns of the Applications tab, counted from 0
const A = { JOB: 0, COMPANY: 1, TITLE: 2, APPLIED: 3, STATUS: 4, MAIL_DATE: 5, MAIL_SUBJECT: 6, NEXT: 7, COOLING: 8, NOTES: 9 };

// Codes, passwords, bank mail, newsletters: not about a job application
const NOT_JOB = /\b(otp|one[- ]time (pass|code)|passcode|security code|verification code|verification email|verify your|confirm your identity|reset your password|password reset|credit card|debit card|loan application|insurance|visa application|job alert|jobs? for you|recommended jobs|similar jobs|keep track of your application|complete your .{0,40}application|finish your application|incomplete application|research study|survey)\b/i;
const NOT_FROM = /@(.*\.)?(userinterviews\.com|naukri\.com|newsletters?\..*)|(^|[<.@])(newsletter|marketing|promo)[^@]*@/i;

const RULES = [
  ['Offer', /\b(offer letter|pleased to offer you|happy to offer you|extend(ing)? (you )?an offer|offer of employment)\b/i],
  ['Rejected', /\b(regret to (inform|say|let)|(decided|chosen|choosing|chose|decision|opted|elected) (not to|to not|to (move|proceed|go|progress) (forward |ahead )?with (other|another))|(not|can't|won't|couldn't|unable to|cannot) (be )?(able to )?(be )?(mov(e|ing)|proceed(ing)?|progress(ing)?|tak(e|ing)) (you |ahead|forward|further|through|with|your)|mov(e|ing) forward with other|other (candidates|applicants) (who|whose)|not (been )?(selected|successful|shortlisted)|unsuccessful|no longer (under consideration|being considered)|(position|role|vacancy) (has been|is|was) (filled|closed|cancelled))\b/i],
  ['Assessment', /\b(complete|take|start|finish|invite|invited|invitation|submit|sent you)\b.{0,60}\b(assessment|online test|coding (test|challenge|exercise)|case study|take[- ]home|assignment|hackerrank|codility|hirevue)\b/i],
  ['Interview', /\b(schedul(e|ed|ing)|invit(e|ed|ation)|book|set up|arrange|confirm(ed)?|complete)\b.{0,60}\b(interview|call|conversation|discussion|meeting)\b|\binterview (is )?(scheduled|confirmed|invitation|invite|details)\b/i],
  ['Next round', /\b(shortlisted|next (round|stage) (is|of|will|with)|moving (you )?forward (to|with your)|moved (you )?(forward|to the next)|advance(d)? to the next|cleared the)\b/i],
  ['Applied', /\b((received|got) your (job )?application|application (has been |was |is )?(successfully )?(received|submitted|sent)|(thank you|thanks|thank you so much)( once again)? for (applying|your (job )?application|your interest in|taking the time to apply|showing interest|submitting)|you('ve| have)? applied (for|to))\b/i]
];
// Sentences such as "If you are shortlisted, we will call you" promise nothing yet
const MAYBE = /\b(if|should you|should your|whether|may|might|unless|once we|in case|not an offer|there are a few stages)\b/i;

const JOB_SYSTEMS = /(greenhouse|lever|myworkday|ashbyhq|smartrecruiters|bamboohr|icims|workable|zohorecruit|successfactors|jobvite|teamtailor|recruitee|darwinbox|keka|freshteam|turbohire|oraclecloud|eightfold|avature|breezy|personio|linkedin|indeed|gmail|outlook|yahoo)/i;

function clean_(t) {
  return String(t || '')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]{1,300}>/g, ' ')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&(rsquo|lsquo|#39|apos);/g, "'")
    .replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/https?:\/\/\S+/g, ' ')
    .replace(/[|*#\[\]_]+/g, ' ').replace(/\s+/g, ' ').trim();
}

/** Email in, result out: { company, title, status, date, subject }, or null when it is not about an application. */
function readMail_(m) {
  const subject = clean_(m.subject);
  const body = clean_(m.body).slice(0, 2500);
  if (NOT_FROM.test(m.from) || NOT_JOB.test(subject) || NOT_JOB.test(body.slice(0, 250))) return null;

  const parts = (subject + '. ' + body).split(/(?<=[.!?])\s+/);
  let status = '';
  RULES.some(function (r) {
    const hit = parts.some(function (p) {
      return r[1].test(p) && (r[0] === 'Applied' || !MAYBE.test(p));
    });
    if (hit) status = r[0];
    return hit;
  });
  const aboutJob = /\b(application|applied|applying|candidate|candidacy|recruit|position|role|interview|hiring|talent)/i;
  if (!status || !aboutJob.test(subject + ' ' + body.slice(0, 600))) return null;
  if (/^(canceled|cancelled) event|\bcancel(l)?ed\b/i.test(subject)) status = 'Check manually';
  return { company: company_(m.from, subject, body), title: title_(subject, body), status: status, date: m.date, subject: subject };
}

function tidy_(s) {
  return String(s || '').replace(/^(the|our|a|an)\s+/i, '').replace(/\s*\(?\b(job )?(id|req|ref)\b[:#\s-]*[\w-]+\)?.*$/i, '')
    .replace(/^[A-Z]{0,3}-?\d{3,}\s*-?\s*/, '').replace(/[\s,:;!.\-]+$/, '').trim();
}

function company_(from, subject, body) {
  const jobWord = /\b(?:[Mm]anager|[Ee]ngineer|[Aa]nalyst|[Ll]ead|[Dd]irector|[Dd]eveloper|[Dd]esigner|[Ee]xecutive|[Oo]fficer|[Aa]ccountant|[Aa]ssociate|[Cc]onsultant|[Ss]pecialist|[Hh]ead|[Pp]resident|[Oo]wner|[Ii]ntern|[Aa]rchitect|[Nn]urse|[Tt]eacher|[Ss]ales|[Pp]roduct)\b/;
  const stop = '(?=\\s*(?:[!.,:|]|\\s-\\s|$|\\band\\b|\\bfor\\b|\\bas\\b|\\bhas\\b))';
  const inSubject = [
    new RegExp('(?:applying|application|applied) (?:to|at|with|for) (?!the |our |your )([A-Z][\\w&+\'. ]{1,40}?)' + stop),
    new RegExp('application was sent to ([A-Z][\\w&+\'. ]{1,40}?)$'),
    new RegExp('interest in (?!the |our )([A-Z][\\w&+\'. ]{1,40}?)' + stop),
    /^\[([^\]]{2,30})\]/
  ];
  const inBody = [
    new RegExp('(?:position|role|opening|job) (?:at|with) ([A-Z][\\w&+\'. ]{1,40}?)' + stop),
    new RegExp('(?:applying|apply|applied|application) (?:to|at|with) (?!the |our |us\\b)([A-Z][\\w&+\'. ]{1,40}?)' + stop),
    new RegExp('items were sent to ([A-Z][\\w&+\'. ]{1,40}?)' + stop),
    new RegExp(jobWord.source + '[^.!?]{0,40}? at ([A-Z][\\w&+\'. ]{1,40}?)' + stop),
    new RegExp('interest in (?:joining |a career (?:at|with) )?(?!the |our |joining|this|us\\b)([A-Z][\\w&+\'. ]{1,40}?)' + stop)
  ];
  const pick = function (list, text) {
    for (let i = 0; i < list.length; i++) {
      const x = text.match(list[i]);
      if (x && !jobWord.test(x[1])) return tidy_(x[1]);
    }
    return '';
  };
  const c = pick(inSubject, subject) || pick(inBody, body) || sender_(from);
  if (c) return c;
  const team = body.match(/(?:^|[.,!] |ly,? )((?!The |Our |Your )[A-Z][\w&]*(?: [A-Z][\w&]*){0,2}) (?:Recruitment|Recruiting|Talent Acquisition|Hiring|HR) Team/);
  return team ? team[1] : '';
}

/** Company from the sender's name or address */
function sender_(from) {
  const name = (from.match(/^\s*"?([^"<]*?)"?\s*</) || [])[1] || '';
  const addr = ((from.match(/<([^>]+)>/) || [])[1] || from).toLowerCase().trim();
  const short = name.replace(/\b(careers?|jobs?|recruit(ing|ment)?|talent( acquisition)?|hiring|hr|team|people|no-?reply|notifications?|workday|group)\b/gi, ' ')
    .replace(/\(.*?\)/g, ' ').replace(/\s+/g, ' ').trim();
  const user = addr.split('@')[0], host = addr.split('@')[1] || '';
  const labels = host.split('.');
  if (/myworkday/.test(host)) return short || user.toUpperCase();
  if (JOB_SYSTEMS.test(host)) {
    if (short && !JOB_SYSTEMS.test(short)) return short;
    return labels.length > 2 && !/^(us|eu|hire|mail|app|jobs|email|workflow)$/.test(labels[0]) ? cap_(labels[0]) : '';
  }
  const tail = labels.length > 2 && /^(co|com|org|net|bank|gov)$/.test(labels[labels.length - 2]) ? 3 : 2;
  const label = labels[labels.length - tail] || '';
  // Prefer the name as the company writes it: "HSBC" rather than "Hsbc"
  if (short && norm_(short).replace(/ /g, '').indexOf(label) === 0) return short;
  return cap_(label) || short;
}

function cap_(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : ''; }

function title_(subject, body) {
  const end = '(?=\\s*(?:\\(|\\bposition\\b|\\brole\\b|\\bjob\\b|\\bopportunity\\b|\\bat [A-Z]|\\bwith [A-Z]|\\bthrough\\b|\\band (?:for|we)\\b|\\.\\s|[!,.]?$|, (?:req|and we|r-?\\d)))';
  const list = [
    [body, new RegExp('(?:position of|role of|position:|role:)\\s+(.{4,90}?)' + end, 'i')],
    [body, new RegExp('(?:application for|applying for|apply for|applied for|applying to|apply to|interest in|as an?)\\s+(?:the |our )?(?:position of |role of )?(.{4,90}?)' + end, 'i')],
    [subject, /(?:application for|applying for|applying|application):?\s+(?:the )?(.{4,90}?)$/i]
  ];
  const jobWord = /\b(manager|engineer|analyst|lead|director|developer|designer|executive|officer|accountant|associate|consultant|specialist|head|president|owner|intern|architect|nurse|teacher|representative|coordinator|administrator|scientist|tester|expert|assistant|supervisor|technician|writer|editor|advisor|partner|trainer|clerk|driver|chef|recruiter|marketer|programmer|vp|sde)\b/i;
  for (let i = 0; i < list.length; i++) {
    const x = list[i][0].match(list[i][1]);
    if (x) {
      const t = tidy_(x[1].replace(/^.*\band our\s+/i, ''));
      if (jobWord.test(t) && t.length < 90) return t;
    }
  }
  return '';
}

function norm_(s) {
  return String(s || '').toLowerCase().replace(/\(.*?\)/g, ' ').replace(/[^a-z0-9]+/g, ' ')
    .replace(/\b(pvt|private|ltd|limited|inc|llc|llp|plc|corp|corporation|technologies|technology|solutions|group|india|company|co|the|life)\b/g, ' ')
    .replace(/\s+/g, ' ').trim();
}

function sameCompany_(a, b) {
  const x = norm_(a), y = norm_(b);
  if (!x || !y) return false;
  return x === y || (' ' + x + ' ').indexOf(' ' + y + ' ') === 0 || (' ' + y + ' ').indexOf(' ' + x + ' ') === 0;
}

/** 0 to 1: how many words of the shorter title are in the longer one */
function titleMatch_(a, b) {
  const w = function (s) { return norm_(s).replace(/\bsr\b|\bsnr\b/g, 'senior').split(' ').filter(String); };
  const x = w(a), y = w(b);
  if (!x.length || !y.length) return 0;
  const s = x.length < y.length ? x : y, l = x.length < y.length ? y : x;
  return s.filter(function (k) { return l.indexOf(k) >= 0; }).length / s.length;
}

function readJobs_(ss) {
  const sh = ss.getSheetByName('Jobs');
  if (!sh || sh.getLastRow() < 2) return [];
  const all = sh.getRange(1, 1, sh.getLastRow(), sh.getLastColumn()).getValues();
  const col = function (n) { return all[0].findIndex(function (h) { return String(h).toLowerCase().indexOf(n) === 0; }); };
  const id = col('job id'), t = col('title'), c = col('company'), ap = col('applied');
  return all.slice(1).map(function (r) {
    return { id: r[id], title: r[t], company: r[c], applied: ap >= 0 ? r[ap] : '' };
  });
}

function findRow_(rows, company, title) {
  const same = rows.filter(function (r) { return sameCompany_(r.v[A.COMPANY], company); });
  if (!same.length) return null;
  if (!title) return same.length === 1 ? same[0] : same[same.length - 1];
  const best = same.map(function (r) { return { r: r, s: titleMatch_(r.v[A.TITLE], title) }; })
    .sort(function (p, q) { return q.s - p.s; })[0];
  if (best.s >= 0.6) return best.r;
  return same.filter(function (r) { return !r.v[A.TITLE]; })[0] || null;
}

function put_(row, col, value) {
  if (String(row.v[col]) === String(value)) return;
  row.v[col] = value;
  row.changed[col] = true;
}

const RANK = { '': 0, 'Check manually': 0, 'Applied': 1 };
function rank_(s) { return RANK[s] === undefined ? 2 : RANK[s]; }

function saveResult_(rows, jobs, r) {
  if (!r.company) {
    // Do not lose it: keep the email as a row to check by hand, once
    if (!rows.some(function (x) { return x.v[A.MAIL_SUBJECT] === r.subject; })) {
      rows.push({ at: 0, changed: {}, v: ['', '(see email)', r.title, r.date, 'Check manually', r.date, r.subject, '', '', 'Automatic tracking could not read the company'] });
    }
    return;
  }
  const mine = jobs.filter(function (j) { return sameCompany_(j.company, r.company); });
  const job = r.title
    ? mine.filter(function (j) { return titleMatch_(j.title, r.title) >= 0.6; })[0]
    : (mine.length === 1 ? mine[0] : null);
  let row = findRow_(rows, r.company, r.title);
  if (!row) {
    row = { at: 0, changed: {}, v: [job ? job.id : '', r.company, r.title || (job ? job.title : ''), r.date, r.status, r.date, r.subject, '', '', 'Added by automatic tracking'] };
    rows.push(row);
    return;
  }
  const seen = row.v[A.MAIL_DATE] ? new Date(row.v[A.MAIL_DATE]).getTime() : 0;
  if (row.v[A.MAIL_SUBJECT] === r.subject && Math.abs(seen - r.date.getTime()) < 2 * 86400000) return;
  if (r.date.getTime() < seen) return;
  if (!row.v[A.JOB] && job) put_(row, A.JOB, job.id);
  if (!row.v[A.TITLE] && r.title) put_(row, A.TITLE, r.title);
  // "Applied" or an unclear email never replaces a later stage such as Interview
  if (rank_(r.status) >= rank_(String(row.v[A.STATUS])) && r.status !== 'Check manually') put_(row, A.STATUS, r.status);
  put_(row, A.MAIL_DATE, r.date);
  put_(row, A.MAIL_SUBJECT, r.subject);
}

/** You chose Yes in the Applied column of the Jobs tab (useful for Easy Apply, which often sends no email). */
function saveTicked_(rows, j) {
  if (!j.company || rows.some(function (r) { return String(r.v[A.JOB]) === String(j.id); })) return;
  const row = findRow_(rows, j.company, j.title);
  if (row) { if (!row.v[A.JOB]) put_(row, A.JOB, j.id); return; }
  rows.push({ at: 0, changed: {}, v: [j.id, j.company, j.title, new Date(), 'Applied', '', '', '', '', 'You marked it as applied in the Jobs tab'] });
}

function setProfile_(ss, key, value) {
  const sh = ss.getSheetByName('Profile');
  if (!sh) return;
  const keys = sh.getRange(1, 1, Math.max(sh.getLastRow(), 1), 1).getValues().map(function (r) { return r[0]; });
  const i = keys.indexOf(key);
  if (i >= 0) sh.getRange(i + 1, 2).setValue(value); else sh.appendRow([key, value, 'Written by automatic tracking']);
}

// ---------------------------------------------------------------------------
// Send button (optional)
// ---------------------------------------------------------------------------

const EMAIL_TAB = 'Email Apply';
const APPS_TAB = 'Applications';

// Column positions in the Email Apply tab (1 = column A)
const COL = {
  JOB_ID: 1,
  DATE: 2,
  COMPANY: 3,
  ROLE: 4,
  SCORE: 5,
  RECIPIENT: 6,
  FLAG: 7,
  DRAFT_ID: 8,
  DRAFT_LINK: 9,
  RESUME_LINK: 10,
  STATUS: 11,
  SENT_AT: 12
};
const WIDTH = 12;

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Job Hunt')
    .addItem('Start tracking, or check emails now', 'startTracking')
    .addItem('Stop automatic tracking', 'stopTracking')
    .addItem('Send selected email', 'sendSelected')
    .addItem('Check setup', 'checkSetup')
    .addToUi();
}

/** For the Send button: checks that everything is in place. */
function checkSetup() {
  const ui = SpreadsheetApp.getUi();
  const ss = SpreadsheetApp.getActive();
  const missing = [EMAIL_TAB, APPS_TAB].filter(function (n) { return !ss.getSheetByName(n); });
  const drafts = GmailApp.getDrafts().length;
  if (missing.length) {
    ui.alert('Setup problem', 'Missing tab(s): ' + missing.join(', '), ui.ButtonSet.OK);
    return;
  }
  ui.alert('Setup OK', 'Gmail access works (' + drafts + ' drafts found). Select a row in "' + EMAIL_TAB + '" and press Send.', ui.ButtonSet.OK);
}

function sendSelected() {
  const ui = SpreadsheetApp.getUi();
  const ss = SpreadsheetApp.getActive();
  const sh = ss.getActiveSheet();

  if (sh.getName() !== EMAIL_TAB) {
    ui.alert('Open the "' + EMAIL_TAB + '" tab and click on a job row first.');
    return;
  }
  const row = sh.getActiveRange().getRow();
  if (row < 2) {
    ui.alert('Click on a job row first, not the header.');
    return;
  }

  const v = sh.getRange(row, 1, 1, WIDTH).getValues()[0];
  const jobId = v[COL.JOB_ID - 1];
  const company = v[COL.COMPANY - 1];
  const role = v[COL.ROLE - 1];
  const score = v[COL.SCORE - 1];
  const flag = v[COL.FLAG - 1];
  const draftId = String(v[COL.DRAFT_ID - 1] || '').trim();
  const status = String(v[COL.STATUS - 1] || '');

  if (status.indexOf('Sent') === 0) {
    ui.alert('Already sent on ' + v[COL.SENT_AT - 1] + '. It will not be sent again.');
    return;
  }
  if (!draftId) {
    ui.alert('This row has no draft. Ask Claude to recreate it.');
    return;
  }

  let draft;
  try {
    draft = GmailApp.getDraft(draftId);
  } catch (e) {
    sh.getRange(row, COL.STATUS).setValue('Draft missing');
    ui.alert('The Gmail draft for this row was not found. It may have been deleted or already sent from Gmail.');
    return;
  }

  const msg = draft.getMessage();
  const to = msg.getTo();
  const files = msg.getAttachments().map(function (a) { return a.getName(); });

  let text = 'Send this application?\n\n' +
    'To: ' + to + '\n' +
    'Role: ' + role + ' at ' + company + '\n' +
    'Score: ' + score + '\n' +
    'Subject: ' + msg.getSubject() + '\n' +
    'Attachment: ' + (files.length ? files.join(', ') : 'NONE');
  if (!files.length) text = 'WARNING: no resume attached.\n\n' + text;
  if (flag) text = 'WARNING: ' + flag + '\n\n' + text;

  const answer = ui.alert('Job Hunt', text, ui.ButtonSet.OK_CANCEL);
  if (answer !== ui.Button.OK) return;

  draft.send();
  const now = new Date();
  sh.getRange(row, COL.STATUS, 1, 2).setValues([['Sent', now]]);

  const apps = ss.getSheetByName(APPS_TAB);
  if (apps) {
    apps.appendRow([jobId, company, role, now, 'Applied', now, msg.getSubject(), '', '', 'Sent by email to ' + to]);
  }
  ui.alert('Sent to ' + to + '.');
}
