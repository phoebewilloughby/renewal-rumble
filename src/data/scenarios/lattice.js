// Lattice Partners — Sarah Wexler, MD, Mid-Market PE, $800M AUM
// Difficulty: Easy (starts 65%) | Color: Burnt-orange
// Hidden trait: Burnout signals in Ch1 unlocks empathetic options

const latticeScenarios = [

  // ─── CHAPTER 1: ONBOARDING ───────────────────────────────────────────────

  {
    id: 'lattice-ch1-1',
    clientId: 'lattice',
    chapter: 1,
    setup:
      'Kickoff call with Sarah Wexler. She joins 8 minutes late, camera off, mutters an apology. She mentions she just got off a board call and is "barely keeping her head above water" since two IR team members left last quarter. She wants to know what she needs to do to get value from iConnections "without adding more to my plate."',
    questionText:
      'Sarah has opened the door wide. How do you frame the onboarding process?',
    answers: [
      {
        label:
          'Tell her the onboarding is mostly handled by your team — you\'ll send one short checklist, pre-fill what you can, and book a 20-min setup call to handle the rest live.',
        type: 'optimal',
        probabilityDelta: 15,
        coaching:
          'Nailed it. You heard "don\'t add to my plate" and responded with "we\'ll carry the plate." That\'s the move with a burned-out client. The one-pager + live setup call removes friction and builds trust fast.',
      },
      {
        label:
          'Walk her through the full onboarding deck — profile setup, event registration, allocator matching, and the analytics dashboard — so she knows everything available to her.',
        type: 'suboptimal',
        probabilityDelta: -7,
        coaching:
          'She told you she\'s drowning and you handed her a life-preserver manual. Save the full feature tour for Month 2 when she\'s breathing again. Lead with relief, not information.',
      },
      {
        label:
          'Ask her to fill out the onboarding form this week so you can get her profile live before the next event window.',
        type: 'trap',
        probabilityDelta: -18,
        coaching:
          'You just gave a burned-out person homework. She\'s going to ghost you before the form loads. Never hand a task to Sarah — carry it yourself and ask only what you absolutely cannot avoid.',
      },
      {
        label:
          'Acknowledge the staffing situation and ask who else on her team might be able to handle onboarding tasks.',
        type: 'acceptable',
        probabilityDelta: 3,
        coaching:
          'Not wrong — knowing her bench is useful — but asking her to delegate right now just creates another coordination task for her. Better to absorb the work yourself first, then surface a secondary contact later.',
      },
    ],
    optionalHook: 'burnout',
  },

  {
    id: 'lattice-ch1-2',
    clientId: 'lattice',
    chapter: 1,
    setup:
      'Two days after kickoff, Sarah hasn\'t responded to your onboarding email. You see she opened it twice but never replied. Her profile is 30% complete. There\'s an allocator event in 6 weeks that\'s a strong fit for her fund strategy.',
    questionText: 'How do you follow up with Sarah?',
    answers: [
      {
        label:
          'Send a 3-line text-style email: "Hey Sarah — I pre-filled your profile based on your deck. Two things need your eyes: fund size and GP commitment. Can I grab 10 min this week to knock it out?"',
        type: 'optimal',
        probabilityDelta: 14,
        coaching:
          'This is the playbook. You did work before asking. The email is tiny. The ask is tiny. You\'re not adding to her plate — you\'re just asking her to sign off. Sarah responds to this.',
      },
      {
        label:
          'Send a detailed email summarizing what\'s still needed for onboarding, the event opportunity, and what she\'ll miss if her profile isn\'t complete.',
        type: 'suboptimal',
        probabilityDelta: -8,
        coaching:
          'Walls of text are Sarah\'s kryptonite. She opened your last email twice and didn\'t reply — that\'s a signal the email was already too much. Shorter is always better here.',
      },
      {
        label:
          'Call her directly. Leave a voicemail if she doesn\'t pick up.',
        type: 'acceptable',
        probabilityDelta: 2,
        coaching:
          'A call can work, but Sarah is "barely keeping her head above water" — an unscheduled call can feel like an ambush. Save the phone for genuine urgency. A lean email is less disruptive.',
      },
      {
        label:
          'Wait another week before following up — you don\'t want to seem pushy.',
        type: 'trap',
        probabilityDelta: -20,
        coaching:
          'You\'re six weeks from an event. If you wait another week, her window for meaningful event prep closes. Burned-out clients don\'t reward patience — they disappear. Prompt, low-friction nudges are the answer.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'lattice-ch1-3',
    clientId: 'lattice',
    chapter: 1,
    setup:
      'Sarah\'s profile is finally live. She asks you on a quick call: "What should I actually do first — I don\'t have time to learn everything." She has about 15 minutes before her next call.',
    questionText: 'What\'s your answer?',
    answers: [
      {
        label:
          'Give her one thing: "Approve the three allocator matches we already queued up for you. I\'ll draft the intro notes — you just say yes or no." Everything else can wait.',
        type: 'optimal',
        probabilityDelta: 17,
        coaching:
          'One action, zero learning curve, maximum momentum. You\'re not teaching her to fish — you\'re handing her a fish. That\'s exactly what Sarah needs in Month 1.',
      },
      {
        label:
          'Walk her through the dashboard, show her the search filters, and explain how to build her own shortlist.',
        type: 'trap',
        probabilityDelta: -15,
        coaching:
          'She said she has 15 minutes and no time to learn things. A dashboard tour is the wrong answer by every metric. You\'ve now used her 15 minutes and given her homework. She will not do the homework.',
      },
      {
        label:
          'Send her a quick-start guide after the call so she can refer to it at her own pace.',
        type: 'suboptimal',
        probabilityDelta: -5,
        coaching:
          'A guide is better than a tour, but it\'s still an artifact she has to read. The highest-leverage move is to remove decision-making from her altogether. Do the work; present the output.',
      },
      {
        label:
          'Ask her what her top priority is for the next 90 days so you can align iConnections to that goal.',
        type: 'acceptable',
        probabilityDelta: 4,
        coaching:
          'Good instinct — knowing her north star helps you prioritize — but with 15 minutes on the clock, skip the discovery and go straight to the win. Diagnose priorities on a dedicated call, not a squeeze session.',
      },
    ],
    optionalHook: 'burnout',
  },

  {
    id: 'lattice-ch1-4',
    clientId: 'lattice',
    chapter: 1,
    setup:
      'During onboarding setup, you notice Sarah\'s fund materials are generic — her one-pager uses boilerplate language and doesn\'t highlight Lattice\'s differentiated mid-market focus. You know allocators respond much better to crisp, specific positioning.',
    questionText: 'Do you flag the materials issue, and how?',
    answers: [
      {
        label:
          'Flag it gently: "Quick observation — I pulled up your one-pager and I think we can sharpen the mid-market angle to get better allocator traction. Want me to mark up a draft and send it over for your team to refine?"',
        type: 'optimal',
        probabilityDelta: 13,
        coaching:
          'You spotted something real, offered to do the work, and kept it as a "want to" not a "you need to." This is CSM advisory at its best. Sarah will love that you noticed something her overloaded team missed.',
      },
      {
        label:
          'Don\'t mention it — your job is platform access, not fund marketing.',
        type: 'trap',
        probabilityDelta: -16,
        coaching:
          'Generic materials tank allocator response rates, which tanks her event outcomes, which tanks your renewal. Great CSMs know that the client\'s success upstream is their problem too. Say something.',
      },
      {
        label:
          'Tell her the one-pager needs significant work before she\'ll get good allocator meetings.',
        type: 'suboptimal',
        probabilityDelta: -6,
        coaching:
          'Technically true, tactically rough. "Needs significant work" lands as criticism when she\'s already stretched thin. Offer to help, not a verdict.',
      },
      {
        label:
          'Note it internally and bring it up on your Month 2 check-in when she\'s more settled.',
        type: 'acceptable',
        probabilityDelta: 3,
        coaching:
          'Not terrible — timing matters — but if she\'s using those materials at an event in 6 weeks, Month 2 is too late. Flag it now, softly, with a solution attached.',
      },
    ],
    optionalHook: null,
  },

  // ─── CHAPTER 2: PRE-EVENT PREP ────────────────────────────────────────────

  {
    id: 'lattice-ch2-1',
    clientId: 'lattice',
    chapter: 2,
    setup:
      'Sarah\'s first event is four weeks out. You send her the allocator match list — 22 names who fit her strategy. She replies three days later: "This is great, what do I need to do with these?"',
    questionText: 'How do you structure the pre-event prep with Sarah?',
    answers: [
      {
        label:
          'Draft intro notes for the top 8 highest-fit allocators, send Sarah a one-paragraph summary of each with a simple "approve / pass" toggle, and handle all the logistics behind the scenes.',
        type: 'optimal',
        probabilityDelta: 16,
        coaching:
          'Eight meetings > twenty-two chaos. You curated, you drafted, you made her job binary. This is the template for every pre-event cycle with Sarah. She will forward your emails internally saying "this is why we pay for this."',
      },
      {
        label:
          'Send her the full list of 22 with her profile match scores and ask her to rank them by priority.',
        type: 'suboptimal',
        probabilityDelta: -8,
        coaching:
          'A 22-item ranking exercise is a task. Sarah won\'t do it. The list will sit in her inbox until the event window closes. You have to make the curation decision — then ask for her sign-off.',
      },
      {
        label:
          'Schedule a 45-minute strategy call to go through the allocator list together and decide on approach.',
        type: 'trap',
        probabilityDelta: -17,
        coaching:
          'A 45-minute call about a list she could have reviewed in 10 minutes of async? She\'s going to cancel. Or worse, attend resentfully and zone out. Respect her calendar like it\'s made of gold.',
      },
      {
        label:
          'Tell her to review the list and come back with questions — the matching scores are self-explanatory.',
        type: 'trap',
        probabilityDelta: -19,
        coaching:
          'Oof. "It\'s self-explanatory" is the CSM equivalent of "have you tried turning it off and on again." Sarah is paying for expertise and white-glove service, not a link and a shrug.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'lattice-ch2-2',
    clientId: 'lattice',
    chapter: 2,
    setup:
      'Sarah approves 6 of your 8 recommended allocator meetings. She then asks: "Can you just handle the scheduling? I don\'t have bandwidth to go back and forth on calendar stuff."',
    questionText: 'How do you respond?',
    answers: [
      {
        label:
          '"Absolutely — I\'ll coordinate directly with the allocators and send you a consolidated calendar block with prep notes for each meeting the day before. You just show up."',
        type: 'optimal',
        probabilityDelta: 18,
        coaching:
          'This is the golden response. You said yes, you took the work, and you added proactive prep notes she didn\'t ask for but will love. Sarah just became a lifer if you execute on this.',
      },
      {
        label:
          '"I can facilitate the intros but the actual scheduling needs to come from your side — allocators expect to hear from the GP directly."',
        type: 'suboptimal',
        probabilityDelta: -5,
        coaching:
          'There\'s some truth here, but this is the wrong moment for it. Sarah asked you to take something off her plate. Find a workaround — use calendar links, coordinate with the allocator\'s EA — before pushing it back.',
      },
      {
        label:
          'Agree to help, then send her a scheduling link to share with allocators herself.',
        type: 'trap',
        probabilityDelta: -15,
        coaching:
          'You said "I\'ll help" and then handed her a task. That\'s the bait-and-switch she hates most. If you\'re going to help, actually help — don\'t just change the packaging on the homework.',
      },
      {
        label:
          '"Of course — can you send me your availability for the event week so I can block the right slots?"',
        type: 'acceptable',
        probabilityDelta: 4,
        cooling:
          'This is acceptable — you need her availability. But one step better is to pull her availability from the event registration, propose blocks, and ask her to confirm rather than starting from scratch.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'lattice-ch2-3',
    clientId: 'lattice',
    chapter: 2,
    setup:
      'One week before the event, Sarah hasn\'t opened the prep packet you sent. She sends you a Slack message at 9pm: "Sorry, things have been insane. Am I ready for next week?"',
    questionText: 'It\'s 9pm. How do you respond?',
    answers: [
      {
        label:
          'Reply within the hour: "You\'re ready. Six meetings confirmed, I\'ll send you a one-page brief for each the morning of. The only thing I need from you: which outcome matters most — LP commitments or relationships for Fund III?"',
        type: 'optimal',
        probabilityDelta: 15,
        coaching:
          'Responding at 9pm to a burned-out client sends a signal: I\'ve got you. The short answer ("you\'re ready") relieves anxiety immediately. The one strategic question shows you\'re thinking bigger. Perfect.',
      },
      {
        label:
          'Reply in the morning — it can wait and you don\'t want to set the expectation that you\'re available 24/7.',
        type: 'acceptable',
        probabilityDelta: 2,
        coaching:
          'Reasonable boundary, but this particular message — "am I ready?" — is an anxiety check. A 60-second reply tonight goes a long way. You can still set expectations around off-hours availability generally.',
      },
      {
        label:
          'Send a summary of everything still outstanding and ask her to review the prep packet before the event.',
        type: 'trap',
        probabilityDelta: -20,
        coaching:
          'She asked if she\'s ready and you replied with a to-do list. At 9pm. The day before the event. This will spike her stress and she\'ll blame you for it. Lead with reassurance, not remediation.',
      },
      {
        label:
          '"Don\'t worry! Let\'s hop on a quick call tomorrow morning to run through everything."',
        type: 'suboptimal',
        probabilityDelta: -6,
        coaching:
          'Adding a morning call to a burned-out person\'s already-packed schedule is a generous offer that will feel like an obligation. Answer her question directly and asynchronously.',
      },
    ],
    optionalHook: null,
  },

  // ─── CHAPTER 3: EVENT DAY ─────────────────────────────────────────────────

  {
    id: 'lattice-ch3-1',
    clientId: 'lattice',
    chapter: 3,
    setup:
      'Event morning. Sarah\'s 11am meeting cancels last-minute. She has a 90-minute gap until her next scheduled meeting. She texts you: "Got a hole in my schedule — anything I should do?"',
    questionText: 'You have 90 minutes and a free Sarah. What\'s the play?',
    answers: [
      {
        label:
          'Book one specific, pre-vetted allocator who matches Lattice\'s strategy and quietly dropped off her schedule. Send Sarah a two-line brief and walk her to the iConnections networking lunch so she can make one warm connection while eating.',
        type: 'optimal',
        probabilityDelta: 15,
        coaching:
          'This is from the spec and it\'s exactly right. One meeting (not a scramble) + a warm ambient environment (lunch) = productive and low-effort. You used the gap without overwhelming her.',
      },
      {
        label:
          'Check the event app and send Sarah a list of 5-6 allocators attending who might be worth approaching.',
        type: 'suboptimal',
        probabilityDelta: -7,
        coaching:
          'A list of 6 names to cold-approach in a 90-minute gap sounds simple. It isn\'t. Sarah will stare at the list, freeze on who to approach first, and spend the 90 minutes at the coffee station. Give her one.',
      },
      {
        label:
          'Tell her to use the time to review her afternoon meeting notes and recharge.',
        type: 'acceptable',
        probabilityDelta: 2,
        coaching:
          'Not the worst advice — a burned-out person who needs 20 minutes of quiet is better than a burned-out person grinding through a forced networking sprint. But you had a real opportunity here and left it on the table.',
      },
      {
        label:
          'Scramble to fill her schedule with as many impromptu meetings as possible — gaps are wasted time.',
        type: 'trap',
        probabilityDelta: -17,
        coaching:
          'Maximize meetings ≠ maximize outcomes. Burned-out people in back-to-back unplanned meetings give terrible impressions. One great meeting beats five rushed handshakes every time.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'lattice-ch3-2',
    clientId: 'lattice',
    chapter: 3,
    setup:
      'During the event, Sarah texts you mid-afternoon: "One of my allocator meetings was a disaster. The guy clearly had no idea what mid-market PE was. Why was he on my list?"',
    questionText: 'Sarah is frustrated. The match quality was off on one meeting. How do you respond?',
    answers: [
      {
        label:
          '"That\'s on me — I should have caught that he recently shifted to large-cap. I\'m pulling his profile now. For the rest of today, the 3pm and 4:30pm meetings are genuinely great fits — I\'ll send you a quick line on why before each one."',
        type: 'optimal',
        probabilityDelta: 14,
        coaching:
          'You owned it, you didn\'t over-explain, and you pivoted immediately to the next win. That\'s the response of a CSM who has the client\'s back. Sarah will feel better walking into the 3pm meeting.',
      },
      {
        label:
          'Apologize profusely and promise to do better next time.',
        type: 'suboptimal',
        probabilityDelta: -5,
        coaching:
          'Apology without a pivot is noise. Sarah doesn\'t need a feelings conversation in the middle of an event — she needs the next two meetings to go well. Acknowledge fast, move faster.',
      },
      {
        label:
          'Explain that matching is based on self-reported allocator preferences and some variation is expected.',
        type: 'trap',
        probabilityDelta: -18,
        coaching:
          'You just blamed the algorithm to a frustrated client. "Expected variation" sounds like a fine-print defense. Sarah will screenshot this and share it with your renewal opponent at budget time.',
      },
      {
        label:
          '"Let me look into it — can you tell me more about what happened in the meeting?"',
        type: 'acceptable',
        probabilityDelta: 1,
        coaching:
          'Information-gathering is useful, but this isn\'t the moment. She\'s between meetings and frustrated. Asking her to debrief is adding work. Take the note, dig into it yourself, and follow up tonight.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'lattice-ch3-3',
    clientId: 'lattice',
    chapter: 3,
    setup:
      'End of day. Sarah had 5 meetings. Two were great, two were average, one was rough (the bad match). She\'s tired and heading to the hotel. She says goodbye and mentions she has "a ton of follow-ups to write tonight."',
    questionText: 'How do you close out the event day with Sarah?',
    answers: [
      {
        label:
          '"Don\'t write those follow-ups tonight — send me the names and I\'ll draft them for you by 8am tomorrow. You can tweak and send. Go get some rest."',
        type: 'optimal',
        probabilityDelta: 16,
        coaching:
          'This is the move. You just took the thing she was dreading most off her plate, the night of the event. She will remember this offer in her renewal decision. Follow through and the drafts need to be genuinely good.',
      },
      {
        label:
          'Send her a follow-up email template she can use for each meeting.',
        type: 'suboptimal',
        probabilityDelta: -6,
        coaching:
          'A template is helpful but it\'s still work she has to do tonight. The optimal play is to fully absorb the task. Templates are training wheels — she\'s not in training mode right now, she\'s in survival mode.',
      },
      {
        label:
          'Thank her for a great day and tell her you\'ll connect next week to debrief.',
        type: 'acceptable',
        probabilityDelta: 3,
        coaching:
          'Pleasant and appropriate, but you left a massive help-offer on the table. "I\'ll write your follow-ups" is a trust-building moment most CSMs miss. Don\'t miss it.',
      },
      {
        label:
          'Remind her that she should send follow-ups within 24 hours or the relationship momentum drops off.',
        type: 'trap',
        probabilityDelta: -16,
        coaching:
          'A burned-out person just told you she has a ton to do tonight and you responded with urgency guilt. Never lecture an exhausted client about best practices when you could just help them instead.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'lattice-ch3-4',
    clientId: 'lattice',
    chapter: 3,
    setup:
      'During the event networking dinner, Sarah pulls you aside and says: "I know I\'ve been hard to reach. Two of my partners are pushing to cut discretionary spend next quarter — iConnections might be on the list. Is there any data you can pull to help me defend this?"',
    questionText: 'This is an early renewal warning signal. How do you respond?',
    answers: [
      {
        label:
          '"Yes — let me build you a one-pager overnight: meetings taken, allocator AUM represented, and any pipeline signals from today\'s conversations. You\'ll have it for your Monday partner meeting."',
        type: 'optimal',
        probabilityDelta: 18,
        coaching:
          'She just handed you the renewal defense brief she needs, and you said yes before she even finished the thought. This is the kind of CSM responsiveness that turns a budget line into an untouchable relationship.',
      },
      {
        label:
          '"Of course — let\'s set up a QBR next week and we can go through the ROI data together."',
        type: 'suboptimal',
        probabilityDelta: -5,
        coaching:
          'A QBR next week doesn\'t help her Monday partner meeting. She needs ammunition now, not a scheduled review. Don\'t make her wait for something you could produce tonight.',
      },
      {
        label:
          '"That\'s really helpful context. I\'ll flag it to my team and we\'ll make sure renewal is a smooth process."',
        type: 'trap',
        probabilityDelta: -18,
        coaching:
          '"I\'ll flag it to my team" is the corporate way of saying "I didn\'t hear what you said." She explicitly asked for data to defend the spend. Acknowledge the specific ask and commit to delivering it.',
      },
      {
        label:
          'Ask her what her partners\' main concerns are so you can tailor the response.',
        type: 'acceptable',
        probabilityDelta: 4,
        coaching:
          'Smart question — but don\'t let the discovery phase replace the action. You can ask one targeted question and still commit to producing the one-pager by tomorrow. Do both.',
      },
    ],
    optionalHook: 'burnout',
  },

  // ─── CHAPTER 4: POST-EVENT FOLLOW-UP ─────────────────────────────────────

  {
    id: 'lattice-ch4-1',
    clientId: 'lattice',
    chapter: 4,
    setup:
      'Three days after the event. The follow-up drafts you sent Sarah performed well — she sent 4 of 5 with minor edits. One allocator has already replied expressing interest in a call. Sarah forwarded the reply to you with: "See! This is what I need more of."',
    questionText: 'You have momentum. How do you capitalize on it?',
    answers: [
      {
        label:
          'Reply immediately: "Love seeing this. I\'m tracking all five responses and I\'ll flag the next step for each one — you shouldn\'t have to manage the pipeline. I\'m also pulling two new allocator matches for Fund III season."',
        type: 'optimal',
        probabilityDelta: 14,
        coaching:
          'You\'re threading the needle perfectly: celebrating the win, absorbing the pipeline tracking task, and already thinking ahead to Fund III. This is what proactive CSM looks like — she didn\'t have to ask for any of this.',
      },
      {
        label:
          '"Great news! You should follow up with the interested allocator within the next few days — strike while the iron\'s hot."',
        type: 'suboptimal',
        probabilityDelta: -7,
        coaching:
          'She just praised your system and you responded by handing her a task. Read the room. She\'s happy because you did the work. Keep doing the work.',
      },
      {
        label:
          '"Fantastic — let\'s schedule a debrief to review all five conversations and plan next steps."',
        type: 'acceptable',
        probabilityDelta: 3,
        coaching:
          'A debrief has value, but not as your first response to a win. Lock in the next action first ("I\'ll track the pipeline") then offer a light check-in call for context you can\'t get from email.',
      },
      {
        label:
          'Ask her to rate her overall event experience so you can improve for next time.',
        type: 'trap',
        probabilityDelta: -15,
        coaching:
          'Surveys are fine. Surveys the moment a win lands are tone-deaf. She\'s riding a high and you\'re asking for feedback. Ride the wave first, survey in two weeks.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'lattice-ch4-2',
    clientId: 'lattice',
    chapter: 4,
    setup:
      'Sarah\'s partner meeting is next week. She hasn\'t mentioned the ROI one-pager you promised at the event dinner. You produced it but she hasn\'t acknowledged it. You follow up and she says: "Oh gosh, I never sent it to them — can you make it simpler? They\'re old school."',
    questionText: 'How do you revise the one-pager for a traditional PE partnership audience?',
    answers: [
      {
        label:
          'Reframe it as a single executive summary slide: headline number at top (total allocator AUM met), three bullet proof points, and a bottom line on the active interest pipeline. Send it as a PDF — no links.',
        type: 'optimal',
        probabilityDelta: 13,
        coaching:
          'You translated "old school" correctly: one number, three bullets, print-friendly. No interactive dashboards, no click-throughs. The PDF detail is key — "old school" PE partners don\'t click links.',
      },
      {
        label:
          'Simplify the existing one-pager by using larger fonts and removing the chart.',
        type: 'suboptimal',
        probabilityDelta: -5,
        coaching:
          'Bigger fonts isn\'t simpler — it\'s just bigger. "Old school" means they want clarity of message and professional polish, not a formatted word doc with adjusted margins.',
      },
      {
        label:
          'Ask Sarah what specifically felt complex so you can target the right changes.',
        type: 'acceptable',
        probabilityDelta: 3,
        coaching:
          'Not bad — clarifying questions prevent rework. But you have enough signal from "old school" and "simpler" to make a confident revision. Lead with your best guess and offer to adjust — don\'t interrogate before doing.',
      },
      {
        label:
          'Tell Sarah the data is what it is and simplifying risks losing the nuance that makes the case.',
        type: 'trap',
        probabilityDelta: -17,
        coaching:
          'You just argued with your client about how to present your own work. "The data speaks for itself" is a great attitude for a PhD dissertation. It\'s a terrible strategy when a partner meeting is on the line.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'lattice-ch4-3',
    clientId: 'lattice',
    chapter: 4,
    setup:
      'The partner meeting went well. Sarah emails you: "Partners were satisfied for now. One of them actually asked if we could do more events this year — do we have flexibility on that?" She\'s asking about event frequency without directly asking about upgrading her contract.',
    questionText: 'Sarah might be hinting at an upgrade. How do you handle this?',
    answers: [
      {
        label:
          '"Yes — I can check what event slots fit your calendar and map them to your Fund III LP target list. Let me send you three options with the ROI rationale for each, and we can discuss whether it makes sense to expand."',
        type: 'optimal',
        probabilityDelta: 16,
        coaching:
          'You heard the signal without pouncing. You answered the practical question first (yes, here are options), then positioned expansion as a discussion — not a sales pitch. This is how you grow accounts without alienating clients.',
      },
      {
        label:
          '"Great news! Let me have our sales team reach out about upgrade packages."',
        type: 'trap',
        probabilityDelta: -18,
        coaching:
          'You just created a handoff to a salesperson at the most trust-rich moment in the relationship. Sarah will feel like she accidentally triggered a sales call. The CSM should own this conversation completely.',
      },
      {
        label:
          'Confirm that additional events are possible and send the event calendar for her to review.',
        type: 'acceptable',
        probabilityDelta: 4,
        coaching:
          'Correct but passive. Sending a calendar means she has to do the selection work. You should pre-select the 2-3 best fits and make the recommendation — don\'t hand her a menu.',
      },
      {
        label:
          '"There might be some options — it depends on availability and could mean adjusting the contract. Let me look into the specifics."',
        type: 'suboptimal',
        probabilityDelta: -6,
        coaching:
          '"Could mean adjusting the contract" is the phrase that makes a curious client cautious. Lead with the opportunity, not the paperwork. You can get to contract details after she\'s excited about the events.',
      },
    ],
    optionalHook: null,
  },

  // ─── CHAPTER 5: RENEWAL CALL ──────────────────────────────────────────────

  {
    id: 'lattice-ch5-opening',
    clientId: 'lattice',
    chapter: 5,
    stage: 'OPENING',
    setup:
      'Renewal call. Sarah joins on time — unusual. She\'s brought her COO, James, who you\'ve never met. He opens: "Sarah\'s spoken highly of your team, but I\'m the one who signs off on vendor spend over $50K. I need to understand the business case in plain terms."',
    questionText: 'New stakeholder, first impression. How do you open?',
    answers: [
      {
        label:
          '"James, welcome — I prepared exactly for this. In the last 12 months, Lattice had 14 qualified allocator meetings through iConnections representing $8.2B in AUM. Two of those relationships are in active diligence. Here\'s a one-page summary — let\'s walk through it."',
        type: 'optimal',
        probabilityDelta: 22,
        coaching:
          'You anticipated the CFO-type audience, had the receipt ready, and led with AUM and active pipeline — the two numbers a COO cares about. The one-pager signals preparation. James is already half-converted.',
      },
      {
        label:
          '"Thanks for joining, James. We\'ve had a great year with Lattice — Sarah can speak to the experience, and I can answer any questions you have."',
        type: 'trap',
        probabilityDelta: -22,
        coaching:
          'You just punted to Sarah — who you know is burned out and not the best advocate under pressure — instead of leading with your own evidence. James asked for a business case and got "Sarah can speak to it." Red flag.',
      },
      {
        label:
          '"Great to meet you, James. Can you tell me a bit more about what metrics matter most to you so I can make sure I\'m addressing the right things?"',
        type: 'acceptable',
        probabilityDelta: 5,
        coaching:
          'Discovery first is a solid instinct, but James came in with a clear ask: "business case in plain terms." You have 12 months of data. Lead with your best evidence, then offer to go deeper on his specific angles.',
      },
      {
        label:
          'Briefly introduce iConnections\' platform capabilities and the value it delivers to mid-market PE firms generally.',
        type: 'suboptimal',
        probabilityDelta: -8,
        coaching:
          'A generic platform overview is the last thing a skeptical COO wants. He\'s not asking what iConnections does — he\'s asking what it did for Lattice. Go specific, go fast.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'lattice-ch5-receipts',
    clientId: 'lattice',
    chapter: 5,
    stage: 'RECEIPTS',
    setup:
      'James reviews your one-pager and asks: "The \'active diligence\' line — what does that actually mean? Are these real commitments or just people who took a call?"',
    questionText: 'James is probing the pipeline quality. What do you say?',
    answers: [
      {
        label:
          '"Fair question — I don\'t want to overstate it. \'Active diligence\' means both allocators have requested additional materials from Lattice and have a second meeting scheduled. These aren\'t soft leads — there\'s paperwork moving."',
        type: 'optimal',
        probabilityDelta: 21,
        coaching:
          'You gave an honest, specific answer that actually deepened his trust rather than inflating the number. "There\'s paperwork moving" is the COO-language translation of "active diligence." Precision earns credibility.',
      },
      {
        label:
          '"These are warm relationships — the allocators have expressed strong interest and are actively engaged."',
        type: 'suboptimal',
        probabilityDelta: -6,
        coaching:
          '"Warm relationships" and "actively engaged" are soft language that a COO will immediately flag as marketing speak. He asked for specifics; give them. If you don\'t have them, say that — but define the terms.',
      },
      {
        label:
          '"I\'d define \'active diligence\' as relationships where both parties have had substantive follow-up conversations — which is exactly what we\'re seeing here."',
        type: 'acceptable',
        probabilityDelta: 4,
        coaching:
          'Better than vague, worse than specific. "Substantive follow-up conversations" still sounds like consultant-speak. If you can say "second meeting scheduled + data room request," say that.',
      },
      {
        label:
          '"I\'d defer to Sarah on the specifics of those conversations — she\'s been in the meetings."',
        type: 'trap',
        probabilityDelta: -21,
        coaching:
          'You handed a hot potato to the burned-out client who you know doesn\'t have the details at her fingertips. James will ask Sarah, Sarah will fumble, and you\'ll both look unprepared. Own the data. It\'s your job.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'lattice-ch5-objection',
    clientId: 'lattice',
    chapter: 5,
    stage: 'OBJECTION_HANDLING',
    setup:
      'James: "My concern is this: we\'re paying for access that Sarah\'s team doesn\'t have bandwidth to fully utilize. Paying for a Porsche when we\'re driving 40 mph. What\'s your answer to that?"',
    questionText: 'The utilization objection. This one\'s real. How do you handle it?',
    answers: [
      {
        label:
          '"That\'s a legitimate concern and I want to address it directly. Lattice\'s utilization was intentionally limited because of your IR team staffing situation. That\'s actually why we restructured the process — I\'m doing more of the heavy lifting so Sarah doesn\'t have to. The question is: does the output justify the cost regardless of who\'s doing the work?"',
        type: 'optimal',
        probabilityDelta: 23,
        coaching:
          'You acknowledged the objection as real (trust builder), explained the staffing context (truth), and reframed the question from "are we using it" to "is it working" (the right frame). James is a COO — he cares about output, not utilization stats.',
      },
      {
        label:
          '"I hear you — maybe we should talk about a smaller package that better fits your current bandwidth."',
        type: 'suboptimal',
        probabilityDelta: -7,
        coaching:
          'Offering to downsize the contract at the objection handling stage is a concession that signals lack of confidence in your own value. You should be defending and reframing, not shrinking. Downgrade discussions belong in a separate negotiation.',
      },
      {
        label:
          '"Utilization is always something we monitor — let me pull the platform activity data to show you what Sarah\'s team has actually been doing."',
        type: 'trap',
        probabilityDelta: -18,
        coaching:
          'If you pull platform activity data for a team that\'s been "barely keeping their head above water" with two missing IR members, you\'re going to show low numbers and confirm his concern. Don\'t walk into that trap. Reframe to outcomes.',
      },
      {
        label:
          '"We can definitely work with you on optimizing utilization — I\'d suggest a few training sessions to get the team more comfortable with the platform."',
        type: 'trap',
        probabilityDelta: -20,
        coaching:
          'He just said his team doesn\'t have bandwidth and your response is training sessions? Training ≠ relief. You\'re prescribing work to a resource-constrained team. That\'s exactly backwards.',
      },
    ],
    optionalHook: 'burnout',
  },

  {
    id: 'lattice-ch5-close',
    clientId: 'lattice',
    chapter: 5,
    stage: 'THE_CLOSE',
    setup:
      'James seems satisfied. Sarah says: "I want to renew — this has genuinely made my life easier. But James needs us to find 15% in savings somewhere this year. Can you do anything on pricing?"',
    questionText: 'The pricing ask is real. How do you close?',
    answers: [
      {
        label:
          '"I appreciate you being straight with me. I can\'t do 15% on price, but here\'s what I can do: I\'ll lock in this year\'s rate for two years, which saves you the renewal negotiation next year and gives James certainty in the budget. And I\'ll add one additional event slot — that\'s real incremental value for what you\'re paying today."',
        type: 'optimal',
        probabilityDelta: 24,
        coaching:
          'You said no to the discount without saying no. A multi-year lock and an added event slot are value-adds that don\'t crush your margin, give James his "win," and pull Sarah toward a longer commitment. Textbook close.',
      },
      {
        label:
          '"Let me see what I can do — I\'ll go back to my manager and see if there\'s any flexibility."',
        type: 'suboptimal',
        probabilityDelta: -8,
        coaching:
          '"Let me check with my manager" is fine as a delay tactic but terrible as a close. You lose the momentum of the moment and signal that the decision is above your pay grade. Have something to offer before you get on the call.',
      },
      {
        label:
          '"Fifteen percent is a significant ask — can you help me understand what you\'d need to see to renew at the current rate?"',
        type: 'acceptable',
        probabilityDelta: 5,
        coaching:
          'Asking what she needs isn\'t wrong — it surfaces the real objection. But you already know what she needs (budget savings for James). Matching the ask with a creative counter is stronger than re-opening the discovery conversation.',
      },
      {
        label:
          '"I understand the pressure. If pricing is the issue, it might be worth considering whether a reduced scope contract makes more sense for Lattice right now."',
        type: 'trap',
        probabilityDelta: -20,
        coaching:
          'Sarah just said "I want to renew." You responded by questioning whether she should renew. Never suggest contract reduction when the client has already expressed intent to continue — you\'re negotiating against yourself.',
      },
    ],
    optionalHook: null,
  },
];

export default latticeScenarios;
