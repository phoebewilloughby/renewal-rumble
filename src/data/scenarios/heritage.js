// Heritage Family Office — William Hartford III, Principal, Multi-Family Office, $5B AUM
// Difficulty: Hard (starts 40%) | Old money, traditional, relationship-driven, slow to commit
// Hidden trait: Referencing past in-person Global Alts moment unlocks +20% trust bonus in Ch5

const heritageScenarios = [

  // ─── CHAPTER 1: ONBOARDING ────────────────────────────────────────────────

  {
    id: 'heritage-ch1-1',
    clientId: 'heritage',
    chapter: 1,
    setup:
      'First call with William Hartford III. He answers on the second ring. His office background is a wall of dark wood paneling with what appears to be a Flemish oil painting. He speaks slowly and deliberately. "I\'ll be direct with you. We were introduced to iConnections through Thomas Whitmore at the Global Alts dinner last spring. Thomas thinks highly of the organization. That endorsement carries weight with me. Now — what exactly are you proposing?"',
    questionText:
      'William has opened with a relationship-based endorsement. How do you frame the engagement?',
    answers: [
      {
        label:
          '"Thomas\'s endorsement means a great deal to us, and I take the responsibility of that introduction seriously. What I\'m proposing is straightforward: we serve as a thoughtful connector between Heritage and managers you haven\'t yet encountered — with the emphasis on quality, discretion, and fit with your established investment philosophy. Nothing rushed, nothing speculative. We work at your pace."',
        type: 'optimal',
        probabilityDelta: 15,
        coaching:
          'You honored the introduction (the endorsement is William\'s currency), positioned iConnections in terms he values (quality, discretion, fit), and made a commitment to his tempo. "We work at your pace" is the most important phrase in this answer — it\'s the opposite of what he fears about tech platforms.',
      },
      {
        label:
          '"Thank you for the context on Thomas — we appreciate the connection! Let me walk you through our platform\'s capabilities and what we can unlock for Heritage."',
        type: 'suboptimal',
        probabilityDelta: -7,
        coaching:
          '"Platform capabilities" and "unlock" are startup language. William will hear it as exactly the kind of growth-hacking, high-velocity, tech-first approach he doesn\'t trust. Tone is content with William Hartford III.',
      },
      {
        label:
          '"Wonderful — Thomas is a great champion of what we do! Can you tell me a bit more about Heritage\'s current investment strategy so I can tailor our offering?"',
        type: 'acceptable',
        probabilityDelta: 3,
        coaching:
          'Discovery before the pitch is right, but "wonderful" and "great champion" are exclamation-mark energy in a dark-wood-paneling conversation. Match his register before you ask questions — measured, deliberate, and professional.',
      },
      {
        label:
          '"We are the leading digital platform for connecting alternative fund managers with institutional capital. Our network includes 2,000+ allocators and we\'ve facilitated over $50B in introductions."',
        type: 'trap',
        probabilityDelta: -20,
        coaching:
          'William doesn\'t care about your network size or $50B stat. He cares about whether you\'re a trustworthy partner who operates with discretion and relationship depth. A features-and-figures pitch is the fastest way to lose old money.',
      },
    ],
    optionalHook: 'global_alts',
  },

  {
    id: 'heritage-ch1-2',
    clientId: 'heritage',
    chapter: 1,
    setup:
      'William agrees to explore the platform. He says: "I\'d like to understand your process for vetting the managers on your platform. We have declined introductions from two other networks in recent years because the manager quality was not consistent with our standards. What assurances can you give me?"',
    questionText: 'William is raising manager quality as a gatekeeping concern. How do you respond?',
    answers: [
      {
        label:
          '"Our vetting process starts with a minimum criteria screen — track record, team depth, institutional infrastructure — but more importantly, I review every manager personally before recommending an introduction to Heritage. I\'m not going to send you someone I wouldn\'t stake my professional reputation on. If a manager doesn\'t clear that bar, you won\'t see them."',
        type: 'optimal',
        probabilityDelta: 16,
        coaching:
          '"I review every manager personally" and "I wouldn\'t stake my professional reputation on" are the phrases that resonate with William. He doesn\'t want a process document — he wants to know a human being is standing behind every introduction. Make it personal.',
      },
      {
        label:
          '"We have robust vetting criteria including minimum AUM thresholds, background checks, and compliance verification."',
        type: 'suboptimal',
        probabilityDelta: -6,
        coaching:
          '"Robust criteria" and "compliance verification" sound like the terms of service, not a relationship commitment. William isn\'t asking about your compliance infrastructure — he\'s asking if you can be trusted. Answer the question he\'s actually asking.',
      },
      {
        label:
          '"Our platform has hundreds of managers vetted through our proprietary process — I can send you our vetting methodology document."',
        type: 'trap',
        probabilityDelta: -19,
        coaching:
          '"Hundreds of managers" is the wrong unit of measurement for someone who wants fewer, better introductions. And a "methodology document" is impersonal to the point of insulting. William wants a human commitment, not a PDF.',
      },
      {
        label:
          '"I can arrange for you to speak with two of our existing family office clients who can speak to the quality of managers they\'ve been introduced to."',
        type: 'acceptable',
        probabilityDelta: 4,
        coaching:
          'References are valuable with William — he respects institutional vouching. But make the offer after you\'ve made the personal commitment yourself. Lead with "I stand behind every intro" then offer the references as supporting evidence.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'heritage-ch1-3',
    clientId: 'heritage',
    chapter: 1,
    setup:
      'William says he wants to start with a very limited scope: "I\'d like to see two or three introductions over the next six months before committing to anything broader. If the quality is there, we\'ll discuss expanding the relationship." He\'s willing to sign a short-term arrangement.',
    questionText: 'William wants to start small. Do you push for more or accept his terms?',
    answers: [
      {
        label:
          '"That\'s entirely reasonable — and frankly, I prefer it. Two or three well-chosen introductions will tell us more than twenty mediocre ones. I\'d ask for one thing: that you give me a clear picture of what an ideal manager looks like to Heritage, so the introductions I make are the right ones from day one. Quality over velocity."',
        type: 'optimal',
        probabilityDelta: 17,
        coaching:
          'You accepted his pace without negotiating it away (which would have been a trust-breaker), demonstrated alignment with his values (quality over velocity), and asked for the one input you need to serve him well. William will appreciate that you didn\'t push for more.',
      },
      {
        label:
          '"I understand the caution — but I\'d encourage you to consider a 12-month commitment so we have enough time to generate meaningful results."',
        type: 'trap',
        probabilityDelta: -19,
        coaching:
          'He said six months and you immediately tried to extend it. William values relationships where the other party listens to and respects his stated preferences. Pushing against his explicit terms in the first conversation is a trust-ender.',
      },
      {
        label:
          '"That works perfectly. Let me set up the short-term arrangement and we\'ll take it from there."',
        type: 'acceptable',
        probabilityDelta: 4,
        coaching:
          'Graceful acceptance is the minimum. Go one step further: ask for the ideal manager criteria now so the first introductions are genuinely excellent. Accepting terms without gathering the intelligence to execute well is a missed opportunity.',
      },
      {
        label:
          '"I\'d like to at least ensure we have enough introductions planned to give the platform a fair evaluation — 2-3 may not be statistically significant."',
        type: 'suboptimal',
        probabilityDelta: -8,
        coaching:
          '"Statistically significant" is the wrong frame for William Hartford III. He doesn\'t want statistical significance — he wants three introductions that matter. This language will put him off.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'heritage-ch1-4',
    clientId: 'heritage',
    chapter: 1,
    setup:
      'William sends you an email at the end of the week. It\'s formal and letter-style, not a typical business email. He outlines Heritage\'s investment criteria in detail: long-term orientation (10+ year relationships), preference for single-family office structures, disinterest in funds with heavy institutional LP bases (he prefers lower-profile vehicles), and an aversion to funds that market heavily. He signs it "William H. Hartford III."',
    questionText: 'William just sent you a detailed, formal brief of Heritage\'s investment philosophy. How do you respond?',
    answers: [
      {
        label:
          'Reply in kind — a formal, measured response that summarizes your understanding of his criteria in clear language, commits to honoring them in your introductions, and proposes an in-person meeting (or phone call if geography doesn\'t allow) to ensure you have a complete picture before making any introductions.',
        type: 'optimal',
        probabilityDelta: 15,
        coaching:
          'Matching his formality is the highest-signal move here. He took time to write a letter-style email. Responding with a casual reply ("Thanks, William! Got it!") would signal you don\'t understand who you\'re working with. Mirror the medium and the register.',
      },
      {
        label:
          '"Great context, William — I\'ve got all of this noted in our system and will use it to tailor our matches for Heritage!"',
        type: 'trap',
        probabilityDelta: -18,
        coaching:
          '"Noted in our system" and the exclamation point are two separate errors. One is impersonal (his criteria belong to a relationship, not a database), and the other is the wrong register entirely. Read the room. The room has oil paintings.',
      },
      {
        label:
          '"Thank you for the detailed overview. I will ensure all introductions are aligned with these priorities."',
        type: 'acceptable',
        probabilityDelta: 4,
        coaching:
          'Tone-appropriate and professional. The gap is the missed opportunity to propose in-person or deeper alignment — William is a relationship investor, and the phone-first instinct to deepen understanding before acting is exactly what would impress him.',
      },
      {
        label:
          '"This is very helpful. I\'ll update your profile criteria on the platform to reflect these preferences and our algorithm will do the rest."',
        type: 'trap',
        probabilityDelta: -20,
        coaching:
          '"The algorithm will do the rest" is the sentence that ends the Heritage relationship. William described a human, relationship-based set of criteria and you offloaded them to an algorithm. This is the single worst possible response.',
      },
    ],
    optionalHook: null,
  },

  // ─── CHAPTER 2: PRE-EVENT PREP ────────────────────────────────────────────

  {
    id: 'heritage-ch2-1',
    clientId: 'heritage',
    chapter: 2,
    setup:
      'There\'s an upcoming iConnections event that\'s a strong fit for Heritage — it\'s the Global Alts conference, the same one where William was introduced through Thomas Whitmore. You want to encourage William to attend. However, he has not attended any events in his first six months.',
    questionText: 'How do you approach the event invitation with William?',
    answers: [
      {
        label:
          '"William — the Global Alts conference is coming up in March. This is the same gathering where Thomas introduced you to us last spring, and several of the managers I\'ve been considering for Heritage will be there. I\'d welcome the opportunity to introduce you in person rather than by email. Would you be open to attending? I can arrange a small lunch with two managers I\'d like you to meet, separate from the main program."',
        type: 'optimal',
        probabilityDelta: 18,
        coaching:
          'You invoked the Global Alts moment (his entry point, already meaningful to him), positioned the in-person introduction as superior to email (which William believes instinctively), and offered a curated, discrete lunch rather than a mass networking event. This is the hidden trait being primed for Ch5.',
      },
      {
        label:
          '"Our upcoming Global Alts conference has 500+ attendees including top managers and allocators — it\'s a great opportunity to expand your network!"',
        type: 'trap',
        probabilityDelta: -19,
        coaching:
          '"500+ attendees" and "expand your network" are the exact signals that repel William. He didn\'t build a $5B multi-family office by networking at 500-person events. He did it through careful, private relationships. Describe the event his way, not your marketing team\'s way.',
      },
      {
        label:
          '"There\'s a conference in March that may be of interest — I can send you the agenda and details."',
        type: 'suboptimal',
        probabilityDelta: -6,
        coaching:
          'Sending an agenda is passive and impersonal. William needs a personal invitation with a curated reason to attend — not a brochure to evaluate on his own time.',
      },
      {
        label:
          '"You should consider attending our next event — many of Heritage\'s peers will be there and it could be valuable."',
        type: 'suboptimal',
        probabilityDelta: -7,
        coaching:
          '"Heritage\'s peers" is vague, and "could be valuable" is the hedge of someone who\'s not confident in their recommendation. Be specific: name who will be there, name why it matters to him specifically.',
      },
    ],
    optionalHook: 'global_alts',
  },

  {
    id: 'heritage-ch2-2',
    clientId: 'heritage',
    chapter: 2,
    setup:
      'William agrees to attend the conference but says: "I would prefer not to be in the general networking rotation. If you can arrange selective introductions — perhaps three at most — I would be willing to attend. I\'m not looking to meet everyone." He also mentions he would appreciate a private meeting room rather than open floor conversations.',
    questionText: 'William wants a curated, private experience. How do you deliver?',
    answers: [
      {
        label:
          '"Understood — and I respect that completely. I\'ll arrange three manager introductions in a private meeting suite, not the main floor. I\'ll also brief each manager in advance on Heritage so there\'s no introductory small talk — the conversations can go directly to substance. You won\'t be on any conference networking list."',
        type: 'optimal',
        probabilityDelta: 16,
        coaching:
          '"You won\'t be on any conference networking list" is the line that seals it. William\'s concern is privacy and discretion — showing that you anticipated it and handled it without being asked is white-glove service at its best.',
      },
      {
        label:
          '"Absolutely — I\'ll do my best to find a quiet corner of the event floor for your meetings."',
        type: 'suboptimal',
        probabilityDelta: -7,
        coaching:
          '"Quiet corner of the event floor" is not a private meeting suite. He asked for a private room. Don\'t approximate his requirements — meet them exactly.',
      },
      {
        label:
          '"Three curated introductions it is — I\'ll coordinate the scheduling and make sure the right people know to look for you."',
        type: 'trap',
        probabilityDelta: -15,
        coaching:
          '"Make sure the right people know to look for you" sounds like a roomful of people waiting to approach him. That\'s precisely what he doesn\'t want. He wants private, arranged meetings — not ambient visibility.',
      },
      {
        label:
          '"I\'ll arrange three private introductions and block your schedule so you\'re not pulled into the general event flow."',
        type: 'acceptable',
        probabilityDelta: 5,
        coaching:
          'Solid. The only gap is not mentioning that you\'ll brief the managers in advance — that detail is what turns three introductions into three productive conversations instead of three cold starts.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'heritage-ch2-3',
    clientId: 'heritage',
    chapter: 2,
    setup:
      'William asks you to send him background information on the three managers you\'re planning to introduce. He says: "Please include their founding story, key people, and why you think this is a good fit for Heritage specifically. I would like to review materials before any meeting — I do not like surprises."',
    questionText: 'William wants pre-read materials. What do you prepare?',
    answers: [
      {
        label:
          'Write three individually tailored one-page memos (not manager-produced materials) in a formal but readable style: founding narrative, key personnel with tenure and backgrounds, and a paragraph specifically on why this manager fits Heritage\'s stated criteria (long-term orientation, low-profile structure, no heavy institutional LP base). Delivered as PDFs, no links.',
        type: 'optimal',
        probabilityDelta: 14,
        coaching:
          'Three things William would not have thought to ask for but will notice: 1) these are your memos, not manager marketing materials — that shows independent judgment; 2) each memo explicitly ties back to his criteria; 3) PDF delivery, not a link. William prints things.',
      },
      {
        label:
          'Forward the managers\' own one-pagers and fund tear sheets with a brief cover note.',
        type: 'suboptimal',
        probabilityDelta: -7,
        coaching:
          'Manager marketing materials are designed to impress a broad audience. William asked for why you think this is a good fit for Heritage specifically. That analysis is yours to write — the manager\'s own tear sheet doesn\'t include it.',
      },
      {
        label:
          '"I\'ll send you the standard manager profiles from our platform along with my notes on Heritage fit."',
        type: 'acceptable',
        probabilityDelta: 3,
        coaching:
          'Platform profiles + your notes is better than raw manager materials. The gap: "standard manager profiles" still has the platform branding and digital feel that William may find off-putting. A clean written memo is more appropriate to his register.',
      },
      {
        label:
          '"The managers will send you their materials directly — I\'ll let them know you\'d like to review ahead of time."',
        type: 'trap',
        probabilityDelta: -17,
        coaching:
          'He asked you to curate the materials and you outsourced the task to the managers. Now he\'s getting unsolicited pitch emails from three fund managers. This is exactly the "cold outreach" he told you he dislikes.',
      },
    ],
    optionalHook: null,
  },

  // ─── CHAPTER 3: EVENT DAY ─────────────────────────────────────────────────

  {
    id: 'heritage-ch3-1',
    clientId: 'heritage',
    chapter: 3,
    setup:
      'Event morning. You\'ve arranged the private meeting suite and briefed the three managers. William arrives 10 minutes early, in a dark suit, and finds you waiting. He says: "I appreciate the arrangements. This is as I expected — orderly." He seems at ease. First meeting is in 30 minutes.',
    questionText: 'William is at ease. You have 30 minutes before the first introduction. How do you use them?',
    answers: [
      {
        label:
          'Walk William through a brief, conversational two-minute summary of each of the three managers — what you know about their personality, their preferred communication style, and one thing that surprised you positively in your pre-meeting call with them. Give him the color a briefing memo can\'t.',
        type: 'optimal',
        probabilityDelta: 15,
        coaching:
          'The briefing memo covered facts. This conversation covers judgment and texture — exactly what a trusted advisor provides over and above a document. "One thing that surprised you positively" is the human intelligence layer that William will value. He came early because he expected this.',
      },
      {
        label:
          '"Great — let me show you around the event space so you know where everything is."',
        type: 'suboptimal',
        probabilityDelta: -5,
        coaching:
          'A facility tour isn\'t why William arrived early. He came early to be prepared. Use the time to deepen his preparation, not to orient him to bathrooms and coffee stations.',
      },
      {
        label:
          '"Everything is on track — the first manager should arrive shortly. Is there anything you need before we start?"',
        type: 'acceptable',
        probabilityDelta: 3,
        coaching:
          '"Is there anything you need" is a service question, not an advisory one. William doesn\'t know what he needs from 30 minutes of prep time — you do. Use the time to add value, not to wait for instructions.',
      },
      {
        label:
          '"Wonderful to see you, William! The event is going to be excellent — lots of great opportunities today."',
        type: 'trap',
        probabilityDelta: -17,
        coaching:
          '"Wonderful!" and "Lots of great opportunities!" are exclamation-point energy in a dark-suit meeting. William will correct his assessment of you downward. Match his measured warmth, not your own enthusiasm.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'heritage-ch3-2',
    clientId: 'heritage',
    chapter: 3,
    setup:
      'After the second meeting, William pulls you aside. "The second manager — I noticed he mentioned his fund\'s institutional LP base three times and named several large endowments. You know I prefer managers without a heavy institutional presence. Why was he on the list?"',
    questionText: 'William is questioning a mismatch with his stated criteria. How do you respond?',
    answers: [
      {
        label:
          '"You\'re right to raise it. I reviewed his LP base and it\'s currently weighted toward family offices, but he recently onboarded a large endowment and that shift changes the profile meaningfully. I should have flagged it before the meeting — I didn\'t weight that LP transition heavily enough. I\'ll be more attentive to that signal going forward. Does anything from the conversation still interest you, or would you prefer to set this one aside?"',
        type: 'optimal',
        probabilityDelta: 13,
        coaching:
          'You owned the miss with specificity (LP transition was the thing you underweighted), didn\'t make excuses, and then gave him a decision point about the manager rather than assuming he\'s disqualified. Letting William decide preserves his agency — he values that.',
      },
      {
        label:
          '"He does have some institutional LPs but his core base is still family office-oriented — I thought the overall fit was strong despite that."',
        type: 'suboptimal',
        probabilityDelta: -7,
        coaching:
          'Defending a mismatch you caused against a criterion William stated explicitly is the wrong play. He told you what he wanted; you didn\'t fully deliver it. Own it rather than defending it.',
      },
      {
        label:
          '"I apologize for the misalignment — I\'ll remove him from consideration and find a better replacement."',
        type: 'acceptable',
        probabilityDelta: 3,
        coaching:
          'Clean ownership and a corrective action. The gap: you\'re making a decision for William without asking him. He may still find something of interest in the manager despite the LP issue. Give him the choice.',
      },
      {
        label:
          '"The institutional LP base is something many family offices are comfortable with — larger LP networks can actually provide validation for the fund\'s strategy."',
        type: 'trap',
        probabilityDelta: -18,
        coaching:
          'You just told William Hartford III that his stated preferences are wrong. He didn\'t ask for your opinion on the merits of institutional LPs — he told you his criteria. Arguing against his criteria to defend your choice is a trust-destroyer.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'heritage-ch3-3',
    clientId: 'heritage',
    chapter: 3,
    setup:
      'After the third meeting, William is thoughtful. "The first and third managers were both interesting. The third in particular — the private credit manager — had exactly the profile I described. I\'d like to continue that conversation. What are appropriate next steps?"',
    questionText: 'William found a strong match. He\'s asking about next steps. How do you guide him?',
    answers: [
      {
        label:
          '"The natural next step is a private follow-up meeting — ideally at their offices, which allows you to see their operation and meet the broader team. I\'d suggest a lunch or afternoon meeting, not a formal due diligence call. This type of manager tends to open up more in an informal setting, and first impressions of your interest will carry weight with them given how selective they are about LP relationships."',
        type: 'optimal',
        probabilityDelta: 16,
        coaching:
          'You recommended in-person and informal (both Heritage values), showed knowledge of how this type of manager operates (they\'re selective too — William will like that), and positioned the next step as the right one for this specific relationship. This is expert advisory, not logistics.',
      },
      {
        label:
          '"I\'ll send the manager your contact information and they can follow up directly."',
        type: 'trap',
        probabilityDelta: -18,
        coaching:
          'Handing William\'s contact information to a fund manager without his explicit approval is a breach of the discretion he requires. He will feel exposed and surprised. This is exactly the opposite of the white-glove, controlled introduction process he expects.',
      },
      {
        label:
          '"I\'ll schedule a follow-up call between you and the manager at a convenient time."',
        type: 'suboptimal',
        probabilityDelta: -5,
        coaching:
          'A call is the minimum, but William specifically appreciated the in-person dynamic today. Defaulting to a call misses the opportunity to recommend the higher-quality next step he actually values.',
      },
      {
        label:
          '"That\'s great to hear — I\'d recommend sending the manager your introductory letter and they can share additional materials."',
        type: 'acceptable',
        probabilityDelta: 3,
        coaching:
          'Written correspondence is appropriately formal, but letters as the next step after a positive in-person meeting is a step backward in relationship-building. Pair the written introduction with an in-person meeting recommendation.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'heritage-ch3-4',
    clientId: 'heritage',
    chapter: 3,
    setup:
      'End of the event day. William says: "This was more productive than I expected. I came with reservations about whether a platform of this nature could serve a relationship-oriented organization like Heritage. Today gave me reason to reconsider." He pauses. "You\'ve earned the next conversation."',
    questionText: 'William has given you a significant signal of trust. How do you close the day?',
    answers: [
      {
        label:
          '"Thank you, William. That means a great deal — and I want to make sure today\'s progress continues at the right pace. With your permission, I\'d like to write you a brief follow-up letter this week summarizing the three introductions, where I think each one stands, and my recommendation for next steps on the private credit manager. If any of it needs revision, you can tell me directly."',
        type: 'optimal',
        probabilityDelta: 18,
        coaching:
          '"I\'d like to write you a letter" is the perfect response to William Hartford III closing a productive day. You\'re communicating in his preferred medium, committing to a specific deliverable, and inviting correction — which signals confidence without arrogance.',
      },
      {
        label:
          '"That\'s wonderful to hear, William! I\'ll send you a recap email tonight and we can schedule a follow-up!"',
        type: 'trap',
        probabilityDelta: -20,
        coaching:
          'Three errors: "wonderful!" is wrong register, "recap email tonight" is too informal and too fast, and the trailing exclamation points communicate startup energy to a man who just said a platform of this nature gave him pause. This response will undo the day\'s gains.',
      },
      {
        label:
          '"I\'m glad today was valuable. Let\'s plan a call next week to debrief and plan next steps."',
        type: 'suboptimal',
        probabilityDelta: -5,
        coaching:
          '"A call next week" is appropriate in most CSM contexts, but William just gave you a trust signal. A letter — formal, thoughtful, and in his medium — is a better response than scheduling another call.',
      },
      {
        label:
          '"It\'s been a privilege, William. I\'ll be in touch soon."',
        type: 'acceptable',
        probabilityDelta: 4,
        coaching:
          'Dignified and appropriate. The gap: no specific commitment. "I\'ll be in touch soon" is vague. A letter within the week is both appropriately formal and specific enough to give him a concrete expectation.',
      },
    ],
    optionalHook: 'global_alts',
  },

  // ─── CHAPTER 4: POST-EVENT FOLLOW-UP ─────────────────────────────────────

  {
    id: 'heritage-ch4-1',
    clientId: 'heritage',
    chapter: 4,
    setup:
      'One week after the event. You sent the follow-up letter. William responds with a brief, formal note: "Thank you for the summary. I have shared it with two of my colleagues at Heritage who will be involved in the evaluation process. We will be in touch."',
    questionText: 'William is bringing in colleagues without introducing them to you. How do you respond?',
    answers: [
      {
        label:
          '"Thank you for including your colleagues in the process — I\'m glad the summary was useful. I\'m happy to prepare any additional materials they might require, and if it would be helpful, I\'m available for a call at a time of their choosing. I leave it entirely in your hands to decide how to facilitate that introduction."',
        type: 'optimal',
        probabilityDelta: 14,
        coaching:
          '"I leave it entirely in your hands" is the most important phrase here. William manages internal relationships on his timeline, his terms. Offering to help while explicitly deferring to his judgment about when and how the introduction happens is exactly the right posture.',
      },
      {
        label:
          '"Wonderful — please pass along my contact information to your colleagues so I can reach out and introduce myself!"',
        type: 'trap',
        probabilityDelta: -19,
        coaching:
          'Asking to reach out directly to his colleagues is getting ahead of yourself in a relationship that\'s still being carefully developed. William didn\'t invite you into the colleague relationship — he informed you about it. Read the signal accurately.',
      },
      {
        label:
          '"I\'d be happy to schedule a call with your colleagues to walk them through the managers we discussed."',
        type: 'suboptimal',
        probabilityDelta: -6,
        coaching:
          'Scheduling a call with colleagues before William has facilitated the introduction is too forward. Wait for him to create the connection — don\'t offer to go around him.',
      },
      {
        label:
          '"Thank you for the update. I look forward to hearing from you when the evaluation is complete."',
        type: 'acceptable',
        probabilityDelta: 5,
        coaching:
          'Gracious, patient, and appropriate. You could add one line offering to prepare additional materials for the colleagues — it signals proactive service without overstepping.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'heritage-ch4-2',
    clientId: 'heritage',
    chapter: 4,
    setup:
      'Three weeks pass with no word. Then William emails: "My colleagues have reviewed the materials. We have one further question on the private credit manager\'s risk management framework. I recall you have spoken with their team directly. Can you address this?"',
    questionText: 'William\'s internal colleagues have a risk question. How do you respond?',
    answers: [
      {
        label:
          'Contact the private credit manager\'s team that day, get a clear, written answer to the risk question, synthesize it into Heritage-appropriate language (not fund manager jargon), and send William a one-page response within 24 hours. Copy no one — this is a Heritage internal evaluation.',
        type: 'optimal',
        probabilityDelta: 15,
        coaching:
          'Fast turnaround (24 hours), Heritage-appropriate synthesis (not raw manager output), and the discretion detail (copy no one) are all exactly right. William expects his agent to handle the coordination and come back with a distilled answer — not to loop him into a call chain.',
      },
      {
        label:
          '"I\'ll put you in touch with the fund\'s IR team — they can answer this more precisely than I can."',
        type: 'trap',
        probabilityDelta: -17,
        coaching:
          'He asked you specifically because you\'ve spoken with the team. Routing him to the IR team means he has to initiate a new relationship with a third party he hasn\'t vetted. This creates the kind of cold outreach situation he dislikes. Absorb the coordination.',
      },
      {
        label:
          '"Happy to help — can you send me the specific question so I can pull the right information?"',
        type: 'acceptable',
        probabilityDelta: 4,
        coaching:
          'Asking for the specific question is reasonable if it\'s genuinely ambiguous. If "risk management framework" is clear enough to act on (which it usually is), just act. William\'s time is valuable and he prefers things that happen without him having to specify every detail.',
      },
      {
        label:
          '"I\'ll reach out to the fund and ask them to send Heritage a detailed overview of their risk management approach."',
        type: 'suboptimal',
        probabilityDelta: -6,
        coaching:
          '"A detailed overview" is a brochure, not an answer. And asking the fund to send materials directly puts unsolicited manager materials in William\'s inbox — the exact dynamic he\'s trying to avoid. Filter the response through yourself.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'heritage-ch4-3',
    clientId: 'heritage',
    chapter: 4,
    setup:
      'William\'s colleagues are satisfied with the risk answer. He sends you a note: "Heritage will proceed with a formal introduction to the private credit manager. We\'d like to invite them to lunch at our offices — a private setting. Can you facilitate the arrangements?"',
    questionText: 'William wants to host a private office lunch introduction. How do you set it up?',
    answers: [
      {
        label:
          'Coordinate the scheduling directly between Heritage\'s assistant and the fund\'s IR team, brief the fund manager on William\'s expectations (quiet, substantive conversation; no pitch decks; dress traditionally), and offer to attend yourself only if William wishes. Send William a brief confirmation note by post-mail standard — or at minimum email that reads like a formal correspondence.',
        type: 'optimal',
        probabilityDelta: 16,
        coaching:
          'Briefing the fund manager on William\'s expectations is the critical step most CSMs skip. You\'re managing both sides of the introduction — if the manager shows up with a deck and a laptop, the lunch fails. This proactive prep is the difference between a white-glove experience and a standard one.',
      },
      {
        label:
          '"I\'ll have the fund manager contact your assistant directly to find a time that works for everyone."',
        type: 'suboptimal',
        probabilityDelta: -6,
        coaching:
          'Cold contact between the fund manager and Heritage\'s assistant adds friction to a sensitive arrangement. Route the scheduling through yourself — be the hub.',
      },
      {
        label:
          '"Absolutely — I\'ll send both parties a calendar invite and they can confirm the details."',
        type: 'trap',
        probabilityDelta: -16,
        coaching:
          'A calendar invite with two parties and an "@all" coordination approach is impersonal and messy. Heritage expects bespoke arrangements, not a shared calendar link.',
      },
      {
        label:
          '"I\'ll handle the scheduling and let you know when it\'s confirmed. I\'ll also suggest the fund manager come prepared for a conversation rather than a presentation."',
        type: 'acceptable',
        probabilityDelta: 5,
        coaching:
          'Solid — you\'re managing the scheduling and briefing the manager. The gap: offering to attend yourself (and leaving it to William\'s preference) would add another layer of white-glove service.',
      },
    ],
    optionalHook: null,
  },

  // ─── CHAPTER 5: RENEWAL CALL ──────────────────────────────────────────────

  {
    id: 'heritage-ch5-opening',
    clientId: 'heritage',
    chapter: 5,
    stage: 'OPENING',
    setup:
      'Renewal call — William calls rather than joining a video link. "I wanted to have this conversation by telephone. I find it more direct." He pauses. "We\'ve now had a year together. The private credit introduction is in due diligence — moving slowly, which is how we prefer it. I have two questions. First: what is your honest assessment of the relationship so far?"',
    questionText: 'William is asking for your honest assessment before he gives his. How do you answer?',
    answers: [
      {
        label:
          '"Honestly: Year 1 with Heritage has been slower than most of my client relationships — and that\'s exactly right for an organization of your nature. We had one misalignment at the event which I regret, but the private credit introduction is genuine and in motion. My assessment is that we\'ve built the right foundation. The question for Year 2 is whether to deepen it with two or three more carefully chosen introductions, or maintain the current scope."',
        type: 'optimal',
        probabilityDelta: 22,
        coaching:
          'This is the kind of honest, unhyped assessment that William Hartford III trusts. You acknowledged the event misalignment, didn\'t inflate Year 1\'s results, and framed Year 2 as a decision for him to make — not a sales pitch for more. He will respect this immensely.',
      },
      {
        label:
          '"The relationship has progressed exactly as expected — the private credit introduction represents strong progress for a first year with an organization like Heritage."',
        type: 'suboptimal',
        probabilityDelta: -7,
        coaching:
          '"Exactly as expected" and "strong progress" are polished non-answers. William asked for honesty and you gave him a performance review. He can tell the difference.',
      },
      {
        label:
          '"It\'s been a year of meaningful relationship-building — the work we\'ve done together has laid an excellent foundation for future introductions."',
        type: 'trap',
        probabilityDelta: -18,
        coaching:
          '"Meaningful relationship-building" and "excellent foundation" are CSM clichés that carry zero information. William asked for your honest assessment, not a summary paragraph from a client success report.',
      },
      {
        label:
          '"I\'d like to hear your assessment first, if you don\'t mind — it will help me be more precise in my response."',
        type: 'acceptable',
        probabilityDelta: 4,
        coaching:
          'Asking him to go first is a sound tactical choice — you\'ll be able to respond to his actual concerns. But William asked you first, presumably to test whether you have an independent view. Going first shows confidence.',
      },
    ],
    optionalHook: 'global_alts',
  },

  {
    id: 'heritage-ch5-receipts',
    clientId: 'heritage',
    chapter: 5,
    stage: 'RECEIPTS',
    setup:
      'William says: "I would agree with your assessment. One substantive introduction in a year is conservative — but then, so are we. My second question: the private credit manager is in diligence. If Heritage commits capital, what was iConnections\' role in that outcome?"',
    questionText: 'William is testing the attribution question. How do you handle it?',
    answers: [
      {
        label:
          '"iConnections made the introduction — and I\'d also say we created the conditions for it to happen. You came to the Global Alts conference because of the personal invitation and the curated format. You met the manager in a private room with a brief I prepared. The introduction itself wouldn\'t have happened without those elements. Attribution for the commitment ultimately belongs to you and the manager. Our role was to create the path — and I think we did that well."',
        type: 'optimal',
        probabilityDelta: 21,
        coaching:
          'This is the hidden trait payoff — you referenced the Global Alts moment explicitly, and the full invocation of that context (the personal invitation, the curated format, the private room) unlocks the +20% trust bonus in Ch5. You also handled attribution correctly: taking credit for the path without overreaching on the outcome.',
      },
      {
        label:
          '"iConnections facilitated the introduction — the due diligence and commitment decision belong to Heritage."',
        type: 'acceptable',
        probabilityDelta: 5,
        coaching:
          'Accurate and appropriately humble. The gap: you didn\'t mention the specific work that made this particular introduction succeed (the conference invitation, the curated briefing). Those details deepen the attribution story and are the foundation of your renewal case.',
      },
      {
        label:
          '"iConnections was instrumental — without our platform, this introduction wouldn\'t have happened."',
        type: 'suboptimal',
        probabilityDelta: -6,
        coaching:
          '"Instrumental" and "without our platform" overstate the claim in a way that William — a careful, measured person — will find imprecise and slightly self-serving. Be specific and humble about your role.',
      },
      {
        label:
          '"Attribution is always complex in this type of relationship — many factors contribute to an investment decision."',
        type: 'trap',
        probabilityDelta: -17,
        coaching:
          'After a year of careful work, William is asking you to articulate your value, and you responded that attribution is complex. He will hear this as you being unable to make the case for your own contribution. Make the case clearly and without hedging.',
      },
    ],
    optionalHook: 'global_alts',
  },

  {
    id: 'heritage-ch5-objection',
    clientId: 'heritage',
    chapter: 5,
    stage: 'OBJECTION_HANDLING',
    setup:
      'William: "I will be direct. My concern for Year 2 is continuity. We have built something here — and it is built on you, specifically, not on a platform. If your role changed or you moved on, I would not expect the same experience from whoever replaced you. How do you address that?"',
    questionText: 'William\'s objection is key-person risk: the relationship is with you, not iConnections. How do you respond?',
    answers: [
      {
        label:
          '"That\'s the most important thing you\'ve said, and I want to give it the respect it deserves. You\'re right — what we\'ve built is personal. What I can commit to: if my role ever changed, I would not simply hand Heritage off. I would personally introduce my successor, walk them through everything I know about your preferences and our history, and ensure you had approval of the transition before it happened. You would not get a stranger with a file. And for now — I have no plans to go anywhere."',
        type: 'optimal',
        probabilityDelta: 23,
        coaching:
          'William raised a real, legitimate objection. You didn\'t dismiss it or deflect it — you honored it, gave him a specific commitment about transition management, and ended with a direct personal statement ("I have no plans to go anywhere"). That last sentence matters more to him than the process description.',
      },
      {
        label:
          '"iConnections has a strong institutional process for client transitions — any new CSM would have full access to Heritage\'s history and preferences."',
        type: 'trap',
        probabilityDelta: -20,
        coaching:
          '"Institutional process" and "full access to history" are exactly what William doesn\'t want — he wants to know that a human being is committed to his organization, not that a CRM record will be transferred. This answer confirms his worst fear about platform-based relationships.',
      },
      {
        label:
          '"I understand the concern — I\'ll make sure there\'s always a clear path for Heritage regardless of what happens internally."',
        type: 'suboptimal',
        probabilityDelta: -7,
        coaching:
          '"Regardless of what happens internally" is vague and slightly alarming. He\'s wondering if something might happen internally. Don\'t introduce that uncertainty. Be direct: make the personal commitment, not a process hedge.',
      },
      {
        label:
          '"That\'s a very human concern and I appreciate your candor. I take personal responsibility for this relationship and will do everything in my power to ensure continuity."',
        type: 'acceptable',
        probabilityDelta: 5,
        coaching:
          '"Take personal responsibility" is a good phrase. Strengthen it with the specific commitment about the transition process and the direct statement about your own intentions. The more specific and personal your answer, the more convincing it is.',
      },
    ],
    optionalHook: null,
  },

  {
    id: 'heritage-ch5-close',
    clientId: 'heritage',
    chapter: 5,
    stage: 'THE_CLOSE',
    setup:
      'William is quiet for a moment. "I have given this careful thought. I am prepared to renew for another year — on the same terms. But I would like one thing in return: a standing quarterly call, just the two of us, not for agenda or reporting purposes, but to maintain the relationship in the manner I find valuable. Off the record, informal."',
    questionText: 'William wants a quarterly personal call as the renewal condition. How do you respond?',
    answers: [
      {
        label:
          '"Consider it done. I\'ll put four dates on the calendar this year — I suggest early morning, your time, no video unless you\'d prefer it, and no prepared materials. Just a conversation. I\'m honored by the ask."',
        type: 'optimal',
        probabilityDelta: 24,
        coaching:
          '"I\'m honored by the ask" is the closing phrase that makes this response exceptional. William is asking for something deeply personal — he wants access to your judgment and relationship, not a CSM service call. Treating it as the honor it is is the perfect close. The specific logistics (early morning, your time, no video, no materials) show you understood exactly what he meant.',
      },
      {
        label:
          '"Absolutely — I\'ll set up a recurring quarterly meeting and send a calendar invite."',
        type: 'suboptimal',
        probabilityDelta: -7,
        coaching:
          '"Calendar invite" for something William described as off-the-record and informal sends the wrong signal. He\'s not asking for a meeting — he\'s asking for a relationship. "I\'ll block the time and reach out personally each quarter" is closer to what he wants.',
      },
      {
        label:
          '"Of course — and I\'ll make sure to have a report prepared for each call so we have a structured agenda to work through."',
        type: 'trap',
        probabilityDelta: -20,
        coaching:
          'He said "not for agenda or reporting purposes." You said "I\'ll have a report prepared." This is the wrong answer to the right request. He will hear this as you being incapable of the kind of conversation he\'s describing.',
      },
      {
        label:
          '"I\'d value that very much — I\'ll put the quarterly calls in my calendar and look forward to them."',
        type: 'acceptable',
        probabilityDelta: 5,
        coaching:
          'Gracious and appropriate. The gap is the missed "I\'m honored" moment — William is extending a meaningful personal invitation and reflecting that back to him seals the relationship rather than simply confirming the logistics.',
      },
    ],
    optionalHook: 'global_alts',
  },
];

export default heritageScenarios;
