/*
 * Revision: Unit 3, Topic 5 – Systems analysis.
 * Written only from the Topic 5 lesson resources (resources/unit3/topic5), Lesson 1: the slides,
 * Teams post, interactive activities and Forms quiz. Items are in specification order; every item
 * has `spec` and `lesson`. Exam-style questions are original practice questions, not past-paper questions.
 */
RS.content.registerTopic({
  id: 'u3-t5',
  unit: 3,
  topic: 5,
  title: 'Systems analysis',
  icon: 'clipboard',
  colour: 'teal',
  summary: 'The Waterfall and Agile approaches to analysis and design, what sequential phases mean for project management and deadlines, which paradigms suit each approach, and the documentation produced and used at each stage of development.',
  keywords: ['systems analysis', 'Waterfall', 'Agile', 'iteration', 'phase', 'requirements', 'design', 'implementation', 'testing', 'changeover', 'maintenance', 'milestone', 'roadmap', 'client', 'change request', 'paradigm', 'visual', 'non-procedural', '4GL', 'scripting', 'documentation', 'feasibility study', 'requirements specification', 'data dictionary', 'algorithm design', 'annotated code listing', 'variable list', 'test plan', 'test report', 'user documentation', 'user guide', 'installation instructions', 'maintenance documentation', 'maintenance log'],
  specRefs: [
    'Lesson 1 – 5.1.1 approaches to analysis and design: Waterfall and Agile',
    'Lesson 1 – 5.2.1 documentation produced and used at each stage of development'
  ],

  /* =================================================================== NOTES */
  notes: [
    /* ---------- 5.1.1 ---------- */
    {
      spec: '5.1.1', lesson: 1,
      heading: 'Waterfall: six phases, one after the other',
      points: [
        'The six phases, in order: <strong>Requirements</strong> (gather and analyse) → <strong>Design</strong> (specify and plan) → <strong>Implementation</strong> (write the code) → <strong>Testing</strong> (unit to acceptance) → <strong>Changeover</strong> (install for users) → <strong>Maintenance</strong> (fix, update, support).',
        'Each phase <strong>finishes before the next one starts</strong>. Going back once a phase is complete is <strong>difficult and costly</strong>.',
        'All the requirements and the design are <strong>drafted up front</strong>, and the design does not change.',
        'Testing happens <strong>once the build is complete</strong>, so bugs found at the end are expensive to fix.',
        'Documentation is <strong>strong</strong>: it hands work between phases and brings new staff up to speed.',
        'Suits a project with <strong>clear, fixed requirements</strong>, where the client knows the time frame, size and cost up front.'
      ]
    },
    {
      spec: '5.1.1', lesson: 1,
      heading: 'Agile: short cycles, repeated',
      points: [
        'Each cycle: <strong>Plan</strong> (pick a small piece) → <strong>Build</strong> → <strong>Test</strong> (as it is developed) → <strong>Demo</strong> (client feedback), then go round again.',
        'Starts with a <strong>simple design and requirements</strong>, not a huge document. Analysis and design are revisited each iteration.',
        'Small modules are built in <strong>short iterations</strong>, and <strong>changes are possible after the initial planning</strong>.',
        'Testing is done <strong>as each piece is developed</strong>, so bugs are found earlier.',
        'The client is <strong>involved at all stages</strong>, with close, regular communication. Often a small, self-organising team with less management overhead.',
        'Suits a project where the <strong>end goal is not clearly defined</strong>. Cost and delivery date are harder to predict, and the light documentation makes it harder to bring new staff up to speed.'
      ]
    },
    {
      spec: '5.1.1', lesson: 1,
      heading: 'Waterfall and Agile side by side',
      points: [
        '<table><tr><th></th><th>Waterfall</th><th>Agile</th></tr>' +
          '<tr><td>Requirements and design</td><td>All drafted up front; design does not change</td><td>Start simple; revisited each iteration</td></tr>' +
          '<tr><td>Change request</td><td>Difficult and costly once a phase is complete</td><td>Possible after initial planning</td></tr>' +
          '<tr><td>Testing</td><td>Once the build is complete</td><td>As each module is developed</td></tr>' +
          '<tr><td>Client</td><td>Mostly early (requirements, design sign-off) and at acceptance</td><td>Involved at all stages</td></tr>' +
          '<tr><td>Documentation</td><td>Strong; brings new staff up to speed</td><td>Light and evolving; harder to onboard</td></tr>' +
          '<tr><td>Cost and date</td><td>Known up front (if the requirements are right)</td><td>Hard to predict</td></tr>' +
          '<tr><td>Suits</td><td>Clear, fixed requirements</td><td>End goal not clearly defined</td></tr></table>'
      ]
    },
    {
      spec: '5.1.1', lesson: 1,
      heading: 'What sequential phases mean for project management and deadlines',
      points: [
        '<strong>Roadmap and milestones</strong> – a clear schedule: every phase has a start, an end and a deadline.',
        '<strong>Progress is easy to track</strong> – finished phases are easy to report on and measure.',
        '<strong>Fixed requirements assumed</strong> – they must be clear and unchanging at the start. If they are wrong, the project is likely to fail or need expensive rework.',
        '<strong>Going back is costly</strong> – a change means restarting several phases, so deadlines slip.',
        '<strong>Idle time</strong> – phases do not overlap, so teams wait for the previous phase to finish.',
        '<strong>Late testing</strong> – bugs found at the end are expensive to fix, and there is no end-user feedback until the end.'
      ]
    },
    {
      spec: '5.1.1', lesson: 1,
      heading: 'Which programming paradigms suit which approach?',
      points: [
        '<strong>Suit both</strong>: procedural (plan every procedure up front, or build one procedure per cycle), object-oriented (each class is a self-contained module: specify all classes up front, or add them one iteration at a time), scripting (quick to write and change) and 4GL (results with little code).',
        '<strong>Visual</strong> programming (dragging and connecting blocks or components) suits <strong>Agile</strong>: a working version can be built and shown to the client quickly, then changed from feedback.',
        '<strong>Non-procedural</strong> programming (stating rules and facts, as in Prolog) suits <strong>Waterfall</strong> and may not work as well with Agile: the rules and facts must be right and fixed up front, and changing them part-way can break what already works.',
        'In a long answer, compare the two approaches <strong>and</strong> discuss paradigms – an answer with no paradigms cannot reach the top band.'
      ]
    },

    /* ---------- 5.2.1 ---------- */
    {
      spec: '5.2.1', lesson: 1,
      heading: 'Documents produced at each phase',
      points: [
        '<strong>Requirements</strong>: feasibility study (is the project worth doing?); interview, survey and observation records (what users need from the current system); <strong>requirements specification</strong> – a formal set of requirements produced after analysis, listing goals and objectives, key functions and users.',
        '<strong>Design</strong>: interface designs (screen layouts and inputs); ER diagram and data structure table (how the data is structured); <strong>algorithm designs</strong> (flowcharts or pseudo-code for the processes); <strong>data dictionary</strong> (structures of all databases, data types and the relationships between them).',
        '<strong>Implementation</strong>: annotated code listing (the code with comments explaining it); variable list (names, types and purpose of each variable).',
        '<strong>Testing</strong>: test plan and test data (what will be tested, with what data); <strong>test report</strong> (results at each level: unit, integration, system, acceptance).',
        '<strong>Changeover</strong>: installation instructions; <strong>user documentation</strong> (user guide, troubleshooting and FAQ).',
        '<strong>Maintenance</strong>: maintenance log (a record of changes made after the system is in use).'
      ]
    },
    {
      spec: '5.2.1', lesson: 1,
      heading: 'Produced at one stage, used at maintenance',
      points: [
        'A document can be <strong>produced</strong> at one stage and <strong>used</strong> at another.',
        '<table><tr><th>Document</th><th>Produced at</th><th>Used at</th></tr>' +
          '<tr><td>Algorithm designs</td><td>Design</td><td>Maintenance</td></tr>' +
          '<tr><td>Data dictionary</td><td>Design</td><td>Maintenance</td></tr>' +
          '<tr><td>Annotated code listing</td><td>Implementation</td><td>Maintenance</td></tr>' +
          '<tr><td>Variable list</td><td>Implementation</td><td>Maintenance</td></tr>' +
          '<tr><td>Test report</td><td>Testing</td><td>Maintenance</td></tr>' +
          '<tr><td>Maintenance log</td><td>Maintenance</td><td>Future maintenance</td></tr></table>',
        'The <strong>maintenance set</strong>: annotated listings, variable lists, algorithm designs, data dictionaries, test reports and maintenance logs.'
      ]
    },
    {
      spec: '5.2.1', lesson: 1,
      heading: 'Who reads it, and why document every stage?',
      points: [
        '<strong>User documentation</strong> is for end users, who are <strong>non-technical</strong>: user guide, installation instructions, troubleshooting. It lets people use the system without help.',
        '<strong>Maintenance documentation</strong> is for technicians and developers and is <strong>technical</strong>: it lets someone else fix or extend the system.',
        '<strong>Why document at every stage?</strong> It informs the next stage. The people in the next stage may not have been involved in this one, so without it they would have limited knowledge.',
        'Waterfall front-loads its documents; Agile keeps them light and evolving.'
      ]
    }
  ],

  /* ========================================================== MISCONCEPTIONS */
  misconceptions: [
    { spec: '5.1.1', lesson: 1, wrong: 'Agile projects do not test, because there is no testing phase.', right: 'Agile tests as each piece is developed, so bugs are found earlier. Waterfall is the one that leaves testing until the build is complete.' },
    { spec: '5.1.1', lesson: 1, wrong: 'In Waterfall you can never go back to an earlier phase.', right: 'Going back is possible but difficult and costly: several phases restart and the deadline slips.' },
    { spec: '5.1.1', lesson: 1, wrong: 'Agile means there is no plan or design at all.', right: 'Agile starts with a simple design and requirements and revisits them each iteration; it avoids a huge up-front document, not planning.' },
    { spec: '5.2.1', lesson: 1, wrong: 'A document belongs only to the stage that produced it.', right: 'Many documents are produced at one stage and used at another – a test report is produced at testing and used again at maintenance.' },
    { spec: '5.2.1', lesson: 1, wrong: 'A user guide is maintenance documentation.', right: 'A user guide is user documentation for non-technical end users. Maintenance documentation is technical and is for developers and technicians.' }
  ],

  /* ===================================================== EXAM TECHNIQUE (from the lessons) */
  examTips: [
    { spec: '5.1.1', lesson: 1, text: 'Write the mark-scheme wording: “going back is difficult and costly”, “changes are possible after the initial planning”, “testing as it is developed, so bugs are found earlier”.' },
    { spec: '5.1.1', lesson: 1, text: 'When asked to choose an approach for a scenario, quote the clue in the scenario (fixed deadline, unclear end goal, client wants to see it often) and link it to a feature of the approach.' },
    { spec: '5.1.1', lesson: 1, text: 'For a “compare the approaches and discuss paradigms” essay, aim for several strong points each way and then the paradigms. With no paradigms you cannot reach the top band.' },
    { spec: '5.2.1', lesson: 1, text: 'Read the question for “produced” or “used”. “Produced during X”: give X’s documents. “Used at maintenance”: give one from the maintenance set.' },
    { spec: '5.2.1', lesson: 1, text: 'Documentation questions are usually name (1) + description (1). Name the document precisely, then say what it contains or what it is used for.' }
  ],

  /* ============================================================== FLASHCARDS */
  flashcards: [
    /* 5.1.1 */
    { id: 'u3t5-511-fc1', spec: '5.1.1', lesson: 1, front: 'The six Waterfall phases, in order?', back: 'Requirements, Design, Implementation, Testing, Changeover, Maintenance. Each finishes before the next starts.' },
    { id: 'u3t5-511-fc2', spec: '5.1.1', lesson: 1, front: 'The Agile cycle?', back: 'Plan a small piece → build it → test it as it is developed → demo it for client feedback → go round again.' },
    { id: 'u3t5-511-fc3', spec: '5.1.1', lesson: 1, front: 'When does Waterfall suit a project?', back: 'When the requirements are clear and fixed, so everything can be drafted up front and the client knows the time frame, size and cost.' },
    { id: 'u3t5-511-fc4', spec: '5.1.1', lesson: 1, front: 'When does Agile suit a project?', back: 'When the end goal is not clearly defined and changes are expected after the initial planning; the client wants to be involved throughout.' },
    { id: 'u3t5-511-fc5', spec: '5.1.1', lesson: 1, front: 'Two benefits of Waterfall’s sequential phases for project management?', back: 'A clear roadmap with schedules and milestones; progress is easy to track and report on.' },
    { id: 'u3t5-511-fc6', spec: '5.1.1', lesson: 1, front: 'Two drawbacks of Waterfall’s sequential phases for deadlines?', back: 'Going back is difficult and costly, so a change restarts phases and deadlines slip; late testing makes bugs expensive to fix. Also idle time while teams wait.' },
    { id: 'u3t5-511-fc7', spec: '5.1.1', lesson: 1, front: 'Testing in Waterfall vs Agile?', back: 'Waterfall: once the build is complete. Agile: as each module is developed, so bugs are found earlier.' },
    { id: 'u3t5-511-fc8', spec: '5.1.1', lesson: 1, front: 'Which paradigm suits Agile only, and why?', back: 'Visual programming: a working version can be built and shown to the client quickly, then changed from feedback.' },
    { id: 'u3t5-511-fc9', spec: '5.1.1', lesson: 1, front: 'Which paradigm suits Waterfall, and why?', back: 'Non-procedural (rules and facts): the rules and facts must be fixed up front, so it may not work as well with Agile.' },
    { id: 'u3t5-511-fc10', spec: '5.1.1', lesson: 1, front: 'Which paradigms suit both approaches?', back: 'Procedural, object-oriented, scripting and 4GL.' },
    /* 5.2.1 */
    { id: 'u3t5-521-fc1', spec: '5.2.1', lesson: 1, front: 'Requirements specification?', back: 'A formal set of requirements produced after analysis, listing goals and objectives, key functions and users.' },
    { id: 'u3t5-521-fc2', spec: '5.2.1', lesson: 1, front: 'Data dictionary?', back: 'Contains the structures of all databases, data types and the relationships between them. Produced at design, used at maintenance.' },
    { id: 'u3t5-521-fc3', spec: '5.2.1', lesson: 1, front: 'Documents produced at the design phase?', back: 'Interface designs, ER diagram and data structure table, algorithm designs, data dictionary.' },
    { id: 'u3t5-521-fc4', spec: '5.2.1', lesson: 1, front: 'Documents produced at the testing phase?', back: 'Test plan, test data and cases, and a test report giving results at unit, integration, system and acceptance level.' },
    { id: 'u3t5-521-fc5', spec: '5.2.1', lesson: 1, front: 'The maintenance set of documents?', back: 'Annotated code listings, variable lists, algorithm designs, data dictionaries, test reports and maintenance logs.' },
    { id: 'u3t5-521-fc6', spec: '5.2.1', lesson: 1, front: 'User documentation vs maintenance documentation?', back: 'User: for non-technical end users (user guide, installation instructions, troubleshooting). Maintenance: technical, for developers and technicians to fix or extend the system.' },
    { id: 'u3t5-521-fc7', spec: '5.2.1', lesson: 1, front: 'Why produce documentation at every stage?', back: 'It informs the next stage: the people in the next stage may not have been involved in this one, so they would have limited knowledge without it.' },
    { id: 'u3t5-521-fc8', spec: '5.2.1', lesson: 1, front: 'Documents produced at the requirements phase?', back: 'Feasibility study; interview, survey and observation records; requirements specification.' }
  ],

  /* ========================================================== QUESTION BANK */
  questions: [
    /* ---------- 5.1.1 ---------- */
    {
      id: 'u3t5-511-q1', spec: '5.1.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Which phase comes straight after Testing in the Waterfall approach?',
      options: ['Changeover', 'Implementation', 'Maintenance', 'Design'],
      answer: 0,
      feedback: ['', 'Implementation comes before Testing.', 'Maintenance comes after Changeover.', 'Design comes second.'],
      explanation: 'Requirements, Design, Implementation, Testing, Changeover, Maintenance – the system is installed for users after it has been tested.'
    },
    {
      id: 'u3t5-511-q2', spec: '5.1.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Which statement describes the Agile approach?',
      options: ['Small modules are built in short iterations, and the client gives feedback after each one', 'All requirements are fixed before any design begins', 'Testing is done only when the whole system is complete', 'The client is involved only at the start and at acceptance'],
      answer: 0,
      feedback: ['', 'That is Waterfall.', 'That is Waterfall: Agile tests as it is developed.', 'That is Waterfall: in Agile the client is involved at all stages.'],
      explanation: 'Agile works in short cycles – plan, build, test, demo – with the client involved throughout.'
    },
    {
      id: 'u3t5-511-q3', spec: '5.1.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A start-up is building a fitness-tracking app. The founders are unsure which features users will want and plan to change direction after each round of user feedback. Which approach is most suitable?',
      options: ['Agile, because the end goal is not clearly defined and changes are possible after the initial planning', 'Waterfall, because the client will know the cost up front', 'Waterfall, because documentation will be strong', 'Agile, because no documentation is ever produced'],
      answer: 0,
      feedback: ['', 'The cost can only be known up front if the requirements are clear – here they are not.', 'Strong documentation does not help when the requirements keep changing.', 'Agile documentation is light, not absent – and that is not the reason to choose it.'],
      explanation: 'An unclear end goal and expected changes point to Agile.'
    },
    {
      id: 'u3t5-511-q4', spec: '5.1.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A hospital trust needs a drug-dosage record system. The requirements are set by regulations that will not change, the budget is fixed, and each stage must be signed off before the next begins. Which approach is most suitable?',
      options: ['Waterfall, because the requirements are clear and fixed, so the time frame, size and cost can be known up front', 'Agile, because the client is involved at all stages', 'Agile, because bugs are found earlier', 'Agile, because change requests are cheap'],
      answer: 0,
      feedback: ['', 'True of Agile, but it does not answer the need for stage sign-off and fixed requirements.', 'True of Agile, but the scenario is about fixed requirements and sign-off.', 'Changes are not expected here.'],
      explanation: 'Fixed requirements, a fixed budget and stage-by-stage sign-off all fit Waterfall.'
    },
    {
      id: 'u3t5-511-q5', spec: '5.1.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'In month 5 of a Waterfall project, during testing, the client asks for a completely new report. What is the most likely effect?',
      options: ['Earlier phases have to be revisited, which is difficult and costly, so the deadline slips', 'The report is added in the next two-week iteration at no extra cost', 'Nothing changes, because Waterfall phases overlap', 'The testing phase is skipped to make up the time'],
      answer: 0,
      feedback: ['', 'That describes Agile.', 'Waterfall phases do not overlap.', 'Skipping testing is not how the impact is described.'],
      explanation: 'Each Waterfall phase is complete before the next; a late change means going back through requirements, design and implementation.'
    },
    {
      id: 'u3t5-511-q6', spec: '5.1.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Which is a project-management drawback of Waterfall’s sequential phases?',
      options: ['Idle time: teams wait for the previous phase to finish', 'There are no milestones to track progress against', 'The client sees a working version too often', 'Requirements change at every iteration'],
      answer: 0,
      feedback: ['', 'Waterfall has a clear roadmap with milestones.', 'In Waterfall the client sees little until the end.', 'That describes Agile.'],
      explanation: 'Phases do not overlap, so one team may sit idle while another finishes. Late testing and costly changes are the other drawbacks.'
    },
    {
      id: 'u3t5-511-q7', spec: '5.1.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A company’s software team changes staff often, and new developers must get up to speed quickly. Which feature of Waterfall helps most?',
      options: ['Strong documentation produced at each phase', 'Testing as each module is developed', 'A simple design revisited every iteration', 'Close daily contact with the client'],
      answer: 0,
      feedback: ['', 'That is an Agile feature, and it does not help new staff learn the system.', 'That is Agile; it keeps documentation light.', 'That is Agile and is not about onboarding.'],
      explanation: 'Waterfall’s strong documentation brings new staff up to speed; Agile’s lighter documentation makes onboarding harder.'
    },
    {
      id: 'u3t5-511-q8', spec: '5.1.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A team will build a prototype by dragging and connecting ready-made components, and show it to the client every two weeks. Which paradigm and approach fit best?',
      options: ['Visual programming with Agile', 'Visual programming with Waterfall', 'Non-procedural programming with Agile', 'Non-procedural programming with Waterfall'],
      answer: 0,
      feedback: ['', 'Visual suits Agile, because a working version can be shown quickly.', 'Dragging components is visual, not non-procedural.', 'Dragging components is visual, and showing the client every two weeks is Agile.'],
      explanation: 'Visual programming suits Agile: a working version can be built and shown to the client quickly, then changed from feedback.'
    },
    {
      id: 'u3t5-511-q9', spec: '5.1.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Which approach does object-oriented programming suit?',
      options: ['Both Waterfall and Agile', 'Waterfall only', 'Agile only', 'Neither'],
      answer: 0,
      feedback: ['', 'Classes can also be added one iteration at a time.', 'Classes can also be specified in full up front.', 'OOP suits both.'],
      explanation: 'Each class is a self-contained module: all classes can be specified up front (Waterfall) or added iteration by iteration (Agile).'
    },
    {
      id: 'u3t5-511-q10', spec: '5.1.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'An expert system for diagnosing faults in boilers will be written in a non-procedural language by stating rules and facts. Which approach is it said to suit, and why?',
      options: ['Waterfall, because the rules and facts need to be fixed up front, so it may not work as well with Agile', 'Agile, because the rules can be changed every iteration', 'Agile, because a working version can be dragged together quickly', 'Neither, because expert systems are never planned'],
      answer: 0,
      feedback: ['', 'Changing rules part-way can break what already works.', 'That is the reason visual programming suits Agile.', 'They are planned – and Waterfall suits them.'],
      explanation: 'Non-procedural languages specify rules and facts, so they suit Waterfall but may not work as well with Agile.'
    },
    {
      id: 'u3t5-511-q11', spec: '5.1.1', lesson: 1, type: 'input', skill: 'recall',
      question: 'How many phases are there in the Waterfall approach taught in this topic? (Give a number.)',
      accept: ['6', 'six'],
      explanation: 'Six: Requirements, Design, Implementation, Testing, Changeover, Maintenance.'
    },
    {
      id: 'u3t5-511-q12', spec: '5.1.1', lesson: 1, type: 'mcq', skill: 'technique',
      question: 'An exam asks you to justify choosing Agile for a client who “will know what she wants when she sees it”. Which answer earns the marks?',
      options: ['Agile suits a project whose end goal is not clearly defined, and changes are possible after the initial planning, so her ideas can be added each iteration', 'Agile is newer and better than Waterfall', 'Agile is easier for programmers', 'Agile is cheaper'],
      answer: 0,
      feedback: ['', '“Newer and better” is not a feature of the approach.', 'A vague claim earns no mark.', 'Agile costs are hard to predict, so this is not a safe claim.'],
      explanation: 'Use the mark-scheme wording and link it to the clue in the scenario.'
    },
    {
      id: 'u3t5-511-q13', spec: '5.1.1', lesson: 1, type: 'mcq', skill: 'technique',
      question: 'You are writing an essay comparing Waterfall and Agile and discussing suitable paradigms for each. What will stop your answer reaching the top band?',
      options: ['Leaving out the programming paradigms', 'Using the words “difficult and costly”', 'Giving points for both approaches', 'Linking each point to a feature of the approach'],
      answer: 0,
      feedback: ['', 'That is mark-scheme wording – use it.', 'You must give points for both.', 'Linking points is good technique.'],
      explanation: 'The question has two parts. An answer that compares the approaches well but says nothing about paradigms is capped.'
    },

    /* ---------- 5.2.1 ---------- */
    {
      id: 'u3t5-521-q1', spec: '5.2.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Which document is produced at the requirements phase?',
      options: ['Feasibility study', 'Variable list', 'Test report', 'Installation instructions'],
      answer: 0,
      feedback: ['', 'Produced at implementation.', 'Produced at testing.', 'Produced at changeover.'],
      explanation: 'A feasibility study decides whether the project is worth doing, so it comes first.'
    },
    {
      id: 'u3t5-521-q2', spec: '5.2.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'At which phase is a data dictionary produced?',
      options: ['Design', 'Requirements', 'Testing', 'Changeover'],
      answer: 0,
      feedback: ['', 'Requirements produces the feasibility study and requirements specification.', 'Testing produces the test plan and test report.', 'Changeover produces installation instructions and user documentation.'],
      explanation: 'The data dictionary describes the planned data structures, so it is a design document – and it is used again at maintenance.'
    },
    {
      id: 'u3t5-521-q3', spec: '5.2.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A new developer must change how discounts are calculated in a ticketing system written three years ago. Which document will help her understand the processing logic without reading every line?',
      options: ['Algorithm designs (flowcharts or pseudo-code)', 'User guide', 'Feasibility study', 'Installation instructions'],
      answer: 0,
      feedback: ['', 'A user guide explains how to use the system, not how it works.', 'It only decided whether the project was worth doing.', 'They explain how to install the system.'],
      explanation: 'Algorithm designs show the logic of the processes. They are produced at design and used at maintenance.'
    },
    {
      id: 'u3t5-521-q4', spec: '5.2.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'Before changing a module, a technician wants to know which tests it passed when the system was first built. Which document should he read?',
      options: ['Test report', 'Requirements specification', 'Interface designs', 'Maintenance log'],
      answer: 0,
      feedback: ['', 'It lists goals and functions, not test results.', 'They show screen layouts.', 'It records changes after release, not the original tests.'],
      explanation: 'A test report records results at unit, integration, system and acceptance level; it is produced at testing and used at maintenance.'
    },
    {
      id: 'u3t5-521-q5', spec: '5.2.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A receptionist with no technical background must use a new appointments system. Which documentation is written for her?',
      options: ['User documentation, such as a user guide with troubleshooting', 'An annotated code listing', 'A variable list', 'A data dictionary'],
      answer: 0,
      feedback: ['', 'Technical – for developers.', 'Technical – for developers.', 'Technical – for developers and technicians.'],
      explanation: 'User documentation is for non-technical end users, so they can use the system without help.'
    },
    {
      id: 'u3t5-521-q6', spec: '5.2.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Which list contains only maintenance documentation?',
      options: ['Variable list, test report, maintenance log', 'User guide, FAQ, troubleshooting', 'Feasibility study, survey records, requirements specification', 'Interface designs, user guide, installation instructions'],
      answer: 0,
      feedback: ['', 'These are user documentation.', 'These are requirements documents.', 'This mixes design and user documents.'],
      explanation: 'The maintenance set: annotated listings, variable lists, algorithm designs, data dictionaries, test reports, maintenance logs.'
    },
    {
      id: 'u3t5-521-q7', spec: '5.2.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Why is documentation produced at every stage of development?',
      options: ['It informs the next stage, whose people may not have been involved in this one', 'So the client has something to sign at each meeting', 'Because the law requires one document per phase', 'So that testing can be skipped'],
      answer: 0,
      feedback: ['', 'Sign-off is not the reason given.', 'This is not the reason given.', 'Documentation never replaces testing.'],
      explanation: 'Without it, the people in the next stage would have limited knowledge of what was decided before.'
    },
    {
      id: 'u3t5-521-q8', spec: '5.2.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A system has just been tested and is about to be installed on the company’s servers. Which documents are produced at this changeover stage?',
      options: ['Installation instructions and user documentation', 'Test plan and test data', 'Annotated code listing and variable list', 'Feasibility study and requirements specification'],
      answer: 0,
      feedback: ['', 'These are testing documents.', 'These are implementation documents.', 'These are requirements documents.'],
      explanation: 'At changeover the system is installed and made available to users, so installation instructions and user documentation are needed.'
    },
    {
      id: 'u3t5-521-q9', spec: '5.2.1', lesson: 1, type: 'input', skill: 'recall',
      question: 'Which document records the names, data types and purpose of each variable in a program?',
      accept: ['variable list', 'a variable list', 'variable table', 'list of variables'],
      explanation: 'A variable list is produced at implementation and used at maintenance.'
    },
    {
      id: 'u3t5-521-q10', spec: '5.2.1', lesson: 1, type: 'mcq', skill: 'technique',
      question: 'A question says: “Name and describe ONE piece of documentation used at the maintenance stage. [2]” Which answer earns both marks?',
      options: ['Annotated code listing (1): the program code with comments explaining what each part does, so a developer can fix or extend it (1)', 'Documentation (1): it helps with maintenance (1)', 'User guide (1): tells users how to use the system (1)', 'Feasibility study (1): checks if the project is worth doing (1)'],
      answer: 0,
      feedback: ['', 'Too vague: name a specific document and say what it contains.', 'A user guide is user documentation, not maintenance documentation.', 'It is produced at requirements and is not part of the maintenance set.'],
      explanation: 'Name (1) + description (1), and make sure the document is one that is actually used at maintenance.'
    },
    {
      id: 'u3t5-521-q11', spec: '5.2.1', lesson: 1, type: 'mcq', skill: 'technique',
      question: 'A question asks for a document “produced during the design stage”. A student answers “test report”. Why is it wrong?',
      options: ['A test report is produced at testing; the question asks what is produced at design', 'Test reports are user documentation', 'Test reports are never used again', 'Design produces no documents'],
      answer: 0,
      feedback: ['', 'Test reports are technical maintenance documents.', 'Test reports are used again at maintenance.', 'Design produces interface designs, algorithm designs and a data dictionary.'],
      explanation: 'Read for “produced” or “used”. Design produces interface designs, ER diagrams, algorithm designs and the data dictionary.'
    }
  ],

  /* ========================================================= EXAM-STYLE */
  exam: [
    {
      id: 'u3t5-511-e1', spec: '5.1.1', lesson: 1, marks: 4,
      question: 'A games studio of six developers wants players to try early builds and expects to change features from their feedback. Explain why the Agile approach is more suitable than Waterfall for this project.',
      markPoints: [
        'The end goal is not clearly defined, which suits Agile.',
        'Changes are possible after the initial planning, so player feedback can be added; in Waterfall going back is difficult and costly.',
        'Small modules are built in short iterations and shown to the client/players for feedback each cycle.',
        'Testing as each piece is developed, so bugs are found earlier.',
        'A small team works closely with its users, with regular communication.'
      ],
      technique: 'Link each point to the scenario: early builds, changing features, small team.'
    },
    {
      id: 'u3t5-511-e2', spec: '5.1.1', lesson: 1, marks: 6,
      question: 'A council is building a parking-permit system using the Waterfall approach. Discuss the impact of Waterfall’s sequential phases on project management and deadlines.',
      markPoints: [
        'Clear roadmap: every phase has a start, an end and a deadline, with milestones.',
        'Progress is easy to track and report, because finished phases are easy to measure.',
        'The requirements must be clear and unchanging at the start; if they are wrong the project is likely to fail or need expensive rework.',
        'Going back once a phase is complete is difficult and costly, so a change restarts several phases and the deadline slips.',
        'Idle time: phases do not overlap, so teams wait for the previous phase to finish.',
        'Testing happens late, so bugs found at the end are expensive to fix and there is no end-user feedback until the end.'
      ],
      technique: 'Give benefits and drawbacks. Each point should say what it means for the schedule or the deadline.'
    },
    {
      id: 'u3t5-511-e3', spec: '5.1.1', lesson: 1, marks: 4,
      question: 'Discuss which programming paradigms suit the Waterfall and Agile approaches.',
      markPoints: [
        'Procedural, object-oriented, scripting and 4GL suit both approaches.',
        'For example, OOP classes are self-contained modules: they can be specified in full up front or added one iteration at a time.',
        'Visual programming suits Agile, because a working version can be built and shown to the client quickly.',
        'Non-procedural (rules and facts) suits Waterfall and may not work as well with Agile, because the rules and facts need to be fixed up front.'
      ],
      technique: 'Name the paradigm, the approach, and the reason – a verdict alone is not enough.'
    },
    {
      id: 'u3t5-521-e1', spec: '5.2.1', lesson: 1, marks: 4,
      question: '(a) Name and describe ONE document produced at the requirements stage. [2]<br>(b) Name and describe ONE document produced at the design stage that is used again at maintenance. [2]',
      markPoints: [
        '(a) Name: requirements specification / feasibility study / interview, survey or observation records.',
        '(a) Description: a formal set of requirements produced after analysis, listing goals and objectives, key functions and users / decides whether the project is worth doing / what users need from the current system.',
        '(b) Name: data dictionary / algorithm designs.',
        '(b) Description: the structures of all databases, data types and relationships between them, used to maintain and extend the data / flowcharts or pseudo-code showing the logic of the processes, so a future developer can follow them.'
      ],
      technique: 'Name (1) + description (1). For (b) the document must be both produced at design and used at maintenance.'
    },
    {
      id: 'u3t5-521-e2', spec: '5.2.1', lesson: 1, marks: 4,
      question: 'Describe the difference between user documentation and maintenance documentation, giving an example of each.',
      markPoints: [
        'User documentation is for end users, who are non-technical.',
        'Example: user guide / installation instructions / troubleshooting or FAQ.',
        'Maintenance documentation is technical, for developers and technicians, so someone else can fix or extend the system.',
        'Example: annotated code listing / variable list / algorithm designs / data dictionary / test report / maintenance log.'
      ],
      technique: 'Say who reads each one and why, then give a precise example.'
    }
  ],

  /* ================================================================ TRACING */
  traces: [
    {
      id: 'u3t5-521-t1', spec: '5.2.1', lesson: 1,
      title: 'Produced at, used at',
      intro: '<p>For each document, write the Waterfall phase at which it is <strong>produced</strong>, and whether it is part of the <strong>maintenance set</strong> (used again at maintenance) – yes or no.</p>',
      code: 'Phases: Requirements, Design, Implementation, Testing, Changeover, Maintenance',
      columns: ['Document', 'Produced at', 'Used at maintenance?'],
      rows: [
        ['Requirements specification', 'Requirements', 'no'],
        ['Algorithm designs', 'Design', 'yes'],
        ['Data dictionary', 'Design', 'yes'],
        ['Variable list', 'Implementation', 'yes'],
        ['Test report', 'Testing', 'yes'],
        ['User guide', 'Changeover', 'no']
      ],
      given: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0]],
      explanation: 'The maintenance set is annotated listings, variable lists, algorithm designs, data dictionaries, test reports and maintenance logs. The user guide is user documentation for non-technical end users.'
    }
  ]
});
