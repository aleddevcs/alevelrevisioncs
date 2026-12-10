/*
 * Revision: Unit 1, Topic 8 – The operating system.
 * Written only from the Topic 8 lesson resources (resources/unit1/topic8), Lessons 1–2: the slides,
 * workbooks, quizzes, exam practice sheets and Teams posts. Items are in specification order; every
 * item has `spec` and `lesson`. Lesson 3 (modes of operation, HCI) has not been taught yet, so it is
 * not included. Scenarios and questions are our own; none is copied from the lesson quizzes or sheets.
 */
RS.content.registerTopic({
  id: 'u1-t8',
  unit: 1,
  topic: 8,
  title: 'The operating system',
  icon: 'cpu',
  colour: 'cyan',
  summary: 'How the operating system kernel manages peripherals, memory, processes and backing store; the interface between user and hardware; hierarchical directories and file attributes; utility software, fragmentation and defragmentation.',
  keywords: ['operating system', 'kernel', 'peripheral', 'spooling', 'print queue', 'buffer', 'memory protection', 'virtual memory', 'process', 'multi-tasking', 'time slice', 'backing store', 'file system', 'GUI', 'CLI', 'WIMP', 'voice', 'touch', 'force feedback', 'VR', 'AR', 'system call', 'API', 'directory', 'root', 'subdirectory', 'path', 'absolute path', 'relative path', 'file attribute', 'archive', 'system', 'hidden', 'read-only', 'utility software', 'defragmentation', 'fragmentation', 'compression', 'task management', 'disk scanning', 'anti-virus', 'firewall', 'backup', 'SSD', 'hard disk'],
  specRefs: [
    'Lesson 1 – 8.1.1 the kernel managing resources; 8.2.1 providing an interface',
    'Lesson 2 – 8.3.1 hierarchical directories and file attributes; 8.4.1 utility software'
  ],

  /* =================================================================== NOTES */
  notes: [
    /* ---------- 8.1.1 ---------- */
    {
      spec: '8.1.1', lesson: 1,
      heading: 'The kernel and its five jobs',
      html: '<p>The <strong>kernel</strong> is the core of the operating system. Programs never drive the hardware themselves – the kernel manages the computer’s resources for them, so that everything runs safely and efficiently.</p>' +
        '<table><thead><tr><th scope="col">Job</th><th scope="col">What the operating system does</th></tr></thead><tbody>' +
        '<tr><td>Peripherals</td><td>Sends output to devices (printer, monitor) and receives input from devices (keyboard, mouse). Manages network communication between devices.</td></tr>' +
        '<tr><td>Spooling</td><td>Stores jobs temporarily – on disk, in memory, in a queue or in a buffer – so a slow device deals with them in order.</td></tr>' +
        '<tr><td>Memory</td><td>Keeps each program in its own locations, gives each enough memory, and uses virtual memory when RAM runs out.</td></tr>' +
        '<tr><td>Processes</td><td>Shares the CPU between processes so they do not interfere with each other or crash.</td></tr>' +
        '<tr><td>Backing store</td><td>Stores and retrieves data on disk correctly, maintains a file system, organises files in directories and offers compression.</td></tr>' +
        '</tbody></table>' +
        '<p><strong>In the exam</strong> write “operating system”, not just “kernel” or “the OS”.</p>'
    },
    {
      spec: '8.1.1', lesson: 1,
      heading: 'Peripherals and spooling',
      points: [
        'The operating system <strong>communicates with peripherals</strong>: it sends output to the printer and monitor, and takes input from the keyboard and mouse.',
        'It manages <strong>network communication</strong>, for example between several PCs and one shared printer.',
        '<strong>Spooling:</strong> data such as print jobs is stored temporarily (on disk, in memory, in a queue or buffer) so a slow device can work through the jobs in order.',
        'Why it helps: each PC hands over its job and is free again straight away, instead of waiting for the printer.',
        'Example: three people press Print in the same second – the jobs wait in the spool queue and print one after another.'
      ]
    },
    {
      spec: '8.1.1', lesson: 1,
      heading: 'Memory management',
      points: [
        '<strong>Correct locations (memory protection):</strong> every program and its data, including the operating system itself, has its own part of RAM. They never share a location, so one program cannot overwrite another.',
        '<strong>Enough memory:</strong> each running program is given the amount of memory it needs.',
        '<strong>Virtual memory:</strong> if RAM is not big enough, part of the hard drive is used as extra memory.',
        'Example: RAM has 0.3 GB free but a new program needs 0.5 GB – the operating system uses 0.2 GB of the disk as virtual memory.'
      ]
    },
    {
      spec: '8.1.1', lesson: 1,
      heading: 'Processes, multi-tasking and backing store',
      points: [
        'A <strong>process</strong> is a program that is running. The operating system makes sure processes can use the CPU <strong>without interfering with each other or crashing</strong>.',
        'With one CPU core, each process gets a very short turn (a <strong>time slice</strong>), then the next one does.',
        'On a <strong>multi-tasking</strong> operating system the turns are so short that all the tasks <strong>appear to run at the same time</strong>.',
        'If one program freezes, the others still get their turns of CPU time.',
        '<strong>Backing store:</strong> the operating system makes sure data is stored on, and retrieved from, any disk drive correctly; creates and maintains a file system such as FAT or NTFS; organises files in a hierarchical directory; and can compress files to save space.'
      ]
    },
    /* ---------- 8.2.1 ---------- */
    {
      spec: '8.2.1', lesson: 1,
      heading: 'GUI and CLI',
      html: '<table><thead><tr><th scope="col"></th><th scope="col">GUI (graphical user interface)</th><th scope="col">CLI (command-line interface)</th></tr></thead><tbody>' +
        '<tr><td>How it works</td><td>Windows, icons, menus and a pointer (WIMP)</td><td>The user types commands</td></tr>' +
        '<tr><td>Strength</td><td>Meaningful icons and drop-down menus mean little or no typing, so it is easy for newcomers to learn</td><td>Powerful and fast for experts, who get more control – one command can act on many files</td></tr>' +
        '<tr><td>Weakness</td><td>Slower for repetitive jobs on many files</td><td>The user must know the commands</td></tr>' +
        '</tbody></table>'
    },
    {
      spec: '8.2.1', lesson: 1,
      heading: 'Other ways to use a computer',
      points: [
        '<strong>Voice:</strong> the user speaks commands or enters data by speech – useful when typing is hard.',
        '<strong>Touch:</strong> tap, swipe and pinch on the screen – natural gestures, no keyboard or mouse needed.',
        '<strong>Force feedback (haptic):</strong> the user feels vibration or resistance.',
        '<strong>Virtual reality (VR):</strong> a headset places the user inside a virtual world; sensors turn body movement into changes in that world.',
        '<strong>Augmented reality (AR):</strong> extra details are overlaid on a live camera view or on glass.'
      ]
    },
    {
      spec: '8.2.1', lesson: 1,
      heading: 'What else the interface does',
      points: [
        '<strong>Customisation</strong> – change colours, layout and accessibility options.',
        '<strong>System settings</strong> – reach the settings for the hardware.',
        '<strong>File actions</strong> – copy, move, delete, sort and search files and folders.',
        '<strong>Shortcuts</strong> – one-click access to programs and folders.',
        '<strong>Security</strong> – passwords and access permissions control who can use the computer or its files.',
        '<strong>Multiple windows</strong> – open several programs and switch between them.',
        '<strong>Messages</strong> – error, warning and help messages.',
        '<strong>System calls:</strong> programs do not talk to the hardware directly; they ask the operating system through its API (open a file, reserve memory, start a process). Programmers then never need to write code for each model of hardware.'
      ]
    },
    {
      spec: '8.2.1', lesson: 1,
      heading: 'Point · reason · example',
      html: '<p>Long answers are marked one mark per <strong>different</strong> point. Make every point count by saying what the operating system does, why that helps, and where you see it.</p>' +
        '<ul><li><strong>Point:</strong> the operating system gives each program its own locations in RAM.</li>' +
        '<li><strong>Reason:</strong> so one program cannot overwrite another, and one crash does not bring down the rest.</li>' +
        '<li><strong>Example:</strong> a word processor and a browser each keep their own part of the 8 GB.</li></ul>' +
        '<p>A 10-mark “resources and interface” question is marked in bands: the top band needs detailed points from <strong>both</strong> resources and the interface.</p>'
    },
    /* ---------- 8.3.1 ---------- */
    {
      spec: '8.3.1', lesson: 2,
      heading: 'The hierarchical directory',
      html: '<p>Files are organised in a tree of folders inside folders.</p>' +
        '<pre>C:\\ (root)\n├─ Drama\n│  ├─ Shows\n│  │  ├─ Winter\n│  │  │  └─ script.docx\n│  │  └─ Summer\n│  │     └─ script.docx\n│  └─ Costumes\n│     └─ sizes.xlsx\n└─ Windows</pre>' +
        '<ul><li><strong>Root directory:</strong> the top of the tree, such as <code>C:\\</code> (or <code>/</code> on Linux).</li>' +
        '<li><strong>Subdirectory (folder):</strong> a folder inside another folder that groups files together.</li>' +
        '<li><strong>Files:</strong> the lowest level; they live inside folders.</li>' +
        '<li><strong>Path:</strong> the unique address of a file or folder in the tree.</li>' +
        '<li><strong>Absolute path:</strong> starts at the root – <code>C:\\Drama\\Shows\\Winter\\script.docx</code>.</li>' +
        '<li><strong>Relative path:</strong> starts from the current folder – from <code>C:\\Drama\\Shows</code> it is <code>Winter\\script.docx</code>.</li>' +
        '<li>Users move around the tree with a file manager (GUI) or typed commands (CLI).</li></ul>'
    },
    {
      spec: '8.3.1', lesson: 2,
      heading: 'Why use a hierarchy?',
      points: [
        '<strong>Organisation:</strong> related files are grouped together, so they are easier and quicker to find.',
        '<strong>Scalability:</strong> very large numbers of files can be stored without becoming a muddle.',
        '<strong>Access control:</strong> permissions can be set per folder, so some users cannot open some folders.',
        '<strong>Efficient file management:</strong> two files can share a name in different folders, and the path shows which is meant; searching and shortcuts help find files quickly.'
      ]
    },
    {
      spec: '8.3.1', lesson: 2,
      heading: 'File attributes',
      html: '<p>A <strong>file attribute</strong> is a property of a file (metadata) that tells the operating system how to treat it.</p>' +
        '<table><thead><tr><th scope="col">Attribute</th><th scope="col">Meaning</th><th scope="col">Example</th></tr></thead><tbody>' +
        '<tr><td>Archive</td><td>No longer in regular use, but may be required later</td><td>Last year’s show programme</td></tr>' +
        '<tr><td>System</td><td>Used only by the operating system</td><td>A device driver or critical configuration file</td></tr>' +
        '<tr><td>Hidden</td><td>The user cannot see the file in normal use, so it is not changed or deleted by accident</td><td>A settings file</td></tr>' +
        '<tr><td>Read-only</td><td>The file can be opened and read but not changed or overwritten</td><td>A signed policy document</td></tr>' +
        '</tbody></table>' +
        '<p>If a question gives you one attribute, do not use it in your answer – it earns nothing.</p>'
    },
    /* ---------- 8.4.1 ---------- */
    {
      spec: '8.4.1', lesson: 2,
      heading: 'Utility software',
      html: '<p><strong>Utility software</strong> is programs that maintain, protect and improve the computer, apart from the operating system itself.</p>' +
        '<table><thead><tr><th scope="col">Utility</th><th scope="col">What it does</th><th scope="col">Why it helps</th></tr></thead><tbody>' +
        '<tr><td>Defragmentation</td><td>Rearranges fragmented files so each file’s pieces are stored together</td><td>Files open faster on a hard disk because the read/write head moves less</td></tr>' +
        '<tr><td>Compression</td><td>Makes files smaller</td><td>Saves disk space; files are quicker to send and download</td></tr>' +
        '<tr><td>Task management</td><td>Shows the programs and processes running and how much CPU and disk each uses</td><td>Lets the user end a program that has frozen or is using too many resources</td></tr>' +
        '<tr><td>Disk scanning and repair</td><td>Finds and fixes disk errors such as bad sectors or a damaged file system</td><td>Keeps stored data accurate and stops damage spreading</td></tr>' +
        '<tr><td>Anti-virus</td><td>Scans the system for viruses, malware and other malicious software</td><td>Protects data from being corrupted, stolen or deleted</td></tr>' +
        '<tr><td>Firewall</td><td>Monitors and filters traffic into and out of the network connection</td><td>Stops unauthorised access and hacking attempts</td></tr>' +
        '<tr><td>Backup</td><td>Makes a copy of files so they can be stored safely and restored</td><td>Data can be recovered after a failure, accidental deletion or corruption</td></tr>' +
        '</tbody></table>'
    },
    {
      spec: '8.4.1', lesson: 2,
      heading: 'Fragmentation and defragmentation',
      points: [
        '<strong>Fragmentation:</strong> a file is stored in pieces in different places on the disk. It builds up as files are saved, edited and deleted, because a file may not fit in one gap.',
        'On a <strong>hard disk drive</strong> the actuator arm moves the read/write head across the spinning platter. To read a fragmented file the head has to jump between the pieces, which takes time.',
        '<strong>Defragmentation</strong> rearranges the pieces so each file is stored together (and the free space is joined up). The head moves less, so files open faster.',
        'A <strong>solid state drive</strong> has no moving parts, so scattered pieces do not slow it down. Defragmentation only helps a hard disk.'
      ]
    },
    {
      spec: '8.4.1', lesson: 2,
      heading: 'Backup or archive?',
      points: [
        '<strong>Backup:</strong> a copy of files kept so they can be restored if the original is lost, damaged or deleted – for example, a club’s contact list copied to a USB stick.',
        '<strong>Archive:</strong> a file no longer in regular use that may be needed later – for example, last year’s accounts.',
        'The word “archive” can mean both the attribute and storing old files away, so say which meaning you intend.'
      ]
    }
  ],

  /* ========================================================== MISCONCEPTIONS */
  misconceptions: [
    { spec: '8.1.1', lesson: 1, wrong: 'Spooling makes the printer print faster.', right: 'Spooling stores the jobs in a queue so the printer works through them in order and the computers are free to carry on. The printer is no faster.' },
    { spec: '8.1.1', lesson: 1, wrong: 'Multi-tasking means the programs really run at the same time on one core.', right: 'With one core the CPU gives each process a very short turn in rotation. The turns are so short that the programs only appear to run at once.' },
    { spec: '8.1.1', lesson: 1, wrong: 'Virtual memory is extra RAM.', right: 'Virtual memory is part of the hard drive used as if it were memory when RAM is full. It is much slower than RAM.' },
    { spec: '8.2.1', lesson: 1, wrong: 'A CLI is always the best interface because it gives the most control.', right: 'A CLI suits experts who know the commands. A newcomer is better served by a GUI, whose icons and menus show what each option does.' },
    { spec: '8.3.1', lesson: 2, wrong: 'An absolute path starts from the folder you are in.', right: 'An absolute path starts at the root directory. A path that starts from the current folder is a relative path.' },
    { spec: '8.4.1', lesson: 2, wrong: 'Defragmenting an SSD makes it faster.', right: 'An SSD has no moving read/write head, so fragmentation does not slow it. Defragmentation only helps a hard disk drive.' },
    { spec: '8.4.1', lesson: 2, wrong: 'A backup and an archive are the same thing.', right: 'A backup is a copy kept so data can be restored. An archive is a file no longer in regular use that may be needed later.' }
  ],

  /* ===================================================== EXAM TECHNIQUE (from the lessons) */
  examTips: [
    { spec: '8.1.1', lesson: 1, text: 'Write “operating system” in your answer, not just “kernel” or “OS”.' },
    { spec: '8.1.1', lesson: 1, text: 'Each different point earns one mark – saying the same point twice still earns one. Give a point, a reason and an example.' },
    { spec: '8.2.1', lesson: 1, text: 'In a 10-mark question about looking after the hardware and giving people a way to use it, the top band needs points from both resources and the interface.' },
    { spec: '8.3.1', lesson: 2, text: '“Name and describe” earns one mark for the name and one for the description. If the question gives you an attribute, choose different ones.' },
    { spec: '8.3.1', lesson: 2, text: 'A directory diagram needs a labelled root, folders with at least two levels, and files at the bottom.' },
    { spec: '8.4.1', lesson: 2, text: 'Read the command word: State is a short fact; Describe says what it is; Explain needs a point and a reason (“it does X, so Y”).' },
    { spec: '8.4.1', lesson: 2, text: 'A utility named with no use earns nothing. For each utility, say what it does and why that helps in the scenario.' }
  ],

  /* ============================================================== FLASHCARDS */
  flashcards: [
    /* 8.1.1 */
    { id: 'u1t8-811-fc1', spec: '8.1.1', lesson: 1, front: 'Kernel?', back: 'The core of the operating system, which manages the computer’s resources: peripherals, memory, processes and backing store.' },
    { id: 'u1t8-811-fc2', spec: '8.1.1', lesson: 1, front: 'Spooling?', back: 'Storing data such as print jobs temporarily, in a queue or buffer on disk or in memory, so a slow device can deal with the jobs in order.' },
    { id: 'u1t8-811-fc3', spec: '8.1.1', lesson: 1, front: 'Memory protection?', back: 'Each program and its data, including the operating system, is kept in its own locations in RAM so one cannot overwrite another.' },
    { id: 'u1t8-811-fc4', spec: '8.1.1', lesson: 1, front: 'Virtual memory?', back: 'Part of the hard drive used as extra memory when RAM is not big enough.' },
    { id: 'u1t8-811-fc5', spec: '8.1.1', lesson: 1, front: 'Multi-tasking?', back: 'The operating system gives each process very short turns on the CPU, so several tasks appear to run at the same time.' },
    { id: 'u1t8-811-fc6', spec: '8.1.1', lesson: 1, front: 'Four backing store jobs of the operating system?', back: 'Store and retrieve data on disk correctly; create and maintain a file system (FAT, NTFS); organise files in a hierarchical directory; compress files to save space.' },
    /* 8.2.1 */
    { id: 'u1t8-821-fc1', spec: '8.2.1', lesson: 1, front: 'GUI?', back: 'Graphical user interface: windows, icons, menus and a pointer (WIMP). Little or no typing, so easy for newcomers.' },
    { id: 'u1t8-821-fc2', spec: '8.2.1', lesson: 1, front: 'CLI?', back: 'Command-line interface: the user types commands. Fast and powerful for experts, but they must know the commands.' },
    { id: 'u1t8-821-fc3', spec: '8.2.1', lesson: 1, front: 'AR vs VR?', back: 'AR overlays details on a live camera view or on glass. VR uses a headset to place the user inside a virtual world.' },
    { id: 'u1t8-821-fc4', spec: '8.2.1', lesson: 1, front: 'Force feedback?', back: 'Haptic feedback: the user feels vibration or resistance.' },
    { id: 'u1t8-821-fc5', spec: '8.2.1', lesson: 1, front: 'System call?', back: 'A request a program makes to the operating system through its API – for example open a file, reserve memory or start a process – instead of using the hardware directly.' },
    /* 8.3.1 */
    { id: 'u1t8-831-fc1', spec: '8.3.1', lesson: 2, front: 'Root directory?', back: 'The top level of the directory tree, for example C:\\ or /.' },
    { id: 'u1t8-831-fc2', spec: '8.3.1', lesson: 2, front: 'Absolute path vs relative path?', back: 'An absolute path starts at the root directory. A relative path starts from the current folder.' },
    { id: 'u1t8-831-fc3', spec: '8.3.1', lesson: 2, front: 'Four advantages of a hierarchical directory?', back: 'Organisation, scalability, access control (permissions per folder) and efficient file management (same names in different folders, search, shortcuts).' },
    { id: 'u1t8-831-fc4', spec: '8.3.1', lesson: 2, front: 'File attribute?', back: 'A property of a file (metadata) that tells the operating system how to treat it.' },
    { id: 'u1t8-831-fc5', spec: '8.3.1', lesson: 2, front: 'Archive, system, hidden, read-only?', back: 'Archive: not in regular use, may be needed later. System: used only by the operating system. Hidden: not visible in normal use. Read-only: can be read but not changed.' },
    /* 8.4.1 */
    { id: 'u1t8-841-fc1', spec: '8.4.1', lesson: 2, front: 'Utility software?', back: 'Programs that maintain, protect and improve the computer, apart from the operating system itself.' },
    { id: 'u1t8-841-fc2', spec: '8.4.1', lesson: 2, front: 'The seven utilities?', back: 'Defragmentation, compression, task management, disk scanning and repair, anti-virus, firewall, backup.' },
    { id: 'u1t8-841-fc3', spec: '8.4.1', lesson: 2, front: 'Fragmentation?', back: 'A file is stored in pieces in different places on the disk.' },
    { id: 'u1t8-841-fc4', spec: '8.4.1', lesson: 2, front: 'Why does defragmentation speed up a hard disk?', back: 'Each file’s pieces are stored together, so the read/write head moves less and files open faster.' },
    { id: 'u1t8-841-fc5', spec: '8.4.1', lesson: 2, front: 'Firewall?', back: 'Monitors and filters traffic into and out of the computer’s network connection, stopping unauthorised access.' },
    { id: 'u1t8-841-fc6', spec: '8.4.1', lesson: 2, front: 'Why not defragment an SSD?', back: 'It has no moving read/write head, so scattered pieces do not slow it down.' }
  ],

  /* =============================================================== QUESTIONS */
  questions: [
    /* ---------- 8.1.1 ---------- */
    {
      id: 'u1t8-811-q1', spec: '8.1.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'What is meant by <strong>spooling</strong>?',
      options: ['Storing jobs temporarily in a queue or buffer so a slow device can deal with them in order', 'Sending a job straight to the printer as soon as it is created', 'Keeping every document on disk permanently', 'Using part of the hard drive as extra RAM'],
      answer: 0,
      feedback: ['', 'Spooling is the opposite – the job is stored first, so the computer does not wait for the device.', 'The jobs are only stored until the device has dealt with them.', 'That is virtual memory.'],
      explanation: 'Spooling stores data such as print jobs temporarily (on disk, in memory, in a queue or buffer) so a slow device can work through them in order.'
    },
    {
      id: 'u1t8-811-q2', spec: '8.1.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A sports centre office has six PCs sharing one printer. Two staff send long reports at the same moment. How does the operating system handle this?',
      options: ['It stores both jobs in a spool queue; the printer prints them in turn and both PCs can carry on working', 'It cancels the second job', 'It makes the printer print both reports at twice the speed', 'It freezes the second PC until the first report has printed'],
      answer: 0,
      feedback: ['', 'No job is lost – it waits in the queue.', 'Spooling does not change the printer’s speed.', 'The point of spooling is that neither PC has to wait.'],
      explanation: 'Spooling queues the jobs so the one printer works through them in order, and each PC is free again as soon as its job is stored.'
    },
    {
      id: 'u1t8-811-q3', spec: '8.1.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A laptop has 8 GB of RAM. The running programs use 7.6 GB and a video editor needs another 1 GB. What does the operating system do?',
      options: ['Uses part of the hard drive as virtual memory for the amount that does not fit', 'Overwrites another program’s memory to make room', 'Compresses the video editor so it fits', 'Moves the video editor into the CPU cache'],
      answer: 0,
      feedback: ['', 'Memory protection stops one program overwriting another.', 'Compression saves disk space; it does not make RAM bigger.', 'Cache is far too small and is not managed this way.'],
      explanation: 'Only 0.4 GB of RAM is free, so the operating system uses about 0.6 GB of the hard drive as virtual memory.'
    },
    {
      id: 'u1t8-811-q4', spec: '8.1.1', lesson: 1, type: 'input', skill: 'recall',
      question: 'What name is given to the part of the hard drive used as extra memory when RAM is full? (two words)',
      accept: ['virtual memory'],
      explanation: 'Virtual memory: part of the disk acts as extra memory when RAM is not big enough.'
    },
    {
      id: 'u1t8-811-q5', spec: '8.1.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'One CPU core runs a music player, a browser and a spreadsheet. The music player freezes, but the spreadsheet keeps working. Which operating system job explains this?',
      options: ['Process management – each process gets its own turns of CPU time without interfering with the others', 'Spooling – the frozen program is put in a queue', 'Backing store – the spreadsheet is saved to disk', 'Peripheral management – the keyboard still works'],
      answer: 0,
      feedback: ['', 'Spooling queues jobs for slow devices such as printers.', 'Saving files does not keep a program running.', 'The keyboard working does not explain why the spreadsheet still gets CPU time.'],
      explanation: 'The operating system shares the CPU between processes so they do not interfere with each other or crash each other.'
    },
    {
      id: 'u1t8-811-q6', spec: '8.1.1', lesson: 1, type: 'mcq', skill: 'technique',
      question: 'Which sentence would earn a mark for “Explain how the operating system manages memory”?',
      options: ['The operating system keeps each program in its own locations in RAM, so one program cannot overwrite another', 'The operating system manages memory', 'The kernel uses RAM', 'Memory protection'],
      answer: 0,
      feedback: ['', 'This just repeats the question – there is no detail or reason.', 'Too vague, and the mark scheme wants “operating system”.', 'A bare term with no description does not earn the mark.'],
      explanation: 'A mark needs a point with its reason: what the operating system does and why that helps.'
    },
    /* ---------- 8.2.1 ---------- */
    {
      id: 'u1t8-821-q1', spec: '8.2.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'What does <strong>WIMP</strong> stand for in a GUI?',
      options: ['Windows, icons, menus, pointer', 'Words, instructions, menus, programs', 'Windows, input, memory, processes', 'Wireless, internet, mouse, printer'],
      answer: 0,
      feedback: ['', 'A GUI is graphical – icons replace typed instructions.', 'Input, memory and processes are not parts of the interface.', 'These are devices, not parts of a GUI.'],
      explanation: 'A GUI uses windows, icons, menus and a pointer, so the user needs little or no typing.'
    },
    {
      id: 'u1t8-821-q2', spec: '8.2.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A network manager must change the permissions on 2,000 files tonight. Which interface suits them best?',
      options: ['A CLI, because one typed command can act on many files at once', 'A GUI, because each file can be clicked in turn', 'Touch, because gestures feel natural', 'VR, because it is immersive'],
      answer: 0,
      feedback: ['', 'Clicking 2,000 files one at a time would take far too long.', 'Touch is no quicker for bulk file jobs.', 'VR does not help with file management.'],
      explanation: 'A CLI is fast and powerful for an expert who knows the commands – one command can apply to many files.'
    },
    {
      id: 'u1t8-821-q3', spec: '8.2.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A museum app shows the name and date of each painting on top of the live camera view when a visitor points their phone at it. Which type of interface is this?',
      options: ['Augmented reality', 'Virtual reality', 'Force feedback', 'Command-line interface'],
      answer: 0,
      feedback: ['', 'VR places the user inside a completely virtual world with a headset.', 'Force feedback is about feeling vibration or resistance.', 'Nothing is typed here.'],
      explanation: 'AR overlays extra details on a live camera view or on glass.'
    },
    {
      id: 'u1t8-821-q4', spec: '8.2.1', lesson: 1, type: 'input', skill: 'recall',
      question: 'Programs ask the operating system to open files or reserve memory through its application programming interface. What is its three-letter abbreviation?',
      accept: ['API'],
      explanation: 'The API (application programming interface) lets programs make system calls, so they never talk to the hardware directly.'
    },
    {
      id: 'u1t8-821-q5', spec: '8.2.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Which interface feature lets a user with poor eyesight make text larger and change the colours on screen?',
      options: ['Customisation', 'Spooling', 'Multiple windows', 'Shortcuts'],
      answer: 0,
      feedback: ['', 'Spooling is about queuing jobs for a device.', 'Multiple windows lets the user switch between programs.', 'Shortcuts give one-click access to programs and folders.'],
      explanation: 'Customisation lets users change colours, layout and accessibility options.'
    },
    {
      id: 'u1t8-821-q6', spec: '8.2.1', lesson: 1, type: 'mcq', skill: 'technique',
      question: 'A 10-mark question asks how the operating system looks after the hardware <em>and</em> gives people a way to use it. Which plan gives the best chance of the top band?',
      options: ['Eight or more different points covering both resource management and the interface, each with a reason or example', 'Ten points all about the GUI', 'A list of ten key terms', 'Two points described in great detail'],
      answer: 0,
      feedback: ['', 'The top band needs both resources and the interface.', 'Bare terms with no description earn little.', 'Banded marking rewards a range of detailed points, not just two.'],
      explanation: 'The top band needs a balanced, well-organised answer with detailed points on both resources and the interface.'
    },
    /* ---------- 8.3.1 ---------- */
    {
      id: 'u1t8-831-q1', spec: '8.3.1', lesson: 2, type: 'mcq', skill: 'recall',
      question: 'Which is the best definition of a <strong>relative path</strong>?',
      options: ['A path that starts from the current folder', 'A path that starts at the root directory', 'The top level of the directory tree', 'A shortcut to a file on the desktop'],
      answer: 0,
      feedback: ['', 'That is an absolute path.', 'That is the root directory.', 'A shortcut is not a path definition.'],
      explanation: 'A relative path starts from the current folder; an absolute path starts at the root.'
    },
    {
      id: 'u1t8-831-q2', spec: '8.3.1', lesson: 2, type: 'input', skill: 'application',
      question: 'A file called <code>kit.xlsx</code> is in the folder <code>Under12</code>, which is in <code>Teams</code>, which is in <code>Club</code> on drive <code>C:\\</code>. Write its absolute path.',
      accept: ['C:\\Club\\Teams\\Under12\\kit.xlsx'],
      ignoreSpaces: true,
      explanation: 'An absolute path starts at the root: C:\\Club\\Teams\\Under12\\kit.xlsx.'
    },
    {
      id: 'u1t8-831-q3', spec: '8.3.1', lesson: 2, type: 'input', skill: 'application',
      question: 'The current folder is <code>C:\\Club\\Teams</code>. Write the relative path to <code>C:\\Club\\Teams\\Under12\\kit.xlsx</code>.',
      accept: ['Under12\\kit.xlsx', '.\\Under12\\kit.xlsx'],
      ignoreSpaces: true,
      explanation: 'A relative path starts from the current folder, so it is Under12\\kit.xlsx.'
    },
    {
      id: 'u1t8-831-q4', spec: '8.3.1', lesson: 2, type: 'mcq', skill: 'application',
      question: 'A football club’s volunteers can open the Fixtures folder but not the Accounts folder. Which advantage of a hierarchical directory is this?',
      options: ['Access control', 'Scalability', 'Compression', 'Fragmentation'],
      answer: 0,
      feedback: ['', 'Scalability is about storing large numbers of files without a muddle.', 'Compression makes files smaller; it is a utility.', 'Fragmentation is files stored in pieces on a disk.'],
      explanation: 'Permissions can be set per folder, so some users cannot open some folders.'
    },
    {
      id: 'u1t8-831-q5', spec: '8.3.1', lesson: 2, type: 'mcq', skill: 'application',
      question: 'A printer driver must never be changed by ordinary users and is used only by the operating system. Which attribute suits it?',
      options: ['System', 'Archive', 'Read-only', 'Compressed'],
      answer: 0,
      feedback: ['', 'Archive is for files no longer in regular use.', 'Read-only stops changes, but the file is still for users to read – this one is used only by the operating system.', 'Compressed is not one of the attributes taught.'],
      explanation: 'The system attribute marks a file used only by the operating system, such as a device driver.'
    },
    {
      id: 'u1t8-831-q6', spec: '8.3.1', lesson: 2, type: 'mcq', skill: 'technique',
      question: '“A club’s rules document has the hidden attribute. Name and describe two other file attributes. [4]” Which answer earns all 4 marks?',
      options: ['Archive: no longer in regular use but may be needed later. Read-only: can be opened but not changed.', 'Hidden: the user cannot see it. Archive: kept for later.', 'Archive and system.', 'System: used by the computer. System files are important.'],
      answer: 0,
      feedback: ['', 'Hidden is given in the question, so it earns nothing.', 'Names alone earn the name marks but no description marks.', 'One attribute described twice earns at most 2 marks.'],
      explanation: 'One mark for each name and one for each description, and never use the attribute the question has given you.'
    },
    /* ---------- 8.4.1 ---------- */
    {
      id: 'u1t8-841-q1', spec: '8.4.1', lesson: 2, type: 'mcq', skill: 'recall',
      question: 'What is meant by <strong>fragmentation</strong>?',
      options: ['A file is stored in pieces in different places on the disk', 'A file is made smaller to save space', 'A file is copied so it can be restored', 'A file is hidden from the user'],
      answer: 0,
      feedback: ['', 'That is compression.', 'That is a backup.', 'That is the hidden attribute.'],
      explanation: 'Fragmentation: the parts of a file are not stored next to each other on the disk.'
    },
    {
      id: 'u1t8-841-q2', spec: '8.4.1', lesson: 2, type: 'mcq', skill: 'application',
      question: 'A program has frozen and is using 98% of the CPU, so everything else is slow. Which utility should the user open?',
      options: ['Task management', 'Defragmentation', 'Backup', 'Firewall'],
      answer: 0,
      feedback: ['', 'Defragmentation rearranges files on a hard disk; it cannot stop a program.', 'A backup copies files; it does not end a process.', 'A firewall filters network traffic.'],
      explanation: 'Task management shows each process’s CPU and disk use and lets the user end one that has frozen.'
    },
    {
      id: 'u1t8-841-q3', spec: '8.4.1', lesson: 2, type: 'mcq', skill: 'application',
      question: 'A photographer’s 60 MB album is too big to attach to an email. Which utility helps?',
      options: ['Compression', 'Disk scanning and repair', 'Anti-virus', 'Task management'],
      answer: 0,
      feedback: ['', 'That fixes disk errors; it does not make files smaller.', 'Anti-virus scans for malicious software.', 'Task management deals with running programs.'],
      explanation: 'Compression makes files smaller, saving space and making them quicker to send.'
    },
    {
      id: 'u1t8-841-q4', spec: '8.4.1', lesson: 2, type: 'mcq', skill: 'application',
      question: 'Why would running a defragmenter on a solid state drive not speed it up?',
      options: ['An SSD has no moving read/write head, so scattered pieces do not slow it down', 'Files on an SSD can never be split into pieces', 'An SSD is always slower than a hard disk', 'An SSD stores files in the cloud'],
      answer: 0,
      feedback: ['', 'Files can be stored in pieces on an SSD – it just does not matter for speed.', 'SSDs are usually faster than hard disks.', 'An SSD is local storage.'],
      explanation: 'Fragmentation slows a hard disk because the head must move between pieces. An SSD reads electronically, so there is no head movement to save.'
    },
    {
      id: 'u1t8-841-q5', spec: '8.4.1', lesson: 2, type: 'input', skill: 'recall',
      question: 'Which utility monitors and filters the traffic coming into and going out of a computer’s network connection?',
      accept: ['firewall', 'a firewall'],
      explanation: 'A firewall filters network traffic and stops unauthorised access.'
    },
    {
      id: 'u1t8-841-q6', spec: '8.4.1', lesson: 2, type: 'mcq', skill: 'technique',
      question: '“Explain the use of a range of utility software. [5]” Which answer is most likely to earn 5 marks?',
      options: ['Five different utilities, each with what it does and why that helps', 'A list of seven utility names', 'One utility explained in great detail', 'Five sentences about how anti-virus works'],
      answer: 0,
      feedback: ['', 'A utility named with no use earns nothing.', 'One utility gives one point, however detailed.', 'Repeating one utility counts as one point.'],
      explanation: 'Point-based: one mark per different utility with its use. Choose the five that fit the scenario.'
    }
  ],

  /* ============================================================ EXAM-STYLE */
  exam: [
    {
      id: 'u1t8-811-e1', spec: '8.1.1', lesson: 1, marks: 6,
      question: 'A small dental practice has eight PCs on a network that share one printer. Explain how the operating system manages the resources of these computers.',
      markPoints: [
        'Peripherals: the operating system sends output to devices such as the printer and monitor and takes input from the keyboard and mouse.',
        'Spooling: print jobs are stored in a queue so the one printer deals with them in turn and the PCs are not left waiting.',
        'It manages network communication between the PCs and the shared printer.',
        'Memory protection: each program and its data is kept in its own locations in RAM so they cannot overwrite each other.',
        'Each program is allocated the memory it needs.',
        'Virtual memory: if RAM is full, part of the hard drive is used as extra memory.',
        'Processes: the CPU is shared between processes so they do not interfere with each other or crash.',
        'Multi-tasking: each process gets very short turns, so several appear to run at the same time.',
        'Backing store: data is stored on and retrieved from disk correctly, using a file system such as NTFS.',
        'Files are organised in a hierarchical directory, and can be compressed to save space.'
      ],
      technique: 'One mark per different point, up to 6. Give each point a reason, and link to the practice where you can.'
    },
    {
      id: 'u1t8-821-e1', spec: '8.2.1', lesson: 1, marks: 7,
      question: 'A railway station is adding a touch-screen ticket machine and a staff office PC. Discuss ways in which an operating system provides an interface between the users and the hardware.',
      markPoints: [
        'Touch: travellers tap, swipe and pinch on the screen, so the machine needs no keyboard or mouse.',
        'GUI: windows, icons, menus and a pointer mean little or no typing, so it is easy for newcomers.',
        'CLI: staff type commands – fast and powerful for experts, but they must know the commands.',
        'Voice: users speak commands or enter data by speech.',
        'Customisation: users change colours, layout or accessibility options such as text size.',
        'File actions: users copy, move, delete, sort and search files and folders.',
        'Shortcuts give one-click access to programs and folders.',
        'Security: passwords and permissions control who can use the PC or its files.',
        'Multiple windows: several programs can be open and the user can switch between them.',
        'Messages: the interface shows error, warning and help messages.'
      ],
      technique: 'One mark for each different way, up to 7. Use the scenario – touch suits the ticket machine.'
    },
    {
      id: 'u1t8-831-e1', spec: '8.3.1', lesson: 2, marks: 6,
      question: 'A school’s exam timetable has the read-only attribute. Name and describe three other file attributes.',
      markPoints: [
        'Archive (name).',
        'Archive: the file is no longer in regular use but may be needed later.',
        'System (name).',
        'System: the file is used only by the operating system, for example a device driver.',
        'Hidden (name).',
        'Hidden: the user cannot see the file in normal use, so it is not changed or deleted by accident.'
      ],
      technique: 'One mark for each name and one for each description. Read-only is given in the question, so it earns nothing.'
    },
    {
      id: 'u1t8-831-e2', spec: '8.3.1', lesson: 2, marks: 3,
      question: 'A café stores its files in a hierarchical directory. (a) State what is meant by an absolute path. [1] (b) Give two advantages of storing files in a hierarchical directory. [2]',
      markPoints: [
        '(a) A path that starts at the root directory.',
        '(b) Related files are grouped together, so they are easier and quicker to find.',
        '(b) Permissions can be set per folder, so some users cannot open some folders.',
        '(b) Large numbers of files can be stored without becoming a muddle.',
        '(b) Two files can share a name in different folders, and the path shows which is meant.'
      ],
      technique: '“State” needs a short fact only. For (b), give two different advantages.'
    },
    {
      id: 'u1t8-841-e1', spec: '8.4.1', lesson: 2, marks: 6,
      question: 'Explain what is meant by fragmentation and how defragmentation improves the performance of a hard disk drive.',
      markPoints: [
        'A file is stored in pieces in different places on the disk.',
        'It happens over time as files are saved, edited and deleted, because a file may not fit in one gap.',
        'The read/write head has to move between the pieces.',
        'This movement takes time, so the file is slower to open.',
        'Defragmentation rearranges the pieces so each file is stored together.',
        'The head moves less, so files open or load faster.',
        'The free space is joined into one block.'
      ],
      technique: 'One mark per different point, up to 6. Link each effect to the moving read/write head.'
    },
    {
      id: 'u1t8-841-e2', spec: '8.4.1', lesson: 2, marks: 5,
      context: 'A charity’s office laptop is used by volunteers who download leaflets from the internet and email newsletters to supporters.',
      question: 'Explain the use of a range of utility software on the laptop.',
      markPoints: [
        'Anti-virus scans downloaded files for malicious software, so data is not corrupted, stolen or deleted.',
        'Compression makes newsletters smaller, so they are quicker to email and take less disk space.',
        'Backup keeps a copy of the supporters list, so it can be restored if the laptop fails or is lost.',
        'Firewall filters network traffic, stopping unauthorised access and hacking attempts.',
        'Defragmentation puts each file’s pieces together on the hard disk, so files open faster.',
        'Task management shows CPU and disk use and lets a volunteer end a frozen program.',
        'Disk scanning and repair finds and fixes bad sectors, so stored data stays accurate.'
      ],
      technique: 'One mark per different utility with its use, up to 5. A utility named with no use earns nothing.'
    }
  ],

  /* ================================================================== TRACES */
  traces: [
    {
      id: 'u1t8-831-t1', spec: '8.3.1', lesson: 2,
      title: 'Absolute and relative paths',
      intro: '<p>A drama group’s laptop has the folders below. The current folder is <code>C:\\Drama</code>. For each file, write its absolute path (from the root) and its relative path (from the current folder).</p>',
      code: 'C:\\ (root)\n└─ Drama\n   ├─ Shows\n   │  ├─ Winter\n   │  │  └─ script.docx\n   │  └─ cast.xlsx\n   └─ Costumes\n      └─ sizes.xlsx',
      columns: ['File', 'Absolute path', 'Relative path from C:\\Drama'],
      rows: [
        ['script.docx', 'C:\\Drama\\Shows\\Winter\\script.docx', 'Shows\\Winter\\script.docx'],
        ['cast.xlsx', 'C:\\Drama\\Shows\\cast.xlsx', 'Shows\\cast.xlsx'],
        ['sizes.xlsx', 'C:\\Drama\\Costumes\\sizes.xlsx', 'Costumes\\sizes.xlsx']
      ],
      given: [[0, 0], [0, 1], [1, 0], [2, 0]],
      explanation: 'An absolute path always starts at the root (C:\\). A relative path starts from the current folder, so “C:\\Drama\\” is left off the front.'
    }
  ]
});
