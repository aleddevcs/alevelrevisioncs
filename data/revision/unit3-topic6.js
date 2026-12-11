/*
 * Revision: Unit 3, Topic 6 – System design.
 * Written only from the Topic 6 lesson resources (resources/unit3/topic6), Lesson 1: the slides,
 * Teams post and Forms quiz. Items are in specification order; every item has `spec` and `lesson`.
 * Exam-style questions are original practice questions, not past-paper questions.
 * All products and companies in the scenarios are fictional.
 */
RS.content.registerTopic({
  id: 'u3-t6',
  unit: 3,
  topic: 6,
  title: 'System design',
  icon: 'clipboard',
  colour: 'indigo',
  summary: 'Natural, immersive and experiential interfaces with their benefits and drawbacks; natural language interfaces and their potential; the problems of spoken input; the three tasks of a design review; criteria for evaluating a solution.',
  keywords: ['HCI', 'human-computer interaction', 'natural user interface', 'immersive interface', 'experiential interface', 'touch screen', 'gesture recognition', 'speech recognition', 'virtual reality', 'VR', 'augmented reality', 'AR', 'haptic feedback', 'force feedback', 'brain-computer interface', 'natural language interface', 'NLI', 'chatbot', 'translation', 'ambiguity', 'homophone', 'accent', 'dialect', 'colloquialism', 'idiom', 'background noise', 'design review', 'specification', 'evaluation criteria', 'functionality', 'performance', 'usability', 'scalability', 'security', 'robustness', 'cost'],
  specRefs: [
    'Lesson 1 – 6.1.1 natural, immersive and experiential interfaces; 6.1.2 natural language interfaces; 6.1.3 problems of spoken input; 6.2.1 design review; 6.3.1 evaluation criteria'
  ],

  /* =================================================================== NOTES */
  notes: [
    /* ---------- 6.1.1 ---------- */
    {
      spec: '6.1.1', lesson: 1,
      heading: 'Three families of interface',
      points: [
        '<strong>Natural (natural user interface):</strong> interaction that copies everyday human behaviour, so there is little to learn. Examples: touch screens, gesture recognition, speech recognition.',
        '<strong>Immersive:</strong> places one or more of the user’s senses into a computer-generated environment. Examples: a VR headset with head tracking, 3D or binaural earphones, force feedback and touch controls.',
        '<strong>Experiential:</strong> engages several senses so the digital world feels real and memorable. Examples: haptic feedback, brain-computer interfaces, multisensory rooms such as a 4D cinema.',
        'Exam shape: a definition (1 mark) plus two examples (2 marks) for each family you are asked about.'
      ]
    },
    {
      spec: '6.1.1', lesson: 1,
      heading: 'Benefits and drawbacks of interfaces',
      points: [
        '<strong>Touch screen:</strong> intuitive; no stylus or extra devices; the screen is both input and output, so the device can be small. But it is costly to repair or replace, needs protecting, and must suit users with limited mobility.',
        '<strong>Voice input:</strong> hands-free and helps accessibility. But noise, accents and homophones cause errors, and stored recordings raise privacy concerns.',
        '<strong>Gesture:</strong> hands-free, with no device to touch. But it needs cameras and sensors to track the body.',
        '<strong>VR:</strong> fully immersive and allows safe training simulations. But it needs a headset and dedicated space.',
        '<strong>AR:</strong> overlays information on the real world, even on a phone. But it needs a camera and sensors and depends on the device.',
        'Pick the interface to fit the <strong>user</strong> and the <strong>setting</strong>, and say why.'
      ]
    },
    /* ---------- 6.1.2 ---------- */
    {
      spec: '6.1.2', lesson: 1,
      heading: 'What is a natural language interface?',
      points: [
        'A <strong>natural language interface (NLI)</strong>: speech and linguistics are used to interact with and control a software application. Two marks – learn both parts.',
        'Natural language can be <strong>spoken or typed</strong>: chatbots count too.',
        'Speech recognition turns sound into words; the NLI then works out what the words <em>mean</em>.',
        'Do not confuse an NLI with a natural <em>user</em> interface, which is the wider family (touch, gesture, speech).',
        'Exam pattern: a definition, then an example with a justification.'
      ]
    },
    {
      spec: '6.1.2', lesson: 1,
      heading: 'The potential of natural language interfaces',
      points: [
        '<strong>Uses:</strong> real-time translation, smart home control, customer service chatbots, gaming by voice.',
        '<strong>Benefits:</strong> intuitive and user-friendly; helps users with motor or visual impairments; less training or technical skill needed; simplifies complex tasks; speech can replace the keyboard and mouse as the way to give instructions.',
        '<strong>Getting better:</strong> machine learning on large datasets; models that use context; learning new words over time; voice tone and expressions used as extra input.',
        'A long answer should be a balanced discussion: the potential <em>and</em> the problems, each with an example.'
      ]
    },
    /* ---------- 6.1.3 ---------- */
    {
      spec: '6.1.3', lesson: 1,
      heading: 'Where problems with spoken input get in',
      points: [
        '<strong>1 Sound</strong> – the microphone picks up the voice: background noise, accents and dialects, a cold or sore throat.',
        '<strong>2 Words</strong> – speech recognition picks the words: homophones, names not in the dictionary, words from another language.',
        '<strong>3 Meaning</strong> – the NLI works out what the user wants: words with more than one meaning, regional meanings, idioms, colloquialisms and sarcasm.',
        'At stages 1 and 2 the system <strong>hears</strong> the wrong thing; at stage 3 it <strong>understands</strong> the wrong thing. (This is a teaching diagram, not mark-scheme wording.)'
      ]
    },
    {
      spec: '6.1.3', lesson: 1,
      heading: 'Problems of spoken input: exam wording',
      points: [
        '<strong>Accents and dialects</strong> – the same word sounds different in different regions.',
        '<strong>Regional meanings and colloquialisms</strong> – a word means different things in different places.',
        '<strong>More than one meaning (ambiguity)</strong> – e.g. “bank”: somewhere for money, or the side of a river.',
        '<strong>Homophones</strong> – words that sound the same but are spelt differently: two / to / too, there / their.',
        '<strong>Background noise</strong>, <strong>illness</strong> changing the voice, <strong>names not in the dictionary</strong>, and <strong>words from other languages</strong>.',
        'For each mark: name the problem, say <em>why</em> it stops the system working, and give an example.'
      ]
    },
    /* ---------- 6.2.1 ---------- */
    {
      spec: '6.2.1', lesson: 1,
      heading: 'Design review',
      points: [
        'A design review happens <strong>before the build</strong>, on the design-stage documents from Topic 5. It is not the same as testing, which comes after the build.',
        '<strong>Task 1:</strong> check the design matches the specification, user requirements, objectives and safety issues.',
        '<strong>Task 2:</strong> confirm the most appropriate techniques have been used.',
        '<strong>Task 3:</strong> confirm the HCI is appropriate for the application.',
        'Reviews may also consider standards, risks, feasibility and stakeholder feedback.'
      ]
    },
    /* ---------- 6.3.1 ---------- */
    {
      spec: '6.3.1', lesson: 1,
      heading: 'Criteria for evaluating a solution',
      points: [
        '<strong>Functionality</strong> – produces correct results for given inputs.',
        '<strong>Performance</strong> – produces results in an acceptable time, with acceptable memory use.',
        '<strong>Usability</strong> – easy to use and understand for the intended users.',
        '<strong>Scalability</strong> – adapts to changing usage: can scale up or down.',
        '<strong>Security</strong> – protects data and is resilient to hacking.',
        '<strong>Robustness</strong> – keeps working, with few bugs or crashes.',
        '<strong>Cost</strong> – stays within budget.',
        'In the exam: say what the criterion means, then give an example.'
      ]
    }
  ],

  /* ===================================================== MISCONCEPTIONS (from the lessons) */
  misconceptions: [
    { spec: '6.1.1', lesson: 1, wrong: 'A touch screen is an immersive interface.', right: 'A touch screen is a natural user interface: it copies everyday behaviour. Immersive interfaces place the user’s senses in a computer-generated environment, e.g. a VR headset.' },
    { spec: '6.1.2', lesson: 1, wrong: 'A natural language interface must be spoken.', right: 'Natural language can be spoken or typed – a chatbot is a natural language interface too.' },
    { spec: '6.1.3', lesson: 1, wrong: 'If speech recognition picks the right words, the system will do the right thing.', right: 'It can hear every word correctly and still understand the wrong thing, e.g. “bank” has more than one meaning, and idioms do not mean what the words say.' },
    { spec: '6.2.1', lesson: 1, wrong: 'A design review is the same as testing.', right: 'A design review checks the design before the build; testing checks the built system afterwards.' }
  ],

  /* ===================================================== EXAM TECHNIQUE (from the lessons) */
  examTips: [
    { spec: '6.1.1', lesson: 1, text: 'For each interface family asked: a definition (1) and two examples (2). When choosing an interface, link it to the user and the setting.' },
    { spec: '6.1.2', lesson: 1, text: 'Define an NLI in two parts – speech and linguistics (1) are used to interact with and control a software application (1) – then give an example with a justification.' },
    { spec: '6.1.3', lesson: 1, text: 'Write the problem and say why it stops the system working, with an example (“two”, “to”, “too”). One clear problem per mark.' },
    { spec: '6.3.1', lesson: 1, text: 'Say what the criterion means, then give an example from the scenario. Do not just list the criteria.' }
  ],

  /* ============================================================== FLASHCARDS */
  flashcards: [
    /* 6.1.1 */
    { id: 'u3t6-611-fc1', spec: '6.1.1', lesson: 1, front: 'Natural user interface?', back: 'Interaction that copies everyday human behaviour, so there is little to learn. Touch screens, gesture recognition, speech recognition.' },
    { id: 'u3t6-611-fc2', spec: '6.1.1', lesson: 1, front: 'Immersive interface?', back: 'Places one or more senses into a computer-generated environment. VR headset with head tracking, 3D or binaural earphones, force feedback.' },
    { id: 'u3t6-611-fc3', spec: '6.1.1', lesson: 1, front: 'Experiential interface?', back: 'Engages several senses so the digital world feels real and memorable. Haptic feedback, brain-computer interfaces, multisensory rooms (4D cinema).' },
    { id: 'u3t6-611-fc4', spec: '6.1.1', lesson: 1, front: 'Touch screen: one benefit, one drawback?', back: 'Benefit: intuitive; the screen is input and output, so the device can be small. Drawback: costly to repair or replace; needs protecting.' },
    { id: 'u3t6-611-fc5', spec: '6.1.1', lesson: 1, front: 'VR: one benefit, one drawback?', back: 'Benefit: fully immersive, allowing safe training simulations. Drawback: needs a headset and dedicated space.' },
    /* 6.1.2 */
    { id: 'u3t6-612-fc1', spec: '6.1.2', lesson: 1, front: 'Natural language interface (NLI)?', back: 'Speech and linguistics are used to interact with and control a software application. Spoken or typed.' },
    { id: 'u3t6-612-fc2', spec: '6.1.2', lesson: 1, front: 'Four uses of NLIs?', back: 'Real-time translation, smart home control, customer service chatbots, gaming by voice.' },
    { id: 'u3t6-612-fc3', spec: '6.1.2', lesson: 1, front: 'Benefits of NLIs?', back: 'Intuitive and user-friendly; helps users with motor or visual impairments; less training or technical skill needed; simplifies complex tasks.' },
    { id: 'u3t6-612-fc4', spec: '6.1.2', lesson: 1, front: 'How are NLIs getting better?', back: 'Machine learning on large datasets; models that use context; learning new words over time; using voice tone and expressions as extra input.' },
    /* 6.1.3 */
    { id: 'u3t6-613-fc1', spec: '6.1.3', lesson: 1, front: 'Homophone?', back: 'Words that sound the same but are spelt differently and mean different things: two / to / too, there / their.' },
    { id: 'u3t6-613-fc2', spec: '6.1.3', lesson: 1, front: 'Ambiguity in spoken input?', back: 'A word with more than one meaning, e.g. “bank”: money, or the side of a river. The system must use context.' },
    { id: 'u3t6-613-fc3', spec: '6.1.3', lesson: 1, front: 'Problems that stop the system hearing correctly?', back: 'Background noise, accents and dialects, illness (a cold or sore throat), names not in the dictionary, words from another language.' },
    { id: 'u3t6-613-fc4', spec: '6.1.3', lesson: 1, front: 'Why are idioms and colloquialisms a problem?', back: 'They do not mean what the words literally say, so the system can understand the wrong thing.' },
    /* 6.2.1 */
    { id: 'u3t6-621-fc1', spec: '6.2.1', lesson: 1, front: 'The three tasks of a design review?', back: '1 Check the design matches the specification, user requirements, objectives and safety issues. 2 Confirm the most appropriate techniques have been used. 3 Confirm the HCI is appropriate for the application.' },
    { id: 'u3t6-621-fc2', spec: '6.2.1', lesson: 1, front: 'When does a design review happen?', back: 'Before the build, on the design-stage documents. Testing comes after the build.' },
    /* 6.3.1 */
    { id: 'u3t6-631-fc1', spec: '6.3.1', lesson: 1, front: 'The seven evaluation criteria?', back: 'Functionality, performance, usability, scalability, security, robustness, cost.' },
    { id: 'u3t6-631-fc2', spec: '6.3.1', lesson: 1, front: 'Scalability vs performance?', back: 'Scalability: adapts to changing usage, scaling up or down. Performance: results in an acceptable time and memory use.' },
    { id: 'u3t6-631-fc3', spec: '6.3.1', lesson: 1, front: 'Robustness?', back: 'The solution keeps working, with few bugs or crashes.' }
  ],

  /* =============================================================== QUESTIONS */
  questions: [
    /* ---------- 6.1.1 ---------- */
    {
      id: 'u3t6-611-q1', spec: '6.1.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Which of these is an <strong>experiential</strong> interface?',
      options: ['A multisensory room where seats move and scents are released during a film', 'A touch screen on a ticket machine', 'A command line', 'A drop-down menu'],
      answer: 0,
      feedback: ['', 'A touch screen is a natural user interface.', 'A command line needs exact commands to be learned.', 'A menu is a standard graphical interface.'],
      explanation: 'Experiential interfaces engage several senses so the digital world feels real and memorable – like a 4D cinema.'
    },
    {
      id: 'u3t6-611-q2', spec: '6.1.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'What makes an interface <strong>immersive</strong>?',
      options: ['It places one or more of the user’s senses into a computer-generated environment', 'It copies everyday human behaviour, so there is little to learn', 'It uses a fixed set of typed commands', 'It works only on a phone'],
      answer: 0,
      feedback: ['', 'That describes a natural user interface.', 'That describes a command line.', 'Immersive interfaces are not tied to phones.'],
      explanation: 'An immersive interface puts the user’s senses into a computer-generated world, e.g. a VR headset with head tracking.'
    },
    {
      id: 'u3t6-611-q3', spec: '6.1.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A fire service wants trainees to practise entering a smoke-filled building without any real danger. Which interface is most suitable?',
      options: ['A VR headset', 'A touch screen kiosk', 'A typed chatbot', 'A keyboard and mouse'],
      answer: 0,
      feedback: ['', 'A kiosk cannot recreate the building around the trainee.', 'A chatbot cannot place the trainee in the environment.', 'This gives no sense of being inside the building.'],
      explanation: 'VR is fully immersive and allows safe training simulations; the drawback is that it needs a headset and dedicated space.'
    },
    {
      id: 'u3t6-611-q4', spec: '6.1.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A café is choosing touch screens for customers to order at the counter. Which is a <strong>drawback</strong> it should consider?',
      options: ['Screens are costly to repair or replace and need protecting', 'Customers need to learn a set of commands', 'Every customer needs a headset', 'It cannot display any output'],
      answer: 0,
      feedback: ['', 'Touch is intuitive – there are no commands to learn.', 'That is a drawback of VR.', 'The screen is both the input and the output.'],
      explanation: 'Touch screens are intuitive and combine input and output, but they are costly to repair or replace and must be protected.'
    },
    {
      id: 'u3t6-611-q5', spec: '6.1.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A museum wants visitors to point a phone at an old building and see labels showing what each room was used for. Which interface is this?',
      options: ['Augmented reality (AR)', 'Virtual reality (VR)', 'A command line', 'A brain-computer interface'],
      answer: 0,
      feedback: ['', 'VR replaces the real world; here the real building stays in view.', 'There are no commands to type.', 'Nothing reads the visitor’s brain activity.'],
      explanation: 'AR overlays information on the real world and can work on a phone, though it needs a camera and sensors.'
    },
    /* ---------- 6.1.2 ---------- */
    {
      id: 'u3t6-612-q1', spec: '6.1.2', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Which statement best describes a natural language interface?',
      options: ['Speech and linguistics are used to interact with and control a software application', 'The user places their senses in a computer-generated world', 'The user picks options from menus and icons', 'The user types commands in a fixed syntax'],
      answer: 0,
      feedback: ['', 'That is an immersive interface.', 'That is a graphical interface.', 'A fixed syntax is the opposite of natural language.'],
      explanation: 'An NLI lets the user communicate in everyday language, spoken or typed.'
    },
    {
      id: 'u3t6-612-q2', spec: '6.1.2', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'A train company’s website lets passengers type “Is the 9 o’clock to Swansea running late?” and get a reply. Is this a natural language interface?',
      options: ['Yes – natural language can be typed as well as spoken', 'No – it must be spoken to count', 'No – it is an immersive interface', 'No – chatbots are command lines'],
      answer: 0,
      feedback: ['', 'Typed natural language counts too.', 'Nothing places the user in a computer-generated world.', 'The passenger uses everyday language, not commands.'],
      explanation: 'A chatbot that understands everyday typed language is a natural language interface.'
    },
    {
      id: 'u3t6-612-q3', spec: '6.1.2', lesson: 1, type: 'mcq', skill: 'application',
      question: 'Why could a natural language interface help a user with a visual impairment?',
      options: ['They can give instructions and hear replies without needing to see a screen', 'It makes the text on the screen larger', 'It removes the need for any device', 'It guarantees the system never misunderstands'],
      answer: 0,
      feedback: ['', 'Larger text is an accessibility setting, not the benefit of natural language.', 'A device is still needed.', 'Ambiguity means misunderstandings can still happen.'],
      explanation: 'Speech can replace the keyboard, mouse and screen as the way to give instructions – a benefit for users with motor or visual impairments.'
    },
    {
      id: 'u3t6-612-q4', spec: '6.1.2', lesson: 1, type: 'mcq', skill: 'application',
      question: 'Which development is helping natural language interfaces understand users better over time?',
      options: ['Machine learning on large datasets and models that use context', 'Making users speak more slowly', 'Requiring users to learn exact keywords', 'Removing the microphone'],
      answer: 0,
      feedback: ['', 'Slow speech does not resolve words with more than one meaning.', 'Exact keywords are what NLIs move away from.', 'Spoken input needs a microphone.'],
      explanation: 'Machine learning, context-aware models, learning new words and using voice tone all improve interpretation.'
    },
    {
      id: 'u3t6-612-q5', spec: '6.1.2', lesson: 1, type: 'mcq', skill: 'technique',
      question: 'A 2-mark question asks: “Using an example, describe a potential use for natural language interfaces.” Which answer earns both marks?',
      options: ['Smart home control (1): the user can switch devices on and off hands-free just by speaking, with no commands to learn (1).', 'Natural language interfaces are very useful.', 'Chatbots, translation and games.', 'They use speech.'],
      answer: 0,
      feedback: ['', 'Too vague – there is no example or justification.', 'A list of uses with no justification earns at most one mark.', 'This does not give a use.'],
      explanation: 'The shape is an example (1) plus a justification of why the NLI helps (1).'
    },
    /* ---------- 6.1.3 ---------- */
    {
      id: 'u3t6-613-q1', spec: '6.1.3', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A user says “Write a letter to Sam” and the voice assistant types “Right a letter two Sam”. Which problem is this?',
      options: ['Homophones', 'Background noise', 'Regional meanings', 'Sarcasm'],
      answer: 0,
      feedback: ['', 'The words were heard, just spelt wrongly – nothing mentions noise.', 'These are not regional words.', 'The user was not being sarcastic.'],
      explanation: '“Write/right” and “to/two” sound identical, so without context the system cannot tell which spelling is meant.'
    },
    {
      id: 'u3t6-613-q2', spec: '6.1.3', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A user asks a sat-nav to “find the nearest bank” and it suggests a riverside footpath. Which problem is this?',
      options: ['A word with more than one meaning (ambiguity)', 'Illness changing the voice', 'A name not in the dictionary', 'Background noise'],
      answer: 0,
      feedback: ['', 'The word was heard correctly.', '“Bank” is an ordinary word.', 'The system heard the word correctly; it misunderstood it.'],
      explanation: '“Bank” can mean a financial institution or the side of a river – the system must use context to choose.'
    },
    {
      id: 'u3t6-613-q3', spec: '6.1.3', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A user says “I’m feeling under the weather, cancel my meetings” and the assistant replies with a weather forecast. Which problem is this?',
      options: ['Idioms and colloquialisms', 'Homophones', 'Accents and dialects', 'Background noise'],
      answer: 0,
      feedback: ['', 'No words sound alike here.', 'The words were recognised correctly.', 'The words were heard correctly.'],
      explanation: '“Under the weather” is an idiom meaning unwell – it does not mean what the words literally say.'
    },
    {
      id: 'u3t6-613-q4', spec: '6.1.3', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Which problem stops the system <strong>hearing</strong> the right words, rather than understanding them wrongly?',
      options: ['A sore throat changing the user’s voice', 'A word with more than one meaning', 'Sarcasm', 'An idiom'],
      answer: 0,
      feedback: ['', 'The word is heard; it is the meaning that is unclear.', 'Sarcasm is about meaning.', 'Idioms are about meaning.'],
      explanation: 'Illness, noise and accents affect the sound; ambiguity, idioms and sarcasm affect the meaning.'
    },
    {
      id: 'u3t6-613-q5', spec: '6.1.3', lesson: 1, type: 'mcq', skill: 'technique',
      question: 'A 3-mark question asks for problems of spoken input. Which answer is best?',
      options: ['Background noise, e.g. in a busy station, means the microphone picks up other sounds; homophones such as “two” and “to” cannot be told apart; accents mean the same word sounds different in different regions.', 'Noise. Accents. Homophones.', 'Spoken input does not always work.', 'Background noise is a problem, background noise in a café is a problem, and loud background noise is a problem.'],
      answer: 0,
      feedback: ['', 'A list with no explanation of why each is a problem may lose marks.', 'Too vague – name the problems.', 'The same problem three times earns one mark.'],
      explanation: 'One different problem per mark, each with why it stops the system working and an example.'
    },
    /* ---------- 6.2.1 ---------- */
    {
      id: 'u3t6-621-q1', spec: '6.2.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Which of these is one of the three tasks of a design review?',
      options: ['Confirm the HCI is appropriate for the application', 'Run test data through the finished program', 'Install the new system for users', 'Fix errors found during coding'],
      answer: 0,
      feedback: ['', 'That is testing, after the build.', 'That is changeover.', 'That is debugging during implementation.'],
      explanation: 'The tasks: check the design matches the specification, requirements, objectives and safety issues; confirm the most appropriate techniques; confirm the HCI is appropriate.'
    },
    {
      id: 'u3t6-621-q2', spec: '6.2.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A gym’s booking app specification says members must be able to cancel a class. The review board finds no cancel screen in the design. Which design review task has caught this?',
      options: ['Checking the design matches the specification and user requirements', 'Confirming the most appropriate techniques have been used', 'Checking robustness', 'Testing with extreme data'],
      answer: 0,
      feedback: ['', 'This is a missing requirement, not a choice of technique.', 'Robustness is an evaluation criterion for a finished solution.', 'There is nothing built yet to test.'],
      explanation: 'The design is compared with the specification: a required feature is missing, so the design does not match it.'
    },
    {
      id: 'u3t6-621-q3', spec: '6.2.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'When does a design review take place?',
      options: ['Before the build, on the design-stage documents', 'After testing, before changeover', 'During maintenance', 'Only if the system crashes'],
      answer: 0,
      feedback: ['', 'Testing comes after the build; the review comes before it.', 'By then the system is already in use.', 'It is planned, not a reaction to failure.'],
      explanation: 'A design review checks the design before it is built – it does not replace testing afterwards.'
    },
    /* ---------- 6.3.1 ---------- */
    {
      id: 'u3t6-631-q1', spec: '6.3.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A ticket website works correctly most of the year but slows to a crawl when festival tickets go on sale. Which evaluation criterion is it failing?',
      options: ['Scalability', 'Functionality', 'Usability', 'Cost'],
      answer: 0,
      feedback: ['', 'It still produces correct results, just slowly.', 'The problem is not how easy it is to use.', 'Nothing suggests it is over budget.'],
      explanation: 'A scalable solution adapts to changing usage and can handle a sudden surge.'
    },
    {
      id: 'u3t6-631-q2', spec: '6.3.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A payroll program calculates the wrong overtime pay for some staff. Which evaluation criterion does this show a problem with?',
      options: ['Functionality', 'Scalability', 'Security', 'Performance'],
      answer: 0,
      feedback: ['', 'Usage has not changed.', 'No data has been exposed.', 'The problem is the result, not the time taken.'],
      explanation: 'Functionality means the solution produces correct results for given inputs.'
    },
    {
      id: 'u3t6-631-q3', spec: '6.3.1', lesson: 1, type: 'input', skill: 'recall',
      question: 'Which evaluation criterion means the solution keeps working, with few bugs or crashes?',
      accept: ['robustness', 'robust'],
      explanation: 'Robustness: the solution keeps working, with few bugs or crashes.'
    },
    {
      id: 'u3t6-631-q4', spec: '6.3.1', lesson: 1, type: 'mcq', skill: 'technique',
      question: 'An exam question asks you to describe <strong>usability</strong> as an evaluation criterion. Which answer is best?',
      options: ['How easy the solution is to use and understand for the intended users, e.g. older users can book a GP appointment without help.', 'Usability.', 'Whether the program is useful.', 'How fast the program runs.'],
      answer: 0,
      feedback: ['', 'Naming the criterion is not describing it.', 'Too vague – say who finds it easy to use.', 'That is performance.'],
      explanation: 'Say what the criterion means, then give an example.'
    }
  ],

  /* ============================================================== EXAM-STYLE */
  exam: [
    {
      id: 'u3t6-611-e1', spec: '6.1.1', lesson: 1, marks: 6,
      question: 'Describe <strong>natural</strong> and <strong>immersive</strong> interfaces, giving two examples of each.',
      markPoints: [
        'Natural: interaction that copies everyday human behaviour, so there is little to learn.',
        'Natural example: a touch screen.',
        'Natural example: gesture recognition / speech recognition.',
        'Immersive: places one or more of the user’s senses into a computer-generated environment.',
        'Immersive example: a VR headset with head tracking.',
        'Immersive example: 3D or binaural earphones / force feedback and touch controls.'
      ],
      technique: 'Definition (1) plus two examples (2) for each family – six marks in all.'
    },
    {
      id: 'u3t6-611-e2', spec: '6.1.1', lesson: 1, marks: 4,
      question: 'A car manufacturer is choosing an interface for drivers to control the music and phone while driving. Discuss whether voice input or a touch screen is more suitable.',
      markPoints: [
        'Voice input is hands-free, so the driver can keep both hands on the wheel and eyes on the road.',
        'But road noise, other passengers and accents can cause errors.',
        'A touch screen is intuitive and the screen is both input and output.',
        'But it needs the driver to look away and take a hand off the wheel, which is less safe; justified conclusion (e.g. voice, with a touch screen as a back-up).'
      ],
      technique: 'Give a benefit and a drawback for each, link them to the user and the setting, then reach a conclusion.'
    },
    {
      id: 'u3t6-612-e1', spec: '6.1.2', lesson: 1, marks: 4,
      question: '(a) Describe the term <strong>natural language interface</strong>. [2]<br>(b) Using an example, describe a potential use for natural language interfaces. [2]',
      markPoints: [
        '(a) Speech and linguistics are used…',
        '(a) …to interact with and control a software application.',
        '(b) A use, e.g. a customer service chatbot / real-time translation / smart home control (1).',
        '(b) A justification, e.g. customers get answers at any time in everyday language without learning commands / language is processed in real time across languages (1).'
      ],
      technique: 'Definition (1 + 1), then example (1) + justification (1).'
    },
    {
      id: 'u3t6-613-e1', spec: '6.1.3', lesson: 1, marks: 4,
      question: 'A hospital plans to let patients book appointments by phone using a voice system. Describe <strong>four</strong> problems the system might have with spoken input.',
      markPoints: [
        'Accents and dialects: the same word sounds different, so it may be recognised wrongly.',
        'Homophones: words such as “two” and “to” sound the same, so the wrong word may be chosen.',
        'Background noise, e.g. a busy waiting room, interferes with the microphone.',
        'Illness: a patient with a cold or sore throat sounds different.',
        'Words with more than one meaning / idioms / colloquialisms are misunderstood.',
        'Names not in the dictionary, e.g. a surname or a doctor’s name, are not recognised.'
      ],
      technique: 'Four different problems, each with why it stops the system working. Use the scenario for your examples.'
    },
    {
      id: 'u3t6-621-e1', spec: '6.2.1', lesson: 1, marks: 3,
      question: 'Explain the three tasks carried out in a <strong>design review</strong>.',
      markPoints: [
        'Check the design matches the specification, user requirements, objectives and safety issues.',
        'Confirm the most appropriate techniques have been used.',
        'Confirm the HCI is appropriate for the application.'
      ],
      technique: 'One task per mark. Do not describe testing – the review happens before the build.'
    },
    {
      id: 'u3t6-631-e1', spec: '6.3.1', lesson: 1, marks: 6,
      question: 'A council has a new online system for residents to report potholes. Describe <strong>three</strong> criteria that could be used to evaluate it.',
      markPoints: [
        'Functionality: produces correct results, e.g. each report is logged at the right location.',
        'Performance: responds in an acceptable time, e.g. a report is submitted within a few seconds.',
        'Usability: easy to use and understand, e.g. residents of all ages can report without help.',
        'Scalability: copes with changing usage, e.g. many reports after a cold snap.',
        'Security: protects residents’ personal data and is resilient to hacking.',
        'Robustness: keeps working with few bugs or crashes / cost: stays within the council’s budget.'
      ],
      technique: 'Two marks per criterion: what it means (1) and an example from the scenario (1).'
    }
  ],

  /* ================================================================= TRACING */
  traces: [
    {
      id: 'u3t6-613-t1', spec: '6.1.3', lesson: 1,
      title: 'Voice assistant failures: what went wrong?',
      intro: '<p>A fictional voice assistant, Pip, gets five commands wrong. The problem of spoken input is given for each one. Write the stage where it gets in – <strong>sound</strong>, <strong>words</strong> or <strong>meaning</strong> – and whether Pip <strong>heard</strong> the wrong thing or <strong>understood</strong> the wrong thing.</p>',
      code: '1 User in a busy train carriage: “Call home.”  →  “Sorry, I didn’t catch that.”\n2 “Add flour to the list.”  →  adds “flower”\n3 “Book a table at Ystradgynlais Inn.”  →  “I can’t find that place.”\n4 “It’s raining cats and dogs, should I drive?”  →  “Here are pet shops near you.”\n5 User with a heavy cold: “Lights off.”  →  “Sorry, I didn’t catch that.”',
      columns: ['Command', 'Problem', 'Stage', 'Heard or understood?'],
      rows: [
        ['1', 'Background noise', 'sound', 'heard'],
        ['2', 'Homophones', 'words', 'heard'],
        ['3', 'Name not in the dictionary', 'words', 'heard'],
        ['4', 'Idiom', 'meaning', 'understood'],
        ['5', 'Illness changing the voice', 'sound', 'heard']
      ],
      given: [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [2, 1], [3, 0], [3, 1], [4, 0], [4, 1]],
      explanation: 'Noise and illness affect the sound the microphone picks up; homophones and unknown names affect which words are chosen – in all four Pip hears the wrong thing. An idiom is heard correctly but does not mean what the words say, so Pip understands the wrong thing.'
    }
  ]
});
