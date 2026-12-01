/* Unit 3: Programming and System Development (A2). Lesson files are in resources/unit3/. */
RS.course.registerUnit({
  number: 3,
  level: 'A2',
  title: 'Programming and System Development',
  assessment: 'Written examination: 2 hours · 20% of A level',
  summary: 'Programs, data structures, algorithms, logic, programming methodologies and the impact of computer science on society.',
  topics: [
    {
      number: 1,
      title: 'Data structures',
      summary: 'Arrays up to three dimensions, stacks, queues, trees, linked lists and hash tables, represented using pointers and arrays.',
      // Wording from the Topic 1 slides. The slide text for 1.1.1 is cut short ("…"); hash tables are taught under 1.1.3.
      spec: [
        { code: '1.1.1', lessons: [1], text: 'Describe, interpret and manipulate data structures including arrays (up to three dimensions).' },
        { code: '1.1.2', lessons: [1], text: 'Describe the manipulation of arrays (up to three dimensions).' },
        { code: '1.1.3', lessons: [2], text: 'Represent the operation of stacks and queues using pointers and arrays.' },
        { code: '1.1.4', lessons: [2, 3], text: 'Represent the operation of linked lists and trees using pointers and arrays.' }
      ],
      resources: [
        { file: 'Topic 1 Checkpoint Assessment.docx', title: 'Topic 1 checkpoint assessment', type: 'assessment' },
        { file: 'Topic 1 Checkpoint Assessment - Mark Scheme.docx', title: 'Topic 1 checkpoint assessment mark scheme', type: 'mark-scheme' }
      ],
      lessons: [
        {
          number: 1,
          title: 'Arrays',
          subtitle: 'One, two and three dimensions – describing, interpreting and manipulating them',
          spec: '1.1.1 · 1.1.2',
          resources: [
            { file: '1-starter-data-types.html', title: 'Starter: type it right', type: 'starter' },
            { file: '2-array-explorer.html', title: 'Array explorer: 1D, 2D and 3D', type: 'interactive' },
            { file: '3-array-manipulation-tracer.html', title: 'Array manipulation: predict and trace', type: 'interactive' },
            { file: '4-stack-queue-simulator.html', title: 'Stack and queue simulator', type: 'interactive' },
            { file: 'Lesson 1 - Arrays (1).pptx', title: 'Arrays', type: 'slides' }
          ]
        },
        {
          number: 2,
          title: 'Stacks, queues, hash tables and linked lists',
          subtitle: 'Representing data structures using pointers and arrays',
          spec: '1.1.3 · 1.1.4',
          resources: [
            { file: 'Activity 1 - Hash_Table_Builder_Simulator.html', title: 'Hash table builder and simulator', type: 'interactive' },
            { file: 'Activity 2 - Linked_List_Manipulator.html', title: 'Linked list manipulator', type: 'interactive' },
            { file: 'Activity 3 - Tree_Traversal_Exam_Redraw_Practice.html', title: 'Binary tree traversal and exam redraw practice', type: 'interactive' },
            { file: 'Lesson_2_Stacks_Queues_HashTables_LinkedLists - V2.pptx', title: 'Stacks, queues, hash tables and linked lists', type: 'slides' },
            { file: 'Lesson 2 – Stacks, Queues, Hash Tables & Introduction to Linked Lists and Trees.md', title: 'Lesson 2 notes', type: 'notes' },
            { file: '1.1.3 – Represent the operation of stacks and queues.docx', title: 'Stacks and queues quiz (1.1.3)', type: 'forms-quiz' }
          ]
        },
        {
          number: 3,
          title: 'Binary trees',
          subtitle: 'Structure, traversal and deletion',
          spec: '1.1.4',
          resources: [
            { file: 'Starter_Retrieval_Quiz.html', title: 'Starter: data structures retrieval quiz', type: 'starter' },
            { file: 'Tree_Traversal_Exam_Redraw_Practice.html', title: 'Binary tree traversal and exam redraw practice', type: 'interactive' },
            { file: 'Lesson_3_Binary_Trees.pptx', title: 'Binary trees', type: 'slides' }
          ]
        }
      ]
    },
    {
      number: 2,
      title: 'Logical operations',
      summary: 'Truth tables including NAND and NOR; masking and encryption; simplifying with Boolean identities and De Morgan’s laws.',
      // The slides name 2.1.2 and 2.1.3 and say the topic covers 2.1.1–2.1.3; the statement wording is inferred from the lesson objectives.
      spec: [
        { code: '2.1.1', lessons: [1], text: 'Draw truth tables for Boolean expressions consisting of AND, OR, NOT, XOR, NAND and NOR logical operations.' },
        { code: '2.1.2', lessons: [2], text: 'Apply logical operations to combinations of conditions in programming, including clearing registers, masking and encryption.' },
        { code: '2.1.3', lessons: [2, 3], text: 'Simplify Boolean expressions using Boolean identities and rules, including De Morgan’s laws.' }
      ],
      lessons: [
        {
          number: 1,
          title: 'Truth tables, NAND and NOR',
          subtitle: 'Truth tables for AND, OR, NOT, XOR, NAND and NOR, and moving between expressions and tables',
          resources: [
            { file: 'Truth Tables - Interactive Tool.html', title: 'Truth tables: operators, building and reverse-engineering', type: 'interactive' },
            { file: 'Topic 2 Lesson 1 - Truth Tables.pptx', title: 'Truth tables, NAND and NOR', type: 'slides' }
          ]
        },
        {
          number: 2,
          title: 'Logic in programming and the Boolean identities',
          subtitle: 'Masking, clearing registers and encryption, then the laws you will simplify with',
          resources: [
            { file: 'Logic in Programming - Interactive Tool.html', title: 'Logic in programming: masking, clearing and encryption', type: 'interactive' },
            { file: 'Topic 2 Lesson 2 - Logic in Programming and Boolean Laws.pptx', title: 'Logic in programming and the Boolean identities', type: 'slides' }
          ]
        },
        {
          number: 3,
          title: 'Simplification in practice',
          subtitle: 'Proving absorption, the distributive law, factoring and exam-question practice',
          resources: [
            { file: 'Simplification in Practice - Interactive Tool.html', title: 'Simplification in practice', type: 'interactive' },
            { file: 'Topic 2 Lesson 3 - Simplification in Practice.pptx', title: 'Simplification in practice', type: 'slides' },
            { file: 'Topic 2 Snapshot Assessment.docx', title: 'Topic 2 snapshot assessment', type: 'assessment' },
            { file: 'Topic 2 Snapshot Assessment - Mark Scheme.docx', title: 'Topic 2 snapshot assessment mark scheme', type: 'mark-scheme' }
          ]
        }
      ]
    },
    {
      number: 3,
      title: 'Algorithms and programs',
      summary: 'Recursion; validation and verification; sorting including quicksort; Big O notation; shortest-path algorithms; traversal; compression; testing; comparing algorithms.',
      spec: [
        { code: '3.1.1', lessons: [1], text: 'Explain the term algorithm and describe common methods of defining algorithms, including pseudo-code and flowcharts.' },
        { code: '3.2.1', lessons: [1, 3], text: 'Explain the use of recursion in algorithms and programs and consider the potential elegance of this approach.' },
        { code: '3.3.1', lessons: [2], text: 'Identify, explain and apply appropriate techniques of validation and verification in algorithms and programs.' },
        { code: '3.4.1', lessons: [3], text: 'Explain the need for a variety of sorting algorithms both recursive and non-recursive.' },
        { code: '3.4.2', lessons: [2, 3], text: 'Describe the characteristics of sorting algorithms, including quicksort.' },
        { code: '3.4.3', lessons: [7], text: 'Explain the effect of storage space required, number of comparisons of data items, number of exchanges needed and number of passes through the data on the efficiency of a sorting algorithm.' },
        { code: '3.4.4', lessons: [7], text: 'Use Big O notation to determine the efficiency of different sorting algorithms in terms of their time and space requirements and to compare them.' },
        { code: '3.5.1', lessons: [5], text: 'Explain and apply a shortest-path algorithm.' },
        { code: '3.5.2', lessons: [7], text: 'Use Big O notation to determine the efficiency of linear and binary searches in terms of execution time and space requirements and to compare them.' },
        { code: '3.5.3', lessons: [4], text: 'Follow search and sort algorithms and programs and make alterations to such algorithms.' },
        { code: '3.5.4', lessons: [4], text: 'Write search and sort algorithms and programs.' },
        { code: '3.6.1', lessons: [7], text: 'Identify, use and explain logical operators in algorithms and programs, including NAND and NOR.' },
        { code: '3.7.1', lessons: [8], text: 'Write and interpret algorithms used in the traversal of data structures.' },
        { code: '3.8.1', lessons: [8, 9], text: 'Explain data compression and how data compression algorithms are used.' },
        { code: '3.8.2', lessons: [9], text: 'Compare and explain the efficiency of data compression algorithms in terms of compression ratio, compression time, decompression time and saving percentage.' },
        { code: '3.9.1', lessons: [10], text: 'Select appropriate test data.' },
        { code: '3.9.2', lessons: [10], text: 'Dry-run a program or algorithm in order to identify possible errors, including logical errors.' },
        { code: '3.9.3', lessons: [10], text: 'Explain the purpose of a given algorithm by showing the effects of test data.' },
        { code: '3.10.1', lessons: [6], text: 'Use Big O notation to determine the complexity and efficiency of given algorithms in terms of their execution time, their memory requirements and between algorithms that perform the same task.' }
      ],
      lessons: [
        {
          number: 1,
          title: 'Algorithms and recursion',
          subtitle: 'Defining algorithms, and functions that call themselves',
          spec: '3.1.1 · 3.2.1',
          resources: [
            { file: 'starter_back_to_the_stack.html', title: 'Starter: back to the stack', type: 'starter' },
            { file: 'flowchart_pseudocode_builder.html', title: 'Flowchart ↔ pseudo-code builder', type: 'interactive' },
            { file: 'recursion_visualiser.html', title: 'Recursion visualiser', type: 'interactive' },
            { file: 'Topic3_Lesson1_Algorithms_and_Recursion.pptx', title: 'Algorithms and recursion', type: 'slides' }
          ]
        },
        {
          number: 2,
          title: 'Validation, verification and sorting',
          subtitle: 'Checking data on the way in, and putting it in order',
          spec: '3.3.1 · 3.4.2',
          resources: [
            { file: 'starter_lesson1_recap_Unit3_Topic_3.html', title: 'Starter: Lesson 1 recap', type: 'starter' },
            { file: 'validation_lab.html', title: 'Validation lab', type: 'interactive' },
            { file: 'sorting_visualiser.html', title: 'Sorting visualiser', type: 'interactive' },
            { file: 'card_table.html', title: 'Card table', type: 'interactive' },
            { file: 'Topic3_Lesson2_Validation_Verification_Sorting.pptx', title: 'Validation, verification and sorting', type: 'slides' }
          ]
        },
        {
          number: 3,
          title: 'Quicksort and choosing a sort',
          subtitle: 'Divide, conquer and recurse',
          spec: '3.4.1 · 3.4.2',
          resources: [
            { file: 'starter_lesson2_recap_unit3_topic3.html', title: 'Starter: Lesson 2 recap', type: 'starter' },
            { file: 'quicksort_explorer.html', title: 'Quicksort explorer', type: 'interactive' },
            { file: 'sorting_visualiser.html', title: 'Sorting visualiser', type: 'interactive' },
            { file: 'sort_showdown.html', title: 'Sort showdown', type: 'interactive' },
            { file: 'Topic3_Lesson3_Quicksort_Choosing_a_Sort.pptx', title: 'Quicksort and choosing a sort', type: 'slides' }
          ]
        },
        {
          number: 4,
          title: 'Linear and binary search',
          subtitle: 'Describe, interpret and write search algorithms',
          spec: '3.5.3 · 3.5.4',
          resources: [
            { file: 'starter_lesson3_recap_unit 3_lesson4.html', title: 'Starter: Lesson 3 recap', type: 'starter' },
            { file: 'search_game.html', title: 'Search game', type: 'interactive' },
            { file: 'search_lab.html', title: 'Search lab', type: 'interactive' },
            { file: 'Topic3_Lesson4_Linear_and_Binary_Search.pptx', title: 'Linear and binary search', type: 'slides' }
          ]
        },
        {
          number: 5,
          title: 'Shortest path: Dijkstra’s algorithm',
          subtitle: 'Finding the least-cost route through a weighted graph',
          spec: '3.5.1',
          resources: [
            { file: 'starter_lesson4_recap_U3_T3.html', title: 'Starter: Lesson 4 recap', type: 'starter' },
            { file: 'route_finder.html', title: 'Route finder', type: 'interactive' },
            { file: 'dijkstra_lab.html', title: 'Dijkstra lab', type: 'interactive' },
            { file: 'Topic3_Lesson5_Shortest_Path_Dijkstra.pptx', title: 'Shortest path: Dijkstra’s algorithm', type: 'slides' }
          ]
        },
        {
          number: 6,
          title: 'Big O notation',
          subtitle: 'How the time and memory an algorithm needs grow as the data gets bigger',
          spec: '3.10.1',
          resources: [
            { file: 'starter_lesson5_recap_unit3_topic3.html', title: 'Starter: Lesson 5 recap', type: 'starter' },
            { file: 'growth_race.html', title: 'Growth race', type: 'interactive' },
            { file: 'big_o_lab.html', title: 'Big O lab', type: 'interactive' },
            { file: 'Topic3_Lesson6_Big_O_Notation.pptx', title: 'Big O notation', type: 'slides' }
          ]
        },
        {
          number: 7,
          title: 'Efficiency of sorts and searches, and logical operators',
          subtitle: 'Comparing algorithms with Big O, and combining conditions with AND, OR, NOT, NAND and NOR',
          spec: '3.4.3 · 3.4.4 · 3.5.2 · 3.6.1',
          resources: [
            { file: 'starter_lesson6_recap_u3_t3_lesson7.html', title: 'Starter: Lesson 6 recap', type: 'starter' },
            { file: 'sort_counter_u3_lesson7.html', title: 'Sort counter', type: 'interactive' },
            { file: 'sorts_searches_big_o_u3_lesson7.html', title: 'Sorts and searches: Big O', type: 'interactive' },
            { file: 'logic_lab_u3_lesson7.html', title: 'Logic lab', type: 'interactive' },
            { file: 'Topic3_Lesson7_Efficiency_and_Logic.pptx', title: 'Efficiency of sorts and searches, and logical operators', type: 'slides' }
          ]
        },
        {
          number: 8,
          title: 'Traversal and data compression',
          subtitle: 'Visiting every item in a data structure, and making files smaller',
          spec: '3.7.1 · 3.8.1',
          resources: [
            { file: 'starter_lesson7_recapunit3_t3.html', title: 'Starter: Lesson 7 recap', type: 'starter' },
            { file: 'tree_traversal_trainer_unit3_t3.html', title: 'Tree traversal trainer', type: 'interactive' },
            { file: 'squeeze_itunit3_t3.html', title: 'Squeeze it', type: 'interactive' },
            { file: 'rle_lab_unit3_t3.html', title: 'RLE lab', type: 'interactive' },
            { file: 'Topic3_Lesson8_Traversal_and_Compression.pptx', title: 'Traversal and data compression', type: 'slides' },
            { file: 'Forms_Import_Traversal_and_Compression_Quiz.docx', title: 'Traversal and compression Forms quiz', type: 'forms-quiz' },
            { file: 'Forms_Answer_Key_Traversal_and_Compression_Quiz.docx', title: 'Traversal and compression quiz answer key', type: 'mark-scheme' }
          ]
        },
        {
          number: 9,
          title: 'Compression algorithms',
          subtitle: 'Dictionary-based compression, Huffman encoding, lossy algorithms, and how to compare them',
          spec: '3.8.1 · 3.8.2',
          resources: [
            { file: 'starter_lesson8_recap_unit3_topic3.html', title: 'Starter: Lesson 8 recap', type: 'starter' },
            { file: 'huffman_builder_unit3_topic3.html', title: 'Huffman builder', type: 'interactive' },
            { file: 'compression_comparison_unit3_topic3.html', title: 'Compression comparison', type: 'interactive' },
            { file: 'Topic3_Lesson9_Compression_Algorithms.pptx', title: 'Compression algorithms', type: 'slides' },
            { file: 'Forms_Import_Compression_Algorithms_Quiz.docx', title: 'Compression algorithms Forms quiz', type: 'forms-quiz' },
            { file: 'Forms_Answer_Key_Compression_Algorithms_Quiz.docx', title: 'Compression algorithms quiz answer key', type: 'mark-scheme' }
          ]
        },
        {
          number: 10,
          title: 'Testing algorithms',
          subtitle: 'Choosing test data, dry running with trace tables, and working out what an algorithm does',
          spec: '3.9.1 · 3.9.2 · 3.9.3',
          resources: [
            { file: 'starter_lesson9_recap_unit3_topic3_lesson10.html', title: 'Starter: Lesson 9 recap', type: 'starter' },
            { file: 'test_bench_unit3_topic3_lesson10.html', title: 'Test bench', type: 'interactive' },
            { file: 'trace_it_dry_runs_unit3_topic3_lesson10.html', title: 'Trace it: dry runs', type: 'interactive' },
            { file: 'Topic3_Lesson10_Testing_Algorithms.pptx', title: 'Testing algorithms', type: 'slides' },
            { file: 'Forms_Import_Testing_Algorithms_Quiz.docx', title: 'Testing algorithms Forms quiz', type: 'forms-quiz' },
            { file: 'Forms_Answer_Key_Testing_Algorithms_Quiz.docx', title: 'Testing algorithms quiz answer key', type: 'mark-scheme' }
          ]
        },
        {
          number: 11,
          title: 'Topic 3 assessment',
          subtitle: 'Algorithms and programs · 70 marks · 70 minutes',
          resources: [
            { file: 'Topic3_Assessment_Slides.pptx', title: 'Topic 3 assessment', type: 'slides' },
            { file: 'Topic3_Assessment_Paper.docx', title: 'Topic 3 assessment paper', type: 'assessment' },
            { file: 'Topic3_Assessment_Feedback_Sheet.docx', title: 'Topic 3 assessment feedback sheet', type: 'assessment' },
            { file: 'Topic3_Assessment_Mark_Scheme.docx', title: 'Topic 3 assessment mark scheme', type: 'mark-scheme' },
            { file: 'Topic3_Assessment_Results_Tracker.xlsx', title: 'Topic 3 results tracker', type: 'tracker' }
          ]
        }
      ]
    },
    {
      number: 4,
      title: 'Principles of programming',
      summary: 'Programming paradigms; object-oriented programming; standardisation of languages; syntax diagrams and Backus-Naur form.',
      // The slides give the codes and the content of each entry but not the full statements; this wording is inferred from them.
      spec: [
        { code: '4.1.1', lessons: [1], text: 'Describe the nature and relative advantages of programming paradigms – procedural, event-driven, object-oriented, functional, logic, mark-up and visual – and where each may be used.' },
        { code: '4.1.2', lessons: [2], text: 'Describe the role of an object-oriented approach to programming, including the relationship between object, class and method.' },
        { code: '4.1.3', lessons: [3], text: 'Explain the need for, and the advantages of, standardisation of computer languages, and the difficulties of agreeing and implementing standards.' },
        { code: '4.1.4', lessons: [3], text: 'Identify ambiguities in natural language, including spoken input, and explain why computer languages need an unambiguous syntax.' }
      ],
      lessons: [
        {
          number: 1,
          title: 'Programming paradigms',
          subtitle: 'Procedural, event-driven, object-oriented, functional, logic, mark-up and visual – and choosing the right one',
          spec: '4.1.1',
          resources: [
            { file: 'Starter_ Topic 3 recap (U3 T4 L1).html', title: 'Starter: Topic 3 recap', type: 'starter' },
            { file: 'Paradigm Detective (U3 T4 L1).html', title: 'Paradigm detective', type: 'interactive' },
            { file: 'Paradigm Picker (U3 T4 L1).html', title: 'Paradigm picker', type: 'interactive' },
            { file: 'U3T4_L1_Programming_Paradigms.pptx', title: 'Programming paradigms', type: 'slides' },
            { file: 'U3T4_L1_Forms_Quiz_Quick_Import.docx', title: 'Programming paradigms Forms quiz', type: 'forms-quiz' },
            { file: 'U3T4_L1_Forms_Quiz_Answer_Key.docx', title: 'Programming paradigms quiz answer key', type: 'mark-scheme' }
          ]
        },
        {
          number: 2,
          title: 'Object-oriented programming',
          subtitle: 'Class, object and method; encapsulation, inheritance and polymorphism; class diagrams',
          spec: '4.1.2',
          resources: [
            { file: 'Starter_ Paradigms recap_u3_t4.html', title: 'Starter: paradigms recap', type: 'starter' },
            { file: 'OOP Spotter_u3_t4.html', title: 'OOP spotter', type: 'interactive' },
            { file: 'Object Factory_u3_t4.html', title: 'Object factory', type: 'interactive' },
            { file: 'U3T4_L2_Object_Oriented_Programming.pptx', title: 'Object-oriented programming', type: 'slides' },
            { file: 'Teams Post.docx', title: 'Lesson summary (Teams post)', type: 'notes' },
            { file: 'U3T4_L2_Forms_Quiz_Quick_Import.docx', title: 'Object-oriented programming Forms quiz', type: 'forms-quiz' },
            { file: 'U3T4_L2_Forms_Quiz_Answer_Key.docx', title: 'Object-oriented programming quiz answer key', type: 'mark-scheme' }
          ]
        },
        {
          number: 3,
          title: 'Standardisation and ambiguity',
          subtitle: 'Why computer languages need an unambiguous syntax and agreed standards',
          spec: '4.1.3 · 4.1.4',
          resources: [
            { file: 'Starter_ OOP recap_u3_t4.html', title: 'Starter: OOP recap', type: 'starter' },
            { file: 'Ambiguity Lab_u3_t4.html', title: 'Ambiguity lab', type: 'interactive' },
            { file: 'Dialect Clash_u3_t4.html', title: 'Dialect clash', type: 'interactive' },
            { file: 'U3T4_L3_Standardisation_and_Ambiguity.pptx', title: 'Standardisation and ambiguity', type: 'slides' },
            { file: 'Teams Post.docx', title: 'Lesson summary (Teams post)', type: 'notes' },
            { file: 'U3T4_L3_2018_Q12_Planning_Sheet.docx', title: 'Homework: exam answer planning sheet', type: 'worksheet' },
            { file: 'U3T4_L3_Forms_Quiz_Quick_Import.docx', title: 'Standardisation and ambiguity Forms quiz', type: 'forms-quiz' },
            { file: 'U3T4_L3_Forms_Quiz_Answer_Key.docx', title: 'Standardisation and ambiguity quiz answer key', type: 'mark-scheme' }
          ]
        }
      ]
    },
    { number: 5, title: 'Systems analysis', summary: 'Approaches to analysis and design, including Waterfall and Agile; documentation at each stage.' },
    { number: 6, title: 'System design', summary: 'Human–computer interaction and natural language interfaces; design validation; design evaluation.' },
    { number: 7, title: 'Software engineering', summary: 'Software tools for analysis, specification, design and testing; program version management.' },
    { number: 8, title: 'Program construction', summary: 'Compilers, interpreters and assemblers; translation and execution errors.' },
    { number: 9, title: 'Economic, moral, legal, ethical and cultural issues relating to computer science', summary: 'The role of codes of conduct in promoting professional behaviour.' }
  ]
});
