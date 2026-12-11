/*
 * Revision: Unit 3, Topic 7 – Software engineering.
 * Written only from the Topics 7 and 9 lesson resources (resources/unit3/topic7/lesson1): the slides,
 * Teams post and Forms quiz. Topic 7 was taught in the same lesson as Topic 9 (codes of conduct), which has
 * its own revision file. Items are in specification order; every item has `spec` and `lesson`.
 * Exam-style questions are original practice questions, not past-paper questions.
 */
RS.content.registerTopic({
  id: 'u3-t7',
  unit: 3,
  topic: 7,
  title: 'Software engineering',
  icon: 'code',
  colour: 'indigo',
  summary: 'The tools in an IDE that help you write and debug code; software packages and CASE tools at each stage of development; and program version management – repository, commit, branch, merge and roll back.',
  keywords: ['IDE', 'integrated development environment', 'code editor', 'auto completion', 'code completion', 'bracket matching', 'syntax checks', 'formatting', 'debugging', 'stepping', 'break point', 'breakpoint', 'variable watch', 'memory inspector', 'software package', 'CASE', 'CASE tools', 'upper CASE', 'lower CASE', 'UML', 'class diagram', 'sequence diagram', 'activity diagram', 'central repository', 'project management', 'metrics', 'GUI design', 'version management', 'version control', 'repository', 'working copy', 'commit', 'branch', 'merge', 'roll back', 'revert', 'Git', 'GitHub'],
  specRefs: [
    'Lesson 1 – 7.1.1 IDE editor and debugging tools; 7.1.2 software packages and CASE tools; 7.1.3 program version management (taught with Topic 9)'
  ],

  /* =================================================================== NOTES */
  notes: [
    /* ---------- 7.1.1 ---------- */
    {
      spec: '7.1.1', lesson: 1,
      heading: 'IDE tools: the code editor',
      points: [
        'An <strong>integrated development environment (IDE)</strong> brings together the tools a programmer needs to write, translate and debug code in one program.',
        '<strong>Auto completion (code completion)</strong> – suggests or completes the function or variable name being typed, so long names are not mistyped.',
        '<strong>Bracket matching</strong> – detects a missing bracket, useful in languages that put blocks of code inside brackets.',
        '<strong>Syntax checks</strong> – recognise and highlight errors in syntax as the code is typed.',
        '<strong>Formatting</strong> – indents the code and colour-codes keywords, literals and variables, so the structure is easy to read.'
      ]
    },
    {
      spec: '7.1.1', lesson: 1,
      heading: 'IDE tools: debugging',
      points: [
        '<strong>Stepping</strong> – runs the code one line at a time, so each line can be examined in isolation to check it behaves as intended.',
        '<strong>Break point</strong> – a marker that pauses the program at a preset position. While it is paused you can inspect the registers, memory and files.',
        '<strong>Variable watch</strong> – shows the values of global and local variables as the code runs; it can update continually as you step.',
        '<strong>Memory inspector</strong> – shows the contents of a section of memory.',
        'Used together: set a break point just before the suspect code, then step through it line by line while watching the variables change.'
      ]
    },
    /* ---------- 7.1.2 ---------- */
    {
      spec: '7.1.2', lesson: 1,
      heading: 'Software packages at each stage of development',
      points: [
        'Use the six phases from Topic 5 to organise your answer: requirements, design, implementation, testing, changeover, maintenance.',
        '<strong>Requirements:</strong> requirements and analysis tools; flowchart and UML tools record and monitor the requirements.',
        '<strong>Design:</strong> CASE and UML modelling tools; GUI design tools; design documents.',
        '<strong>Implementation:</strong> the IDE – code editor tools and debugging tools.',
        '<strong>Testing:</strong> tools to create, manage and run test cases; debugging tools.',
        '<strong>Maintenance:</strong> version history and roll back help you trace and fix faults.',
        'Version management and documentation tools are used at <strong>all</strong> stages.'
      ]
    },
    {
      spec: '7.1.2', lesson: 1,
      heading: 'CASE tools: what they give you',
      points: [
        '<strong>CASE</strong> stands for Computer Aided Software Engineering: software that supports the development of a system. <strong>Upper CASE</strong> tools support planning, analysis and design; <strong>lower CASE</strong> (the term in your notes) supports implementation and testing.',
        '<strong>Diagrams</strong> – UML class, sequence and activity diagrams show the structure and behaviour of a system before code is written.',
        '<strong>Central repository</strong> – all the designs, models and reports kept in one shared place, so they stay consistent.',
        '<strong>Analysis checking</strong> – spots inconsistent specifications and links each requirement to the part of the design that meets it.',
        '<strong>Project management</strong> – scheduling tasks, tracking progress and allocating resources.',
        '<strong>Teamwork and documents</strong> – designs edited together with changes tracked; documentation generated at every stage.',
        '<strong>Quality and build tools</strong> – metrics (for example complexity and duplication), GUI designers, a built-in debugger and compiler, and links to version control. Modern IDEs and CASE tools overlap.'
      ]
    },
    /* ---------- 7.1.3 ---------- */
    {
      spec: '7.1.3', lesson: 1,
      heading: 'Program version management: six ideas',
      points: [
        '<strong>Repository</strong> – stores the source code and every version of it.',
        '<strong>Tracking changes</strong> – records each change, so the full history can be viewed.',
        '<strong>Collaboration</strong> – several developers can work on one project without overwriting each other’s work.',
        '<strong>Roll back</strong> – revert to an earlier, working version if something breaks.',
        '<strong>Working copy and commit</strong> – a developer changes their own copy, then commits it back to the repository with a message describing the change.',
        '<strong>Branch and merge</strong> – new work is done on a branch, then merged into the main code when it is ready.'
      ]
    },
    {
      spec: '7.1.3', lesson: 1,
      heading: 'Why a shared folder is not enough',
      points: [
        'With a plain shared folder, if two developers save the same file, the second save overwrites the first – one person’s fix is lost and there is no record of it.',
        'A repository keeps every version, so nothing is lost, and changes from different people are managed rather than overwritten.',
        'Each commit is a saved version with a message, so the team can see who changed what and why, and return to any earlier version.',
        '<strong>Local</strong> version management stores all the changes on one computer. <strong>Centralised</strong> version management has one central repository that developers commit their changes back to.',
        '<strong>Git</strong> is a version management tool; <strong>GitHub</strong> is a service that hosts Git repositories.'
      ]
    }
  ],

  /* ============================================================ MISCONCEPTIONS */
  misconceptions: [
    { spec: '7.1.1', lesson: 1, wrong: 'A break point runs the program one line at a time.', right: 'A break point pauses the program at a preset position. Running one line at a time is stepping.' },
    { spec: '7.1.1', lesson: 1, wrong: 'Syntax checks find every error in a program.', right: 'Syntax checks highlight errors in the syntax as you type. Logic errors still need testing and debugging tools such as stepping and a variable watch.' },
    { spec: '7.1.2', lesson: 1, wrong: 'CASE tools are only for drawing diagrams.', right: 'Diagrams are one feature. CASE tools also give a central repository, analysis checking, project management, document generation and quality metrics.' },
    { spec: '7.1.3', lesson: 1, wrong: 'Version management stops two developers working on the same project at once.', right: 'It does the opposite: it lets several developers work on one project at the same time without overwriting each other’s work.' },
    { spec: '7.1.3', lesson: 1, wrong: 'Merging and rolling back are the same thing.', right: 'Merging combines a branch into the main code. Rolling back returns to an earlier version.' }
  ],

  /* ===================================================== EXAM TECHNIQUE (from the lessons) */
  examTips: [
    { spec: '7.1.1', lesson: 1, text: 'For “describe two features”: name the feature (1 mark), then say what it does (1 mark) – and do that twice. A name on its own earns only half.' },
    { spec: '7.1.1', lesson: 1, text: 'For stepping, break points and variable watches, describe the <strong>use</strong> of each in debugging – what it lets the programmer do – not just what it is.' },
    { spec: '7.1.2', lesson: 1, text: 'In a long CASE answer, aim for several different points, each naming a tool or feature and saying what it does. One point repeated in different words scores once.' },
    { spec: '7.1.3', lesson: 1, text: 'When explaining version management, use the key words: repository, every version kept, track changes, collaborate without overwriting, roll back, commit, branch and merge.' }
  ],

  /* ============================================================== FLASHCARDS */
  flashcards: [
    /* 7.1.1 */
    { id: 'u3t7-711-fc1', spec: '7.1.1', lesson: 1, front: 'What is an IDE?', back: 'An integrated development environment: one program that brings together the tools needed to write, translate and debug code.' },
    { id: 'u3t7-711-fc2', spec: '7.1.1', lesson: 1, front: 'Auto completion (code completion)?', back: 'Suggests or completes the function or variable name being typed.' },
    { id: 'u3t7-711-fc3', spec: '7.1.1', lesson: 1, front: 'Bracket matching?', back: 'Detects a missing bracket, in languages that use blocks of code in brackets.' },
    { id: 'u3t7-711-fc4', spec: '7.1.1', lesson: 1, front: 'Syntax checks and formatting?', back: 'Syntax checks highlight syntax errors as the code is typed. Formatting indents the code and colour-codes keywords, literals and variables.' },
    { id: 'u3t7-711-fc5', spec: '7.1.1', lesson: 1, front: 'Stepping?', back: 'Running the code one line at a time, examining each line in isolation to check it behaves as intended.' },
    { id: 'u3t7-711-fc6', spec: '7.1.1', lesson: 1, front: 'Break point?', back: 'A marker that pauses the code at a preset position, so the registers, memory and files can be inspected.' },
    { id: 'u3t7-711-fc7', spec: '7.1.1', lesson: 1, front: 'Variable watch?', back: 'Shows the values of global and local variables as the code runs; it can update continually as you step.' },
    /* 7.1.2 */
    { id: 'u3t7-712-fc1', spec: '7.1.2', lesson: 1, front: 'What does CASE stand for?', back: 'Computer Aided Software Engineering – software that supports the development of a system.' },
    { id: 'u3t7-712-fc2', spec: '7.1.2', lesson: 1, front: 'Upper CASE vs lower CASE?', back: 'Upper CASE supports planning, analysis and design. Lower CASE supports implementation and testing.' },
    { id: 'u3t7-712-fc3', spec: '7.1.2', lesson: 1, front: 'Six things CASE tools give you?', back: 'UML diagrams; a central repository; analysis checking; project management; teamwork and generated documents; quality and build tools (metrics, GUI designers, debugger, compiler).' },
    { id: 'u3t7-712-fc4', spec: '7.1.2', lesson: 1, front: 'Which UML diagrams show a system’s structure and behaviour?', back: 'Class diagrams (structure), and sequence and activity diagrams (behaviour).' },
    { id: 'u3t7-712-fc5', spec: '7.1.2', lesson: 1, front: 'Which tools are used at every stage of development?', back: 'Version management and documentation tools.' },
    /* 7.1.3 */
    { id: 'u3t7-713-fc1', spec: '7.1.3', lesson: 1, front: 'Repository?', back: 'Where the source code and every version of it are stored.' },
    { id: 'u3t7-713-fc2', spec: '7.1.3', lesson: 1, front: 'Working copy and commit?', back: 'A developer changes their own working copy, then commits it: the change is saved to the repository with a message and added to the history.' },
    { id: 'u3t7-713-fc3', spec: '7.1.3', lesson: 1, front: 'Branch and merge?', back: 'A branch is a separate line of work, for example a new feature. When it is ready it is merged into the main code.' },
    { id: 'u3t7-713-fc4', spec: '7.1.3', lesson: 1, front: 'Roll back?', back: 'Reverting to an earlier, working version of the code if something breaks.' },
    { id: 'u3t7-713-fc5', spec: '7.1.3', lesson: 1, front: 'Local vs centralised version management?', back: 'Local: all changes stored on one computer. Centralised: one central repository; developers commit their changes back to it.' }
  ],

  /* =============================================================== QUESTIONS */
  questions: [
    /* ---------- 7.1.1 ---------- */
    {
      id: 'u3t7-711-q1', spec: '7.1.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A programmer types <code>tot</code> and the editor offers <code>totalOrderValue</code> from a list. Which code editor feature is this?',
      options: ['Auto completion', 'Bracket matching', 'Formatting', 'A variable watch'],
      answer: 0,
      feedback: ['', 'Bracket matching detects a missing bracket.', 'Formatting indents and colour-codes the code.', 'A variable watch is a debugging tool that shows values while the program runs.'],
      explanation: 'Auto (code) completion suggests or completes the function or variable being typed.'
    },
    {
      id: 'u3t7-711-q2', spec: '7.1.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A loop gives the wrong total. The programmer wants the program to stop just before the loop starts, without running each earlier line by hand. Which tool should they use?',
      options: ['A break point', 'Stepping', 'Syntax checks', 'Auto completion'],
      answer: 0,
      feedback: ['', 'Stepping runs every line one at a time from where it starts – slow if the loop is far into the program.', 'Syntax checks will not find a wrong total; it is a logic error.', 'Auto completion helps while typing, not while running.'],
      explanation: 'A break point pauses the program at a preset position, so the programmer can then inspect it, or step through the loop from there.'
    },
    {
      id: 'u3t7-711-q3', spec: '7.1.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'What does a variable watch do?',
      options: ['Shows the values of global and local variables as the code runs', 'Pauses the program at a preset position', 'Highlights syntax errors as the code is typed', 'Shows the contents of a section of memory'],
      answer: 0,
      feedback: ['', 'That is a break point.', 'That is a syntax check.', 'That is a memory inspector.'],
      explanation: 'A variable watch displays the values of variables while the program runs, and can update continually as you step.'
    },
    {
      id: 'u3t7-711-q4', spec: '7.1.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Which tool runs a program one line at a time so that each line can be examined in isolation?',
      options: ['Stepping', 'A break point', 'Formatting', 'Bracket matching'],
      answer: 0,
      feedback: ['', 'A break point pauses at one preset position; it does not move line by line.', 'Formatting is an editor feature for layout.', 'Bracket matching finds a missing bracket.'],
      explanation: 'Stepping executes the code one line at a time so the programmer can check each line behaves as intended.'
    },
    {
      id: 'u3t7-711-q5', spec: '7.1.1', lesson: 1, type: 'input', skill: 'recall',
      question: 'Which IDE editor feature indents the code and colour-codes keywords, literals and variables? (one word)',
      accept: ['formatting', 'format'],
      explanation: 'Formatting lays out the code with indentation and colour-codes its parts, so the structure is easy to read.'
    },
    {
      id: 'u3t7-711-q6', spec: '7.1.1', lesson: 1, type: 'mcq', skill: 'technique',
      question: 'A 4-mark question asks you to “describe two features of a code editor”. Which answer is best?',
      options: [
        'Bracket matching – detects a missing bracket in code written in blocks. Syntax checks – highlight syntax errors as the code is typed.',
        'Bracket matching and syntax checks.',
        'Bracket matching – it is very useful. Syntax checks – it is very useful too.',
        'Break points and stepping, because they help find errors.'
      ],
      answer: 0,
      feedback: ['', 'Two names only: about 2 marks out of 4.', 'Saying a feature is “useful” is not a description of what it does.', 'These are debugging tools, not code editor features.'],
      explanation: 'Each feature earns a mark for the name and a mark for the description – name it, then say what it does, twice.'
    },
    /* ---------- 7.1.2 ---------- */
    {
      id: 'u3t7-712-q1', spec: '7.1.2', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'What does CASE stand for?',
      options: ['Computer Aided Software Engineering', 'Compiled And Saved Executable', 'Central Application Storage Environment', 'Code Analysis and Syntax Editor'],
      answer: 0,
      feedback: ['', 'Not a real term.', 'Not a real term – though CASE tools often include a central repository.', 'Not a real term – syntax checks are an editor feature.'],
      explanation: 'CASE – Computer Aided Software Engineering – is software that supports the development of a system.'
    },
    {
      id: 'u3t7-712-q2', spec: '7.1.2', lesson: 1, type: 'mcq', skill: 'application',
      question: 'Before any code is written, the analysts at a ferry booking company want to show which classes the system needs and how they relate. What should they use?',
      options: ['A UML class diagram in an upper CASE tool', 'A variable watch', 'A memory inspector', 'Bracket matching'],
      answer: 0,
      feedback: ['', 'A variable watch needs a running program.', 'A memory inspector also needs a running program.', 'Bracket matching works on code that has already been typed.'],
      explanation: 'Upper CASE tools support analysis and design; a UML class diagram shows the structure of the system before coding starts.'
    },
    {
      id: 'u3t7-712-q3', spec: '7.1.2', lesson: 1, type: 'mcq', skill: 'application',
      question: 'Two designers keep working from different copies of a design, and the copies no longer agree. Which CASE feature solves this?',
      options: ['A central repository', 'Stepping', 'A metrics report', 'Auto completion'],
      answer: 0,
      feedback: ['', 'Stepping is for debugging running code.', 'Metrics measure quality such as complexity; they do not keep designs in one place.', 'Auto completion helps while typing code.'],
      explanation: 'A central repository keeps all the designs, models and reports in one shared place, so everyone works from the same, consistent version.'
    },
    {
      id: 'u3t7-712-q4', spec: '7.1.2', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A team leader needs to schedule tasks, track how far each developer has got and decide who works on what. Which CASE support helps most?',
      options: ['Project management tools', 'UML sequence diagrams', 'Syntax checks', 'A GUI designer'],
      answer: 0,
      feedback: ['', 'Sequence diagrams show how parts of the system interact, not who is doing what.', 'Syntax checks find errors in code.', 'A GUI designer helps build the interface.'],
      explanation: 'Project management tools support scheduling, tracking progress and allocating resources.'
    },
    {
      id: 'u3t7-712-q5', spec: '7.1.2', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Which tools are used at <strong>all</strong> stages of development, not just one?',
      options: ['Version management and documentation tools', 'Debugging tools', 'GUI design tools', 'Test case tools'],
      answer: 0,
      feedback: ['', 'Debugging tools are mostly used at implementation and testing.', 'GUI design tools are mostly used at design.', 'Test case tools are mostly used at testing.'],
      explanation: 'Version management and documentation run through the whole project, from requirements to maintenance.'
    },
    {
      id: 'u3t7-712-q6', spec: '7.1.2', lesson: 1, type: 'mcq', skill: 'technique',
      question: 'For an 8-mark “discuss how CASE tools can help” question, which plan is most likely to reach the top band?',
      options: [
        'Six to eight different points, each naming a CASE feature and saying what it does for the project',
        'One point about diagrams, explained in detail several times',
        'A list of eight CASE tool brand names',
        'A description of the Waterfall model'
      ],
      answer: 0,
      feedback: ['', 'Repeating one point does not show knowledge of several areas.', 'Names without what they do earn little.', 'The question is about CASE tools, not the life cycle model.'],
      explanation: 'The top band needs a sustained line of reasoning and clear knowledge across several areas: name the tool or feature, then say what it does.'
    },
    /* ---------- 7.1.3 ---------- */
    {
      id: 'u3t7-713-q1', spec: '7.1.3', lesson: 1, type: 'mcq', skill: 'application',
      question: 'Two developers save their changes to the same file in a shared folder, ten minutes apart. What happens?',
      options: ['The second save overwrites the first, and the first developer’s change is lost', 'Both changes are combined automatically', 'The folder keeps both as separate versions with messages', 'The second developer is blocked until the first is approved'],
      answer: 0,
      feedback: ['', 'A plain folder cannot combine changes – that needs version management.', 'Keeping every version with a message is what a repository does.', 'A shared folder has no approval step.'],
      explanation: 'A plain shared folder keeps only the last file saved. Version management keeps every version, so this cannot happen.'
    },
    {
      id: 'u3t7-713-q2', spec: '7.1.3', lesson: 1, type: 'mcq', skill: 'application',
      question: 'An update to a weather app makes it crash on start-up. What should the team do first to get users a working app?',
      options: ['Roll back to the last working version', 'Create a new branch', 'Merge the update into the main code again', 'Delete the repository'],
      answer: 0,
      feedback: ['', 'A branch is for new work; it does not fix the released version.', 'Merging the broken update again would not help.', 'That would lose every version.'],
      explanation: 'Version management keeps every version, so the team can revert to the last working one while they fix the fault.'
    },
    {
      id: 'u3t7-713-q3', spec: '7.1.3', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A developer wants to build a new payments feature without risking the code everyone else is using. What should they do?',
      options: ['Work on a branch, then merge it into the main code when it is ready', 'Roll back the main code', 'Edit the main code directly and hope nobody notices', 'Commit an empty version'],
      answer: 0,
      feedback: ['', 'Rolling back returns to an earlier version – it does not keep new work separate.', 'This risks breaking the code others rely on.', 'An empty commit does nothing useful.'],
      explanation: 'A branch keeps the new work separate; when it is finished and tested, it is merged into the main code.'
    },
    {
      id: 'u3t7-713-q4', spec: '7.1.3', lesson: 1, type: 'input', skill: 'recall',
      question: 'What is the name for saving a change from your working copy to the repository, with a message? (one word)',
      accept: ['commit', 'committing', 'a commit'],
      explanation: 'A commit records the change in the repository’s history with a message describing it.'
    },
    {
      id: 'u3t7-713-q5', spec: '7.1.3', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'What is the difference between Git and GitHub?',
      options: ['Git is a version management tool; GitHub is a service that hosts Git repositories', 'They are two names for the same thing', 'GitHub is a compiler; Git is an IDE', 'Git stores files on one computer only; GitHub cannot store versions'],
      answer: 0,
      feedback: ['', 'They are related but not the same.', 'Neither is a compiler or an IDE.', 'GitHub stores repositories, including every version.'],
      explanation: 'Git is the tool that manages versions; GitHub hosts Git repositories online.'
    },
    {
      id: 'u3t7-713-q6', spec: '7.1.3', lesson: 1, type: 'mcq', skill: 'technique',
      question: 'Which sentence would earn a mark in an answer explaining program version management?',
      options: [
        'It keeps every version in a repository, so the team can roll back to an earlier version if something breaks.',
        'It is good because it helps programmers.',
        'It makes the program run faster.',
        'It finds and fixes all the errors.'
      ],
      answer: 0,
      feedback: ['', 'Too vague – it says nothing about what version management does.', 'Version management does not change how fast a program runs.', 'Errors are found by testing and debugging, not version management.'],
      explanation: 'A creditworthy point names a feature (every version kept in a repository) and what it allows (roll back).'
    }
  ],

  /* ============================================================= EXAM-STYLE */
  exam: [
    {
      id: 'u3t7-711-e1', spec: '7.1.1', lesson: 1, marks: 4,
      context: 'A student’s program should add up the cost of the items in a basket, but the total it prints is always too small.',
      question: 'Describe how the student could use <strong>two</strong> debugging tools of an IDE to find the cause of the error.',
      markPoints: [
        'Set a break point before the loop that adds up the costs…',
        '…so the program pauses there and the values can be inspected.',
        'Step through the loop one line at a time…',
        '…to examine each line in isolation and see where the total goes wrong.',
        'Use a variable watch on the total and the loop counter…',
        '…to see their values change as each line runs.'
      ],
      technique: 'Name the tool, then describe its use in this program. Two tools, two marks each.'
    },
    {
      id: 'u3t7-712-e1', spec: '7.1.2', lesson: 1, marks: 6,
      context: 'A small company is about to design an online appointment system for a chain of vets.',
      question: 'Explain how CASE tools could help the company during the analysis and design of the system.',
      markPoints: [
        'Upper CASE tools support planning, analysis and design.',
        'UML class diagrams show the structure of the system (e.g. Appointment, Pet, Owner classes).',
        'Sequence or activity diagrams show the behaviour, e.g. how a booking is made.',
        'A central repository keeps all designs, models and reports in one place, so they stay consistent.',
        'Analysis checking spots inconsistent specifications…',
        '…and links each requirement to the part of the design that meets it.',
        'Project management tools schedule tasks, track progress and allocate resources.',
        'Designs can be edited together with changes tracked, and documentation is generated as they go.'
      ],
      technique: 'Six marks: six different features, each with what it does for this project. Link points to the vets’ system where you can.'
    },
    {
      id: 'u3t7-713-e1', spec: '7.1.3', lesson: 1, marks: 4,
      context: 'Five developers at a games studio are all working on the same game. They currently share their code in a network folder.',
      question: 'Explain how program version management would help the team.',
      markPoints: [
        'A repository stores the source code and every version of it.',
        'Changes are tracked, so the full history can be viewed (who changed what and why).',
        'Developers can work on the project at the same time without overwriting each other’s work.',
        'Each developer changes a working copy, then commits it back with a message.',
        'New features can be developed on a branch, then merged into the main code.',
        'If a new version breaks the game, the team can roll back to an earlier working version.'
      ],
      technique: 'Use the key terms – repository, commit, branch, merge, roll back – and say what each lets the team do.'
    }
  ],

  /* ================================================================= TRACING */
  traces: [
    {
      id: 'u3t7-713-t1', spec: '7.1.3', lesson: 1,
      title: 'Version history: commit, branch, merge, roll back',
      intro: '<p>The main code of a school timetable app is at version <strong>v1</strong>. Each time a change is saved to main, the version number goes up by one. For each event, name the version-management action (<strong>commit</strong>, <strong>branch</strong>, <strong>merge</strong> or <strong>roll back</strong>) and give the latest version on main afterwards.</p>',
      code: 'main starts at v1\n1. Asha edits her working copy and saves it to the repository: "Fix clash warning"\n2. Ben starts a separate line of work for a dark mode, from main\n3. Ben saves two versions of dark mode on his separate line\n4. Asha saves another change to main: "Tidy menu text"\n5. Ben\'s finished dark mode is combined into main\n6. The app now crashes; the team returns main to the last working version',
      columns: ['Event', 'Action', 'Latest version on main'],
      rows: [
        ['1', 'commit', 'v2'],
        ['2', 'branch', 'v2'],
        ['3', 'commit', 'v2'],
        ['4', 'commit', 'v3'],
        ['5', 'merge', 'v4'],
        ['6', 'roll back', 'v3']
      ],
      given: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0]],
      explanation: 'Commits to main add a version (v2, v3). Creating a branch and committing on it do not change main. The merge adds v4 to main. Rolling back returns main to the last working version, v3 – no work is lost, because v4 is still kept in the history.'
    }
  ]
});
