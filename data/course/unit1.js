/* Unit 1: Fundamentals of Computer Science (AS). Lesson files are in resources/unit1/. */
RS.course.registerUnit({
  number: 1,
  level: 'AS',
  title: 'Fundamentals of Computer Science',
  assessment: 'Written examination: 2 hours · 25% of A level (62.5% of AS)',
  summary: 'Computer architecture, communication, data representation, data structures, software applications, programs, algorithms, logic, programming methodologies and the impact of computer science on society.',
  topics: [
    {
      number: 1,
      title: 'Hardware and communication',
      summary: 'Computer architecture and Von Neumann, memory and caching, parallel processing, the fetch-execute cycle, input and output, secondary storage, fragmentation, networking, protocols, handshaking and the internet.',
      spec: [
        { code: '1.1.1', lessons: [1], text: 'Identify and describe the hardware and communication elements of contemporary computer systems and how they are connected.' },
        { code: '1.2.1', lessons: [1], text: 'Identify and describe the main components of contemporary computer architecture, including Von Neumann architectures.' },
        { code: '1.2.2', lessons: [1], text: 'Describe different types of memory and caching.' },
        { code: '1.2.3', lessons: [2], text: 'Describe and explain parallel processing.' },
        { code: '1.3.1', lessons: [2], text: 'Describe the fetch-execute cycle, showing how data can be read from RAM into registers.' },
        { code: '1.4.1', lessons: [2], text: 'Describe the use of contemporary methods and their associated devices for input and output.' },
        { code: '1.4.2', lessons: [2], text: 'Explain the use of these methods and devices in contemporary computer systems and their suitability in different situations.' },
        { code: '1.5.1', lessons: [3], text: 'Compare the functional characteristics of contemporary secondary storage devices.' },
        { code: '1.6.1', lessons: [3], text: 'Explain fragmentation and its consequences, and describe the need for defragmentation.' },
        { code: '1.7.1', lessons: [3, 4], text: 'Describe networks and how they communicate.' },
        { code: '1.7.2', lessons: [4], text: 'Explain the importance of networking standards.' },
        { code: '1.7.3', lessons: [4], text: 'Describe the importance and the use of a range of contemporary protocols, including HTTP, FTP, SMTP, TCP/IP, IMAP, DHCP, UDP and wireless communication protocols.' },
        { code: '1.7.4', lessons: [4], text: 'Explain the role of handshaking.' },
        { code: '1.8.1', lessons: [4], text: 'Describe the internet in terms of a world-wide communications infrastructure.' }
      ],
      lessons: [
        {
          number: 1,
          title: 'Inside the box',
          subtitle: 'Hardware and communication elements · Computer architecture and Von Neumann · Memory and caching',
          spec: '1.1.1 · 1.2.1 · 1.2.2',
          resources: [
            { file: 'Lesson 01 - Inside the Box.pptx', title: 'Inside the box', type: 'slides' }
          ]
        },
        {
          number: 2,
          title: 'Many hands, one cycle',
          subtitle: 'Parallel processing · The fetch-execute cycle · Input and output devices',
          spec: '1.2.3 · 1.3.1 · 1.4.1 · 1.4.2',
          resources: [
            { file: 'Lesson 02 - Many Hands, One Cycle.pptx', title: 'Many hands, one cycle', type: 'slides' }
          ]
        },
        {
          number: 3,
          title: 'Storage, fragmentation and networks',
          subtitle: 'Secondary storage devices · Fragmentation and defragmentation · How networks communicate',
          spec: '1.5.1 · 1.6.1 · 1.7.1',
          resources: [
            { file: 'lesson-03-starter.html', title: 'Starter: quick retrieval of last lesson', type: 'starter' },
            { file: 'pick-the-right-storage.html', title: 'Pick the right storage', type: 'interactive' },
            { file: 'disk-fragmentation-visualiser.html', title: 'Disk fragmentation visualiser', type: 'interactive' },
            { file: 'Lesson 03 - Storage, Fragmentation and Networks.pptx', title: 'Storage, fragmentation and networks', type: 'slides' }
          ]
        },
        {
          number: 4,
          title: 'Standards, protocols, handshaking and the internet',
          subtitle: 'Network devices · Why networks need agreed rules · The protocols that run the internet · Establishing a connection · The internet as world-wide infrastructure',
          spec: '1.7.1 · 1.7.2 · 1.7.3 · 1.7.4 · 1.8.1',
          resources: [
            { file: 'lesson-04-starterT1U1.html', title: 'Starter: quick retrieval of last lesson', type: 'starter' },
            { file: 'pick-the-right-device.html', title: 'Pick the right network device', type: 'interactive' },
            { file: 'handshake-sequence-builder.html', title: 'Handshake sequence builder', type: 'interactive' },
            { file: 'Lesson 04 - Standards.pptx', title: 'Standards, protocols, handshaking and the internet', type: 'slides' }
          ]
        }
      ]
    },
    {
      number: 2,
      title: 'Logical operations',
      summary: 'Truth tables for AND, OR, NOT and XOR; logical operations in programming, including clearing registers and masking; simplifying Boolean expressions using identities and rules.',
      // The Topic 2 slides do not print spec codes; these follow the same topic.row.statement numbering as the other topics.
      spec: [
        { code: '2.1.1', lessons: [1], text: 'Draw truth tables for Boolean expressions consisting of AND, OR, NOT and XOR logical operations.' },
        { code: '2.1.2', lessons: [2], text: 'Apply logical operations to combinations of conditions in programming, including clearing registers and masking.' },
        { code: '2.1.3', lessons: [2, 3, 4], text: 'Simplify Boolean expressions using Boolean identities and rules.' }
      ],
      resources: [
        { file: 'Topic2_Logical_Operations_Cheat_Sheet.docx', title: 'Logical operations cheat sheet', type: 'cheat-sheet' }
      ],
      lessons: [
        {
          number: 1,
          title: 'Truth tables and notation',
          subtitle: 'From AND, OR, NOT and XOR to building your own truth tables from scratch',
          resources: [
            { file: 'Topic2_Lesson1_Starter_Switches.html', title: 'Starter: two switches, one bulb', type: 'starter' },
            { file: 'Topic2_Lesson1_Truth_Table_Practice.html', title: 'Truth table practice', type: 'interactive' },
            { file: 'Topic2_Lesson1_Truth_Tables.pptx', title: 'Truth tables and notation', type: 'slides' },
            { file: 'Topic2_Lesson1_Quiz.docx', title: 'Lesson 1 quiz', type: 'quiz' }
          ]
        },
        {
          number: 2,
          title: 'Masking, registers and Boolean laws',
          subtitle: 'From masking a single bit to proving the Boolean identity laws',
          resources: [
            { file: 'Topic2_Lesson2_Starter_Unit1.html', title: 'Starter: Lesson 1 recap', type: 'starter' },
            { file: 'Topic2_Lesson2_Practice.html', title: 'Lesson 2 practice', type: 'interactive' },
            { file: 'Topic2_Lesson2_Masking_Laws.pptx', title: 'Masking, registers and Boolean laws', type: 'slides' },
            { file: 'Topic2_Lesson2_Forms_Quiz.docx', title: 'Lesson 2 Forms quiz', type: 'forms-quiz' },
            { file: 'Topic2_Lesson2_Gimkit.csv', title: 'Lesson 2 Gimkit', type: 'gimkit' }
          ]
        },
        {
          number: 3,
          title: 'Distribution, factoring and absorption',
          subtitle: 'From expanding brackets to proving absorption step by step',
          resources: [
            { file: 'Topic2_Lesson3_Starter_Unit 1.html', title: 'Starter: Lesson 2 recap', type: 'starter' },
            { file: 'Topic2_Lesson3_Practice_Unit 1.html', title: 'Lesson 3 practice', type: 'interactive' },
            { file: 'Topic2_Lesson3_Distribution_Absorption.pptx', title: 'Distribution, factoring and absorption', type: 'slides' },
            { file: 'Topic2_Lesson3_Forms_Quiz.docx', title: 'Lesson 3 Forms quiz', type: 'forms-quiz' },
            { file: 'Topic2_Lesson3_Gimkit.csv', title: 'Lesson 3 Gimkit', type: 'gimkit' }
          ]
        },
        {
          number: 4,
          title: 'Bringing it all together',
          subtitle: 'The full toolkit, modelled past-paper questions, and getting exam-ready',
          resources: [
            { file: 'Topic2_Lesson4_Starter.html', title: 'Starter: Lesson 3 recap', type: 'starter' },
            { file: 'Topic2_Lesson4_Practice_Unit1.html', title: 'Lesson 4 practice', type: 'interactive' },
            { file: 'Topic2_Lesson4_Consolidation.pptx', title: 'Bringing it all together', type: 'slides' },
            { file: 'Topic2_Lesson4_Assessment_Student.docx', title: 'Topic 2 assessment', type: 'assessment' },
            { file: 'Topic2_Lesson4_Assessment_MarkScheme.docx', title: 'Topic 2 assessment mark scheme', type: 'mark-scheme' }
          ]
        }
      ]
    },
    {
      number: 3,
      title: 'Data transmission',
      summary: 'Serial and parallel transmission; simplex, half duplex and full duplex; multiplexing and switching; packet contents; network collisions; routing.',
      spec: [
        { code: '3.1.1', lessons: [1], text: 'Describe serial and parallel transmission, their advantages and disadvantages.' },
        { code: '3.1.2', lessons: [1], text: 'Describe simplex, half duplex and full duplex transmission methods.' },
        { code: '3.1.3', lessons: [2], text: 'Explain the need for multiplexing and switching.' },
        { code: '3.2.1', lessons: [2], text: 'Describe, using appropriate network protocols such as TCP/IP, the typical contents of a packet.' },
        { code: '3.2.2', lessons: [2], text: 'Explain network collision, network collision detection and how these collisions are dealt with.' },
        { code: '3.2.3', lessons: [2], text: 'Describe methods of routing traffic on a network.' }
      ],
      plannedLessons: 3,
      lessons: [
        {
          number: 1,
          title: 'How data travels',
          subtitle: 'Serial and parallel · Simplex, half duplex and full duplex',
          spec: '3.1.1 · 3.1.2',
          resources: [
            { file: 'starter-which-way.html', title: 'Starter: which way does it travel?', type: 'starter' },
            { file: 'bit-race-serial-vs-parallel.html', title: 'Bit race: serial vs parallel', type: 'interactive' },
            { file: 'duplex-detective.html', title: 'Duplex detective', type: 'interactive' },
            { file: 'Topic3_L1_How_data_travels.pptx', title: 'How data travels', type: 'slides' },
            { file: 'Topic3_L1_Exam_Practice.docx', title: 'Exam practice', type: 'worksheet' },
            { file: 'Topic3_L1_Exam_Practice_Mark_Scheme.docx', title: 'Exam practice mark scheme', type: 'mark-scheme' },
            { file: 'Topic3_L1_Lesson_Plan.docx', title: 'Lesson plan', type: 'lesson-plan' }
          ]
        },
        {
          number: 2,
          title: 'The journey of a packet',
          subtitle: 'Multiplexing and switching · Packets · Routing · Collisions',
          spec: '3.1.3 · 3.2.1 · 3.2.2 · 3.2.3',
          resources: [
            { file: 'starter-lesson1-recall_unit1_t3.html', title: 'Starter: Lesson 1 recall', type: 'starter' },
            { file: 'journey-of-a-packetunit1_t3.html', title: 'The journey of a packet', type: 'interactive' },
            { file: 'Topic3_L2_Journey_of_a_packet.pptx', title: 'The journey of a packet', type: 'slides' },
            { file: 'Quiz_Topic3_Lesson2_Journey_of_a_packet.docx', title: 'Journey of a packet quiz', type: 'quiz' },
            { file: 'Topic3_L2_Exam_Practice.docx', title: 'Exam practice', type: 'worksheet' },
            { file: 'Topic3_L2_Exam_Practice_Mark_Scheme.docx', title: 'Exam practice mark scheme', type: 'mark-scheme' }
          ]
        }
      ]
    },
    {
      number: 4,
      title: 'Data representation and data types',
      summary: 'Bits, bytes and words; binary and hexadecimal; character sets; primitive data types; binary arithmetic; two’s complement and sign and magnitude; floating point; truncation and rounding.',
      // 4.4.4 is not worded on the slides; its statement is taken from the specification.
      // 4.2.1, 4.2.2, 4.3.1 and 4.3.2 are not worded one by one on the Lesson 4 slides; their statements are
      // inferred from the slide section headings (4.2 and 4.3) and the lesson objectives.
      spec: [
        { code: '4.1.1', lessons: [1], text: 'Explain the terms bit, byte and word.' },
        { code: '4.1.2', lessons: [1], text: 'Describe and use the binary number system and the hexadecimal notation as shorthand for binary number patterns.' },
        { code: '4.2.1', lessons: [4], text: 'Describe how characters and numeric data are represented in binary.' },
        { code: '4.2.2', lessons: [4], text: 'Describe standardised character sets, including ASCII, extended ASCII and Unicode.' },
        { code: '4.3.1', lessons: [4], text: 'Describe the primitive data types: Boolean, character, string, integer and real.' },
        { code: '4.3.2', lessons: [4], text: 'Describe the storage requirements of the primitive data types, and select and justify a suitable data type for a data item.' },
        { code: '4.4.1', lessons: [2], text: 'Apply binary arithmetic techniques.' },
        { code: '4.4.2', lessons: [1], text: 'Explain the representation of positive and negative integers in a fixed-length store using both two’s complement, and sign and magnitude representation.' },
        { code: '4.4.3', lessons: [3], text: 'Describe the nature and uses of floating point form.' },
        { code: '4.4.4', lessons: [3], text: 'State the advantages and disadvantages of representing numbers in integer and floating point forms, and convert between real number and floating point form.' },
        { code: '4.4.5', lessons: [2], text: 'Describe truncation and rounding, and explain their effect upon accuracy.' }
      ],
      plannedLessons: 4,
      lessons: [
        {
          number: 1,
          title: 'Bits, bases and negative numbers',
          subtitle: 'Bit, byte and word · Binary, denary and hexadecimal · Two’s complement and sign and magnitude',
          spec: '4.1.1 · 4.1.2 · 4.4.2',
          resources: [
            { file: 'T4L1_Starter_Topic3_Recall_U1.html', title: 'Starter: Topic 3 recall', type: 'starter' },
            { file: 'T4L1_Bits_and_Bases_Interactive.html', title: 'Bits, bases and negative numbers', type: 'interactive' },
            { file: 'T4L1_Bits_Bases_Negative_Numbers.pptx', title: 'Bits, bases and negative numbers', type: 'slides' },
            { file: 'T4L1_Exam_Practice_Sheet.docx', title: 'Exam practice sheet', type: 'worksheet' },
            { file: 'T4L1_Exam_Practice_Mark_Scheme.docx', title: 'Exam practice mark scheme', type: 'mark-scheme' },
            { file: 'T4L1_Forms_Quiz.docx', title: 'Lesson 1 Forms quiz', type: 'forms-quiz' }
          ]
        },
        {
          number: 2,
          title: 'Binary arithmetic, overflow, truncation and rounding',
          subtitle: 'Adding in binary · Overflow · Subtracting with two’s complement · Truncation and rounding',
          spec: '4.4.1 · 4.4.5',
          resources: [
            { file: 'T4L2_Starter_Lesson1_Recall_unit1.html', title: 'Starter: Lesson 1 recall', type: 'starter' },
            { file: 'T4L2_Binary_Arithmetic_Interactive_uni1.html', title: 'Binary arithmetic, truncation and rounding', type: 'interactive' },
            { file: 'T4L2_Binary_Arithmetic_Truncation_Rounding.pptx', title: 'Binary arithmetic, overflow, truncation and rounding', type: 'slides' },
            { file: 'T4L2_Exam_Practice_Sheet.docx', title: 'Exam practice sheet', type: 'worksheet' },
            { file: 'T4L2_Exam_Practice_Mark_Scheme.docx', title: 'Exam practice mark scheme', type: 'mark-scheme' },
            { file: 'T4L2_Forms_Quiz.docx', title: 'Lesson 2 Forms quiz', type: 'forms-quiz' }
          ]
        },
        {
          number: 3,
          title: 'Floating point',
          subtitle: 'What floating point is and why it is used · Converting to and from normalised floating point',
          spec: '4.4.3 · 4.4.4',
          resources: [
            { file: 'T4L3_Starter_Lesson2_Recall_uni1_topic4_lesson3.html', title: 'Starter: Lesson 2 recall', type: 'starter' },
            { file: 'T4L3_Floating_Point_Interactive_u1_topic4_lesson3.html', title: 'Floating point', type: 'interactive' },
            { file: 'T4L3_Floating_Point.pptx', title: 'Floating point', type: 'slides' },
            { file: 'T4L3_Exam_Practice_Sheet.docx', title: 'Exam practice sheet', type: 'worksheet' },
            { file: 'T4L3_Exam_Practice_Mark_Scheme.docx', title: 'Exam practice mark scheme', type: 'mark-scheme' },
            { file: 'T4L3_Forms_Quiz.docx', title: 'Lesson 3 Forms quiz', type: 'forms-quiz' }
          ]
        },
        {
          number: 4,
          title: 'Character sets and data types',
          subtitle: 'How characters and numbers are stored · ASCII, extended ASCII and Unicode · Primitive data types and their storage',
          spec: '4.2.1 · 4.2.2 · 4.3.1 · 4.3.2',
          resources: [
            { file: 'T4L4_Starter_Lesson3_Recall.html', title: 'Starter: Lesson 3 recall', type: 'starter' },
            { file: 'T4L4_Characters_Data_Types_Interactive.html', title: 'Character sets and data types', type: 'interactive' },
            { file: 'T4L4_Character_Sets_Data_Types.pptx', title: 'Character sets and data types', type: 'slides' },
            { file: 'T4L4_Exam_Practice_Sheet.docx', title: 'Exam practice sheet', type: 'worksheet' },
            { file: 'T4L4_Mixed_Practice.docx', title: 'Topic 4 mixed practice', type: 'worksheet' },
            { file: 'T4_RAG_Checklist.docx', title: 'Topic 4 checklist', type: 'worksheet' },
            { file: 'T4_End_of_Topic_Test.docx', title: 'Topic 4 end-of-topic test', type: 'assessment' },
            { file: 'T4L4_Exam_Practice_Mark_Scheme.docx', title: 'Exam practice mark scheme', type: 'mark-scheme' },
            { file: 'T4L4_Mixed_Practice_Mark_Scheme.docx', title: 'Topic 4 mixed practice mark scheme', type: 'mark-scheme' },
            { file: 'T4_End_of_Topic_Test_Mark_Scheme.docx', title: 'Topic 4 end-of-topic test mark scheme', type: 'mark-scheme' },
            { file: 'T4L4_Forms_Quiz.docx', title: 'Lesson 4 Forms quiz', type: 'forms-quiz' }
          ]
        }
      ]
    },
    {
      number: 5,
      title: 'Data structures',
      summary: 'Arrays (up to two dimensions) and records; selecting and justifying data structures.',
      // The Topic 5 slides only print "Spec 5.1"; these entries and their wording are inferred from the lesson objectives.
      spec: [
        { code: '5.1.1', lessons: [1], text: 'Describe what a data structure is and why data structures are used.' },
        { code: '5.1.2', lessons: [1, 2], text: 'Describe, interpret and manipulate one-dimensional arrays: traverse, read, update, insert, delete and search.' },
        { code: '5.1.3', lessons: [1, 2], text: 'Describe, interpret and process two-dimensional arrays, using row and column indices and nested loops.' },
        { code: '5.1.4', lessons: [1, 2], text: 'Describe records, fields and primary keys, and read, update and search an array of records.' },
        { code: '5.1.5', lessons: [1, 2], text: 'Select and justify an appropriate data structure for a given situation.' }
      ],
      lessons: [
        {
          number: 1,
          title: 'Arrays and records',
          subtitle: 'What a data structure is · One- and two-dimensional arrays · Records, fields and primary keys · Tracing array code',
          spec: '5.1',
          resources: [
            { file: 'T5L1_Starter_Topic4_Recall_unit1.html', title: 'Starter: Topic 4 recall', type: 'starter' },
            { file: 'T5L1_Arrays_Records_Interactive_unit1.html', title: 'Arrays and records', type: 'interactive' },
            { file: 'T5L1_Arrays_and_Records.pptx', title: 'Arrays and records', type: 'slides' },
            { file: 'T5L1_Exam_Practice_Sheet.docx', title: 'Exam practice sheet', type: 'worksheet' },
            { file: 'T5L1_Exam_Practice_Mark_Scheme.docx', title: 'Exam practice mark scheme', type: 'mark-scheme' },
            { file: 'T5L1_Forms_Quiz.docx', title: 'Lesson 1 Forms quiz', type: 'forms-quiz' }
          ]
        },
        {
          number: 2,
          title: 'Manipulating arrays and records',
          subtitle: 'Traverse, update, insert, delete and search · Nested loops for 2D arrays · Arrays of records · Choosing a data structure',
          spec: '5.1',
          resources: [
            { file: 'T5L2_Starter_Lesson1_Recall_U1.html', title: 'Starter: Lesson 1 recall', type: 'starter' },
            { file: 'T5L2_Manipulating_Interactive_U1.html', title: 'Manipulating arrays and records', type: 'interactive' },
            { file: 'T5L2_Manipulating_Arrays_Records.pptx', title: 'Manipulating arrays and records', type: 'slides' },
            { file: 'T5L2_Exam_Practice_Sheet.docx', title: 'Exam practice sheet', type: 'worksheet' },
            { file: 'T5L2_Exam_Practice_Mark_Scheme.docx', title: 'Exam practice mark scheme', type: 'mark-scheme' },
            { file: 'T5L2_Forms_Quiz.docx', title: 'Lesson 2 Forms quiz', type: 'forms-quiz' },
            { file: 'T5L2_Forms_Quiz_Backup.docx', title: 'Lesson 2 Forms quiz (version without answers)', type: 'forms-quiz' }
          ]
        }
      ]
    },
    {
      number: 6,
      title: 'Organisation of data',
      summary: 'Files, records and fields; master and transaction files; serial, sequential, indexed sequential and direct access; file security and archiving; validation and verification.',
      // The Topic 6 slides only print "Spec 6", so these codes and wordings are inferred from the lesson objectives,
      // following the same topic.row.statement numbering as the other topics.
      spec: [
        { code: '6.1.1', lessons: [1], text: 'Describe the purpose of files in data processing, and define a file in terms of records, fields and a key field.' },
        { code: '6.1.2', lessons: [1], text: 'Explain the difference between fixed and variable length records, with examples of data suited to each.' },
        { code: '6.1.3', lessons: [1, 3], text: 'Design files and records for a given application.' },
        { code: '6.1.4', lessons: [1], text: 'Describe serial, sequential, indexed sequential and direct (random) access file organisation.' },
        { code: '6.1.5', lessons: [2], text: 'Describe master and transaction files, the process of updating a master file and adding a record to a sequential file.' },
        { code: '6.1.6', lessons: [2], text: 'Describe batch processing for file updates.' },
        { code: '6.1.7', lessons: [2], text: 'Describe methods of file security to prevent accidental data loss, including backups, generations of files and transaction logs, and the need for archiving.' },
        { code: '6.1.8', lessons: [3], text: 'Describe direct access files in terms of hashing algorithms, collisions, overflow areas and the need to reorganise files.' },
        { code: '6.1.9', lessons: [3], text: 'Describe validation checks and verification methods, and distinguish between validation and verification.' }
      ],
      resources: [
        { file: 'Topic 6 - Organisation of data.docx', title: 'Topic 6 notes', type: 'notes' }
      ],
      lessons: [
        {
          number: 1,
          title: 'Files: design and organisation',
          subtitle: 'The purpose of files · Records, fields and key fields · Fixed and variable length · Serial, sequential, indexed sequential and direct access',
          spec: '6.1.1 · 6.1.2 · 6.1.3 · 6.1.4',
          resources: [
            { file: 'T6L1_Starter_Topic5_Recall_u1.html', title: 'Starter: Topic 5 recall', type: 'starter' },
            { file: 'T6L1_Files_Interactive_u1.html', title: 'Files: design and organisation', type: 'interactive' },
            { file: 'T6L1_File_Design_Organisation.pptx', title: 'Files: design and organisation', type: 'slides' },
            { file: 'Teams Post.docx', title: 'Lesson summary (Teams post)', type: 'notes' },
            { file: 'T6L1_Exam_Practice_Sheet.docx', title: 'Exam practice sheet', type: 'worksheet' },
            { file: 'T6L1_Exam_Practice_Mark_Scheme.docx', title: 'Exam practice mark scheme', type: 'mark-scheme' },
            { file: 'T6L1_Forms_Quiz.docx', title: 'Lesson 1 Forms quiz', type: 'forms-quiz' },
            { file: 'T6L1_Gimkit_Quiz.csv', title: 'Lesson 1 Gimkit', type: 'gimkit' }
          ]
        },
        {
          number: 2,
          title: 'Master files, transaction files and file security',
          subtitle: 'Master and transaction files · The update process · Batch processing · Backups, generations, transaction logs and archiving',
          spec: '6.1.5 · 6.1.6 · 6.1.7',
          resources: [
            { file: 'T6L2_Starter_Lesson1_Recall_u1.html', title: 'Starter: Lesson 1 recall', type: 'starter' },
            { file: 'T6L2_Master_Transaction_Interactive_u1.html', title: 'Master files, transaction files and file security', type: 'interactive' },
            { file: 'T6L2_Master_Transaction_Security.pptx', title: 'Master files, transaction files and file security', type: 'slides' },
            { file: 'Post.docx', title: 'Lesson summary (Teams post)', type: 'notes' },
            { file: 'T6L2_Exam_Practice_Sheet.docx', title: 'Exam practice sheet', type: 'worksheet' },
            { file: 'T6L2_Exam_Practice_Mark_Scheme.docx', title: 'Exam practice mark scheme', type: 'mark-scheme' },
            { file: 'T6L2_Forms_Quiz.docx', title: 'Lesson 2 Forms quiz', type: 'forms-quiz' },
            { file: 'T6L2_Blooket_Questions.csv', title: 'Lesson 2 Blooket', type: 'blooket' }
          ]
        },
        {
          number: 3,
          title: 'Direct access, validation and verification',
          subtitle: 'Hashing and direct access · Collisions and overflow · Validation checks · Validation vs verification · Topics 5 and 6 review',
          spec: '6.1.3 · 6.1.8 · 6.1.9',
          resources: [
            { file: 'T6L3_Starter_Lesson2_Recall_u1.html', title: 'Starter: Lesson 2 recall', type: 'starter' },
            { file: 'T6L3_Hashing_Validation_Interactive_u1.html', title: 'Direct access, validation and verification', type: 'interactive' },
            { file: 'T6L3_Hashing_Validation.pptx', title: 'Direct access, validation and verification', type: 'slides' },
            { file: 'Post.docx', title: 'Lesson summary (Teams post)', type: 'notes' },
            { file: 'T6L3_Exam_Practice_Sheet.docx', title: 'Exam practice sheet', type: 'worksheet' },
            { file: 'T5T6_Mixed_Practice.docx', title: 'Topics 5 and 6 mixed practice', type: 'worksheet' },
            { file: 'T5T6_RAG_Checklist.docx', title: 'Topics 5 and 6 checklist', type: 'worksheet' },
            { file: 'T5T6_Test.docx', title: 'Topics 5 and 6 test', type: 'assessment' },
            { file: 'T6L3_Exam_Practice_Mark_Scheme.docx', title: 'Exam practice mark scheme', type: 'mark-scheme' },
            { file: 'T5T6_Mixed_Practice_Mark_Scheme.docx', title: 'Topics 5 and 6 mixed practice mark scheme', type: 'mark-scheme' },
            { file: 'T5T6_Test_Mark_Scheme.docx', title: 'Topics 5 and 6 test mark scheme', type: 'mark-scheme' },
            { file: 'T6L3_Forms_Quiz.docx', title: 'Lesson 3 Forms quiz', type: 'forms-quiz' }
          ]
        }
      ]
    },
    {
      number: 7,
      title: 'Database systems',
      summary: 'Relational databases; primary and foreign keys, indexes and links; entity relationship modelling; different users’ views of data.',
      spec: [
        { code: '7.1.1', lessons: [2], text: 'Describe and discuss the benefits and drawbacks of relational database systems and other contemporary database systems.' },
        { code: '7.1.2', lessons: [1], text: 'Describe the use of primary and foreign keys, indexes and links.' },
        { code: '7.1.3', lessons: [1], text: 'Explain and apply entity relationship modelling and use it to analyse simple problems.' },
        { code: '7.1.4', lessons: [2], text: 'Describe the advantages of different users having different views of the data in a database.' }
      ],
      resources: [
        { file: 'Topic 7 - Database Systems.docx', title: 'Topic 7 notes', type: 'notes' }
      ],
      lessons: [
        {
          number: 1,
          title: 'Keys, links and ERDs',
          subtitle: 'Why a relational database beats a flat file · Primary keys, foreign keys, indexes and links · Entity relationship diagrams',
          spec: '7.1.2 · 7.1.3',
          resources: [
            { file: 'Topic7_L1_Starter_u1.html', title: 'Starter: what could go wrong in a flat file?', type: 'starter' },
            { file: 'Topic7_L1_Workbook_u1.html', title: 'Lesson 1 workbook: keys, links and ERDs', type: 'interactive' },
            { file: 'Topic7_L1_Keys_Links_ERDs.pptx', title: 'Keys, links and ERDs', type: 'slides' },
            { file: 'Topic7_L1_Teams_Post.docx', title: 'Lesson summary (Teams post)', type: 'notes' },
            { file: 'Topic7_L1_Exam_Practice.docx', title: 'Exam practice sheet', type: 'worksheet' },
            { file: 'Topic7_L1_Exam_Practice_MS.docx', title: 'Exam practice mark scheme', type: 'mark-scheme' },
            { file: 'Quiz_Topic7_L1_Keys_Links_ERDs.docx', title: 'Lesson 1 Forms quiz', type: 'forms-quiz' }
          ]
        },
        {
          number: 2,
          title: 'Views, benefits and drawbacks',
          subtitle: 'Different users’ views of data · Benefits and drawbacks of relational databases · Other contemporary database systems',
          spec: '7.1.1 · 7.1.4',
          resources: [
            { file: 'Topic7_L2_Starter_u1.html', title: 'Starter: who sees what?', type: 'starter' },
            { file: 'Topic7_L2_Workbook_u1.html', title: 'Lesson 2 workbook: views, benefits and drawbacks', type: 'interactive' },
            { file: 'Topic7_L2_Views_Benefits_Drawbacks.pptx', title: 'Views, benefits and drawbacks', type: 'slides' },
            { file: 'Topic7_L2_Teams_Post.docx', title: 'Lesson summary (Teams post)', type: 'notes' },
            { file: 'Topic7_L2_Exam_Practice.docx', title: 'Exam practice sheet', type: 'worksheet' },
            { file: 'Topic7_L2_Exam_Practice_MS.docx', title: 'Exam practice mark scheme', type: 'mark-scheme' },
            { file: 'Quiz_Topic7_L2_Views_Benefits_Drawbacks.docx', title: 'Lesson 2 Forms quiz', type: 'forms-quiz' }
          ]
        }
      ]
    },
    {
      number: 8,
      title: 'The operating system',
      summary: 'Managing resources; providing an interface; managing backing store; utility software; modes of operation; human–computer interaction.',
      // The slides give only the codes; the statements below are taken from the Topic 8 notes, which print the specification wording.
      spec: [
        { code: '8.1.1', lessons: [1], text: 'Describe the need for and the role of the operating system kernel in managing resources, including peripherals, processes, memory protection and backing store.' },
        { code: '8.2.1', lessons: [1], text: 'Describe the need for and the role of the operating system in providing an interface between the user and the hardware.' },
        { code: '8.3.1', lessons: [2], text: 'Explain the hierarchical structure of a directory and describe file attributes.' },
        { code: '8.4.1', lessons: [2], text: 'Explain the need for and use of a range of utility software.' }
      ],
      resources: [
        { file: 'Topic 8 - The operating system.docx', title: 'Topic 8 notes', type: 'notes' }
      ],
      plannedLessons: 3,
      lessons: [
        {
          number: 1,
          title: 'Resources and the interface',
          subtitle: 'The kernel · Managing peripherals, memory, processes and backing store · The interface between user and hardware',
          spec: '8.1.1 · 8.2.1',
          resources: [
            { file: 'T8_L1_starter_u1.html', title: 'Starter: who handles it?', type: 'starter' },
            { file: 'T8_L1_workbook_u1.html', title: 'Workbook: the operating system', type: 'interactive' },
            { file: 'T8_L1_slides.pptx', title: 'The operating system: resources and the interface', type: 'slides' },
            { file: 'T8_L1_teams_post.txt', title: 'Lesson summary (Teams post)', type: 'notes' },
            { file: 'T8_L1_exam_sheet.docx', title: 'Exam practice sheet', type: 'worksheet' },
            { file: 'T8_L1_markscheme.docx', title: 'Exam practice mark scheme', type: 'mark-scheme' },
            { file: 'T8_L1_quiz_forms.docx', title: 'Lesson 1 Forms quiz', type: 'forms-quiz' }
          ]
        },
        {
          number: 2,
          title: 'Files, attributes and utility software',
          subtitle: 'Hierarchical directories · File attributes · Utility programs and defragmentation',
          spec: '8.3.1 · 8.4.1',
          resources: [
            { file: 'T8_L2_starter.html', title: 'Starter: which topic is it?', type: 'starter' },
            { file: 'T8_L2_workbook.html', title: 'Workbook: files, attributes and utility software', type: 'interactive' },
            { file: 'T8_L2_slides.pptx', title: 'Files, attributes and utility software', type: 'slides' },
            { file: 'T8_L2_teams_post.txt', title: 'Lesson summary (Teams post)', type: 'notes' },
            { file: 'T8_L2_exam_sheet.docx', title: 'Exam practice sheet', type: 'worksheet' },
            { file: 'T8_L2_markscheme.docx', title: 'Exam practice mark scheme', type: 'mark-scheme' },
            { file: 'T8_L2_quiz_forms.docx', title: 'Lesson 2 Forms quiz', type: 'forms-quiz' }
          ]
        }
      ]
    },
    {
      number: 9,
      title: 'Algorithms and programs',
      summary: 'Defining algorithms; variables, constants and identifiers; scope; parameters; DIV and MOD; bubble and insertion sort; linear and binary search; programming constructs; modular programming; compression; testing.',
      spec: [
        { code: '9.1.1', lessons: [], text: 'Explain the term algorithm and describe common methods of defining algorithms, including pseudo-code, flowcharts and structured English.' },
        { code: '9.2.1', lessons: [], text: 'Identify and explain the use of constants and variables in algorithms and programs.' },
        { code: '9.3.1', lessons: [], text: 'Describe why the use of self-documenting identifiers, annotation and program layout are important in programs.' },
        { code: '9.3.2', lessons: [], text: 'Give examples of self-documenting identifiers, annotation and appropriate program layout.' },
        { code: '9.4.1', lessons: [], text: 'Describe the scope and lifetime of variables in algorithms and programs.' },
        { code: '9.5.1', lessons: [], text: 'Explain the purpose and effect of procedure calling, parameter passing and return, call by reference and call by value.' },
        { code: '9.6.1', lessons: [], text: 'Identify, explain and use mathematical operations in algorithms, including DIV and MOD.' },
        { code: '9.7.1', lessons: [], text: 'Describe the characteristics of sorting algorithms: bubble sort and insertion sort.' },
        { code: '9.8.1', lessons: [], text: 'Explain and apply a linear search algorithm.' },
        { code: '9.8.2', lessons: [], text: 'Explain and apply the binary search algorithm.' },
        { code: '9.8.3', lessons: [], text: 'Describe appropriate circumstances for the use of each searching technique.' },
        { code: '9.8.4', lessons: [], text: 'Follow search and sort algorithms and programs and make alterations to such algorithms.' },
        { code: '9.8.5', lessons: [], text: 'Write search algorithms and programs.' },
        { code: '9.9.1', lessons: [], text: 'Analyse a problem using appropriate design approaches.' },
        { code: '9.10.1', lessons: [], text: 'Identify, explain and use sequence, selection and repetition in algorithms and programs.' },
        { code: '9.10.2', lessons: [], text: 'Identify, explain and use counts and rogue values in algorithms and programs.' },
        { code: '9.10.3', lessons: [], text: 'Follow algorithms and programs involving sequence, selection and repetition and make alterations to such algorithms.' },
        { code: '9.10.4', lessons: [], text: 'Write algorithms and programs involving sequence, selection and repetition to solve non-standard problems.' },
        { code: '9.11.1', lessons: [], text: 'Identify and explain the nature, use and possible benefits of standard functions, standard modules and user defined subprograms.' },
        { code: '9.12.1', lessons: [], text: 'Identify, use and explain the logical operators AND, OR, NOT and XOR in algorithms and programs.' },
        { code: '9.13.1', lessons: [], text: 'Explain data compression and how data compression algorithms are used.' },
        { code: '9.14.1', lessons: [], text: 'Select appropriate test data to dry-run a program or algorithm in order to identify possible errors.' },
        { code: '9.14.2', lessons: [], text: 'Explain the purpose of a given algorithm by showing the effects of test data.' }
      ]
    },
    {
      number: 10,
      title: 'Principles of programming',
      summary: 'Programming paradigms; the object-oriented approach; high-level and low-level languages.',
      spec: [
        { code: '10.1.1', lessons: [], text: 'Describe the distinguishing features of different types of programming paradigms, including procedural, event-driven, visual and mark-up languages.' },
        { code: '10.1.2', lessons: [], text: 'Describe the role of an object-oriented approach to programming and the relationship between object, class and method.' },
        { code: '10.2.1', lessons: [], text: 'Describe the differences between high-level and low-level languages.' },
        { code: '10.2.2', lessons: [], text: 'Identify and describe situations that require the use of a high-level or a low-level language.' },
        { code: '10.3.1', lessons: [], text: 'Identify and justify which type of language would be best suited to develop a solution to a given problem.' }
      ]
    },
    {
      number: 11,
      title: 'Systems analysis',
      summary: 'Feasibility; investigation and analysis; design; changeover; alpha, beta and acceptance testing; maintenance; backup and recovery; documentation.',
      spec: [
        { code: '11.1.1', lessons: [], text: 'Describe the purpose of a feasibility study and describe the processes that an analyst would carry out during a feasibility study.' },
        { code: '11.1.2', lessons: [], text: 'Explain that proposed solutions must be cost effective, developed to an agreed time scale and within an agreed budget.' },
        { code: '11.2.1', lessons: [], text: 'Describe the different methods of investigation including direct observation, questionnaires, study of existing documentation and interview.' },
        { code: '11.2.2', lessons: [], text: 'Analyse of a problem using appropriate techniques of abstraction and decomposition.' },
        { code: '11.3.1', lessons: [], text: 'Represent and interpret systems in an appropriate diagrammatic form showing the flow of data and the information processing requirements.' },
        { code: '11.3.2', lessons: [], text: 'Describe the selection of suitable software and hardware to address the requirements of a problem.' },
        { code: '11.4.1', lessons: [], text: 'Describe the various methods of changeover: direct, pilot, phased and parallel, identify the most suitable in a given situation and their relative merits.' },
        { code: '11.5.1', lessons: [], text: 'Describe the use of alpha, beta and acceptance testing.' },
        { code: '11.6.1', lessons: [], text: 'Describe the nature and use made of perfective, adaptive and corrective maintenance.' },
        { code: '11.7.1', lessons: [], text: 'Describe different procedures for backing up and recovering data.' },
        { code: '11.8.1', lessons: [], text: 'Describe the contents and use made of user documentation and maintenance documentation, including annotated listings, variable lists, algorithms and data dictionaries.' }
      ]
    },
    {
      number: 12,
      title: 'Software engineering',
      summary: 'The role of integrated development environment (IDE) tools in developing and debugging programs.',
      spec: [
        { code: '12.1.1', lessons: [], text: 'Explain the role of Integrated Development Environment (IDE) tools in developing and debugging programs.' }
      ]
    },
    {
      number: 13,
      title: 'Program construction',
      summary: 'The stages of compilation: lexical analysis, symbol table construction, syntax analysis, semantic analysis, code generation and optimisation.',
      spec: [
        { code: '13.1.1', lessons: [], text: 'Describe the principal stages involved in the compilation process: lexical analysis, symbol table construction, syntax analysis, semantic analysis, code generation and optimisation.' }
      ]
    },
    {
      number: 14,
      title: 'The need for different types of software systems and their attributes',
      summary: 'Open source, bespoke and off-the-shelf software; computers in weather forecasting, CAD, robotics and graphics; expert systems.',
      spec: [
        { code: '14.1.1', lessons: [], text: 'Explain the use of a range of types of software, including open source software, bespoke and off-the-shelf.' },
        { code: '14.2.1', lessons: [], text: 'Describe the role of the computer in weather forecasting, computer aided design, robotics and the use of computer generated graphics and animation.' },
        { code: '14.3.1', lessons: [], text: 'Explain the purpose, use and significance of expert systems.' }
      ]
    },
    { number: 15, title: 'Practical programming', summary: 'Designing data structures and routines, developing programs from a design and evaluating them. Assessed in Unit 2.' },
    {
      number: 16,
      title: 'Data security and integrity processes',
      summary: 'Dangers of managing personal data; security and integrity processes; disaster and contingency planning; malicious and accidental damage.',
      spec: [
        { code: '16.1.1', lessons: [], text: 'Describe the dangers that can arise from the use of computers to manage files of personal data.' },
        { code: '16.1.2', lessons: [], text: 'Describe contemporary processes that protect the security and integrity of data including standard clerical procedures, levels of permitted access, passwords for access and write-protect mechanisms.' },
        { code: '16.2.1', lessons: [], text: 'Describe the various potential threats to computer systems.' },
        { code: '16.2.2', lessons: [], text: 'Describe contingency planning to recover from disasters.' },
        { code: '16.3.1', lessons: [], text: 'Describe malicious and accidental damage to data and identify situations where either could occur.' }
      ]
    },
    {
      number: 17,
      title: 'Economic, moral, legal, ethical and cultural issues relating to computer science',
      summary: 'Social and economic change; effects on employment; legislation on security, privacy, data protection and freedom of information.',
      spec: [
        { code: '17.1.1', lessons: [], text: 'Describe social and economic changes occurring as a result of developments in computing and computer use, and their moral, ethical, legal, cultural and other consequences.' },
        { code: '17.2.1', lessons: [], text: 'Describe the possible effects of computers on the nature of employment in the computing industry and wider society.' },
        { code: '17.3.1', lessons: [], text: 'Explain how relevant legislation impacts on security, privacy, data protection and freedom of information.' }
      ]
    }
  ]
});
