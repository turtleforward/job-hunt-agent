/**
 * Job Hunt Agent: Email Apply button (skill version 1.0.2)
 *
 * Paste this whole file into the tracker Sheet: Extensions > Apps Script.
 * It adds a "Job Hunt" menu and a sendSelected() function you can attach to a button.
 * Nothing is ever sent without you pressing Send and confirming the pop-up.
 */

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
    .addItem('Send selected email', 'sendSelected')
    .addItem('Check setup', 'checkSetup')
    .addToUi();
}

/** Run this once after pasting, to approve Gmail access. */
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
