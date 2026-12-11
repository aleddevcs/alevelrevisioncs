/*
 * Revision: Unit 3, Topic 4 – Principles of programming.
 * Written only from the Topic 4 lesson resources (resources/unit3/topic4), Lessons 1–4: the slides,
 * Teams posts, Forms quizzes and (Lesson 4) the BNF reference card. Items are in specification order; every item has `spec` and `lesson`.
 * Exam-style questions are original practice questions, not past-paper questions.
 */
RS.content.registerTopic({
  id: 'u3-t4',
  unit: 3,
  topic: 4,
  title: 'Principles of programming',
  icon: 'code',
  colour: 'rose',
  summary: 'Programming paradigms and where each is used; object-oriented programming – class, object, method, encapsulation, inheritance and polymorphism; the need for standardised languages; ambiguity and why code needs an unambiguous syntax; syntax diagrams and Backus-Naur form (BNF).',
  keywords: ['paradigm', 'imperative', 'declarative', 'procedural', 'event-driven', 'object-oriented', 'OOP', 'functional', 'logic', 'mark-up', 'visual', 'scripting', '4GL', 'multi-paradigm', 'side effect', 'mutable state', 'class', 'object', 'method', 'attribute', 'instance', 'instantiation', 'state', 'encapsulation', 'inheritance', 'superclass', 'subclass', 'polymorphism', 'abstraction', 'class diagram', 'standardisation', 'standard', 'portability', 'interoperability', 'standard library', 'ambiguity', 'syntax', 'precedence', 'natural language', 'spoken input', 'BNF', 'Backus-Naur form', 'syntax diagram', 'terminal', 'non-terminal', 'recursion', 'EBNF', 'Null', 'skip path', 'loop back'],
  specRefs: [
    'Lesson 1 – 4.1.1 programming paradigms',
    'Lesson 2 – 4.1.2 object-oriented programming',
    'Lesson 3 – 4.1.3 standardisation of computer languages; 4.1.4 ambiguity and unambiguous syntax',
    'Lesson 4 – 4.1.5 syntax diagrams and Backus-Naur form (not EBNF)'
  ],

  /* =================================================================== NOTES */
  notes: [
    /* ---------- 4.1.1 ---------- */
    {
      spec: '4.1.1', lesson: 1,
      heading: 'What is a programming paradigm?',
      points: [
        'A programming paradigm describes <strong>the different types or approaches in programming languages</strong> that are <strong>needed to solve different problems more effectively</strong>. Learn this wording – it is two marks.',
        '<strong>Imperative</strong> – the programmer says <strong>HOW</strong> to solve the problem, step by step: procedural, event-driven, object-oriented.',
        '<strong>Declarative</strong> – the programmer says <strong>WHAT</strong> the problem is; the language works out how: functional, logic. An older name for declarative is <strong>non-procedural</strong>.',
        'Also examined: mark-up, visual, scripting and 4GL (fourth-generation) languages.'
      ]
    },
    {
      spec: '4.1.1', lesson: 1,
      heading: 'Procedural programming',
      points: [
        '<strong>What it is:</strong> solves a problem in a linear fashion through a sequence of step-by-step instructions, using sequence, selection, iteration and callable procedures and functions. Top-down: programs are divided into subroutines.',
        '<strong>Advantages:</strong> the programmer precisely defines each step; a clear, logical structure that is easy to follow and trace; close control over the hardware; complex tasks broken into smaller subroutines.',
        '<strong>Disadvantages:</strong> data is separate from the code that uses it, so it is harder to protect; large programs become harder to maintain and expand; not well suited to GUIs.',
        '<strong>Used for:</strong> problems that need a linear algorithm solution; command-line interface (CLI) applications. Examples: C, Pascal.'
      ]
    },
    {
      spec: '4.1.1', lesson: 1,
      heading: 'Event-driven programming',
      points: [
        '<strong>What it is:</strong> the flow of the program is decided by events such as clicks and key presses. Listeners are attached to objects (e.g. buttons), which run a subroutine based on the type of event triggered, e.g. a single click.',
        '<strong>Advantages:</strong> suits problems that need heavy user interaction through a graphical interface; supports rapid application development (drag-and-drop GUI design with ready-made controls); code only runs when an event happens, so interfaces are responsive.',
        '<strong>Disadvantages:</strong> the flow of control is hard to follow because the user decides the order of events; it is hard to test every possible sequence of events; not suited to linear processing with no user input.',
        '<strong>Used for:</strong> GUI applications and handling user input; applications that need rapid application development. Example: Visual Basic.'
      ]
    },
    {
      spec: '4.1.1', lesson: 1,
      heading: 'Object-oriented programming (as a paradigm)',
      points: [
        '<strong>What it is:</strong> programs are divided into objects, classes and methods. An object is an instance of a class and combines attributes (data) with methods (behaviour).',
        '<strong>Advantages:</strong> inheritance increases code reuse and reduces duplication; encapsulation hides data, making it more secure; modular, so easier to expand and maintain; multiple developers can work on one project without affecting each other’s code.',
        '<strong>Disadvantages:</strong> needs more design and planning before coding; programs can be larger and run more slowly; overkill for small, simple tasks.',
        '<strong>Used for:</strong> large, complex systems – e.g. a large distributed application built by a large team of developers. Examples: Java, C++.'
      ]
    },
    {
      spec: '4.1.1', lesson: 1,
      heading: 'Functional and logic programming (declarative)',
      html: '<table><thead><tr><th scope="col"></th><th scope="col">Functional</th><th scope="col">Logic</th></tr></thead><tbody>' +
        '<tr><td>What it is</td><td>A series of function definitions evaluated as mathematical expressions. The programmer codes what problem to solve, not how.</td><td>Solves problems using a specific knowledge base of facts and rules. It takes a query and produces a solution from the knowledge base.</td></tr>' +
        '<tr><td>Advantages</td><td>No mutable state, so fewer bugs from values changing unexpectedly; no side effects, so the same input always gives the same output; easier to test and debug.</td><td>Expresses complex relationships; no search algorithm to write – the language works out how to answer; new facts and rules can be added without rewriting the program.</td></tr>' +
        '<tr><td>Disadvantages</td><td>Unfamiliar way of thinking; relies heavily on recursion instead of loops; can use more memory.</td><td>Inefficient for general-purpose or number-heavy processing; only as good as the knowledge base; hard to predict how a query is executed.</td></tr>' +
        '<tr><td>Used for</td><td>Software requiring complex mathematical transformations; research. Example: Haskell.</td><td>Expert systems and artificial intelligence. Examples: PROLOG, Mercury.</td></tr>' +
        '</tbody></table>' +
        '<p><strong>Mutable state:</strong> data that can change after it is created. <strong>Side effect:</strong> a function changing something outside itself, e.g. a global variable or a file.</p>'
    },
    {
      spec: '4.1.1', lesson: 1,
      heading: 'Mark-up, visual and other types',
      points: [
        '<strong>Mark-up:</strong> annotates a document with tags so that structure and presentation are distinguishable from the text. Simple, human-readable and platform-independent, but has no selection or iteration, so it is not a full language. Web pages and data representation: HTML, XML.',
        '<strong>Visual:</strong> programs are created by manipulating program elements graphically rather than textually. Intuitive for beginners and quick to prototype, but slow and cumbersome for large, complex programs. Education and prototyping: Scratch, LabVIEW, Blockly.',
        '<strong>Scripting:</strong> usually interpreted; used to automate tasks and join programs together. Quick to write and change: Python, JavaScript, Bash.',
        '<strong>4GL:</strong> closer to natural language – you state the result you want, often for databases and reports. Very fast development, less control: SQL.',
        '<strong>Multi-paradigm:</strong> a language that supports more than one paradigm – Python (procedural, OOP, functional), C++ (procedural, OOP), VB.NET (event-driven, OOP).'
      ]
    },
    {
      spec: '4.1.1', lesson: 1,
      heading: 'Matching a paradigm to an application',
      html: '<table><thead><tr><th scope="col">Paradigm</th><th scope="col">Best used for</th><th scope="col">Example language</th></tr></thead><tbody>' +
        '<tr><td>Procedural</td><td>Linear algorithm solutions; CLI applications</td><td>C, Pascal</td></tr>' +
        '<tr><td>Event-driven</td><td>GUI applications; heavy user interaction; rapid application development</td><td>Visual Basic</td></tr>' +
        '<tr><td>Object-oriented</td><td>Large distributed systems built by large teams</td><td>Java, C++</td></tr>' +
        '<tr><td>Functional</td><td>Complex mathematical transformations</td><td>Haskell</td></tr>' +
        '<tr><td>Logic</td><td>Expert systems and artificial intelligence</td><td>PROLOG</td></tr>' +
        '<tr><td>Mark-up</td><td>Web pages; data representation</td><td>HTML, XML</td></tr>' +
        '<tr><td>Visual</td><td>Education; quick prototyping</td><td>Scratch</td></tr>' +
        '</tbody></table>' +
        '<p>“Using examples”: name the paradigm, the type of application <em>and</em> a language. Four different paradigms beat two paradigms explained twice.</p>'
    },
    /* ---------- 4.1.2 ---------- */
    {
      spec: '4.1.2', lesson: 2,
      heading: 'Class, object, method and attribute',
      html: '<table><thead><tr><th scope="col">Term</th><th scope="col">Definition</th></tr></thead><tbody>' +
        '<tr><td>Class</td><td>A template or blueprint for a specific object. It defines the object’s variables (attributes / properties) and its behaviour (methods).</td></tr>' +
        '<tr><td>Object</td><td>An instance of a class: an actual thing created using the template. Its attribute values are its <strong>state</strong>.</td></tr>' +
        '<tr><td>Method</td><td>A programmed behaviour or subroutine included in an object of a class: an action the object can perform, or that can be performed on it.</td></tr>' +
        '<tr><td>Attribute</td><td>A variable that belongs to a class or object – the data (also called a property or field).</td></tr>' +
        '</tbody></table>' +
        '<p>Three sentences, three marks: “template”, “instance”, “behaviour”.</p>'
    },
    {
      spec: '4.1.2', lesson: 2,
      heading: 'One class, many objects',
      points: [
        'Many objects can be made from the same class: <code>gwen = Character("Gwen", "knight")</code> and <code>dafydd = Character("Dafydd", "wizard")</code>.',
        'Creating an object from a class is called <strong>instantiation</strong>.',
        'Each object has its own copy of the attributes. <code>gwen.setModel("archer")</code> changes only gwen.',
        'A method acts on the data of the object it is called on – and can only access its own object’s data.'
      ]
    },
    {
      spec: '4.1.2', lesson: 2,
      heading: 'The role of an object-oriented approach',
      points: [
        'A programming paradigm based on objects.',
        'Objects are made up of properties (attributes) and methods.',
        'The properties are data structures; methods are code in the form of procedures – operations or functions applied to the data.',
        'Why use it: inheritance reuses code; encapsulation makes data more secure; modular, so easier to expand and maintain; developers can work on one project without affecting each other’s code. Best for large, complex systems built by a large team.'
      ]
    },
    {
      spec: '4.1.2', lesson: 2,
      heading: 'Encapsulation',
      points: [
        'Bundling the data and the methods that act on it into a single unit (a class), and restricting access to the object’s internal state.',
        'Data is made <strong>private</strong> (e.g. <code>self.__health</code>), so it can only be changed through the object’s own methods, such as <code>setHealth()</code> and <code>getHealth()</code>.',
        'Why it matters: data is more secure because it can’t be changed from anywhere in the program; methods can validate changes (e.g. health must be 0–100); the rest of the program only needs to know the methods, not the internals.',
        'Accessing a private attribute from outside the class, e.g. <code>print(hero.__health)</code>, causes an error.'
      ]
    },
    {
      spec: '4.1.2', lesson: 2,
      heading: 'Inheritance, polymorphism and abstraction',
      points: [
        '<strong>Inheritance:</strong> a new class (subclass) inherits the attributes and methods of an existing class (superclass), then adds its own. <code>class Player(Character):</code> – a Player <em>is a</em> Character.',
        'Why inheritance matters: shared code is written once in the superclass, which reduces code duplication; new types can be added by extending an existing class.',
        '<strong>Polymorphism:</strong> different objects respond in their own way to the same method call. Each subclass can override a method with its own version, e.g. <code>describe()</code> gives a different result for an NPC and a Player.',
        '<strong>Abstraction:</strong> hiding complex implementation details and exposing only what other parts of the program need.'
      ]
    },
    {
      spec: '4.1.2', lesson: 2,
      heading: 'Reading a class diagram',
      points: [
        'Each class box has three sections: the <strong>class name</strong> at the top, then the <strong>attributes</strong> (data), then the <strong>methods</strong> (behaviour).',
        'A hollow triangle arrow means “inherits from”. It points from the subclass to the superclass.',
        'Example: Character (Name, Model; setName(), getName(), setModel(), getModel()) is the superclass. Player (Controls, Health; setHealth(), getHealth(), move()) is a subclass.',
        'To find what a subclass has in total, add the superclass’s members to its own: a Player has 4 attributes and 7 methods, but only 2 attributes and 3 methods are written in the Player class.'
      ]
    },
    /* ---------- 4.1.3 ---------- */
    {
      spec: '4.1.3', lesson: 3,
      heading: 'The need for standardisation',
      points: [
        '<strong>Standardisation:</strong> an agreed, consistent set of rules and specifications for a language.',
        'New hardware and software must be compatible with existing hardware and software.',
        'Products made by different companies must meet standards to work across platforms.',
        'There must be interoperability between products so they can exchange and use data, and work as part of a larger system or network.',
        'With no standard, each compiler decides for itself – the same program can give different results on different compilers (e.g. <code>7 / 2</code> giving 3 on one and 3.5 on another).',
        'Who keeps the standards: C and C++ – ISO; JavaScript – Ecma International (as ECMAScript); HTML – WHATWG, with W3C; CSS – W3C.'
      ]
    },
    {
      spec: '4.1.3', lesson: 3,
      heading: 'Advantages of standardised languages and algorithms',
      html: '<table><thead><tr><th scope="col">Advantage</th><th scope="col">Explanation</th></tr></thead><tbody>' +
        '<tr><td>Controlled change</td><td>Changes and enhancements are added in a controlled way, avoiding multiple incompatible versions.</td></tr>' +
        '<tr><td>Portable programs</td><td>Compilers/interpreters exist for diverse hardware, so programs can be used on different platforms.</td></tr>' +
        '<tr><td>Portable programmers</td><td>Skills transfer between platforms and employers.</td></tr>' +
        '<tr><td>Easier maintenance</td><td>Enough skilled programmers are available to maintain the software.</td></tr>' +
        '<tr><td>Business acceptability</td><td>A non-standard language is a big risk for business-critical software.</td></tr>' +
        '<tr><td>Faster development</td><td>Standard ways of working speed up team development.</td></tr>' +
        '<tr><td>Standard library</td><td>Common functions written and thoroughly tested by experts, promoting re-use.</td></tr>' +
        '<tr><td>Standard algorithms</td><td>e.g. binary search, quicksort: faster design time and more accurate.</td></tr>' +
        '</tbody></table>'
    },
    {
      spec: '4.1.3', lesson: 3,
      heading: 'Difficulties agreeing and implementing standards',
      points: [
        '<strong>Agreeing – cost:</strong> standards must be very detailed to be implemented consistently, which costs a lot of time and money.',
        '<strong>Agreeing – self-interest:</strong> companies only agree to a standard when it is in their own best interests.',
        '<strong>Agreeing – different goals:</strong> companies have different targets and goals, which makes a single unified standard difficult.',
        '<strong>Agreeing – broad but specific:</strong> a standard must be broad enough for a wide range of problems, but specific enough to be implemented correctly.',
        '<strong>Implementing – vendor extensions:</strong> companies add their own features, so code using them only works on their compiler or browser.',
        '<strong>Implementing – uneven support:</strong> compilers and browsers adopt new versions at different speeds, some only partly.',
        '<strong>Implementing – legacy code and breaking changes:</strong> existing programs were written for older versions and are expensive to rewrite; a new version can change what old code does (Python 3 changed <code>7 / 2</code> from 3 to 3.5).'
      ]
    },
    /* ---------- 4.1.4 ---------- */
    {
      spec: '4.1.4', lesson: 3,
      heading: 'Four kinds of ambiguity in natural language',
      html: '<table><thead><tr><th scope="col">Kind</th><th scope="col">What it is</th><th scope="col">Example</th></tr></thead><tbody>' +
        '<tr><td>Word (lexical)</td><td>One word has more than one meaning.</td><td>“The bat was in the corner.”</td></tr>' +
        '<tr><td>Sound-alike (homophone)</td><td>Different words sound the same when spoken.</td><td>“two”, “to”, “too”</td></tr>' +
        '<tr><td>Structure</td><td>The sentence can be grouped in more than one way.</td><td>“I saw the man with the telescope.”</td></tr>' +
        '<tr><td>Reference (context)</td><td>It isn’t clear what a word such as “it” or “they” refers to.</td><td>“Put the book on the table and paint it.”</td></tr>' +
        '</tbody></table>' +
        '<p>Natural language relies on the listener to guess. A computer cannot guess.</p>'
    },
    {
      spec: '4.1.4', lesson: 3,
      heading: 'Spoken input makes it harder',
      points: [
        '<strong>Accents</strong> make it difficult to identify the words being spoken.',
        '<strong>Background noise</strong> can stop words being recognised.',
        '<strong>Sound-alike words</strong> have more than one interpretation.',
        '<strong>Colloquialisms and dialect:</strong> words can be interpreted differently regionally.',
        '<strong>Illness</strong> such as a cold or sore throat changes the voice.',
        '<strong>Proper nouns</strong> – names that aren’t in the dictionary.',
        'For each mark: one clear problem, why it is a problem, and an example.'
      ]
    },
    {
      spec: '4.1.4', lesson: 3,
      heading: 'Why computer languages need an unambiguous syntax',
      points: [
        '<strong>Syntax:</strong> the rules for how the statements of a language must be written. If the syntax is unambiguous, every valid statement has only one possible meaning.',
        '<strong>Translation:</strong> every statement must be translated into machine code, which is only possible if each statement has exactly one meaning.',
        '<strong>Reliability:</strong> the same instructions must always produce the same output under the same conditions.',
        '<strong>Debugging and maintenance:</strong> programmers can read, understand, debug and maintain code because it means only one thing.',
        '<strong>Consistency:</strong> different programmers, teams and systems all understand and run the code in the same way.'
      ]
    },
    {
      spec: '4.1.4', lesson: 3,
      heading: 'How syntax rules remove ambiguity',
      points: [
        '<strong>Precedence:</strong> <code>2 + 3 * 4</code> is always 14, never 20, because * is done before +.',
        '<strong>Which if owns the else?</strong> <code>end if</code> closes each block, so an else can only belong to the if whose block it is inside.',
        '<strong>Set or compare?</strong> <code>set x = 5</code> assigns; <code>if x = 5 then</code> compares. In Python, <code>=</code> assigns and <code>==</code> compares.',
        '<strong>Loops:</strong> “Move forward and turn left twice” can be read two ways; <code>for i = 1 to 2 … next i</code> says exactly what repeats.'
      ]
    },
    /* ---------- 4.1.5 ---------- */
    {
      spec: '4.1.5', lesson: 4,
      heading: 'Why formal rules: BNF and syntax diagrams',
      points: [
        'A language needs an unambiguous syntax (Lesson 3). A person can decide whether a string fits a rule, but a <strong>compiler</strong> has to check every possible string, so the rule must be written in a form with only one meaning that a program can follow exactly.',
        '<strong>Backus-Naur form (BNF)</strong> and <strong>syntax diagrams</strong> are two formal ways of writing the same rules down precisely.',
        'Every format you will meet is built from four patterns: <strong>sequence</strong> (one thing after another), <strong>choice</strong> (this OR that), <strong>repetition</strong> (as many as you like) and <strong>optional</strong> (may or may not be there).',
        'The specification says <strong>not EBNF</strong> (extended BNF): repetition and optional parts must be written with plain BNF.'
      ]
    },
    {
      spec: '4.1.5', lesson: 4,
      heading: 'BNF notation',
      points: [
        '<code>::=</code> means <strong>“is defined as”</strong>.',
        '<code>&lt; &gt;</code> around a name show a <strong>non-terminal</strong>: the name of another rule, defined somewhere else, e.g. <code>&lt;digit&gt;</code>.',
        '<code>|</code> means <strong>“or”</strong>: it separates the choices.',
        'A <strong>terminal</strong> is an actual character or string that appears in the result, e.g. <code>A</code>, <code>7</code> or <code>978</code>.',
        'Put a literal that would otherwise be unclear in quotes – a space is written <code>" "</code>. <strong>Null</strong> means “nothing”, which is not the same as a space.',
        'Every rule has one name on the left, <code>::=</code> in the middle and the definition on the right.'
      ],
      code: '<digit>  ::= 0|1|2|3|4|5|6|7|8|9\n<prefix> ::= 978|979\n<gap>    ::= " "|-'
    },
    {
      spec: '4.1.5', lesson: 4,
      heading: 'Sequence and choice: building up from small rules',
      points: [
        '<strong>Choice:</strong> one character (or string) from a list, separated by <code>|</code>.',
        '<strong>Sequence:</strong> rules written next to each other, in order.',
        '<strong>Choice of sequences:</strong> e.g. one digit OR two digits.',
        'Define the characters first (<code>&lt;digit&gt;</code>, <code>&lt;upper&gt;</code>), build small rules, then combine them into the full definition.',
        '<strong>BNF checks the format, not the value:</strong> <code>&lt;two digit&gt;</code> accepts 00 and 99 because any two digits match.'
      ],
      code: '<two digit>        ::= <digit><digit>\n<one or two digit> ::= <digit>|<digit><digit>\n\n<two digit>:        58 ✓   05 ✓   5 ✗   580 ✗\n<one or two digit>: 5 ✓    58 ✓   580 ✗'
    },
    {
      spec: '4.1.5', lesson: 4,
      heading: 'Repetition: BNF uses recursion',
      points: [
        'BNF has no “repeat” symbol. A rule repeats by <strong>using its own name</strong> in one of its choices – recursion.',
        'There must also be a <strong>stopping choice</strong> (e.g. <code>&lt;digit&gt;</code> on its own); without one the rule can never end.',
        'The mark scheme gives a mark for recursion: the <strong>same item on the left and the right</strong> of <code>::=</code>.',
        'Right recursion (<code>&lt;digit&gt;&lt;integer&gt;</code>) and left recursion (<code>&lt;number&gt;&lt;digit&gt;</code>) are both accepted; both mean one or more digits.'
      ],
      code: '<integer> ::= <digit>|<digit><integer>     right recursion\n<number>  ::= <digit>|<number><digit>      left recursion\n\nHow 603 matches <integer>:\n<integer> → <digit><integer>        6 …\n          → 6 <digit><integer>      60 …\n          → 6 0 <digit>             603 ✓ (stops)'
    },
    {
      spec: '4.1.5', lesson: 4,
      heading: 'Optional parts: write the choices out',
      points: [
        'The safer way is to list <strong>both versions as alternatives</strong>: with the optional part and without it.',
        'Also accepted: a helper rule with a <strong>Null</strong> choice for “nothing”. Either way, every choice must be correct BNF.',
        '“Two or three digits” is an optional part too: write the two-digit and three-digit versions as alternatives.'
      ],
      code: 'A bay is a letter and a digit, with an optional extra digit: P4, P47\n\n<bay> ::= <upper><digit>\n        | <upper><digit><digit>\n\nor\n<bay> ::= <upper><digit><end>\n<end> ::= Null|<digit>'
    },
    {
      spec: '4.1.5', lesson: 4,
      heading: 'What NOT to write in BNF',
      points: [
        '<strong><code>{ } [ ] + *</code></strong> are EBNF – not to be used. Repeat with recursion; show optional parts as alternatives.',
        '<strong><code>::-</code>, <code>:=</code> or <code>=</code></strong> in place of <code>::=</code> – the notation is wrong, so no mark.',
        '<strong>A trailing <code>|</code></strong>, e.g. <code>0|1|…|9|</code>, adds an empty choice.',
        '<strong>A missing <code>&gt;</code></strong>, e.g. <code>&lt;digit ::=</code>, breaks the rule name.',
        '<strong>No stopping choice</strong>, e.g. <code>&lt;x&gt; ::= &lt;digit&gt;&lt;x&gt;</code>, can never end.',
        'Any rule names are fine if they are used consistently, but the notation must be exact.'
      ]
    },
    {
      spec: '4.1.5', lesson: 4,
      heading: 'Syntax diagrams',
      points: [
        '<strong>Rectangle:</strong> a non-terminal (another rule). <strong>Rounded box:</strong> a terminal (an actual character).',
        '<strong>Arrows:</strong> follow them left to right, from the entry arrow to the exit arrow. Every path you can follow is a valid string.',
        '<strong>Branch:</strong> a choice, the diagram version of <code>|</code> – one branch for each option.',
        '<strong>Skip path</strong> (null arrow) going around a box: the box is optional.',
        '<strong>Loop back</strong> from after a box to before it: the box can be repeated, one or more times. Recursion in BNF is a loop in the diagram. The loop must have an arrow.',
        'For a diagram question, check you have: the compulsory parts in order, any choices as branches, a skip path for anything optional and an arrowed loop for anything repeated.'
      ]
    }
  ],

  /* ===================================================== MISCONCEPTIONS (from the lessons) */
  misconceptions: [
    { spec: '4.1.1', lesson: 1, wrong: 'Object-oriented programming is declarative because it uses objects.', right: 'OOP is imperative – the programmer still says how. Only functional and logic programming are declarative.' },
    { spec: '4.1.1', lesson: 1, wrong: '“It is the easiest kind of programming” describes a paradigm.', right: 'A vague claim earns no mark. Describe a feature, e.g. procedural solves a problem through a sequence of step-by-step instructions.' },
    { spec: '4.1.2', lesson: 2, wrong: 'A class and an object are the same thing.', right: 'A class is the template; an object is an instance of a class, created from that template. Many objects can come from one class.' },
    { spec: '4.1.2', lesson: 2, wrong: 'Calling a method on one object changes every object of that class.', right: 'Each object has its own copy of the attributes. A method acts only on the data of the object it is called on.' },
    { spec: '4.1.3', lesson: 3, wrong: 'A need for standards and a difficulty agreeing them are the same thing.', right: 'Needs are about compatibility and interoperability. Difficulties agreeing are cost, self-interest, different goals and being broad but specific.' },
    { spec: '4.1.5', lesson: 4, wrong: 'Curly or square brackets are a neat way to show repetition and optional parts in BNF.', right: '{ } and [ ] are EBNF, which the specification says is not to be used. Repeat with recursion; write optional parts as alternatives.' },
    { spec: '4.1.5', lesson: 4, wrong: '<code>&lt;hour&gt; ::= &lt;digit&gt;&lt;digit&gt;</code> only accepts real hours.', right: 'BNF checks the format, not the value: any two digits match, so 00 and 99 are both accepted.' },
    { spec: '4.1.5', lesson: 4, wrong: 'Null and a space mean the same thing in BNF.', right: 'Null means “nothing”. A space is an actual character, written in quotes as <code>" "</code>.' }
  ],

  /* ===================================================== EXAM TECHNIQUE (from the lessons) */
  examTips: [
    { spec: '4.1.1', lesson: 1, text: 'Learn the two-part definition of a paradigm: different types or approaches in programming languages (1), needed to solve different problems more effectively (1).' },
    { spec: '4.1.1', lesson: 1, text: '“Using examples”: name the paradigm, a specific type of application and a language. Four different paradigms beat two paradigms explained twice.' },
    { spec: '4.1.2', lesson: 2, text: 'One clear sentence per term, and say how they relate: an object is an instance of a class. Use the words “template”, “instance” and “behaviour”.' },
    { spec: '4.1.3', lesson: 3, text: 'The spec says “agreeing and implementing” – be ready to give difficulties of both. In a long answer, link every advantage to an example.' },
    { spec: '4.1.4', lesson: 3, text: 'For natural language problems: one clear problem per mark, say why it is a problem, and give an example (“two”, “to”, “too”).' },
    { spec: '4.1.5', lesson: 4, text: 'BNF notation must be exact – an answer is not correct if the notation is used incorrectly. Before you finish, check every <code>::=</code>, every <code>&lt; &gt;</code> and every <code>|</code>.' },
    { spec: '4.1.5', lesson: 4, text: 'Work in order: define the characters first, build small rules, then write the full definition last. Repetition = recursion with a stopping choice (same item left and right); optional = alternatives.' },
    { spec: '4.1.5', lesson: 4, text: 'Syntax diagram marks go on features: the compulsory part, the optional part with its skip (null) arrow, and the repeated part with a loop that has an arrow.' }
  ],

  /* ============================================================== FLASHCARDS */
  flashcards: [
    /* 4.1.1 */
    { id: 'u3t4-411-fc1', spec: '4.1.1', lesson: 1, front: 'What is a programming paradigm?', back: 'The different types or approaches in programming languages that are needed to solve different problems more effectively.' },
    { id: 'u3t4-411-fc2', spec: '4.1.1', lesson: 1, front: 'Imperative vs declarative?', back: 'Imperative says HOW (procedural, event-driven, OOP). Declarative says WHAT (functional, logic).' },
    { id: 'u3t4-411-fc3', spec: '4.1.1', lesson: 1, front: 'Procedural programming?', back: 'Solves a problem in a linear fashion through a sequence of step-by-step instructions, using selection, iteration and callable procedures. CLI applications. C, Pascal.' },
    { id: 'u3t4-411-fc4', spec: '4.1.1', lesson: 1, front: 'Event-driven programming?', back: 'Flow decided by events; listeners attached to objects run a subroutine when an event is triggered. GUIs and rapid application development. Visual Basic.' },
    { id: 'u3t4-411-fc5', spec: '4.1.1', lesson: 1, front: 'Functional programming?', back: 'Function definitions evaluated as mathematical expressions; no mutable state, no side effects. Complex mathematical transformations. Haskell.' },
    { id: 'u3t4-411-fc6', spec: '4.1.1', lesson: 1, front: 'Logic programming?', back: 'Solves problems using a knowledge base of facts and rules, answering a query. Expert systems and AI. PROLOG.' },
    { id: 'u3t4-411-fc7', spec: '4.1.1', lesson: 1, front: 'Mark-up and visual languages?', back: 'Mark-up: tags annotate structure and presentation, no selection or iteration (HTML, XML). Visual: programs built graphically, good for beginners (Scratch).' },
    { id: 'u3t4-411-fc8', spec: '4.1.1', lesson: 1, front: 'What is a side effect?', back: 'A function changing something outside itself, e.g. a global variable or a file.' },
    { id: 'u3t4-411-fc9', spec: '4.1.1', lesson: 1, front: 'What is a multi-paradigm language?', back: 'One that supports more than one paradigm, e.g. Python (procedural, OOP and functional).' },
    /* 4.1.2 */
    { id: 'u3t4-412-fc1', spec: '4.1.2', lesson: 2, front: 'Class?', back: 'A template or blueprint for a specific object; it defines the object’s attributes and methods.' },
    { id: 'u3t4-412-fc2', spec: '4.1.2', lesson: 2, front: 'Object?', back: 'An instance of a class – an actual thing created using the template.' },
    { id: 'u3t4-412-fc3', spec: '4.1.2', lesson: 2, front: 'Method?', back: 'A programmed behaviour or subroutine included in an object of a class; it can only access its own object’s data.' },
    { id: 'u3t4-412-fc4', spec: '4.1.2', lesson: 2, front: 'Instantiation and state?', back: 'Instantiation: creating an object from a class. State: the values of an object’s attributes at a given time.' },
    { id: 'u3t4-412-fc5', spec: '4.1.2', lesson: 2, front: 'Encapsulation?', back: 'Bundling data and the methods that act on it into a class, and restricting access to the internal state – makes data more secure.' },
    { id: 'u3t4-412-fc6', spec: '4.1.2', lesson: 2, front: 'Inheritance?', back: 'A subclass inherits the attributes and methods of a superclass, then adds its own – reduces code duplication.' },
    { id: 'u3t4-412-fc7', spec: '4.1.2', lesson: 2, front: 'Polymorphism?', back: 'Different objects respond in their own way to the same method call; subclasses override the method.' },
    { id: 'u3t4-412-fc8', spec: '4.1.2', lesson: 2, front: 'The three sections of a class box?', back: 'Class name, then attributes (data), then methods (behaviour). A hollow triangle means “inherits from”.' },
    /* 4.1.3 */
    { id: 'u3t4-413-fc1', spec: '4.1.3', lesson: 3, front: 'Why are standards needed?', back: 'Compatibility with existing hardware and software; working across platforms; interoperability; working as part of a larger system.' },
    { id: 'u3t4-413-fc2', spec: '4.1.3', lesson: 3, front: 'Portability of programs vs programmers?', back: 'Programs: compilers exist for many platforms, so programs run on different hardware. Programmers: skills transfer between platforms and employers.' },
    { id: 'u3t4-413-fc3', spec: '4.1.3', lesson: 3, front: 'Four difficulties agreeing a standard?', back: 'Cost (must be very detailed); self-interest; different goals; must be broad but specific.' },
    { id: 'u3t4-413-fc4', spec: '4.1.3', lesson: 3, front: 'Difficulties implementing a standard?', back: 'Vendor extensions; uneven support across compilers and browsers; legacy code; breaking changes.' },
    { id: 'u3t4-413-fc5', spec: '4.1.3', lesson: 3, front: 'Why use a standard library?', back: 'Its functions are written and thoroughly tested by experts, so they can be re-used – faster development.' },
    /* 4.1.4 */
    { id: 'u3t4-414-fc1', spec: '4.1.4', lesson: 3, front: 'Four kinds of ambiguity in natural language?', back: 'Word (lexical), sound-alike (homophone), structure, reference (context).' },
    { id: 'u3t4-414-fc2', spec: '4.1.4', lesson: 3, front: 'Problems with spoken input?', back: 'Accents, background noise, sound-alike words, colloquialisms and dialect, illness, proper nouns.' },
    { id: 'u3t4-414-fc3', spec: '4.1.4', lesson: 3, front: 'Why must code have an unambiguous syntax?', back: 'So each statement has only one meaning, can be translated into machine code and always gives the same result.' },
    { id: 'u3t4-414-fc4', spec: '4.1.4', lesson: 3, front: 'What is syntax?', back: 'The rules for how the statements of a language must be written.' },
    /* 4.1.5 */
    { id: 'u3t4-415-fc1', spec: '4.1.5', lesson: 4, front: 'BNF: what does <code>::=</code> mean?', back: '“Is defined as”.' },
    { id: 'u3t4-415-fc2', spec: '4.1.5', lesson: 4, front: 'BNF: what do <code>&lt; &gt;</code> around a name show?', back: 'A non-terminal: the name of another rule, defined somewhere else.' },
    { id: 'u3t4-415-fc3', spec: '4.1.5', lesson: 4, front: 'BNF: what does <code>|</code> mean?', back: '“Or” – it separates the choices.' },
    { id: 'u3t4-415-fc4', spec: '4.1.5', lesson: 4, front: 'What is a terminal?', back: 'An actual character or string that appears in the result, e.g. A, 7 or 978.' },
    { id: 'u3t4-415-fc5', spec: '4.1.5', lesson: 4, front: 'How is repetition written in BNF?', back: 'With recursion: the rule uses its own name (same item left and right of ::=), plus a stopping choice.' },
    { id: 'u3t4-415-fc6', spec: '4.1.5', lesson: 4, front: 'How is an optional part written in BNF?', back: 'As alternatives – the version with it and the version without it (or a Null choice).' },
    { id: 'u3t4-415-fc7', spec: '4.1.5', lesson: 4, front: 'How is a space written as a terminal in BNF?', back: 'In quotes: <code>" "</code>.' },
    { id: 'u3t4-415-fc8', spec: '4.1.5', lesson: 4, front: 'Syntax diagram: rectangle or rounded box?', back: 'Rectangle = non-terminal (another rule). Rounded box = terminal (an actual character).' },
    { id: 'u3t4-415-fc9', spec: '4.1.5', lesson: 4, front: 'Syntax diagram: how are optional and repeated parts shown?', back: 'Optional: a skip (null) path around the box. Repeated: a loop back with an arrow.' },
    { id: 'u3t4-415-fc10', spec: '4.1.5', lesson: 4, front: 'Why not use <code>{ }</code> or <code>[ ]</code>?', back: 'They are EBNF, and the specification says EBNF is not to be used.' }
  ],

  /* =============================================================== QUESTIONS */
  questions: [
    /* ---------- 4.1.1 ---------- */
    {
      id: 'u3t4-411-q1', spec: '4.1.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Which two paradigms are declarative?',
      options: ['Functional and logic', 'Procedural and object-oriented', 'Event-driven and functional', 'Object-oriented and logic'],
      answer: 0,
      feedback: ['', 'Both are imperative – they say how.', 'Event-driven is imperative.', 'Object-oriented is imperative.'],
      explanation: 'Declarative paradigms say what the problem is, not how to solve it: functional and logic.'
    },
    {
      id: 'u3t4-411-q2', spec: '4.1.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'Which paradigm does this code belong to? <code>Private Sub btnPay_Click() Handles btnPay.Click</code>',
      options: ['Event-driven', 'Procedural', 'Functional', 'Logic'],
      answer: 0,
      feedback: ['', 'The subroutine only runs when an event happens.', 'There is no function evaluation here.', 'There are no facts or rules.'],
      explanation: 'The subroutine runs when the Click event is triggered on the button – the defining feature of event-driven programming.'
    },
    {
      id: 'u3t4-411-q3', spec: '4.1.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'Which paradigm does this code belong to? <code>sibling(X, Y) :- parent(Z, X), parent(Z, Y).</code>',
      options: ['Logic', 'Object-oriented', 'Mark-up', 'Event-driven'],
      answer: 0,
      feedback: ['', 'There are no classes or objects.', 'There are no tags.', 'Nothing is triggered by an event.'],
      explanation: 'It is a rule in a knowledge base – logic programming states facts and rules, then answers queries.'
    },
    {
      id: 'u3t4-411-q4', spec: '4.1.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A hospital wants a system that suggests possible illnesses from symptoms entered by a doctor. Which paradigm is most suitable?',
      options: ['Logic', 'Event-driven', 'Mark-up', 'Procedural'],
      answer: 0,
      feedback: ['', 'It needs reasoning from facts, not mainly GUI events.', 'Mark-up has no logic of its own.', 'A knowledge base suits this better than step-by-step code.'],
      explanation: 'This is an expert system: logic programming solves problems using a knowledge base of facts and rules.'
    },
    {
      id: 'u3t4-411-q5', spec: '4.1.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'An airline’s booking system is being built by a team of 40 developers. Which paradigm is most suitable?',
      options: ['Object-oriented', 'Visual', 'Mark-up', 'Logic'],
      answer: 0,
      feedback: ['', 'Visual languages are cumbersome for large systems.', 'Mark-up cannot process bookings.', 'This is not an expert system.'],
      explanation: 'OOP suits large distributed applications built by large teams: developers can work on one project without affecting each other’s code.'
    },
    {
      id: 'u3t4-411-q6', spec: '4.1.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Which is a disadvantage of event-driven programming?',
      options: ['The user decides the order of events, so the flow of control is hard to follow and test', 'It cannot be used to build GUIs', 'It has no subroutines', 'It needs a knowledge base'],
      answer: 0,
      feedback: ['', 'GUIs are its main use.', 'Event handlers are subroutines.', 'That is logic programming.'],
      explanation: 'Events can happen in any order, so the flow is hard to follow and every sequence is hard to test.'
    },
    {
      id: 'u3t4-411-q7', spec: '4.1.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'What does it mean for a function to have no side effects?',
      options: ['It gives the same output for the same input and changes nothing outside itself', 'It never returns a value', 'It can only be called once', 'It only runs after a click'],
      answer: 0,
      feedback: ['', 'Functions in functional programs return values.', 'It can be called any number of times.', 'That describes event-driven code.'],
      explanation: 'A side effect is a function changing something outside itself, such as a global variable or a file.'
    },
    {
      id: 'u3t4-411-q8', spec: '4.1.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Why is HTML not usually described as a full programming language?',
      options: ['It has no selection or iteration of its own', 'It uses tags', 'It cannot be shown in a browser', 'It is a visual language'],
      answer: 0,
      feedback: ['', 'Tags are how it marks up text, not why it is incomplete.', 'Browsers display HTML.', 'HTML is a mark-up language.'],
      explanation: 'Mark-up languages annotate structure and presentation but have no selection or iteration.'
    },
    {
      id: 'u3t4-411-q9', spec: '4.1.1', lesson: 1, type: 'mcq', skill: 'technique',
      question: 'Which description of procedural programming would earn a mark?',
      options: ['It solves a problem in a linear fashion through a sequence of step-by-step instructions, using selection, iteration and callable procedures', 'It is the easiest kind of programming', 'It is used by most programmers', 'It is an old way of programming'],
      answer: 0,
      feedback: ['', 'Too vague – describe a feature.', 'Not a feature of the paradigm.', 'Not a feature of the paradigm.'],
      explanation: 'Use mark-scheme wording that describes how the paradigm works.'
    },
    {
      id: 'u3t4-411-q10', spec: '4.1.1', lesson: 1, type: 'mcq', skill: 'technique',
      question: 'A 4-mark question asks you to describe, using examples, which paradigms suit different software. Which plan gets the most marks?',
      options: ['Four different paradigms, each matched to a type of application and a language', 'Two paradigms, each explained twice in detail', 'One paradigm explained thoroughly', 'A list of eight language names'],
      answer: 0,
      feedback: ['', 'Repeating a paradigm does not earn extra marks.', 'One paradigm can only earn about one mark.', 'Names alone don’t show which application each suits.'],
      explanation: 'Each mark is for matching a paradigm to a specific type of application. Four different paradigms beat two explained twice.'
    },
    /* ---------- 4.1.2 ---------- */
    {
      id: 'u3t4-412-q1', spec: '4.1.2', lesson: 2, type: 'mcq', skill: 'recall',
      question: 'Which statement best describes a class?',
      options: ['A template or blueprint that defines the attributes and methods of an object', 'An actual thing created while the program runs', 'A subroutine that changes an object’s data', 'A variable that holds one value'],
      answer: 0,
      feedback: ['', 'That describes an object.', 'That describes a method.', 'That describes a simple variable.'],
      explanation: 'A class is a template for a specific object: it defines the object’s attributes and its behaviour (methods).'
    },
    {
      id: 'u3t4-412-q2', spec: '4.1.2', lesson: 2, type: 'mcq', skill: 'application',
      question: 'Which line creates a new object?',
      options: ['<code>pet = Dog("Mot", "collie")</code>', '<code>class Dog(Animal):</code>', '<code>def bark(self):</code>', '<code>pet.bark()</code>'],
      answer: 0,
      feedback: ['', 'That defines a class.', 'That defines a method.', 'That calls a method on an existing object.'],
      explanation: 'Calling the class, <code>Dog(...)</code>, creates a new object – this is instantiation.'
    },
    {
      id: 'u3t4-412-q3', spec: '4.1.2', lesson: 2, type: 'mcq', skill: 'recall',
      question: 'What is meant by the state of an object?',
      options: ['The values of its attributes at a given time', 'Whether it is public or private', 'The class it was created from', 'How many methods it has'],
      answer: 0,
      feedback: ['', 'That is about access, not state.', 'That is its class.', 'Methods are behaviour, not state.'],
      explanation: 'An object’s attribute values define its state.'
    },
    {
      id: 'u3t4-412-q4', spec: '4.1.2', lesson: 2, type: 'mcq', skill: 'application',
      question: '<code>a</code> and <code>b</code> are both objects of the Account class. The program runs <code>b.setBalance(50)</code>. What happens to <code>a</code>?',
      options: ['Nothing – a method acts only on the object it is called on', 'Its balance also becomes 50', 'It is deleted', 'The class changes, so every object changes'],
      answer: 0,
      feedback: ['', 'Each object has its own copy of the attributes.', 'Nothing deletes it.', 'Calling a method does not change the class.'],
      explanation: 'Each object has its own attributes, and a method only accesses data within its own object.'
    },
    {
      id: 'u3t4-412-q5', spec: '4.1.2', lesson: 2, type: 'mcq', skill: 'application',
      question: 'The Account class stores <code>self.__balance</code>. What happens when code outside the class runs <code>print(acc.__balance)</code>?',
      options: ['An error, because the attribute is private', 'It prints the balance', 'It prints 0', 'It resets the balance'],
      answer: 0,
      feedback: ['', 'Private data can’t be read directly from outside.', 'Nothing is reset or defaulted.', 'Reading never resets data.'],
      explanation: 'Encapsulation: a private attribute can only be accessed by the object’s own methods, e.g. <code>getBalance()</code>.'
    },
    {
      id: 'u3t4-412-q6', spec: '4.1.2', lesson: 2, type: 'input', skill: 'application',
      question: 'Animal has the attributes Name, Age and Weight. Bird inherits from Animal and adds Wingspan. How many attributes does a Bird object have?',
      accept: ['4', 'four'],
      explanation: 'A subclass has everything its superclass has, plus its own: 3 inherited + 1 = 4.'
    },
    {
      id: 'u3t4-412-q7', spec: '4.1.2', lesson: 2, type: 'mcq', skill: 'application',
      question: 'Car and Bike both inherit from Vehicle and each overrides <code>describe()</code>. Calling <code>describe()</code> on each gives a different result. What is this called?',
      options: ['Polymorphism', 'Encapsulation', 'Instantiation', 'Abstraction'],
      answer: 0,
      feedback: ['', 'Encapsulation is about restricting access to data.', 'Instantiation is creating an object.', 'Abstraction is hiding implementation details.'],
      explanation: 'Polymorphism: different objects respond in their own way to the same method call.'
    },
    {
      id: 'u3t4-412-q8', spec: '4.1.2', lesson: 2, type: 'mcq', skill: 'recall',
      question: 'Why might a programmer make an attribute private and provide a <code>setScore()</code> method?',
      options: ['So the method can check the value before changing the data, keeping it secure', 'So the program runs faster', 'So the score can be inherited by every class', 'So the score can only be set once'],
      answer: 0,
      feedback: ['', 'Speed is not the reason.', 'Private does not mean inherited by every class.', 'It can be set as often as needed, through the method.'],
      explanation: 'Encapsulation restricts access to an object’s internal state; the method can validate changes.'
    },
    {
      id: 'u3t4-412-q9', spec: '4.1.2', lesson: 2, type: 'mcq', skill: 'recall',
      question: 'In a class diagram, what is shown in the middle section of each class box?',
      options: ['The attributes', 'The methods', 'The class name', 'The objects created from the class'],
      answer: 0,
      feedback: ['', 'Methods are in the bottom section.', 'The name is at the top.', 'Objects are not shown in a class diagram.'],
      explanation: 'Class name at the top, then attributes (data), then methods (behaviour).'
    },
    {
      id: 'u3t4-412-q10', spec: '4.1.2', lesson: 2, type: 'mcq', skill: 'technique',
      question: 'Which sentence would earn the mark for the relationship between a class and an object?',
      options: ['An object is an instance of a class', 'A class and an object are the same thing', 'A class is created from an object', 'An object is a method inside a class'],
      answer: 0,
      feedback: ['', 'They are different: template and instance.', 'It is the other way round.', 'A method is behaviour, not an object.'],
      explanation: 'Use the word “instance”: an object is an instance of a class.'
    },
    /* ---------- 4.1.3 ---------- */
    {
      id: 'u3t4-413-q1', spec: '4.1.3', lesson: 3, type: 'mcq', skill: 'recall',
      question: 'Which statement describes a NEED for standardisation of computer languages?',
      options: ['New hardware and software must be compatible with existing hardware and software', 'Companies only agree when it is in their best interests', 'Standards are expensive to write', 'Some compilers add extra features'],
      answer: 0,
      feedback: ['', 'That is a difficulty agreeing.', 'That is a difficulty agreeing.', 'That is a difficulty implementing.'],
      explanation: 'Standards are needed for compatibility, working across platforms and interoperability.'
    },
    {
      id: 'u3t4-413-q2', spec: '4.1.3', lesson: 3, type: 'mcq', skill: 'application',
      question: 'A school moves its timetabling program to new computers and it compiles and runs with no changes. Which advantage of standardisation is this?',
      options: ['Portability of programs', 'Portability of programmers', 'Business acceptability', 'Standard algorithms'],
      answer: 0,
      feedback: ['', 'That is about people’s skills transferring.', 'That is about businesses trusting a language.', 'No algorithm is mentioned.'],
      explanation: 'Compilers for the standard language exist on diverse hardware, so programs can be used on different platforms.'
    },
    {
      id: 'u3t4-413-q3', spec: '4.1.3', lesson: 3, type: 'mcq', skill: 'application',
      question: 'A developer moves to a new employer that uses different hardware and starts work straight away using the same standard language. Which advantage is this?',
      options: ['Portability of programmers', 'Portability of programs', 'Standard library', 'Controlled change'],
      answer: 0,
      feedback: ['', 'It is the person, not the program, that moved.', 'No library is mentioned.', 'Nothing about the language changed.'],
      explanation: 'Skills in a standardised language transfer between platforms and employers.'
    },
    {
      id: 'u3t4-413-q4', spec: '4.1.3', lesson: 3, type: 'mcq', skill: 'recall',
      question: 'Which is a difficulty in AGREEING a standard?',
      options: ['Companies have different targets and goals', 'Existing programs may give different results', 'Compilers adopt new versions at different speeds', 'Programs become portable'],
      answer: 0,
      feedback: ['', 'That is a difficulty implementing.', 'That is a difficulty implementing.', 'That is an advantage.'],
      explanation: 'Difficulties agreeing: cost, self-interest, different goals, broad but specific.'
    },
    {
      id: 'u3t4-413-q5', spec: '4.1.3', lesson: 3, type: 'mcq', skill: 'recall',
      question: 'Which is a difficulty in IMPLEMENTING a standard?',
      options: ['Legacy code written for an older version may break and must be rewritten', 'Standards must be broad but also specific', 'Companies only agree when it suits them', 'Skills transfer between platforms'],
      answer: 0,
      feedback: ['', 'That is a difficulty agreeing.', 'That is a difficulty agreeing.', 'That is an advantage.'],
      explanation: 'Implementing problems include legacy code, breaking changes, vendor extensions and uneven support.'
    },
    {
      id: 'u3t4-413-q6', spec: '4.1.3', lesson: 3, type: 'mcq', skill: 'technique',
      question: 'A 10-mark question asks you to explain the need for standardisation and discuss its advantages. Which approach fits the marking best?',
      options: ['Explain the need, give several advantages each linked to an example, mention standard algorithms and libraries, then balance with difficulties', 'List as many advantages as possible in bullet points', 'Describe one advantage in great detail', 'Only explain who maintains each standard'],
      answer: 0,
      feedback: ['', 'Long answers are marked in bands – they need reasoning and examples, not a list.', 'Band 3 needs an extensive amount of the content.', 'That doesn’t answer the question.'],
      explanation: 'Banded questions reward a sustained, structured, balanced discussion with examples and accurate technical terms.'
    },
    /* ---------- 4.1.4 ---------- */
    {
      id: 'u3t4-414-q1', spec: '4.1.4', lesson: 3, type: 'mcq', skill: 'application',
      question: 'Which sentence contains reference ambiguity?',
      options: ['Ffion phoned Mari after she got home.', 'The bat was in the corner.', 'I saw the man with the telescope.', 'Add two to the list.'],
      answer: 0,
      feedback: ['', 'That is word (lexical) ambiguity.', 'That is structural ambiguity.', 'Spoken, that is a sound-alike problem.'],
      explanation: '“She” could refer to Ffion or Mari – it isn’t clear what the word refers to.'
    },
    {
      id: 'u3t4-414-q2', spec: '4.1.4', lesson: 3, type: 'mcq', skill: 'application',
      question: '“I photographed the dog with the camera.” What causes the ambiguity?',
      options: ['The structure – “with the camera” could describe the photographing or the dog', 'A word with two meanings', 'Two words that sound the same', 'Background noise'],
      answer: 0,
      feedback: ['', 'Each word has one clear meaning here.', 'This is a written sentence.', 'That only affects spoken input.'],
      explanation: 'The words can be grouped in more than one way, so it is structurally ambiguous.'
    },
    {
      id: 'u3t4-414-q3', spec: '4.1.4', lesson: 3, type: 'mcq', skill: 'recall',
      question: 'Which of these is NOT a problem with spoken input to a computer?',
      options: ['The screen is too small to read', 'Accents', 'Background noise', 'Illness such as a sore throat'],
      answer: 0,
      feedback: ['', 'Accents make it hard to identify the words.', 'Noise can stop words being recognised.', 'Illness changes the voice.'],
      explanation: 'Accents, background noise, sound-alike words, colloquialisms, illness and proper nouns all affect spoken input.'
    },
    {
      id: 'u3t4-414-q4', spec: '4.1.4', lesson: 3, type: 'input', skill: 'application',
      question: 'Using standard operator precedence, what does <code>output 20 - 6 / 2</code> display?',
      accept: ['17'],
      explanation: 'Division is done before subtraction: 6 / 2 = 3, then 20 − 3 = 17. Working left to right would wrongly give 7.'
    },
    {
      id: 'u3t4-414-q5', spec: '4.1.4', lesson: 3, type: 'mcq', skill: 'recall',
      question: 'Why must a computer language have an unambiguous syntax?',
      options: ['So each statement has only one meaning, can be translated into machine code and always gives the same result', 'So programs are shorter', 'So only one company can use it', 'So programs never need testing'],
      answer: 0,
      feedback: ['', 'Length is not the reason.', 'Standards make languages open, not exclusive.', 'Programs still need testing.'],
      explanation: 'A computer cannot use context to guess; every statement must have exactly one meaning.'
    },
    {
      id: 'u3t4-414-q6', spec: '4.1.4', lesson: 3, type: 'mcq', skill: 'recall',
      question: 'In WJEC pseudo-code, what makes it clear which if an else belongs to?',
      options: ['Every if block is closed with end if', 'Comments explain which if is meant', 'The else is written in capitals', 'The computer chooses the if that avoids an error'],
      answer: 0,
      feedback: ['', 'Comments are ignored by the translator.', 'Capitals don’t change meaning.', 'A computer cannot guess.'],
      explanation: 'end if closes each block, so an else can only belong to the if whose block it is inside.'
    },
    {
      id: 'u3t4-414-q7', spec: '4.1.4', lesson: 3, type: 'mcq', skill: 'technique',
      question: 'Which answer would earn the mark for a problem with natural language interfaces?',
      options: ['Accents make it difficult to identify the words being spoken', 'Speech is hard', 'Computers don’t like voices', 'It doesn’t always work'],
      answer: 0,
      feedback: ['', 'Too vague – name the problem and why.', 'Not a technical reason.', 'Too vague – name the problem.'],
      explanation: 'One clear problem per mark, saying why it is a problem.'
    },
    /* ---------- 4.1.5 ---------- */
    {
      id: 'u3t4-415-q1', spec: '4.1.5', lesson: 4, type: 'mcq', skill: 'recall',
      question: 'In BNF, what does the symbol <code>|</code> mean?',
      options: ['“Or” – it separates the choices', '“Is defined as”', 'The end of a rule', 'Repeat the item before it'],
      answer: 0,
      feedback: ['', 'That is ::=.', 'A rule simply ends; there is no end symbol.', 'BNF repeats with recursion, not a symbol.'],
      explanation: '| separates the choices, e.g. <code>&lt;prefix&gt; ::= 978|979</code>.'
    },
    {
      id: 'u3t4-415-q2', spec: '4.1.5', lesson: 4, type: 'mcq', skill: 'application',
      question: 'Using <code>&lt;letter&gt; ::= X|Y|Z</code>, <code>&lt;digit&gt; ::= 0|1|2|3|4|5|6|7|8|9</code> and <code>&lt;badge&gt; ::= &lt;letter&gt;&lt;letter&gt;&lt;digit&gt;</code>, which string is a valid <code>&lt;badge&gt;</code>?',
      options: ['ZX4', 'XA4', 'Z4X', 'XY45'],
      answer: 0,
      feedback: ['', 'A is not one of the allowed letters.', 'The order is wrong: two letters must come before the digit.', 'Only one digit is allowed.'],
      explanation: 'Z and X are both letters from X–Z, followed by one digit.'
    },
    {
      id: 'u3t4-415-q3', spec: '4.1.5', lesson: 4, type: 'mcq', skill: 'application',
      question: 'Using <code>&lt;code&gt; ::= &lt;digit&gt;|&lt;digit&gt;&lt;code&gt;</code>, which of these is NOT a valid <code>&lt;code&gt;</code>?',
      options: ['An empty string (no characters)', '7', '4096', '0000'],
      answer: 0,
      feedback: ['', 'A single digit matches the stopping choice.', 'The recursive choice repeats until the last digit stops it.', 'Any digits match – BNF checks the format, not the value.'],
      explanation: 'Both choices start with a digit, so the rule needs at least one digit: it means one or more digits.'
    },
    {
      id: 'u3t4-415-q4', spec: '4.1.5', lesson: 4, type: 'mcq', skill: 'application',
      question: 'Which rule can never finish?',
      options: ['<code>&lt;run&gt; ::= &lt;digit&gt;&lt;run&gt;</code>', '<code>&lt;run&gt; ::= &lt;digit&gt;|&lt;digit&gt;&lt;run&gt;</code>', '<code>&lt;run&gt; ::= &lt;digit&gt;|&lt;run&gt;&lt;digit&gt;</code>', '<code>&lt;run&gt; ::= &lt;digit&gt;&lt;digit&gt;</code>'],
      answer: 0,
      feedback: ['', 'The <code>&lt;digit&gt;</code> choice on its own stops the recursion.', 'Left recursion with a stopping choice is fine.', 'This is not recursive: it is exactly two digits.'],
      explanation: 'Recursion needs a stopping choice. With only <code>&lt;digit&gt;&lt;run&gt;</code>, every <code>&lt;run&gt;</code> needs another <code>&lt;run&gt;</code>.'
    },
    {
      id: 'u3t4-415-q5', spec: '4.1.5', lesson: 4, type: 'mcq', skill: 'application',
      question: '<code>&lt;score&gt; ::= &lt;digit&gt;|&lt;digit&gt;&lt;digit&gt;</code>. Which statement is true?',
      options: ['It accepts 0 and 99 but not 100', 'It only accepts 1 to 99', 'It accepts 100', 'It accepts an empty string'],
      answer: 0,
      feedback: ['', '0 is one digit, so it matches – BNF checks the format, not the value.', '100 has three digits.', 'Both choices need at least one digit.'],
      explanation: 'The rule means one digit OR two digits, whatever their values.'
    },
    {
      id: 'u3t4-415-q6', spec: '4.1.5', lesson: 4, type: 'mcq', skill: 'application',
      question: 'Using <code>&lt;item&gt; ::= a|b|c</code> and <code>&lt;list&gt; ::= &lt;item&gt;|&lt;list&gt;,&lt;item&gt;</code>, which string is a valid <code>&lt;list&gt;</code>?',
      options: ['a,b,c', 'a,,b', ',a', 'a,b,'],
      answer: 0,
      feedback: ['', 'Every comma must have an item after it.', 'A list must start with an item.', 'The list cannot end with a comma.'],
      explanation: 'Left recursion: <code>&lt;list&gt;</code> → <code>&lt;list&gt;,&lt;item&gt;</code> → <code>&lt;list&gt;,&lt;item&gt;,&lt;item&gt;</code> → a,b,c. The comma is a terminal.'
    },
    {
      id: 'u3t4-415-q7', spec: '4.1.5', lesson: 4, type: 'input', skill: 'application',
      question: 'Using <code>&lt;bit&gt; ::= 0|1</code> and <code>&lt;flags&gt; ::= &lt;bit&gt;&lt;bit&gt;&lt;bit&gt;</code>, how many different strings are valid <code>&lt;flags&gt;</code>?',
      accept: ['8', 'eight'],
      explanation: 'Each of the three positions has two choices: 2 × 2 × 2 = 8 (000 to 111).'
    },
    {
      id: 'u3t4-415-q8', spec: '4.1.5', lesson: 4, type: 'mcq', skill: 'technique',
      question: 'Which line would lose the mark because the BNF notation is used incorrectly?',
      options: ['<code>&lt;sign&gt; := +|-</code>', '<code>&lt;vowel&gt; ::= a|e|i|o|u</code>', '<code>&lt;pair&gt; ::= &lt;vowel&gt;&lt;vowel&gt;</code>', '<code>&lt;gap&gt; ::= " "|-</code>'],
      answer: 0,
      feedback: ['', 'This is correct BNF.', 'This is a correct sequence.', 'A space in quotes and a hyphen are both terminals.'],
      explanation: ':= is not ::=, and an answer is not correct if the notation is used incorrectly.'
    },
    {
      id: 'u3t4-415-q9', spec: '4.1.5', lesson: 4, type: 'mcq', skill: 'technique',
      question: 'A student writes <code>&lt;pin&gt; ::= &lt;digit&gt;[&lt;digit&gt;]</code> for “one digit, optionally followed by a second digit”. What should they write instead?',
      options: ['<code>&lt;pin&gt; ::= &lt;digit&gt;|&lt;digit&gt;&lt;digit&gt;</code>', '<code>&lt;pin&gt; ::= &lt;digit&gt;{&lt;digit&gt;}</code>', '<code>&lt;pin&gt; ::= &lt;digit&gt;&lt;digit&gt;</code>', '<code>&lt;pin&gt; ::= &lt;digit&gt;+</code>'],
      answer: 0,
      feedback: ['', 'Curly brackets are EBNF too.', 'This forces two digits, so the second is no longer optional.', '+ is EBNF, and it would allow any number of digits.'],
      explanation: 'Square brackets are EBNF. In BNF an optional part is written as alternatives: without it | with it.'
    },
    {
      id: 'u3t4-415-q10', spec: '4.1.5', lesson: 4, type: 'mcq', skill: 'technique',
      question: 'You are asked to write BNF for a format. What should you write first?',
      options: ['The rules for the characters, such as <code>&lt;digit&gt;</code> and <code>&lt;upper&gt;</code>', 'The full definition', 'An example string', 'A syntax diagram'],
      answer: 0,
      feedback: ['', 'The full definition comes last, built from smaller rules.', 'An example helps you think, but earns no BNF marks.', 'The question asks for BNF.'],
      explanation: 'Define the characters first, build small rules, then combine them into the full definition last.'
    },
    {
      id: 'u3t4-415-q11', spec: '4.1.5', lesson: 4, type: 'mcq', skill: 'recall',
      question: 'In a syntax diagram, what does a rectangle show?',
      options: ['A non-terminal: another rule', 'A terminal: an actual character', 'A choice', 'An optional part'],
      answer: 0,
      feedback: ['', 'Terminals are rounded boxes.', 'A choice is shown by branches.', 'An optional part has a skip path around it.'],
      explanation: 'Rectangles are non-terminals (other rules); rounded boxes are terminals.'
    },
    {
      id: 'u3t4-415-q12', spec: '4.1.5', lesson: 4, type: 'mcq', skill: 'recall',
      question: 'Which syntax diagram feature matches recursion in BNF?',
      options: ['A loop back, with an arrow, from after a box to before it', 'A skip path around a box', 'A rounded box', 'Two branches that rejoin'],
      answer: 0,
      feedback: ['', 'A skip path shows an optional part.', 'A rounded box is a terminal.', 'Branches show a choice (|).'],
      explanation: 'Recursion repeats a part one or more times; in a diagram that is a loop back, which must have an arrow.'
    },
    {
      id: 'u3t4-415-q13', spec: '4.1.5', lesson: 4, type: 'mcq', skill: 'recall',
      question: 'In a syntax diagram, how is a choice between two items shown?',
      options: ['The path branches, with one item on each branch, and the branches rejoin', 'The two items are drawn one after the other', 'A loop back goes around both items', 'The items are written with | between them in one box'],
      answer: 0,
      feedback: ['', 'Items one after the other are a sequence.', 'A loop shows repetition.', '| is BNF notation, not part of a diagram.'],
      explanation: 'Following a diagram, you take one branch – that is the diagram version of |.'
    },
    {
      id: 'u3t4-415-q14', spec: '4.1.5', lesson: 4, type: 'mcq', skill: 'application',
      question: 'A syntax diagram goes: entry → <strong>Letter</strong> → then either a <strong>Digit</strong> box or a skip path around it → exit. Which strings does it accept?',
      options: ['K and K7', 'K7 only', 'K, K7 and K77', '7K'],
      answer: 0,
      feedback: ['', 'The skip path means the digit is optional, so K alone is valid.', 'There is no loop, so the digit cannot repeat.', 'The path starts with a letter.'],
      explanation: 'One compulsory letter, then an optional digit: <code>&lt;tag&gt; ::= &lt;letter&gt;|&lt;letter&gt;&lt;digit&gt;</code>.'
    }
  ],

  /* ============================================================== EXAM-STYLE */
  exam: [
    {
      id: 'u3t4-411-e1', spec: '4.1.1', lesson: 1, marks: 2,
      question: 'Explain what is meant by a <strong>programming paradigm</strong>.',
      markPoints: [
        'The different types or approaches in programming languages…',
        '…that are needed to solve different problems more effectively.'
      ],
      technique: 'Two marks, two parts – learn the definition word for word.'
    },
    {
      id: 'u3t4-411-e2', spec: '4.1.1', lesson: 1, marks: 4,
      question: 'Compare the object-oriented and functional programming paradigms, giving an advantage of each and a suitable type of application for each.',
      markPoints: [
        'OOP: programs divided into objects, classes and methods / imperative; functional: function definitions evaluated as mathematical expressions / declarative.',
        'OOP advantage: inheritance reuses code / encapsulation makes data secure / teams can work on one project without affecting each other’s code.',
        'Functional advantage: no side effects or mutable state, so easier to test and debug.',
        'OOP suits large distributed applications built by large teams; functional suits software requiring complex mathematical transformations.'
      ],
      technique: 'Name the application as well as the paradigm; give a language for each (Java, Haskell).'
    },
    {
      id: 'u3t4-411-e3', spec: '4.1.1', lesson: 1, marks: 4,
      question: 'Describe the difference between the logic and event-driven programming paradigms.',
      markPoints: [
        'Logic: solves problems using a knowledge base of facts and rules, producing a solution from a query.',
        'Logic: suits expert systems and artificial intelligence (e.g. PROLOG).',
        'Event-driven: flow decided by events; listeners attached to objects run a subroutine when an event is triggered, e.g. a click.',
        'Event-driven: suits GUI applications and rapid application development (e.g. Visual Basic).'
      ]
    },
    {
      id: 'u3t4-412-e1', spec: '4.1.2', lesson: 2, marks: 4,
      question: 'Describe what is meant by a class and an object, and describe the relationship between them.',
      markPoints: [
        'A class is a template / blueprint for a specific object.',
        'It defines the object’s variables (attributes / properties).',
        'It defines the object’s behaviour (methods).',
        'An object is an instance of a class.'
      ],
      technique: 'Use the words “template” and “instance”.'
    },
    {
      id: 'u3t4-412-e2', spec: '4.1.2', lesson: 2, marks: 4,
      context: 'A library system has a class Item with the attributes Title and Year and the methods getTitle() and setYear(). A class DVD inherits from Item and adds the attribute Runtime and the method play().',
      question: 'Explain how inheritance is used here, and state how many attributes and methods a DVD object has in total.',
      markPoints: [
        'DVD is a subclass of the superclass Item / a DVD is an Item.',
        'DVD inherits Item’s attributes and methods, then adds its own.',
        'Shared code is written once in Item, which reduces duplication.',
        'A DVD object has 3 attributes (Title, Year, Runtime) and 3 methods (getTitle(), setYear(), play()).'
      ]
    },
    {
      id: 'u3t4-412-e3', spec: '4.1.2', lesson: 2, marks: 3,
      question: 'Describe what is meant by encapsulation, and explain why it is useful.',
      markPoints: [
        'Bundling the data and the methods that act on it into a single unit (a class).',
        'Restricting access to the object’s internal state / a method can only access its own object’s data / attributes made private.',
        'Makes data more secure because it can only be changed through methods, which can validate changes.'
      ]
    },
    {
      id: 'u3t4-413-e1', spec: '4.1.3', lesson: 3, marks: 2,
      question: 'Describe <strong>two</strong> potential difficulties involved in agreeing standards for computer languages.',
      markPoints: [
        'Standards must be very detailed, which costs a lot of time and money / companies only agree when it is in their own best interests.',
        'Companies have different targets and goals / a standard must be broad enough for many problems but specific enough to implement correctly.'
      ]
    },
    {
      id: 'u3t4-413-e2', spec: '4.1.3', lesson: 3, marks: 4,
      question: 'A software company is deciding whether to write a new business-critical system in a standardised language. Discuss the advantages of doing so.',
      markPoints: [
        'Portability of programs – compilers exist for many platforms, so the system can run on different hardware.',
        'Portability of programmers / easier maintenance – enough skilled programmers are available to maintain the software.',
        'Business acceptability – a non-standard language is a big risk for business-critical software.',
        'Standard libraries and algorithms are written and tested by experts, so development is faster and more accurate / changes are added in a controlled way.'
      ],
      technique: 'Link each advantage to the scenario with an example.'
    },
    {
      id: 'u3t4-414-e1', spec: '4.1.4', lesson: 3, marks: 3,
      question: 'A council plans a voice-controlled phone line for residents to report problems. Describe the potential problems with this natural language interface.',
      markPoints: [
        'Accents make it difficult to identify the words being spoken.',
        'Background noise can stop words being recognised.',
        'Sound-alike words / colloquialisms / illness / proper nouns such as street names may be interpreted wrongly.'
      ],
      technique: 'One clear problem per mark, with why it is a problem.'
    },
    {
      id: 'u3t4-414-e2', spec: '4.1.4', lesson: 3, marks: 3,
      question: 'Explain why computer languages need an unambiguous syntax.',
      markPoints: [
        'Each statement must have only one meaning so it can be translated into machine code.',
        'The same instructions must always produce the same output (reliability / consistency across programmers and systems).',
        'Code can be read, debugged and maintained because it means only one thing; e.g. precedence makes 2 + 3 * 4 always 14.'
      ]
    },
    {
      id: 'u3t4-415-e1', spec: '4.1.5', lesson: 4, marks: 5,
      question: 'A leisure centre gives each member an ID: two uppercase letters, a hyphen, then three or four digits, e.g. <code>GY-482</code> or <code>TR-0519</code>. Produce a Backus-Naur form (BNF) definition for a member ID.',
      markPoints: [
        'Uppercase letters defined: <code>&lt;upper&gt; ::= A|B|C|…|Y|Z</code>',
        'Digits defined: <code>&lt;digit&gt; ::= 0|1|2|3|4|5|6|7|8|9</code>',
        'Three digits and four digits as alternatives, e.g. <code>&lt;number&gt; ::= &lt;digit&gt;&lt;digit&gt;&lt;digit&gt;|&lt;digit&gt;&lt;digit&gt;&lt;digit&gt;&lt;digit&gt;</code>',
        'The hyphen as a terminal in the correct place in the sequence.',
        'Full definition with exact notation, e.g. <code>&lt;ID&gt; ::= &lt;upper&gt;&lt;upper&gt;-&lt;number&gt;</code>'
      ],
      technique: 'Characters first, small rules next, full definition last. “Three or four” is optional, so write alternatives – never [ ] or { }. Any names are fine if used consistently.'
    },
    {
      id: 'u3t4-415-e2', spec: '4.1.5', lesson: 4, marks: 4,
      question: 'A username must be a single lowercase letter, or a lowercase letter followed by one or more lowercase letters or digits. Describe the syntax diagram you would draw to define a username, saying what each part shows.',
      markPoints: [
        'A compulsory Lowercase letter box at the start.',
        'A choice (two branches) of Lowercase letter or Digit after it.',
        'A skip (null) path around that choice, so the username can stop after one letter.',
        'A loop back (with an arrow) so the letter-or-digit choice can repeat.'
      ],
      technique: 'Name each feature the mark scheme looks for: compulsory part, choice, skip arrow, and a loop with an arrow.'
    },
    {
      id: 'u3t4-415-e3', spec: '4.1.5', lesson: 4, marks: 2,
      question: 'A student says the rule <code>&lt;hour&gt; ::= &lt;digit&gt;&lt;digit&gt;</code> makes sure only the hours 00 to 23 can be entered. Explain why the student is wrong.',
      markPoints: [
        'BNF checks the format (structure) of a string, not whether the value is sensible.',
        'Any two digits match, so values such as 24 or 99 are also accepted.'
      ]
    }
  ],

  /* ================================================================= TRACING */
  traces: [
    {
      id: 'u3t4-412-t1', spec: '4.1.2', lesson: 2,
      title: 'Class diagram: what does an EBook have?',
      intro: '<p>Book is the superclass: attributes Title and Author; methods getTitle() and setAuthor(). EBook inherits from Book and adds the attribute FileSize and the method download(). For every member an EBook object has, write <strong>attribute</strong> or <strong>method</strong>, and <strong>inherited</strong> or <strong>own</strong>.</p>',
      code: 'Book:  Title, Author | getTitle(), setAuthor()\nEBook (inherits from Book):  FileSize | download()',
      columns: ['Member', 'Attribute or method', 'Inherited or own'],
      rows: [
        ['Title', 'attribute', 'inherited'],
        ['Author', 'attribute', 'inherited'],
        ['FileSize', 'attribute', 'own'],
        ['getTitle()', 'method', 'inherited'],
        ['setAuthor()', 'method', 'inherited'],
        ['download()', 'method', 'own']
      ],
      given: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0]],
      explanation: 'A subclass has everything its superclass has, plus its own: an EBook has 3 attributes and 3 methods, but only FileSize and download() are written in the EBook class.'
    },
    {
      id: 'u3t4-415-t1', spec: '4.1.5', lesson: 4,
      title: 'Testing strings against BNF: bus service codes',
      intro: '<p>A bus service code is one uppercase letter, then one or two digits, with an optional uppercase letter on the end. For each string, write <strong>valid</strong> or <strong>invalid</strong> for <code>&lt;bus&gt;</code>.</p>',
      code: '<digit> ::= 0|1|2|3|4|5|6|7|8|9\n<upper> ::= A|B|C|…|Y|Z\n<route> ::= <digit>|<digit><digit>\n<bus>   ::= <upper><route>|<upper><route><upper>',
      columns: ['String', 'Valid or invalid'],
      rows: [
        ['X5', 'valid'],
        ['X56', 'valid'],
        ['X567', 'invalid'],
        ['X56N', 'valid'],
        ['5X', 'invalid'],
        ['XN5', 'invalid'],
        ['X5N', 'valid'],
        ['x5', 'invalid']
      ],
      given: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [6, 0], [7, 0]],
      explanation: 'X567 has three digits, and its last character is not a letter, so neither choice fits. 5X and XN5 have the parts in the wrong order. x5 starts with a lowercase letter, which is not in <code>&lt;upper&gt;</code>. X5N is valid: one digit, then the optional letter.'
    },
    {
      id: 'u3t4-415-t2', spec: '4.1.5', lesson: 4,
      title: 'Recursive rules: integers, signed numbers and decimals',
      intro: '<p>Test each string against all three rules. Write <strong>yes</strong> if it matches the rule and <strong>no</strong> if it does not. Remember that <code>&lt;int&gt;</code> is recursive: one or more digits.</p>',
      code: '<digit>  ::= 0|1|2|3|4|5|6|7|8|9\n<sign>   ::= +|-\n<int>    ::= <digit>|<digit><int>\n<signed> ::= <int>|<sign><int>\n<dec>    ::= <signed>|<signed>.<int>',
      columns: ['String', 'Matches <int>?', 'Matches <signed>?', 'Matches <dec>?'],
      rows: [
        ['42', 'yes', 'yes', 'yes'],
        ['-42', 'no', 'yes', 'yes'],
        ['+-4', 'no', 'no', 'no'],
        ['4.5', 'no', 'no', 'yes'],
        ['-0.25', 'no', 'no', 'yes'],
        ['.5', 'no', 'no', 'no'],
        ['7.', 'no', 'no', 'no'],
        ['007', 'yes', 'yes', 'yes'],
        ['3.1.4', 'no', 'no', 'no']
      ],
      given: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [6, 0], [7, 0], [8, 0]],
      explanation: 'Every <code>&lt;int&gt;</code> is also a <code>&lt;signed&gt;</code>, and every <code>&lt;signed&gt;</code> is also a <code>&lt;dec&gt;</code>. +-4 has two signs; .5 has nothing before the point and 7. nothing after it; 3.1.4 has two points. 007 is valid: BNF checks the format, not the value.'
    }
  ]
});
