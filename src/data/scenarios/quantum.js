// Quantum Edge — Dr. Anya Volkov, ex-Renaissance, Quant/ML HF, $1.1B AUM
// Difficulty: Hard (starts 45%) | Pure ROI focus, speaks in basis points
// Hidden trait: Answers that open with a number get a small bonus (+3%)

const quantumScenarios = [

  // ─── CHAPTER 1: ONBOARDING ────────────────────────────────────────────────

  {
    id: 'quantum-ch1-1',
    clientId: 'quantum',
    chapter: 1,
    setup:
      'Kickoff call with Dr. Anya Volkov. She joins exactly on time, no small talk. "I have 30 minutes. Tell me: what is the expected ROI of this engagement in basis points per dollar of fee, and how do you calculate it? I don\'t want to hear about relationships or pipeline — I want a number."',
    questionText:
      'Volkov opened with a bps-per-dollar ROI question. How do you respond?',
    answers: [
      {
        label:
          '"Based on comparable quant HFs on our platform: average LP commitment per successful introduction is $15-25M. At your fee tier, that\'s roughly 40-60x fee recovery on first-year introductions alone, assuming one conversion in 18 months — which is the median for systematic strategies. I\'ll build you a proper model with your specific fund economics by end of week."',
        type: 'optimal',
        probabilityDelta: 17,
        coaching:
          'You opened with a number (40-60x), grounded it in a real comparison cohort, and offered to build a fund-specific model. Volkov respects the attempt even if she\'ll challenge the assumptions. This is infinitely better than "it depends on relationship quality."',
      },
      {
        label:
          '"ROI in capital introduction is hard to quantify directly — success depends on too many variables including market conditions and LP timing."',
        type: 'trap',
        probabilityDelta: -22,
        coaching:
          'You just told a quant PhD that her question is unanswerable. She models far more complex systems than LP conversion rates. "Too many variables" is the answer of someone without data. Volkov will not engage further after hearing this.',
      },
      {
        label:
          '"That\'s a great question — let me pull our outcome data and send you a model after this call."',
        type: 'suboptimal',
        probabilityDelta: -7,
        coaching:
          '"After this call" on the first question is a retreat. She asked upfront because she wants to see if you\'ve thought about it. Even a rough estimate on the call is better than a deferral.',
      },
      {
        label:
          '"Several of our quant fund clients have seen strong outcomes — I can share some case studies of comparable managers."',
        type: 'trap',
        probabilityDelta: -18,
        coaching:
          '"Strong outcomes" and case studies are anecdotal evidence. Volkov runs ML models on structured data. A case study is roughly as convincing to her as a horoscope. Lead with statistics, not stories.',
      },
    ],
    optionalHook: 'number_first',
  },

  {
    id: 'quantum-ch1-2',
    clientId: 'quantum',
    chapter: 1,
    setup:
      'Volkov agrees to proceed with onboarding conditionally. She says: "I need the LP target criteria to be quantitatively defined. Qualitative criteria like \'sophisticated investor\' or \'interested in quant\' are not acceptable. I want AUM threshold, allocation percentage to systematic strategies, and historical commitment size. Can you filter on that?"',
    questionText: 'Volkov wants quantitative LP filters. Can the platform handle that, and what do you commit to?',
    answers: [
      {
        label:
          '"Yes to AUM threshold and historical commitment size — those are hard filters we can set. For allocation percentage to systematic strategies, the data is self-reported and has gaps, but I can layer in a manual verification step. You\'ll get a list of 20-25 allocators with confidence tiers: verified on all three criteria, verified on two, or estimated."',
        type: 'optimal',
        probabilityDelta: 15,
        coaching:
          'You answered yes to what you can actually do, flagged the data quality issue honestly (self-reported = gaps), and offered a tiered confidence structure. Volkov appreciates epistemic honesty about data quality — it\'s a core quant value.',
      },
      {
        label:
          '"Absolutely — we can filter on all of those criteria and generate a highly targeted list."',
        type: 'trap',
        probabilityDelta: -17,
        coaching:
          'If you can\'t fully verify allocation percentages to systematic strategies (and you probably can\'t for most allocators), you just over-promised. Volkov will hold you to this commitment at the QBR, and "actually the data was self-reported" will end the relationship.',
      },
      {
        label:
          '"We can filter by AUM and investment focus, but allocation percentages aren\'t typically available at that level of granularity."',
        type: 'acceptable',
        probabilityDelta: 4,
        coaching:
          'Honest, but incomplete. You said what you can\'t do without offering a workaround. The tiered confidence model is the right solution — flag the limitation, then solve for it.',
      },
      {
        label:
          '"We can do our best to match those criteria, but LP data is always evolving."',
        type: 'suboptimal',
        probabilityDelta: -8,
        coaching:
          '"Our best" and "always evolving" are soft language that Volkov will interpret as "we don\'t have structured data." Be specific about what you can filter on and what requires estimation.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'quantum-ch1-3',
    clientId: 'quantum',
    chapter: 1,
    setup:
      'Volkov sends you a follow-up email asking: "What is the false positive rate in your matching algorithm — i.e., what percentage of \'matches\' result in meetings that don\'t fit our criteria when evaluated post-meeting?" She wants historical platform data.',
    questionText: 'Volkov wants your match quality metrics. What\'s your response?',
    answers: [
      {
        label:
          '"11% post-meeting mismatch rate across the platform overall. For systematic/quant strategies specifically, it\'s lower — around 7% — because the strategy type is more precisely defined in our taxonomy than generalist categories. I\'ll include the full methodology breakdown in the onboarding notes I\'m building for you."',
        type: 'optimal',
        probabilityDelta: 16,
        coaching:
          'You opened with the number (11%, 7%), segmented it to her strategy type (quant = better), and committed to the methodology documentation. This is the hidden trait activating — a number-first answer. Volkov will engage with this data rather than dismiss you.',
      },
      {
        label:
          '"Match quality is high across the platform — we continuously improve our algorithm based on feedback."',
        type: 'trap',
        probabilityDelta: -19,
        coaching:
          'She asked for a false positive rate and you responded with a qualitative quality claim and a continuous improvement platitude. This is what the documentation says before the NDA. Volkov deserves a number.',
      },
      {
        label:
          '"I don\'t have that specific metric at hand — let me check with the data team and follow up."',
        type: 'acceptable',
        probabilityDelta: 2,
        coaching:
          'If you genuinely don\'t have the mismatch rate, saying so is better than making it up. But Volkov is testing whether you have operational command of your own platform data. Not having it on-demand is a signal you\'ll need to overcome.',
      },
      {
        label:
          '"Our matching accuracy is strong — most clients report high satisfaction with the meeting quality."',
        type: 'suboptimal',
        probabilityDelta: -9,
        coaching:
          '"Most clients report high satisfaction" would score a 2/10 on a data quality rubric. Volkov asked for a false positive rate, not a satisfaction survey. Don\'t answer a quantitative question with a qualitative proxy.',
      },
    ],
    optionalHook: 'number_first',
  },

  {
    id: 'quantum-ch1-4',
    clientId: 'quantum',
    chapter: 1,
    setup:
      'After reviewing the ROI model you sent, Volkov replies: "Your model assumes a 14-month time-to-first-LP. I\'ve seen estimates in your materials that say 6-18 months. This is a wide range with no confidence interval. What\'s the standard deviation?"',
    questionText: 'Volkov is calling out a wide estimate range. She wants statistical precision. What do you say?',
    answers: [
      {
        label:
          '"Fair criticism — the range is wide because the 6-month tail is dominated by re-upping LPs (not first relationships), which isn\'t your situation. For first-time relationships with systematic funds >$500M, the distribution tightens considerably: median 14 months, standard deviation roughly 4 months. I should have segmented that in the model. Sending a revision."',
        type: 'optimal',
        probabilityDelta: 15,
        coaching:
          'You diagnosed the source of the wide range (re-ups vs. first relationships), gave her the segmented stats she needed (median + std dev), and owned the modeling error without making excuses. Volkov will respect this. She tests vendors with precision questions; passing the test matters.',
      },
      {
        label:
          '"The range reflects normal variability in LP decision timelines — it\'s not an error in the model."',
        type: 'trap',
        probabilityDelta: -20,
        coaching:
          'You just defended imprecise modeling to a quant. "Normal variability" is precisely what a confidence interval would capture if you\'d bothered to calculate one. She will not forget this response.',
      },
      {
        label:
          '"I\'ll recalculate with tighter parameters for your fund type and send an update."',
        type: 'acceptable',
        probabilityDelta: 4,
        coaching:
          'Updating the model is the right action. Add why the current range is wide (it helps her understand you know the data) before promising the fix — otherwise you\'re just acknowledging the mistake without demonstrating command.',
      },
      {
        label:
          '"The 6-18 month range is based on our entire client base — for a fund your size, the actual timeline is probably in the middle of that range."',
        type: 'suboptimal',
        probabilityDelta: -7,
        coaching:
          '"Probably in the middle" is a shrug dressed up as an estimate. Volkov would be embarrassed to publish analysis this imprecise. Segment the data properly and give her actual numbers.',
      },
    ],
    optionalHook: 'number_first',
  },

  // ─── CHAPTER 2: PRE-EVENT PREP ────────────────────────────────────────────

  {
    id: 'quantum-ch2-1',
    clientId: 'quantum',
    chapter: 2,
    setup:
      'Pre-event prep. Volkov has reviewed your 22-allocator shortlist and reduced it to 10 herself, using her own scoring model. She emails: "I\'ve ranked these 10 by expected value. I\'d like to see your ranking for comparison. If our rankings diverge significantly, I want to understand why."',
    questionText: 'Volkov built her own scoring model and wants you to compare rankings. What do you do?',
    answers: [
      {
        label:
          'Build your own ranking with explicit criteria (AUM tier, allocation to quant, recent manager additions, decision-maker seniority), share both rankings side-by-side, flag the divergences, and explain each one with the data behind your judgment.',
        type: 'optimal',
        probabilityDelta: 15,
        coaching:
          'This is the only acceptable answer. Volkov is running a model-comparison exercise — the kind she does professionally. If you don\'t have a rigorous ranking methodology you can defend, she will conclude that iConnections\' "matching" is a vibes algorithm.',
      },
      {
        label:
          '"Your ranking looks solid — I\'d defer to your judgment since you know your fund\'s priorities better."',
        type: 'trap',
        probabilityDelta: -18,
        coaching:
          'You just abdicated the advisory role she\'s paying for. She wants your ranking to test whether you have independent insight. "I defer to you" is not an answer — it\'s an absence of one.',
      },
      {
        label:
          '"I can provide a ranking, though I\'d want to understand your scoring model first so we\'re comparing apples to apples."',
        type: 'acceptable',
        probabilityDelta: 4,
        coaching:
          'Understanding her model before you share yours is reasonable — it prevents a ranking comparison that\'s comparing different things. But there\'s a risk she reads "I want to see yours first" as not having a model. If you have one, lead with it.',
      },
      {
        label:
          '"Our matching algorithm ranks allocators by fit score — I can export that for you to compare."',
        type: 'suboptimal',
        probabilityDelta: -6,
        coaching:
          'The "algorithm fit score" is a black box to Volkov. She\'ll want to know what the algorithm is actually measuring. Don\'t cite the platform score — build a transparent ranking you can defend point by point.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'quantum-ch2-2',
    clientId: 'quantum',
    chapter: 2,
    setup:
      'Volkov asks: "For the 5 meetings I\'ve approved — what is the probability that each allocator takes a follow-up meeting? I want expected values, not anecdotes."',
    questionText: 'Volkov wants follow-up probability estimates for each approved meeting. How do you respond?',
    answers: [
      {
        label:
          '"Based on their engagement history on our platform: the endowment is 75% likely to follow up (they\'ve taken follow-ups with 6 of 8 managers they\'ve met here), the pension at 60%, the family office at 45% (newer to quant strategies), and the two foundations at 55% and 50% respectively. I\'ll share the underlying data behind each estimate."',
        type: 'optimal',
        probabilityDelta: 16,
        coaching:
          'You gave five numbers with the data source for each. The endowment number is especially good — "6 of 8 managers" is actual evidence, not a general estimate. Volkov will push back on assumptions, but she\'ll engage with this instead of dismissing it.',
      },
      {
        label:
          '"All five allocators have strong track records of engagement — I\'d expect good follow-up rates."',
        type: 'trap',
        probabilityDelta: -20,
        coaching:
          '"Strong track records" and "good follow-up rates" are the soft language Volkov specifically told you she doesn\'t want in Chapter 1. She asked for probabilities. Provide them or explain why you can\'t.',
      },
      {
        label:
          '"I don\'t have per-allocator follow-up probability data, but our overall first-to-second meeting conversion is 62%."',
        type: 'acceptable',
        probabilityDelta: 3,
        coaching:
          'Honest about the data gap, but the overall rate (62%) is better than nothing — and it\'s a number, which Volkov responds to. The gap between "overall 62%" and "per-allocator estimate" is worth acknowledging explicitly.',
      },
      {
        label:
          '"Typically these decisions are made after the first meeting — I can send you follow-up rate data by allocator type."',
        type: 'suboptimal',
        probabilityDelta: -7,
        coaching:
          '"Typically" and "usually" are qualitative hedges in a quantitative conversation. If you have data by allocator type, give it now — don\'t offer it as a future deliverable at the pre-event stage.',
      },
    ],
    optionalHook: 'number_first',
  },

  // ─── CHAPTER 3: EVENT DAY ─────────────────────────────────────────────────

  {
    id: 'quantum-ch3-1',
    clientId: 'quantum',
    chapter: 3,
    setup:
      'Event morning. Volkov finds you before her first meeting and says: "I want to establish a protocol. After each meeting, I will send you a 1-5 rating and one sentence of feedback within 10 minutes. I want you to do the same from your external observation. We compare notes before the next meeting. Is that feasible?"',
    questionText: 'Volkov wants a real-time data loop during the event. How do you respond?',
    answers: [
      {
        label:
          '"Yes — and I love this approach. I\'ll observe where I can and pull allocator body language signals. My ratings will be less granular than yours (you\'re in the room), but I can add context from the allocator\'s behavior with other managers this week. I\'ll set a 10-minute response SLA. Let\'s start with meeting 1."',
        type: 'optimal',
        probabilityDelta: 14,
        coaching:
          'You said yes to her system, added a realistic caveat (your observation is less granular than hers — she\'s in the room), and contributed additive value (allocator behavior with other managers). You also confirmed the SLA. This is collaborative rigor — Volkov\'s native language.',
      },
      {
        label:
          '"That\'s a great idea — I\'ll put together a feedback form for you to fill out after each meeting."',
        type: 'suboptimal',
        probabilityDelta: -7,
        coaching:
          'She proposed a specific two-way protocol and you responded with a one-way form for her to fill out. You missed the "we compare notes" piece entirely — she wants your analysis, not just a place to record hers.',
      },
      {
        label:
          '"I\'m not sure I can be observing meetings and managing logistics at the same time — let\'s prioritize what\'s most important."',
        type: 'trap',
        probabilityDelta: -17,
        coaching:
          'She asked for a clear yes or no, and you responded with a capacity concern. Volkov is low on patience for "I\'m not sure." Even if logistics are tight, you commit to the protocol and execute. No excuse responses.',
      },
      {
        label:
          '"I\'ll track what I can from outside the meetings and send you a debrief summary after the event."',
        type: 'acceptable',
        probabilityDelta: 2,
        coaching:
          '"After the event" is a 6-hour delay on a real-time feedback request. Volkov specifically said "before the next meeting." The post-event summary is a downgrade she didn\'t ask for.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'quantum-ch3-2',
    clientId: 'quantum',
    chapter: 3,
    setup:
      'After meeting 2, Volkov sends you: "Rating: 3/5. The allocator asked one intelligent question about our signal decay model then pivoted to fee structure for 15 minutes. Fee structure conversation at meeting 1 = buyer behavior. I assess 70% follow-up probability." She wants your assessment.',
    questionText: 'Volkov analyzed the meeting and sent her assessment. What\'s your response?',
    answers: [
      {
        label:
          '"Agreed on the fee pivot signal — that\'s classic diligence triage behavior. My external read: that allocator has been in 4 meetings so far today and this was the only one where I saw them open their notebook. That\'s a positive engagement signal that partially offsets the fee-first pivot. I\'d estimate 65% follow-up. Slight delta from yours — the notebook observation is soft data."',
        type: 'optimal',
        probabilityDelta: 16,
        coaching:
          'You agreed where you agree, contributed independent observation data (notebook), gave your own probability (65%), and flagged that your observation is soft data. This is the two-way analytical partnership she designed. She will enjoy this exchange.',
      },
      {
        label:
          '"Good assessment — I\'d agree with your 70% estimate."',
        type: 'suboptimal',
        probabilityDelta: -5,
        coaching:
          'She wanted a comparison, not a confirmation. Just agreeing with her number means you have no independent signal. She\'ll start to question whether your feedback loop is adding value if you just ratify her assessments.',
      },
      {
        label:
          '"I didn\'t have visibility into the meeting — I can\'t add much to your assessment."',
        type: 'trap',
        probabilityDelta: -16,
        coaching:
          'You just opted out of the protocol she designed for both of you. Even without being in the room, you can observe the allocator\'s schedule behavior, their meetings today, their team. "I didn\'t have visibility" is a cop-out.',
      },
      {
        label:
          '"The fee conversation is actually common at a first meeting — I wouldn\'t read too much into it."',
        type: 'acceptable',
        probabilityDelta: 2,
        coaching:
          'Providing context on the fee conversation pattern is useful, but you\'re pushing back on her signal interpretation without offering a competing probability. Add your own estimate or you\'re just adding noise to her analysis.',
      },
    ],
    optionalHook: 'number_first',
  },

  {
    id: 'quantum-ch3-3',
    clientId: 'quantum',
    chapter: 3,
    setup:
      'Between meetings, Volkov stops you: "One of the allocators on my list is not attending — they cancelled this morning. I have a 90-minute gap. What is the highest-expected-value activity for this time? I want your recommendation with a rationale."',
    questionText: 'Volkov has a 90-minute gap and wants a data-justified recommendation. What do you suggest?',
    answers: [
      {
        label:
          '"Highest EV option: there\'s a systematic-focused allocator who wasn\'t in your original top 5 but has a $2B quant allocation and is confirmed attending. A 30-minute intro meeting has a 50% follow-up probability based on their history. Remaining 60 minutes: use the iConnections research terminal to pull Q3 allocation signals on your two pipeline allocators — that\'s actionable intel for your post-event follow-up. Net EV beats any networking alternative."',
        type: 'optimal',
        probabilityDelta: 15,
        coaching:
          'You answered in her language: expected value, specific probabilities, time allocation breakdown. The research terminal suggestion is a high-leverage use of the gap that most CSMs would never think to offer. This is what "senior advisor" CSM looks like.',
      },
      {
        label:
          '"There are several interesting allocators at the event — I can try to arrange an impromptu intro meeting."',
        type: 'suboptimal',
        probabilityDelta: -6,
        coaching:
          '"Several interesting allocators" and "try to arrange" are vague, unquantified suggestions. Volkov asked for expected value with rationale. Specificity is the price of entry with her.',
      },
      {
        label:
          '"Use the time to review your afternoon meeting materials and prepare your pitch."',
        type: 'trap',
        probabilityDelta: -15,
        coaching:
          'Volkov does not need to "prepare her pitch." She\'s a PhD quant who built a real-time feedback protocol before 8am. "Prepare your pitch" is not a recommendation — it\'s a filler answer.',
      },
      {
        label:
          '"You could network informally in the common area or attend the panel — both have relationship-building potential."',
        type: 'trap',
        probabilityDelta: -17,
        coaching:
          '"Relationship-building potential" is exactly the kind of subjective, non-quantified language she told you she doesn\'t want in Chapter 1. She asked for expected value. "Relationship-building potential" will land like nails on a chalkboard.',
      },
    ],
    optionalHook: 'number_first',
  },

  {
    id: 'quantum-ch3-4',
    clientId: 'quantum',
    chapter: 3,
    setup:
      'End of day. Volkov debrief: "Five meetings. My average rating: 3.2/5. One at 5, one at 4, two at 2, one at 3. The two 2s were significant mismatches — they didn\'t understand our strategy and had no quant allocation. What went wrong in the selection process?"',
    questionText: 'Volkov has post-mortemed the day and found two bad matches. What\'s your analysis?',
    answers: [
      {
        label:
          '"The two 2s came from the bottom of the verified tier — allocators who self-reported quant exposure but whose historical commitments don\'t reflect it. That\'s a data quality failure on my side: I should have weighted commitment history more heavily than stated allocation preference. For your next event, I\'m adding a hard filter: minimum 1 confirmed quant commitment in the last 3 years. That removes the false positives."',
        type: 'optimal',
        probabilityDelta: 14,
        coaching:
          'Root cause analysis (self-reported vs. actual commitment history), a specific fix (hard filter: 1 confirmed quant commitment in 3 years), and no excuses. Volkov thinks in systems — this response describes a system failure and a system fix.',
      },
      {
        label:
          '"Allocator readiness for quant strategies is variable — some need more education before they\'re ready to commit."',
        type: 'trap',
        probabilityDelta: -18,
        coaching:
          '"Variable readiness" is the polite version of "I didn\'t vet them well enough." Volkov won\'t accept this framing — she sees through it as an excuse. Diagnose the data failure and commit to the fix.',
      },
      {
        label:
          '"I\'ll review both allocator profiles and understand what signals we missed in the matching process."',
        type: 'acceptable',
        probabilityDelta: 3,
        coaching:
          'Post-hoc review is appropriate, but by now you should already know what went wrong (self-reported vs. verified data). Commit to the specific fix before she ends the debrief call.',
      },
      {
        label:
          '"The mismatches were on the margin — the 3 strong meetings represent a 60% success rate, which is within normal parameters."',
        type: 'suboptimal',
        probabilityDelta: -7,
        coaching:
          'Citing a "60% success rate" to defend two wasted meetings with a quant fund MD is bold. She\'s not interested in normal parameters — she\'s interested in why her time was wasted. Don\'t normalize the failures.',
      },
    ],
    optionalHook: null,
  },

  // ─── CHAPTER 4: POST-EVENT FOLLOW-UP ─────────────────────────────────────

  {
    id: 'quantum-ch4-1',
    clientId: 'quantum',
    chapter: 4,
    setup:
      'One week post-event. Volkov emails: "I need follow-up strategy for the 5/5 meeting — the endowment PM who asked the right questions. What is the optimal contact frequency and medium for maximizing conversion probability? Cite any data you have."',
    questionText: 'Volkov wants an evidence-based follow-up strategy for her best meeting. What do you recommend?',
    answers: [
      {
        label:
          '"Based on this allocator\'s history on our platform: they\'ve converted 3 of 5 funds they\'ve taken a second meeting with. Their preferred follow-up medium is email (they respond to 82% of emails within 72 hours vs. 30% of calls). Optimal cadence for systematic strategies: one substantive email per week for 3 weeks (include one new data point in each), then a follow-up call ask. Starting now: send a one-page answer to the signal decay question they asked — that\'s the hook."',
        type: 'optimal',
        probabilityDelta: 15,
        coaching:
          'Three data points (conversion history, email response rate, call rate), a specific cadence (one email/week for 3 weeks), and a concrete first action (answer the signal decay question). Volkov will implement this as-is. This is the most useful thing you\'ve delivered in the engagement.',
      },
      {
        label:
          '"Follow up within 48 hours with a thank-you note and your deck. Then wait for them to respond before doing anything else."',
        type: 'trap',
        probabilityDelta: -17,
        coaching:
          '"Wait for them to respond" is the passive follow-up strategy that turns warm leads cold. Volkov asked for an optimization approach — active cadence management is the answer, not patience.',
      },
      {
        label:
          '"I\'d recommend a follow-up email this week and a call in two weeks if they don\'t respond."',
        type: 'suboptimal',
        probabilityDelta: -5,
        coaching:
          'The timing is reasonable but the rationale is missing. Volkov asked you to "cite any data you have." Generic timing advice without data backing is a weaker answer than she deserves.',
      },
      {
        label:
          '"I\'ll reach out to the endowment on your behalf to gauge their interest level and report back."',
        type: 'acceptable',
        probabilityDelta: 4,
        coaching:
          'Proactive allocator outreach is valuable — but she asked for a strategy for her own follow-up, not a proxy outreach. Both can be true: you reach out AND you coach her on direct follow-up strategy. Do both.',
      },
    ],
    optionalHook: 'number_first',
  },

  {
    id: 'quantum-ch4-2',
    clientId: 'quantum',
    chapter: 4,
    setup:
      'The endowment PM replies to Volkov\'s follow-up email and says they\'d like to set up a formal due diligence meeting. Volkov forwards the email to you with zero commentary. Just the forwarded email. No question.',
    questionText: 'Volkov forwarded the DD email without context. What do you do?',
    answers: [
      {
        label:
          'Immediately: send Volkov a brief with the endowment\'s typical DD process (timeline, document checklist based on their past manager diligences), flag any Quantum Edge materials that will need refreshing, and offer to coordinate the scheduling. All proactively — without waiting for her to ask.',
        type: 'optimal',
        probabilityDelta: 14,
        coaching:
          'The forward with no comment means "handle this" in Volkov\'s communication style. She doesn\'t ask for help — she expects you to read context and act. Delivering the DD prep brief unprompted is exactly the kind of CSM behavior that makes renewal a foregone conclusion.',
      },
      {
        label:
          '"Congratulations! This is great progress. Let me know how I can help with the DD process."',
        type: 'suboptimal',
        probabilityDelta: -6,
        coaching:
          '"Let me know how I can help" is outsourcing the initiative back to Volkov, who communicates in data and actions, not requests. She forwarded it expecting you to know what to do with it.',
      },
      {
        label:
          '"This is excellent — should I reach out to the endowment to coordinate the meeting?"',
        type: 'acceptable',
        probabilityDelta: 4,
        coaching:
          'Offering to coordinate scheduling is one of the right actions. Go further: also send the DD prep brief. She needs both the logistics handled and the strategic prep. Don\'t ask about one and omit the other.',
      },
      {
        label:
          '"Wonderful news! I\'ll update the attribution tracker to log this as Stage 4 and set a follow-up reminder for 30 days."',
        type: 'trap',
        probabilityDelta: -15,
        coaching:
          'Tracker updates and 30-day reminders are back-office hygiene. She forwarded a real DD request and you responded with CRM administration. Prioritize the client\'s needs, then do your internal housekeeping.',
      },
    ],
    optionalHook: null,
  },

  // ─── CHAPTER 5: RENEWAL CALL ──────────────────────────────────────────────

  {
    id: 'quantum-ch5-opening',
    clientId: 'quantum',
    chapter: 5,
    stage: 'OPENING',
    setup:
      'Renewal call. Volkov joins and opens with no preamble: "Justify this fee in basis points. I want the P&L impact of iConnections attributable introductions expressed as a return on fee. Go."',
    questionText:
      'Volkov opened cold asking for a bps justification of the fee. This is the boss battle. Go.',
    answers: [
      {
        label:
          '"74 basis points on deployed AUM, net of our fee. Here\'s the calculation: endowment in active diligence — estimated $20M commitment based on their median for systematic managers. That\'s $200K in net annual management fee to Quantum Edge. Your annual iConnections fee is $X. Return on fee = [fee multiple]. That number assumes only the endowment converts — the two other Stage 2 relationships are upside."',
        type: 'optimal',
        probabilityDelta: 25,
        coaching:
          'This is the spec scenario — opening with a bps number is the hidden trait (+number_first bonus), and the full ROI calculation is the boss battle optimal response. Walk her through the math step by step. She will check your arithmetic. Make sure it\'s right.',
      },
      {
        label:
          '"The ROI depends on the endowment conversion — if that closes, the return is substantial."',
        type: 'trap',
        probabilityDelta: -22,
        coaching:
          'She said "go" and you said "depends." She asked for a number and you gave her a conditional. Volkov will end this call in 90 seconds if you can\'t produce a bps calculation. Have one ready or don\'t come to the renewal call.',
      },
      {
        label:
          '"I\'ve prepared a full ROI analysis — let me share my screen and walk you through it."',
        type: 'acceptable',
        probabilityDelta: 5,
        coaching:
          'Screen sharing the analysis is fine, but lead with the headline number before you share your screen. "74 basis points — here\'s the model" is stronger than "let me share my screen." She wants the number, then the proof.',
      },
      {
        label:
          '"Before I give you the number, I want to explain the methodology so the calculation is clear."',
        type: 'suboptimal',
        probabilityDelta: -8,
        coaching:
          'She said "go" and you asked to explain your methodology first. In Volkov\'s world, you lead with the answer and then defend the method. Methodology preambles are stalling tactics that experienced quants see through immediately.',
      },
    ],
    optionalHook: 'number_first',
  },

  {
    id: 'quantum-ch5-receipts',
    clientId: 'quantum',
    chapter: 5,
    stage: 'RECEIPTS',
    setup:
      'Volkov reviews your bps calculation. "Your model assumes $20M from the endowment. Their median commitment is $20M for systematic managers. But Quantum Edge\'s strategy is more niche — ML-driven high-frequency macro is not a standard systematic allocation. What\'s your confidence interval on $20M?"',
    questionText: 'Volkov is pushing back on your AUM assumption. How do you defend or revise it?',
    answers: [
      {
        label:
          '"The $20M is the baseline, and you\'re right to flag the strategy premium. Based on their 3 ML-adjacent manager commitments I can identify, the range is $15-30M — wider because the category is smaller. If I re-run with $15M floor, the bps number drops to 55. Still positive. The $20M midpoint is defensible given their stated interest in capacity-constrained strategies."',
        type: 'optimal',
        probabilityDelta: 22,
        coaching:
          'You acknowledged the uncertainty, provided a data-grounded range, recalculated the downside scenario (55 bps), and defended the midpoint with a specific observation (stated interest in capacity-constrained strategies). This is model robustness analysis — Volkov\'s home turf.',
      },
      {
        label:
          '"The $20M is a reasonable estimate — I\'m confident it\'s in the right range."',
        type: 'trap',
        probabilityDelta: -20,
        coaching:
          '"Confident it\'s in the right range" without a confidence interval is not a quant answer. Volkov just asked for a confidence interval explicitly. Providing none is equivalent to failing the question.',
      },
      {
        label:
          '"Fair point — I can revise the model to use a more conservative assumption."',
        type: 'acceptable',
        probabilityDelta: 4,
        coaching:
          'Revising is the right action. But do it now on the call, not after the call. Volkov has a model; you have the data. Run the downside case in real time if you can.',
      },
      {
        label:
          '"The exact number isn\'t the key point — the key point is that the expected value is positive across scenarios."',
        type: 'suboptimal',
        probabilityDelta: -7,
        coaching:
          '"The exact number isn\'t the key point" is the wrong thing to say to someone who opened by asking for an exact number in basis points. She will hear this as you retreating from your model.',
      },
    ],
    optionalHook: 'number_first',
  },

  {
    id: 'quantum-ch5-objection',
    clientId: 'quantum',
    chapter: 5,
    stage: 'OBJECTION_HANDLING',
    setup:
      'Volkov: "My objection is this: the endowment is 14 months into diligence with no commitment. At month 18, my model shows a sharp drop in conversion probability. If they don\'t commit in the next 4 months, the expected value of this engagement goes negative. What is your plan to accelerate the timeline?"',
    questionText: 'Volkov has modeled a 4-month conversion window. How do you address the timeline risk?',
    answers: [
      {
        label:
          '"The diligence stall is real and I\'ve been tracking it. Here\'s what I can do in the next 4 months: one, I\'ll coordinate a direct reference call between the endowment PM and a fund in their portfolio with a similar strategy — that\'s the fastest trust-builder at this stage. Two, I\'ll push for a site visit invitation — endowments at 14 months who visit the office convert at 3x the rate of those who don\'t. Three, I\'m flagging a second allocator who completed diligence on a comparable ML-macro fund last quarter — I can warm-introduce within the week."',
        type: 'optimal',
        probabilityDelta: 23,
        coaching:
          'Three specific, data-backed accelerators (reference call, site visit with a 3x conversion stat, second allocator warm intro). Volkov modeled the timeline — you responded with a model of your own. This is the highest-quality objection response in the game.',
      },
      {
        label:
          '"The endowment timeline is outside our control — diligence processes vary by institution."',
        type: 'trap',
        probabilityDelta: -21,
        coaching:
          'Volkov just gave you a 4-month deadline and you responded that timelines are outside your control. She knows they are — that\'s why she modeled the conversion drop-off. She wants to know what you\'re doing to beat the model, not a shrug about institutional processes.',
      },
      {
        label:
          '"I\'ll follow up more aggressively with the endowment and push for a decision."',
        type: 'suboptimal',
        probabilityDelta: -7,
        coaching:
          '"Follow up more aggressively" is a vague commitment without a mechanism. How will you follow up? What specifically accelerates diligence? Give her the tactics, not the intention.',
      },
      {
        label:
          '"I can put together a 30-day acceleration plan and share it with you by end of week."',
        type: 'acceptable',
        probabilityDelta: 4,
        coaching:
          'A 30-day plan is the right deliverable, but sketch the key elements now. Volkov doesn\'t want to wait until end of week when she\'s got you on the call and 4 months on the clock.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'quantum-ch5-close',
    clientId: 'quantum',
    chapter: 5,
    stage: 'THE_CLOSE',
    setup:
      'Volkov: "I\'ve heard your case. Conditional on the endowment committing by month 18, the expected value is positive and I\'m inclined to renew. Conditional on it not committing, I\'d need a pricing reduction of at least 30% to make the math work. Can you offer a contingent pricing structure?"',
    questionText: 'Volkov wants a contingent pricing structure. She\'s done the math. What\'s your counter?',
    answers: [
      {
        label:
          '"I can\'t do 30% contingent, but here\'s a structure I can commit to: if the endowment doesn\'t commit by month 18, I\'ll provide a 15% credit on Year 2 plus a guaranteed second high-probability pipeline introduction within 60 days of the non-conversion trigger. The credit protects your downside; the new introduction maintains upside. Your expected value stays positive under both scenarios."',
        type: 'optimal',
        probabilityDelta: 24,
        coaching:
          'You engaged her EV framework directly: "your expected value stays positive under both scenarios" is the exact language that closes Volkov. The 15% credit + guaranteed new introduction is a creative counter that she can model. 30% was her opening ask — 15% credit plus value-adds is a defensible counter.',
      },
      {
        label:
          '"30% is a significant ask — I can offer 10% if needed but that would require approval."',
        type: 'suboptimal',
        probabilityDelta: -8,
        coaching:
          '"Requires approval" on a close is a momentum killer. Know your authority before the call. If you can do 10%, say 10% and close. If you can\'t, offer the non-cash alternatives (credit + new introduction) which preserve your margin.',
      },
      {
        label:
          '"A contingent pricing structure is unusual and could set a problematic precedent — let me see if there\'s a standard framework I can propose."',
        type: 'trap',
        probabilityDelta: -20,
        coaching:
          '"Problematic precedent" sounds like you\'re protecting your company\'s interests at the expense of hers. Volkov is a data person — she asked for a contingent pricing model because the math supports it. Fight the math with better math, not policy arguments.',
      },
      {
        label:
          '"If the endowment doesn\'t commit, I\'ll personally advocate for a pricing review at that time."',
        type: 'trap',
        probabilityDelta: -18,
        coaching:
          '"I\'ll personally advocate" is the vaguest possible commitment before a signature moment. Volkov will model this as a 20% probability outcome and adjust her decision accordingly. Give her contractual terms, not personal advocacy.',
      },
    ],
    optionalHook: 'number_first',
  },
];

export default quantumScenarios;
