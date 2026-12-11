/*
 * Revision: Unit 3, Topic 9 – Economic, moral, legal, ethical and cultural issues relating to computer science.
 * Written only from the Topics 7 and 9 lesson resources (resources/unit3/topic7/lesson1 and
 * resources/unit3/topic9/lesson1): the slides, Teams post and Forms quiz. Topic 9 was taught in the same lesson
 * as Topic 7. Items are in specification order; every item has `spec` and `lesson`.
 * Exam-style questions are original practice questions, not past-paper questions.
 */
RS.content.registerTopic({
  id: 'u3-t9',
  unit: 3,
  topic: 9,
  title: 'Economic, moral, legal, ethical and cultural issues relating to computer science',
  icon: 'clipboard',
  colour: 'teal',
  summary: 'Codes of conduct and how they promote professional behaviour: what a code is, the four BCS principles, what a code contains, how compliance is monitored, what happens when a code is broken, and the standards that apply at each stage of development.',
  keywords: ['code of conduct', 'professional behaviour', 'ethics', 'BCS', 'British Computer Society', 'public interest', 'professional competence', 'integrity', 'duty to relevant authority', 'duty to the profession', 'conflict of interest', 'confidential', 'non-disclosure agreement', 'NDA', 'breach of contract', 'disciplinary', 'monitoring', 'network traffic analysis', 'email monitoring', 'web usage monitoring', 'application monitoring', 'copyright', 'intellectual property', 'GDPR', 'Data Protection Act', 'Computer Misuse Act', 'access levels'],
  specRefs: [
    'Lesson 1 – 9.1.1 codes of conduct and professional behaviour (taught with Topic 7)'
  ],

  /* =================================================================== NOTES */
  notes: [
    {
      spec: '9.1.1', lesson: 1,
      heading: 'What is a code of conduct?',
      points: [
        'A <strong>code of conduct</strong> is a formal written document that sets out the acceptable workplace and ethical standards that people must abide by.',
        '<strong>Employer’s code</strong> – an employee agrees to it by signing their contract of employment.',
        '<strong>Professional body’s code</strong> – agreed as a condition of membership, for example of the BCS (the Chartered Institute for IT).',
        'A code may cover privacy, security, damage, access levels, copyright, ethics and wellbeing.',
        '<strong>If it is broken:</strong> the employer can take disciplinary action, usually following procedures laid out in the code, and action for breach of contract.'
      ]
    },
    {
      spec: '9.1.1', lesson: 1,
      heading: 'The four BCS principles',
      points: [
        '<strong>Public interest</strong> – due regard for public health, privacy, security, the environment and the wellbeing of others; no discrimination.',
        '<strong>Professional competence and integrity</strong> – only do work within your competence; never claim a skill you do not have; accept honest criticism; reject bribery.',
        '<strong>Duty to relevant authority</strong> – avoid conflicts of interest; accept responsibility for your work; do not disclose confidential information for personal gain.',
        '<strong>Duty to the profession</strong> – uphold the reputation of the profession; encourage others in their professional development; help improve professional standards.',
        'In an exam, credit comes from the <strong>standard</strong> you describe, not the heading you put it under – mark schemes sometimes file the same standard under different principles.'
      ]
    },
    {
      spec: '9.1.1', lesson: 1,
      heading: 'What else goes in a code',
      points: [
        '<strong>Conflicts of interest</strong> – they must be disclosed.',
        '<strong>Copyright and intellectual property</strong> – respect other people’s work and the company’s own.',
        '<strong>Legal compliance</strong> – for example the Data Protection Act / GDPR and the Computer Misuse Act.',
        '<strong>Damage prevention</strong> and <strong>access levels</strong> – only use the systems and data you are authorised to use.',
        '<strong>Social responsibility</strong>, and <strong>enforcement and consequences</strong> – what happens if the code is broken.'
      ]
    },
    {
      spec: '9.1.1', lesson: 1,
      heading: 'How compliance is monitored',
      points: [
        '<strong>Network traffic analysis</strong> – monitors data packets and bandwidth to spot unusual activity.',
        '<strong>Email monitoring</strong> – checks messages for data leaks, phishing and malware.',
        '<strong>Web usage monitoring</strong> – tracks the websites visited and files downloaded.',
        '<strong>Application monitoring</strong> – checks software licences and unauthorised installs.',
        'Good practice: be open about it – tell staff what is monitored and why – and provide training so everyone knows the code.'
      ]
    },
    {
      spec: '9.1.1', lesson: 1,
      heading: 'Professional standards at each stage of development',
      points: [
        '<strong>Analysis (requirements):</strong> there is a lot of contact with the client’s staff and the public, so act with due regard when dealing with external stakeholders and the public.',
        '<strong>Analysis and design:</strong> only take on work you are competent to do; do not overpromise what the system can do.',
        '<strong>Design and testing:</strong> staff see the client’s confidential information, so do not disclose it. Many software companies put a <strong>non-disclosure agreement</strong> in the employment contract.',
        '<strong>All stages:</strong> keep developing professionally and maintain recognised standards.'
      ]
    }
  ],

  /* ============================================================ MISCONCEPTIONS */
  misconceptions: [
    { spec: '9.1.1', lesson: 1, wrong: 'A code of conduct is only advice, so nothing happens if it is broken.', right: 'Employees agree to it, usually by signing their contract, so breaking it can lead to disciplinary action and action for breach of contract.' },
    { spec: '9.1.1', lesson: 1, wrong: 'A code of conduct is the same as the law.', right: 'A code sets workplace and ethical standards. It often requires you to follow laws such as GDPR and the Computer Misuse Act, but it also covers behaviour that is legal but unprofessional, such as overpromising.' },
    { spec: '9.1.1', lesson: 1, wrong: 'Duty to relevant authority means a duty to the company’s shareholders.', right: 'It means avoiding conflicts of interest, accepting responsibility for your work and not disclosing confidential information for personal gain.' }
  ],

  /* ===================================================== EXAM TECHNIQUE (from the lessons) */
  examTips: [
    { spec: '9.1.1', lesson: 1, text: 'Describe the standard itself (“only take on work within your competence”), not just the principle’s name. The standard is what earns the mark.' },
    { spec: '9.1.1', lesson: 1, text: 'When a question links conduct to the stages of development, tie each standard to a stage: due regard for stakeholders at analysis; competence at analysis and design; confidentiality at design and testing.' },
    { spec: '9.1.1', lesson: 1, text: 'For “how is compliance monitored”, name the method and say what it checks – e.g. email monitoring checks for data leaks, phishing and malware.' }
  ],

  /* ============================================================== FLASHCARDS */
  flashcards: [
    { id: 'u3t9-911-fc1', spec: '9.1.1', lesson: 1, front: 'What is a code of conduct?', back: 'A formal written document that sets out the acceptable workplace and ethical standards that people must abide by.' },
    { id: 'u3t9-911-fc2', spec: '9.1.1', lesson: 1, front: 'How do people agree to a code of conduct?', back: 'Employer’s code: by signing the contract of employment. Professional body’s code (e.g. BCS): as a condition of membership.' },
    { id: 'u3t9-911-fc3', spec: '9.1.1', lesson: 1, front: 'What can happen if a code is broken?', back: 'Disciplinary proceedings (usually set out in the code) and action for breach of contract.' },
    { id: 'u3t9-911-fc4', spec: '9.1.1', lesson: 1, front: 'The four BCS principles?', back: 'Public interest; professional competence and integrity; duty to relevant authority; duty to the profession.' },
    { id: 'u3t9-911-fc5', spec: '9.1.1', lesson: 1, front: 'Public interest?', back: 'Due regard for public health, privacy, security, the environment and others’ wellbeing; no discrimination.' },
    { id: 'u3t9-911-fc6', spec: '9.1.1', lesson: 1, front: 'Professional competence and integrity?', back: 'Only do work within your competence; never claim skill you lack; accept honest criticism; reject bribery.' },
    { id: 'u3t9-911-fc7', spec: '9.1.1', lesson: 1, front: 'Duty to relevant authority?', back: 'Avoid conflicts of interest; accept responsibility; do not disclose confidential information for personal gain.' },
    { id: 'u3t9-911-fc8', spec: '9.1.1', lesson: 1, front: 'Duty to the profession?', back: 'Uphold the profession’s reputation; encourage others’ professional development; improve professional standards.' },
    { id: 'u3t9-911-fc9', spec: '9.1.1', lesson: 1, front: 'Four ways compliance is monitored?', back: 'Network traffic analysis (packets, bandwidth); email monitoring (leaks, phishing, malware); web usage monitoring (sites, downloads); application monitoring (licences, unauthorised installs).' },
    { id: 'u3t9-911-fc10', spec: '9.1.1', lesson: 1, front: 'Which standards go with which stage of development?', back: 'Analysis: due regard for external stakeholders and the public. Analysis and design: work only within your competence; do not overpromise. Design and testing: keep client information confidential (NDAs).' }
  ],

  /* =============================================================== QUESTIONS */
  questions: [
    {
      id: 'u3t9-911-q1', spec: '9.1.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Which of these is one of the four BCS principles?',
      options: ['Public interest', 'Duty to customers’ shareholders', 'Profit before people', 'Speed of delivery'],
      answer: 0,
      feedback: ['', 'Shareholders are not named; the principle is duty to relevant authority.', 'This goes against the public interest principle.', 'Not a principle of the code.'],
      explanation: 'The four principles are public interest, professional competence and integrity, duty to relevant authority and duty to the profession.'
    },
    {
      id: 'u3t9-911-q2', spec: '9.1.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'How does an employee usually agree to follow their employer’s code of conduct?',
      options: ['By signing their contract of employment', 'By passing a programming test', 'By joining a trade union', 'They never have to agree to it'],
      answer: 0,
      feedback: ['', 'A test checks skill, not agreement to a code.', 'That is not how an employer’s code is agreed.', 'They do – which is why a breach can be enforced.'],
      explanation: 'An employer’s code is agreed by signing the contract; a professional body’s code is agreed as a condition of membership.'
    },
    {
      id: 'u3t9-911-q3', spec: '9.1.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A developer at a fictional firm, Sgwâr Systems, tells a client the team can build a facial-recognition feature, although nobody there has ever done it. Which standard has been broken?',
      options: ['Only take on work within your competence', 'Avoid discrimination', 'Encourage others’ professional development', 'Disclose conflicts of interest'],
      answer: 0,
      feedback: ['', 'Nobody is being treated unfairly here.', 'This is about the developer’s own claims, not training others.', 'There is no conflict of interest described.'],
      explanation: 'Professional competence and integrity: never claim skill you lack, and do not overpromise.'
    },
    {
      id: 'u3t9-911-q4', spec: '9.1.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A tester copies a client’s customer list onto a USB stick and sells it to a rival. Which principle has been broken most directly?',
      options: ['Duty to relevant authority', 'Duty to the profession', 'Professional competence', 'None – it was the tester’s own USB stick'],
      answer: 0,
      feedback: ['', 'It also damages the profession’s reputation, but the direct breach is disclosing confidential information.', 'The tester may be competent; the problem is honesty.', 'Who owns the stick does not matter: the data was confidential.'],
      explanation: 'Duty to relevant authority includes not disclosing confidential information for personal gain. It is also likely to break data protection law.'
    },
    {
      id: 'u3t9-911-q5', spec: '9.1.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A company wants to know whether staff are installing unlicensed software on their laptops. Which monitoring method should it use?',
      options: ['Application monitoring', 'Network traffic analysis', 'Email monitoring', 'Web usage monitoring'],
      answer: 0,
      feedback: ['', 'Network traffic analysis looks at packets and bandwidth.', 'Email monitoring looks for leaks, phishing and malware in messages.', 'Web usage monitoring tracks sites visited and downloads.'],
      explanation: 'Application monitoring checks software licences and unauthorised installs.'
    },
    {
      id: 'u3t9-911-q6', spec: '9.1.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'Staff at a software house will see patients’ records while testing a clinic’s new system. What should the company put in their contracts?',
      options: ['A non-disclosure agreement', 'A version control policy', 'A user manual', 'A project schedule'],
      answer: 0,
      feedback: ['', 'Version control manages code, not confidentiality.', 'A user manual explains how to use the system.', 'A schedule plans time, not behaviour.'],
      explanation: 'At design and testing, staff see confidential information. A non-disclosure agreement in the contract protects it.'
    },
    {
      id: 'u3t9-911-q7', spec: '9.1.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'During analysis, a developer interviews members of the public about a new library app and is rude to them. Which standard applies at this stage?',
      options: ['Act with due regard when dealing with external stakeholders and the public', 'Do not disclose confidential information', 'Check software licences', 'Roll back to an earlier version'],
      answer: 0,
      feedback: ['', 'Confidentiality is tied mainly to design and testing.', 'That is application monitoring, not a standard of behaviour.', 'That is version management, not conduct.'],
      explanation: 'Analysis involves a lot of contact with stakeholders and the public, so employees must act with due regard.'
    },
    {
      id: 'u3t9-911-q8', spec: '9.1.1', lesson: 1, type: 'input', skill: 'recall',
      question: 'Which monitoring method checks data packets and bandwidth use to spot unusual activity? (three words)',
      accept: ['network traffic analysis', 'network traffic analyser', 'traffic analysis'],
      explanation: 'Network traffic analysis monitors packets and bandwidth on the network.'
    },
    {
      id: 'u3t9-911-q9', spec: '9.1.1', lesson: 1, type: 'mcq', skill: 'technique',
      question: 'A question asks how a code of conduct promotes professional behaviour at the <strong>design and testing</strong> stages. Which point earns credit?',
      options: [
        'Staff see the client’s confidential information, so the code requires them not to disclose it, often backed by a non-disclosure agreement.',
        'Public interest.',
        'The code makes the programmers write better code.',
        'Staff should be nice to people.'
      ],
      answer: 0,
      feedback: ['', 'A principle’s name alone, with no standard and no link to the stage, earns little.', 'Too vague – it names no standard.', 'Too vague – name the standard and why it matters at this stage.'],
      explanation: 'Credit comes from describing the standard and linking it to the stage: confidentiality at design and testing.'
    },
    {
      id: 'u3t9-911-q10', spec: '9.1.1', lesson: 1, type: 'mcq', skill: 'technique',
      question: 'Your answer puts “reject bribery” under duty to relevant authority, but the mark scheme lists it under professional competence and integrity. What happens?',
      options: ['You still get the credit, because marks are given for the standard, not the heading', 'You get no mark, because the heading is wrong', 'You lose a mark from elsewhere', 'You must name all four principles to get any mark'],
      answer: 0,
      feedback: ['', 'Mark schemes file some standards under different principles, so the standard is what counts.', 'There is no penalty for the heading.', 'No – each valid standard earns its own credit.'],
      explanation: 'Credit the standard, not the heading: describe the behaviour clearly and it earns the mark.'
    }
  ],

  /* ============================================================= EXAM-STYLE */
  exam: [
    {
      id: 'u3t9-911-e1', spec: '9.1.1', lesson: 1, marks: 4,
      question: 'Explain what is meant by a code of conduct, and what may happen to an employee who breaks one.',
      markPoints: [
        'A formal written document…',
        '…setting out the acceptable workplace and ethical standards employees must abide by.',
        'Employees agree to it, usually by signing their contract of employment (or as a condition of joining a professional body such as the BCS).',
        'Breaking it can lead to disciplinary proceedings, usually set out in the code.',
        'Action can be taken for breach of contract.'
      ],
      technique: 'Two marks for the definition, two for the consequences – and say why it is enforceable (they agreed to it).'
    },
    {
      id: 'u3t9-911-e2', spec: '9.1.1', lesson: 1, marks: 6,
      context: 'A software company is developing a booking system for a chain of dental practices, which hold sensitive patient data.',
      question: 'Discuss how a code of conduct could promote professional behaviour by the company’s staff during the development of the system.',
      markPoints: [
        'Analysis: staff deal with the practices’ staff and patients, so must act with due regard for external stakeholders and the public.',
        'Analysis and design: only take on work they are competent to do and do not overpromise what the system can do.',
        'Design and testing: staff see confidential patient data, so must not disclose it…',
        '…backed by a non-disclosure agreement in the employment contract.',
        'Public interest: due regard for privacy and security of patient data / no discrimination.',
        'Legal compliance: follow the Data Protection Act / GDPR and the Computer Misuse Act; only access data they are authorised to use.',
        'Compliance can be monitored, e.g. email monitoring for data leaks, application monitoring for unlicensed software.',
        'Breaches lead to disciplinary action / breach of contract, which deters unprofessional behaviour.'
      ],
      technique: 'Tie each standard to a stage of development and to the dental scenario. Six different points beat three explained twice.'
    }
  ],

  /* ================================================================= TRACING */
  traces: [
    {
      id: 'u3t9-911-t1', spec: '9.1.1', lesson: 1,
      title: 'Which monitoring method spots it?',
      intro: '<p>A company monitors its staff’s use of IT to check they follow its code of conduct. For each incident, name the monitoring method that would detect it: <strong>network</strong> (network traffic analysis), <strong>email</strong>, <strong>web</strong> (web usage monitoring) or <strong>application</strong>.</p>',
      code: '1. A large, unusual spike in data being sent out from one computer at 3am\n2. A message to an outside address with the client database attached\n3. An employee downloading films from a file-sharing site\n4. A copy of a paid design package installed without a licence\n5. A phishing message arriving in a manager\'s inbox',
      columns: ['Incident', 'Monitoring method'],
      rows: [
        ['1', 'network'],
        ['2', 'email'],
        ['3', 'web'],
        ['4', 'application'],
        ['5', 'email']
      ],
      given: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0]],
      explanation: 'Network traffic analysis looks at packets and bandwidth (the spike). Email monitoring finds data leaks and phishing. Web usage monitoring tracks sites and downloads. Application monitoring checks licences and unauthorised installs.'
    }
  ]
});
