// Apex Capital — Marcus Chen, ex-Bridgewater, Systematic Macro HF, $2.3B AUM
// Difficulty: Medium-Hard (starts 50%) | Data-driven, skeptical, quotes your QBRs back at you
// Hidden trait: Bringing attribution data into Renewal Call unlocks multi-year option (+150 pts)

const apexScenarios = [

  // ─── CHAPTER 1: ONBOARDING ────────────────────────────────────────────────

  {
    id: 'apex-ch1-1',
    clientId: 'apex',
    chapter: 1,
    setup:
      'Kickoff call with Marcus Chen. He joins with his camera on and a 47-slide deck already shared on screen. "I built this to explain Apex\'s strategy, investor target profile, and what we expect from any capital introduction partner. Slide 3 outlines our KPIs for this engagement." He\'s looking at you with the flat expression of someone who has ended vendor relationships before.',
    questionText:
      'Marcus has a 47-slide deck and a KPI framework. How do you respond?',
    answers: [
      {
        label:
          '"Marcus, this level of preparation is exactly what makes a partnership like this work. Here\'s my honest take: 47 slides is more than most allocators will read before a first meeting. Let me help you tighten this to a 6-slide teaser that preserves every substantive point — and I\'ll mark up the full deck for the allocators who request it in due diligence. Two documents, two audiences."',
        type: 'optimal',
        probabilityDelta: 15,
        coaching:
          'This is from the spec — and it\'s exactly right. You validated his rigor (which matters to Marcus), offered a specific solution (6-slide teaser), and gave him a framework (teaser + DD deck = two audiences). He respects methodology. You just spoke his language.',
      },
      {
        label:
          '"This is great — let\'s walk through all 47 slides together so I fully understand the strategy."',
        type: 'trap',
        probabilityDelta: -17,
        coaching:
          'A 47-slide walkthrough as your opening move signals that you don\'t know how allocators evaluate managers. Marcus will question your judgment for the rest of the engagement. You should be diagnosing and prescribing, not deferring.',
      },
      {
        label:
          '"Impressive preparation. Can you send me the deck after the call and I\'ll review it?"',
        type: 'suboptimal',
        probabilityDelta: -8,
        coaching:
          '"I\'ll review it" is fine as a follow-up action, not as your first response to a fundamental positioning problem. The deck issue needs to be addressed on the call — by the time you review it, Marcus will expect his 47 slides are going to allocators.',
      },
      {
        label:
          '"Let\'s start with your KPI framework on slide 3 — I want to make sure we\'re aligned on success metrics before anything else."',
        type: 'acceptable',
        probabilityDelta: 5,
        coaching:
          'Going to slide 3 first is smart — KPI alignment matters — but don\'t let the framework discussion delay your recommendation on the deck. You should make both moves: align on KPIs and flag the 47-slide issue.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'apex-ch1-2',
    clientId: 'apex',
    chapter: 1,
    setup:
      'After agreeing on a 6-slide teaser, Marcus says: "I want a clear attribution methodology from day one. If a meeting through iConnections doesn\'t generate an LP commitment within 18 months, I want to understand why. What\'s your framework for measuring that?"',
    questionText: 'Marcus wants attribution methodology upfront. How do you respond?',
    answers: [
      {
        label:
          '"I\'ll propose a 4-stage attribution model: meeting attribution (did iConnections make the intro), engagement tracking (follow-up meetings, data room access), pipeline stage milestones, and a 12-month lag analysis. I\'ll document it in a shared tracker before your first event so we\'re using the same definitions from day one."',
        type: 'optimal',
        probabilityDelta: 16,
        coaching:
          'You spoke Bridgewater. Staged attribution, shared documentation, consistent definitions from day one — this is the framework language Marcus respects. He will actually use this document and cite it. That\'s a feature, not a bug.',
      },
      {
        label:
          '"We track meetings and follow-ups on the platform — you\'ll have visibility into all of that data in your dashboard."',
        type: 'suboptimal',
        probabilityDelta: -7,
        coaching:
          '"Dashboard visibility" is not an attribution methodology. Marcus doesn\'t want a dashboard — he wants a framework with defined stages and causal logic. These are different things and he knows the difference.',
      },
      {
        label:
          '"Attribution in capital raising is complex — commitments happen 18-24 months after introductions and the path isn\'t always linear."',
        type: 'trap',
        probabilityDelta: -19,
        coaching:
          'You just told a systematic macro PM that measuring outcomes is too complicated. Marcus has spent his career building attribution models for trades with even more variables than LP relationships. This answer will end the partnership.',
      },
      {
        label:
          '"That\'s a sophisticated ask — let me put together an attribution proposal and send it over in the next few days."',
        type: 'acceptable',
        probabilityDelta: 4,
        coaching:
          'Following up with a written proposal is legitimate — but sketch the framework now on the call so Marcus knows you have a point of view. "Let me think about it" reads as "I haven\'t thought about it."',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'apex-ch1-3',
    clientId: 'apex',
    chapter: 1,
    setup:
      'Marcus reviews your 6-slide teaser draft and sends back a 12-comment edit with tracked changes. Three of his comments are corrections to market sizing numbers in your draft. He\'s right on all three. He emails: "I assume you want to know when your data is wrong."',
    questionText: 'Marcus caught three factual errors in your draft. How do you handle it?',
    answers: [
      {
        label:
          '"Yes — always. Fixing now and sending a clean version within the hour. I\'ll also flag those sources in the tracker so we\'re using consistent data across all materials."',
        type: 'optimal',
        probabilityDelta: 14,
        coaching:
          'Fast, clean, zero defensiveness. Marcus respects people who take corrections without ceremony. The "flag sources in the tracker" move signals you\'re building a durable process, not just patching. He\'ll test you with corrections again — this is how trust is built.',
      },
      {
        label:
          '"Thanks for catching those — I\'ll update the draft. The original numbers came from a third-party report which can sometimes be slightly out of date."',
        type: 'suboptimal',
        probabilityDelta: -6,
        coaching:
          'The explanation is reasonable, but to Marcus it sounds like blame-shifting. He doesn\'t care where the wrong numbers came from — he cares that they\'re fixed and won\'t happen again. Skip the attribution, fix the problem.',
      },
      {
        label:
          '"I appreciate the detailed feedback. These edits significantly improve the deck."',
        type: 'trap',
        probabilityDelta: -15,
        coaching:
          '"These edits significantly improve the deck" sounds like flattery for someone correcting factual errors. Marcus will notice. He wasn\'t improving the deck — he was correcting it. Acknowledge the errors directly and move on.',
      },
      {
        label:
          '"Thanks — I\'ll incorporate your changes. Do you want to review the updated version before it goes out?"',
        type: 'acceptable',
        probabilityDelta: 3,
        coaching:
          'Getting a second look from Marcus on materials is sensible — he\'ll want to see it anyway. Combine the fix acknowledgment with a clean turnaround time so he knows you\'re moving fast.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'apex-ch1-4',
    clientId: 'apex',
    chapter: 1,
    setup:
      'Marcus asks you to build a target allocator list. His criteria: endowments and pensions with >$1B allocation to macro, a proven track record of seeding or investing in sub-$3B funds, and decision-makers who have discretion (not committee-only). He sends you this as a formal requirements document.',
    questionText: 'Marcus has defined his target with precision. What do you deliver?',
    answers: [
      {
        label:
          'Build the list against his exact criteria, document which allocators you could verify on each dimension vs. estimate, and flag any where information is missing with a note on how you\'d validate it. Send a list of 18 with a methodology appendix.',
        type: 'optimal',
        probabilityDelta: 15,
        coaching:
          'Matched his rigor: exact criteria, documented verification status, and a methodology appendix. Marcus will read the appendix. The verified/estimated distinction shows intellectual honesty, which is the currency that matters most with him.',
      },
      {
        label:
          'Send him the broadest possible list (50+ allocators) so he can filter down to his criteria.',
        type: 'trap',
        probabilityDelta: -18,
        coaching:
          'Marcus gave you a precise requirements document. Responding with a firehose list signals you either couldn\'t do the filtering or didn\'t try. He will never trust your judgment again if you hand him a 50-name list and ask him to filter it.',
      },
      {
        label:
          'Build a list of 30 matching allocators ranked by overall AUM and send it with standard profile data.',
        type: 'suboptimal',
        probabilityDelta: -6,
        coaching:
          'AUM ranking isn\'t the right sort order for Marcus — he wants discretion-holders who seed sub-$3B funds. Ranking by total AUM gives him the biggest allocators, not the most relevant ones. Sort by his criteria, not a generic metric.',
      },
      {
        label:
          'Build the list against his criteria and schedule a call to walk through it together.',
        type: 'acceptable',
        probabilityDelta: 4,
        coaching:
          'A review call is appropriate — Marcus will have questions. The gap is documentation: send the list with methodology notes before the call so he\'s reviewing a complete artifact, not just listening to you talk through it.',
      },
    ],
    optionalHook: null,
  },

  // ─── CHAPTER 2: PRE-EVENT PREP ────────────────────────────────────────────

  {
    id: 'apex-ch2-1',
    clientId: 'apex',
    chapter: 2,
    setup:
      'Pre-event prep. Marcus has reviewed your allocator shortlist and approved 9 of 18. He then says: "I want briefing notes on each allocator that include their historical allocation to macro, whether they\'ve ever been in a strategy similar to ours, and any negative signals we should know about. No fluff."',
    questionText: 'Marcus wants intel briefs. How do you approach them?',
    answers: [
      {
        label:
          '"I\'ll deliver a structured brief for each: allocation history to macro (last 3 years), portfolio overlap check, any public signals of strategy drift or manager turnover, and a one-line candid assessment. I\'ll flag where I\'m working from incomplete data. You\'ll have them three days before the event."',
        type: 'optimal',
        probabilityDelta: 14,
        coaching:
          'Structured, specific, honest about data gaps, and time-committed. The "candid assessment" line signals you\'re not just prettying up a profile — you\'re providing analysis. Marcus distinguishes between data and analysis. This promises both.',
      },
      {
        label:
          '"I can pull standard allocator profiles with their investment focus and contact info."',
        type: 'trap',
        probabilityDelta: -16,
        coaching:
          'He said "no fluff" and asked for historical allocation data, strategy overlaps, and negative signals. A "standard profile" is precisely the fluff he\'s trying to avoid. He will ask why he\'s paying for something his intern could pull from PitchBook.',
      },
      {
        label:
          '"I\'ll put together comprehensive briefs — can you clarify what you mean by negative signals?"',
        type: 'acceptable',
        probabilityDelta: 3,
        coaching:
          'Clarifying "negative signals" is a legitimate question — it could mean GP departures, redemptions, legal issues, or strategy drift. But lead with your best guess in the answer rather than sending a clarifying email before you start.',
      },
      {
        label:
          '"I\'ll have the team prepare detailed profiles and send them over the week before the event."',
        type: 'suboptimal',
        probabilityDelta: -7,
        coaching:
          '"The team" is vague and "week before" is imprecise. Marcus wants to know who\'s doing what and when. Be specific: which elements you\'re covering, which tools you\'re using to verify the data, and the exact delivery date.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'apex-ch2-2',
    clientId: 'apex',
    chapter: 2,
    setup:
      'Marcus sends you a follow-up: "The last QBR I had with a platform provider showed 12 meetings over 24 months with zero conversions. I want to understand what your expected conversion rate is for a fund like Apex, and what the benchmark is across comparable funds on your platform."',
    questionText: 'Marcus wants conversion benchmarks. What do you say?',
    answers: [
      {
        label:
          '"For systematic macro HFs in the $1-5B range on our platform, the median time-to-first-commitment is 14 months and median conversion rate from first meeting to LP is around 8%. That\'s slower than vanilla long/short because the strategy requires more LP education. For Apex specifically, I\'d expect 10-15 meetings in Year 1, with the first commitment probability highest in months 11-18."',
        type: 'optimal',
        probabilityDelta: 17,
        coaching:
          'Segment-specific benchmarks, honest timeline expectations, and a strategic observation (systematic macro requires LP education = longer conversion). Marcus will run these numbers against his own models. This response invites intellectual engagement rather than skepticism.',
      },
      {
        label:
          '"Conversion rates vary significantly by strategy and market conditions — it\'s hard to give a specific benchmark."',
        type: 'trap',
        probabilityDelta: -19,
        coaching:
          'Marcus just told you his last platform gave him zero conversions. He is looking for evidence that you know something they didn\'t. "Varies significantly" is the answer of someone with no data. If you have benchmarks, use them. If you don\'t, say "I don\'t have that data segmented yet — I\'ll pull it."',
      },
      {
        label:
          '"Our platform typically generates strong outcomes for managers in your tier — let me pull some case studies."',
        type: 'suboptimal',
        probabilityDelta: -7,
        coaching:
          '"Strong outcomes" and "case studies" are the pitch deck answer. Marcus asked for a benchmark number. Give him numbers first, stories second.',
      },
      {
        label:
          '"I\'ll pull comparable fund performance data from our platform and send you an analysis."',
        type: 'acceptable',
        probabilityDelta: 5,
        coaching:
          'Committing to pull comparable data is the right move — bonus if you can do it on the call. Make sure the analysis uses Marcus-friendly definitions: conversion rate by strategy type, time-to-first-LP, not just generic outcome language.',
      },
    ],
    optionalHook: null,
  },

  // ─── CHAPTER 3: EVENT DAY ─────────────────────────────────────────────────

  {
    id: 'apex-ch3-1',
    clientId: 'apex',
    chapter: 3,
    setup:
      'Event morning. Marcus approaches you before his first meeting. "I reviewed the allocator briefs. Two are missing the historical macro allocation data I specifically requested. I noticed this at 6am." He\'s not angry — he\'s precise.',
    questionText: 'Two briefs are incomplete. Marcus noticed. What\'s your response?',
    answers: [
      {
        label:
          '"You\'re right — those two are incomplete. I\'m pulling the missing allocation history now and will have a corrected brief to you before each of those meetings. Neither is until after 11am. Which one is first?"',
        type: 'optimal',
        probabilityDelta: 14,
        coaching:
          'No excuse, immediate action, meeting-specific timeline. The "which one is first" question is smart — it shows you\'re thinking about his schedule, not just fixing the problem in the abstract. Marcus appreciates sequenced problem-solving.',
      },
      {
        label:
          '"I noticed the data was limited for those two allocators — I was going to mention it in the meeting intro."',
        type: 'trap',
        probabilityDelta: -16,
        coaching:
          'You\'re retroactively claiming you noticed the gap while walking into the room with an incomplete brief. Marcus will not believe you. Own the miss, fix it fast, and don\'t add a cover story.',
      },
      {
        label:
          '"I\'ll get on it right away — apologies for the incomplete briefs."',
        type: 'acceptable',
        probabilityDelta: 3,
        coaching:
          'The right spirit but too generic. "Right away" doesn\'t tell him when. Give him the specific timeline tied to his meeting schedule — it shows you\'re thinking about his morning, not just your inbox.',
      },
      {
        label:
          '"Those allocators\' public data on macro allocation is limited — I included what was available."',
        type: 'suboptimal',
        probabilityDelta: -8,
        coaching:
          '"Limited public data" may be true, but Marcus gave you this requirement upfront and expects you to either find the data or flag that it\'s unavailable before the morning of the event. The explanation lands as an excuse.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'apex-ch3-2',
    clientId: 'apex',
    chapter: 3,
    setup:
      'Marcus\'s second meeting goes very well. The allocator — a large pension — asks detailed questions about Apex\'s max drawdown framework. Marcus answers clearly and the allocator says they\'d like to set up a follow-up call. Marcus texts you immediately: "Pension wants a follow-up. What\'s the protocol for next steps?"',
    questionText: 'Hot lead after first meeting. What\'s the protocol you give Marcus?',
    answers: [
      {
        label:
          '"I\'ll reach out to the pension\'s contact today to schedule the follow-up and send you a briefing note before that call with their typical DD timeline and the questions they tend to ask in second meetings. You don\'t need to initiate — I\'ll handle the logistics and let you know the confirmed date."',
        type: 'optimal',
        probabilityDelta: 16,
        coaching:
          'You took the logistics off Marcus\'s plate, added value (DD timeline + typical second-meeting questions), and gave him a clear expectation: he doesn\'t have to do anything to make this happen. Marcus runs a systematic fund — he appreciates a defined process.',
      },
      {
        label:
          '"Send a follow-up email to the pension contact within 48 hours — I\'ll send you a template."',
        type: 'suboptimal',
        probabilityDelta: -6,
        coaching:
          'You just handed Marcus homework on his best meeting of the day. He asked for protocol — the protocol should be you doing the scheduling coordination, not a template for him to send.',
      },
      {
        label:
          '"That\'s great news — I\'ll update the attribution tracker with the outcome of this meeting."',
        type: 'acceptable',
        probabilityDelta: 2,
        coaching:
          'Tracker update is the right internal action — but Marcus asked about next steps, not your CRM hygiene. Answer the question first, then mention the tracker.',
      },
      {
        label:
          '"Congratulations — next steps are typically driven by the allocator. Wait for them to follow up directly."',
        type: 'trap',
        probabilityDelta: -17,
        coaching:
          '"Wait for them to follow up" is the slowest possible death for a warm lead. Allocators are busy and move on to the next fund. You should be proactively coordinating the follow-up while the conversation is hot.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'apex-ch3-3',
    clientId: 'apex',
    chapter: 3,
    setup:
      'Between meetings, Marcus stops you: "The third meeting this morning — the family office — the PM clearly hadn\'t read the teaser. He asked me to describe my strategy as if we hadn\'t sent him materials." Marcus is measured but clearly expects an explanation.',
    questionText: 'An allocator came unprepared to a meeting that Marcus prepped for. How do you handle it?',
    answers: [
      {
        label:
          '"That shouldn\'t have happened and I take responsibility for it. I sent the teaser but I should have followed up to confirm he\'d reviewed it. For your remaining meetings today, I\'m reaching out now to confirm each allocator has read the teaser before they walk in the room."',
        type: 'optimal',
        probabilityDelta: 13,
        coaching:
          'You owned a process failure, didn\'t blame the allocator, and immediately extended the fix to his remaining meetings. This is exactly the kind of proactive ownership that turns a complaint into a trust moment with Marcus.',
      },
      {
        label:
          '"Some allocators don\'t review materials in advance — it\'s a known limitation of in-person event formats."',
        type: 'trap',
        probabilityDelta: -17,
        coaching:
          '"Known limitation" is vendor excuse language. Marcus didn\'t pay for a known limitation — he paid for preparation. Tell him what you\'re going to do differently, not why this was expected.',
      },
      {
        label:
          '"I\'ll reach out to the family office after the event to send them the full deck for follow-up."',
        type: 'suboptimal',
        probabilityDelta: -5,
        coaching:
          'Post-event sending is closing the barn door after the horse has left. The meeting happened with an unprepared allocator. The forward-looking fix — confirming prep for remaining meetings today — is more important.',
      },
      {
        label:
          '"I\'m sorry about that. I\'ll make sure to emphasize materials review in my pre-meeting communications going forward."',
        type: 'acceptable',
        probabilityDelta: 3,
        coaching:
          'The apology and process change are right. Make it concrete and immediate: "I\'m checking with your next three meeting allocators right now" is stronger than "going forward."',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'apex-ch3-4',
    clientId: 'apex',
    chapter: 3,
    setup:
      'End of event. Marcus reviews the day with you: "Six meetings. Three substantive. Two were a waste of time — poor fit. One is the pension follow-up which is real. I\'d rate the event at 50% efficiency. What\'s your read?"',
    questionText: 'Marcus is scoring the event at 50% and asking for your assessment. What do you say?',
    answers: [
      {
        label:
          '"I\'d agree with 50% on pure meeting quality — but the pension follow-up alone justifies the day if it converts. I\'m flagging the two low-fit meetings as calibration data: they were on the fringe of your criteria and I should have been more conservative. I\'ll tighten the filter for the next event and I\'ll update the attribution tracker with this signal."',
        type: 'optimal',
        probabilityDelta: 15,
        coaching:
          'You agreed with his assessment (never argue with Marcus about data), took responsibility for the fringe matches, and turned the bad meetings into calibration signal for the next cycle. Marcus thinks in systems — show him you do too.',
      },
      {
        label:
          '"I think 50% undersells the day — the pension relationship alone could be worth multiples of the engagement cost."',
        type: 'suboptimal',
        probabilityDelta: -6,
        coaching:
          'Don\'t argue with Marcus about his own data. "Undersells" will read as defensiveness. Accept the 50% assessment and focus on what improves next time. The pension value can be noted, but not as a counter to his efficiency score.',
      },
      {
        label:
          '"Six meetings is a strong day — most funds in your category do three to four at a full event."',
        type: 'trap',
        probabilityDelta: -15,
        coaching:
          'Benchmarking against "most funds" is exactly the wrong move with Marcus. He doesn\'t care about averages — he cares about his performance. A benchmark comparison sounds like deflection.',
      },
      {
        label:
          '"I hear you. Let\'s review the two low-fit meetings and understand what went wrong in the matching process."',
        type: 'acceptable',
        probabilityDelta: 4,
        coaching:
          'Offering a post-mortem is the right instinct. Combine it with a concrete commitment (tighten the filter, update the criteria) so the conversation ends with an action, not just an inquiry.',
      },
    ],
    optionalHook: null,
  },

  // ─── CHAPTER 4: POST-EVENT FOLLOW-UP ─────────────────────────────────────

  {
    id: 'apex-ch4-1',
    clientId: 'apex',
    chapter: 4,
    setup:
      'Three weeks post-event. The pension has confirmed a second meeting. Marcus emails you: "The pension follow-up is scheduled. I\'m attaching the updated 12-slide deck I\'m planning to use. Please review and flag any issues before I send it to them."',
    questionText: 'Marcus wants you to review his deck before a major follow-up meeting. What\'s your process?',
    answers: [
      {
        label:
          '"I\'ll review it against what I know about this pension\'s typical DD focus — their CIO historically pushes on drawdown controls and liquidity terms. I\'ll mark up the deck with notes on where I\'d strengthen those sections and send back by tomorrow morning."',
        type: 'optimal',
        probabilityDelta: 13,
        coaching:
          'You used specific intelligence about the allocator to make the review genuinely useful, not generic. "CIO historically pushes on drawdown controls" is the kind of institutional knowledge that earns you a seat at Marcus\'s table.',
      },
      {
        label:
          '"Happy to review — I\'ll check it for clarity, formatting, and any obvious gaps."',
        type: 'suboptimal',
        probabilityDelta: -5,
        coaching:
          '"Clarity and formatting" is the review an editor does, not the review a capital markets advisor does. Marcus needs allocator-specific intelligence. Lead with what you know about this particular pension.',
      },
      {
        label:
          '"The deck looks solid at first glance — I\'d make sure the performance attribution section is prominent since pensions focus on that."',
        type: 'acceptable',
        probabilityDelta: 3,
        coaching:
          'Performance attribution is a reasonable general note. Go one level deeper: what does this specific pension\'s investment committee prioritize? Generic pension preferences are less valuable than institution-specific intelligence.',
      },
      {
        label:
          '"I\'d suggest running this through your IR team before sending — they\'ll have insights on the presentation layer."',
        type: 'trap',
        probabilityDelta: -16,
        coaching:
          'He came to you for a review and you deflected to his IR team. Marcus has a small IR operation — that\'s probably why he asked you. Own the task.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'apex-ch4-2',
    clientId: 'apex',
    chapter: 4,
    setup:
      'The second pension meeting went well. Marcus sends a terse email: "Meeting was productive. They requested data room access. I want to set up the attribution tracking so we capture this pipeline conversion correctly. How do we define this stage?"',
    questionText: 'Marcus wants to formally log the pipeline stage. What\'s your attribution framework?',
    answers: [
      {
        label:
          '"In our tracking model, data room access = Stage 3: Active Diligence. I\'ll log it with the date, the introduction source (iConnections event, direct intro through our platform), and note it as iConnections-attributed in your pipeline report. This is the stage where 60% of eventual commitments originate."',
        type: 'optimal',
        probabilityDelta: 14,
        coaching:
          'You assigned a stage definition, logged the attribution correctly, and dropped in a useful benchmark (60% of commitments originate at data room stage). Marcus is now building an internal case for renewal based on your attribution data. This is the hidden trait being activated.',
      },
      {
        label:
          '"Great progress! I\'ll update the CRM with the meeting outcome and note the data room request."',
        type: 'suboptimal',
        probabilityDelta: -5,
        coaching:
          'CRM update is fine but it\'s CSM hygiene, not attribution methodology. Marcus asked how to define the stage — give him the definition and the attribution logic, not a CRM update confirmation.',
      },
      {
        label:
          '"I\'ll note this as an active opportunity in the platform — you should be able to see the status in your dashboard."',
        type: 'trap',
        probabilityDelta: -15,
        coaching:
          'Dashboard status is a lazy answer to a methodology question. Marcus wants a defined framework, not a link to a portal. "You can see it in your dashboard" will irritate him.',
      },
      {
        label:
          '"I\'ll send you our pipeline stage definitions document so we\'re using the same framework."',
        type: 'acceptable',
        probabilityDelta: 4,
        coaching:
          'Sending the document is the right move — it\'s what Marcus asked for. Go one step further and pre-apply it to this specific opportunity so he\'s not doing the mapping himself.',
      },
    ],
    optionalHook: 'attribution_data',
  },

  // ─── CHAPTER 5: RENEWAL CALL ──────────────────────────────────────────────

  {
    id: 'apex-ch5-opening',
    clientId: 'apex',
    chapter: 5,
    stage: 'OPENING',
    setup:
      'Renewal call. Marcus opens exactly on time. "I have the attribution tracker you set up open on my screen. I want to review it with you and understand your assessment of what iConnections has and has not delivered." He has a printout.',
    questionText: 'Marcus has your tracker and a printout. He\'s going through every line. How do you open?',
    answers: [
      {
        label:
          '"I\'ve done the same review before this call — I want to walk through every line with you and be honest about what I think we attributed correctly, where the causal link is softer, and where we genuinely moved the needle. I also have one number I think changes the calculus."',
        type: 'optimal',
        probabilityDelta: 22,
        coaching:
          'You matched his rigor, signaled intellectual honesty (soft attribution vs. hard), and created intrigue around "one number that changes the calculus." Marcus will want to know that number immediately. You just controlled the opening.',
      },
      {
        label:
          '"I\'m glad the tracker has been useful — it shows we\'ve been disciplined about measurement throughout the year."',
        type: 'suboptimal',
        probabilityDelta: -6,
        coaching:
          'Self-congratulation about the tracker\'s existence is not what Marcus wants to hear. He wants the data reviewed. Get to the numbers.',
      },
      {
        label:
          '"I\'m sure you\'ve reviewed it carefully — can you walk me through any specific lines you\'d like to discuss?"',
        type: 'trap',
        probabilityDelta: -18,
        coaching:
          'You surrendered control of the renewal call to the client before saying anything. You should walk him through the data with your own framing. Ceding the floor on a renewal call is not humility — it\'s avoidance.',
      },
      {
        label:
          '"Let\'s go through it together — I have some context on a few of the pipeline items that I think adds useful color."',
        type: 'acceptable',
        probabilityDelta: 5,
        coaching:
          '"Some context" and "useful color" are soft language for Marcus. Be specific about what you have: attribution data, outcome rates, the one number. Tease the substance.',
      },
    ],
    optionalHook: 'attribution_data',
  },

  {
    id: 'apex-ch5-receipts',
    clientId: 'apex',
    chapter: 5,
    stage: 'RECEIPTS',
    setup:
      'Marcus points to the tracker: "Stage 3 pipeline — two allocators. One is the pension in active diligence. The other stalled at Stage 2 for four months. I want your honest assessment of both."',
    questionText: 'Marcus wants your honest assessment of the pipeline, including the stall. What do you say?',
    answers: [
      {
        label:
          '"Honest assessment: the pension is real — they\'ve requested updated performance data twice and the diligence process is consistent with a 6-8 month commit timeline. The Stage 2 stall is a different story — the PM moved firms and the new PM needs a cold re-intro. That\'s recoverable but it\'s a 6-month reset at best. I\'m flagging it as at-risk in the tracker."',
        type: 'optimal',
        probabilityDelta: 21,
        coaching:
          'You gave honest assessments of both — bullish on pension, honest about the stall risk. "Flagging as at-risk in the tracker" shows you\'re maintaining the attribution model consistently. Marcus respects people who call risk accurately, not just wins.',
      },
      {
        label:
          '"Both are still active — stage 2 to 3 conversion takes time for institutional allocators."',
        type: 'trap',
        probabilityDelta: -20,
        coaching:
          'Marcus specifically asked about the four-month stall and you answered with a general timeline defense. He knows how long conversions take — what he wants is a specific diagnosis of this specific stall. Avoiding the hard assessment will end the relationship.',
      },
      {
        label:
          '"The pension is very promising. The Stage 2 item — I\'d like to reach out to the allocator before commenting on its status."',
        type: 'acceptable',
        probabilityDelta: 4,
        coaching:
          'Checking with the allocator before assessing is responsible, but you should have done that before the renewal call. Come prepared with both assessments — don\'t use the renewal call as a research expedition.',
      },
      {
        label:
          '"Both are solid opportunities — I\'ll put together a detailed update for each and send it over this week."',
        type: 'suboptimal',
        probabilityDelta: -7,
        coaching:
          '"This week" in a renewal call is a delay tactic. Marcus asked for an assessment now, live. This is the moment. If you don\'t have it, admit you need to pull data and schedule a follow-up — but don\'t brush it off.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'apex-ch5-objection',
    clientId: 'apex',
    chapter: 5,
    stage: 'OBJECTION_HANDLING',
    setup:
      'Marcus: "My previous platform gave me 12 meetings and zero conversions over 24 months. iConnections has given me 9 meetings, one at Stage 3, and one that needs a reset. Numerically, you\'re ahead of pace, but I\'m not seeing the exponential improvement I expected. Make the case."',
    questionText: 'Marcus is comparing you to his prior platform and wants a case for value. What\'s your argument?',
    answers: [
      {
        label:
          '"The comparison that matters isn\'t meeting count — it\'s pipeline quality. Your prior platform generated 12 meetings, zero stage 3s, zero data room requests. iConnections generated 9 meetings, 1 active diligence with a $4B pension, and 1 at-risk Stage 2 that I\'m calling honestly. One Stage 3 with a $4B institution at 14 months is ahead of the median 14-month timeline I gave you at onboarding. We\'re on track."',
        type: 'optimal',
        probabilityDelta: 23,
        coaching:
          'You flipped the comparison metric from meetings to pipeline quality, referenced your own earlier benchmark ("14-month median I gave you at onboarding"), and grounded everything in his specific opportunities. Marcus remembers what you told him at onboarding. This response shows you do too.',
      },
      {
        label:
          '"We\'ve significantly outperformed your prior platform on key metrics — the quality of introductions and the pipeline depth is demonstrably better."',
        type: 'suboptimal',
        probabilityDelta: -7,
        coaching:
          '"Demonstrably better" is an assertion without the demonstration. Marcus is asking you to make the case — that means data, not adjectives. Show the numbers.',
      },
      {
        label:
          '"We\'ve had meaningful progress — one active diligence is a strong indicator of engagement quality."',
        type: 'trap',
        probabilityDelta: -18,
        coaching:
          '"Meaningful progress" and "strong indicator" are consultant soft-speak. Marcus is a quant. He wants a number, a comparison, and a causal argument. Give him those three things or he\'s not renewing.',
      },
      {
        label:
          '"You\'re right that the progress has been incremental — I\'d argue that the quality filter we applied set a higher bar and that\'s why we see fewer but better meetings."',
        type: 'acceptable',
        probabilityDelta: 5,
        coaching:
          'The quality-over-quantity argument is correct — but "incremental" is too concessive a word. Lead with the active diligence as the primary evidence, then explain the quality filter as the methodology behind it.',
      },
    ],
    optionalHook: 'attribution_data',
  },

  {
    id: 'apex-ch5-close',
    clientId: 'apex',
    chapter: 5,
    stage: 'THE_CLOSE',
    setup:
      'Marcus pauses. "The pension diligence is the key variable. If that converts in the next 6 months, this was clearly worth it. If it doesn\'t, I\'ll need a significant pricing concession to justify Year 2. How do you structure a renewal that accounts for this uncertainty?"',
    questionText: 'Marcus wants a performance-contingent renewal structure. How do you respond?',
    answers: [
      {
        label:
          '"Here\'s what I can offer: a 2-year renewal at current pricing, with a contractual credit — not a discount — if the pension doesn\'t convert by month 18. The credit goes toward events and introductions in Year 2. That way you\'re not paying more if it stalls, but I\'m not conceding margin on a deal that\'s 70% likely to close. I also want to formally activate the attribution bonus for multi-year — it unlocks premium event placement and a dedicated allocator research slot each quarter."',
        type: 'optimal',
        probabilityDelta: 24,
        coaching:
          'This is the hidden trait payoff — the attribution data built up through the year unlocks the multi-year option (+150 pts bonus). The credit-not-discount structure protects your margin while giving Marcus his risk hedge. Multi-year + event placement is a strong close that appeals to Marcus\'s preference for defined frameworks.',
      },
      {
        label:
          '"I can\'t tie pricing to deal outcomes — but I\'m confident the pension will close and I\'m happy to put that confidence on record."',
        type: 'suboptimal',
        probabilityDelta: -7,
        coaching:
          '"Confidence on record" is not a contractual concession. Marcus is asking for a structured hedge, not verbal encouragement. Refusing to engage with the risk-sharing structure will feel like you\'re avoiding accountability.',
      },
      {
        label:
          '"If the pension doesn\'t convert, I\'ll work with you on a price reduction for Year 2."',
        type: 'trap',
        probabilityDelta: -19,
        coaching:
          'Open-ended future price reductions are how you destroy your ARR model. A vague commitment to "work on pricing" if things go badly invites renegotiation at the worst moment. Structure the hedge now so you control the terms.',
      },
      {
        label:
          '"Let me think about creative structures that address your risk concern and come back to you with a proposal."',
        type: 'acceptable',
        probabilityDelta: 4,
        coaching:
          'Coming back with a proposal is reasonable — but you\'re sitting across from Marcus on a renewal call. He\'s engaged, he asked a specific question. Sketch your best structure on the spot and offer to document it afterward.',
      },
    ],
    optionalHook: 'attribution_data',
  },
];

export default apexScenarios;
