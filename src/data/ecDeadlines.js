// EC registration deadlines — shared by the Guide page, the Scout Ranking page
// and the next-deadline pill in the nav. Source: my.hbs.edu.
// `soft` = informational (webinars, openings) — shown on the Guide timeline
// but skipped by the nav pill, which only surfaces hard deadlines.

// The term students are currently registering for. Drives the Ranking page and
// the Guide timeline.
export const REGISTRATION_TERM = 'Spring 2027'

// Spring 2027 registration dates (from the EC registration notice, retrieved 12/2/26)
const SPRING_2027_DEADLINES = [
  { date: '2026-11-18', d: 'Nov 18', t: null,       label: 'Ranking window opens: course selection opens in Schedule Scout', short: 'Ranking opens' },
  { date: '2026-11-30', d: 'Nov 30', t: null,       label: 'Application-only course applications due', short: 'App-only courses due' },
  { date: '2026-12-03', d: 'Dec 3',  t: '4:00 PM',  label: 'Ranking window closes: course selection closes in Schedule Scout', short: 'Ranking closes' },
  { date: '2027-01-04', d: 'Jan 4',  t: null,       label: 'Initial schedules released · Add/Drop opens · Temporary Course Viewer in Canvas', short: 'Schedules released' },
  { date: '2027-01-11', d: 'Jan 11', t: '4:00 PM',  label: 'Add/Drop batch processing', short: 'Add/Drop batch' },
  { date: '2027-01-14', d: 'Jan 14', t: '4:00 PM',  label: 'Add/Drop batch processing', short: 'Add/Drop batch' },
  { date: '2027-01-18', d: 'Jan 18', t: '4:00 PM',  label: 'Add/Drop batch processing', short: 'Add/Drop batch' },
  { date: '2027-01-21', d: 'Jan 21', t: '4:00 PM',  label: 'Last Add/Drop batch · automatic processing begins (confirm conditional drops and flagged requests by now)', short: 'Confirm Add/Drop requests' },
  { date: '2027-01-28', d: 'Jan 28', t: '4:00 PM',  label: 'Cross-registration and Independent Project registration deadline', short: 'Cross-reg & IP due' },
  { date: '2027-02-01', d: 'Feb 1',  t: '4:00 PM',  label: 'Add/Drop period ends', short: 'Add/Drop ends' },
]

// Fall 2026 (retrieved 7/1/26) — kept for reference; all past.
const FALL_2026_DEADLINES = [
  { date: '2026-07-15', d: 'Jul 15', t: '11:59 PM', label: 'Application-only course applications due', short: 'App-only courses due' },
  { date: '2026-07-16', d: 'Jul 16', t: '6:00 PM',  label: 'EC Registration webinar', href: 'https://hbs.zoom.us/j/94612230346', soft: true },
  { date: '2026-07-23', d: 'Jul 23', t: '8:00 AM',  label: 'EC Registration webinar', href: 'https://hbs.zoom.us/j/94089539256', soft: true },
  { date: '2026-07-27', d: 'Jul 27', t: '10:00 AM', label: 'Ranking window opens in Schedule Scout', short: 'Ranking opens' },
  { date: '2026-07-27', d: 'Jul 27', t: '3:00 PM',  label: 'Independent Project registration opens', soft: true },
  { date: '2026-08-10', d: 'Aug 10', t: '6:00 PM',  label: 'Ranking window closes — preferences locked', short: 'Ranking closes' },
  { date: '2026-08-17', d: 'Aug 17', t: null,       label: 'Initial schedules released', short: 'Schedules released' },
  { date: '2026-08-28', d: 'Aug 28', t: '6:00 PM',  label: 'Add/Drop batch 1', short: 'Add/Drop batch 1' },
  { date: '2026-09-03', d: 'Sep 3',  t: '6:00 PM',  label: 'Add/Drop batch 2', short: 'Add/Drop batch 2' },
  { date: '2026-09-11', d: 'Sep 11', t: '6:00 PM',  label: 'Add/Drop period ends · IP registration steps due', short: 'Add/Drop ends' },
]

export const DEADLINES_BY_TERM = { 'Fall 2026': FALL_2026_DEADLINES, 'Spring 2027': SPRING_2027_DEADLINES }
export const DEADLINES = DEADLINES_BY_TERM[REGISTRATION_TERM] ?? []

// Scout ranking window for the registration term (null until dates are posted)
export function rankingWindow(items = DEADLINES) {
  const open  = items.find(x => /ranking window opens/i.test(x.label))
  const close = items.find(x => /ranking window closes/i.test(x.label))
  return open || close ? { open, close } : null
}

export function todayKey() {
  const t = new Date()
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`
}

// Index of the first deadline on/after today (-1 when all are past)
export function nextDeadlineIndex(items = DEADLINES) {
  const key = todayKey()
  return items.findIndex(x => x.date >= key)
}

// Next hard (non-soft) deadline, for the nav pill. Null when the season is over.
export function nextHardDeadline() {
  const key = todayKey()
  return DEADLINES.find(x => !x.soft && x.date >= key) ?? null
}
