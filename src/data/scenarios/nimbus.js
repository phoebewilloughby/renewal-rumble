// Nimbus Ventures — Jay Patel, Founder, VC, $150M Fund II + Fund III announced
// Difficulty: Medium (starts 55%) | Fast-talking, FOMO-driven, social-proof hungry
// Hidden trait: Mentioning his media coverage in Ch2 unlocks +10% bonus path

const nimbusScenarios = [

  // ─── CHAPTER 1: ONBOARDING ────────────────────────────────────────────────

  {
    id: 'nimbus-ch1-1',
    clientId: 'nimbus',
    chapter: 1,
    setup:
      'First call with Jay Patel. He joins early, camera on, already talking. Within two minutes he\'s mentioned that he was "just on a panel with Sequoia," that Fund III is oversubscribed in his head already, and that he \'s tried two other platforms and they were "slow and generic." He asks: "So what makes iConnections actually different for a firm like mine?"',
    questionText:
      'Jay is sizing you up. He wants differentiation, not a feature list. How do you answer?',
    answers: [
      {
        label:
          '"The difference is access and specificity. We have 500+ allocators who actively deployed to emerging managers in the last 18 months — not just names in a database. Given Fund III, I\'m thinking about 3-4 family offices who\'ve specifically been looking for $100-200M venture mandates. That\'s the conversation I want to have with you today."',
        type: 'optimal',
        probabilityDelta: 18,
        coaching:
          'You matched his speed, spoke his language (specificity, access, emerging managers), and teased a concrete opportunity without over-promising. The "that\'s the conversation I want to have today" line keeps him engaged and moves the call forward.',
      },
      {
        label:
          'Walk him through iConnections\' platform overview, starting with the profile setup and matching engine.',
        type: 'trap',
        probabilityDelta: -20,
        coaching:
          'Jay name-dropped Sequoia and a panel and you responded with a product tour. He will mentally check out and start texting during your screen share. Lead with his situation, not your features.',
      },
      {
        label:
          '"We\'re the leading capital introduction platform in the industry with 2,000+ allocators and strong outcomes data across fund sizes."',
        type: 'suboptimal',
        probabilityDelta: -6,
        coaching:
          '"Leading platform" and stats are the generic pitch Jay already told you he hates. He said two other platforms were generic — don\'t be number three. Get specific about his fund and his situation immediately.',
      },
      {
        label:
          '"Great question — a few things stand out, but I\'d love to understand what specifically felt generic about your last experience before I answer."',
        type: 'acceptable',
        probabilityDelta: 4,
        coaching:
          'Smart — understanding the failure mode helps you avoid it. But Jay talks fast and moves fast. Too much discovery before your pitch and he\'ll lose patience. Ask one quick diagnostic question, then make your case.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'nimbus-ch1-2',
    clientId: 'nimbus',
    chapter: 1,
    setup:
      'Jay wants to set up his profile. He says: "I want this done in the next hour — send me whatever you need." He\'s about to hop on a flight. You need: fund strategy doc, latest deck, LP references, and GP commitment structure.',
    questionText: 'How do you structure the onboarding ask with Jay?',
    answers: [
      {
        label:
          '"Perfect — I need three things and they\'ll take you 10 minutes max: deck, strategy doc, and GP commitment number. Drop them in this link before you board. I\'ll handle everything else and have a draft profile live before you land."',
        type: 'optimal',
        probabilityDelta: 17,
        coaching:
          'You triaged the list to the three things only he can provide, gave him a time estimate ("10 minutes"), and committed to a deliverable before he lands. Jay loves speed and specificity — this is exactly that.',
      },
      {
        label:
          'Send him the full onboarding checklist and tell him to complete it at his convenience.',
        type: 'trap',
        probabilityDelta: -19,
        coaching:
          'A checklist to a guy boarding a flight is a checklist that never gets done. You had a 60-second window of "send me whatever you need" energy. Use it for the critical path items only.',
      },
      {
        label:
          'Ask him to schedule a 30-minute onboarding call with your team when he\'s back.',
        type: 'suboptimal',
        probabilityDelta: -7,
        coaching:
          '"Schedule a call when you\'re back" is the opposite of Jay\'s tempo. He\'s ready now. The 30-min call can\'t happen because he\'s about to fly. Move fast or lose the moment.',
      },
      {
        label:
          '"I can work with whatever you have — even a partial deck and strategy overview will let me get started on your profile."',
        type: 'acceptable',
        probabilityDelta: 3,
        coaching:
          'Flexible and helpful, but "partial deck" is actually the worst thing to put on the platform — allocators form quick first impressions. Tell him what you need, why you need it, and make it tiny.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'nimbus-ch1-3',
    clientId: 'nimbus',
    chapter: 1,
    setup:
      'Jay\'s profile is live. He sends you a link to a TechCrunch article about Fund III\'s close and says: "Just went live. Can we use this somehow?" He wants the media attention to work for him on the platform.',
    questionText: 'Jay wants to leverage his press coverage. What\'s your play?',
    answers: [
      {
        label:
          '"Absolutely — I\'m going to pin the article to your profile header and draft a short news blurb for the iConnections weekly digest. A fresh fund close announcement is a natural magnet for allocators looking to deploy into venture right now. Let me also message 4-5 LPs who\'ve been tracking your strategy."',
        type: 'optimal',
        probabilityDelta: 16,
        coaching:
          'You said yes with a specific plan of attack. The digest mention and personal LP outreach are real amplifiers. Jay is a FOMO machine — you just created FOMO around Nimbus for the allocators. He\'ll remember this.',
      },
      {
        label:
          '"That\'s great press! Share it on your LinkedIn and tag iConnections — it helps both of us."',
        type: 'suboptimal',
        probabilityDelta: -5,
        coaching:
          'You gave him a social media homework assignment instead of doing the work yourself. He wants the platform to amplify his press — not a content calendar suggestion.',
      },
      {
        label:
          '"Nice! We can mention it in the notes section of your profile."',
        type: 'trap',
        probabilityDelta: -15,
        coaching:
          '"Notes section" is where momentum goes to die. This is a live TechCrunch piece about a fresh fund close. Treat it like the signal it is — put it front and center and build outreach around it.',
      },
      {
        label:
          '"Let me look at what profile customization options are available and get back to you."',
        type: 'acceptable',
        probabilityDelta: 2,
        coaching:
          'Not wrong but too slow for Jay\'s frequency. He wants to ride the wave of the press hit while it\'s warm. "Let me check" means he moves on and the moment passes. Have a plan ready.',
      },
    ],
    optionalHook: null,
  },

  // ─── CHAPTER 2: PRE-EVENT PREP ────────────────────────────────────────────

  {
    id: 'nimbus-ch2-1',
    clientId: 'nimbus',
    chapter: 2,
    setup:
      'Pre-event prep call. Jay asks you to set up 24 allocator meetings at the upcoming event. "I want everyone. I can do 30-minute slots back to back all day." He\'s visibly excited about the upcoming conference, which is the biggest LP event of the season.',
    questionText:
      'Jay wants 24 meetings. What do you actually do?',
    answers: [
      {
        label:
          '"I love the energy — but 24 back-to-backs will burn you out and dilute the signal for allocators. Here\'s what I recommend: 8 hand-picked meetings where I\'ve already verified their venture allocation mandate, plus crafted intros so they know why they\'re sitting with you specifically. Quality over volume, and your close rate goes way up."',
        type: 'optimal',
        probabilityDelta: 20,
        coaching:
          'This is from the spec — it\'s exactly right. You absorbed his enthusiasm, gave him a real number (8), a real reason (verified mandate + crafted intros), and a clear outcome benefit (close rate). Jay responds to data and logic, even when he\'s in hyperdrive mode.',
      },
      {
        label:
          'Confirm you\'ll aim for 24 meetings and start booking as many as you can.',
        type: 'trap',
        probabilityDelta: -22,
        coaching:
          '24 back-to-back meetings is a Mardi Gras float, not a capital raise strategy. Allocators who feel like one of 24 checkboxes don\'t commit capital. You\'ll exhaust Jay, waste allocator goodwill, and tank his outcomes. Push back.',
      },
      {
        label:
          '"That\'s ambitious — let\'s aim for 15 and see how scheduling looks."',
        type: 'suboptimal',
        probabilityDelta: -6,
        coaching:
          'You moderated without explaining why 15 is better than 8. The magic isn\'t in hitting a lower number — it\'s in the quality filter and crafted intros. Give him the reasoning, not just a smaller number.',
      },
      {
        label:
          '"Let me pull the allocator list and send you options — you can decide how many you want."',
        type: 'acceptable',
        probabilityDelta: 3,
        coaching:
          'Showing the options is fine, but putting the volume decision back on Jay when you know 8 is the right answer is a missed advisory moment. He\'s paying you to have a point of view. Have one.',
      },
    ],
    optionalHook: 'media_coverage',
  },

  {
    id: 'nimbus-ch2-2',
    clientId: 'nimbus',
    chapter: 2,
    setup:
      'Jay just got mentioned in a Bloomberg piece about "emerging VC managers to watch." He texts you the link at 7am: "This just dropped. Big week for us. Can we use this before the event next week?"',
    questionText:
      'It\'s 7am and Jay\'s media moment is live. What\'s your first move?',
    answers: [
      {
        label:
          '"Already on it — I saw the Bloomberg piece. I\'m messaging the 8 allocators on your list now with the article as context for why this meeting is timely. I\'ll also pin it to your profile and flag it in the event briefing notes. Let\'s ride this wave."',
        type: 'optimal',
        probabilityDelta: 18,
        coaching:
          'This is the hidden trait moment. You proactively spotted the press and acted before he asked. The allocator outreach with the article as social proof is a legitimate conversion accelerator. This is what Jay hired you for.',
      },
      {
        label:
          '"Congrats! Share it on LinkedIn before the event — allocators will definitely see it there."',
        type: 'trap',
        probabilityDelta: -18,
        coaching:
          'He texted you at 7am expecting a CSM who can activate his media moment. "Post on LinkedIn" is what his intern would say. You had an opportunity to do real amplification work and handed it back to him.',
      },
      {
        label:
          '"Great timing! I\'ll update your profile to feature the article and let the event team know."',
        type: 'acceptable',
        probabilityDelta: 4,
        coaching:
          'Profile update is the right instinct. The missing piece is the proactive allocator outreach — that\'s the highest-leverage use of the media moment. Don\'t just update the profile; weaponize the coverage.',
      },
      {
        label:
          '"Congrats on the feature! We\'ll definitely mention it in your intro meetings."',
        type: 'suboptimal',
        probabilityDelta: -5,
        coaching:
          '"We\'ll mention it" is passive. You should be pushing the article out to allocators before they walk into the room — that\'s the difference between a warm meeting and a cold one.',
      },
    ],
    optionalHook: 'media_coverage',
  },

  {
    id: 'nimbus-ch2-3',
    clientId: 'nimbus',
    chapter: 2,
    setup:
      'Jay asks: "Which allocators are coming to this event that I definitely need to meet? I don\'t want to waste time on randoms." He\'s heard through the grapevine that a major endowment and a sovereign wealth fund are attending.',
    questionText: 'Jay wants the VIP shortlist. How do you respond?',
    answers: [
      {
        label:
          '"I\'ve got the confirmed attendee list. The endowment is real — they\'ve been actively increasing venture exposure and their ticket size fits Fund III perfectly. The sovereign wealth fund is a longer play but worth a brief introduction. I\'m putting them both in your schedule and crafting the intro rationale for each. You\'ll have it by EOD."',
        type: 'optimal',
        probabilityDelta: 16,
        coaching:
          'You confirmed the intel, assessed fit for each (one immediate, one long-play), and committed to a deliverable. Jay loves specificity and inside knowledge — this response signals you\'re tapped in, not just watching from the sideline.',
      },
      {
        label:
          '"I can\'t share specific attendee details, but I can confirm that several major allocators are attending and we\'ll make sure you get the right introductions."',
        type: 'suboptimal',
        probabilityDelta: -7,
        coaching:
          'Jay has clearly already heard rumors about who\'s attending. Playing coy about the attendee list makes you seem less connected than he already is. If you have the data, use it. If the endowment is confirmed, say so.',
      },
      {
        label:
          '"Let me send you the full attendee list and you can identify who you want to meet."',
        type: 'trap',
        probabilityDelta: -17,
        coaching:
          'He asked for your expertise ("who should I definitely meet") and you gave him a homework assignment. Jay hired an advisor, not a data dump. Use the attendee list yourself and come back with a recommendation.',
      },
      {
        label:
          '"I\'ll reach out to both of those allocators before the event to prep them on Nimbus and see if they\'re open to a meeting."',
        type: 'acceptable',
        probabilityDelta: 5,
        coaching:
          'Proactive allocator outreach is the right instinct. Pair it with a fit rationale for each and a confirmed calendar ask — don\'t just "reach out," book the meeting.',
      },
    ],
    optionalHook: null,
  },

  // ─── CHAPTER 3: EVENT DAY ─────────────────────────────────────────────────

  {
    id: 'nimbus-ch3-1',
    clientId: 'nimbus',
    chapter: 3,
    setup:
      'Event morning. Jay texts at 8am: "I just ran into [Competitor Fund X] in the hotel lobby. They\'re here with a 3-person IR team and a custom event app. Feeling a bit outgunned."',
    questionText: 'Jay is rattled by a competitor sighting. How do you reset him?',
    answers: [
      {
        label:
          '"Let them have the team and the app. You have 8 verified meetings with allocators who already know why they\'re meeting you specifically — that\'s a home-court advantage their spray-and-pray IR team doesn\'t have. Stay in your lane and own the quality game today."',
        type: 'optimal',
        probabilityDelta: 15,
        coaching:
          'You reframed the comparison immediately and gave him a concrete reason his approach is superior. "Home-court advantage" and "quality game" are the competitive language Jay understands. You\'re not dismissing his concern — you\'re redirecting the energy.',
      },
      {
        label:
          '"Don\'t worry about competitors — focus on your meetings today."',
        type: 'suboptimal',
        probabilityDelta: -5,
        coaching:
          '"Don\'t worry about it" is the verbal equivalent of a pat on the head. Jay is competitive — acknowledge the competitor and then give him the real reason he\'s going to win today.',
      },
      {
        label:
          '"Want me to see if we can squeeze in a couple more meetings to make sure you\'re fully booked?"',
        type: 'trap',
        probabilityDelta: -18,
        coaching:
          'He\'s feeling outgunned and you responded by trying to inflate his meeting count — the exact opposite of the quality strategy you sold him on. Stay consistent. More meetings is not the answer.',
      },
      {
        label:
          '"That firm has a huge IR operation — it\'s a different model. What matters is the allocator quality in your meetings."',
        type: 'acceptable',
        probabilityDelta: 4,
        coaching:
          'Correct framing, but "it\'s a different model" can sound dismissive. Be more specific about why his approach wins today — he needs confidence fuel, not a concession that they\'re better resourced.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'nimbus-ch3-2',
    clientId: 'nimbus',
    chapter: 3,
    setup:
      'Between morning meetings, Jay messages you: "Second meeting — the family office guy knew about the Bloomberg piece before I mentioned it. How did that happen?" He\'s pleased but curious.',
    questionText: 'Jay is asking about the pre-meeting prep you did. How do you explain it?',
    answers: [
      {
        label:
          '"I sent the Bloomberg article to all 8 allocators as part of their briefing notes yesterday — so they\'d walk in already warmed up on you. When the room already knows who you are, the meeting starts on Chapter 2 instead of Chapter 1."',
        type: 'optimal',
        probabilityDelta: 17,
        coaching:
          '"Starts on Chapter 2 instead of Chapter 1" is the kind of line Jay will quote to other founders. You did the work, you explained the strategy, and you made him feel like he has a sophisticated operation behind him. This is relationship gold.',
      },
      {
        label:
          '"Great news! I\'m glad the prep worked."',
        type: 'suboptimal',
        probabilityDelta: -4,
        coaching:
          'You did something genuinely impressive and then undersold it. Tell him exactly what you did so he understands the value — and so he associates that value with the renewal decision coming up.',
      },
      {
        label:
          '"That\'s iConnections\' network at work — word travels fast in this community."',
        type: 'trap',
        probabilityDelta: -15,
        coaching:
          '"Word travels fast" is vague at best and inaccurate at worst. You specifically sent the article — take credit for it. Obscuring your own good work doesn\'t make you modest; it makes you forgettable.',
      },
      {
        label:
          '"The allocator community is well-networked — your press coverage is getting traction organically."',
        type: 'acceptable',
        probabilityDelta: 2,
        coaching:
          'Partially true, partially evasive. The organic traction is nice, but you specifically did prep work. Separate those two things — own what you did, and give the organic network a bonus mention.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'nimbus-ch3-3',
    clientId: 'nimbus',
    chapter: 3,
    setup:
      'One of Jay\'s afternoon meetings goes long and causes a 20-minute cascade delay. His last meeting of the day is with a sovereign wealth fund manager who\'s a notoriously tight scheduler. Jay says: "Can you push my 4:30 back 20 minutes?"',
    questionText: 'The domino effect is threatening the marquee meeting. What do you do?',
    answers: [
      {
        label:
          'Call the SWF contact directly, explain Jay\'s running late, and offer two options: a short 15-minute introductory meeting now, or a 30-minute call the week after the event. Don\'t leave it up in the air.',
        type: 'optimal',
        probabilityDelta: 14,
        coaching:
          'You took ownership of an awkward conversation Jay doesn\'t want to have, offered two real solutions, and kept the relationship alive. The post-event call option actually preserves the quality of the interaction.',
      },
      {
        label:
          'Text the SWF manager asking if 4:50 works instead.',
        type: 'suboptimal',
        probabilityDelta: -6,
        coaching:
          'A text delay request to a sovereign wealth fund manager is informal and abrupt. That\'s a relationship to handle more carefully — a brief personal call is better.',
      },
      {
        label:
          'Tell Jay to wrap up his current meeting immediately, even if it means cutting the conversation short.',
        type: 'acceptable',
        probabilityDelta: 3,
        coaching:
          'Protecting the SWF meeting is the right priority. But "wrap up immediately" without a plan for the SWF contact means he\'s still walking in frazzled. Handle both sides simultaneously.',
      },
      {
        label:
          'Let the 4:30 lapse and offer to reschedule the SWF meeting for a future event.',
        type: 'trap',
        probabilityDelta: -20,
        coaching:
          'The SWF was the marquee meeting Jay was most excited about and you\'re recommending you just let it go? Sovereign wealth fund attendance at events is not guaranteed. Fight for the meeting.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'nimbus-ch3-4',
    clientId: 'nimbus',
    chapter: 3,
    setup:
      'End of day. Jay had 7 of his 8 meetings (the SWF got rescheduled). He\'s pumped: "Best event I\'ve ever done. Four of those allocators are serious. What\'s the move tonight?" There\'s a conference dinner and a separate private dinner hosted by a competing platform.',
    questionText: 'Jay has social energy to burn. How do you advise his evening?',
    answers: [
      {
        label:
          '"Go to the conference dinner, not the competitor dinner. I\'ll seat you next to the endowment PM — I already checked the table assignments. One informal dinner conversation can do what three formal meetings can\'t. I\'ll send you two talking points for each of your four serious conversations."',
        type: 'optimal',
        probabilityDelta: 16,
        coaching:
          'You knew the seating assignments (good CSM prep), made a specific recommendation, gave him a reason (informal > formal), and armed him with talking points. He walks to dinner feeling strategic, not just social.',
      },
      {
        label:
          '"Go to both if you can — show face at the conference dinner and pop by the other one."',
        type: 'suboptimal',
        probabilityDelta: -5,
        coaching:
          '"Pop by" events feel transactional. Jay is operating in a trust-based relationship world — showing up briefly to both can read as networking mercenary behavior to sophisticated allocators. Pick one and be present.',
      },
      {
        label:
          '"Up to you — both are good options and it depends on who you want to connect with."',
        type: 'trap',
        probabilityDelta: -16,
        coaching:
          'He asked for a recommendation and you gave him a shrug. Jay is decisive and fast — he wants a smart advisor with an opinion. "Up to you" in this context is a missed value moment.',
      },
      {
        label:
          '"Get some rest — you\'ve been going hard all day. The follow-ups are more important than the dinner."',
        type: 'acceptable',
        probabilityDelta: 2,
        coaching:
          'Protecting his energy is considerate, but Jay is clearly high-energy and wants to use tonight strategically. Advising rest when he\'s asking "what\'s the move" reads slightly tone-deaf. Channel the energy, don\'t redirect it.',
      },
    ],
    optionalHook: null,
  },

  // ─── CHAPTER 4: POST-EVENT FOLLOW-UP ─────────────────────────────────────

  {
    id: 'nimbus-ch4-1',
    clientId: 'nimbus',
    chapter: 4,
    setup:
      'Two days post-event. Jay sends you a voice note at 6am: "I need custom follow-up emails for the four serious allocators. These can\'t be templated — they need to reference specific things from our conversations. Can you draft them?"',
    questionText: 'Jay wants hyper-personalized follow-ups. What\'s your approach?',
    answers: [
      {
        label:
          '"Send me your 3-line memory dump for each conversation — just voice note it, I\'ll transcribe. I\'ll draft four custom emails that reference those specifics, keep them under 150 words each, and send you drafts by noon for review."',
        type: 'optimal',
        probabilityDelta: 15,
        coaching:
          'You asked for the inputs he uniquely has (the conversation details), made the input mechanism frictionless (voice note), set a tight deadline (noon), and kept the output format clear (under 150 words). Jay will love this system.',
      },
      {
        label:
          '"I can draft templates and leave blanks for you to fill in the personalized details."',
        type: 'suboptimal',
        probabilityDelta: -7,
        coaching:
          'He explicitly said "these can\'t be templated." Blanks-to-fill is a template in disguise. He knows the difference. Go back for the actual specifics from the conversation before drafting.',
      },
      {
        label:
          '"Absolutely — let\'s schedule a 30-min call this morning where you can walk me through each conversation and I\'ll draft from there."',
        type: 'acceptable',
        probabilityDelta: 4,
        coaching:
          'A call works, but 30 minutes is a big ask for 6am intel gathering. Voice notes are faster, less scheduling friction, and let Jay deliver the info at 100 mph, which is his natural speed.',
      },
      {
        label:
          '"The follow-up emails are really Jay\'s voice to write — I can give you a structure but the personalization needs to come from you."',
        type: 'trap',
        probabilityDelta: -19,
        coaching:
          'He asked you to draft them. He knows his voice is in the email — that\'s why he\'s giving you the conversation details to work from. "That\'s really your job" is not the CSM answer.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'nimbus-ch4-2',
    clientId: 'nimbus',
    chapter: 4,
    setup:
      'One of the four allocators — a major university endowment — responds to Jay\'s follow-up and requests a Zoom call within the week. Jay forwards the email with: "This is big. How do I not screw this up?"',
    questionText: 'Marquee allocator wants a Zoom. How do you prep Jay?',
    answers: [
      {
        label:
          '"I\'ll send you a one-page brief on the endowment by tomorrow morning: their venture allocation history, current portfolio overlaps with your deals, and the two questions they almost always ask first-time managers. You focus on your thesis; I\'ll make sure you walk in knowing their language."',
        type: 'optimal',
        probabilityDelta: 16,
        coaching:
          'Portfolio overlap data and "questions they always ask" are the CSM value-adds that no amount of prep time gets Jay on his own. You\'re giving him an unfair advantage. That\'s the job.',
      },
      {
        label:
          '"Just be yourself — they already want to meet you, so don\'t overthink it."',
        type: 'trap',
        probabilityDelta: -16,
        coaching:
          'This is a major university endowment and Jay just asked how not to screw up. "Just be yourself" is motivational poster advice. He needs specific prep materials and you have access to the allocator\'s history. Use it.',
      },
      {
        label:
          '"Practice your pitch and make sure you can answer questions about fund size, strategy, and team."',
        type: 'suboptimal',
        probabilityDelta: -6,
        coaching:
          'Generic prep advice for a non-generic moment. Jay knows his fund size and strategy — he doesn\'t need that coaching. What he needs is intel on the specific allocator, not a checklist.',
      },
      {
        label:
          '"Send me the endowment\'s name and I\'ll pull their investment history and send you a brief before the call."',
        type: 'acceptable',
        probabilityDelta: 5,
        coaching:
          'You got there — pulling the investment history is the right move. The optimal response goes one step further: commit to specific outputs (portfolio overlaps, their usual questions) so he knows exactly what to expect.',
      },
    ],
    optionalHook: null,
  },

  // ─── CHAPTER 5: RENEWAL CALL ──────────────────────────────────────────────

  {
    id: 'nimbus-ch5-opening',
    clientId: 'nimbus',
    chapter: 5,
    stage: 'OPENING',
    setup:
      'Renewal call. Jay joins 3 minutes early and kicks off immediately: "Before we get into anything — Andreessen\'s platform just reached out. They\'re launching a capital intro product for emerging managers. I want to hear your case for why iConnections is still the move."',
    questionText: 'Jay opened with a competitor threat. How do you respond without flinching?',
    answers: [
      {
        label:
          '"Glad they reached out — means the space is worth competing in. Here\'s what I\'d tell you to compare: in the last year, you had 8 targeted meetings with verified allocators, four went to follow-up, one is in active diligence. Ask them what their equivalent outcome number is for emerging managers. I know ours."',
        type: 'optimal',
        probabilityDelta: 22,
        coaching:
          'You didn\'t defend iConnections — you gave Jay a framework to do his own comparison. Competitive confidence without trash-talking, anchored in his actual outcomes. The "I know ours" line is quietly devastating to the competitor\'s pitch.',
      },
      {
        label:
          '"iConnections has been in this space for years and our allocator network is significantly more established than any new entrant."',
        type: 'suboptimal',
        probabilityDelta: -6,
        coaching:
          'Longevity and size arguments are the incumbent\'s defensive crouch. Jay doesn\'t care about your history — he cares about his outcomes. Lead with his numbers, not your credentials.',
      },
      {
        label:
          '"A16Z\'s network is impressive — I\'d be happy to set up a comparison call where we walk through our platform side by side."',
        type: 'trap',
        probabilityDelta: -20,
        coaching:
          'You just offered to help him evaluate your competitor. A comparison call is not a renewal strategy. Lead with your value and let him do the competitor research on his own time.',
      },
      {
        label:
          '"That\'s worth taking seriously — can you tell me more about what they\'re offering? I want to make sure we\'re addressing the right things."',
        type: 'acceptable',
        probabilityDelta: 4,
        coaching:
          'Understanding the competitive offer is useful, but don\'t let the discovery consume the momentum. A quick "what are they offering?" is fine, but follow it immediately with your own evidence before he gets too deep into the competitor framing.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'nimbus-ch5-receipts',
    clientId: 'nimbus',
    chapter: 5,
    stage: 'RECEIPTS',
    setup:
      'Jay pushes for specifics: "You mentioned one active diligence — what happened with the other three follow-ups? I need to know if I\'m actually getting pipeline value or just good meetings."',
    questionText: 'Jay wants pipeline accountability. What\'s your answer?',
    answers: [
      {
        label:
          '"Here\'s the breakdown: two are ongoing relationships — both allocators re-engaged at the follow-up event. One paused due to an internal re-org that had nothing to do with Nimbus. The active diligence is your real prize and it\'s from the endowment introduction we set up post-event. I can show you the allocator response thread if you want the receipts."',
        type: 'optimal',
        probabilityDelta: 21,
        coaching:
          '"I can show you the receipts" is the line that wins Jay over. You had the granular data, you didn\'t hide the paused relationship (which builds trust), and you explained it accurately. Transparency + specificity = credibility.',
      },
      {
        label:
          '"Pipeline outcomes are always variable — what matters is that the quality of introductions was strong and the active diligence represents a real opportunity."',
        type: 'trap',
        probabilityDelta: -20,
        coaching:
          '"Pipeline is always variable" is the "weather is unpredictable" of sales justifications. Jay is asking for specifics and you responded with a hedge. You\'re one more vague answer away from losing this account.',
      },
      {
        label:
          '"Three of the four are still warm and could convert — follow-up conversations are ongoing."',
        type: 'suboptimal',
        probabilityDelta: -7,
        coaching:
          '"Could convert" and "ongoing conversations" are soft language. Jay wants the actual status. If you know it, say it. If you don\'t, tell him you\'ll pull the allocator engagement data and send it by EOD.',
      },
      {
        label:
          '"Let me pull together an updated pipeline report and send it over this week."',
        type: 'acceptable',
        probabilityDelta: 3,
        coaching:
          'Committing to data delivery is better than hedging — but a renewal call is the worst time to promise a report you don\'t have in hand. Come prepared. Every number Jay will ask about, you should already have on screen.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'nimbus-ch5-objection',
    clientId: 'nimbus',
    chapter: 5,
    stage: 'OBJECTION_HANDLING',
    setup:
      'Jay: "Fund III is raising now. I need more from the platform than Fund II got — more events, more exclusive access, more personalization. If you can\'t scale with me, the a16z product might fit better."',
    questionText: 'Jay is asking for more and holding up a competitor as leverage. How do you respond?',
    answers: [
      {
        label:
          '"Fund III is a different raise and you\'re right to want a different playbook. Here\'s what I\'m proposing: priority event placement, dedicated allocator introductions for the $500M+ LP segment that Fund III targets, and a quarterly briefing on which allocators are actively building venture allocations. That\'s the upgraded tier — let\'s talk about what it looks like contractually."',
        type: 'optimal',
        probabilityDelta: 23,
        coaching:
          'You validated the ask without capitulating to the competitor threat. You named specific upgrades that match Fund III\'s actual needs ($500M+ LP segment, venture allocation tracking). You moved the conversation toward a contract discussion, which is exactly where you want to be.',
      },
      {
        label:
          '"I completely understand — let me set up a call with our enterprise team to discuss what a premium tier would look like."',
        type: 'suboptimal',
        probabilityDelta: -5,
        coaching:
          'Another enterprise team handoff at a critical moment. You should own this conversation. Know your upgrade options before the renewal call so you can present them yourself.',
      },
      {
        label:
          '"We can definitely offer more — how much more are you looking to spend?"',
        type: 'trap',
        probabilityDelta: -18,
        coaching:
          '"How much are you looking to spend" is a buying question, not a value question. Jay is telling you what he needs. Meet the needs with a specific offer first, then price it.',
      },
      {
        label:
          '"The platform is built to scale with you — we just need to identify which specific features you want to activate for Fund III."',
        type: 'acceptable',
        probabilityDelta: 4,
        coaching:
          '"Built to scale" is reassuring but generic. You need to show him what scaling looks like for his specific raise. Give him the concrete upgraded features, not the promise that they exist.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'nimbus-ch5-close',
    clientId: 'nimbus',
    chapter: 5,
    stage: 'THE_CLOSE',
    setup:
      'Jay is nodding along. "I like the Fund III upgrade package. But I want exclusivity — I don\'t want three other VC funds in the same allocator meetings. And I want first-look at new allocators entering the platform before they go to the general pool."',
    questionText: 'Jay wants exclusivity terms that are hard to promise. How do you close without overpromising?',
    answers: [
      {
        label:
          '"Here\'s what I can commit to: we\'ll never schedule two direct competitors in the same allocator meeting slot, and I\'ll flag new allocators whose mandate matches Nimbus to you within 24 hours of onboarding — before they go into the matching pool. That\'s not contractual exclusivity but it\'s a meaningful first-mover advantage. I want to put that in writing."',
        type: 'optimal',
        probabilityDelta: 24,
        coaching:
          'You gave him something real (same-slot exclusivity, 24-hour first look) without promising platform-wide exclusivity you can\'t deliver. "I want to put that in writing" moves toward contract immediately. Jay gets his win; you don\'t set a trap for yourself.',
      },
      {
        label:
          '"Full exclusivity isn\'t something we offer, but let me see what I can do informally."',
        type: 'trap',
        probabilityDelta: -21,
        coaching:
          '"Informally" is the contractual equivalent of a handshake promise that gets forgotten by Q3. Jay will hold you to informal commitments just as hard as written ones — and you\'ll have no documentation when it breaks. Never offer informal commitments you can\'t formalize.',
      },
      {
        label:
          '"I can offer exclusive preferred scheduling and early access to new allocators — let me confirm the specifics with the team and follow up."',
        type: 'suboptimal',
        probabilityDelta: -6,
        coaching:
          'Close-to-the-line but "let me confirm with the team" introduces delay and uncertainty right at the finish line. Know your answer before the call — or have a specific counter-offer ready that you can commit to on the spot.',
      },
      {
        label:
          '"Exclusivity is a standard request from top funds — we can make that work."',
        type: 'trap',
        probabilityDelta: -19,
        coaching:
          'You just agreed to full exclusivity that you cannot possibly deliver to every "top fund" on the platform. This is the promise that gets you a screaming call from Jay in Month 3 when he sees another VC in his allocator meeting.',
      },
    ],
    optionalHook: null,
  },
];

export default nimbusScenarios;
