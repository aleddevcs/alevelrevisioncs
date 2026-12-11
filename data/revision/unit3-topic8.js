/*
 * Revision: Unit 3, Topic 8 – Program construction.
 * Written only from the Topic 8 lesson resources (resources/unit3/topic8/lesson1): the slides,
 * Teams post and Forms quiz. Items are in specification order; every item has `spec` and `lesson`.
 * Exam-style questions are original practice questions, not past-paper questions. All companies
 * and programs in the questions are fictional.
 */
RS.content.registerTopic({
  id: 'u3-t8',
  unit: 3,
  topic: 8,
  title: 'Program construction',
  icon: 'code',
  colour: 'indigo',
  summary: 'What a translator does; compilers, interpreters and assemblers – their purpose, examples, benefits and drawbacks, and how they differ; the stages of compilation; translation errors and execution errors.',
  keywords: ['translator', 'source code', 'machine code', 'executable', 'object code', 'compiler', 'interpreter', 'assembler', 'assembly language', 'mnemonic', 'one-to-one', 'byte code', 'Java Virtual Machine', 'JVM', 'portability', 'intellectual property', 'linker', 'loader', 'emulator', 'lexical analysis', 'token', 'symbol table', 'syntax analysis', 'parsing', 'semantic analysis', 'code generation', 'optimisation', 'translation error', 'execution error', 'runtime error', 'syntax error', 'logical error', 'linking error', 'divide by zero'],
  specRefs: [
    'Lesson 1 – 8.1.1 the function of translators; 8.1.2 compilers, interpreters and assemblers, and the stages of compilation; 8.1.3 translation and execution errors'
  ],

  /* =================================================================== NOTES */
  notes: [
    /* ---------- 8.1.1 ---------- */
    {
      spec: '8.1.1', lesson: 1,
      heading: 'What a translator does',
      points: [
        'A <strong>translator</strong> is software that converts one type of programming language into another.',
        'Usually it converts the <strong>source code</strong> written by the programmer into <strong>machine code</strong> (executable code) that the processor can run. That is its purpose: to make a source program executable.',
        'The processor can only run machine code, so a program written in a high-level or assembly language must be translated before (or while) it runs.',
        'There are three kinds of translator: the <strong>compiler</strong>, the <strong>interpreter</strong> and the <strong>assembler</strong>.'
      ]
    },
    /* ---------- 8.1.2 ---------- */
    {
      spec: '8.1.2', lesson: 1,
      heading: 'Compilers',
      points: [
        'A compiler translates the <strong>whole</strong> high-level program first, producing <strong>one executable file</strong>. The executable then runs many times with no recompiling.',
        '<strong>Benefits:</strong> the code can be well optimised by the compiler; the source is hidden in the machine code, so <strong>intellectual property is protected</strong>; it runs quickly because there is no translation at run time.',
        '<strong>Drawbacks:</strong> errors are only reported once the whole program has been compiled (and there may be many at once); any change means <strong>recompiling the whole program</strong>; the executable is <strong>specific to one platform</strong> (an EXE file for Windows, a Mach-O file for Mac OS).',
        'Examples: C++ and VB.Net produce one executable for one platform. <strong>Java</strong> is the exception: it is compiled to <strong>byte code</strong>, which runs on any platform that has a <strong>Java Virtual Machine</strong> installed.'
      ]
    },
    {
      spec: '8.1.2', lesson: 1,
      heading: 'Interpreters',
      points: [
        'An interpreter takes one line, translates it, runs it, then moves to the next line. <strong>No executable file is produced.</strong>',
        '<strong>Benefits:</strong> an error is reported as soon as it is met, at that line, so it is easier to debug – you can see what and where the error is; the same source code runs on many platforms, as long as each has an interpreter (it is <strong>portable</strong>); downloaded code can be checked before it is interpreted.',
        '<strong>Drawbacks:</strong> an interpreter must be installed, and it takes up memory; it is slower, because it translates line by line at run time; the source code is needed every time the program runs, so intellectual property is harder to protect.',
        'Examples: Python; JavaScript in a web browser.'
      ]
    },
    {
      spec: '8.1.2', lesson: 1,
      heading: 'Assemblers',
      points: [
        'An assembler translates <strong>low-level assembly language</strong> (mnemonics) into machine code, to program the CPU directly.',
        'Each assembly language instruction has a <strong>one-to-one</strong> relationship with a machine code instruction. One line of high-level code, translated by a compiler, becomes <strong>many</strong> machine code instructions.',
        'The one-to-one relationship gives the programmer <strong>greater control over memory</strong>.',
        'Writing raw binary machine code by hand is slow and error-prone – that is why assembly language and an assembler are used instead.'
      ]
    },
    {
      spec: '8.1.2', lesson: 1,
      heading: 'Comparing the three translators',
      html: '<table><thead><tr><th scope="col"></th><th scope="col">Compiler</th><th scope="col">Interpreter</th><th scope="col">Assembler</th></tr></thead><tbody>' +
        '<tr><th scope="row">Source language</th><td>High-level</td><td>High-level</td><td>Assembly (low-level)</td></tr>' +
        '<tr><th scope="row">Translates</th><td>Whole program, before it runs</td><td>One line at a time, as it runs</td><td>One instruction to one machine instruction</td></tr>' +
        '<tr><th scope="row">Executable file?</th><td>Yes, one file</td><td>No</td><td>Machine code produced</td></tr>' +
        '<tr><th scope="row">Portability</th><td>Targeted at one platform</td><td>Runs wherever an interpreter is installed</td><td>Programs one type of CPU directly</td></tr>' +
        '<tr><th scope="row">Speed</th><td>Fast to run, well optimised</td><td>Slower: translates at run time</td><td>Fast, more control of memory</td></tr>' +
        '</tbody></table>',
      points: [
        'In a long answer, give each translator <strong>what it does</strong>, a <strong>benefit</strong>, a <strong>drawback</strong> and an <strong>example</strong>, then say how they differ.'
      ]
    },
    {
      spec: '8.1.2', lesson: 1,
      heading: 'Linker, loader and emulator',
      points: [
        'A <strong>linker</strong> allows previously compiled code, from software libraries, to be linked together.',
        'A <strong>loader</strong> loads previously compiled code into memory.',
        'An <strong>emulator</strong> provides an environment to run the code or app when a physical device is not available.',
        'These were taught alongside the translators; none of them is itself a translator.'
      ]
    },
    {
      spec: '8.1.2', lesson: 1,
      heading: 'The stages of compilation',
      points: [
        '<strong>Lexical analysis</strong> – comments and unneeded spaces are removed; keywords, constants and identifiers are replaced by <strong>tokens</strong>; the <strong>symbol table</strong> is created, holding the addresses of variables, labels and subroutines.',
        '<strong>Syntax analysis</strong> – the tokens are checked against the spelling and grammar expected by the language, by <strong>parsing</strong>, using the standard language definitions. Syntax errors produce error messages.',
        '<strong>Semantic analysis</strong> – the meaning is checked: variables are properly declared and used, they are of the correct data type (e.g. no real value assigned to an integer) and operations are legal for the variable type.',
        '<strong>Code generation</strong> – separate <strong>object code</strong> is produced. This is what interpreters do not do.',
        '<strong>Code optimisation</strong> – the code is made faster and tidier; optimisation can happen throughout.'
      ]
    },
    /* ---------- 8.1.3 ---------- */
    {
      spec: '8.1.3', lesson: 1,
      heading: 'Translation errors',
      points: [
        'A translation error is found <strong>when the code is translated</strong>; the program cannot run until it is fixed.',
        '<strong>Syntax errors</strong> – the code breaks the grammar of the language: a missing bracket, a spelling mistake in a command word, wrong punctuation, a missing keyword.',
        '<strong>Semantic errors</strong> – an undeclared variable, or the wrong data type.',
        '<strong>Linking errors</strong> (taught in class) – a library routine is called but its library cannot be linked in, so the program cannot be built.'
      ]
    },
    {
      spec: '8.1.3', lesson: 1,
      heading: 'Execution errors',
      points: [
        'An execution (runtime) error happens when the program <strong>translates and starts</strong>, then crashes or misbehaves while it is running.',
        'Examples: <strong>divide by zero</strong>; a missing file; an array index out of bounds.',
        '<strong>Logical errors</strong> – a wrong operator gives a wrong result; an infinite loop. The program runs, but does not do what was intended.',
        'With an interpreter, a syntax error only shows when that line is reached, after the earlier lines have already run.',
        'Exam-safe pair: a <strong>syntax error</strong> stops translation; a <strong>runtime or logical error</strong> is only found while the program is running. Name the error clearly and give an example of each.'
      ]
    }
  ],

  /* ========================================================== MISCONCEPTIONS */
  misconceptions: [
    { spec: '8.1.1', lesson: 1, wrong: 'A translator finds and fixes the mistakes in a program.', right: 'A translator converts source code into machine code. It reports some errors, but it does not correct them, and it cannot find faults in the logic.' },
    { spec: '8.1.2', lesson: 1, wrong: 'An interpreter produces an executable file, just more slowly than a compiler.', right: 'An interpreter produces no executable file at all. It translates and runs one line at a time, so the source code is needed every time.' },
    { spec: '8.1.2', lesson: 1, wrong: 'A compiled EXE file will run on any computer.', right: 'A compiled executable is targeted at one platform. To run on another, the source must be recompiled for that platform (Java byte code with a JVM is the exception).' },
    { spec: '8.1.2', lesson: 1, wrong: 'One line of high-level code becomes one machine code instruction.', right: 'That one-to-one relationship is true only of assembly language. One high-level line becomes many machine code instructions.' },
    { spec: '8.1.3', lesson: 1, wrong: 'A logical error is found by the compiler.', right: 'A logical error follows all the rules of the language, so it translates. It is only found when the program runs and gives the wrong result.' }
  ],

  /* ===================================================== EXAM TECHNIQUE (from the lessons) */
  examTips: [
    { spec: '8.1.1', lesson: 1, text: 'For “the purpose of translation”, one clear sentence earns the mark: it converts source code into machine (executable) code that the processor can run.' },
    { spec: '8.1.2', lesson: 1, text: 'For a long answer on translators: for each one say what it does, a benefit, a drawback and an example – then distinguish between them. Finish each benefit or drawback with its explanation.' },
    { spec: '8.1.2', lesson: 1, text: 'Stages of compilation: address lexical, syntax and semantic analysis. Leaving one out caps you below full marks.' },
    { spec: '8.1.3', lesson: 1, text: 'Marks go to the point, not the heading. Name the error, then give a concrete example: “a syntax error, e.g. a missing closing bracket, stops translation”; “a runtime error, e.g. dividing by zero, is only found while running”.' }
  ],

  /* ============================================================== FLASHCARDS */
  flashcards: [
    /* 8.1.1 */
    { id: 'u3t8-811-fc1', spec: '8.1.1', lesson: 1, front: 'What is a translator?', back: 'Software that converts one type of programming language into another – usually source code into machine (executable) code the processor can run.' },
    { id: 'u3t8-811-fc2', spec: '8.1.1', lesson: 1, front: 'Source code vs machine code?', back: 'Source code is written by the programmer. Machine code is the executable code the processor runs.' },
    /* 8.1.2 */
    { id: 'u3t8-812-fc1', spec: '8.1.2', lesson: 1, front: 'Compiler?', back: 'Translates the whole high-level program before it runs, producing one executable file that can run many times with no recompiling.' },
    { id: 'u3t8-812-fc2', spec: '8.1.2', lesson: 1, front: 'Two benefits of a compiler?', back: 'Well-optimised, fast code with no translation at run time; source hidden, so intellectual property is protected.' },
    { id: 'u3t8-812-fc3', spec: '8.1.2', lesson: 1, front: 'Two drawbacks of a compiler?', back: 'Any change means recompiling the whole program; the executable only runs on one platform. Errors only reported after the whole program is compiled.' },
    { id: 'u3t8-812-fc4', spec: '8.1.2', lesson: 1, front: 'Interpreter?', back: 'Takes one line, translates it, runs it, then the next line. No executable file is produced.' },
    { id: 'u3t8-812-fc5', spec: '8.1.2', lesson: 1, front: 'Benefits and drawbacks of an interpreter?', back: 'Benefits: errors reported at the line, easier to debug; portable. Drawbacks: slower; interpreter must be installed and uses memory; source needed, so IP harder to protect.' },
    { id: 'u3t8-812-fc6', spec: '8.1.2', lesson: 1, front: 'Assembler?', back: 'Translates low-level assembly language (mnemonics) into machine code. One assembly instruction = one machine code instruction; greater control over memory.' },
    { id: 'u3t8-812-fc7', spec: '8.1.2', lesson: 1, front: 'Why is Java an exception among compiled languages?', back: 'It is compiled to byte code, which runs on any platform with a Java Virtual Machine installed.' },
    { id: 'u3t8-812-fc8', spec: '8.1.2', lesson: 1, front: 'Linker, loader, emulator?', back: 'Linker: links previously compiled library code together. Loader: loads compiled code into memory. Emulator: an environment to run an app when the physical device is not available.' },
    { id: 'u3t8-812-fc9', spec: '8.1.2', lesson: 1, front: 'The five stages of compilation, in order?', back: 'Lexical analysis, syntax analysis, semantic analysis, code generation, code optimisation.' },
    { id: 'u3t8-812-fc10', spec: '8.1.2', lesson: 1, front: 'Lexical analysis?', back: 'Comments and spaces removed; keywords, constants and identifiers replaced by tokens; symbol table created.' },
    { id: 'u3t8-812-fc11', spec: '8.1.2', lesson: 1, front: 'Syntax analysis?', back: 'Tokens parsed to check they match the spelling and grammar of the language; syntax errors produce error messages.' },
    { id: 'u3t8-812-fc12', spec: '8.1.2', lesson: 1, front: 'Semantic analysis?', back: 'Checks variables are declared, are the correct data type and are used in legal operations.' },
    /* 8.1.3 */
    { id: 'u3t8-813-fc1', spec: '8.1.3', lesson: 1, front: 'Translation error?', back: 'Found when the code is translated; the program cannot run until fixed. E.g. a missing bracket (syntax), an undeclared variable (semantic).' },
    { id: 'u3t8-813-fc2', spec: '8.1.3', lesson: 1, front: 'Execution error?', back: 'The program translates and starts, then crashes or misbehaves while running. E.g. divide by zero, a missing file, an array index out of bounds.' },
    { id: 'u3t8-813-fc3', spec: '8.1.3', lesson: 1, front: 'Logical error?', back: 'The program runs but gives the wrong result, e.g. a wrong operator or an infinite loop. Not found during translation.' }
  ],

  /* ============================================================== QUESTIONS */
  questions: [
    /* ---------- 8.1.1 ---------- */
    {
      id: 'u3t8-811-q1', spec: '8.1.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'What is the purpose of a translator?',
      options: ['To convert source code into machine code that the processor can run', 'To correct the logical mistakes in a program', 'To store a program in memory ready to run', 'To let a program run on hardware that is not available'],
      answer: 0,
      feedback: ['', 'A translator does not correct logic.', 'That is the job of a loader.', 'That is the job of an emulator.'],
      explanation: 'A translator converts one type of programming language into another – usually source code into machine (executable) code.'
    },
    {
      id: 'u3t8-811-q2', spec: '8.1.1', lesson: 1, type: 'input', skill: 'recall',
      question: 'Complete the sentence: a translator usually converts the programmer’s source code into ________ code.',
      accept: ['machine', 'machine code', 'executable', 'executable code', 'object', 'object code'],
      explanation: 'Machine (executable) code is the only code the processor can run.'
    },
    {
      id: 'u3t8-811-q3', spec: '8.1.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A student writes a game in a high-level language and double-clicks the source file, but the processor cannot run it as it is. Why not?',
      options: ['The processor can only run machine code, so the source must be translated first', 'High-level languages can only run in a web browser', 'Source code must be stored on a server to run', 'The game needs an emulator before any code can run'],
      answer: 0,
      feedback: ['', 'Many high-level programs run outside browsers.', 'Where it is stored is not the issue.', 'An emulator is only needed when a physical device is not available.'],
      explanation: 'Translation turns the source program into something executable – machine code.'
    },
    /* ---------- 8.1.2 ---------- */
    {
      id: 'u3t8-812-q1', spec: '8.1.2', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Which translator produces no executable file?',
      options: ['Interpreter', 'Compiler', 'Assembler', 'All three produce an executable file'],
      answer: 0,
      feedback: ['', 'A compiler produces one executable file.', 'An assembler produces machine code.', 'An interpreter translates and runs one line at a time instead.'],
      explanation: 'An interpreter translates and runs each line in turn, so the source code (and the interpreter) are needed every time the program runs.'
    },
    {
      id: 'u3t8-812-q2', spec: '8.1.2', lesson: 1, type: 'mcq', skill: 'application',
      question: 'Larchfield Software sells a route-planning program and does not want customers to read its code. It also wants the program to run as fast as possible. Which translator should it use?',
      options: ['A compiler', 'An interpreter', 'A loader', 'An emulator'],
      answer: 0,
      feedback: ['', 'An interpreter needs the source to run, so the code would be exposed, and it is slower.', 'A loader is not a translator.', 'An emulator is not a translator.'],
      explanation: 'Compiled code is well optimised and needs no translation at run time, and the source is hidden in the machine code, protecting intellectual property.'
    },
    {
      id: 'u3t8-812-q3', spec: '8.1.2', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A teacher wants pupils to find bugs quickly in short practice programs, seeing exactly which line went wrong. Which translator suits this best?',
      options: ['An interpreter', 'A compiler', 'An assembler', 'A linker'],
      answer: 0,
      feedback: ['', 'A compiler reports errors only after the whole program is compiled, sometimes many at once.', 'Assemblers translate low-level code.', 'A linker joins library code; it is not a translator.'],
      explanation: 'An interpreter stops at the line it is translating and reports the error there, so it is easy to see what and where the error is.'
    },
    {
      id: 'u3t8-812-q4', spec: '8.1.2', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Which statement about assemblers is correct?',
      options: ['Each assembly instruction translates to one machine code instruction', 'Each assembly instruction translates to many machine code instructions', 'An assembler translates high-level code line by line', 'An assembler makes code run on any processor'],
      answer: 0,
      feedback: ['', 'That describes a high-level line being compiled.', 'That describes an interpreter.', 'Assembly language is tied to one type of processor.'],
      explanation: 'Assembly is one-to-one with machine code, which gives greater control over memory.'
    },
    {
      id: 'u3t8-812-q5', spec: '8.1.2', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A program compiled into an EXE file for Windows is needed on a Mac. What must the developer do?',
      options: ['Recompile the source code for the Mac platform', 'Copy the EXE file to the Mac', 'Run the EXE file through an assembler', 'Nothing – compiled code runs on every platform'],
      answer: 0,
      feedback: ['', 'An EXE file is targeted at Windows.', 'An assembler translates assembly language, not executables.', 'Compiled executables are specific to one platform.'],
      explanation: 'A compiled executable is specific to one platform, so a new executable (a Mach-O file for Mac OS) must be compiled from the source.'
    },
    {
      id: 'u3t8-812-q6', spec: '8.1.2', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'How can a compiled Java program run on many different platforms?',
      options: ['It is compiled to byte code, which runs on any platform with a Java Virtual Machine', 'The compiler makes a separate EXE file for every platform', 'It is never compiled, only interpreted', 'Its source code is sent to each user'],
      answer: 0,
      feedback: ['', 'The same byte code is used on every platform.', 'Java is compiled to byte code first.', 'Java is distributed as byte code.'],
      explanation: 'Java executes within its own virtual machine, so the byte code is cross-platform wherever a JVM is installed.'
    },
    {
      id: 'u3t8-812-q7', spec: '8.1.2', lesson: 1, type: 'mcq', skill: 'technique',
      question: 'A question asks for a drawback of a compiler. Which answer would earn the mark?',
      options: ['If any line changes, the whole program must be recompiled to make a new executable', 'It is bad because it is slow', 'It is harder', 'It uses a compiler'],
      answer: 0,
      feedback: ['', 'Compiled code is fast to run, and “bad” is not a point.', 'Too vague – harder than what, and why?', 'This says nothing.'],
      explanation: 'Give a specific point and finish it with its explanation: a change means recompiling the whole program.'
    },
    {
      id: 'u3t8-812-q8', spec: '8.1.2', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'At which stage of compilation is the symbol table created?',
      options: ['Lexical analysis', 'Syntax analysis', 'Semantic analysis', 'Code generation'],
      answer: 0,
      feedback: ['', 'Syntax analysis parses the tokens against the grammar.', 'Semantic analysis checks declarations and data types.', 'Code generation produces object code.'],
      explanation: 'Lexical analysis removes comments and spaces, turns keywords, constants and identifiers into tokens and creates the symbol table.'
    },
    {
      id: 'u3t8-812-q9', spec: '8.1.2', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A line reads <code>IF score &gt; 10 OUTPUT "Win"</code> – the keyword THEN is missing. Which stage of compilation reports this?',
      options: ['Syntax analysis', 'Lexical analysis', 'Semantic analysis', 'Code optimisation'],
      answer: 0,
      feedback: ['', 'Lexical analysis only makes tokens and removes comments and spaces.', 'The meaning is checked after the grammar.', 'Optimisation improves code that is already correct.'],
      explanation: 'Syntax analysis parses the tokens against the grammar of the language; a missing keyword breaks the grammar.'
    },
    {
      id: 'u3t8-812-q10', spec: '8.1.2', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A variable <code>total</code> is used in a calculation but was never declared. Which stage of compilation catches this?',
      options: ['Semantic analysis', 'Syntax analysis', 'Lexical analysis', 'Code generation'],
      answer: 0,
      feedback: ['', 'The line follows the grammar of the language.', 'Lexical analysis does not check declarations.', 'Code generation only runs once the checks have passed.'],
      explanation: 'Semantic analysis checks that variables are properly declared, of the correct data type and used in legal operations.'
    },
    {
      id: 'u3t8-812-q11', spec: '8.1.2', lesson: 1, type: 'input', skill: 'recall',
      question: 'Which stage of compilation produces separate object code – the stage an interpreter does not carry out?',
      accept: ['code generation', 'generation', 'code gen'],
      explanation: 'Code generation produces the object code once lexical, syntax and semantic analysis have passed.'
    },
    {
      id: 'u3t8-812-q12', spec: '8.1.2', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Which piece of software links previously compiled code from software libraries together?',
      options: ['Linker', 'Loader', 'Emulator', 'Interpreter'],
      answer: 0,
      feedback: ['', 'A loader loads compiled code into memory.', 'An emulator provides an environment when a physical device is not available.', 'An interpreter translates source code line by line.'],
      explanation: 'A linker allows previously compiled code, from software libraries, to be linked together.'
    },
    /* ---------- 8.1.3 ---------- */
    {
      id: 'u3t8-813-q1', spec: '8.1.3', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Which of these is an execution error?',
      options: ['Trying to read a file that does not exist while the program is running', 'A misspelt command word', 'A missing closing bracket', 'Using a variable that was never declared'],
      answer: 0,
      feedback: ['', 'A misspelt command is a syntax error, found during translation.', 'A missing bracket is a syntax error.', 'An undeclared variable is found by semantic analysis during translation.'],
      explanation: 'The program translates and starts, then fails while running when the file cannot be found.'
    },
    {
      id: 'u3t8-813-q2', spec: '8.1.3', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A program to work out an average uses <code>average = total * count</code> instead of <code>total / count</code>. It translates and runs. What kind of error is this?',
      options: ['A logical error, found only while the program is running', 'A syntax error, found during translation', 'A linking error', 'A semantic error, found during translation'],
      answer: 0,
      feedback: ['', 'The line follows the grammar of the language, so it translates.', 'No library is involved.', 'The variables are declared and the types are legal.'],
      explanation: 'A wrong operator gives a wrong result. The program runs, so it is an execution (logical) error.'
    },
    {
      id: 'u3t8-813-q3', spec: '8.1.3', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A loop reads <code>WHILE n &gt; 0</code> but nothing inside the loop ever changes <code>n</code>. When is the problem found?',
      options: ['While the program is running – it is an infinite loop', 'During lexical analysis', 'During syntax analysis', 'During semantic analysis'],
      answer: 0,
      feedback: ['', 'Lexical analysis only makes tokens.', 'The code follows the grammar.', 'The variable is declared and used legally.'],
      explanation: 'An infinite loop is a logical error: the code translates, but the program never finishes.'
    },
    {
      id: 'u3t8-813-q4', spec: '8.1.3', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A program is translated by an interpreter. Line 40 has a missing bracket. What happens?',
      options: ['Lines 1 to 39 run, then the error is reported when line 40 is reached', 'Nothing runs, and the error is reported before line 1', 'The program runs to the end and then reports the error', 'The interpreter fixes the bracket and carries on'],
      answer: 0,
      feedback: ['', 'That is what a compiler would do.', 'The interpreter stops at the line it cannot translate.', 'A translator reports errors; it does not fix them.'],
      explanation: 'With an interpreter, a syntax error only shows when that line is reached, after the earlier lines have already run.'
    },
    {
      id: 'u3t8-813-q5', spec: '8.1.3', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A program calls a routine from a graphics library, but the library cannot be found when the program is built. What kind of error is this?',
      options: ['A linking error, found before the program runs', 'A runtime error, found while the program runs', 'A logical error', 'A syntax error'],
      answer: 0,
      feedback: ['', 'The program is never built, so it never runs.', 'A logical error lets the program run with wrong results.', 'The grammar of the code is fine.'],
      explanation: 'A linker links previously compiled library code together; if a routine cannot be linked in, the build fails before the program runs.'
    },
    {
      id: 'u3t8-813-q6', spec: '8.1.3', lesson: 1, type: 'mcq', skill: 'technique',
      question: 'A question asks you to describe, with an example, an error that would <strong>not</strong> be found during translation. Which answer is best?',
      options: ['A runtime error, such as dividing by zero when the user enters 0 as the number of people', 'A syntax error, such as a missing bracket', 'An error that makes the program not work', 'A logical error'],
      answer: 0,
      feedback: ['', 'A syntax error is found during translation.', 'Too vague – it names no error and gives no example.', 'Correct type, but no example, so it loses the example mark.'],
      explanation: 'Name the error clearly and give a concrete example – marks go to the point, not the heading.'
    }
  ],

  /* ============================================================ EXAM-STYLE */
  exam: [
    {
      id: 'u3t8-811-e1', spec: '8.1.1', lesson: 1, marks: 1,
      question: 'A program is written in a high-level language. State why it must be translated before the processor can run it.',
      markPoints: [
        'The processor can only run machine code, so the source code must be converted into machine (executable) code.'
      ],
      technique: 'One mark: one clear sentence using the words “source code” and “machine code”.'
    },
    {
      id: 'u3t8-812-e1', spec: '8.1.2', lesson: 1, marks: 6,
      question: 'Brackenridge Studios is deciding how to translate a new photo-editing app. Compare the use of a compiler and an interpreter for this app.',
      markPoints: [
        'Compiler: translates the whole program before it runs, producing one executable file.',
        'Compiler benefit: well optimised and fast to run, as no translation is needed at run time.',
        'Compiler benefit: source hidden in the machine code, so intellectual property is protected.',
        'Compiler drawback: any change means recompiling the whole program / executable targeted at one platform.',
        'Interpreter: translates and runs one line at a time; no executable file is produced.',
        'Interpreter benefit: errors reported at the line, so easier to debug / same source portable to any platform with an interpreter.',
        'Interpreter drawback: slower, as it translates at run time / interpreter must be installed and uses memory / source needed, so IP harder to protect.',
        'Conclusion: a compiler suits a commercial app that must be fast and keep its code private.'
      ],
      technique: 'Compare both sides: what each does, a benefit and a drawback, each finished with its explanation. Link back to the app.'
    },
    {
      id: 'u3t8-812-e2', spec: '8.1.2', lesson: 1, marks: 3,
      question: 'Describe the purpose of an assembler and explain why a programmer might use assembly language rather than writing machine code directly.',
      markPoints: [
        'An assembler translates low-level assembly language (mnemonics) into machine code.',
        'Each assembly instruction translates to one machine code instruction (one-to-one), giving greater control over memory.',
        'Writing binary machine code by hand is slow and error-prone; mnemonics are easier to read and write.'
      ],
      technique: 'Purpose first, then the reason. “One-to-one” is the key phrase that separates assemblers from compilers.'
    },
    {
      id: 'u3t8-812-e3', spec: '8.1.2', lesson: 1, marks: 6,
      question: 'Describe what happens during the lexical analysis, syntax analysis and semantic analysis stages of compilation.',
      markPoints: [
        'Lexical: comments and unneeded spaces are removed.',
        'Lexical: keywords, constants and identifiers are replaced by tokens; the symbol table is created (addresses of variables, labels and subroutines).',
        'Syntax: the tokens are parsed to check they match the spelling and grammar of the language, using the language definition.',
        'Syntax: syntax errors produce error messages.',
        'Semantic: checks that variables are properly declared and used.',
        'Semantic: checks data types are correct (e.g. no real value assigned to an integer) and operations are legal for the variable type.'
      ],
      technique: 'Address all three stages – about two points each. Missing one stage caps the mark.'
    },
    {
      id: 'u3t8-813-e1', spec: '8.1.3', lesson: 1, marks: 4,
      question: 'A ticket-booking program is being developed. Describe, giving an example of each, one error that would prevent the program being translated and one error that would only be discovered when the program is in use.',
      markPoints: [
        'Translation error named, e.g. a syntax error.',
        'Example, e.g. a missing closing bracket / a misspelt keyword in the booking routine.',
        'Error not found during translation named, e.g. a runtime (execution) or logical error.',
        'Example, e.g. dividing the total price by zero seats / using the wrong operator so the price is wrong / an infinite loop.'
      ],
      technique: 'Four marks: name and example, twice. Make each example concrete – a bracket, a divide by zero.'
    }
  ],

  /* ================================================================ TRACING */
  traces: [
    {
      id: 'u3t8-812-t1', spec: '8.1.2', lesson: 1,
      title: 'Which stage of compilation catches it?',
      intro: '<p>Each line below has one problem, or does one job. For each, write the stage of compilation that deals with it: <strong>lexical</strong>, <strong>syntax</strong> or <strong>semantic</strong>.</p>',
      code: 'A  // work out the discount   (a comment to be removed)\nB  total = (price * 2         (closing bracket missing)\nC  DECLARE count : INTEGER\n   count = 4.5                (real value into an integer)\nD  OUTPUT nme                 (nme was never declared)\nE  WHILE x < 10 x = x + 1    (keyword missing from the loop)\nF  score, price, 10           (identifiers and constants become tokens)',
      columns: ['Line', 'Stage of compilation'],
      rows: [
        ['A', 'lexical'],
        ['B', 'syntax'],
        ['C', 'semantic'],
        ['D', 'semantic'],
        ['E', 'syntax'],
        ['F', 'lexical']
      ],
      given: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0]],
      explanation: 'Lexical analysis removes comments and makes tokens; syntax analysis checks the grammar (brackets, keywords); semantic analysis checks declarations and data types.'
    },
    {
      id: 'u3t8-813-t1', spec: '8.1.3', lesson: 1,
      title: 'Translation error or execution error?',
      intro: '<p>A quiz program has six faults. For each, decide whether it stops <strong>translation</strong> or is only found during <strong>execution</strong>.</p>',
      code: '1  OUTPUT "Score: " + score   (the closing quotation mark is missing)\n2  percent = correct / asked  (asked is 0 when no questions were set)\n3  READ questions.txt          (the file has been deleted)\n4  PRNT "Well done"            (command word misspelt)\n5  bonus = score - 5           (should have been + 5)\n6  answers[11]                 (the array only has 10 elements)',
      columns: ['Fault', 'Translation or execution'],
      rows: [
        ['1', 'translation'],
        ['2', 'execution'],
        ['3', 'execution'],
        ['4', 'translation'],
        ['5', 'execution'],
        ['6', 'execution']
      ],
      given: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0]],
      explanation: 'Faults 1 and 4 break the grammar of the language (syntax errors), so the code cannot be translated. Faults 2, 3 and 6 crash the running program (divide by zero, missing file, index out of bounds), and fault 5 is a logical error that gives a wrong result.'
    }
  ]
});
