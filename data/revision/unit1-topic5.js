/*
 * Revision: Unit 1, Topic 5 – Data structures.
 * Written only from the Topic 5 lesson resources (resources/unit1/topic5), Lessons 1–2: the slides,
 * interactive pages and practice sheets. Items are in specification order; every item has `spec` and `lesson`.
 * All questions use new data; none are copied from the lesson quizzes, practice sheets or past papers.
 * The Lesson 1 exit question on Unicode belongs to Topic 4, so it is not included here.
 */
RS.content.registerTopic({
  id: 'u1-t5',
  unit: 1,
  topic: 5,
  title: 'Data structures',
  icon: 'database',
  colour: 'blue',
  summary: 'What a data structure is and why we use one; one- and two-dimensional arrays; records, fields and primary keys; traversing, updating, inserting, deleting and searching; nested loops; arrays of records; choosing and justifying a data structure.',
  keywords: ['data structure', 'array', 'one-dimensional array', '1D array', 'two-dimensional array', '2D array', 'index', 'element', 'identifier', 'fixed size', 'out of range', 'row', 'column', 'record', 'field', 'primary key', 'array of records', 'traverse', 'read', 'update', 'insert', 'delete', 'search', 'flag', 'nested loop', 'trace table', 'justify'],
  specRefs: [
    'Lesson 1 – 5.1.1 data structures; 5.1.2 one-dimensional arrays; 5.1.3 two-dimensional arrays; 5.1.4 records, fields and primary keys; 5.1.5 array or record?',
    'Lesson 2 – 5.1.2 traverse, update, insert, delete and search; 5.1.3 nested loops and searching a 2D array; 5.1.4 arrays of records; 5.1.5 selecting and justifying a data structure'
  ],

  /* =================================================================== NOTES */
  notes: [
    /* ---------- 5.1.1 ---------- */
    {
      spec: '5.1.1', lesson: 1,
      heading: 'What a data structure is',
      points: [
        'A <strong>data structure</strong> is a group (set, collection) of related data, organised so it can be processed as one item.',
        'Why use one? It is a <strong>convenient way to organise data</strong> relating to a real problem.',
        'It is <strong>efficient to process</strong>: many elements can be dealt with as one item, for example by one loop.',
        'Example: 30 test marks in 30 separate variables means 30 names and 30 lines of code, and one more student breaks it. One array means one name, one loop, and each mark has an index.',
        'This topic covers three structures: one-dimensional arrays, two-dimensional arrays and records.'
      ],
      code: '// 30 separate variables\nset mark1 = 54\nset mark2 = 61\n…\nset total = mark1 + mark2 + …\n\n// One array\ndeclare marks[0 to 29] as integer\nset total = 0\nfor i = 0 to 29\n  set total = total + marks[i]\nnext i'
    },
    /* ---------- 5.1.2 ---------- */
    {
      spec: '5.1.2', lesson: 1,
      heading: 'Anatomy of a one-dimensional array',
      html: '<table><thead><tr><th scope="col">Index</th><th scope="col">[0]</th><th scope="col">[1]</th><th scope="col">[2]</th><th scope="col">[3]</th><th scope="col">[4]</th></tr></thead><tbody>' +
        '<tr><th scope="row">scores</th><td>12</td><td>7</td><td>15</td><td>9</td><td>20</td></tr>' +
        '</tbody></table>' +
        '<ul><li><strong>One identifier</strong> – the whole array is called <code>scores</code>.</li>' +
        '<li><strong>Index from 0</strong> – five elements are numbered [0] to [4]. Each value is an <strong>element</strong>.</li>' +
        '<li><strong>Fixed size</strong> – set when the array is declared.</li>' +
        '<li><strong>One data type</strong> – every element is the same type (here, integer).</li>' +
        '<li><code>output scores[2]</code> gives 15, the <em>third</em> element. <code>set scores[2] = 18</code> replaces 15 with 18.</li>' +
        '<li><strong>Watch out:</strong> <code>scores[5]</code> does not exist. Five elements means indices 0 to 4, so index 5 is out of range.</li></ul>',
      code: 'declare scores[0 to 4] as integer'
    },
    {
      spec: '5.1.2', lesson: 1,
      heading: 'Working through an array with a loop',
      points: [
        'A <code>for</code> loop uses its counter as the index, so one loop can visit every element.',
        'To total the array, start <code>total</code> at 0 and add <code>scores[i]</code> each time round. For 12, 7, 15, 9, 20 the running totals are 12, 19, 34, 43, 63.',
        'To find the largest, start <code>largest</code> at the first element, then loop from index 1, replacing it whenever a bigger element is found.',
        'Use a <strong>trace table</strong> with one column for the index, one for the element and one for each variable. Fill in one row each time round the loop.'
      ],
      code: 'set largest = scores[0]\nfor i = 1 to 4\n  if scores[i] > largest then\n    set largest = scores[i]\n  end if\nnext i\noutput largest'
    },
    {
      spec: '5.1.2', lesson: 2,
      heading: 'What you can do to an array',
      html: '<table><thead><tr><th scope="col">Operation</th><th scope="col">What it means</th><th scope="col">Example</th></tr></thead><tbody>' +
        '<tr><td>Traverse</td><td>Visit every element in turn, using a loop</td><td><code>for i = 0 to 4 … next i</code></td></tr>' +
        '<tr><td>Read</td><td>Get the value at an index</td><td><code>output scores[2]</code></td></tr>' +
        '<tr><td>Update</td><td>Overwrite the value at an index. Nothing else moves.</td><td><code>set scores[3] = 10</code></td></tr>' +
        '<tr><td>Insert</td><td>Add a value at a position: later elements shift right</td><td>13 into index 2</td></tr>' +
        '<tr><td>Delete</td><td>Remove a value: later elements shift left</td><td>remove index 1</td></tr>' +
        '<tr><td>Search</td><td>Compare each element with a value until it is found</td><td>is 9 in scores?</td></tr>' +
        '</tbody></table>' +
        '<p>Sorting comes later, in Topic 9.</p>'
    },
    {
      spec: '5.1.2', lesson: 2,
      heading: 'Inserting and deleting in a fixed-size array',
      points: [
        '<strong>Insert:</strong> check there is a free space. Starting from the <strong>last</strong> element, move each element one place right until the target index is free. Then put the new value at the target index.',
        'Moving from the end means no value is overwritten before it has been moved.',
        'Example: inserting 13 at index 2 of 12, 7, 15, 9, (empty) gives 12, 7, 13, 15, 9.',
        '<strong>Delete:</strong> starting at the index being removed, copy each later element one place left. The last space is now free (mark it empty, or reduce the count of elements in use).',
        'Example: deleting index 1 of 12, 7, 15, 9, 20 gives 12, 15, 9, 20, (empty).',
        'An array has a fixed size, so when it is full nothing more can be inserted.',
        '<strong>Average:</strong> total the elements with a loop, then divide by the number of elements: 63 ÷ 5 = 12.6.'
      ]
    },
    {
      spec: '5.1.2', lesson: 2,
      heading: 'Searching an array with a flag',
      points: [
        '<strong>Before the loop:</strong> set the flag <code>found</code> to FALSE.',
        '<strong>Inside the loop:</strong> compare each element with the target.',
        '<strong>On a match:</strong> set the flag to TRUE and output the index (or the data).',
        '<strong>After the loop:</strong> if the flag is still FALSE, output “Not found”.',
        'Why not output “Not found” inside the loop? It would be printed for every element that does not match – even when the value is there.'
      ],
      code: 'set found = FALSE\ninput target\nfor i = 0 to 4\n  if scores[i] = target then\n    set found = TRUE\n    output "Found at index ", i\n  end if\nnext i\nif found = FALSE then\n  output "Not found"\nend if'
    },
    /* ---------- 5.1.3 ---------- */
    {
      spec: '5.1.3', lesson: 1,
      heading: 'Two-dimensional arrays: rows and columns',
      html: '<table><thead><tr><th scope="col">handsets</th><th scope="col">Jan [0]</th><th scope="col">Feb [1]</th><th scope="col">Mar [2]</th><th scope="col">Apr [3]</th></tr></thead><tbody>' +
        '<tr><th scope="row">001 [0]</th><td>34</td><td>43</td><td>23</td><td>51</td></tr>' +
        '<tr><th scope="row">002 [1]</th><td>26</td><td>47</td><td>54</td><td>14</td></tr>' +
        '<tr><th scope="row">003 [2]</th><td>31</td><td>28</td><td>40</td><td>37</td></tr>' +
        '</tbody></table>' +
        '<ul><li>A 2D array is a grid of elements, all of <strong>one data type</strong>, with two indices.</li>' +
        '<li><code>handsets[1, 2]</code> = row 1 (staff 002), column 2 (March) = 54.</li>' +
        '<li>3 rows × 4 columns = 12 elements, all integers.</li>' +
        '<li>To work along one row, keep the row index fixed and loop through the columns: row 1 totals 26 + 47 + 54 + 14 = 141.</li>' +
        '<li>To work down one column, keep the column index fixed and loop through the rows: column 1 totals 43 + 47 + 28 = 118.</li>' +
        '<li><strong>Which index comes first?</strong> These notes use [row, column]. Some mark schemes use (column, row). State your order and stay consistent.</li></ul>',
      code: 'declare handsets[0 to 2, 0 to 3] as integer'
    },
    {
      spec: '5.1.3', lesson: 2,
      heading: 'Nested loops: every element of a 2D array',
      points: [
        'To visit every element you need a loop inside a loop: the outer loop goes through the rows, the inner loop through the columns.',
        'The order visited is [0,0] [0,1] [0,2] [0,3], then [1,0] [1,1] …, then [2,0] … [2,3].',
        'The body of the inner loop runs (number of rows) × (number of columns) times: 3 × 4 = 12 for the handsets grid. Totalling every element gives 428.',
        'To find the largest value <em>and where it is</em>, store its row and column indices as well as the value. In the handsets grid: largest = 54, bestRow = 1, bestCol = 2.',
        'With <code>&gt;</code> (not <code>&gt;=</code>), a later equal value does not replace the first one found.'
      ],
      code: 'set total = 0\nfor staff = 0 to 2\n  for month = 0 to 3\n    set total = total + handsets[staff, month]\n  next month\nnext staff\noutput total'
    },
    {
      spec: '5.1.3', lesson: 2,
      heading: 'Writing an algorithm that searches a 2D array',
      points: [
        'A typical 6–8 mark question gives a 2D string array, where each row (or column) holds one item’s details, and asks you to find a value and output something about it.',
        'Work through a checklist – each line is usually a mark:',
        '1. Initialise variables, e.g. <code>set found = FALSE</code>.',
        '2. Input the value(s) to look for.',
        '3. A loop structure with the index increasing through every row.',
        '4–5. Compare the input with the right element(s), e.g. <code>data[i, 0]</code>.',
        '6. Output the success message with the related data from the same row.',
        '7. Output a message for the other failure (e.g. wrong password, not enough stock).',
        '8. After the loop, if the flag is still FALSE, output the not-found message.',
        'Set the flag as soon as the key (e.g. the username or code) matches. If you only set it on full success, a valid key with a wrong second value also outputs “not found”.',
        'Test with wrong data as well as correct data: it finds bugs that correct data never shows.'
      ]
    },
    /* ---------- 5.1.4 ---------- */
    {
      spec: '5.1.4', lesson: 1,
      heading: 'Records, fields and primary keys',
      html: '<table><thead><tr><th scope="col">StudentID</th><th scope="col">Name</th><th scope="col">YearGroup</th><th scope="col">AverageMark</th><th scope="col">Enrolled</th></tr></thead><tbody>' +
        '<tr><td>S0012</td><td>Ffion Hughes</td><td>12</td><td>71.5</td><td>True</td></tr>' +
        '<tr><td>S0013</td><td>Tom Price</td><td>12</td><td>64.0</td><td>True</td></tr>' +
        '<tr><td>S0014</td><td>Amira Khan</td><td>13</td><td>82.5</td><td>False</td></tr>' +
        '</tbody></table>' +
        '<ul><li><strong>Record:</strong> a collection of fields all related to a single entity – one row, e.g. S0013, Tom Price, 12, 64.0, True.</li>' +
        '<li><strong>Field:</strong> one item of data held for every record, e.g. Name.</li>' +
        '<li><strong>Primary key:</strong> a field that is a unique identifier for each record, e.g. StudentID. Names could repeat; IDs cannot.</li>' +
        '<li>Each field has its own data type: string, integer, real, Boolean.</li></ul>',
      code: 'record Student\n  studentID as string\n  name as string\n  yearGroup as integer\n  averageMark as real\n  enrolled as Boolean\nend record\n\ndeclare learners[0 to 29] as Student\noutput learners[3].name'
    },
    {
      spec: '5.1.4', lesson: 1,
      heading: 'Array or record?',
      html: '<table><thead><tr><th scope="col"></th><th scope="col">Array</th><th scope="col">Record</th></tr></thead><tbody>' +
        '<tr><th scope="row">Data types</th><td>One data type for every element</td><td>Fields can have different data types</td></tr>' +
        '<tr><th scope="row">Access</th><td>By index: <code>scores[2]</code></td><td>By field name: <code>learner.name</code></td></tr>' +
        '<tr><th scope="row">Holds</th><td>Many items of the same kind</td><td>All the data about one entity</td></tr>' +
        '<tr><th scope="row">Example</th><td>Monthly totals for each member of staff</td><td>One customer’s details</td></tr>' +
        '</tbody></table>' +
        '<p>An <strong>array of records</strong> combines both: many entities, each with mixed fields.</p>'
    },
    {
      spec: '5.1.4', lesson: 2,
      heading: 'Manipulating an array of records',
      points: [
        'Refer to one field of one record with the index, a dot and the field name: <code>learners[2].averageMark</code>.',
        '<strong>Update one field:</strong> <code>set learners[2].averageMark = 85.0</code> changes only that field. Nothing else moves.',
        '<strong>Search by a field:</strong> loop through the indices and compare <code>learners[i].studentID</code> with the value input, using a flag as for a 1D array.',
        '<strong>Count or total:</strong> loop through the records and test a field, e.g. count the learners whose averageMark is over 70.'
      ],
      code: 'set found = FALSE\ninput searchID\nfor i = 0 to 3\n  if learners[i].studentID = searchID then\n    output learners[i].name\n    set found = TRUE\n  end if\nnext i\nif found = FALSE then\n  output "Student not found"\nend if'
    },
    /* ---------- 5.1.5 ---------- */
    {
      spec: '5.1.5', lesson: 1,
      heading: 'Array or record: the quick test',
      points: [
        '<strong>One data type → array.</strong> A grid of integers by staff and month is a two-dimensional array, and its most suitable data type is integer.',
        '<strong>Several data types about one thing → record.</strong> A customer’s details are a record, because a record can store more than one data type and all the data relates to a single entity.',
        'Always give the <em>full</em> name: “two-dimensional array”, not just “array”.'
      ]
    },
    {
      spec: '5.1.5', lesson: 2,
      heading: 'Which data structure?',
      html: '<table><thead><tr><th scope="col">If the data is…</th><th scope="col">Use</th><th scope="col">Example</th></tr></thead><tbody>' +
        '<tr><td>A list of values, all one data type</td><td>1D array</td><td>Rainfall for 12 months</td></tr>' +
        '<tr><td>A grid of values, all one data type</td><td>2D array</td><td>Handsets per staff member per month</td></tr>' +
        '<tr><td>Several fields of different types about one thing</td><td>Record</td><td>One customer’s details</td></tr>' +
        '<tr><td>Many things, each with mixed fields</td><td>Array of records</td><td>Every customer’s details</td></tr>' +
        '</tbody></table>' +
        '<p>Ask: <strong>one data type or several? One entity or many?</strong></p>' +
        '<p><strong>Justify with the formula:</strong> structure + <em>because</em> + a reason about data types or entities. For example: “An array of records, because there are many members and each has fields of different data types.”</p>'
    }
  ],

  /* ========================================================= MISCONCEPTIONS */
  misconceptions: [
    { spec: '5.1.2', lesson: 1, wrong: 'The first element of an array is at index 1.', right: 'Arrays here are zero-based: the first element is at index 0, so <code>scores[2]</code> is the third element.' },
    { spec: '5.1.2', lesson: 1, wrong: 'An array declared <code>[0 to 4]</code> has an element at index 5.', right: 'It has five elements, [0] to [4]. Index 5 is out of range and causes an error.' },
    { spec: '5.1.2', lesson: 2, wrong: 'To insert, shift the elements right starting from the insertion index.', right: 'Start from the last element and work back. Starting at the insertion index overwrites values before they have been moved.' },
    { spec: '5.1.2', lesson: 2, wrong: 'A search should output “Not found” in the else branch inside the loop.', right: 'That prints it for every element that does not match. Use a flag and output “Not found” once, after the loop, only if the flag is still FALSE.' },
    { spec: '5.1.3', lesson: 1, wrong: 'A 2D reference is always written [row, column].', right: 'Some mark schemes use (column, row). State the order you are using and stay consistent.' },
    { spec: '5.1.4', lesson: 1, wrong: 'An array can hold a mix of data types, like a name, an age and a Boolean.', right: 'Every element of an array has the same data type. Mixed data types about one thing need a record.' },
    { spec: '5.1.4', lesson: 1, wrong: 'The primary key is the most important field.', right: 'The primary key is the field that uniquely identifies each record, e.g. StudentID.' }
  ],

  /* ===================================================== EXAM TECHNIQUE (from the lessons) */
  examTips: [
    { spec: '5.1.1', lesson: 1, text: 'For “describe a data structure and why it is used”, the two marks are the definition (a collection of related data) and the reason (convenient to organise; efficient to process as one item).' },
    { spec: '5.1.2', lesson: 1, text: 'Trace array code on paper first, with one column for the index, one for the element and one for each variable.' },
    { spec: '5.1.3', lesson: 1, text: 'When you write a 2D reference, state whether you are using [row, column] or (column, row), and stay consistent.' },
    { spec: '5.1.3', lesson: 2, text: 'For a long search algorithm, work through the checklist: initialise, input, loop, compare, output success, output each error, “not found” after the loop. Use self-documenting identifiers.' },
    { spec: '5.1.4', lesson: 1, text: 'When asked to describe a field, record or primary key “using examples from the table”, give both a definition and an example from the table.' },
    { spec: '5.1.5', lesson: 2, text: 'Name the full structure and add a “because”: e.g. “a two-dimensional array, because only one data type (integer) is required”.' }
  ],

  /* ============================================================== FLASHCARDS */
  flashcards: [
    /* 5.1.1 */
    { id: 'u1t5-511-fc1', spec: '5.1.1', lesson: 1, front: 'What is a data structure?', back: 'A group (collection) of related data, organised so it can be processed as one item.' },
    { id: 'u1t5-511-fc2', spec: '5.1.1', lesson: 1, front: 'Two reasons for using a data structure?', back: 'A convenient way to organise data relating to a real problem; efficient to process, because many elements are dealt with as one item.' },
    /* 5.1.2 */
    { id: 'u1t5-512-fc1', spec: '5.1.2', lesson: 1, front: 'Four features of an array?', back: 'One identifier; elements numbered by an index from 0; fixed size set when declared; one data type for every element.' },
    { id: 'u1t5-512-fc2', spec: '5.1.2', lesson: 1, front: 'Index?', back: 'The number that gives an element’s position in an array, starting from 0.' },
    { id: 'u1t5-512-fc3', spec: '5.1.2', lesson: 1, front: '<code>declare temps[0 to 6] as integer</code> – how many elements, and what is the last index?', back: '7 elements; the last index is 6. temps[7] would be out of range.' },
    { id: 'u1t5-512-fc4', spec: '5.1.2', lesson: 2, front: 'Traverse?', back: 'Visit every element of the array in turn, using a loop.' },
    { id: 'u1t5-512-fc5', spec: '5.1.2', lesson: 2, front: 'Steps to insert a value into the middle of an array?', back: 'Check there is a free space; starting from the last element, move each element one place right until the target index is free; put the new value at the target index.' },
    { id: 'u1t5-512-fc6', spec: '5.1.2', lesson: 2, front: 'Steps to delete a value from the middle of an array?', back: 'Starting at its index, copy each later element one place left; the last space is now free (mark it empty or reduce the count).' },
    { id: 'u1t5-512-fc7', spec: '5.1.2', lesson: 2, front: 'What does a flag do in a search?', back: 'It starts FALSE and is set TRUE on a match, so after the loop the program knows whether to output “Not found”.' },
    /* 5.1.3 */
    { id: 'u1t5-513-fc1', spec: '5.1.3', lesson: 1, front: 'Two-dimensional array?', back: 'A grid of elements of one data type, referred to by two indices, e.g. [row, column].' },
    { id: 'u1t5-513-fc2', spec: '5.1.3', lesson: 1, front: 'How many elements in <code>declare g[0 to 4, 0 to 2] as integer</code>?', back: '5 rows × 3 columns = 15.' },
    { id: 'u1t5-513-fc3', spec: '5.1.3', lesson: 2, front: 'What do you need to process every element of a 2D array?', back: 'Nested loops: an outer loop for the rows and an inner loop for the columns.' },
    { id: 'u1t5-513-fc4', spec: '5.1.3', lesson: 2, front: 'Why store bestRow and bestCol when finding the largest value?', back: 'They tell you where the value is, not just what it is.' },
    { id: 'u1t5-513-fc5', spec: '5.1.3', lesson: 2, front: 'In a 2D search, when should the flag be set to TRUE?', back: 'As soon as the key (e.g. the username) matches – so a wrong second value does not also give “not found”.' },
    /* 5.1.4 */
    { id: 'u1t5-514-fc1', spec: '5.1.4', lesson: 1, front: 'Record?', back: 'A collection of fields all related to a single entity – e.g. one row of a table.' },
    { id: 'u1t5-514-fc2', spec: '5.1.4', lesson: 1, front: 'Field?', back: 'One item of data held for every record, e.g. Name.' },
    { id: 'u1t5-514-fc3', spec: '5.1.4', lesson: 1, front: 'Primary key?', back: 'A field that is a unique identifier for each record, e.g. StudentID.' },
    { id: 'u1t5-514-fc4', spec: '5.1.4', lesson: 1, front: 'Three differences between an array and a record?', back: 'One data type vs different data types; access by index vs by field name; many items of one kind vs all the data about one entity.' },
    { id: 'u1t5-514-fc5', spec: '5.1.4', lesson: 2, front: 'How do you refer to the price field of the record at index 4 of <code>items</code>?', back: '<code>items[4].price</code>' },
    { id: 'u1t5-514-fc6', spec: '5.1.4', lesson: 2, front: 'Array of records?', back: 'An array where every element is a record with the same fields: many entities, each with mixed data types.' },
    /* 5.1.5 */
    { id: 'u1t5-515-fc1', spec: '5.1.5', lesson: 1, front: 'Quick test: array or record?', back: 'One data type → array. Several data types about one thing → record.' },
    { id: 'u1t5-515-fc2', spec: '5.1.5', lesson: 2, front: 'Two questions to ask when choosing a data structure?', back: 'One data type or several? One entity or many?' },
    { id: 'u1t5-515-fc3', spec: '5.1.5', lesson: 2, front: 'The formula for justifying a data structure?', back: 'Structure + because + a reason about data types or entities.' },
    { id: 'u1t5-515-fc4', spec: '5.1.5', lesson: 2, front: 'Which structure for every customer’s details?', back: 'An array of records – many customers, each with fields of different data types.' }
  ],

  /* =============================================================== QUESTIONS */
  questions: [
    /* ---------- 5.1.1 ---------- */
    {
      id: 'u1t5-511-q1', spec: '5.1.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Which is the best description of a <strong>data structure</strong>?',
      options: ['A collection of related data organised so it can be processed as one item', 'A single variable that holds one value', 'A loop that repeats a block of code', 'A file saved on secondary storage'],
      answer: 0,
      feedback: ['', 'A data structure groups many related values.', 'A loop is a control structure, not a data structure.', 'Files are covered in Topic 6; a data structure is about organising related data in a program.'],
      explanation: 'A data structure is a group of related data, organised so it can be processed as one item.'
    },
    {
      id: 'u1t5-511-q2', spec: '5.1.1', lesson: 1, type: 'mcq', skill: 'technique',
      question: '“Describe why data structures are used in computing. [2]” Which answer would earn <strong>both</strong> marks?',
      options: ['They are a convenient way to organise data for a real problem, and many elements can be processed efficiently as one item.', 'They make programs better.', 'They store data.', 'They are quicker to type than variables.'],
      answer: 0,
      feedback: ['', 'Too vague – it does not say how or why.', 'Every variable stores data; this does not say why a structure helps.', 'Not a reason the marks reward.'],
      explanation: 'The two marking points are a convenient way to organise data relating to a real problem, and efficiency from dealing with many elements as one item.'
    },
    /* ---------- 5.1.2 (Lesson 1) ---------- */
    {
      id: 'u1t5-512-q1', spec: '5.1.2', lesson: 1, type: 'input', skill: 'application',
      question: 'The array <code>heights</code> is declared <code>heights[0 to 5]</code> and holds 31, 18, 26, 40, 22, 15 (in index order). What is <code>heights[3]</code>?',
      accept: ['40'],
      explanation: 'Counting from index 0: [0] = 31, [1] = 18, [2] = 26, [3] = 40.'
    },
    {
      id: 'u1t5-512-q2', spec: '5.1.2', lesson: 1, type: 'input', skill: 'application',
      question: '<code>heights</code> holds 31, 18, 26, 40, 22, 15 (in index order, from index 0). What is the index of the value 15?',
      accept: ['5'],
      explanation: '15 is the sixth element, so its index is 5.'
    },
    {
      id: 'u1t5-512-q3', spec: '5.1.2', lesson: 1, type: 'mcq', skill: 'application',
      question: '<code>heights</code> is declared <code>heights[0 to 5]</code>. What happens when the program runs <code>output heights[6]</code>?',
      options: ['An error, because index 6 is out of range', 'It outputs the last element', 'It outputs 0', 'It outputs the first element'],
      answer: 0,
      feedback: ['', 'The last element is heights[5].', 'There is no element at index 6 to output.', 'Indices do not wrap round to the start.'],
      explanation: 'Six elements means indices 0 to 5. Index 6 does not exist, so it is out of range.'
    },
    {
      id: 'u1t5-512-q4', spec: '5.1.2', lesson: 1, type: 'input', skill: 'recall',
      question: 'How many elements does <code>declare marks[0 to 9] as integer</code> create?',
      accept: ['10', 'ten'],
      explanation: 'Indices 0 to 9 inclusive: 10 elements.'
    },
    {
      id: 'u1t5-512-q5', spec: '5.1.2', lesson: 1, type: 'input', skill: 'application',
      question: '<code>heights</code> holds 31, 18, 26, 40, 22, 15 (from index 0). What is output?',
      code: 'set total = 0\nfor i = 0 to 2\n  set total = total + heights[i]\nnext i\noutput total',
      accept: ['75'],
      explanation: 'Only indices 0 to 2 are added: 31 + 18 + 26 = 75.'
    },
    {
      id: 'u1t5-512-q6', spec: '5.1.2', lesson: 1, type: 'mcq', skill: 'application',
      question: '<code>heights</code> holds 31, 18, 26, 40, 22, 15 (from index 0). What is output?',
      code: 'set smallest = heights[0]\nfor i = 1 to 5\n  if heights[i] < smallest then\n    set smallest = heights[i]\n  end if\nnext i\noutput smallest',
      options: ['15', '31', '18', '40'],
      answer: 0,
      feedback: ['', '31 is only the starting value; 18 is smaller, so it is replaced.', '18 is replaced when 15 is reached at index 5.', '40 is the largest, but the test is “less than”.'],
      explanation: 'smallest goes 31 → 18 (index 1) and stays 18 until index 5, where 15 is smaller. Output: 15.'
    },
    /* ---------- 5.1.2 (Lesson 2) ---------- */
    {
      id: 'u1t5-512-q7', spec: '5.1.2', lesson: 2, type: 'mcq', skill: 'recall',
      question: '<code>set prices[1] = 2.40</code> is an example of which operation?',
      options: ['Update', 'Insert', 'Delete', 'Traverse'],
      answer: 0,
      feedback: ['', 'Insert adds a value and shifts the later elements right; here nothing moves.', 'Delete removes a value and shifts the later elements left.', 'Traverse visits every element with a loop.'],
      explanation: 'An update overwrites one element. Nothing else moves.'
    },
    {
      id: 'u1t5-512-q8', spec: '5.1.2', lesson: 2, type: 'input', skill: 'application', ignoreSpaces: true,
      question: '<code>vals</code> is declared <code>vals[0 to 5]</code> and holds 4, 9, 13, 21, 30, with index 5 empty. 17 is inserted at index 3. List the contents from index 0 to 5, separated by commas.',
      accept: ['4, 9, 13, 17, 21, 30'],
      explanation: 'Starting from the end, 30 moves to [5] and 21 moves to [4]. Index 3 is now free, so 17 goes there: 4, 9, 13, 17, 21, 30.'
    },
    {
      id: 'u1t5-512-q9', spec: '5.1.2', lesson: 2, type: 'mcq', skill: 'application',
      question: 'An array holds 6, 11, 15, 20. Index 0 is deleted by shifting the later elements left. What does it hold now?',
      options: ['11, 15, 20, (empty)', '(empty), 11, 15, 20', '6, 15, 20, (empty)', '11, 15, 20, 20 with nothing marked empty'],
      answer: 0,
      feedback: ['', 'That leaves a gap at the start; the later elements should move left.', 'That deletes index 1, not index 0.', 'After the shift, the last space should be marked empty (or the count reduced).'],
      explanation: 'Each later element moves one place left, and the last space becomes free: 11, 15, 20, (empty).'
    },
    {
      id: 'u1t5-512-q10', spec: '5.1.2', lesson: 2, type: 'mcq', skill: 'recall',
      question: 'When inserting into the middle of an array, why do you start moving elements from the <strong>last</strong> one?',
      options: ['So that no value is overwritten before it has been moved', 'Because the last element is the largest', 'Because arrays can only be read backwards', 'So that the array becomes sorted'],
      answer: 0,
      feedback: ['', 'The order of the values does not matter here.', 'Arrays can be read in either direction.', 'Inserting does not sort anything; sorting comes in Topic 9.'],
      explanation: 'If you started at the insertion index, copying it right would overwrite the next value before that value had been moved.'
    },
    {
      id: 'u1t5-512-q11', spec: '5.1.2', lesson: 2, type: 'input', skill: 'application',
      question: '<code>codes</code> holds "B4", "C1", "A9", "D7" (indices 0 to 3) and <code>target</code> is "A9". How many times does this code output “Not found”?',
      code: 'for i = 0 to 3\n  if codes[i] = target then\n    output "Found at index ", i\n  else\n    output "Not found"\n  end if\nnext i',
      accept: ['3', 'three'],
      explanation: 'The else branch runs for every element that does not match: indices 0, 1 and 3. So “Not found” is printed 3 times, even though the value was found.'
    },
    {
      id: 'u1t5-512-q12', spec: '5.1.2', lesson: 2, type: 'mcq', skill: 'technique',
      question: 'In a search that uses a flag, where should “Not found” be output?',
      options: ['After the loop, only if the flag is still FALSE', 'Inside the loop, whenever an element does not match', 'Before the loop starts', 'Inside the loop, when the index reaches the last element'],
      answer: 0,
      feedback: ['', 'That prints it for every non-matching element, even when the value is found.', 'Nothing has been searched yet.', 'The value may already have been found earlier.'],
      explanation: 'The flag starts FALSE and becomes TRUE on a match. Only after the loop do you know whether it was ever found.'
    },
    {
      id: 'u1t5-512-q13', spec: '5.1.2', lesson: 2, type: 'input', skill: 'application',
      question: '<code>laps</code> holds 14, 8, 11, 7 (indices 0 to 3). What is output?',
      code: 'set total = 0\nfor i = 0 to 3\n  set total = total + laps[i]\nnext i\noutput total / 4',
      accept: ['10', '10.0'],
      explanation: 'total = 14 + 8 + 11 + 7 = 40, and 40 ÷ 4 = 10.'
    },
    /* ---------- 5.1.3 (Lesson 1) ---------- */
    {
      id: 'u1t5-513-q1', spec: '5.1.3', lesson: 1, type: 'input', skill: 'application',
      question: '<code>stock[0 to 2, 0 to 3]</code> uses [row, column]. Row 0 holds 5, 12, 0, 8. Row 1 holds 9, 3, 14, 6. Row 2 holds 11, 7, 2, 10. What is <code>stock[1, 2]</code>?',
      accept: ['14'],
      explanation: 'Row 1 is 9, 3, 14, 6; column 2 is the third value, 14.'
    },
    {
      id: 'u1t5-513-q2', spec: '5.1.3', lesson: 1, type: 'input', skill: 'application',
      question: 'Using the same <code>stock</code> array (row 0: 5, 12, 0, 8; row 1: 9, 3, 14, 6; row 2: 11, 7, 2, 10), what is <code>stock[2, 0]</code>?',
      accept: ['11'],
      explanation: 'Row 2, column 0 is the first value in row 2: 11.'
    },
    {
      id: 'u1t5-513-q3', spec: '5.1.3', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'How many elements does <code>declare grid[0 to 3, 0 to 4] as integer</code> create?',
      options: ['20', '12', '9', '7'],
      answer: 0,
      feedback: ['', '3 × 4 forgets that each range includes index 0.', '4 + 5 adds the sizes – multiply them instead.', '7 adds the two upper bounds; you need rows × columns.'],
      explanation: '0 to 3 is 4 rows and 0 to 4 is 5 columns: 4 × 5 = 20 elements.'
    },
    {
      id: 'u1t5-513-q4', spec: '5.1.3', lesson: 1, type: 'input', skill: 'application',
      question: 'Using the same <code>stock</code> array (row 0: 5, 12, 0, 8; row 1: 9, 3, 14, 6; row 2: 11, 7, 2, 10), what is output?',
      code: 'set total = 0\nfor c = 0 to 3\n  set total = total + stock[2, c]\nnext c\noutput total',
      accept: ['30'],
      explanation: 'The row index stays at 2 while c goes through the columns: 11 + 7 + 2 + 10 = 30.'
    },
    {
      id: 'u1t5-513-q5', spec: '5.1.3', lesson: 1, type: 'mcq', skill: 'technique',
      question: 'An exam question writes a 2D reference as (column, row). You are used to [row, column]. What should you do?',
      options: ['State the order you are using in your answer and stay consistent', 'Always use [row, column], whatever the question uses, without saying so', 'Mix the two orders depending on the line', 'Avoid writing any 2D references'],
      answer: 0,
      feedback: ['', 'Without stating it, an examiner may read your references the wrong way round.', 'Inconsistent references make the algorithm wrong.', 'References are needed to access the data.'],
      explanation: 'Either order can be credited, as long as you state which one you are using and stay consistent.'
    },
    /* ---------- 5.1.3 (Lesson 2) ---------- */
    {
      id: 'u1t5-513-q6', spec: '5.1.3', lesson: 2, type: 'input', skill: 'application',
      question: 'An outer loop runs <code>for r = 0 to 3</code> and an inner loop inside it runs <code>for c = 0 to 4</code>. How many times does the body of the inner loop run?',
      accept: ['20', 'twenty'],
      explanation: '4 values of r × 5 values of c = 20.'
    },
    {
      id: 'u1t5-513-q7', spec: '5.1.3', lesson: 2, type: 'mcq', skill: 'application',
      question: 'The outer loop goes through the rows (0 to 1) and the inner loop through the columns (0 to 2). In what order are the elements visited, as [row, column]?',
      options: ['[0,0] [0,1] [0,2] [1,0] [1,1] [1,2]', '[0,0] [1,0] [0,1] [1,1] [0,2] [1,2]', '[0,0] [1,1] [0,1] [1,2] [0,2] [1,0]', '[1,2] [1,1] [1,0] [0,2] [0,1] [0,0]'],
      answer: 0,
      feedback: ['', 'That is the order when the outer loop is the columns.', 'The inner loop finishes a whole row before the row changes.', 'Both loops count upwards from 0.'],
      explanation: 'The inner loop runs through all the columns of row 0 before the outer loop moves on to row 1.'
    },
    {
      id: 'u1t5-513-q8', spec: '5.1.3', lesson: 2, type: 'input', skill: 'application', ignoreSpaces: true,
      question: '<code>levels[0 to 1, 0 to 2]</code> uses [row, column]. Row 0 holds 4, 15, 9. Row 1 holds 15, 2, 11. What are <code>bestRow</code> and <code>bestCol</code> at the end? Answer as row, column (e.g. 1, 2).',
      code: 'set largest = levels[0, 0]\nset bestRow = 0\nset bestCol = 0\nfor r = 0 to 1\n  for c = 0 to 2\n    if levels[r, c] > largest then\n      set largest = levels[r, c]\n      set bestRow = r\n      set bestCol = c\n    end if\n  next c\nnext r',
      accept: ['0, 1'],
      explanation: '15 at [0, 1] becomes the largest. The second 15 at [1, 0] is not greater than 15, so it does not replace it. bestRow = 0, bestCol = 1.'
    },
    {
      id: 'u1t5-513-q9', spec: '5.1.3', lesson: 2, type: 'input', skill: 'application',
      question: 'Using the same <code>levels</code> array (row 0: 4, 15, 9; row 1: 15, 2, 11), nested loops add every element to <code>total</code>, which starts at 0. What is the final total?',
      accept: ['56'],
      explanation: 'Row 0: 4 + 15 + 9 = 28. Row 1: 15 + 2 + 11 = 28. Total 56.'
    },
    {
      id: 'u1t5-513-q10', spec: '5.1.3', lesson: 2, type: 'mcq', skill: 'technique',
      question: 'A login algorithm loops through a 2D array of usernames and passwords. It sets <code>found = TRUE</code> only when the username <em>and</em> password both match. Tested with a real username and a wrong password, it outputs “Incorrect password” and then “User not found”. What is the best fix?',
      options: ['Set the flag to TRUE as soon as the username matches, then check the password', 'Move “User not found” inside the loop', 'Set the flag to TRUE before the loop', 'Remove the password check'],
      answer: 0,
      feedback: ['', 'Then it would be printed for every row that does not match.', 'Then “User not found” would never be output, even for a missing user.', 'The algorithm must still check the password.'],
      explanation: 'The flag records whether the user was found, so it should be set when the username matches. Then a wrong password no longer also reports “User not found”.'
    },
    /* ---------- 5.1.4 (Lesson 1) ---------- */
    {
      id: 'u1t5-514-q1', spec: '5.1.4', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'In a table of records, what is a <strong>field</strong>?',
      options: ['One item of data held for every record, such as Surname', 'A whole row of the table', 'A collection of records', 'A field whose values can repeat'],
      answer: 0,
      feedback: ['', 'A whole row is a record.', 'A collection of records is a table, or an array of records.', 'Whether values repeat does not define a field.'],
      explanation: 'A field is one item of data (one column) held for every record.'
    },
    {
      id: 'u1t5-514-q2', spec: '5.1.4', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A youth club stores MemberID (M301, M302, M303…), Name, Age, Fee and Paid for each member. Which field is most suitable as the <strong>primary key</strong>?',
      options: ['MemberID', 'Name', 'Age', 'Paid'],
      answer: 0,
      feedback: ['', 'Two members could have the same name.', 'Many members share the same age.', 'Paid is only True or False, so it repeats.'],
      explanation: 'MemberID is a unique identifier for each record.'
    },
    {
      id: 'u1t5-514-q3', spec: '5.1.4', lesson: 1, type: 'mcq', skill: 'application',
      question: 'In the youth club records, the Fee field holds values such as 12.50 and 10.00. What is its most suitable data type?',
      options: ['Real', 'Integer', 'Boolean', 'Character'],
      answer: 0,
      feedback: ['', 'Integers cannot hold the pence after the decimal point.', 'Boolean is only True or False.', 'A character is a single symbol.'],
      explanation: 'Fees have a fractional part, so real is the most suitable data type.'
    },
    {
      id: 'u1t5-514-q4', spec: '5.1.4', lesson: 1, type: 'input', skill: 'application',
      question: 'A record type <code>Item</code> has the fields code, name and price. How many records can <code>declare shop[0 to 49] as Item</code> hold?',
      accept: ['50', 'fifty'],
      explanation: 'Indices 0 to 49 give 50 elements, and each element is one Item record.'
    },
    {
      id: 'u1t5-514-q5', spec: '5.1.4', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Which statement correctly describes a difference between an array and a record?',
      options: ['An array holds one data type; a record’s fields can have different data types', 'An array is accessed by field name; a record by index', 'An array holds all the data about one entity; a record holds many items of the same kind', 'An array has no fixed size; a record does'],
      answer: 0,
      feedback: ['', 'The other way round: arrays use an index, records use field names.', 'The other way round: a record is one entity; an array is many items of one kind.', 'An array has a fixed size, set when it is declared.'],
      explanation: 'Arrays: one data type, access by index, many items of one kind. Records: mixed data types, access by field name, one entity.'
    },
    /* ---------- 5.1.4 (Lesson 2) ---------- */
    {
      id: 'u1t5-514-q6', spec: '5.1.4', lesson: 2, type: 'mcq', skill: 'application',
      question: '<code>team</code> is an array of records. What does <code>set team[1].points = 20</code> do?',
      options: ['Changes the points field of the record at index 1', 'Changes every record’s points to 20', 'Inserts a new record at index 1', 'Changes index 1 of a separate points array'],
      answer: 0,
      feedback: ['', 'Only the record at index 1 is changed.', 'It is an update, so nothing is inserted or moved.', 'points is a field of each record, not a separate array.'],
      explanation: 'The index picks the record, and the field name picks one item of data in it. It is an update: nothing else moves.'
    },
    {
      id: 'u1t5-514-q7', spec: '5.1.4', lesson: 2, type: 'input', skill: 'application',
      question: '<code>players</code> is an array of records with fields name and goals: [0] Cerys, 4; [1] Liam, 7; [2] Nia, 2; [3] Osian, 7. What is output?',
      code: 'set count = 0\nfor i = 0 to 3\n  if players[i].goals > 3 then\n    set count = count + 1\n  end if\nnext i\noutput count',
      accept: ['3', 'three'],
      explanation: 'Cerys (4), Liam (7) and Osian (7) have more than 3 goals; Nia (2) does not. Output: 3.'
    },
    {
      id: 'u1t5-514-q8', spec: '5.1.4', lesson: 2, type: 'mcq', skill: 'application',
      question: 'To find a player in <code>players</code> by name, which comparison goes inside the loop <code>for i = 0 to 3</code>?',
      options: ['players[i].name = searchName', 'players[searchName] = i', 'players.name = i', 'i = searchName'],
      answer: 0,
      feedback: ['', 'The index must be a number, not the name being searched for.', 'You must say which record, using the index.', 'That compares the index with a name.'],
      explanation: 'Use the loop counter to pick each record, then compare its name field with the value input.'
    },
    {
      id: 'u1t5-514-q9', spec: '5.1.4', lesson: 2, type: 'input', skill: 'application', ignoreSpaces: true,
      question: 'Using the <code>players</code> array ([0] Cerys, [1] Liam, [2] Nia, [3] Osian), write one pseudo-code statement that changes Nia’s goals to 5.',
      accept: ['set players[2].goals = 5', 'players[2].goals = 5', 'players[2].goals ← 5'],
      explanation: 'Nia is at index 2, so: set players[2].goals = 5.'
    },
    /* ---------- 5.1.5 (Lesson 1) ---------- */
    {
      id: 'u1t5-515-q1', spec: '5.1.5', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A coach records the number of goals each of 8 players scored in each of 6 matches. Which data structure is most suitable?',
      options: ['A two-dimensional array', 'A record', 'A one-dimensional array', 'A single Boolean variable'],
      answer: 0,
      feedback: ['', 'Every value is the same data type (integer), so a record is not needed.', 'The data has two dimensions: players and matches.', 'A Boolean holds only True or False.'],
      explanation: 'All the values are integers, arranged by player (rows) and match (columns): a two-dimensional array.'
    },
    {
      id: 'u1t5-515-q2', spec: '5.1.5', lesson: 1, type: 'mcq', skill: 'technique',
      question: 'A surgery stores one patient’s name, date of birth, phone number and whether they need a reminder. Which is the best answer to “state the most suitable data structure and justify it [2]”?',
      options: ['A record, because it can store more than one data type and all the data relates to a single patient', 'A record, because records are bigger', 'A two-dimensional array, because there are four items', 'A record, because it is quicker'],
      answer: 0,
      feedback: ['', 'Size is not the reason; the justification must be about data types or entities.', 'An array holds one data type, but these items are a mix of types.', 'Speed is not the reason the marks reward.'],
      explanation: 'Name the structure, then justify it with data types (more than one) and entities (one patient).'
    },
    /* ---------- 5.1.5 (Lesson 2) ---------- */
    {
      id: 'u1t5-515-q3', spec: '5.1.5', lesson: 2, type: 'mcq', skill: 'application',
      question: 'A sports centre stores the name, age and phone number of all 300 members. Which data structure is most suitable?',
      options: ['An array of records', 'A record', 'A one-dimensional array', 'A two-dimensional array of integers'],
      answer: 0,
      feedback: ['', 'One record holds the details of only one member.', 'An array of one data type cannot hold names and ages together.', 'The names and phone numbers are not integers.'],
      explanation: 'Many entities (members), each with fields of different data types: an array of records.'
    },
    {
      id: 'u1t5-515-q4', spec: '5.1.5', lesson: 2, type: 'mcq', skill: 'application',
      question: 'A weather station stores the rainfall recorded every hour for one day. Which data structure is most suitable?',
      options: ['A one-dimensional array', 'A two-dimensional array', 'A record', 'An array of records'],
      answer: 0,
      feedback: ['', 'There is only one dimension: the hour.', 'Every value is the same data type, so a record is not needed.', 'There are no mixed fields.'],
      explanation: 'A single list of 24 values, all of one data type (real): a one-dimensional array.'
    },
    {
      id: 'u1t5-515-q5', spec: '5.1.5', lesson: 2, type: 'mcq', skill: 'application',
      question: 'A program stores which symbol (X, O or blank) is in each square of a 3 × 3 noughts-and-crosses board. Which data structure is most suitable?',
      options: ['A two-dimensional array', 'A one-dimensional array of records', 'A record', 'A single string'],
      answer: 0,
      feedback: ['', 'Each square holds only one item of one data type, so records are not needed.', 'The board is a grid of the same kind of data, not one entity with mixed fields.', 'A grid with rows and columns is clearer as a 2D array.'],
      explanation: 'A grid of rows and columns where every square holds the same data type (a character or string): a two-dimensional array.'
    },
    {
      id: 'u1t5-515-q6', spec: '5.1.5', lesson: 2, type: 'mcq', skill: 'technique',
      question: 'Which is the best justification for storing the marks of 25 students in 4 tests in a two-dimensional array?',
      options: ['All the values are one data type (integer), arranged in rows (students) and columns (tests)', 'Each student has fields of different data types', 'There is only one item of data', 'Arrays are always better than records'],
      answer: 0,
      feedback: ['', 'Mixed data types would point to a record.', 'There are 100 marks.', 'A justification must explain why for this data.'],
      explanation: 'Use the formula: structure + because + a reason about data types or entities.'
    }
  ],

  /* ============================================================ EXAM-STYLE */
  exam: [
    {
      id: 'u1t5-511-e1', spec: '5.1.1', lesson: 1, marks: 2,
      question: 'A fitness app stores the number of steps walked on each day of a year. Explain why the programmer should store these values in an array rather than in 365 separate variables.',
      markPoints: [
        'One identifier is used for all the values, instead of 365 different names.',
        'A loop can process every element using its index (e.g. to total or search them), so there is less code.',
        'The data is related, so it is convenient to organise and deal with it as one item.'
      ],
      technique: 'Link each point to this data: one name for 365 values, and one loop instead of 365 lines.'
    },
    {
      id: 'u1t5-513-e1', spec: '5.1.3', lesson: 1, marks: 3,
      question: 'A cinema records the number of tickets sold for each of 3 screens on each of 4 days, in an array <code>sold[0 to 2, 0 to 3]</code>. State the full name of this data structure, the most suitable data type for it, and how many elements it has.',
      markPoints: [
        'Two-dimensional array.',
        'Integer (ticket numbers are whole numbers, and only one data type is needed).',
        '12 elements (3 rows × 4 columns).'
      ],
      technique: '“Array” alone is not the full name – say “two-dimensional array”.'
    },
    {
      id: 'u1t5-514-e1', spec: '5.1.4', lesson: 1, marks: 4,
      context: '<table><thead><tr><th scope="col">MemberID</th><th scope="col">Name</th><th scope="col">Age</th><th scope="col">Fee</th><th scope="col">Paid</th></tr></thead><tbody>' +
        '<tr><td>M301</td><td>Seren Lloyd</td><td>16</td><td>12.50</td><td>True</td></tr>' +
        '<tr><td>M302</td><td>Josh Bevan</td><td>17</td><td>12.50</td><td>False</td></tr>' +
        '<tr><td>M303</td><td>Priya Shah</td><td>16</td><td>10.00</td><td>True</td></tr>' +
        '</tbody></table>',
      question: 'Using examples from the table, describe (i) a <strong>record</strong> and (ii) a <strong>primary key</strong>.',
      markPoints: [
        '(i) Example: any whole row, e.g. M302, Josh Bevan, 17, 12.50, False.',
        '(i) A record is a collection of fields all related to a single entity (one member).',
        '(ii) Example: MemberID.',
        '(ii) A primary key is a unique identifier for each record (names or ages could repeat).'
      ],
      technique: 'Each part has one mark for the example and one for the description – give both.'
    },
    {
      id: 'u1t5-515-e1', spec: '5.1.5', lesson: 1, marks: 4,
      question: 'A dental practice wants to store: (i) the number of appointments each of 4 dentists has on each of 5 days, and (ii) the name, date of birth, phone number and NHS status (yes or no) of one patient. State the most suitable data structure for each and justify your choices.',
      markPoints: [
        '(i) Two-dimensional array.',
        '(i) All the values are the same data type (integer), arranged by dentist and day.',
        '(ii) Record.',
        '(ii) The details have different data types (string, date, Boolean) and all relate to a single patient.'
      ],
      technique: 'One data type → array; several data types about one thing → record. Always add a “because”.'
    },
    {
      id: 'u1t5-512-e1', spec: '5.1.2', lesson: 2, marks: 3,
      question: 'An array <code>times[0 to 6]</code> holds six race times in order, in indices 0 to 5, with index 6 empty. Describe the steps needed to insert a new time at index 3.',
      markPoints: [
        'Check there is a free space (index 6 is empty).',
        'Starting from the last element, move each element one place to the right: [5] to [6], [4] to [5], [3] to [4].',
        'Moving from the end means no value is overwritten before it has been moved.',
        'Put the new time at index 3.'
      ],
      technique: 'Say which way the elements move and from which end – that is where most marks are lost.'
    },
    {
      id: 'u1t5-512-e2', spec: '5.1.2', lesson: 2, marks: 2,
      question: '<code>queue[0 to 7]</code> holds the names of 8 people waiting for a ride, and every element is in use. Explain why a ninth name cannot be inserted, and suggest one thing the program could do instead.',
      markPoints: [
        'An array has a fixed size, set when it is declared, so it cannot grow beyond 8 elements.',
        'Delete / remove a name first (e.g. when someone leaves the queue).',
        'Or declare a larger array and copy the names into it.'
      ]
    },
    {
      id: 'u1t5-513-e2', spec: '5.1.3', lesson: 2, marks: 6,
      context: '<p>A bike hire scheme stores its bikes in a two-dimensional string array <code>bikes[0 to 9, 0 to 2]</code>, using [row, column]. Each row is one bike: column 0 is the bike ID, column 1 is the status (“Available” or “On hire”) and column 2 is the location.</p>',
      question: 'Write an algorithm, using pseudo-code, that lets a user enter a bike ID. If the bike is available, output “Ready at” followed by its location. If it is on hire, output a suitable message. If the ID is not found, output a suitable error message. Use self-documenting identifiers.',
      code: 'Example rows:\n[0]  B101  Available  Bay Station\n[1]  B102  On hire    Pier Head\n[2]  B103  Available  Castle Gate\n…\n[9]  B110  On hire    Bay Station',
      markPoints: [
        'Initialise a flag, e.g. set found = FALSE.',
        'Input the bike ID.',
        'A loop with the index increasing through all 10 rows (0 to 9).',
        'Compare the ID input with bikes[i, 0].',
        'Set the flag to TRUE when the ID matches.',
        'Check bikes[i, 1] = "Available" and output “Ready at” with bikes[i, 2].',
        'Otherwise output a message that the bike is on hire.',
        'After the loop, if the flag is still FALSE, output “Bike not found”.'
      ],
      technique: 'Work through the checklist: initialise, input, loop, compare, output success, output each error, “not found” after the loop. Set the flag when the ID matches, not only on success.'
    },
    {
      id: 'u1t5-514-e2', spec: '5.1.4', lesson: 2, marks: 3,
      context: '<p><code>players</code> is an array of records, <code>players[0 to 3]</code>. Each record has the fields name and goals.</p>',
      question: 'Write pseudo-code that outputs the name of every player who has scored more than 5 goals.',
      markPoints: [
        'A loop through every record, e.g. for i = 0 to 3 … next i.',
        'Compare the goals field of the current record: if players[i].goals > 5.',
        'Output the name field of that record: output players[i].name.'
      ],
      technique: 'Use the loop counter as the index, then a dot and the field name.'
    },
    {
      id: 'u1t5-515-e2', spec: '5.1.5', lesson: 2, marks: 4,
      question: 'A theatre wants to store: (a) whether each seat in a 20-row, 30-seat-per-row auditorium is booked, and (b) the booking reference, customer name, date and price of every booking made this year. State the most suitable data structure for each and justify your choices.',
      markPoints: [
        '(a) Two-dimensional array.',
        '(a) The seats form a grid of rows and columns, and every element is the same data type (Boolean).',
        '(b) Array of records.',
        '(b) There are many bookings, and each has fields of different data types (string, date, real).'
      ],
      technique: 'Ask: one data type or several? One entity or many? Then use the formula: structure + because + reason.'
    }
  ],

  /* ============================================================ TRACE TABLES */
  traces: [
    {
      id: 'u1t5-512-t1', spec: '5.1.2', lesson: 1,
      title: 'Traverse: total of values over 9',
      intro: '<p><code>ages</code> is declared <code>ages[0 to 4]</code> and holds 15, 8, 22, 10, 5. Fill in <code>ages[i]</code> and <code>total</code> each time round the loop.</p>',
      code: 'set total = 0\nfor i = 0 to 4\n  if ages[i] > 9 then\n    set total = total + ages[i]\n  end if\nnext i\noutput total',
      columns: ['i', 'ages[i]', 'total'],
      rows: [
        ['start', '–', '0'],
        ['0', '15', '15'],
        ['1', '8', '15'],
        ['2', '22', '37'],
        ['3', '10', '47'],
        ['4', '5', '47']
      ],
      given: [[0, 0], [0, 1], [0, 2], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0]],
      explanation: 'Only 15, 22 and 10 are greater than 9: 15 + 22 + 10 = 47. Output: 47.'
    },
    {
      id: 'u1t5-512-t2', spec: '5.1.2', lesson: 2,
      title: 'Insert “M” at index 2',
      intro: '<p><code>letters[0 to 5]</code> holds F, K, P, T, W with index 5 empty (–). “M” is inserted at index 2. Fill in the array after each step.</p>',
      code: 'Check there is a free space.\nStarting from the last element, move each element one place right.\nStop when index 2 is free, then put "M" there.',
      columns: ['Step', '[0]', '[1]', '[2]', '[3]', '[4]', '[5]'],
      rows: [
        ['Start', 'F', 'K', 'P', 'T', 'W', '–'],
        ['Move [4] to [5]', 'F', 'K', 'P', 'T', 'W', 'W'],
        ['Move [3] to [4]', 'F', 'K', 'P', 'T', 'T', 'W'],
        ['Move [2] to [3]', 'F', 'K', 'P', 'P', 'T', 'W'],
        ['Put M in [2]', 'F', 'K', 'M', 'P', 'T', 'W']
      ],
      given: [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [1, 0], [2, 0], [3, 0], [4, 0]],
      explanation: 'Each move copies an element one place right, so for a moment it appears twice. Working from the end means nothing is lost. Result: F, K, M, P, T, W.'
    },
    {
      id: 'u1t5-512-t3', spec: '5.1.2', lesson: 2,
      title: 'Delete index 1',
      intro: '<p><code>nums[0 to 4]</code> holds 30, 45, 12, 60, 25. The element at index 1 is deleted by shifting the later elements left. Fill in the array after each step.</p>',
      code: 'Starting at index 1, copy each later element one place left.\nThen mark the last position as empty.',
      columns: ['Step', '[0]', '[1]', '[2]', '[3]', '[4]'],
      rows: [
        ['Start', '30', '45', '12', '60', '25'],
        ['Copy [2] to [1]', '30', '12', '12', '60', '25'],
        ['Copy [3] to [2]', '30', '12', '60', '60', '25'],
        ['Copy [4] to [3]', '30', '12', '60', '25', '25'],
        ['Mark [4] empty', '30', '12', '60', '25', '–']
      ],
      given: [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [1, 0], [2, 0], [3, 0], [4, 0], [4, 5]],
      explanation: '45 is overwritten by the first copy. Each later element moves one place left, and the last space is freed: 30, 12, 60, 25, (empty).'
    },
    {
      id: 'u1t5-513-t1', spec: '5.1.3', lesson: 2,
      title: 'Nested loops: total of a 2D array',
      intro: '<p><code>points[0 to 1, 0 to 2]</code> uses [row, column]. Row 0 (team A) holds 7, 4, 9. Row 1 (team B) holds 6, 8, 3. Fill in <code>points[r, c]</code> and <code>total</code> each time the inner loop runs.</p>',
      code: 'set total = 0\nfor r = 0 to 1\n  for c = 0 to 2\n    set total = total + points[r, c]\n  next c\nnext r\noutput total',
      columns: ['r', 'c', 'points[r, c]', 'total'],
      rows: [
        ['0', '0', '7', '7'],
        ['0', '1', '4', '11'],
        ['0', '2', '9', '20'],
        ['1', '0', '6', '26'],
        ['1', '1', '8', '34'],
        ['1', '2', '3', '37']
      ],
      given: [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [2, 1], [3, 0], [3, 1], [4, 0], [4, 1], [5, 0], [5, 1]],
      explanation: 'The inner loop runs 2 × 3 = 6 times, visiting all of row 0 before row 1. Output: 37.'
    },
    {
      id: 'u1t5-514-t1', spec: '5.1.4', lesson: 2,
      title: 'Search an array of records with a flag',
      intro: '<p><code>books[0 to 3]</code> is an array of records with the fields code and title: [0] K40, Atlas; [1] R12, Poems; [2] K41, Maps; [3] T07, Tides. The user enters K41. Fill in whether each code matches (Yes or No) and the value of <code>found</code>.</p>',
      code: 'set found = FALSE\ninput target\nfor i = 0 to 3\n  if books[i].code = target then\n    set found = TRUE\n    output books[i].title\n  end if\nnext i\nif found = FALSE then\n  output "Not found"\nend if',
      columns: ['i', 'books[i].code', 'Match?', 'found'],
      rows: [
        ['start', '–', '–', 'FALSE'],
        ['0', 'K40', 'No', 'FALSE'],
        ['1', 'R12', 'No', 'FALSE'],
        ['2', 'K41', 'Yes', 'TRUE'],
        ['3', 'T07', 'No', 'TRUE']
      ],
      given: [[0, 0], [0, 1], [0, 2], [0, 3], [1, 0], [1, 1], [2, 0], [2, 1], [3, 0], [3, 1], [4, 0], [4, 1]],
      explanation: 'Only books[2].code matches, so “Maps” is output and found becomes TRUE. It stays TRUE, so “Not found” is skipped after the loop.'
    }
  ]
});
