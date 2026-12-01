/*
 * Revision: Unit 3, Topic 3 – Algorithms and programs.
 * Written only from the Topic 3 lesson resources (resources/unit3/topic3), Lessons 1–10: the slides,
 * the Forms quizzes and the interactive activities. Lesson 11 (the topic assessment) is not used.
 * Items are in specification order; every item has `spec` and `lesson`.
 * Practice questions use new data – no past-paper questions are reproduced.
 */
RS.content.registerTopic({
  id: 'u3-t3',
  unit: 3,
  topic: 3,
  title: 'Algorithms and programs',
  icon: 'sort',
  colour: 'orange',
  summary: 'Defining algorithms, recursion, validation and verification, bubble, insertion and quicksort, linear and binary search, Dijkstra’s shortest path, Big O notation, logical operators, traversal, compression and testing.',
  keywords: ['algorithm', 'pseudo-code', 'flowchart', 'structured English', 'sequence', 'selection', 'iteration', 'recursion', 'base case', 'call stack', 'stack overflow', 'validation', 'verification', 'range check', 'type check', 'length check', 'presence check', 'format check', 'double entry', 'proofreading', 'bubble sort', 'insertion sort', 'quicksort', 'pivot', 'partition', 'linear search', 'binary search', 'midpoint', 'Dijkstra', 'shortest path', 'graph', 'weight', 'adjacency matrix', 'Big O', 'complexity', 'O(log n)', 'O(n²)', 'comparisons', 'exchanges', 'passes', 'NAND', 'NOR', 'truth table', 'traversal', 'pre-order', 'in-order', 'post-order', 'compression', 'lossy', 'lossless', 'run-length encoding', 'RLE', 'dictionary', 'Huffman', 'JPEG', 'MP3', 'compression ratio', 'percentage saving', 'test data', 'boundary', 'dry run', 'trace table', 'logical error'],
  specRefs: [
    'Lesson 1 – 3.1.1 defining algorithms; 3.2.1 recursion',
    'Lesson 2 – 3.3.1 validation and verification; 3.4.2 bubble sort and insertion sort',
    'Lesson 3 – 3.4.1 why we need different sorts; 3.4.2 quicksort; 3.2.1 recursion in quicksort',
    'Lesson 4 – 3.5.3 following and altering searches; 3.5.4 writing a binary search',
    'Lesson 5 – 3.5.1 shortest path (Dijkstra)',
    'Lesson 6 – 3.10.1 Big O notation',
    'Lesson 7 – 3.4.3 and 3.4.4 efficiency of sorts; 3.5.2 efficiency of searches; 3.6.1 logical operators',
    'Lesson 8 – 3.7.1 traversal; 3.8.1 compression and run-length encoding',
    'Lesson 9 – 3.8.1 dictionary, Huffman and lossy compression; 3.8.2 comparing compression algorithms',
    'Lesson 10 – 3.9.1 test data; 3.9.2 dry runs; 3.9.3 purpose of an algorithm'
  ],

  /* =================================================================== NOTES */
  notes: [
    /* ---------- 3.1.1 ---------- */
    {
      spec: '3.1.1', lesson: 1,
      heading: 'What is an algorithm?',
      points: [
        'An algorithm is an unambiguous <strong>step-by-step set of instructions or rules</strong> that provides a <strong>solution to a specific problem</strong>. (A 2-mark definition: one mark for each half.)',
        'Every algorithm is built from <strong>sequence</strong> (instructions carried out in order), <strong>selection</strong> (a decision based on a true/false condition) and <strong>iteration</strong> (repeating a set of instructions).',
        'Selection can be single alternative (<code>if</code>), dual alternative (<code>if … else</code>) or multiple selection (<code>if … else if … else</code>).'
      ]
    },
    {
      spec: '3.1.1', lesson: 1,
      heading: 'Three kinds of iteration',
      html: '<table><thead><tr><th scope="col">Loop</th><th scope="col">How it works</th></tr></thead><tbody>' +
        '<tr><td>Count-controlled (<code>for … next</code>)</td><td>Repeats a fixed number of times. <code>for i = 1 to 5</code> outputs 1 2 3 4 5 – both ends are included.</td></tr>' +
        '<tr><td>Condition at the end (<code>repeat … until</code>)</td><td>The condition is checked at the END, so the loop always runs at least once.</td></tr>' +
        '<tr><td>Condition at the start (<code>while … end while</code>)</td><td>The condition is checked at the START, so the loop might never run at all.</td></tr>' +
        '</tbody></table>'
    },
    {
      spec: '3.1.1', lesson: 1,
      heading: 'Three ways to define an algorithm',
      points: [
        '<strong>Pseudo-code</strong> – a generic, language-independent way of writing an algorithm. It cannot be translated directly into machine code, but a developer can read it and turn it into a program.',
        '<strong>Flowchart</strong> – a diagrammatic, visual representation of the inputs, outputs and processes of an algorithm, using standard symbols joined by flow lines. Input and output are parallelograms, <code>set</code> becomes an operation box, and a decision always has two labelled exits (Yes/No).',
        '<strong>Structured English</strong> – breaks the algorithm down into simple English statements that show a step-by-step solution, using keywords such as IF and REPEAT.',
        '“Describe one method of defining algorithms” [2] = 1 mark for naming the method + 1 mark for describing it.'
      ]
    },
    {
      spec: '3.1.1', lesson: 1,
      heading: 'WJEC pseudo-code conventions',
      points: [
        'Subroutines start with <code>Declare</code>, each word of the name is capitalised, parameters go in brackets, and they finish with <code>End Subroutine</code>.',
        'Use <code>call</code> to run a subroutine, and <code>set</code> with a single <code>=</code> for assignment.',
        'Declare variables like <code>age is integer</code>; use <code>input</code> and <code>output</code>; indent the contents of every block.'
      ],
      code: 'Declare CalculatePay(hours, rate)\n    set pay = hours * rate\n    return pay\nEnd Subroutine\n\noutput call CalculatePay(40, 13.50)'
    },
    /* ---------- 3.2.1 ---------- */
    {
      spec: '3.2.1', lesson: 1,
      heading: 'What is recursion?',
      points: [
        'Recursion is a programming technique where a function <strong>calls itself</strong> to solve a problem in smaller increments, until a <strong>base case</strong> (terminating condition) is met.',
        'Characteristics: it calls itself (the recursive case); the <strong>parameter changes</strong> each call, moving closer to the base case; it has a base case that stops the calls and starts returning values.',
        'Iterative and recursive factorial give the same answer: one uses a loop and an updated variable, the other calls itself with <code>n - 1</code> and has no loop at all.'
      ],
      code: 'Declare Factorial(n)\n    if n <= 1\n        return 1                          // base case\n    else\n        return n * call Factorial(n - 1)  // recursive case\n    end if\nEnd Subroutine'
    },
    {
      spec: '3.2.1', lesson: 1,
      heading: 'The call stack',
      points: [
        'Every call is <strong>pushed</strong> onto the call stack with its parameter values, local variables and return address. Each call waits for the one below it to return.',
        'When the base case is reached, each call returns its value and is <strong>popped</strong> off the stack, in LIFO order. Factorial(4) makes 4 calls and returns 24.',
        'If the base case is missing or never reached, calls keep being pushed until the stack runs out of memory and the program crashes: <strong>stack overflow</strong>.'
      ]
    },
    {
      spec: '3.2.1', lesson: 1,
      heading: 'The elegance of recursion, and its cost',
      html: '<table><thead><tr><th scope="col"></th><th scope="col">Iteration</th><th scope="col">Recursion</th></tr></thead><tbody>' +
        '<tr><td>Code length</td><td>Usually longer</td><td>Usually shorter and more compact</td></tr>' +
        '<tr><td>Memory</td><td>No demands on stack space</td><td>Each call adds to the call stack</td></tr>' +
        '<tr><td>Understanding</td><td>Easier to program and maintain</td><td>Elegant, but harder to follow</td></tr>' +
        '<tr><td>Debugging</td><td>Easier to dry run and debug</td><td>Harder to dry run and debug</td></tr>' +
        '<tr><td>Main risk</td><td>Infinite loop</td><td>Stack overflow</td></tr>' +
        '<tr><td>Best for</td><td>Simple repetition, limited memory</td><td>Divide and conquer problems, e.g. quicksort</td></tr>' +
        '</tbody></table>' +
        '<p><strong>Elegance:</strong> generally more elegant, a simpler (less complex) design that often removes the need for loops, less code, and the problem is broken recursively into sub-problems (divide and conquer).</p>'
    },
    {
      spec: '3.2.1', lesson: 3,
      heading: 'Recursion in quicksort',
      points: [
        'Factorial calls itself once; quicksort calls itself <strong>up to twice</strong> – once for the left part and once for the right part.',
        'What gets smaller: in factorial the parameter n; in quicksort the sub-list from indexLow to indexHi.',
        'Stopping condition: quicksort has no line that says “base case”. A sub-list with 0 or 1 items is never called, because both <code>if</code> conditions are false.',
        'On the call stack, factorial makes one frame per call in a single line; quicksort’s calls form a tree.'
      ]
    },
    /* ---------- 3.3.1 ---------- */
    {
      spec: '3.3.1', lesson: 2,
      heading: 'Validation and verification',
      points: [
        '<strong>Validation</strong> makes sure that data is sensible, reasonable, complete and within acceptable boundaries. It checks data against a set of validation rules set up in a program.',
        'The big limitation: validation only proves data has a <em>reasonable</em> value. It cannot prove the data is what the user intended – a date of birth can pass every check and still be wrong.',
        '<strong>Verification</strong> checks that the data entered is <strong>consistent</strong>: that it matches what was intended or the original source.',
        '<strong>Double entry</strong> – the same data is entered twice and the two entries are compared (e.g. “confirm password”).',
        '<strong>Proofreading</strong> – the entered data is compared with the original document or source, or shown back to the user to confirm.'
      ]
    },
    {
      spec: '3.3.1', lesson: 2,
      heading: 'Five validation checks',
      html: '<table><thead><tr><th scope="col">Check</th><th scope="col">What it checks</th><th scope="col">Example</th></tr></thead><tbody>' +
        '<tr><td>Range</td><td>Data falls within a specified range</td><td>Age between 16 and 99</td></tr>' +
        '<tr><td>Type</td><td>Data is of the expected type</td><td>Age is an integer, not “sixteen”</td></tr>' +
        '<tr><td>Length</td><td>Data has the correct length</td><td>Password 8 to 16 characters</td></tr>' +
        '<tr><td>Presence</td><td>Essential data is not left blank</td><td>Username cannot be empty</td></tr>' +
        '<tr><td>Format</td><td>Data is in a particular format</td><td>Email matches a pattern such as name@site.com</td></tr>' +
        '</tbody></table>' +
        '<p>Exam tip: name the check <strong>and</strong> say what it checks – “range check” alone rarely earns the mark.</p>'
    },
    {
      spec: '3.3.1', lesson: 2,
      heading: 'Validation in an algorithm',
      points: [
        'Each check can be written as its own subroutine that returns TRUE (valid) or FALSE (invalid).',
        'Because the limits are parameters, the same RangeCheck can be reused for an age and for a test mark out of 100.',
        'Test each check with boundary values: using &gt; instead of &gt;= would wrongly reject the lowest valid value.'
      ],
      code: 'Declare RangeCheck(value, minValue, maxValue)\n    if value >= minValue AND value <= maxValue\n        return TRUE\n    else\n        return FALSE\n    end if\nEnd Subroutine\n\noutput call RangeCheck(50, 0, 100)    // TRUE\noutput call RangeCheck(150, 0, 100)   // FALSE'
    },
    /* ---------- 3.4.1 ---------- */
    {
      spec: '3.4.1', lesson: 3,
      heading: 'Why do we need different sorting algorithms?',
      points: [
        'No single sorting algorithm is best in every situation. The right choice depends on the data and the system.',
        '<strong>Size of the data</strong> – bubble and insertion sort are simple and fine for small lists, but their comparisons grow much faster than the list. Quicksort is usually far faster for large data sets.',
        '<strong>How ordered it already is</strong> – insertion sort is very efficient on nearly sorted data, and so is a bubble sort that stops when a pass makes no swaps.',
        '<strong>Memory</strong> – bubble and insertion sort are non-recursive and sort in place, using very little extra memory. Quicksort is recursive: every call adds a stack frame, and very large data risks stack overflow.',
        '<strong>Simplicity</strong> – non-recursive sorts are easier to write, understand, trace and debug. Quicksort is compact and elegant, but harder to dry run.'
      ]
    },
    {
      spec: '3.4.1', lesson: 3,
      heading: 'Three sorts compared',
      html: '<table><thead><tr><th scope="col"></th><th scope="col">Bubble sort</th><th scope="col">Insertion sort</th><th scope="col">Quicksort</th></tr></thead><tbody>' +
        '<tr><td>Recursive?</td><td>No</td><td>No</td><td>Yes</td></tr>' +
        '<tr><td>Extra memory</td><td>Very little (temp)</td><td>Very little (itemToInsert)</td><td>A stack frame for every recursive call</td></tr>' +
        '<tr><td>Works well for</td><td>Small lists</td><td>Small or nearly sorted lists</td><td>Large lists</td></tr>' +
        '<tr><td>Weakness</td><td>Slow on large lists</td><td>Slow on large, unsorted lists</td><td>Harder to trace and debug; can be slow with poor pivots</td></tr>' +
        '</tbody></table>'
    },
    /* ---------- 3.4.2 ---------- */
    {
      spec: '3.4.2', lesson: 2,
      heading: 'Bubble sort',
      points: [
        'A <strong>pass</strong> is made through the data, <strong>comparing</strong> each value with the following one and <strong>swapping</strong> them if necessary.',
        'A number of passes is made until the data is in order. After each pass the largest remaining value has “bubbled” to its final place at the end.',
        'The outer loop counts the passes; the inner loop compares neighbours, and <code>- i</code> skips the end of the list that is already sorted.',
        'The swap needs a <code>temp</code> variable – without it one value would be overwritten and lost.',
        'It can stop early if a pass makes no swaps.'
      ],
      code: 'Declare BubbleSort(myArray)\n    i, j, temp is integer\n    set i = 0\n    while i < len(myArray) - 1\n        set j = 0\n        while j < len(myArray) - 1 - i\n            if myArray[j] > myArray[j + 1]\n                set temp = myArray[j]\n                set myArray[j] = myArray[j + 1]\n                set myArray[j + 1] = temp\n            end if\n            set j = j + 1\n        end while\n        set i = i + 1\n    end while\nEnd Subroutine'
    },
    {
      spec: '3.4.2', lesson: 2,
      heading: 'Insertion sort',
      points: [
        'One item is selected at a time from the <strong>unsorted</strong> portion of the list, compared with each item in the <strong>sorted</strong> portion, and <strong>inserted</strong> in the correct position.',
        'It starts at the second item (index 1): a single item on its own is already sorted.',
        'The item is copied into <code>itemToInsert</code>. While the sorted item to its left is bigger, that item is <strong>copied up</strong> one place – so it briefly appears twice – then itemToInsert overwrites the duplicate.',
        'The while condition checks <code>position &gt;= 0</code> first, so inserting the smallest item does not run off the start of the list.',
        'Bubble sort builds its sorted portion at the <em>end</em> of the list; insertion sort builds it at the <em>start</em>.'
      ],
      code: 'Declare InsertionSort(items)\n    set numItems = len(items)\n    for index = 1 to numItems - 1\n        set itemToInsert = items[index]\n        set position = index - 1\n        while position >= 0 AND items[position] > itemToInsert\n            set items[position + 1] = items[position]\n            set position = position - 1\n        end while\n        set items[position + 1] = itemToInsert\n    next index\nEnd Subroutine'
    },
    {
      spec: '3.4.2', lesson: 3,
      heading: 'Quicksort: characteristics',
      points: [
        'Uses <strong>divide and conquer</strong> to sort lists.',
        'Selects a <strong>pivot</strong> (in our algorithm, the middle item) and <strong>partitions</strong> the other elements into two sub-lists, according to whether they are less than or greater than the pivot.',
        'The sub-lists are then sorted <strong>recursively</strong>, until each sub-list has 0 or 1 items.',
        'Elegance: recursion allows a simpler design; it is very compact; the problem is broken into smaller sub-problems whose solutions combine to solve the original. Cost: stack memory, and it is harder to dry run and debug.'
      ]
    },
    {
      spec: '3.4.2', lesson: 3,
      heading: 'Quicksort: partitioning',
      points: [
        '<code>tmpLow</code> and <code>tmpHi</code> start at each end of the sub-list; the pivot is <code>myArray[int((indexLow + indexHi) / 2)]</code>.',
        'tmpLow moves right while its item is less than the pivot; tmpHi moves left while its item is greater than the pivot.',
        'If the pointers have not crossed (tmpLow &lt;= tmpHi), swap the two items, then move both pointers in. Repeat until they cross.',
        'Then: if indexLow &lt; tmpHi, sort the left part; if tmpLow &lt; indexHi, sort the right part. These two <code>if</code> statements are the stopping condition.'
      ],
      code: 'Declare QuickSort(myArray, indexLow, indexHi)\n    pivot, tmpSwap, tmpLow, tmpHi is integer\n    set tmpLow = indexLow\n    set tmpHi = indexHi\n    set pivot = myArray[int((indexLow + indexHi) / 2)]\n    while tmpLow <= tmpHi\n        while myArray[tmpLow] < pivot AND tmpLow < indexHi\n            set tmpLow = tmpLow + 1\n        end while\n        while pivot < myArray[tmpHi] AND tmpHi > indexLow\n            set tmpHi = tmpHi - 1\n        end while\n        if tmpLow <= tmpHi\n            set tmpSwap = myArray[tmpLow]\n            set myArray[tmpLow] = myArray[tmpHi]\n            set myArray[tmpHi] = tmpSwap\n            set tmpLow = tmpLow + 1\n            set tmpHi = tmpHi - 1\n        end if\n    end while\n    if indexLow < tmpHi then call QuickSort(myArray, indexLow, tmpHi)\n    if tmpLow < indexHi then call QuickSort(myArray, tmpLow, indexHi)\nEnd Subroutine'
    },
    /* ---------- 3.4.3 ---------- */
    {
      spec: '3.4.3', lesson: 7,
      heading: 'What affects the efficiency of a sort?',
      points: [
        '<strong>Storage space</strong> – the EXTRA memory needed beyond the data itself. Bubble and insertion sort work in place with one extra variable; recursive quicksort also uses the call stack.',
        '<strong>Comparisons</strong> – each time two data items are compared. The main measure of time: more comparisons, more time.',
        '<strong>Exchanges</strong> – each time items are swapped or moved in memory. Every exchange takes several assignments, so fewer exchanges is faster, especially with large records.',
        '<strong>Passes</strong> – each time the algorithm works through (part of) the data. More passes usually means more comparisons. Bubble sort can stop early if a pass makes no exchanges.',
        'The most efficient sort keeps comparisons, exchanges and passes low and needs little extra storage. Which sort that is depends on the size and order of the data – on a tiny list insertion sort can beat quicksort.'
      ]
    },
    /* ---------- 3.4.4 ---------- */
    {
      spec: '3.4.4', lesson: 7,
      heading: 'Big O of the sorting algorithms',
      html: '<table><thead><tr><th scope="col">Sort</th><th scope="col">Time</th><th scope="col">Space</th><th scope="col">Why</th></tr></thead><tbody>' +
        '<tr><td>Bubble sort</td><td>O(n²)</td><td>O(1)</td><td>Up to n − 1 passes, each comparing up to n − 1 pairs: nested loops. Sorts in place with one temp variable.</td></tr>' +
        '<tr><td>Insertion sort</td><td>O(n²)</td><td>O(1)</td><td>Each item may be compared with every sorted item before it: nested loops. Sorts in place.</td></tr>' +
        '<tr><td>Quicksort</td><td>Average O(n log n), worst O(n²)</td><td>O(log n)</td><td>About log n levels of partitioning, each looking at n items. Recursive, so the call stack grows with the depth.</td></tr>' +
        '</tbody></table>' +
        '<p><strong>Quicksort’s worst case:</strong> if the pivot is always the smallest or largest item, one partition is empty and the other has n − 1 items, so there are n levels instead of log n: O(n²). Choosing the middle item as the pivot makes this unlikely.</p>'
    },
    /* ---------- 3.5.1 ---------- */
    {
      spec: '3.5.1', lesson: 5,
      heading: 'Graphs and the purpose of a shortest path algorithm',
      points: [
        '<strong>Node (vertex)</strong> – e.g. a town or network device. <strong>Edge (arc)</strong> – a connection between two nodes. <strong>Weight (cost)</strong> – a value on an edge, e.g. time, distance or delay. A level examples are <strong>undirected</strong>.',
        'Path cost = add up the weights on the path.',
        'Purpose (4 points): it finds the shortest path between two vertices on a graph; each path between adjacent vertices is weighted with a cost; the weightings are used to calculate the total costs of different paths; the path with the smallest cost is the shortest path.',
        'Uses: sat nav, internet packet routing, characters moving in video games, the shortest wire on a circuit board.'
      ]
    },
    {
      spec: '3.5.1', lesson: 5,
      heading: 'Representing a graph as a 2D array',
      points: [
        '<strong>Edge table</strong> – one row per edge: node, cost, node.',
        '<strong>Adjacency matrix</strong> – a row and column for each node; the cell holds the weight of the edge between them, “–” means no direct edge, and 0 on the diagonal.',
        'The matrix is symmetrical because the graph is undirected.'
      ]
    },
    {
      spec: '3.5.1', lesson: 5,
      heading: 'Dijkstra’s algorithm',
      points: [
        '<strong>1. Start</strong> – every node has a cost of ∞ and no previous node; the start node has cost 0.',
        '<strong>2. Pick the cheapest</strong> – visit the UNVISITED node with the lowest cost so far. It becomes the current node.',
        '<strong>3. Update neighbours</strong> – for each unvisited neighbour, work out cost of current + edge weight. Only if that is <strong>lower</strong> than its recorded cost, replace the cost and set previous to the current node.',
        '<strong>4. Move to visited</strong> – move the current node to the visited list. Repeat until every node has been visited.',
        '<strong>Backtrack</strong> through the “previous” column from the end node to find the route. The visited list gives the shortest path from the start to <em>every</em> node.',
        'Exam twist: if each node passed THROUGH has a traversal cost, add it for every node except the start and end – routes through fewer nodes can then win.',
        'You need to read and trace the algorithm – you will not be asked to write it.'
      ]
    },
    /* ---------- 3.5.2 ---------- */
    {
      spec: '3.5.2', lesson: 7,
      heading: 'Big O of the searching algorithms',
      html: '<table><thead><tr><th scope="col">Search</th><th scope="col">Time</th><th scope="col">Space</th><th scope="col">Why</th></tr></thead><tbody>' +
        '<tr><td>Linear search</td><td>O(n)</td><td>O(1)</td><td>In the worst case every item is checked once. Only a couple of variables are needed.</td></tr>' +
        '<tr><td>Binary search (iterative)</td><td>O(log n)</td><td>O(1)</td><td>The range halves every time round the loop. Only first, last and midpoint are needed.</td></tr>' +
        '<tr><td>Binary search (recursive)</td><td>O(log n)</td><td>O(log n)</td><td>Same halving, but every call adds a frame to the call stack: about log n frames.</td></tr>' +
        '</tbody></table>' +
        '<p><strong>But:</strong> binary search only works on SORTED data. If unsorted data will only be searched once, a linear search (O(n)) is quicker than sorting first (at least O(n log n)) and then searching.</p>'
    },
    {
      spec: '3.5.2', lesson: 7,
      heading: 'Explaining why binary search is O(log n)',
      points: [
        'Each iteration of the loop halves the number of elements, until there is 1 left.',
        'For n values, halving until one value is left takes log₂ n steps.',
        'Count the instructions in the loop – with two instructions the total is 2 log₂ n.',
        'log₂ n dominates, so the time performance is O(log n).',
        'On a graph of time against size of data, linear search is a straight line and binary search is a curve that flattens out: binary search is more efficient.'
      ]
    },
    /* ---------- 3.5.3 ---------- */
    {
      spec: '3.5.3', lesson: 4,
      heading: 'Linear search',
      points: [
        'Finds a specific item in an <strong>unordered</strong> array. Starts at the beginning and checks each item in turn until the item is found.',
        'If found, it returns the index of the item; if not found by the end of the list, it returns an indication that the item does not exist (e.g. −1).',
        'An unordered list must be searched to the end before you can say an item is not there.',
        'Version 1 (for loop) checks every item and reports every match. Version 2 (while loop with a <code>found</code> flag) stops as soon as the item is found.'
      ],
      code: 'Declare LinearSearch2(items, searchItem)\n    foundIndex, current is integer\n    found is Boolean\n    set foundIndex = -1\n    set current = 0\n    set found = FALSE\n    while current < len(items) AND found = FALSE\n        if items[current] = searchItem\n            set foundIndex = current\n            set found = TRUE\n        end if\n        set current = current + 1\n    end while\n    if foundIndex = -1\n        output "Item not found in the array"\n    end if\nEnd Subroutine'
    },
    {
      spec: '3.5.3', lesson: 4,
      heading: 'Binary search',
      points: [
        '<strong>Divide and conquer</strong> – repeatedly divides the search interval in half. If the search value is less than the middle item, narrow to the lower half; otherwise narrow to the upper half.',
        '<strong>Efficient</strong> – halving the range at each step minimises the number of comparisons, especially for large data sets.',
        '<strong>Requires sorted data</strong> – the ordering is what lets the algorithm decide which half can safely be ignored.',
        'Most comparisons: 10 items → linear 10, binary 4; 1,000 items → 1,000 vs 10; 1,000,000 items → 1,000,000 vs 20.',
        'The recursive version has a base case of <code>first &gt; last</code> (range empty, return −1). Unlike quicksort, it only ever makes ONE recursive call each time.'
      ],
      code: 'Declare BinarySearch(items, searchItem)\n    first, last, midpoint, foundIndex is integer\n    found is Boolean\n    set found = FALSE\n    set foundIndex = -1\n    set first = 0\n    set last = len(items) - 1\n    while first <= last AND found = FALSE\n        set midpoint = (first + last) DIV 2\n        if items[midpoint] = searchItem\n            set foundIndex = midpoint\n            set found = TRUE\n        else if items[midpoint] < searchItem\n            set first = midpoint + 1\n        else\n            set last = midpoint - 1\n        end if\n    end while\n    if found = FALSE\n        output "Item not found"\n    else\n        output "Item found at index ", foundIndex\n    end if\nEnd Subroutine'
    },
    {
      spec: '3.5.3', lesson: 4,
      heading: 'Interpreting a flowchart and finding mistakes',
      points: [
        'Trace it with real values: pick a small sorted list and a target, and follow the arrows shape by shape, writing down first, last and midpoint.',
        'Check every decision: each diamond needs two exits labelled Yes and No, going to the right places.',
        'Check the loop: does the condition stop at the right time? Does a variable in the condition change each time round?',
        'Check each update: <code>first = midpoint + 1</code> and <code>last = midpoint - 1</code> – not just midpoint, and not the wrong way round.',
        'Rewrite in pseudo-code keeping the same structure, with the mistakes fixed.'
      ]
    },
    /* ---------- 3.5.4 ---------- */
    {
      spec: '3.5.4', lesson: 4,
      heading: 'Writing a binary search: what earns the marks',
      points: [
        'Declare and initialise the variables (first, last, found, the midpoint).',
        'Use an outer loop, with the correct condition (e.g. <code>while first &lt;= last AND found = FALSE</code>).',
        'Use DIV or INT so the midpoint is a whole number, and calculate it correctly: <code>(first + last) DIV 2</code>.',
        'Set first using the midpoint (<code>midpoint + 1</code>) and set last using the midpoint (<code>midpoint - 1</code>).',
        'Output the position.'
      ]
    },
    /* ---------- 3.6.1 ---------- */
    {
      spec: '3.6.1', lesson: 7,
      heading: 'The logical operators',
      html: '<table><thead><tr><th scope="col">A</th><th scope="col">B</th><th scope="col">A AND B</th><th scope="col">A OR B</th><th scope="col">A NAND B</th><th scope="col">A NOR B</th></tr></thead><tbody>' +
        '<tr><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td></tr>' +
        '<tr><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td></tr>' +
        '<tr><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td></tr>' +
        '<tr><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td></tr>' +
        '</tbody></table>' +
        '<p>AND: TRUE only if both are true. OR: TRUE if at least one is true. NOT reverses a value. <strong>NAND = NOT (A AND B)</strong>: FALSE only if both are true. <strong>NOR = NOT (A OR B)</strong>: TRUE only if both are false.</p>'
    },
    {
      spec: '3.6.1', lesson: 7,
      heading: 'Logical operators in algorithms, and proving with truth tables',
      points: [
        'Conditions in our algorithms combine comparisons: <code>while current &lt; len(items) AND found = FALSE</code> stops as soon as found becomes TRUE.',
        '<code>if NOT (username = "" OR password = "")</code> is a NOR in disguise: only TRUE if BOTH fields have been filled in.',
        'To prove two expressions are equal: list every combination of inputs (2 inputs → 4 rows: 00, 01, 10, 11); add a column for each part of each side; work out each column row by row; if the two final columns match in every row, it is proved.',
        'Extra working columns are fine – showing them is safe.'
      ]
    },
    /* ---------- 3.7.1 ---------- */
    {
      spec: '3.7.1', lesson: 8,
      heading: 'Binary tree traversals',
      html: '<table><thead><tr><th scope="col">Traversal</th><th scope="col">Order</th><th scope="col">Use</th></tr></thead><tbody>' +
        '<tr><td>Pre-order</td><td>Root, left, right – the root comes FIRST</td><td>Copying a tree</td></tr>' +
        '<tr><td>In-order</td><td>Left, root, right – the root goes IN the middle</td><td>Getting the items in ascending order; searching</td></tr>' +
        '<tr><td>Post-order</td><td>Left, right, root – the root comes LAST</td><td>Deleting a tree</td></tr>' +
        '</tbody></table>' +
        '<p>To build a tree: start at the root and go left (earlier, or the same) or right (later) at each node until you find an empty space. A reverse in-order traversal (right, root, left) gives descending order.</p>'
    },
    {
      spec: '3.7.1', lesson: 8,
      heading: 'The recursive traversal algorithms',
      points: [
        'All three are the same three lines. Only the position of <code>output node.data</code> changes: before (pre), between (in) or after (post) the two recursive calls.',
        'Base case: <code>node = null</code> (an empty branch). Each call works on a smaller subtree.'
      ],
      code: 'Declare InOrder(node)\n    if node <> null\n        call InOrder(node.left)\n        output node.data\n        call InOrder(node.right)\n    end if\nEnd Subroutine'
    },
    {
      spec: '3.7.1', lesson: 8,
      heading: 'Traversing arrays, linked lists, stacks and queues',
      points: [
        '<strong>1D array</strong> – one loop through the indexes: O(n).',
        '<strong>2D array</strong> – nested loops; with row as the outer loop it visits row by row. Swapping the loops visits column by column. An n × n array is O(n²).',
        '<strong>Linked list</strong> – start at the head and follow each node’s pointer until it reaches null. Items cannot be jumped to directly.',
        '<strong>Stack</strong> – popping until empty visits items in REVERSE order of insertion (LIFO). <strong>Queue</strong> – dequeuing visits them in the SAME order (FIFO). Both empty the structure as they go.'
      ],
      code: 'set current = head\nwhile current <> null\n    output current.data\n    set current = current.next\nend while'
    },
    /* ---------- 3.8.1 ---------- */
    {
      spec: '3.8.1', lesson: 8,
      heading: 'What is compression, and why do we need it?',
      points: [
        'Data compression reduces the amount of memory a file uses. A compression algorithm is the sequence of steps followed to reduce the number of bits in the file.',
        '<strong>Storage</strong> – more files fit on a device with limited capacity. <strong>Transfer</strong> – smaller files are quicker to send, upload, download and stream.',
        'A compressed file must be <strong>decompressed</strong> before it can be viewed or listened to. Different algorithms suit different file types.'
      ]
    },
    {
      spec: '3.8.1', lesson: 8,
      heading: 'Lossy and lossless',
      html: '<table><thead><tr><th scope="col"></th><th scope="col">Lossy</th><th scope="col">Lossless</th></tr></thead><tbody>' +
        '<tr><td>What happens</td><td>Permanently removes some data. The decompressed file is an approximation, never an exact copy.</td><td>No data is lost. The original can be re-created exactly.</td></tr>' +
        '<tr><td>Used for</td><td>Images, sound and video, where the eye and ear cannot detect the small changes</td><td>Text and numbers: documents, program files, spreadsheets</td></tr>' +
        '<tr><td>Formats</td><td>MP3 (music), JPEG (photographs), MPEG-1 / MPEG-2 (video)</td><td>PNG (highest-quality images), GIF (images and short animations), ZIP (one or more files)</td></tr>' +
        '</tbody></table>'
    },
    {
      spec: '3.8.1', lesson: 8,
      heading: 'Run-length encoding (RLE)',
      points: [
        'Replace each RUN of repeated values with ONE copy of the value and a COUNT. RLE is <strong>lossless</strong>: decompressing writes each value out count times, re-creating the original exactly.',
        'Example scheme: 3-bit colour + 5-bit count = 8 bits per run. 20 white pixels: 60 bits uncompressed → 1 run × 8 = 8 bits.',
        'Works well on long runs: simple graphics, icons, cartoons, scanned black-and-white documents.',
        '<strong>Backfires</strong> when values keep changing (photographs, most text): every run costs a value AND a count, so 6 alternating pixels take 18 bits uncompressed but 6 × 8 = 48 bits “compressed”.'
      ]
    },
    {
      spec: '3.8.1', lesson: 9,
      heading: 'Dictionary-based compression',
      points: [
        'Find each different word in the text; give each one a short binary code and store the word and its code in a <strong>dictionary</strong>; replace every copy of each word with its code. To decompress, swap each code back for its word.',
        'It is <strong>lossless</strong>, and unlike RLE the repeats do not need to be next to each other.',
        'Code length: n bits give 2ⁿ codes (4 bits → 16, 5 → 32, 6 → 64, 7 → 128). Choose the smallest n that gives enough codes for every different word.',
        'The dictionary must be stored WITH the compressed file, or nobody could decode it. Words that appear only once can cost more to store than they save, so it works best on long texts with lots of repeated words.'
      ]
    },
    {
      spec: '3.8.1', lesson: 9,
      heading: 'Huffman encoding',
      points: [
        'A <strong>lossless</strong> method, often used for text. Uses variable-length codes: <strong>frequent characters get SHORT codes</strong>, rare characters get longer ones.',
        'Build the tree: count how often each character appears; take the TWO least frequent and join them under a new node with their total; repeat until there is one tree; label every left branch 0 and every right branch 1; read each code from the root down.',
        'No code is the start of another, so the bits can be decoded without gaps or separators.',
        'Ties can be joined either way, so codes can differ between correct trees – but the total number of bits is always the same.',
        'The tree (or code table) must be stored with the file so it can be decoded.'
      ]
    },
    {
      spec: '3.8.1', lesson: 9,
      heading: 'How lossy algorithms work',
      points: [
        '<strong>Threshold preprocessing</strong> – data beyond a chosen level is discarded. In MP3, frequencies the human ear cannot hear are removed.',
        '<strong>JPEG</strong> – blocks of similar colours are stored as a single colour sampled from the block (with standard settings, one colour for every 9 pixels: about a 90% reduction).',
        '<strong>MPEG video</strong> – the same ideas as JPEG for each frame, and it stores only what CHANGES between frames.',
        '<strong>Compression artefacts</strong> – when a JPEG is opened, missing pixels are re-created from the colours around them, so blocky or blurred patches can appear.',
        'Lossy files can never be fully restored, so lossy compression is unsuitable for text, numbers and program files.'
      ]
    },
    /* ---------- 3.8.2 ---------- */
    {
      spec: '3.8.2', lesson: 9,
      heading: 'Measuring compression',
      points: [
        '<strong>Compression ratio</strong> = original size : compressed size, simplified like any ratio. 2 : 1 means half the original size; the bigger the first number, the better.',
        '<strong>Percentage saving</strong> = (original − compressed) ÷ original × 100.',
        '<strong>Compression time</strong> and <strong>decompression time</strong> – slower algorithms may compress more; a file that is opened often needs fast decompression.',
        'Lossy algorithms get much higher ratios (e.g. 5 : 1, 10 : 1) because they throw data away; lossless ones (e.g. 2 : 1, 1.33 : 1) must keep every bit.'
      ]
    },
    {
      spec: '3.8.2', lesson: 9,
      heading: 'Which matters most? It depends on the job',
      html: '<table><thead><tr><th scope="col">Job</th><th scope="col">What matters</th></tr></thead><tbody>' +
        '<tr><td>Live video streaming</td><td>Fast compression and decompression, even if the ratio is lower. Lossy.</td></tr>' +
        '<tr><td>Images on a website</td><td>Small files and fast decompression for every visitor. Lossy is usually fine.</td></tr>' +
        '<tr><td>Backing up documents</td><td>The best ratio, and lossless. Slow compression is fine: it only happens once.</td></tr>' +
        '<tr><td>Medical scans</td><td>Lossless – every detail must be kept, so a lower ratio is accepted.</td></tr>' +
        '</tbody></table>' +
        '<p>There is usually a trade-off: algorithms that compress more tend to take longer to compress.</p>'
    },
    /* ---------- 3.9.1 ---------- */
    {
      spec: '3.9.1', lesson: 10,
      heading: 'Types of test data',
      html: '<table><thead><tr><th scope="col">Type</th><th scope="col">Meaning</th><th scope="col">For a program accepting 100 to 999</th></tr></thead><tbody>' +
        '<tr><td>Normal (valid)</td><td>Typical data the program should accept and process correctly</td><td>365, 512</td></tr>' +
        '<tr><td>Boundary</td><td>Data at the edges of the valid range, tested on BOTH sides of each edge</td><td>Accept 100 and 999; reject 99 and 1000</td></tr>' +
        '<tr><td>Invalid (erroneous)</td><td>Wrong type or outside the range – should be rejected with an error</td><td>“abc”, 3.5, −20</td></tr>' +
        '<tr><td>Extreme (stress)</td><td>Unusually large amounts or values, to test how the program copes</td><td>A list of a million items</td></tr>' +
        '</tbody></table>' +
        '<p>Why boundaries? Mistakes like &gt; instead of &gt;= only show up exactly at the edge of a range.</p>'
    },
    {
      spec: '3.9.1', lesson: 10,
      heading: 'Test plans',
      points: [
        'A test plan has columns for the test number, purpose, test data, type of data, expected result and actual result.',
        'Write the <strong>expected</strong> result BEFORE you test. If the actual result is different, you have found an error.',
        'A good plan includes every type of data, with both sides of each boundary.',
        'For a sorting algorithm: an already sorted list, a reversed list (the worst case – every item must move), duplicates, a single item and an empty list (boundary), mixed data types (invalid) and a very large list (extreme).'
      ]
    },
    /* ---------- 3.9.2 ---------- */
    {
      spec: '3.9.2', lesson: 10,
      heading: 'Dry running with a trace table',
      points: [
        'A dry run is working through an algorithm by hand, line by line, recording the values of the variables.',
        'Steps: understand what it should do; choose test data (normal, boundary and invalid); make a table with a column for each variable plus the output; work line by line, writing a new row each time a value changes.',
        'Choosing <em>different</em> test data can reveal an error the first data hid: a findMax that starts at <code>max = 0</code> works for positive numbers but outputs 0 for an all-negative list. The fix is to start at the first item, <code>set max = list[0]</code>.'
      ]
    },
    {
      spec: '3.9.2', lesson: 10,
      heading: 'Which errors does a dry run find?',
      html: '<table><thead><tr><th scope="col">Error</th><th scope="col">What happens</th><th scope="col">Example</th><th scope="col">Found by</th></tr></thead><tbody>' +
        '<tr><td>Syntax</td><td>Breaks the rules of the language, so the code cannot be translated</td><td>IF without ENDIF; a misspelt keyword</td><td>The translator (compiler or interpreter)</td></tr>' +
        '<tr><td>Runtime</td><td>The program crashes or stops while it is running</td><td>Division by 0; opening a file that does not exist</td><td>Running the program</td></tr>' +
        '<tr><td>Logical</td><td>The program runs, but gives the WRONG result</td><td>max starting at 0; &gt; instead of &gt;=</td><td>Testing and dry runs</td></tr>' +
        '</tbody></table>' +
        '<p>Logical errors are the hardest to spot: nothing tells you they are there.</p>'
    },
    /* ---------- 3.9.3 ---------- */
    {
      spec: '3.9.3', lesson: 10,
      heading: 'Working out the purpose of an algorithm',
      points: [
        'Run some test data through the algorithm and look at what happens to the input. Spot the pattern between inputs and outputs.',
        'Say WHAT it does to its input to produce its output – not how each line works. E.g. “It outputs the sum of the digits of a whole number.”',
        'If an algorithm does two things (e.g. validates an input and then processes it), name both parts – each can be a mark.'
      ]
    },
    /* ---------- 3.10.1 ---------- */
    {
      spec: '3.10.1', lesson: 6,
      heading: 'What does Big O describe?',
      points: [
        'Big O notation is a formal expression of an algorithm’s complexity in relation to the growth of the input size. It is used to rank algorithms by how they perform with large inputs.',
        'It is about <strong>growth</strong> – not seconds on one computer, but how the work grows as n gets bigger. With big data, the fastest-growing part swamps everything else.',
        '<strong>Time complexity</strong>: how the number of operations grows. <strong>Space complexity</strong>: how the extra memory needed grows.',
        'n always means the size of the input: the number of items in the list, the size of the grid, and so on.'
      ]
    },
    {
      spec: '3.10.1', lesson: 6,
      heading: 'The complexity classes',
      html: '<table><thead><tr><th scope="col">Big O</th><th scope="col">Name</th><th scope="col">What it means</th><th scope="col">Example</th></tr></thead><tbody>' +
        '<tr><td>O(1)</td><td>Constant</td><td>Same time whatever the size of the input</td><td>Accessing myArray[5]</td></tr>' +
        '<tr><td>O(log n)</td><td>Logarithmic</td><td>Halves the problem at each step</td><td>Binary search</td></tr>' +
        '<tr><td>O(n)</td><td>Linear</td><td>Grows in step with the input: one loop</td><td>Linear search</td></tr>' +
        '<tr><td>O(n log n)</td><td>Linearithmic</td><td>A loop of halving steps</td><td>Quicksort (average)</td></tr>' +
        '<tr><td>O(n²)</td><td>Quadratic</td><td>Two nested loops over the data</td><td>Bubble sort, insertion sort</td></tr>' +
        '<tr><td>O(n³)</td><td>Cubic</td><td>Three nested loops</td><td>Copying a 3D array</td></tr>' +
        '<tr><td>O(2ⁿ)</td><td>Exponential</td><td>Doubles with each extra item</td><td>Recursive Fibonacci</td></tr>' +
        '<tr><td>O(n!)</td><td>Factorial</td><td>Tries every possible ordering</td><td>Checking every route between many towns</td></tr>' +
        '</tbody></table>' +
        '<p>Listed from most efficient (top) to least efficient (bottom). With n = 1,000,000: O(log n) ≈ 20 steps, O(n) = 1,000,000, O(n²) = 1,000,000,000,000.</p>'
    },
    {
      spec: '3.10.1', lesson: 6,
      heading: 'Calculating Big O',
      points: [
        '<strong>1.</strong> Break it into operations – each simple operation (assignment, comparison, arithmetic, output) is O(1).',
        '<strong>2.</strong> Add sequential parts: O(1) + O(n) = O(1 + n).',
        '<strong>3.</strong> Multiply nested loops: a loop of n inside a loop of n is n × n = n².',
        '<strong>4.</strong> Remove the constants: O(2n) → O(n); O(3n² + 5) → O(n²).',
        '<strong>5.</strong> Keep the highest-order term: O(n² + n + 1) → O(n²).',
        'Exam method: operations outside the loops; how many times each loop runs; operations inside; add them together; find the dominant term; write the Big O. Each step can earn a mark.'
      ],
      code: 'set sum = 0                // 1 operation\nfor i = 0 to n - 1         // loop runs n times\n    set sum = sum + A[i]   // 1 operation, n times\nnext i\noutput sum                 // 1 operation\n\n// total 2 + n  ->  n dominates  ->  O(n)'
    },
    {
      spec: '3.10.1', lesson: 6,
      heading: 'Space complexity and drawing the graph',
      points: [
        'Linear search and iterative binary search: O(1) – a few variables, however long the list.',
        'Recursive binary search: O(log n) – every call adds a frame to the call stack, and the range halves each time.',
        'Copying a list into a NEW list: O(n). Copying between two arrays that already exist creates nothing new while it runs: O(1).',
        'Graphs: label the vertical axis “Time to complete” and the horizontal axis “Size of data”, draw the correct shape, and name the complexity (e.g. “linear complexity O(n)”). A sketch is enough.'
      ]
    }
  ],

  /* ===================================================== MISCONCEPTIONS (from the lessons) */
  misconceptions: [
    { spec: '3.2.1', lesson: 1, wrong: 'A recursive function is always more efficient because the code is shorter.', right: 'Recursion is compact and elegant, but every call uses stack memory, and some recursive solutions (like recursive Fibonacci) make a huge number of calls.' },
    { spec: '3.3.1', lesson: 2, wrong: 'If data passes validation, it must be correct.', right: 'Validation only proves data is reasonable. Valid data can still be wrong – verification checks it matches what was intended.' },
    { spec: '3.5.3', lesson: 4, wrong: 'Binary search works on any list.', right: 'Binary search only works on sorted data – the ordering is what lets it discard half the list.' },
    { spec: '3.5.1', lesson: 5, wrong: 'In Dijkstra’s algorithm, a neighbour’s cost is replaced every time it is reached.', right: 'A neighbour is only updated if the new route is LOWER than its recorded cost.' },
    { spec: '3.10.1', lesson: 6, wrong: 'Big O measures how many seconds an algorithm takes.', right: 'Big O describes how the work (or memory) GROWS as the input size n gets large – not the time on one computer.' },
    { spec: '3.8.1', lesson: 8, wrong: 'Compression always makes a file smaller.', right: 'RLE can make a file bigger when values keep changing, because every run stores a value and a count.' },
    { spec: '3.9.2', lesson: 10, wrong: 'If a program runs without crashing, it has no errors.', right: 'A logical error lets the program run but gives the wrong result – it is found by testing and dry runs.' }
  ],

  /* ===================================================== EXAM TECHNIQUE (from the lessons) */
  examTips: [
    { spec: '3.1.1', lesson: 1, text: 'A 2-mark definition of an algorithm needs both halves: a step-by-step set of instructions or rules, and that it provides a solution to a specific problem.' },
    { spec: '3.3.1', lesson: 2, text: 'Name the validation check AND say what it checks – “range check” alone rarely earns the mark.' },
    { spec: '3.4.2', lesson: 2, text: '“Describe the characteristics of…” means how the algorithm works, not just its name. Use the words pass, compare, swap and insert.' },
    { spec: '3.5.4', lesson: 4, text: 'Writing a binary search: declare and initialise, an outer loop with the right condition, DIV for the midpoint, first = midpoint + 1, last = midpoint − 1, then output the position.' },
    { spec: '3.10.1', lesson: 6, text: 'In “evaluate the efficiency” questions, write every step – loop counts, total, dominant term, Big O. The final O(…) on its own is only worth 1 mark.' },
    { spec: '3.10.1', lesson: 6, text: 'When drawing a Big O graph, label the axes “Time to complete” and “Size of data”, draw the right shape and name the complexity.' },
    { spec: '3.7.1', lesson: 8, text: 'For a 3-mark traversal question, describe the order in two parts and give a use in the context of the question.' },
    { spec: '3.9.3', lesson: 10, text: 'For a purpose question, say what the algorithm does to its input to produce its output, not how each line works.' }
  ],

  /* ============================================================== FLASHCARDS */
  flashcards: [
    /* 3.1.1 */
    { id: 'u3t3-311-fc1', spec: '3.1.1', lesson: 1, front: 'Define an algorithm.', back: 'An unambiguous step-by-step set of instructions or rules that provides a solution to a specific problem.' },
    { id: 'u3t3-311-fc2', spec: '3.1.1', lesson: 1, front: 'Sequence, selection and iteration?', back: 'Sequence: instructions in order. Selection: a decision based on a true/false condition. Iteration: repeating a set of instructions.' },
    { id: 'u3t3-311-fc3', spec: '3.1.1', lesson: 1, front: 'repeat…until vs while…end while?', back: 'repeat…until checks at the END, so it always runs at least once. while checks at the START, so it might never run.' },
    { id: 'u3t3-311-fc4', spec: '3.1.1', lesson: 1, front: 'Three ways of defining an algorithm?', back: 'Pseudo-code (generic, language-independent), flowchart (visual, standard symbols joined by flow lines), structured English (simple English statements with keywords such as IF and REPEAT).' },
    /* 3.2.1 */
    { id: 'u3t3-321-fc1', spec: '3.2.1', lesson: 1, front: 'What is recursion?', back: 'A function calls itself to solve a problem in smaller increments, until a base case (terminating condition) is met.' },
    { id: 'u3t3-321-fc2', spec: '3.2.1', lesson: 1, front: 'Three characteristics of a recursive algorithm?', back: 'It calls itself; its parameter changes each call; it has a base case that stops the calls.' },
    { id: 'u3t3-321-fc3', spec: '3.2.1', lesson: 1, front: 'What is stored on the call stack for each call?', back: 'Its parameter values, local variables and return address. Calls are popped in LIFO order once the base case is reached.' },
    { id: 'u3t3-321-fc4', spec: '3.2.1', lesson: 1, front: 'What happens with no base case?', back: 'Calls keep being pushed until the stack runs out of memory: stack overflow, and the program crashes.' },
    { id: 'u3t3-321-fc5', spec: '3.2.1', lesson: 1, front: 'Two advantages of iteration over recursion?', back: 'No demands on stack space (no stack overflow), and it is easier to dry run and debug.' },
    { id: 'u3t3-321-fc6', spec: '3.2.1', lesson: 3, front: 'Where does quicksort’s recursion stop?', back: 'At the two if statements: a sub-list with 0 or 1 items is never called, because both conditions are false.' },
    /* 3.3.1 */
    { id: 'u3t3-331-fc1', spec: '3.3.1', lesson: 2, front: 'Validation?', back: 'Checking that data is sensible, reasonable, complete and within acceptable boundaries, against rules set up in a program.' },
    { id: 'u3t3-331-fc2', spec: '3.3.1', lesson: 2, front: 'Verification?', back: 'Checking that the data entered is consistent – that it matches what was intended or the original source.' },
    { id: 'u3t3-331-fc3', spec: '3.3.1', lesson: 2, front: 'Five validation checks?', back: 'Range, type, length, presence and format.' },
    { id: 'u3t3-331-fc4', spec: '3.3.1', lesson: 2, front: 'Two verification methods?', back: 'Double entry (enter twice and compare) and proofreading (compare with the original source, or show it back to the user).' },
    /* 3.4.1 */
    { id: 'u3t3-341-fc1', spec: '3.4.1', lesson: 3, front: 'Four things to weigh up when choosing a sort?', back: 'Size of the data, how ordered it already is, memory, and simplicity.' },
    { id: 'u3t3-341-fc2', spec: '3.4.1', lesson: 3, front: 'Which sort for a large list? For a nearly sorted list?', back: 'Large list: quicksort. Nearly sorted list: insertion sort (or a bubble sort that stops when a pass makes no swaps).' },
    /* 3.4.2 */
    { id: 'u3t3-342-fc1', spec: '3.4.2', lesson: 2, front: 'Bubble sort characteristics?', back: 'A pass compares each value with the following one and swaps if necessary; passes are made until the data is in order; the largest remaining value bubbles to the end each pass.' },
    { id: 'u3t3-342-fc2', spec: '3.4.2', lesson: 2, front: 'Insertion sort characteristics?', back: 'One item at a time is taken from the unsorted portion, compared with the sorted portion, and inserted in the correct position.' },
    { id: 'u3t3-342-fc3', spec: '3.4.2', lesson: 2, front: 'Why does a bubble sort swap need temp?', back: 'Without it, one of the two values would be overwritten and lost.' },
    { id: 'u3t3-342-fc4', spec: '3.4.2', lesson: 3, front: 'Quicksort characteristics?', back: 'Divide and conquer; picks a pivot and partitions the rest into items less than and greater than it; sorts the sub-lists recursively.' },
    { id: 'u3t3-342-fc5', spec: '3.4.2', lesson: 3, front: 'Elegance of quicksort?', back: 'Simpler design through recursion; very compact; divides the problem into sub-problems; the sub-problem solutions combine to solve the original.' },
    /* 3.4.3 */
    { id: 'u3t3-343-fc1', spec: '3.4.3', lesson: 7, front: 'Four factors in the efficiency of a sort?', back: 'Storage space, number of comparisons, number of exchanges and number of passes.' },
    { id: 'u3t3-343-fc2', spec: '3.4.3', lesson: 7, front: 'Why do fewer exchanges make a sort faster?', back: 'Every exchange takes several assignments, which matters most with large records.' },
    /* 3.4.4 */
    { id: 'u3t3-344-fc1', spec: '3.4.4', lesson: 7, front: 'Big O of bubble and insertion sort?', back: 'Time O(n²) (nested loops); space O(1) (sort in place).' },
    { id: 'u3t3-344-fc2', spec: '3.4.4', lesson: 7, front: 'Big O of quicksort?', back: 'Time O(n log n) on average, O(n²) in the worst case; space O(log n) for the call stack.' },
    /* 3.5.1 */
    { id: 'u3t3-351-fc1', spec: '3.5.1', lesson: 5, front: 'Purpose of a shortest path algorithm?', back: 'Finds the path with the lowest total cost between two vertices in a weighted graph; the weights are used to calculate the total cost of each path; the smallest cost is the shortest path.' },
    { id: 'u3t3-351-fc2', spec: '3.5.1', lesson: 5, front: 'Node, edge, weight?', back: 'Node (vertex): e.g. a town. Edge (arc): a connection between two nodes. Weight (cost): a value on an edge, e.g. time or distance.' },
    { id: 'u3t3-351-fc3', spec: '3.5.1', lesson: 5, front: 'Which node does Dijkstra visit next?', back: 'The UNVISITED node with the lowest cost so far.' },
    { id: 'u3t3-351-fc4', spec: '3.5.1', lesson: 5, front: 'When is a neighbour updated in Dijkstra?', back: 'Only when cost of current + edge weight is LOWER than its recorded cost. Then previous is set to the current node.' },
    { id: 'u3t3-351-fc5', spec: '3.5.1', lesson: 5, front: 'How do you find the route from the visited list?', back: 'Backtrack through the “previous” column from the end node to the start.' },
    { id: 'u3t3-351-fc6', spec: '3.5.1', lesson: 5, front: 'Why is an adjacency matrix for an undirected graph symmetrical?', back: 'Every edge can be travelled both ways, so row X column Y has the same weight as row Y column X.' },
    /* 3.5.2 */
    { id: 'u3t3-352-fc1', spec: '3.5.2', lesson: 7, front: 'Big O of linear and binary search?', back: 'Linear: time O(n), space O(1). Binary (iterative): time O(log n), space O(1). Recursive binary: space O(log n).' },
    { id: 'u3t3-352-fc2', spec: '3.5.2', lesson: 7, front: 'When might linear search beat binary search?', back: 'When the data is unsorted and only searched once – sorting first costs at least O(n log n).' },
    /* 3.5.3 */
    { id: 'u3t3-353-fc1', spec: '3.5.3', lesson: 4, front: 'Linear search?', back: 'Starts at the beginning and checks each item in turn until found; returns the index, or an indication it is not there. Works on unordered data.' },
    { id: 'u3t3-353-fc2', spec: '3.5.3', lesson: 4, front: 'Binary search?', back: 'Checks the middle item and discards half the range each time. Needs sorted data.' },
    { id: 'u3t3-353-fc3', spec: '3.5.3', lesson: 4, front: 'Searching an ordered vs an unordered list?', back: 'An ordered list can use binary search and stop early; an unordered list must be searched item by item to the end before you can say an item is missing.' },
    { id: 'u3t3-353-fc4', spec: '3.5.3', lesson: 4, front: 'Base case of recursive binary search?', back: 'first > last – the range is empty, so return −1 (not found).' },
    /* 3.5.4 */
    { id: 'u3t3-354-fc1', spec: '3.5.4', lesson: 4, front: 'Binary search: how are first and last updated?', back: 'Item bigger than the middle: first = midpoint + 1. Item smaller: last = midpoint − 1.' },
    { id: 'u3t3-354-fc2', spec: '3.5.4', lesson: 4, front: 'Why use DIV for the midpoint?', back: 'So the midpoint is a whole number that can be used as an index.' },
    /* 3.6.1 */
    { id: 'u3t3-361-fc1', spec: '3.6.1', lesson: 7, front: 'NAND?', back: 'NOT (A AND B): FALSE only if both inputs are true.' },
    { id: 'u3t3-361-fc2', spec: '3.6.1', lesson: 7, front: 'NOR?', back: 'NOT (A OR B): TRUE only if both inputs are false.' },
    { id: 'u3t3-361-fc3', spec: '3.6.1', lesson: 7, front: 'How do you prove two expressions are equal with a truth table?', back: 'List every input combination, add a column for each part of each side, work them out row by row, and show the two final columns match in every row.' },
    /* 3.7.1 */
    { id: 'u3t3-371-fc1', spec: '3.7.1', lesson: 8, front: 'Pre-order, in-order, post-order?', back: 'Pre: root, left, right. In: left, root, right. Post: left, right, root.' },
    { id: 'u3t3-371-fc2', spec: '3.7.1', lesson: 8, front: 'Which traversal copies a tree, sorts it and deletes it?', back: 'Copy: pre-order. Ascending order: in-order. Delete: post-order.' },
    { id: 'u3t3-371-fc3', spec: '3.7.1', lesson: 8, front: 'Only difference between the three recursive traversal algorithms?', back: 'Where the line that outputs node.data goes: before, between or after the two recursive calls.' },
    { id: 'u3t3-371-fc4', spec: '3.7.1', lesson: 8, front: 'How do you traverse a linked list?', back: 'Start at the head and follow each node’s pointer until you reach null.' },
    /* 3.8.1 */
    { id: 'u3t3-381-fc1', spec: '3.8.1', lesson: 8, front: 'Lossy vs lossless?', back: 'Lossy permanently removes some data (MP3, JPEG, MPEG). Lossless keeps every bit, so the original can be re-created exactly (PNG, GIF, ZIP).' },
    { id: 'u3t3-381-fc2', spec: '3.8.1', lesson: 8, front: 'Run-length encoding?', back: 'Each run of repeated values is stored as one value and a count. Lossless; good for long runs; can make a file bigger when values keep changing.' },
    { id: 'u3t3-381-fc3', spec: '3.8.1', lesson: 9, front: 'Dictionary-based compression?', back: 'Each different word is stored once in a dictionary with a short code, and every copy is replaced by its code. Lossless; the dictionary must be stored with the file.' },
    { id: 'u3t3-381-fc4', spec: '3.8.1', lesson: 9, front: 'Huffman encoding in one sentence?', back: 'A lossless method that counts character frequencies and builds a tree so frequent characters get short codes and rare ones get longer codes.' },
    { id: 'u3t3-381-fc5', spec: '3.8.1', lesson: 9, front: 'How do JPEG and MP3 reduce file size?', back: 'JPEG stores one colour for a block of similar pixels. MP3 uses threshold preprocessing to remove frequencies the ear cannot hear.' },
    { id: 'u3t3-381-fc6', spec: '3.8.1', lesson: 9, front: 'Compression artefacts?', back: 'Blocky or blurred patches in a heavily compressed JPEG, where missing pixels are re-created from the colours around them.' },
    /* 3.8.2 */
    { id: 'u3t3-382-fc1', spec: '3.8.2', lesson: 9, front: 'Compression ratio and percentage saving?', back: 'Ratio = original : compressed. Saving = (original − compressed) ÷ original × 100.' },
    { id: 'u3t3-382-fc2', spec: '3.8.2', lesson: 9, front: 'What matters for images on a busy website?', back: 'Small files and fast decompression, because every visitor decompresses them.' },
    /* 3.9.1 */
    { id: 'u3t3-391-fc1', spec: '3.9.1', lesson: 10, front: 'Normal, boundary, invalid and extreme test data?', back: 'Normal: typical valid data. Boundary: at the edges of the range, both sides. Invalid: wrong type or out of range. Extreme: unusually large amounts or values.' },
    { id: 'u3t3-391-fc2', spec: '3.9.1', lesson: 10, front: 'Why write the expected result before testing?', back: 'So the actual result can be compared with it – any difference shows an error.' },
    /* 3.9.2 */
    { id: 'u3t3-392-fc1', spec: '3.9.2', lesson: 10, front: 'Dry run and trace table?', back: 'A dry run works through an algorithm by hand, line by line. A trace table records each variable’s value, with a new row each time a value changes.' },
    { id: 'u3t3-392-fc2', spec: '3.9.2', lesson: 10, front: 'Syntax, runtime and logical errors?', back: 'Syntax: breaks the language rules, cannot be translated. Runtime: crashes while running. Logical: runs but gives the wrong result.' },
    /* 3.9.3 */
    { id: 'u3t3-393-fc1', spec: '3.9.3', lesson: 10, front: 'How do you explain the purpose of an algorithm?', back: 'Run test data through it, spot the pattern between inputs and outputs, and say what it does to its input – not how each line works.' },
    /* 3.10.1 */
    { id: 'u3t3-3101-fc1', spec: '3.10.1', lesson: 6, front: 'What is Big O notation?', back: 'A formal expression of an algorithm’s complexity in relation to the growth of the input size, used to rank algorithms by how they perform with large inputs.' },
    { id: 'u3t3-3101-fc2', spec: '3.10.1', lesson: 6, front: 'Complexity classes from best to worst?', back: 'O(1), O(log n), O(n), O(n log n), O(n²), O(n³), O(2ⁿ), O(n!).' },
    { id: 'u3t3-3101-fc3', spec: '3.10.1', lesson: 6, front: 'Rules for working out Big O?', back: 'Each simple operation is O(1); add sequential parts; multiply nested loops; remove constants; keep the highest-order term.' },
    { id: 'u3t3-3101-fc4', spec: '3.10.1', lesson: 6, front: 'Time complexity vs space complexity?', back: 'Time: how the number of operations grows. Space: how the extra memory needed grows.' },
    { id: 'u3t3-3101-fc5', spec: '3.10.1', lesson: 6, front: 'Example of each: O(1), O(log n), O(n), O(n²)?', back: 'Accessing myArray[5]; binary search; linear search; bubble sort.' }
  ],

  /* =============================================================== QUESTIONS */
  questions: [
    /* ---------- 3.1.1 ---------- */
    {
      id: 'u3t3-311-q1', spec: '3.1.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Which is the best definition of an <strong>algorithm</strong>?',
      options: ['A step-by-step set of instructions or rules that provides a solution to a specific problem', 'A program written in a high-level language', 'A diagram that shows the inputs and outputs of a system', 'A list of the variables a program uses'],
      answer: 0,
      feedback: ['', 'An algorithm is not tied to any programming language.', 'That describes a flowchart – one way of defining an algorithm.', 'Variables are part of a program, not the definition of an algorithm.'],
      explanation: 'Two marks: a step-by-step set of instructions or rules (1), that provides a solution to a specific problem (1).'
    },
    {
      id: 'u3t3-311-q2', spec: '3.1.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Which loop always runs <strong>at least once</strong>?',
      options: ['repeat … until', 'while … end while', 'for i = 1 to 0', 'if … end if'],
      answer: 0,
      feedback: ['', 'while checks its condition at the start, so it might never run.', 'A count-controlled loop from 1 to 0 has nothing to count.', 'if is selection, not iteration.'],
      explanation: 'repeat … until checks its condition at the END, so the body always runs at least once.'
    },
    {
      id: 'u3t3-311-q3', spec: '3.1.1', lesson: 1, type: 'input', skill: 'application',
      question: 'How many numbers does this loop output?',
      code: 'for i = 3 to 9\n    output i\nnext i',
      accept: ['7', 'seven'],
      explanation: 'A count-controlled loop includes both ends: 3, 4, 5, 6, 7, 8, 9 – seven numbers.'
    },
    {
      id: 'u3t3-311-q4', spec: '3.1.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Which method of defining an algorithm is generic and language-independent, but cannot be translated directly into machine code?',
      options: ['Pseudo-code', 'Flowchart', 'Machine code', 'Assembly language'],
      answer: 0,
      feedback: ['', 'A flowchart is a visual diagram, not written statements.', 'Machine code is what the computer runs directly.', 'Assembly language is specific to a processor.'],
      explanation: 'Pseudo-code is a generic, language-independent way of writing an algorithm that a developer can turn into a program.'
    },
    {
      id: 'u3t3-311-q5', spec: '3.1.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'When pseudo-code is drawn as a flowchart, what does a <code>repeat … until</code> loop become?',
      options: ['A decision with a flow line going back up', 'A parallelogram', 'An operation box', 'A subroutine call'],
      answer: 0,
      feedback: ['', 'Parallelograms are for input and output.', 'Operation boxes are for assignments such as set.', 'A loop is not a subroutine call.'],
      explanation: 'The until condition becomes a decision (diamond); the “No” exit loops back up to repeat the steps.'
    },
    {
      id: 'u3t3-311-q6', spec: '3.1.1', lesson: 1, type: 'mcq', skill: 'technique',
      question: '“Describe one method of defining algorithms.” [2] Which answer earns both marks?',
      options: ['Structured English: the algorithm is broken into simple English statements, using keywords such as IF and REPEAT', 'Pseudo-code', 'You can use a flowchart or pseudo-code or structured English', 'Writing it in Python'],
      answer: 0,
      feedback: ['', 'Naming the method only earns 1 mark – it must be described too.', 'Listing three methods without describing any earns at most 1 mark.', 'A programming language is not a method of defining an algorithm.'],
      explanation: 'One mark for naming the method and one mark for describing it.'
    },
    /* ---------- 3.2.1 ---------- */
    {
      id: 'u3t3-321-q1', spec: '3.2.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'What stops a recursive function from calling itself forever?',
      options: ['The base case (terminating condition)', 'The call stack', 'A for loop', 'The return address'],
      answer: 0,
      feedback: ['', 'The call stack stores the waiting calls – it does not stop them.', 'A recursive function usually has no loop.', 'The return address tells a call where to go back to.'],
      explanation: 'The base case stops the calls and starts returning values. Without one, the result is stack overflow.'
    },
    {
      id: 'u3t3-321-q2', spec: '3.2.1', lesson: 1, type: 'input', skill: 'application',
      question: 'What value does <code>SumTo(5)</code> return?',
      code: 'Declare SumTo(n)\n    if n <= 0\n        return 0\n    else\n        return n + call SumTo(n - 1)\n    end if\nEnd Subroutine',
      accept: ['15'],
      explanation: '5 + 4 + 3 + 2 + 1 + 0 = 15. SumTo(0) is the base case and returns 0.'
    },
    {
      id: 'u3t3-321-q3', spec: '3.2.1', lesson: 1, type: 'input', skill: 'application',
      question: 'Using the SumTo subroutine above, how many calls to SumTo are made in total by <code>call SumTo(3)</code>?',
      code: 'Declare SumTo(n)\n    if n <= 0\n        return 0\n    else\n        return n + call SumTo(n - 1)\n    end if\nEnd Subroutine',
      accept: ['4', 'four'],
      explanation: 'SumTo(3), SumTo(2), SumTo(1) and SumTo(0) – four calls. SumTo(0) is the base case.'
    },
    {
      id: 'u3t3-321-q4', spec: '3.2.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'When the base case is reached, in what order are the waiting calls removed from the call stack?',
      options: ['Last in, first out – the most recent call returns first', 'First in, first out – the first call returns first', 'In a random order', 'All at the same time'],
      answer: 0,
      feedback: ['', 'That is a queue, not a stack.', 'A stack always removes the top item.', 'Each call must wait for the one above it to return.'],
      explanation: 'The call stack is LIFO: the deepest call returns first, then each waiting call finishes its own calculation.'
    },
    {
      id: 'u3t3-321-q5', spec: '3.2.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A recursive function’s base case can never be reached. What happens?',
      options: ['Calls keep being pushed until the stack runs out of memory – stack overflow', 'It returns 0', 'It becomes an infinite loop that never uses memory', 'The compiler turns it into iteration'],
      answer: 0,
      feedback: ['', 'Nothing is returned because the calls never stop.', 'Every recursive call uses stack memory.', 'The program is not changed automatically.'],
      explanation: 'Without a reachable base case the calls never stop, the stack fills and the program crashes.'
    },
    {
      id: 'u3t3-321-q6', spec: '3.2.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Which is an advantage of <strong>iteration</strong> compared with recursion?',
      options: ['It makes no demands on stack space, so there is no risk of stack overflow', 'It always uses less code', 'It is more elegant', 'It is better for divide and conquer problems'],
      answer: 0,
      feedback: ['', 'Recursive code is usually shorter.', 'Recursion is usually described as more elegant.', 'Divide and conquer suits recursion.'],
      explanation: 'Iteration uses no call stack and is easier to dry run and debug; recursion is shorter and more elegant but costs stack memory.'
    },
    {
      id: 'u3t3-321-q7', spec: '3.2.1', lesson: 3, type: 'mcq', skill: 'recall',
      question: 'How does recursion in quicksort differ from recursion in factorial?',
      options: ['Quicksort can call itself twice (left and right parts); factorial calls itself once', 'Quicksort has no recursion', 'Factorial calls itself twice', 'Quicksort’s parameter never changes'],
      answer: 0,
      feedback: ['', 'Quicksort sorts each part recursively.', 'Factorial makes one call: n * Factorial(n - 1).', 'The sub-list (indexLow to indexHi) gets smaller each time.'],
      explanation: 'Quicksort makes up to two calls each time, so its calls form a tree; factorial’s calls form a single line.'
    },
    /* ---------- 3.3.1 ---------- */
    {
      id: 'u3t3-331-q1', spec: '3.3.1', lesson: 2, type: 'mcq', skill: 'recall',
      question: 'A user types their email address twice and the program checks the two match. What is this?',
      options: ['Verification by double entry', 'A format check', 'A presence check', 'A range check'],
      answer: 0,
      feedback: ['', 'A format check compares data with a pattern, not with a second entry.', 'A presence check only checks something was entered.', 'A range check is for values between limits.'],
      explanation: 'Double entry is verification: the data is entered twice and the two entries are compared.'
    },
    {
      id: 'u3t3-331-q2', spec: '3.3.1', lesson: 2, type: 'mcq', skill: 'application',
      question: 'A form requires a postcode such as <code>CF10 3AT</code>. Which check makes sure it has the right pattern of letters and digits?',
      options: ['Format check', 'Length check', 'Type check', 'Double entry'],
      answer: 0,
      feedback: ['', 'Length only checks how many characters there are.', 'A type check checks the data type, e.g. integer or string.', 'Double entry is verification, not validation.'],
      explanation: 'A format check makes sure data is in a particular format, such as a pattern of letters and digits.'
    },
    {
      id: 'u3t3-331-q3', spec: '3.3.1', lesson: 2, type: 'mcq', skill: 'application',
      question: 'Which value would <code>RangeCheck(value, 1, 20)</code> reject?',
      code: 'Declare RangeCheck(value, minValue, maxValue)\n    if value >= minValue AND value <= maxValue\n        return TRUE\n    else\n        return FALSE\n    end if\nEnd Subroutine',
      options: ['21', '1', '20', '12'],
      answer: 0,
      feedback: ['', '1 >= 1 is TRUE, so 1 is accepted.', '20 &lt;= 20 is TRUE, so 20 is accepted.', '12 is inside the range.'],
      explanation: '21 &lt;= 20 is FALSE, so the function returns FALSE. Both boundaries (1 and 20) are accepted.'
    },
    {
      id: 'u3t3-331-q4', spec: '3.3.1', lesson: 2, type: 'input', skill: 'application',
      question: 'What does <code>LengthCheck("code7", 8, 16)</code> return? Answer TRUE or FALSE.',
      code: 'Declare LengthCheck(data, minLength, maxLength)\n    if LENGTH(data) >= minLength AND LENGTH(data) <= maxLength\n        return TRUE\n    else\n        return FALSE\n    end if\nEnd Subroutine',
      accept: ['FALSE'],
      explanation: '"code7" has 5 characters, which is less than 8, so the check returns FALSE.'
    },
    {
      id: 'u3t3-331-q5', spec: '3.3.1', lesson: 2, type: 'mcq', skill: 'recall',
      question: 'A date of birth passes every validation check but is still wrong. Why?',
      options: ['Validation only proves data is reasonable, not that it is what the user intended', 'The validation checks must have a bug', 'Dates cannot be validated', 'Validation only works on numbers'],
      answer: 0,
      feedback: ['', 'The checks can work perfectly and still let a wrong but reasonable value through.', 'Dates can be presence, format and range checked.', 'Text and dates can be validated too.'],
      explanation: 'That is the big limitation of validation – verification is needed to check the data matches what was intended.'
    },
    {
      id: 'u3t3-331-q6', spec: '3.3.1', lesson: 2, type: 'mcq', skill: 'technique',
      question: 'Which answer would earn the mark for “give one validation check for an age field”?',
      options: ['A range check, to make sure the age is between 16 and 99', 'Range check', 'Check the age', 'Validation'],
      answer: 0,
      feedback: ['', 'Naming the check without saying what it checks rarely earns the mark.', 'Too vague – name the check and what it checks.', 'That is the process, not a specific check.'],
      explanation: 'Name the check AND say what it checks.'
    },
    /* ---------- 3.4.1 ---------- */
    {
      id: 'u3t3-341-q1', spec: '3.4.1', lesson: 3, type: 'mcq', skill: 'application',
      question: 'A small embedded device with very little memory must sort a short list. Which sort is the best choice?',
      options: ['Insertion sort – non-recursive and sorts in place', 'Quicksort – it is the fastest', 'Quicksort – it is recursive', 'Any sort uses the same memory'],
      answer: 0,
      feedback: ['', 'Quicksort’s speed matters on large lists; it also needs stack frames.', 'Recursion costs stack memory, which the device is short of.', 'Quicksort needs extra stack memory for each call.'],
      explanation: 'Memory and size of data: a short list and little memory suit a simple, in-place, non-recursive sort.'
    },
    {
      id: 'u3t3-341-q2', spec: '3.4.1', lesson: 3, type: 'mcq', skill: 'recall',
      question: 'Why do we need a variety of sorting algorithms?',
      options: ['No single sort is best in every situation – it depends on the size and order of the data, memory and simplicity', 'Some sorts only work on numbers', 'Older sorts are no longer allowed', 'Each programming language has its own sort'],
      answer: 0,
      feedback: ['', 'All three sorts can sort any comparable data.', 'Bubble and insertion sort are still useful for small lists.', 'The algorithms are language-independent.'],
      explanation: 'A programmer weighs speed against memory use and simplicity, for the amount and order of data involved.'
    },
    {
      id: 'u3t3-341-q3', spec: '3.4.1', lesson: 3, type: 'mcq', skill: 'application',
      question: 'A list of 10,000 items is almost in order, with only two items out of place. Which sort is likely to be most efficient?',
      options: ['Insertion sort', 'Quicksort', 'A bubble sort that always does every pass', 'They are all the same'],
      answer: 0,
      feedback: ['', 'Quicksort gains little on nearly sorted data.', 'Without stopping early, bubble sort still does every pass.', 'How ordered the data already is makes a big difference.'],
      explanation: 'Insertion sort is very efficient on nearly sorted data: most items need only one comparison.'
    },
    /* ---------- 3.4.2 ---------- */
    {
      id: 'u3t3-342-q1', spec: '3.4.2', lesson: 2, type: 'input', skill: 'application',
      question: 'Show the list <code>[6, 2, 9, 3, 5]</code> after the <strong>first pass</strong> of a bubble sort (ascending). Write the numbers separated by commas.',
      accept: ['2, 6, 3, 5, 9', '[2, 6, 3, 5, 9]'],
      ignoreSpaces: true,
      explanation: '6 > 2 swap; 6 &lt; 9 no swap; 9 > 3 swap; 9 > 5 swap. The largest value, 9, has bubbled to the end: 2, 6, 3, 5, 9.'
    },
    {
      id: 'u3t3-342-q2', spec: '3.4.2', lesson: 2, type: 'input', skill: 'application',
      question: 'Continue the bubble sort from <code>[2, 6, 3, 5, 9]</code>. What is the list after the <strong>second pass</strong>?',
      accept: ['2, 3, 5, 6, 9', '[2, 3, 5, 6, 9]'],
      ignoreSpaces: true,
      explanation: '2 &lt; 6 no swap; 6 > 3 swap; 6 > 5 swap. The list is now 2, 3, 5, 6, 9 – a third pass would make no swaps.'
    },
    {
      id: 'u3t3-342-q3', spec: '3.4.2', lesson: 2, type: 'input', skill: 'application',
      question: 'An insertion sort is sorting <code>[7, 3, 5, 1]</code>. What is the list after the 3 and the 5 have been inserted? Write the numbers separated by commas.',
      accept: ['3, 5, 7, 1', '[3, 5, 7, 1]'],
      ignoreSpaces: true,
      explanation: 'Insert 3 → 3, 7, 5, 1. Insert 5 (7 is copied up) → 3, 5, 7, 1. The 1 has not been inserted yet.'
    },
    {
      id: 'u3t3-342-q4', spec: '3.4.2', lesson: 2, type: 'mcq', skill: 'recall',
      question: 'In an insertion sort, why does a value briefly appear twice in the array?',
      options: ['A bigger sorted item is copied up one place before itemToInsert overwrites the duplicate', 'The algorithm has a bug', 'Two items are swapped using temp', 'The pivot is copied to both sub-lists'],
      answer: 0,
      feedback: ['', 'This is how the algorithm is meant to work.', 'Insertion sort copies items up; bubble sort swaps with temp.', 'Pivots belong to quicksort.'],
      explanation: 'Each bigger item is copied up one place, leaving a duplicate that itemToInsert then overwrites.'
    },
    {
      id: 'u3t3-342-q5', spec: '3.4.2', lesson: 2, type: 'mcq', skill: 'recall',
      question: 'In bubble sort, why does the inner loop run to <code>len(myArray) - 1 - i</code>?',
      options: ['The end of the list is already sorted after each pass, so it can be skipped', 'To avoid using temp', 'So the first item is never compared', 'To stop the outer loop'],
      answer: 0,
      feedback: ['', 'temp is still needed for each swap.', 'The first pair is always compared.', 'The inner loop does not control the outer loop.'],
      explanation: 'After pass i the largest i values are in their final places at the end, so “- i” skips them.'
    },
    {
      id: 'u3t3-342-q6', spec: '3.4.2', lesson: 3, type: 'input', skill: 'application',
      question: 'Quicksort is called on <code>[30, 70, 20, 50, 10, 60, 40]</code> (indexes 0 to 6). What is the pivot?',
      accept: ['50'],
      explanation: 'pivot = myArray[int((0 + 6) / 2)] = myArray[3] = 50.'
    },
    {
      id: 'u3t3-342-q7', spec: '3.4.2', lesson: 3, type: 'input', skill: 'application',
      question: 'After the first partition of <code>[30, 70, 20, 50, 10, 60, 40]</code> around the pivot 50, what is the list? Write the numbers separated by commas.',
      accept: ['30, 40, 20, 10, 50, 60, 70', '[30, 40, 20, 10, 50, 60, 70]'],
      ignoreSpaces: true,
      explanation: 'tmpLow stops at 70 and tmpHi at 40: swap. Then tmpLow stops at 50 and tmpHi at 10: swap. The pointers cross: 30, 40, 20, 10 | 50, 60, 70.'
    },
    {
      id: 'u3t3-342-q8', spec: '3.4.2', lesson: 3, type: 'mcq', skill: 'technique',
      question: '“Describe the characteristics of quicksort.” [3] Which answer is best?',
      options: ['It uses divide and conquer; it picks a pivot and partitions the other items into those less than and greater than it; it sorts the sub-lists recursively', 'It is a fast sort', 'It swaps neighbouring items until the list is sorted', 'It is a recursive sort that is quick'],
      answer: 0,
      feedback: ['', 'Too vague – describe how it works.', 'That describes bubble sort.', 'Only one point – the partitioning is missing.'],
      explanation: 'Describe how it works: divide and conquer, pivot and partition, recursion.'
    },
    /* ---------- 3.4.3 ---------- */
    {
      id: 'u3t3-343-q1', spec: '3.4.3', lesson: 7, type: 'mcq', skill: 'recall',
      question: 'Which is the main measure of how much <strong>time</strong> a sort takes?',
      options: ['The number of comparisons', 'The number of variables', 'The length of the code', 'Whether it is recursive'],
      answer: 0,
      feedback: ['', 'A few variables do not change the time much.', 'Short code can still be slow.', 'Recursion affects memory more than this measure.'],
      explanation: 'Each comparison of two data items takes time: more comparisons, more time.'
    },
    {
      id: 'u3t3-343-q2', spec: '3.4.3', lesson: 7, type: 'mcq', skill: 'application',
      question: 'A bubble sort’s third pass makes no exchanges. What should an efficient version do?',
      options: ['Stop – the list is already sorted', 'Do one more pass to make sure', 'Start again from the beginning', 'Swap the first two items'],
      answer: 0,
      feedback: ['', 'A pass with no exchanges proves every pair is in order.', 'That would waste comparisons.', 'The list is already in order.'],
      explanation: 'Stopping early when a pass makes no exchanges saves passes and comparisons.'
    },
    {
      id: 'u3t3-343-q3', spec: '3.4.3', lesson: 7, type: 'mcq', skill: 'recall',
      question: 'Why does quicksort need more <strong>storage space</strong> than bubble sort?',
      options: ['Every recursive call adds a frame to the call stack', 'It copies the list into a new list', 'It needs a temp variable', 'It stores every comparison'],
      answer: 0,
      feedback: ['', 'Our quicksort sorts in place, but its recursion uses the stack.', 'Bubble sort needs temp too.', 'Comparisons are not stored.'],
      explanation: 'Bubble and insertion sort need just one extra variable; recursive quicksort also uses the call stack.'
    },
    {
      id: 'u3t3-343-q4', spec: '3.4.3', lesson: 7, type: 'mcq', skill: 'application',
      question: 'On a tiny list of five items, which sort is likely to make the FEWEST comparisons?',
      options: ['Insertion sort', 'Quicksort', 'Bubble sort without an early stop', 'All make the same number'],
      answer: 0,
      feedback: ['', 'Quicksort only pays off on large data.', 'Bubble sort compares every pair on every pass.', 'They differ, even on small lists.'],
      explanation: 'On a small list insertion sort often wins; quicksort can make the most comparisons.'
    },
    /* ---------- 3.4.4 ---------- */
    {
      id: 'u3t3-344-q1', spec: '3.4.4', lesson: 7, type: 'mcq', skill: 'recall',
      question: 'What is the average time complexity of quicksort?',
      options: ['O(n log n)', 'O(n²)', 'O(log n)', 'O(n)'],
      answer: 0,
      feedback: ['', 'That is its worst case, and the complexity of bubble and insertion sort.', 'That is binary search.', 'That is linear search.'],
      explanation: 'About log n levels of partitioning, each looking at n items: O(n log n).'
    },
    {
      id: 'u3t3-344-q2', spec: '3.4.4', lesson: 7, type: 'mcq', skill: 'recall',
      question: 'What is the space complexity of bubble sort?',
      options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
      answer: 0,
      feedback: ['', 'It does not create a new list.', 'That is quicksort, because of the call stack.', 'That is its time complexity.'],
      explanation: 'Bubble sort sorts in place with one temp variable, however long the list is.'
    },
    {
      id: 'u3t3-344-q3', spec: '3.4.4', lesson: 7, type: 'mcq', skill: 'application',
      question: 'When does quicksort run in O(n²) time?',
      options: ['When the pivot is always the smallest or largest item', 'When the list is short', 'When the pivot is the middle value', 'Never'],
      answer: 0,
      feedback: ['', 'Short lists are quick to sort whatever the complexity.', 'A middle pivot splits the list evenly – the good case.', 'This is quicksort’s worst case.'],
      explanation: 'One partition is empty and the other has n − 1 items at every level, so there are n levels instead of log n.'
    },
    /* ---------- 3.5.1 ---------- */
    {
      id: 'u3t3-351-q1', spec: '3.5.1', lesson: 5, type: 'mcq', skill: 'recall',
      question: 'In Dijkstra’s algorithm, which node becomes the current node?',
      options: ['The unvisited node with the lowest cost so far', 'The next node in alphabetical order', 'The node with the most edges', 'The visited node with the highest cost'],
      answer: 0,
      feedback: ['', 'The order depends on costs, not names.', 'The number of edges is not used.', 'Visited nodes are finished with.'],
      explanation: 'Step 2: always visit the unvisited node with the lowest cost so far.'
    },
    {
      id: 'u3t3-351-q2', spec: '3.5.1', lesson: 5, type: 'mcq', skill: 'application',
      question: 'Node Q has a recorded cost of 4. The current node R has cost 2 and the edge R–Q weighs 1. What happens to Q?',
      options: ['Its cost becomes 3 and its previous node becomes R', 'It stays at 4', 'Its cost becomes 7', 'It becomes the current node immediately'],
      answer: 0,
      feedback: ['', '2 + 1 = 3 is lower than 4, so it is updated.', 'Add the current cost and the edge weight: 2 + 1.', 'The next current node is chosen after all neighbours are updated.'],
      explanation: 'cost of current + edge weight = 2 + 1 = 3, which is lower than 4, so the cost and previous are replaced.'
    },
    {
      id: 'u3t3-351-q3', spec: '3.5.1', lesson: 5, type: 'input', skill: 'application',
      question: 'A path goes P → R → Q → S → T with edge weights 2, 1, 5 and 2. What is its cost?',
      accept: ['10'],
      explanation: 'Add up the weights on the path: 2 + 1 + 5 + 2 = 10.'
    },
    {
      id: 'u3t3-351-q4', spec: '3.5.1', lesson: 5, type: 'input', skill: 'application',
      question: 'The path P → R → T has edge weights 2 and 10. Every node passed THROUGH has a traversal cost of 2. What is the total cost?',
      accept: ['14'],
      explanation: 'Edges 2 + 10 = 12. Only R is passed through (the start and end nodes do not count): 12 + 2 = 14.'
    },
    {
      id: 'u3t3-351-q5', spec: '3.5.1', lesson: 5, type: 'mcq', skill: 'recall',
      question: 'In an adjacency matrix, what does “–” in a cell mean?',
      options: ['There is no direct edge between the two nodes', 'The edge has a weight of 0', 'The node has been visited', 'The path is the shortest'],
      answer: 0,
      feedback: ['', '0 is used on the diagonal, from a node to itself.', 'The matrix shows edges, not progress.', 'The matrix does not show paths.'],
      explanation: 'Each cell holds the weight of the edge between the row node and the column node; “–” means no direct edge.'
    },
    {
      id: 'u3t3-351-q6', spec: '3.5.1', lesson: 5, type: 'mcq', skill: 'technique',
      question: 'The final visited list shows T: cost 10, previous S; S: previous Q; Q: previous R; R: previous P. What is the shortest path from P to T?',
      options: ['P → R → Q → S → T', 'T → S → Q → R → P', 'P → Q → S → T', 'P → T'],
      answer: 0,
      feedback: ['', 'That is the backtracked order – the route reads forwards from the start.', 'Q’s previous node is R, not P.', 'There is no direct route recorded.'],
      explanation: 'Backtrack through “previous” from T (T ← S ← Q ← R ← P), then read it forwards.'
    },
    /* ---------- 3.5.2 ---------- */
    {
      id: 'u3t3-352-q1', spec: '3.5.2', lesson: 7, type: 'mcq', skill: 'recall',
      question: 'What is the time complexity of binary search?',
      options: ['O(log n)', 'O(n)', 'O(n²)', 'O(1)'],
      answer: 0,
      feedback: ['', 'That is linear search.', 'That is bubble sort.', 'Binary search still depends on the size of the list.'],
      explanation: 'The range halves every time round the loop, so the number of steps grows as log₂ n.'
    },
    {
      id: 'u3t3-352-q2', spec: '3.5.2', lesson: 7, type: 'mcq', skill: 'recall',
      question: 'Why does a <strong>recursive</strong> binary search use O(log n) space, when the iterative one uses O(1)?',
      options: ['Every recursive call adds a frame to the call stack', 'It copies half the list each time', 'It stores every midpoint in an array', 'It searches the list twice'],
      answer: 0,
      feedback: ['', 'It works on the same list, changing first and last.', 'The midpoints are not stored in an array.', 'It only makes one pass of halving.'],
      explanation: 'About log n calls are waiting on the call stack at the deepest point.'
    },
    {
      id: 'u3t3-352-q3', spec: '3.5.2', lesson: 7, type: 'mcq', skill: 'application',
      question: 'An unsorted list will be searched just once. Which is more efficient?',
      options: ['A linear search – O(n)', 'Sort it first, then use a binary search', 'A binary search on the unsorted list', 'They are always equal'],
      answer: 0,
      feedback: ['', 'Sorting first costs at least O(n log n).', 'Binary search only works on sorted data.', 'Sorting first adds a lot of work.'],
      explanation: 'Sorting costs at least O(n log n), which is more than one linear search of O(n).'
    },
    {
      id: 'u3t3-352-q4', spec: '3.5.2', lesson: 7, type: 'mcq', skill: 'technique',
      question: 'On a graph of “time to complete” against “size of data”, how do linear and binary search compare?',
      options: ['Linear search is a straight line; binary search is a curve that flattens out', 'Both are straight lines', 'Binary search rises more steeply', 'Both are horizontal lines'],
      answer: 0,
      feedback: ['', 'Binary search is logarithmic, not linear.', 'Binary search grows more slowly.', 'A horizontal line is O(1).'],
      explanation: 'O(n) is a straight line; O(log n) grows quickly at first, then flattens – binary search is more efficient.'
    },
    /* ---------- 3.5.3 ---------- */
    {
      id: 'u3t3-353-q1', spec: '3.5.3', lesson: 4, type: 'input', skill: 'application',
      question: 'A binary search looks for 67 in <code>[3, 9, 14, 21, 26, 38, 45, 52, 67, 71, 90]</code> (indexes 0 to 10). What is the first midpoint index?',
      accept: ['5'],
      explanation: '(0 + 10) DIV 2 = 5. items[5] = 38, which is less than 67, so first becomes 6.'
    },
    {
      id: 'u3t3-353-q2', spec: '3.5.3', lesson: 4, type: 'input', skill: 'application',
      question: 'Continuing the search for 67: first = 6 and last = 10. At which index is 67 found?',
      accept: ['8'],
      explanation: '(6 + 10) DIV 2 = 8. items[8] = 67 – found in 2 comparisons.'
    },
    {
      id: 'u3t3-353-q3', spec: '3.5.3', lesson: 4, type: 'mcq', skill: 'application',
      question: 'LinearSearch1 (a for loop that checks every item and outputs every match) searches <code>[4, 9, 2, 9, 6]</code> for 9. What does it output?',
      options: ['Found item at index 1, then Found item at index 3', 'Found item at index 1 only', 'Found item at index 3 only', 'Item not found in the array'],
      answer: 0,
      feedback: ['', 'The for loop keeps going after the first match.', 'It also reports the earlier match at index 1.', '9 is in the list twice.'],
      explanation: 'The for loop checks all 5 items and outputs each match: indexes 1 and 3.'
    },
    {
      id: 'u3t3-353-q4', spec: '3.5.3', lesson: 4, type: 'input', skill: 'application',
      question: 'LinearSearch2 (a while loop that stops when found becomes TRUE) searches <code>[4, 9, 2, 9, 6]</code> for 9. How many comparisons does it make?',
      accept: ['2', 'two'],
      explanation: '4 = 9? No. 9 = 9? Yes – found is set to TRUE and the loop stops after 2 comparisons.'
    },
    {
      id: 'u3t3-353-q5', spec: '3.5.3', lesson: 4, type: 'mcq', skill: 'recall',
      question: 'In a binary search, the search item is bigger than <code>items[midpoint]</code>. What happens?',
      options: ['first = midpoint + 1', 'last = midpoint - 1', 'first = midpoint', 'midpoint = midpoint + 1'],
      answer: 0,
      feedback: ['', 'That is when the item is smaller.', 'midpoint itself has already been checked, so first moves past it.', 'midpoint is recalculated from first and last.'],
      explanation: 'The item must be in the upper half, so the left half (including the midpoint) is discarded.'
    },
    {
      id: 'u3t3-353-q6', spec: '3.5.3', lesson: 4, type: 'mcq', skill: 'application',
      question: 'A flowchart for a binary search sets <code>last = midpoint</code> when the item is smaller. What is wrong?',
      options: ['It should be last = midpoint - 1; otherwise the midpoint is checked again and the loop may never end', 'Nothing – it works', 'It should be first = midpoint', 'It should be last = midpoint + 1'],
      answer: 0,
      feedback: ['', 'When first and last are next to each other the range may never shrink.', 'Changing first would search the wrong half.', 'That would make the range bigger.'],
      explanation: 'Check each update: first = midpoint + 1 and last = midpoint − 1, not just midpoint.'
    },
    {
      id: 'u3t3-353-q7', spec: '3.5.3', lesson: 4, type: 'mcq', skill: 'technique',
      question: 'You are asked to find the mistakes in a flowchart. What should you do FIRST?',
      options: ['Trace it with a small sorted list and a target, writing down the variables shape by shape', 'Rewrite it in pseudo-code straight away', 'Count the symbols', 'Check it uses a while loop'],
      answer: 0,
      feedback: ['', 'Find the mistakes first, then rewrite.', 'The number of symbols does not reveal errors.', 'Flowcharts show loops as decisions, not keywords.'],
      explanation: 'Trace it with real values, check every decision, the loop and each update, then rewrite it correctly.'
    },
    /* ---------- 3.5.4 ---------- */
    {
      id: 'u3t3-354-q1', spec: '3.5.4', lesson: 4, type: 'mcq', skill: 'recall',
      question: 'Which line correctly calculates the midpoint in a binary search?',
      options: ['set midpoint = (first + last) DIV 2', 'set midpoint = (first + last) / 2.5', 'set midpoint = last DIV 2', 'set midpoint = first + last'],
      answer: 0,
      feedback: ['', 'Dividing by 2.5 does not give the middle, and may not be a whole number.', 'This ignores first, so it is wrong once first moves.', 'That is not halved.'],
      explanation: 'Add first and last and use DIV 2 so the result is a whole number index.'
    },
    {
      id: 'u3t3-354-q2', spec: '3.5.4', lesson: 4, type: 'mcq', skill: 'application',
      question: 'Which outer-loop condition is correct for a binary search?',
      options: ['while first &lt;= last AND found = FALSE', 'while first &lt; last OR found = TRUE', 'while midpoint &lt; len(items)', 'while found = TRUE'],
      answer: 0,
      feedback: ['', 'OR found = TRUE would keep looping after the item is found.', 'This does not stop when the item is found or the range is empty.', 'found starts FALSE, so the loop would never run.'],
      explanation: 'Keep going while there are items left in the range and the item has not been found.'
    },
    {
      id: 'u3t3-354-q3', spec: '3.5.4', lesson: 4, type: 'mcq', skill: 'technique',
      question: 'A student’s binary search is correct, but they forget the final line. Which mark do they lose?',
      options: ['Output the position', 'Use DIV for the midpoint', 'Use an outer loop', 'Set first using the midpoint'],
      answer: 0,
      feedback: ['', 'The midpoint calculation was correct.', 'The loop was correct.', 'first was updated correctly.'],
      explanation: 'The final mark is for outputting the position of the item.'
    },
    {
      id: 'u3t3-354-q4', spec: '3.5.4', lesson: 4, type: 'mcq', skill: 'recall',
      question: 'What should <code>last</code> be set to at the start of a binary search on <code>items</code>?',
      options: ['len(items) - 1', 'len(items)', '0', '-1'],
      answer: 0,
      feedback: ['', 'Indexes start at 0, so the last index is one less than the length.', 'first starts at 0.', '−1 is used for “not found”.'],
      explanation: 'first = 0 and last = len(items) − 1, the two ends of the list.'
    },
    /* ---------- 3.6.1 ---------- */
    {
      id: 'u3t3-361-q1', spec: '3.6.1', lesson: 7, type: 'mcq', skill: 'recall',
      question: 'When is A NAND B equal to 0?',
      options: ['Only when A = 1 and B = 1', 'Only when A = 0 and B = 0', 'When A and B are different', 'Never'],
      answer: 0,
      feedback: ['', 'That is when NOR is 1.', 'That describes XOR.', 'NAND is 0 in exactly one row.'],
      explanation: 'NAND = NOT (A AND B): FALSE only if both inputs are true.'
    },
    {
      id: 'u3t3-361-q2', spec: '3.6.1', lesson: 7, type: 'mcq', skill: 'recall',
      question: 'When is A NOR B equal to 1?',
      options: ['Only when A = 0 and B = 0', 'Only when A = 1 and B = 1', 'When at least one input is 1', 'When A and B are different'],
      answer: 0,
      feedback: ['', 'That is when NAND is 0.', 'That is OR.', 'That is XOR.'],
      explanation: 'NOR = NOT (A OR B): TRUE only if both inputs are false.'
    },
    {
      id: 'u3t3-361-q3', spec: '3.6.1', lesson: 7, type: 'input', skill: 'application',
      question: 'mark = 105. What does this condition evaluate to? Answer TRUE or FALSE.',
      code: 'if NOT (mark >= 0 AND mark <= 100)',
      accept: ['TRUE'],
      explanation: 'mark >= 0 is TRUE and mark &lt;= 100 is FALSE, so the AND is FALSE. NOT FALSE = TRUE: the range check fails.'
    },
    {
      id: 'u3t3-361-q4', spec: '3.6.1', lesson: 7, type: 'input', skill: 'application',
      question: 'count = 4 and found = TRUE. Does this loop continue? Answer TRUE or FALSE for the condition.',
      code: 'while count < 10 AND found = FALSE',
      accept: ['FALSE'],
      explanation: 'count &lt; 10 is TRUE, but found = FALSE is FALSE. TRUE AND FALSE = FALSE, so the loop stops.'
    },
    {
      id: 'u3t3-361-q5', spec: '3.6.1', lesson: 7, type: 'mcq', skill: 'application',
      question: '<code>if NOT (name = "" OR email = "")</code> behaves like which operator applied to the two “is blank” tests?',
      options: ['NOR', 'NAND', 'AND', 'XOR'],
      answer: 0,
      feedback: ['', 'NAND would be NOT (… AND …).', 'There is a NOT around an OR.', 'XOR is not NOT (… OR …).'],
      explanation: 'NOT (A OR B) is NOR: only TRUE if both fields have been filled in.'
    },
    {
      id: 'u3t3-361-q6', spec: '3.6.1', lesson: 7, type: 'mcq', skill: 'technique',
      question: 'How do you show that a truth table PROVES two expressions are equal?',
      options: ['The two final columns match in every row', 'The first row of each column matches', 'Both columns contain at least one 1', 'The table has 4 rows'],
      answer: 0,
      feedback: ['', 'Every row must match, not just the first.', 'They must match exactly, row by row.', 'The number of rows only shows every input combination is listed.'],
      explanation: 'List every input combination, work out each column, and compare the two final columns row by row.'
    },
    /* ---------- 3.7.1 ---------- */
    {
      id: 'u3t3-371-q1', spec: '3.7.1', lesson: 8, type: 'input', skill: 'application',
      question: 'A binary search tree is built by inserting M, F, S, B, H, P, W, D in that order. Give its <strong>in-order</strong> traversal, e.g. ABC.',
      accept: ['BDFHMPSW'],
      ignoreSpaces: true,
      explanation: 'Left, root, right at every node gives the items in ascending order: B D F H M P S W.'
    },
    {
      id: 'u3t3-371-q2', spec: '3.7.1', lesson: 8, type: 'input', skill: 'application',
      question: 'For the same tree (M, F, S, B, H, P, W, D inserted in order), give the <strong>pre-order</strong> traversal.',
      accept: ['MFBDHSPW'],
      ignoreSpaces: true,
      explanation: 'Root first: M, then the left subtree (F B D H), then the right subtree (S P W): M F B D H S P W.'
    },
    {
      id: 'u3t3-371-q3', spec: '3.7.1', lesson: 8, type: 'input', skill: 'application',
      question: 'For the same tree, give the <strong>post-order</strong> traversal.',
      accept: ['DBHFPWSM'],
      ignoreSpaces: true,
      explanation: 'Left, right, root: D B H F, then P W S, then the root M last.'
    },
    {
      id: 'u3t3-371-q4', spec: '3.7.1', lesson: 8, type: 'mcq', skill: 'recall',
      question: 'Which traversal should be used to delete every node of a tree?',
      options: ['Post-order', 'Pre-order', 'In-order', 'Any of them'],
      answer: 0,
      feedback: ['', 'Pre-order visits the parent before its children – used for copying.', 'In-order gives ascending order.', 'The order matters so no node is deleted while its children still need it.'],
      explanation: 'Post-order visits both children before their parent.'
    },
    {
      id: 'u3t3-371-q5', spec: '3.7.1', lesson: 8, type: 'input', skill: 'application',
      question: 'grid has rows [3, 6, 9], [2, 4, 8] and [7, 1, 5]. Nested loops visit it with <strong>row</strong> as the outer loop. What are the first FOUR values output? Separate with commas.',
      accept: ['3, 6, 9, 2'],
      ignoreSpaces: true,
      explanation: 'Row by row: row 0 gives 3, 6, 9, then row 1 starts with 2.'
    },
    {
      id: 'u3t3-371-q6', spec: '3.7.1', lesson: 8, type: 'mcq', skill: 'application',
      question: 'X, Y and Z are added to a queue in that order. The queue is then traversed by dequeuing until it is empty. What is output?',
      options: ['X Y Z', 'Z Y X', 'Y X Z', 'X Z Y'],
      answer: 0,
      feedback: ['', 'That would be a stack (LIFO).', 'A queue keeps the order of insertion.', 'A queue keeps the order of insertion.'],
      explanation: 'A queue is first in, first out, so dequeuing visits items in the same order they were added.'
    },
    {
      id: 'u3t3-371-q7', spec: '3.7.1', lesson: 8, type: 'mcq', skill: 'recall',
      question: 'What is the base case of the recursive tree traversal algorithms?',
      options: ['node = null (an empty branch)', 'node = root', 'The tree is sorted', 'output node.data'],
      answer: 0,
      feedback: ['', 'Traversal starts at the root – it does not stop there.', 'Sorting is not checked.', 'That is the line that changes position between the three traversals.'],
      explanation: 'When a branch is empty (null) there is nothing to visit, so the call returns.'
    },
    /* ---------- 3.8.1 ---------- */
    {
      id: 'u3t3-381-q1', spec: '3.8.1', lesson: 8, type: 'mcq', skill: 'recall',
      question: 'Which file must use lossless compression?',
      options: ['A program file', 'A holiday video', 'A music track', 'A photograph for a website'],
      answer: 0,
      feedback: ['', 'Small changes in a video are not noticed.', 'MP3 is lossy and widely used.', 'JPEG is lossy and fine for photographs.'],
      explanation: 'Every character of a program file must be kept exactly, so it must be lossless.'
    },
    {
      id: 'u3t3-381-q2', spec: '3.8.1', lesson: 8, type: 'input', skill: 'application',
      question: 'Encode this row of pixels with RLE, writing each run as the colour then the count (e.g. W4): <code>B B B B B W W R R R R R R</code>',
      accept: ['B5 W2 R6', 'B5W2R6'],
      ignoreSpaces: true,
      explanation: 'Five B, two W, then six R: B5 W2 R6.'
    },
    {
      id: 'u3t3-381-q3', spec: '3.8.1', lesson: 8, type: 'input', skill: 'application',
      question: 'Each pixel uses 3 bits. Each RLE run uses 8 bits (3-bit colour + 5-bit count). How many bits does the RLE version of <code>B B B B B W W R R R R R R</code> need?',
      accept: ['24'],
      explanation: '3 runs × 8 bits = 24 bits, compared with 13 × 3 = 39 bits uncompressed.'
    },
    {
      id: 'u3t3-381-q4', spec: '3.8.1', lesson: 8, type: 'mcq', skill: 'application',
      question: 'Using the same 8-bit runs, the row <code>R G R G</code> (3 bits per pixel) is RLE-encoded. What happens?',
      options: ['It gets bigger: 12 bits become 32 bits', 'It halves in size', 'It stays at 12 bits', 'It cannot be encoded'],
      answer: 0,
      feedback: ['', 'Every run is only one pixel long.', 'Each run needs 8 bits.', 'RLE can encode anything – it is just not always smaller.'],
      explanation: '4 runs × 8 bits = 32 bits, more than 4 × 3 = 12 bits. RLE backfires when values keep changing.'
    },
    {
      id: 'u3t3-381-q5', spec: '3.8.1', lesson: 9, type: 'input', skill: 'application',
      question: 'A text contains 50 different words. What is the smallest number of bits each dictionary code can use?',
      accept: ['6', 'six'],
      explanation: '5 bits give 2⁵ = 32 codes (not enough); 6 bits give 2⁶ = 64 codes.'
    },
    {
      id: 'u3t3-381-q6', spec: '3.8.1', lesson: 9, type: 'mcq', skill: 'recall',
      question: 'In Huffman encoding, how is the tree built?',
      options: ['By repeatedly joining the two LEAST frequent items under a new node with their total', 'By repeatedly joining the two MOST frequent items', 'By sorting the characters alphabetically', 'By giving every character an 8-bit code'],
      answer: 0,
      feedback: ['', 'Joining the most frequent would give them the longest codes.', 'Alphabetical order is not used.', 'That is ASCII, not Huffman.'],
      explanation: 'Joining the least frequent first pushes them deepest, so they get the longest codes.'
    },
    {
      id: 'u3t3-381-q7', spec: '3.8.1', lesson: 9, type: 'input', skill: 'application',
      question: 'In “banana”, a appears 3 times, n twice and b once. With Huffman codes a = 0, n = 10, b = 11, how many bits does “banana” need?',
      accept: ['9', 'nine'],
      explanation: 'a: 3 × 1 = 3; n: 2 × 2 = 4; b: 1 × 2 = 2. Total 9 bits, compared with 6 × 8 = 48 bits in ASCII.'
    },
    {
      id: 'u3t3-381-q8', spec: '3.8.1', lesson: 9, type: 'mcq', skill: 'recall',
      question: 'Why is no Huffman code allowed to be the start of another code?',
      options: ['So the bits can be decoded without gaps or separators between codes', 'So all codes are the same length', 'So the tree does not need to be stored', 'So the file is encrypted'],
      answer: 0,
      feedback: ['', 'Huffman codes are variable-length.', 'The tree must still be stored.', 'Compression is not encryption.'],
      explanation: 'There are no gaps between codes in a file, so the decoder must always know where each code ends.'
    },
    {
      id: 'u3t3-381-q9', spec: '3.8.1', lesson: 9, type: 'mcq', skill: 'recall',
      question: 'How does MP3 reduce the size of a music file?',
      options: ['Threshold preprocessing removes frequencies the human ear cannot hear', 'It stores each run of samples as a value and a count', 'It replaces repeated words with codes', 'It stores one colour for each block of pixels'],
      answer: 0,
      feedback: ['', 'That is RLE.', 'That is dictionary-based compression.', 'That is JPEG.'],
      explanation: 'Data beyond a chosen threshold is discarded because listeners will not notice it.'
    },
    /* ---------- 3.8.2 ---------- */
    {
      id: 'u3t3-382-q1', spec: '3.8.2', lesson: 9, type: 'input', skill: 'application',
      question: 'A 300 KB file is compressed to 75 KB. What is the compression ratio? Give it as x : 1.',
      accept: ['4 : 1', '4:1'],
      ignoreSpaces: true,
      explanation: 'original : compressed = 300 : 75 = 4 : 1.'
    },
    {
      id: 'u3t3-382-q2', spec: '3.8.2', lesson: 9, type: 'input', skill: 'application',
      question: 'A 120 MB file is compressed to 90 MB. What is the percentage saving? (Number only.)',
      accept: ['25', '25%'],
      ignoreSpaces: true,
      explanation: '(120 − 90) ÷ 120 × 100 = 25%.'
    },
    {
      id: 'u3t3-382-q3', spec: '3.8.2', lesson: 9, type: 'mcq', skill: 'application',
      question: 'Which job needs FAST compression and decompression, even if the ratio is lower?',
      options: ['Live video streaming', 'Backing up documents once a week', 'Archiving medical scans', 'Storing a novel as a ZIP file'],
      answer: 0,
      feedback: ['', 'A backup only compresses once, so slow compression is fine.', 'Medical scans need lossless compression above all.', 'Speed is not critical for a one-off archive.'],
      explanation: 'Live streaming must compress and decompress as it goes, so speed matters more than ratio.'
    },
    {
      id: 'u3t3-382-q4', spec: '3.8.2', lesson: 9, type: 'mcq', skill: 'recall',
      question: 'Why do lossy algorithms usually achieve higher compression ratios than lossless ones?',
      options: ['They permanently throw some data away', 'They are newer', 'They take longer to decompress', 'They only work on text'],
      answer: 0,
      feedback: ['', 'Age has nothing to do with it.', 'Decompression time does not cause the higher ratio.', 'Lossy compression is used for images, sound and video.'],
      explanation: 'Lossless algorithms must keep every bit; lossy ones remove detail people will not notice.'
    },
    {
      id: 'u3t3-382-q5', spec: '3.8.2', lesson: 9, type: 'mcq', skill: 'technique',
      question: 'An exam question asks you to compare the efficiency of two compression algorithms. Which measures should you use?',
      options: ['Compression ratio, percentage saving, compression time and decompression time', 'The number of lines of code', 'The year each algorithm was invented', 'Whether they use recursion'],
      answer: 0,
      feedback: ['', 'Code length is not a measure of compression efficiency.', 'History is not a measure of efficiency.', 'Recursion is not one of the measures.'],
      explanation: 'The specification names ratio, saving, compression time and decompression time.'
    },
    /* ---------- 3.9.1 ---------- */
    {
      id: 'u3t3-391-q1', spec: '3.9.1', lesson: 10, type: 'mcq', skill: 'application',
      question: 'A program accepts whole numbers from 1 to 20. Which pair tests the UPPER boundary on both sides?',
      options: ['20 and 21', '19 and 20', '1 and 20', '0 and 1'],
      answer: 0,
      feedback: ['', '19 is normal data – it does not test just outside the range.', 'These are the two edges, but only one side of each.', 'That tests the lower boundary.'],
      explanation: '20 should be accepted and 21 rejected – both sides of the upper edge.'
    },
    {
      id: 'u3t3-391-q2', spec: '3.9.1', lesson: 10, type: 'mcq', skill: 'application',
      question: 'A program accepts whole numbers from 1 to 20. What type of test data is 4.5?',
      options: ['Invalid (erroneous)', 'Normal', 'Boundary', 'Extreme'],
      answer: 0,
      feedback: ['', 'It is not a whole number, so it should be rejected.', 'It is not at the edge of the range.', 'Extreme data is unusually large amounts or values.'],
      explanation: '4.5 is the wrong type (not a whole number), so it should be rejected with an error.'
    },
    {
      id: 'u3t3-391-q3', spec: '3.9.1', lesson: 10, type: 'mcq', skill: 'recall',
      question: 'Which test data checks a sorting algorithm’s worst case?',
      options: ['A list in reverse order', 'An already sorted list', 'A single item', 'An empty list'],
      answer: 0,
      feedback: ['', 'Sorted data should not change – it is not the worst case.', 'A single item is boundary data.', 'An empty list is boundary data.'],
      explanation: 'A reversed list means every item has to move.'
    },
    {
      id: 'u3t3-391-q4', spec: '3.9.1', lesson: 10, type: 'mcq', skill: 'technique',
      question: 'Why should the expected result be written in a test plan BEFORE the test is run?',
      options: ['So the actual result can be compared with it to spot errors', 'So the test runs faster', 'So the program can be changed to match it', 'It does not matter when it is written'],
      answer: 0,
      feedback: ['', 'It has no effect on speed.', 'The program should be fixed if it is wrong, not the expected result.', 'Writing it afterwards risks copying the wrong actual result.'],
      explanation: 'If the actual result differs from the expected result, an error has been found.'
    },
    /* ---------- 3.9.2 ---------- */
    {
      id: 'u3t3-392-q1', spec: '3.9.2', lesson: 10, type: 'input', skill: 'application',
      question: 'Dry run this algorithm with the list <code>[5, 8, 3]</code>. What does it output?',
      code: 'set min = 0\nfor each number in list\n    if number < min then\n        set min = number\n    end if\nnext number\noutput min',
      accept: ['0'],
      explanation: 'None of 5, 8 or 3 is less than 0, so min stays at 0 – which is not even in the list.'
    },
    {
      id: 'u3t3-392-q2', spec: '3.9.2', lesson: 10, type: 'mcq', skill: 'application',
      question: 'What kind of error does the findMin algorithm above have, and how is it fixed?',
      options: ['A logical error – start min at the first item, list[0]', 'A syntax error – add end for', 'A runtime error – it divides by zero', 'No error – 0 is the smallest number'],
      answer: 0,
      feedback: ['', 'It translates and runs; the result is just wrong.', 'Nothing crashes.', '0 is not in the list, so it cannot be the answer.'],
      explanation: 'It runs without crashing but gives the wrong answer: a logical error.'
    },
    {
      id: 'u3t3-392-q3', spec: '3.9.2', lesson: 10, type: 'mcq', skill: 'recall',
      question: 'Which of these is a RUNTIME error?',
      options: ['Opening a file that does not exist while the program runs', 'IF without ENDIF', 'Using > instead of >=', 'A misspelt keyword'],
      answer: 0,
      feedback: ['', 'That is a syntax error.', 'That is a logical error.', 'That is a syntax error.'],
      explanation: 'A runtime error makes the program crash or stop while it is running.'
    },
    {
      id: 'u3t3-392-q4', spec: '3.9.2', lesson: 10, type: 'mcq', skill: 'technique',
      question: 'When filling in a trace table, when do you start a new row?',
      options: ['Each time a variable’s value changes', 'Only at the end of the algorithm', 'For every line of code, even if nothing changes', 'Only when something is output'],
      answer: 0,
      feedback: ['', 'The table should show every change along the way.', 'Unchanged rows add nothing.', 'Variable changes need recording too.'],
      explanation: 'A column for each variable plus output, and a new row each time a value changes.'
    },
    /* ---------- 3.9.3 ---------- */
    {
      id: 'u3t3-393-q1', spec: '3.9.3', lesson: 10, type: 'input', skill: 'application',
      question: 'What does this algorithm output for n = 4721?',
      code: 'input n\nset count = 0\nwhile n > 0\n    set n = n DIV 10\n    set count = count + 1\nend while\noutput count',
      accept: ['4', 'four'],
      explanation: 'n goes 4721 → 472 → 47 → 4 → 0, so count is 4.'
    },
    {
      id: 'u3t3-393-q2', spec: '3.9.3', lesson: 10, type: 'mcq', skill: 'application',
      question: 'The same algorithm outputs 4 for 4721, 2 for 56 and 1 for 9. What is its purpose?',
      options: ['It outputs the number of digits in a whole number', 'It outputs the sum of the digits', 'It reverses the number', 'It divides the number by 10'],
      answer: 0,
      feedback: ['', '4 + 7 + 2 + 1 = 14, not 4.', 'The outputs are single numbers, not reversed numbers.', 'That is how it works, not what it does overall.'],
      explanation: 'Each DIV 10 removes one digit, and count counts them.'
    },
    {
      id: 'u3t3-393-q3', spec: '3.9.3', lesson: 10, type: 'mcq', skill: 'technique',
      question: 'Which is the best answer to “explain the purpose of this algorithm”?',
      options: ['It counts how many digits a whole number has', 'It sets count to 0, then loops while n is greater than 0', 'It uses DIV', 'It has a while loop and an output'],
      answer: 0,
      feedback: ['', 'That describes each line, not the purpose.', 'Naming an operator does not explain the purpose.', 'That describes the structure, not what it does.'],
      explanation: 'Say what the algorithm does to its input to produce its output, not how each line works.'
    },
    /* ---------- 3.10.1 ---------- */
    {
      id: 'u3t3-3101-q1', spec: '3.10.1', lesson: 6, type: 'mcq', skill: 'recall',
      question: 'Which list puts the complexity classes from MOST to LEAST efficient?',
      options: ['O(1), O(log n), O(n), O(n log n), O(n²)', 'O(n), O(1), O(log n), O(n²), O(n log n)', 'O(n²), O(n log n), O(n), O(log n), O(1)', 'O(log n), O(1), O(n), O(n²), O(n log n)'],
      answer: 0,
      feedback: ['', 'O(1) is the most efficient.', 'That is least to most efficient.', 'O(1) beats O(log n), and O(n log n) beats O(n²).'],
      explanation: 'From best to worst: O(1), O(log n), O(n), O(n log n), O(n²), O(n³), O(2ⁿ), O(n!).'
    },
    {
      id: 'u3t3-3101-q2', spec: '3.10.1', lesson: 6, type: 'mcq', skill: 'application',
      question: 'What is the Big O of this algorithm?',
      code: 'set total = 0\nfor i = 1 to n\n    for j = 1 to n\n        set total = total + i * j\n    next j\nnext i\nfor k = 1 to n\n    output k\nnext k',
      options: ['O(n²)', 'O(n)', 'O(n² + n)', 'O(2n)'],
      answer: 0,
      feedback: ['', 'The nested loops dominate.', 'Keep only the highest-order term.', 'Nested loops multiply, they do not add.'],
      explanation: 'O(1) + O(n²) + O(n): n² dominates as n gets large, so O(n²).'
    },
    {
      id: 'u3t3-3101-q3', spec: '3.10.1', lesson: 6, type: 'input', skill: 'application',
      question: 'Simplify O(3n² + 4n + 7) to its Big O.',
      accept: ['O(n²)', 'O(n^2)', 'n²', 'n^2'],
      ignoreSpaces: true,
      explanation: 'Remove the constants and keep the highest-order term: O(n²).'
    },
    {
      id: 'u3t3-3101-q4', spec: '3.10.1', lesson: 6, type: 'mcq', skill: 'application',
      question: 'An algorithm has three nested loops, each running n times. What is its time complexity?',
      options: ['O(n³)', 'O(3n)', 'O(n²)', 'O(n log n)'],
      answer: 0,
      feedback: ['', 'Nested loops multiply: n × n × n.', 'That would be two nested loops.', 'There is no halving here.'],
      explanation: 'n × n × n = n³: cubic.'
    },
    {
      id: 'u3t3-3101-q5', spec: '3.10.1', lesson: 6, type: 'mcq', skill: 'recall',
      question: 'Which algorithm is an example of O(1)?',
      options: ['Accessing myArray[5]', 'Linear search', 'Binary search', 'Bubble sort'],
      answer: 0,
      feedback: ['', 'Linear search is O(n).', 'Binary search is O(log n).', 'Bubble sort is O(n²).'],
      explanation: 'Accessing an element by its index takes the same time whatever the size of the array.'
    },
    {
      id: 'u3t3-3101-q6', spec: '3.10.1', lesson: 6, type: 'mcq', skill: 'application',
      question: 'An algorithm copies every item of a list into a NEW list. What is its space complexity?',
      options: ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'],
      answer: 0,
      feedback: ['', 'The new list grows with the input.', 'There is no halving.', 'One new list of n items is not n².'],
      explanation: 'The extra memory needed grows in step with the input: O(n).'
    },
    {
      id: 'u3t3-3101-q7', spec: '3.10.1', lesson: 6, type: 'mcq', skill: 'technique',
      question: 'An “evaluate the efficiency” question is worth 4 marks. A student writes only “O(n)”. What do they get?',
      options: ['At most 1 mark – each step of the working earns a mark', 'All 4 marks if O(n) is correct', '0 marks', '2 marks'],
      answer: 0,
      feedback: ['', 'The loop counts, total and dominant term are each marked.', 'A correct Big O still earns a mark.', 'The final answer alone is worth 1 mark.'],
      explanation: 'Write every step: how often each loop runs, the operations, the total, the dominant term and the Big O.'
    }
  ],

  /* ============================================================== EXAM-STYLE */
  exam: [
    {
      id: 'u3t3-311-e1', spec: '3.1.1', lesson: 1, marks: 4,
      question: 'Explain what is meant by an <strong>algorithm</strong>, and describe <strong>flowcharts</strong> as a method of defining one.',
      markPoints: [
        'A step-by-step set of instructions or rules…',
        '…that provides a solution to a specific problem.',
        'A flowchart is a diagrammatic / visual representation of an algorithm.',
        'It shows the inputs, outputs and processes using standard symbols joined by flow lines (e.g. decisions as diamonds with Yes/No exits).'
      ],
      technique: 'One mark for each half of the definition; name the method then describe it.'
    },
    {
      id: 'u3t3-321-e1', spec: '3.2.1', lesson: 1, marks: 4,
      question: 'A programmer could write a factorial function using recursion or using iteration. Describe two <strong>disadvantages</strong> of the recursive version.',
      markPoints: [
        'Each call uses stack memory (parameters, local variables, return address)…',
        '…so deep recursion can use all the stack space and cause a stack overflow / crash.',
        'It is more difficult to dry run and debug…',
        '…because many calls are waiting on the call stack at once.'
      ],
      technique: 'Give the point and then explain why – two marks for each disadvantage.'
    },
    {
      id: 'u3t3-321-e2', spec: '3.2.1', lesson: 3, marks: 3,
      question: 'Explain how recursion is used in quicksort, and where the recursion stops.',
      markPoints: [
        'After partitioning, quicksort calls itself on the left part and on the right part.',
        'Each call works on a smaller sub-list (indexLow to indexHi).',
        'The recursion stops when a sub-list has 0 or 1 items, because both if conditions are false and no call is made.'
      ]
    },
    {
      id: 'u3t3-331-e1', spec: '3.3.1', lesson: 2, marks: 4,
      question: 'A gym membership form asks for a member’s age and a password. Describe one validation check and one verification method that would be suitable, and the purpose of each.',
      markPoints: [
        'Validation makes sure data is sensible / reasonable / within acceptable boundaries.',
        'e.g. a range check: the age must be between 16 and 99 (or a length check on the password).',
        'Verification checks the data is consistent with what the user intended.',
        'e.g. double entry: the password is entered twice and the two entries compared.'
      ],
      technique: 'Four separate points: purpose and method for each.'
    },
    {
      id: 'u3t3-342-e1', spec: '3.4.2', lesson: 2, marks: 4,
      question: 'Describe the characteristics of an insertion sort, and show the list <code>[8, 4, 6, 2]</code> after each item is inserted.',
      markPoints: [
        'One item at a time is taken from the unsorted portion and compared with the items in the sorted portion.',
        'Bigger items are copied up one place and the item is inserted in its correct position.',
        'After inserting 4: [4, 8, 6, 2]; after inserting 6: [4, 6, 8, 2].',
        'After inserting 2: [2, 4, 6, 8].'
      ]
    },
    {
      id: 'u3t3-342-e2', spec: '3.4.2', lesson: 3, marks: 4,
      question: 'Quicksort is called on <code>[30, 70, 20, 50, 10, 60, 40]</code>, indexes 0 to 6. Show how the first partition works and state the next recursive calls.',
      markPoints: [
        'Pivot = myArray[3] = 50.',
        'tmpLow stops at 70 (index 1) and tmpHi at 40 (index 6): swap → [30, 40, 20, 50, 10, 60, 70].',
        'tmpLow stops at 50 (index 3) and tmpHi at 10 (index 4): swap → [30, 40, 20, 10, 50, 60, 70]; the pointers then cross.',
        'Recursive calls: QuickSort(myArray, 0, 3) and QuickSort(myArray, 4, 6).'
      ]
    },
    {
      id: 'u3t3-341-e1', spec: '3.4.1', lesson: 3, marks: 4,
      question: 'Explain why programmers need a variety of sorting algorithms, both recursive and non-recursive.',
      markPoints: [
        'No single sort is best for every situation.',
        'Size of data: bubble and insertion sort are fine for small lists, quicksort is usually much faster for large data.',
        'Memory: non-recursive sorts work in place with little extra memory; recursive quicksort adds a stack frame per call and risks stack overflow.',
        'Order / simplicity: insertion sort is efficient on nearly sorted data; non-recursive sorts are easier to write, trace and debug.'
      ]
    },
    {
      id: 'u3t3-343-e1', spec: '3.4.3', lesson: 7, marks: 4,
      question: 'Explain how the number of comparisons, exchanges and passes, and the storage space needed, affect the efficiency of a sorting algorithm.',
      markPoints: [
        'Comparisons: each comparison takes time, so more comparisons means a slower sort.',
        'Exchanges: each swap takes several assignments, so fewer exchanges is faster (especially with large records).',
        'Passes: more passes usually means more comparisons; a bubble sort can stop early if a pass makes no exchanges.',
        'Storage: the extra memory needed – in-place sorts need one extra variable; recursive quicksort also uses the call stack.'
      ]
    },
    {
      id: 'u3t3-344-e1', spec: '3.4.4', lesson: 7, marks: 4,
      question: 'Using Big O notation, compare the time and space efficiency of bubble sort and quicksort.',
      markPoints: [
        'Bubble sort: time O(n²) – nested loops (up to n − 1 passes of up to n − 1 comparisons).',
        'Bubble sort: space O(1) – sorts in place with one temp variable.',
        'Quicksort: time O(n log n) on average (O(n²) worst case, e.g. with poor pivots).',
        'Quicksort: space O(log n) – the call stack grows with the depth of recursion; so quicksort is faster for large data but uses more memory.'
      ]
    },
    {
      id: 'u3t3-351-e1', spec: '3.5.1', lesson: 5, marks: 4,
      question: 'An undirected graph has edges P–Q 4, P–R 2, Q–R 1, Q–S 5, R–S 8, R–T 10 and S–T 2. Use Dijkstra’s algorithm to find the shortest path from P to T and its cost.',
      markPoints: [
        'Visit P (0): Q = 4, R = 2. Visit R (2): Q updated to 3 (previous R), S = 10, T = 12.',
        'Visit Q (3): S updated to 8 (previous Q). Visit S (8): T updated to 10 (previous S).',
        'Backtrack: T ← S ← Q ← R ← P.',
        'Shortest path P → R → Q → S → T, cost 10.'
      ],
      technique: 'Always pick the unvisited node with the lowest cost; only update a neighbour if the new cost is lower.'
    },
    {
      id: 'u3t3-351-e2', spec: '3.5.1', lesson: 5, marks: 3,
      question: 'Show how the edges P–Q (4), P–R (2) and Q–R (1) can be stored in a two-dimensional array, and explain why the adjacency matrix of an undirected graph is symmetrical.',
      markPoints: [
        'An edge table with one row per edge, e.g. [P, 4, Q], [P, 2, R], [Q, 1, R] (or an adjacency matrix with these weights).',
        'Each row/column pair holds the weight of the edge between those nodes.',
        'The graph is undirected, so each edge can be travelled both ways and appears in both row X column Y and row Y column X.'
      ]
    },
    {
      id: 'u3t3-352-e1', spec: '3.5.2', lesson: 7, marks: 5,
      question: 'Evaluate the efficiency of an iterative binary search and, using Big O notation, determine the growth rate of its time performance. State its space complexity.',
      markPoints: [
        'Each iteration of the loop halves the number of elements, until one is left.',
        'For n values this takes log₂ n steps.',
        'With a fixed number of instructions in the loop (e.g. 2), the total is about 2 log₂ n.',
        'log₂ n dominates, so the time performance is O(log n).',
        'Space: O(1) – only first, last and midpoint are needed (a recursive version is O(log n)).'
      ]
    },
    {
      id: 'u3t3-353-e1', spec: '3.5.3', lesson: 4, marks: 4,
      question: 'Trace a binary search for 20 in <code>[3, 9, 14, 21, 26, 38, 45, 52, 67, 71, 90]</code> (indexes 0 to 10) and explain how the algorithm knows 20 is not in the list.',
      markPoints: [
        'midpoint = (0 + 10) DIV 2 = 5: 38 > 20, so last = 4.',
        'midpoint = (0 + 4) DIV 2 = 2: 14 &lt; 20, so first = 3.',
        'midpoint = (3 + 4) DIV 2 = 3: 21 > 20, so last = 2.',
        'Now first (3) > last (2), so the range is empty, the loop ends and “Item not found” is output.'
      ]
    },
    {
      id: 'u3t3-354-e1', spec: '3.5.4', lesson: 4, marks: 8,
      question: 'Write an algorithm, using pseudo-code, to carry out a binary search for a value in a sorted array of integers and output its position. You may assume the value is in the array.',
      markPoints: [
        'Declares and initialises the variables (first = 0, last = len − 1, found = FALSE).',
        'Uses an outer loop.',
        'Correct loop condition, e.g. while found = FALSE (and/or first &lt;= last).',
        'Uses DIV or INT so the midpoint is a whole number.',
        'Correct midpoint calculation: (first + last) DIV 2.',
        'Sets first = midpoint + 1 when the value is bigger.',
        'Sets last = midpoint − 1 when the value is smaller.',
        'Outputs the position when found.'
      ],
      technique: 'One mark per point – build it in stages and indent each block.'
    },
    {
      id: 'u3t3-361-e1', spec: '3.6.1', lesson: 7, marks: 4,
      question: 'Draw a truth table to prove that <code>A NAND B = NOT A OR NOT B</code>.',
      markPoints: [
        'All four input rows: 00, 01, 10, 11.',
        'A NAND B column: 1, 1, 1, 0.',
        'NOT A, NOT B and NOT A OR NOT B columns: 1, 1, 1, 0.',
        'The two final columns match in every row, so the expressions are equal.'
      ],
      technique: 'Extra working columns are fine – compare the two final columns row by row.'
    },
    {
      id: 'u3t3-371-e1', spec: '3.7.1', lesson: 8, marks: 6,
      question: 'A library stores book titles in a binary search tree. Describe pre-order and in-order traversal, and give an example of why the library would use each.',
      markPoints: [
        'Pre-order: visit the root first…',
        '…then traverse the left subtree, then the right subtree.',
        'Use: to make a copy / backup of the tree in the same shape.',
        'In-order: traverse the left subtree, then visit the root…',
        '…then traverse the right subtree.',
        'Use: to list the titles in alphabetical (ascending) order, or to search.'
      ],
      technique: 'Describe the order in two parts, then give a use in the context of the question.'
    },
    {
      id: 'u3t3-381-e1', spec: '3.8.1', lesson: 8, marks: 6,
      question: 'Describe data compression and explain how lossy and lossless compression algorithms are used, with examples.',
      markPoints: [
        'Compression reduces the number of bits / memory a file uses.',
        'This saves storage space and makes files quicker to transfer / stream.',
        'It is measured by compression ratio / percentage saving.',
        'Lossy permanently removes data the eye or ear will not notice, e.g. JPEG, MP3.',
        'Lossless keeps every bit so the original can be re-created exactly, e.g. ZIP, PNG, RLE.',
        'Lossless is needed for text, numbers and program files; lossy suits images, sound and video.'
      ]
    },
    {
      id: 'u3t3-381-e2', spec: '3.8.1', lesson: 9, marks: 5,
      question: 'Explain how Huffman encoding reduces the size of a text file.',
      markPoints: [
        'It is a lossless method.',
        'The frequency of each character is counted.',
        'A tree is built by repeatedly joining the two least frequent items.',
        'Frequent characters get short codes, rare characters get longer codes; no code is the start of another.',
        'The tree / code table is stored with the file so it can be decoded.'
      ]
    },
    {
      id: 'u3t3-382-e1', spec: '3.8.2', lesson: 9, marks: 4,
      question: 'A 40 MB audio file is compressed to 8 MB with a lossy algorithm, and a 20 MB document to 10 MB with a lossless one. Compare the efficiency of the two algorithms.',
      markPoints: [
        'Audio: ratio 40 : 8 = 5 : 1, saving (40 − 8) ÷ 40 × 100 = 80%.',
        'Document: ratio 20 : 10 = 2 : 1, saving 50%.',
        'The lossy algorithm compresses more because it permanently removes data the ear will not notice.',
        'The lossless one must keep every bit of the document; compression / decompression time should also be compared for the job.'
      ]
    },
    {
      id: 'u3t3-391-e1', spec: '3.9.1', lesson: 10, marks: 4,
      question: 'A program accepts the number of tickets ordered, a whole number from 1 to 10. Give test data for a test plan, with the type of each and the expected result.',
      markPoints: [
        'Normal: e.g. 5 – accepted.',
        'Boundary: 1 and 10 – accepted.',
        'Boundary (just outside): 0 and 11 – rejected.',
        'Invalid: e.g. "two" or 2.5 – rejected with an error message.'
      ],
      technique: 'Test both sides of each boundary and write the expected result for each.'
    },
    {
      id: 'u3t3-392-e1', spec: '3.9.2', lesson: 10, marks: 4,
      question: 'This algorithm should output the smallest number in a list. Dry run it with <code>[5, 8, 3]</code>, identify the type of error and correct it.',
      code: 'set min = 0\nfor each number in list\n    if number < min then\n        set min = number\n    end if\nnext number\noutput min',
      markPoints: [
        'Trace: 5 &lt; 0? No; 8 &lt; 0? No; 3 &lt; 0? No – min stays 0.',
        'Output 0, but the expected result is 3.',
        'This is a logical error: the program runs but gives the wrong result.',
        'Fix: set min = list[0] (start at the first item).'
      ]
    },
    {
      id: 'u3t3-393-e1', spec: '3.9.3', lesson: 10, marks: 3,
      question: 'Using suitable test data, explain the purpose of this algorithm.',
      code: 'input n\nset count = 0\nwhile n > 0\n    set n = n DIV 10\n    set count = count + 1\nend while\noutput count',
      markPoints: [
        'Test data and outputs, e.g. 4721 → 4, 56 → 2.',
        'Each DIV 10 removes the last digit, and count goes up by 1 each time.',
        'Purpose: it outputs the number of digits in a whole number.'
      ],
      technique: 'Say what it does to the input to produce the output, not how each line works.'
    },
    {
      id: 'u3t3-3101-e1', spec: '3.10.1', lesson: 6, marks: 4,
      question: 'Evaluate the efficiency of this algorithm and, using Big O notation, determine the growth rate for its time performance.',
      code: 'for i = 0 to n - 1\n    for j = 0 to n - 1\n        set copyGrid[i,j] = grid[i,j]\n    next j\nnext i',
      markPoints: [
        'The i loop executes n times.',
        'The j loop executes n × n = n² times.',
        'Total: n + n².',
        'As n gets very big n² dominates, so the growth rate is O(n²).'
      ],
      technique: 'Each step is a mark – the final O(…) on its own is only worth 1.'
    },
    {
      id: 'u3t3-3101-e2', spec: '3.10.1', lesson: 6, marks: 3,
      question: 'Sketch a graph to show the time performance of an O(n) algorithm and an O(n²) algorithm, and say which is more efficient for large inputs.',
      markPoints: [
        'Vertical axis labelled “Time to complete”, horizontal axis “Size of data”.',
        'O(n) drawn as a straight line and O(n²) as a curve getting steeper, each labelled.',
        'O(n) is more efficient for large inputs.'
      ]
    }
  ],

  /* ================================================================= TRACING */
  traces: [
    {
      id: 'u3t3-321-t1', spec: '3.2.1', lesson: 1,
      title: 'Recursion: SumTo(4)',
      intro: '<p>Trace the calls made by <code>SumTo(4)</code>. For each call write what it waits on (e.g. 4 + SumTo(3), or “base case”) and the value it returns.</p>',
      code: 'Declare SumTo(n)\n    if n <= 0\n        return 0\n    else\n        return n + call SumTo(n - 1)\n    end if\nEnd Subroutine',
      columns: ['Call', 'Waits on', 'Returns'],
      rows: [
        ['SumTo(4)', '4 + SumTo(3)', '10'],
        ['SumTo(3)', '3 + SumTo(2)', '6'],
        ['SumTo(2)', '2 + SumTo(1)', '3'],
        ['SumTo(1)', '1 + SumTo(0)', '1'],
        ['SumTo(0)', 'base case', '0']
      ],
      given: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0]],
      explanation: 'Five calls are pushed onto the call stack. SumTo(0) is the base case and returns 0; then each waiting call returns in LIFO order: 1, 3, 6 and finally 10.'
    },
    {
      id: 'u3t3-342-t1', spec: '3.4.2', lesson: 2,
      title: 'Bubble sort: first pass of [6, 2, 9, 3, 5]',
      intro: '<p>Trace the first pass. For each value of j, compare <code>myArray[j]</code> with <code>myArray[j + 1]</code>, say whether they swap (Yes/No), and write the list afterwards with commas.</p>',
      code: 'while j < len(myArray) - 1 - i\n    if myArray[j] > myArray[j + 1]\n        swap them using temp\n    end if\n    set j = j + 1\nend while',
      columns: ['j', 'Compare', 'Swap?', 'List after'],
      rows: [
        ['0', '6 > 2', 'Yes', '2, 6, 9, 3, 5'],
        ['1', '6 > 9', 'No', '2, 6, 9, 3, 5'],
        ['2', '9 > 3', 'Yes', '2, 6, 3, 9, 5'],
        ['3', '9 > 5', 'Yes', '2, 6, 3, 5, 9']
      ],
      given: [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [2, 1], [3, 0], [3, 1]],
      explanation: 'After one pass the largest value, 9, has bubbled to its final place at the end. Three swaps were made in four comparisons.'
    },
    {
      id: 'u3t3-342-t2', spec: '3.4.2', lesson: 3,
      title: 'Quicksort: partitioning [30, 70, 20, 50, 10, 60, 40]',
      intro: '<p>QuickSort(myArray, 0, 6). The pivot is myArray[3] = 50. For each scan, give the index where tmpLow stops, the index where tmpHi stops, whether they swap, and the list afterwards.</p>',
      code: 'tmpLow moves right while myArray[tmpLow] < pivot\ntmpHi moves left while pivot < myArray[tmpHi]\nif tmpLow <= tmpHi: swap, then tmpLow + 1 and tmpHi - 1',
      columns: ['Scan', 'tmpLow stops at', 'tmpHi stops at', 'Swap?', 'List after'],
      rows: [
        ['1', '1', '6', 'Yes', '30, 40, 20, 50, 10, 60, 70'],
        ['2', '3', '4', 'Yes', '30, 40, 20, 10, 50, 60, 70']
      ],
      given: [[0, 0], [1, 0]],
      explanation: 'Scan 1: 30 &lt; 50 so tmpLow moves on and stops at 70 (index 1); tmpHi stops straight away at 40 (index 6). Swap. Scan 2: tmpLow stops at 50 (index 3); tmpHi passes 60 and stops at 10 (index 4). Swap. Now tmpLow = 4 and tmpHi = 3, so the pointers have crossed. Next calls: QuickSort(0, 3) and QuickSort(4, 6).'
    },
    {
      id: 'u3t3-353-t1', spec: '3.5.3', lesson: 4,
      title: 'Binary search for 20',
      intro: '<p>Search <code>[3, 9, 14, 21, 26, 38, 45, 52, 67, 71, 90]</code> (indexes 0 to 10) for 20. Fill in midpoint and items[midpoint] for each step, and the new values of first and last.</p>',
      code: 'set midpoint = (first + last) DIV 2\nif items[midpoint] = searchItem: found\nelse if items[midpoint] < searchItem: first = midpoint + 1\nelse: last = midpoint - 1',
      columns: ['first', 'last', 'midpoint', 'items[midpoint]', 'New first', 'New last'],
      rows: [
        ['0', '10', '5', '38', '0', '4'],
        ['0', '4', '2', '14', '3', '4'],
        ['3', '4', '3', '21', '3', '2']
      ],
      given: [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [2, 1]],
      explanation: '38 > 20 so last = 4; 14 &lt; 20 so first = 3; 21 > 20 so last = 2. Now first (3) > last (2): the range is empty, so the loop ends and 20 is not found – after only 3 comparisons.'
    },
    {
      id: 'u3t3-351-t1', spec: '3.5.1', lesson: 5,
      title: 'Dijkstra’s algorithm from P',
      intro: '<p>Edges: P–Q 4, P–R 2, Q–R 1, Q–S 5, R–S 8, R–T 10, S–T 2. Each row shows the current node; fill in the cost recorded for Q, R, S and T after its neighbours are updated. The first row is done for you (∞ = not reached yet).</p>',
      code: 'current = the unvisited node with the lowest cost\nfor each unvisited neighbour:\n    newCost = cost[current] + weight\n    if newCost < cost[neighbour]: update cost and previous\nmove current to visited',
      columns: ['Current node', 'Q', 'R', 'S', 'T'],
      rows: [
        ['P', '4', '2', '∞', '∞'],
        ['R', '3', '2', '10', '12'],
        ['Q', '3', '2', '8', '12'],
        ['S', '3', '2', '8', '10'],
        ['T', '3', '2', '8', '10']
      ],
      given: [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [1, 0], [2, 0], [3, 0], [4, 0]],
      explanation: 'From R (2): Q = 2 + 1 = 3 beats 4, S = 10, T = 12. From Q (3): S = 3 + 5 = 8 beats 10. From S (8): T = 8 + 2 = 10 beats 12. Backtracking gives P → R → Q → S → T, cost 10.'
    },
    {
      id: 'u3t3-361-t1', spec: '3.6.1', lesson: 7,
      title: 'Proof: A NAND B = NOT A OR NOT B',
      intro: '<p>Complete the truth table, one column at a time, then compare the two final columns. Use 0 and 1.</p>',
      code: 'A NAND B = NOT A OR NOT B',
      columns: ['A', 'B', 'A AND B', 'A NAND B', 'NOT A', 'NOT B', 'NOT A OR NOT B'],
      rows: [
        ['0', '0', '0', '1', '1', '1', '1'],
        ['0', '1', '0', '1', '1', '0', '1'],
        ['1', '0', '0', '1', '0', '1', '1'],
        ['1', '1', '1', '0', '0', '0', '0']
      ],
      given: [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [2, 1], [3, 0], [3, 1]],
      explanation: 'The A NAND B and NOT A OR NOT B columns are 1, 1, 1, 0 in both cases – they match in every row, so the expressions are equal.'
    },
    {
      id: 'u3t3-371-t1', spec: '3.7.1', lesson: 8,
      title: 'Traversals of a binary search tree',
      intro: '<p>The tree is built by inserting M, F, S, B, H, P, W, D in that order (earlier letters go left, later letters go right). Write each traversal as a string of letters.</p>',
      code: 'Pre-order:  root, left, right\nIn-order:   left, root, right\nPost-order: left, right, root',
      columns: ['Traversal', 'Order of nodes'],
      rows: [
        ['Pre-order', 'MFBDHSPW'],
        ['In-order', 'BDFHMPSW'],
        ['Post-order', 'DBHFPWSM']
      ],
      given: [[0, 0], [1, 0], [2, 0]],
      explanation: 'M is the root; F (left) has children B and H, and D is the right child of B; S (right) has children P and W. In-order gives ascending order; post-order puts the root last.'
    },
    {
      id: 'u3t3-381-t1', spec: '3.8.1', lesson: 9,
      title: 'Huffman: how many bits for “banana”?',
      intro: '<p>A Huffman tree for “banana” gives a = 0, n = 10 and b = 11. Fill in the frequency, the code length and the bits used by each character.</p>',
      code: 'bits for a character = frequency × code length\ntotal = sum of the bits',
      columns: ['Character', 'Frequency', 'Code length', 'Bits'],
      rows: [
        ['a', '3', '1', '3'],
        ['n', '2', '2', '4'],
        ['b', '1', '2', '2']
      ],
      given: [[0, 0], [1, 0], [2, 0]],
      explanation: 'Total = 3 + 4 + 2 = 9 bits, compared with 6 × 8 = 48 bits in 8-bit ASCII. The most frequent character, a, has the shortest code.'
    },
    {
      id: 'u3t3-393-t1', spec: '3.9.3', lesson: 10,
      title: 'Dry run: what does it do to 4721?',
      intro: '<p>Dry run the algorithm with n = 4721. Write a new row each time round the loop, then work out its purpose.</p>',
      code: 'input n\nset count = 0\nwhile n > 0\n    set n = n DIV 10\n    set count = count + 1\nend while\noutput count',
      columns: ['n', 'n > 0?', 'count'],
      rows: [
        ['4721', 'Yes', '1'],
        ['472', 'Yes', '2'],
        ['47', 'Yes', '3'],
        ['4', 'Yes', '4'],
        ['0', 'No', '4']
      ],
      given: [[0, 0]],
      explanation: 'Each row shows n at the start of the loop and count after it. The loop runs 4 times and outputs 4: the algorithm counts the digits in a whole number.'
    }
  ]
});
