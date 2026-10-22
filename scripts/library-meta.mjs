// Editable source of truth for the library: what each template is FOR, the spoken cues that call for it,
// worked examples, and the motion (animation library) cues. build-library.mjs renders this into library/.
// Add a template = add its entry here (title, category, preview time) + `use` + `examples`.

const CRM = { kind: 'pipeline', title: 'Active Deals', subtitle: 'Last updated: 5m ago', columns: [
  { name: 'Qualified', count: 16, cards: [{ title: 'Acme Labs', tag: 'Qualified' }, { title: 'Lorem Studio', tag: 'Qualified' }] },
  { name: 'Proposal', count: 8, cards: [{ title: 'Lorem Studio Deal', value: '$45k', tag: 'Proposal Sent' }] },
  { name: 'Negotiation', count: 5, cards: [] }] };

export const META = {
  'glass-card': {
    title: 'Glass Card', category: 'Cards & Panels', t: 2.4, vars: { dur: 3.4 },
    desc: 'One idea at a time: eyebrow, headline with an accent word, and 2-3 supporting rows. The default talking-point graphic.',
    use: {
      when: 'Introduce a single method, step or concept while the speaker explains it. Hold 2.5-3.5 s.',
      cues: ['"method one / two / three"', '"first, second, then"', '"there are N ways"', '"let me break this down"'],
      pairs: ['chapter-pill (advance the step)', 'kinetic-subtitle', 'lower-third (first card only)'],
      avoid: 'More than 3 rows, or a live-software walkthrough: use app-window.'
    },
    examples: [
      { name: 'Steps overview', vars: { kind: 'steps', eyebrow: 'Pipeline', badge: 'Overview', titlePre: 'Add Contacts to', titleAccent: 'Acme CRM', stagger: 0.9, items: [{ icon: 'person-plus', title: '1. Add Manually', desc: 'Direct single contact creation', tag: 'Step 01', active: true }, { icon: 'table', title: '2. CSV Spreadsheet', desc: 'Bulk import database lists', tag: 'Step 02' }, { icon: 'doc', title: '3. Web Lead Form', desc: 'Automated visitor opt-ins', tag: 'Step 03' }], footer: null } },
      { name: 'Rows + callout', vars: { kind: 'rows', eyebrow: 'Method 02', badge: 'Bulk Ingestion', titlePre: 'Import a', titleAccent: 'Spreadsheet', items: [{ left: 'contacts_q4_leads.csv', right: '1,240 Rows' }, { left: 'Column Mapping', right: 'Auto-Matched (100%)', tone: 'good' }], footer: { label: 'Bulk Operations', text: 'Automated tag assignment & smart list sync' } } }
    ]
  },
  'app-window': {
    title: 'App Window', category: 'Cards & Panels', t: 2.2, vars: { at: 14.5, dur: 3.7, layout: 'rail' },
    desc: 'A macOS-style window that hosts ANY mix of panels: pipeline, table, list, stats, chat, text, terminal, image, contact. Panels are data, not code.',
    use: {
      when: 'The speaker is explaining software, a dashboard or a live record: the screen becomes the subject, the speaker drops to a PiP (camera move) or a split rail.',
      cues: ['"let me show you"', '"here\'s how"', '"in the platform / dashboard"', '"open the ..."', '"click ..."'],
      pairs: ['spotlight (point at one panel)', 'contact-card / notification-stack (events)', 'camera: speaker PiP or split rail', 'layout:"rail" puts the headline in the free left column'],
      avoid: 'A single quick fact: use glass-card. Needs a landscape speaker PiP: keep the left column for the headline rail.'
    },
    examples: [
      { name: 'CRM verification', vars: { railNote: 'Open the record and confirm every field synced.' } },
      { name: 'Metrics dashboard', vars: { title: 'Pipeline Analytics', badge: 'LIVE', eyebrow: 'This week', titlePre: 'Speed to lead,', titleAccent: 'measured', railNote: 'Reply time down, bookings up.', cols: '1.2fr 1fr', panels: [
        { kind: 'stats', title: 'Response', items: [{ label: 'Avg reply', value: '38s', sub: 'was 2h 14m', tone: 'accent' }, { label: 'Booked', value: '+318%', tone: 'good' }, { label: 'Leads', value: '1,240' }, { label: 'Show rate', value: '86%' }] },
        { kind: 'table', title: 'Latest leads', columns: ['Name', 'Source', 'Status'], rows: [['Jane Doe', 'Opt-in form', { t: 'Booked', tone: 'good' }], ['John Smith', 'Webinar', { t: 'Replied' }], ['Jane Doe', 'Referral', { t: 'New', tone: 'warn' }], ['John Smith', 'Opt-in form', { t: 'Booked', tone: 'good' }]] }] } },
      { name: 'Workflow + terminal', vars: { title: 'Automation Builder', badge: 'RUNNING', eyebrow: 'Technical proof', titlePre: 'Every lead triggers', titleAccent: 'a workflow', railNote: 'Each step runs without anyone touching it.', cols: '1fr 1fr', panels: [
        { kind: 'list', title: 'Workflow steps', items: [{ icon: 'person-plus', title: 'Lead created', desc: 'Opt-in form submitted', tag: 'Done', tone: 'good' }, { icon: 'doc', title: 'Send SMS', desc: 'Instant text with booking link', tag: 'Done', tone: 'good' }, { icon: 'table', title: 'Qualify', desc: 'AI asks 3 questions', tag: 'Running' }] },
        { kind: 'terminal', title: 'POST /api/v1/dispatch', lines: ['$ curl -X POST /api/v1/dispatch', '{ "lead": "jane.doe", "channel": "sms" }', '200 OK  (212 ms)', '$ tail -f workflow.log', 'qualified: true  slot: 2:00 PM'] }] } },
      { name: 'Conversation + notes', vars: { title: 'Inbox', badge: 'LIVE', eyebrow: 'Conversation', titlePre: 'Replies in', titleAccent: 'seconds', railNote: 'The first reply wins the booking.', cols: '1.1fr 1fr', panels: [
        { kind: 'chat', title: 'Jane Doe', thread: [{ from: 'them', text: 'Hi! I just filled out the form.' }, { from: 'me', text: 'Welcome Jane! Want to book a quick call today?' }, { from: 'them', text: 'Yes, 2 PM works.' }, { from: 'me', text: 'Booked for 2 PM. See you then!' }] },
        { kind: 'text', eyebrow: 'Why it works', heading: 'The first reply wins', body: 'Leads contacted inside five minutes convert far more often.', bullets: ['Instant SMS', 'AI qualification', 'Calendar booking'] }] } },
      { name: 'Screen recording', vars: { title: 'Acme CRM', badge: 'LIVE', eyebrow: 'Walkthrough', titlePre: 'Your', titleAccent: 'real screen', railNote: 'Drop in a screen recording or screenshot.', cols: '1.6fr 1fr', panels: [
        { kind: 'image', src: 'assets/demo/dashboard.svg', caption: 'Active pipeline view' },
        { kind: 'list', title: 'Notice', items: [{ title: 'Stage counts', desc: 'Update in real time' }, { title: 'Auto-sync', desc: '100% matched' }] }] } }
    ]
  },
  'contact-card': {
    title: 'Contact Card', category: 'Cards & Panels', t: 2.2, vars: { dur: 3.4 },
    desc: 'One CRM record with a verified seal and field tiles.',
    use: { when: 'A single record is the proof: a contact, lead, customer or booking.', cues: ['"the contact"', '"this lead"', '"their details"', '"make sure it\'s there"'], pairs: ['notification-stack (event) then contact-card (result)', 'app-window (as a panel)'], avoid: 'Lists of records: use an app-window table or pipeline.' },
    examples: [{ name: 'Verified lead', vars: {} }, { name: 'Customer', vars: { name: 'John Smith', initials: 'JS', verifiedText: 'Paying customer', fields: [{ label: 'Plan', value: 'Pro, annual' }, { label: 'MRR', value: '$297', tone: 'good' }, { label: 'Since', value: 'Mar 2026' }, { label: 'Owner', value: 'John S.' }] } }]
  },
  'lower-third': {
    title: 'Lower Third', category: 'Overlays', t: 1.6, vars: { at: 0.4, dur: 4.6 }, desc: 'Speaker name plate with verified seal.',
    use: { when: 'First 4 s of the video, or whenever a new speaker appears. Once per speaker.', cues: ['video start', '"I\'m ..."', '"joining me today"'], pairs: ['kinetic-subtitle (start 1.8 s)', 'glass-card (after it exits)'], avoid: 'Repeating the same speaker later in the video.' },
    examples: [{ name: 'Host', vars: {} }, { name: 'Guest', vars: { name: 'Jane Doe', role: 'Head of Growth, Acme', initials: 'JD', side: 'right' } }]
  },
  'chapter-pill': {
    title: 'Chapter Pill', category: 'Overlays', t: 12.2, vars: { at: 0, dur: 21.92 }, desc: 'Progress pill. The schedule is data and state changes are seek-safe.',
    use: { when: 'Any video with 2+ named sections. Mount once for the whole video; the schedule moves it.', cues: ['"three ways"', '"step one / two"', 'any structure statement'], pairs: ['glass-card (one per step)'], avoid: 'Single-idea videos under ~15 s.' },
    examples: [{ name: 'Masterclass', vars: {} }, { name: '2 steps', vars: { label: 'Quick Start', steps: ['01', '02', '✓'], initialLabel: '2 Steps', schedule: [{ t: 4, step: 1, label: 'Step 01: Connect' }, { t: 9, step: 2, label: 'Step 02: Launch' }, { t: 15, step: 4, label: 'Done ✓' }] } }]
  },
  'notification-stack': {
    title: 'Notification Stack', category: 'Overlays', t: 1.4, vars: { dur: 3.4 }, desc: 'macOS / iOS stacked notification banner.',
    use: { when: 'An event happens in the story: a lead arrives, a message lands, a payment clears. Drops in with a bouncy spring.', cues: ['"incoming"', '"a notification"', '"you get a text"', '"someone books"'], pairs: ['imessage-phone (the reply)', 'contact-card (the record)'], avoid: 'Static facts: it implies something just happened.' },
    examples: [{ name: 'New lead', vars: {} }, { name: 'Payment', vars: { app: 'Acme Pay', context: '', lead: 'Payment received:', message: '$297.00 from John Smith', icon: 'money', count: 1 } }]
  },
  'spotlight': {
    title: 'Spotlight', category: 'Overlays', t: 1.4, vars: { dur: 3.4 }, desc: 'Dims everything except a target rectangle, with an accent ring.',
    use: { when: 'Point the viewer at one area of a busy screen or app-window while the speaker names it.', cues: ['"notice"', '"look at this"', '"right here"', '"this part"'], pairs: ['app-window (set x/y/w/h to a panel)'], avoid: 'Plain talking-head shots; it needs something to point at.' },
    examples: [{ name: 'Default', vars: {} }]
  },
  'kinetic-subtitle': {
    title: 'Kinetic Subtitles', category: 'Text', t: 12.6, vars: { at: 0, dur: 21.92 }, desc: 'Word-by-word subtitle capsules. Cues are data; *star* the 1-3 punch words.',
    use: { when: 'Always-on pacing for talking-head video. Highlight numbers, verbs and the thesis, never whole sentences.', cues: ['every sentence', 'punch words: numbers, "manually", "contact"'], pairs: ['any card (keep captions at the bottom, cards at the sides)'], avoid: 'Hiding captions behind a PiP; cut a cue when a graphic already shows the same words.' },
    examples: [{ name: 'Masterclass cues', vars: {} }]
  },
  'metric-counter': {
    title: 'Metric Counter', category: 'Data', t: 1.8, vars: { dur: 3.4 }, desc: 'Big tabular number that counts up.',
    use: { when: 'A number is the point of the sentence: percent, seconds, money, growth.', cues: ['"percent", "%"', '"seconds"', '"times"', '"growth", "increase"', 'any dollar amount'], pairs: ['app-window (stats panel for many numbers)'], avoid: 'More than one number at a time; use an app-window stats panel for several.' },
    examples: [{ name: 'Percent', vars: {} }, { name: 'Seconds', vars: { label: 'Average reply', sub: 'was 2h 14m', from: 120, to: 38, suffix: 's', decimals: 0 } }, { name: 'Money', vars: { label: 'Monthly revenue', sub: 'recurring', from: 0, to: 12400, prefix: '$', suffix: '', decimals: 0 } }]
  },
  'chart': {
    title: 'Chart', category: 'Data', t: 2.6, vars: { dur: 4.5 },
    desc: 'Bar or line chart on glass that draws itself: bars grow (or the line draws through its points) while every value counts up. One point is highlighted in the accent.',
    use: { when: 'A trend or a comparison is the point: growth over months, before vs after, us vs them. 3-6 points, hold 4-5 s.', cues: ['"grew from ... to ..."', '"went from ... to ..."', '"month over month"', '"doubled / tripled"', '"compared to last year"'], pairs: ['metric-counter (the headline number after the chart)', 'kinetic-subtitle'], avoid: 'One number (use metric-counter), more than 8 points, or exact tables (use an app-window table).' },
    examples: [
      { name: 'Bars, growth', vars: {} },
      { name: 'Line, revenue', vars: { kind: 'line', side: 'left', eyebrow: 'Monthly revenue', title: 'Steady *compounding*', prefix: '$', suffix: 'K', data: [{ label: 'Q1', value: 8 }, { label: 'Q2', value: 11 }, { label: 'Q3', value: 15 }, { label: 'Q4', value: 24 }] } },
      { name: 'Before vs after', vars: { eyebrow: 'Reply time', title: 'From hours to *seconds*', suffix: ' min', data: [{ label: 'Before', value: 134 }, { label: 'After', value: 0.6 }], decimals: 1, highlight: 1, width: 480 } }
    ]
  },
  'doc-highlight': {
    title: 'Highlighted Source', category: 'Text', t: 2.4, vars: { dur: 5 },
    desc: 'An article on a light page, or a social post on glass, with the key words swept by a highlighter. The page drifts in slowly while it holds. Wrap the highlighted words in *stars*.',
    use: { when: 'The speaker cites proof: a study, a news story, a customer post or a tweet. Show the source, highlight the one line that matters, hold 4-6 s.', cues: ['"according to"', '"a study found"', '"this article says"', '"someone posted"', '"look at this tweet"', '"the headline"'], pairs: ['quote (the takeaway in your own words afterwards)', 'metric-counter (the number from the source)'], avoid: 'Real names, logos or screenshots you have no right to show (retype the text, use the kit\'s placeholder look), or more than one highlight sweep per sentence.' },
    examples: [
      { name: 'Article', vars: {} },
      { name: 'Post', vars: { kind: 'post', side: 'left', body: 'Speed to lead is the only metric I check every morning. *If you reply in minutes, you win the booking.*' } }
    ]
  },
  'step-timeline': {
    title: 'Step Timeline', category: 'Cards & Panels', t: 3.2, vars: { dur: 6 },
    desc: 'A row of numbered steps under the speaker. A blue line runs from step to step and each one lights up when it is spoken. Set marks to the second each step is said.',
    use: { when: 'The speaker walks through a process in order (3-5 steps) and the viewer should see where they are in it. Mount it for the whole walkthrough.', cues: ['"step one / two"', '"first ... then ... finally"', '"here\'s the process"', '"the system has four parts"'], pairs: ['chapter-pill (long videos: one pill, the timeline only during the walkthrough)', 'glass-card (detail on the current step)'], avoid: 'More than 5 steps (labels get cramped), steps with long names (two words each), or a camera move to a corner PiP while it shows: the raised camera window covers the row.' },
    examples: [
      { name: 'Four steps', vars: { eyebrow: 'The system' } },
      { name: 'Three, timed', vars: { steps: ['Record', 'Edit', 'Publish'], marks: [0.6, 2.2, 3.8], dur: 5, width: 960 } }
    ]
  },
  'end-screen': {
    title: 'End Screen', category: 'Titles', t: 2.6, vars: { dur: 12 },
    desc: 'The last 5-20 seconds: the frame blurs and darkens, a title appears, and 16:9 frames plus a subscribe circle mark where you place YouTube\'s own end-screen elements in YouTube Studio.',
    use: { when: 'The sign-off. Mount it for the final 5-20 s (YouTube only allows end screens there), then line up the video and subscribe elements in YouTube Studio over the frames.', cues: ['"watch this one next"', '"see you in the next one"', '"thanks for watching"', '"subscribe"'], pairs: ['title-card outro (an earlier, smaller "up next" card)', 'audio (let the music bed rise under it)'], avoid: 'Anything important in the frames: YouTube draws its own elements on top. Vertical reels (no end screens there). It mounts above captions, the chapter pill and a raised camera window, so end those or let them sit blurred underneath.' },
    examples: [
      { name: 'Two videos', vars: {} },
      { name: 'One video, thumbnail', vars: { layout: 'one', slots: [{ label: 'Watch this next', src: 'assets/demo/dashboard.svg' }] } }
    ]
  },
  'imessage-phone': {
    title: 'iMessage Phone', category: 'Devices', t: 2.4, vars: { dur: 3.4 }, desc: 'iPhone-style iMessage thread with typing indicator.',
    use: { when: 'The story is a text conversation: an auto-reply, an SMS follow-up, a booking exchange.', cues: ['"text", "SMS"', '"message", "reply"', '"the automation responds"'], pairs: ['notification-stack (the trigger)', 'glass-card with aside (phone beside a card)'], avoid: 'Email or chat apps; use an app-window chat panel.' },
    examples: [{ name: 'Auto-reply', vars: {} }]
  },
  'keys': {
    title: 'Keyboard Shortcut', category: 'Overlays', t: 1.6, vars: { dur: 2.5 },
    desc: 'Keycaps that pop in and press as a chord, with an optional caption. Shows what was pressed when the viewer cannot see the keyboard.',
    use: { when: 'The speaker presses or names a shortcut. Show it the moment it is pressed, hold 2-3 s.', cues: ['"press command K"', '"hit ..."', '"use the shortcut"', '"hold shift and ..."'], pairs: ['app-window / screen share (the result of the shortcut)', 'spotlight (where it opened)'], avoid: 'Long sequences of shortcuts back to back; one per beat.' },
    examples: [
      { name: 'Command bar', vars: { keys: ['⌘', 'K'], label: 'Open command bar' } },
      { name: 'Save, three keys', vars: { keys: ['⌘', '⇧', 'S'], label: 'Save a copy' } }
    ]
  },
  'title-card': {
    title: 'Title Card', category: 'Titles', t: 1.8, vars: { dur: 3.5 },
    desc: 'Intro: full-frame blurred scrim with a word-by-word title reveal. Outro: an "Up next" card with a thumbnail and call to action.',
    use: { when: 'Intro on the opening line that names the topic; outro on the sign-off that points to the next video. Hold 3-4 s.', cues: ['"in this video"', '"today we\'re going to"', '"watch this one next"', '"see you in the next one"'], pairs: ['lower-third (after the intro clears)', 'kinetic-subtitle (off during the intro)'], avoid: 'Mid-video section breaks: use transition (chapter). More than one intro per video.' },
    examples: [
      { name: 'Intro', vars: { mode: 'intro', eyebrow: 'Acme CRM tutorial', title: 'Add contacts the *easy* way', subtitle: 'Three methods, under five minutes' } },
      { name: 'Up next', vars: { mode: 'outro', safe: true, eyebrow: 'Up next', title: 'Build your first *workflow*', cta: 'Link in the description' } }
    ]
  },
  'checklist': {
    title: 'Checklist', category: 'Cards & Panels', t: 2.6, vars: { dur: 4.5 },
    desc: 'Recap list that ticks off one item at a time, with a running "N of N" counter.',
    use: { when: 'The speaker sums up the steps just covered, or lists what to have ready. Set stagger to the speaking pace.', cues: ['"to recap"', '"quick recap"', '"make sure you\'ve"', '"before you move on"'], pairs: ['glass-card (the steps earlier)', 'title-card outro (right after)'], avoid: 'More than 5 items, or new information: it is a recap, not a teaching card.' },
    examples: [
      { name: 'Recap', vars: {} },
      { name: 'Prep list, left', vars: { side: 'left', eyebrow: 'Before you start', title: 'Have these ready', items: ['A list of contacts', 'Your booking link', 'A form template', 'Ten minutes'], stagger: 0.55 } }
    ]
  },
  'quote': {
    title: 'Pull Quote', category: 'Text', t: 2.6, vars: { dur: 4 },
    desc: 'One key line on glass: accent quotation mark, word-by-word reveal, punch words in blue, attribution last.',
    use: { when: 'The speaker says the line worth remembering (the thesis), or quotes a customer.', cues: ['"the one thing to remember"', '"as one client put it"', '"here\'s the rule"', 'the thesis sentence'], pairs: ['camera punch-in (same beat)', 'kinetic-subtitle (cut that cue)'], avoid: 'More than ~20 words, or more than one quote per minute.' },
    examples: [
      { name: 'Thesis', vars: {} },
      { name: 'Customer quote, right', vars: { side: 'right', text: 'We stopped losing leads *overnight*.', attribution: 'Jane Doe', role: 'Owner, Acme Dental' } }
    ]
  },
  'transition': {
    title: 'Transition', category: 'Transitions', t: 0.4, vars: { at: 0, dur: 0.8 },
    desc: 'Full-frame transition library over a cut: dip, flash, blur, glass-wipe, iris, light-sweep, chapter. The cut sits at at + dur/2; clear at both ends.',
    use: {
      when: 'Cover a cut in the footage: put the cut at the midpoint (at + dur/2). dip = calm scene or time change; flash = energetic reveal (sparingly); blur = soft jump cut in the same setup; glass-wipe = moving to a new screen or app, direction = travel; iris = focusing in on a detail or closing a topic; light-sweep = upbeat "next up" or a win; chapter = named section break (set dur 1.4-2 s).',
      cues: ['"next"', '"now let\'s open / switch to ..."', '"moving on"', '"later that day"', '"and here\'s the result"', '"part two"'],
      pairs: ['chapter-pill (advance on the chapter kind)', 'camera reframe right after the cut', 'glass-card on the new section'],
      avoid: 'Stacking transitions on every cut (most cuts need none), and more than one flash per video. Never on a mid-sentence jump cut.'
    },
    examples: [
      { name: 'Dip to black', vars: { kind: 'dip', dur: 1.0 } },
      { name: 'Flash', vars: { kind: 'flash', dur: 0.5 } },
      { name: 'Blur-through', vars: { kind: 'blur', dur: 0.8 } },
      { name: 'Glass wipe', vars: { kind: 'glass-wipe', dur: 1.0, direction: 'right' } },
      { name: 'Iris', vars: { kind: 'iris', dur: 1.0 } },
      { name: 'Light sweep', vars: { kind: 'light-sweep', dur: 1.0 } },
      { name: 'Chapter break', vars: { kind: 'chapter', dur: 1.6, eyebrow: 'Chapter 2', title: 'Import your contacts' } }
    ]
  },
  'before-after': {
    title: 'Before / After', category: 'Cards & Panels', t: 2.2, vars: { dur: 5 },
    desc: 'Glass-framed comparison: a divider with a glass handle sweeps across, revealing the after image over the before.',
    use: { when: 'The speaker contrasts the old way with the new result: a cleanup, a redesign, a messy sheet turned into a pipeline. Hold 4-6 s. On full-frame talking head use side left/right with width 800-900.', cues: ['"before / after"', '"this is what it looked like"', '"compare that to"', '"from this... to this"', '"the old way"'], pairs: ['camera: speaker PiP while it plays', 'metric-counter (the improvement in numbers)'], avoid: 'Images with different aspect ratios (set aspect), or results with no visual difference.' },
    examples: [{ name: 'Spreadsheet to CRM', vars: {} }, { name: 'Side, custom labels', vars: { side: 'left', width: 900, top: 260, beforeLabel: 'Old sheet', afterLabel: 'Acme CRM' } }]
  },
  'link-chip': {
    title: 'Link Chip', category: 'Overlays', t: 1.6, vars: { dur: 4 },
    desc: 'Glass pill with an accent icon, a call to action and a URL. Bouncy entrance, small icon nudge.',
    use: { when: 'The speaker points the viewer to a resource: description link, download, booking page. 3-5 s.', cues: ['"link in the description"', '"grab the template"', '"I\'ll put it below"', '"go to acme.com"'], pairs: ['kinetic-subtitle (captions bottom-centre, chip bottom-right)'], avoid: 'Long URLs (use a short path) or more than one chip on screen.' },
    examples: [{ name: 'Description link', vars: {} }, { name: 'Booking', vars: { text: 'Book a free call', url: 'acme.com/book', icon: 'calendar', side: 'left' } }]
  },
  'fast-forward': {
    title: 'Fast-Forward Badge', category: 'Overlays', t: 1.4, vars: { dur: 3 },
    desc: 'Glass pill with a pulsing fast-forward glyph and a speed label in tabular figures, shown while footage is sped up.',
    use: { when: 'Mount for exactly the span where footage is sped up or a long wait is compressed (installs, imports, loading).', cues: ['"let me speed this up"', '"this takes a minute"', '"skipping ahead"', '"while it loads"'], pairs: ['transition blur (out of the sped-up span)'], avoid: 'Real-time footage, or spans under ~1.5 s.' },
    examples: [{ name: '2x', vars: {} }, { name: 'Skip ahead', vars: { label: '8×', caption: 'Skipping the import', side: 'left' } }]
  },
  'title-behind': {
    title: 'Title Behind You', category: 'Titles', t: 1.8, vars: { dur: 3.5 }, behind: true,
    desc: 'Big type that sits BEHIND the speaker: it needs the transparent cutout (npm run cutout) above it. Mount it at z-index 30, under the cutout at 50. Its text is marked as intentionally covered, so the layout check accepts it. Centres itself on the upper head from the face track.',
    use: { when: 'The one line the video hangs on: the hook, the thesis, a big number or promise. Hold 3-4 s while the speaker keeps talking in front of it.', cues: ['"here is the thing"', '"the one idea"', '"the secret is"', '"say less, show more"', 'the hook line'], pairs: ['kinetic-subtitle (captions bottom-centre)', 'a scene or gradient background (projects/speaker-cutout)'], avoid: 'Without the cutout (the title would sit on top of your face), or more than one per minute.' },
    examples: [{ name: 'Two lines', vars: {} }, { name: 'Big number', vars: { text: '3x|*faster*', size: 300, dur: 3.5 } }]
  },
  'progress-bar': {
    title: 'Progress Bar', category: 'Overlays', t: 1.5, vars: { dur: 3 },
    desc: 'A thin glass track with a fill that is exactly as wide as the elapsed part of its duration. Mount it for the whole video.',
    use: {
      when: 'A reel or a step-by-step video where the viewer should feel how far along they are, or a countdown to the ending ask. Mount for the full length.',
      cues: ['"in 60 seconds"', '"three steps"', '"stay to the end"', 'a numbered list'],
      pairs: ['kinetic-subtitle', 'chapter-pill (long-form) or a step card'],
      avoid: 'Videos over about 90 s (the fill barely moves), or on top of the platform header: keep it inside the top safe zone line.'
    },
    examples: [{ name: 'Top (default)', vars: {} }, { name: 'Bottom, own colour', vars: { edge: 'bottom', color: '#30d158', thickness: 12 } }]
  },
  'pointer': {
    title: 'Pointer', category: 'Overlays', t: 1.4, vars: { dur: 3.4, x: 1460, y: 420 },
    desc: 'An arrow or a ring that points at ONE exact spot on the frame, with an optional label. The arrow pushes toward the target; the ring pulses.',
    use: {
      when: 'The speaker says "look at this", "right here", "this button" and the thing is on the footage or a screen. Set x and y to the spot. 2-4 s.',
      cues: ['"look at this"', '"right here"', '"see this button"', '"notice the number"'],
      pairs: ['kinetic-subtitle', 'spotlight (dim everything else)'],
      avoid: 'No real target (an arrow at empty space reads as noise), or more than one on screen.'
    },
    examples: [{ name: 'Arrow from below', vars: { x: 1460, y: 420, from: 'down', label: 'Look here' } }, { name: 'Ring', vars: { kind: 'ring', x: 1460, y: 460, label: 'This one', from: 'down' } }]
  },
  'sticker': {
    title: 'Sticker', category: 'Overlays', t: 1.6, vars: { dur: 3, x: 960, y: 400 },
    desc: 'A bold tilted sticker with an icon and a short word. Bouncy pop, one small wobble.',
    use: {
      when: 'A short label that adds attitude or a status: NEW, FREE, WARNING, STEP 2, TIP. 2-3 s, placed beside the face, not on it.',
      cues: ['"brand new"', '"for free"', '"careful"', '"pro tip"', '"step two"'],
      pairs: ['kinetic-subtitle', 'metric-counter'],
      avoid: 'Sentences. Two words at most. Do not stack stickers.'
    },
    examples: [{ name: 'New', vars: {} }, { name: 'Tip', vars: { text: 'Pro tip', icon: 'bolt', color: '#30d158', rotate: 5 } }]
  },
  'media-panel': {
    title: 'Media Panel', category: 'Cards & Panels', t: 1.6, vars: { dur: 3.4 },
    desc: 'A full-width panel that slides in from the top or bottom edge and returns the same way. An image, or a colour panel with a title and a caption.',
    use: {
      when: 'Show proof or an example without leaving the speaker: a screenshot, a chart, a result. The speaker stays in the other part of the frame. 3-4 s with a readable hold.',
      cues: ['"here is the result"', '"look at the numbers"', '"for example"', '"this is what it looks like"'],
      pairs: ['kinetic-subtitle (keep captions in the part that stays free)', 'pointer'],
      avoid: 'Setting a fixed height over the face (height 0 shortens the strip or moves it to the other edge to clear the head). Videos in the panel are not supported, use an image.'
    },
    examples: [{ name: 'Top, colour', vars: {} }, { name: 'Bottom, own colours', vars: { edge: 'bottom', title: 'Before and after', caption: 'Same video, new framing', from: '#30d158', to: '#0a3d1c' } }]
  },
};

// The animation library: when to reach for which MOTION (camera, spring, preset). Rows render as a cheat-sheet.
export const MOTION = [
  { cue: 'Thesis, punchline, emotional emphasis', motion: 'Camera punch-in 1.15-1.25x + edge-defocus pulse', how: 'camera.js move {scale: 1.2}; never hold a tight punch-in more than 5 s without a reframe' },
  { cue: 'Explaining software, metrics or a diagram', motion: 'Speaker PiP, 16:9, on the page margin', how: 'camera.js move {win, fit:"frame", front:true} or __hfGlass.dockPiP; pair with app-window layout:"rail"' },
  { cue: 'Long UI walkthrough or a portrait speaker', motion: 'Split-stage rail (speaker left, app right)', how: '__hfGlass.splitStage: face-centred portrait crop, no re-crop while it morphs' },
  { cue: 'Conclusion, summary, call to action', motion: 'Back to full-bleed + 1.2x punch-in', how: 'camera.js move {win:"full", scale:1.2}; speaker returns to eye contact' },
  { cue: 'A card or graphic arrives', motion: 'snappy spring from the side AWAY from the face (0.6 s), exit power2.in 0.35 s', how: '__hfGlass.ease.snappy; templates with safe:true place themselves' },
  { cue: 'Something happens (event, alert)', motion: 'bouncy drop-in, 4.6% overshoot', how: '__hfGlass.ease.bouncy via notification-stack / chat bubbles' },
  { cue: 'A number is spoken', motion: 'Counter roll 1.4 s, smooth, tabular figures', how: 'metric-counter (or a stats panel)' },
  { cue: 'One word matters', motion: 'Punch word: blue + scale 1.1, once per cue', how: 'kinetic-subtitle *word*; 1-3 words per sentence' },
  { cue: 'Look at this part', motion: 'Spotlight dim 0.55 + accent ring', how: 'spotlight template over an app-window panel' },
  { cue: 'Next step in a list', motion: 'Chapter pill advances, new card replaces the old one', how: 'chapter-pill schedule + glass-card, one card at a time' },
  { cue: 'SCREEN SHARE: pointing at a control, field or button', motion: 'Zoom to the target 1.5-1.9x (spring 0.7 s); PiP tucks to 0.7x', how: 'projects/screen-share/share.js zooms: [{t, x, y, z}]; zoom OUT ({t, z:1}) before the next topic' },
  { cue: 'SCREEN SHARE: reading small text or a modal', motion: 'Zoom 2.0-2.5x, hold 2-4 s', how: 'Only for text too small at 1080p; never hold a tight zoom without cursor activity' },
  { cue: 'SCREEN SHARE: switching apps or tabs', motion: 'Back to overview (z:1) first, then the next zoom', how: 'Avoid chained zoom-to-zoom jumps; a reset in between reads as a cut' },
  { cue: 'SCREEN SHARE: speaker talks without touching the screen', motion: 'Overview, PiP at rest size (1.0x)', how: 'PiP stays bottom-left on the margin; never move it to another corner' },
  { cue: 'SCREEN SHARE: a zoom holds longer than ~2 s', motion: 'Slow drift: +3.5% push-in on the same point until the next keyframe', how: 'share.js drift: true (or { amount, minHold }); a static zoom looks frozen' },
  { cue: 'SCREEN SHARE: "click this", "this button", "right here"', motion: 'Callout: accent ring + label pill, locked to the spot through zooms', how: 'share.js callouts: [{ t, end, x, y, w, h, label, side }] in screen 0-1 coords; usually inside a zoom' },
  { cue: 'SCREEN SHARE: "look at this section", "notice"', motion: 'Focus dim: everything except the region darkens to 55%', how: 'share.js focus: [{ t, end, x, y, w, h, dim }]; softer than a callout, for areas not buttons' },
  { cue: 'SCREEN SHARE: an email, API key, phone number or client name is visible', motion: 'Redact: frosted blur (or solid) box that follows every zoom', how: 'share.js redact: [{ x, y, w, h }] (whole video) or with t/end; run cue-plan to catch spoken ones' },
  { cue: 'SCREEN SHARE: talking straight to the viewer (intro, opinion, sign-off)', motion: 'Webcam swap: the card grows to full screen, then back', how: "share.js cam: [{ t, mode: 'full' }, { t, mode: 'pip' }]; no re-crop, face stays centred" },
  { cue: 'SCREEN SHARE: dense screen, the card covers content', motion: 'Hide webcam: card slides down and out, returns on the next topic', how: "share.js cam: [{ t, mode: 'hide' }, { t, mode: 'pip' }]" },
  { cue: 'A pause or filler was cut (jump cut)', motion: 'Jump-cut punch: framing alternates 1.0 / 1.06 at each cut', how: 'node scripts/auto-trim.mjs <voice file>, then paste its cuts into share.js cuts or camera.js cuts' },
  { cue: 'Section change, new app or screen, a cut that should feel intended', motion: 'Transition over the cut (cut at the midpoint): blur 0.8 s by default, glass-wipe for a new screen, chapter 1.6 s for a named section', how: 'transition template, kind = dip | flash | blur | glass-wipe | iris | light-sweep | chapter; z-index 90; most cuts need none' },
  { cue: 'SPEAKER CUTOUT: the video needs a place (an office, a studio, a living room)', motion: 'Scene background matched to your camera angle, soft focus, slight parallax when you move', how: 'npm run cutout -- <video>, npm run backdrop -- <video> --scene office (measures your framing and light, writes the image prompt), then cutout.js backgrounds: [{ kind: "scene", src }]' },
  { cue: 'SPEAKER CUTOUT: the hook line, the one idea, a big number', motion: 'Title BEHIND the head, rising line by line while you talk in front of it', how: 'title-behind template at z-index 30 under the cutout (50); centres on the upper head from the face track' },
  { cue: 'SPEAKER CUTOUT: switching topic or mood', motion: 'Background crossfade (0.8 s): room to studio colour to evening room', how: 'cutout.js backgrounds: later entries fade in over the earlier ones' },
  { cue: 'SPEAKER CUTOUT: making room for a card or number', motion: 'Speaker glides aside and scales down, the room drifts a fraction (parallax)', how: 'cutout.js moves: [{ t, dur, x, scale }] and parallax: 0.12; mount the card on the freed side' },
  { cue: 'Breath, filler, mid-sentence pause', motion: 'No motion', how: 'Never zoom or move graphics mid-breath; trim dead air > 0.4 s instead' }
];
