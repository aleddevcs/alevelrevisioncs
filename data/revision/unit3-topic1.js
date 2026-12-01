/*
 * Revision: Unit 3, Topic 1 – Data structures.
 * Written only from the Topic 1 lesson resources (resources/unit3/topic1), Lessons 1–3: the slides,
 * the Lesson 2 notes and the Lesson 2 quiz. Items are in specification order; every item has
 * `spec` and `lesson`. Exam-style questions are original practice questions with new data.
 */
RS.content.registerTopic({
  id: 'u3-t1',
  unit: 3,
  topic: 1,
  title: 'Data structures',
  icon: 'tree',
  colour: 'violet',
  summary: 'Arrays in one, two and three dimensions and how to manipulate them; stacks and queues with pointers; hash tables and collisions; linked lists; binary trees, traversal, balance and deletion.',
  keywords: ['data structure', 'array', 'element', 'index', 'zero-based', 'identifier', '1D', '2D', '3D', 'append', 'insert', 'remove', 'pop', 'nested loop', 'stack', 'queue', 'LIFO', 'FIFO', 'push', 'pop', 'peek', 'enqueue', 'dequeue', 'top pointer', 'front pointer', 'rear pointer', 'hash table', 'hashing algorithm', 'MOD', 'key', 'collision', 'linear probing', 'separate chaining', 'linked list', 'node', 'start pointer', 'next pointer', 'null', 'tree', 'root', 'leaf', 'binary search tree', 'pre-order', 'in-order', 'post-order', 'balanced', 'unbalanced', 'deleting a node'],
  specRefs: [
    'Lesson 1 – 1.1.1 arrays up to three dimensions; 1.1.2 manipulating arrays',
    'Lesson 2 – 1.1.3 stacks, queues and hash tables; 1.1.4 linked lists and building binary trees',
    'Lesson 3 – 1.1.4 binary tree traversal, balance and deletion'
  ],

  /* =================================================================== NOTES */
  notes: [
    /* ---------- 1.1.1 ---------- */
    {
      spec: '1.1.1', lesson: 1,
      heading: 'What an array is, and why we use one',
      points: [
        'A <strong>data type</strong> specifies which type of value a variable can hold: integer, real (float), character, Boolean or pointer (a memory address). It decides how much memory is allocated, which values are allowed and which operations make sense.',
        'One variable per value does not scale: 900 students would need 900 identifiers and 900 print statements, and you cannot loop through them.',
        'An <strong>array</strong> is a data structure that holds a number of items (elements) of the same data type under a single identifier, processed efficiently using iteration.'
      ]
    },
    {
      spec: '1.1.1', lesson: 1,
      heading: 'Array vocabulary you must use',
      html: '<table><thead><tr><th scope="col">Term</th><th scope="col">Meaning</th></tr></thead><tbody>' +
        '<tr><td>Identifier</td><td>The single name for the whole array, e.g. <code>words</code></td></tr>' +
        '<tr><td>Element</td><td>One item stored in the array</td></tr>' +
        '<tr><td>Index</td><td>The position number used to find an element</td></tr>' +
        '<tr><td>Zero-based</td><td>Counting starts at 0, so the 7th element has index 6</td></tr>' +
        '<tr><td>Length (size)</td><td>How many elements there are – the last index is length − 1</td></tr>' +
        '<tr><td>Static structure</td><td>In most languages the size is fixed when the array is declared (Python lists are dynamic, but the exam treats them as arrays)</td></tr>' +
        '</tbody></table>'
    },
    {
      spec: '1.1.1', lesson: 1,
      heading: '1D, 2D and 3D arrays',
      html: '<table><thead><tr><th scope="col"></th><th scope="col">Picture</th><th scope="col">Access</th><th scope="col">Example use</th></tr></thead><tbody>' +
        '<tr><td>1D</td><td>A single row (a list)</td><td>One index: <code>a[1]</code></td><td>Test scores; student names</td></tr>' +
        '<tr><td>2D</td><td>A table (rows × columns)</td><td>Two indices: <code>a[1][1]</code></td><td>Player scores per level; a seating plan</td></tr>' +
        '<tr><td>3D</td><td>Layers of tables (layers × rows × columns)</td><td>Three indices: <code>a[1][1][1]</code></td><td>RGB values of each pixel in an image</td></tr>' +
        '</tbody></table>' +
        '<p><strong>Which dimension comes first is your choice</strong> – rows then columns, or columns then rows – but be consistent. Mark schemes accept either order as long as it is clear and used throughout.</p>'
    },
    {
      spec: '1.1.1', lesson: 1,
      heading: 'Reading a 2D array',
      code: 'data = [\n  ["school", "pull", "where"],\n  ["path", "floor", "sugar"]\n]\nprint(data[0][0])   # school\nprint(data[1][2])   # sugar\nprint(len(data))    # 2 – the number of rows',
      points: [
        '<code>data[1][2]</code> → go to row 1, then column 2.',
        'A 2D array is a list of lists, so <code>len(data)</code> counts the rows (the outer elements), not every item.'
      ]
    },
    /* ---------- 1.1.2 ---------- */
    {
      spec: '1.1.2', lesson: 1,
      heading: 'Manipulating a 1D array',
      html: '<table><thead><tr><th scope="col">Operation</th><th scope="col">What it does</th><th scope="col">Python</th></tr></thead><tbody>' +
        '<tr><td>Access</td><td>Read the element at an index</td><td><code>first = fruits[0]</code></td></tr>' +
        '<tr><td>Modify</td><td>Overwrite the element at an index</td><td><code>fruits[0] = "grape"</code></td></tr>' +
        '<tr><td>Append</td><td>Add to the end – a new last index</td><td><code>fruits.append("cherry")</code></td></tr>' +
        '<tr><td>Insert</td><td>Add at an index – later elements shift right</td><td><code>fruits.insert(1, "orange")</code></td></tr>' +
        '<tr><td>Remove</td><td>Delete the first matching <em>value</em></td><td><code>fruits.remove("banana")</code></td></tr>' +
        '<tr><td>Pop</td><td>Delete the element at an <em>index</em> (and return it)</td><td><code>fruits.pop(0)</code></td></tr>' +
        '</tbody></table>' +
        '<p><strong>Trap:</strong> <code>remove()</code> takes a value, <code>pop()</code> takes an index. Both shrink the array and re-number everything after.</p>'
    },
    {
      spec: '1.1.2', lesson: 1,
      heading: 'Manipulating a 2D array: rows are easy, columns need a loop',
      code: 'matrix = [[1, 2], [3, 4]]\nmatrix.append([5, 6])   # add a ROW – one append\nmatrix.pop(1)           # remove a ROW – one pop\nmatrix[0][1] = 8        # modify – two indices\nfor row in matrix:      # add a COLUMN – visit every row\n    row.append(7)\nfor row in matrix:      # remove a COLUMN – visit every row\n    row.pop(1)',
      points: [
        'A row <em>is</em> an inner list, so it is one element of the outer list.',
        'A column is one element from each inner list – there is no single object called “the column”, so you must loop through every row.'
      ]
    },
    {
      spec: '1.1.2', lesson: 1,
      heading: 'Looping through arrays',
      code: 'for fruit in fruits:              # by VALUE\n    print(fruit)\nfor i in range(len(fruits)):      # by INDEX\n    print(i, fruits[i])\nfor i in range(len(matrix)):      # 2D: nested loops\n    for j in range(len(matrix[i])):\n        print(matrix[i][j])',
      points: [
        '<strong>One loop per dimension:</strong> 1D = one loop, 2D = two nested loops, 3D = three nested loops.',
        'Loop by value when you only need each element. Loop by index (<code>range(len(...))</code>) when you need to modify elements in place or know their position.'
      ]
    },
    /* ---------- 1.1.3 ---------- */
    {
      spec: '1.1.3', lesson: 2,
      heading: 'Stacks – LIFO',
      points: [
        'A stack is a linear data structure that follows <strong>Last In First Out (LIFO)</strong> – the last element added is the first one removed.',
        'An array stores the elements; a <strong>top pointer</strong> holds the index of the most recently pushed element.',
        '<strong>Push</strong> adds to the top: <code>top += 1</code>, then <code>stack[top] = item</code>. <strong>Pop</strong> removes and returns the top item: <code>item = stack[top]</code>, then <code>top -= 1</code>. <strong>Peek</strong> returns the top item without removing it.',
        'A top pointer of <strong>−1</strong> means the stack is empty. After three pushes onto an empty zero-indexed stack, top = 2.',
        'Uses: the undo mechanism in word processors and design tools, the browser back button, recursion.'
      ]
    },
    {
      spec: '1.1.3', lesson: 2,
      heading: 'Queues – FIFO',
      points: [
        'A queue is a linear data structure that follows <strong>First In First Out (FIFO)</strong> – the first element added is the first one removed.',
        'An array stores the elements; two pointers, <strong>front</strong> and <strong>rear</strong>, track the beginning and end.',
        '<strong>Enqueue</strong> adds to the rear: <code>rear += 1</code>, then <code>queue[rear] = item</code> – only the rear pointer moves. <strong>Dequeue</strong> removes and returns the front item: <code>item = queue[front]</code>, then <code>front += 1</code>.',
        'If front &gt; rear, the queue is empty. The number of items is rear − front + 1 (front = 2, rear = 5 → 4 items).',
        'Uses: print queues, order processing, keyboard buffers.'
      ]
    },
    {
      spec: '1.1.3', lesson: 2,
      heading: 'Hash tables',
      points: [
        'A hash table stores data using a <strong>key/index</strong> and a <strong>value</strong>.',
        'A <strong>hashing algorithm</strong> generates the key that identifies where data is stored. The MOD operation is commonly used, e.g. index = key MOD 10.',
        'Data is retrieved using the key to return the value – this is <strong>direct access</strong>, so there is no need to search sequentially.',
        'A <strong>collision</strong> happens when the hashing algorithm generates a key that is already in use.'
      ]
    },
    {
      spec: '1.1.3', lesson: 2,
      heading: 'Resolving collisions',
      html: '<table><thead><tr><th scope="col">Method</th><th scope="col">How it works</th><th scope="col">Drawback</th></tr></thead><tbody>' +
        '<tr><td>Linear probing</td><td>Store the data in the next available location and assign it a new key.</td><td>Simple, but can cause clustering.</td></tr>' +
        '<tr><td>Separate chaining</td><td>Each slot holds a dynamic data structure (a linked list) of all values sharing that key.</td><td>Slows retrieval, as both the hash table and the linked list must be searched.</td></tr>' +
        '</tbody></table>' +
        '<p><strong>Worked example</strong> (index = key MOD 10): Bob (12) → 2; Charlie (22) → 2, collision; David (32) → 2, collision. Linear probing: Charlie → 3, David → 4. Separate chaining: index 2 → Bob → Charlie → David → null.</p>'
    },
    {
      spec: '1.1.3', lesson: 2,
      heading: 'Welsh terms: stacks, queues and hash tables',
      points: [
        'data structure – strwythur data; stack – pentwr; queue – ciw',
        'hash table – tabl stwnsh; hashing – stwnsio; hashing algorithm – algorithm stwnsio',
        'key – allwedd; value – gwerth; collision – gwrthdrawiad',
        'linear probing – archwilio llinol; chaining – cadwyno'
      ]
    },
    /* ---------- 1.1.4 ---------- */
    {
      spec: '1.1.4', lesson: 2,
      heading: 'Linked lists',
      points: [
        'A linked list is a <strong>dynamic</strong> data structure – its size can change during execution, unlike a fixed-size array.',
        'It is made of <strong>nodes</strong>; each node holds data and a pointer to the next node. A <strong>start pointer</strong> holds the first node; the last node points to null (∅).',
        '<strong>Insert</strong> in order by updating the pointers of the adjacent nodes – no shifting needed. Insert E into A → C → G → L: C now points to E, and E points to G.',
        '<strong>Delete</strong> by changing the previous node’s pointer to skip the deleted node: deleting C means A points straight to the node after C.',
        'Advantages: dynamic size, memory efficient (no pre-allocation), efficient insertions and deletions. Disadvantages: sequential access only (no direct access); reverse traversal is difficult in a singly linked list.'
      ]
    },
    {
      spec: '1.1.4', lesson: 2,
      heading: 'Storing a linked list in a 2D array',
      html: '<table><thead><tr><th scope="col">Index</th><th scope="col">Data</th><th scope="col">Next pointer</th></tr></thead><tbody>' +
        '<tr><td>0</td><td>L</td><td>−1</td></tr>' +
        '<tr><td>1</td><td>A</td><td>3</td></tr>' +
        '<tr><td>2</td><td>—</td><td>free</td></tr>' +
        '<tr><td>3</td><td>C</td><td>4</td></tr>' +
        '<tr><td>4</td><td>G</td><td>0</td></tr>' +
        '</tbody></table>' +
        '<p>Start pointer = 1. Follow the chain: 1 (A) → 3 (C) → 4 (G) → 0 (L) → −1 (end). The Next pointer holds the <em>index</em> of the next node, not its data; null is shown as −1 or ∅.</p>' +
        '<p><strong>The array order and the list order are different things</strong> – always follow the pointers, not the row order. To insert or delete, only the Next pointer values change; the data never moves. A deleted row becomes a free slot, ready to be reused.</p>'
    },
    {
      spec: '1.1.4', lesson: 2,
      heading: 'Trees and binary trees',
      points: [
        'Tree terms: <strong>root</strong> (the top node), <strong>parent</strong> and <strong>child</strong> nodes, <strong>leaf</strong> (a node with no children), <strong>branch</strong>, nodes and edges.',
        'In a binary tree, each node record holds the <strong>data</strong>, a <strong>left child pointer</strong> and a <strong>right child pointer</strong>. A separate pointer points to the root node.',
        'When the tree is stored in an array, index pointers are used instead of memory addresses: each row has Index, Data, Left and Right, with Null where there is no child.'
      ]
    },
    {
      spec: '1.1.4', lesson: 2,
      heading: 'Building a binary search tree',
      points: [
        '<strong>Insertion rule:</strong> start at the root. If the new value is equal to or less than the current node, go left; if it is greater, go right. Repeat until you reach an empty position.',
        'Example: inserting F, B, G, A, D gives F at the root, B left of F, G right of F, A left of B and D right of B.',
        'Welsh terms: linked list – rhestr gysylltiedig; node – nôd; pointer – pwyntydd; start pointer – pwyntydd cychwyn; insert – mewnosod; delete – dileu; tree – coeden; root – gwraidd; parent node – nôd rhiant; child node – nôd plentyn; leaf – deilen; branch – cangen.'
      ]
    },
    {
      spec: '1.1.4', lesson: 3,
      heading: 'Tree traversal – the three orders',
      html: '<table><thead><tr><th scope="col">Order</th><th scope="col">Letters</th><th scope="col">Visit</th><th scope="col">Use</th></tr></thead><tbody>' +
        '<tr><td>Pre-order</td><td>V L R</td><td>Root first, then left subtree, then right</td><td>Creating a copy of the tree</td></tr>' +
        '<tr><td>In-order</td><td>L V R</td><td>Left subtree, then root, then right subtree</td><td>Retrieving data in sorted order</td></tr>' +
        '<tr><td>Post-order</td><td>L R V</td><td>Left subtree, then right subtree, then root</td><td>Deleting the entire tree</td></tr>' +
        '</tbody></table>' +
        '<p>Tree F(B(A, D(C, E)), G(–, I(H, L))): in-order A, B, C, D, E, F, G, H, I, L (sorted); pre-order F, B, A, D, C, E, G, I, H, L (root first); post-order A, C, E, D, B, H, L, I, G, F (root last).</p>'
    },
    {
      spec: '1.1.4', lesson: 3,
      heading: 'The cross-off technique',
      points: [
        'Write the order’s letters above every node (e.g. V L R for pre-order).',
        'Start at the root. Work through its letters: V – cross it off and write the node into your answer; L – move to the left child and repeat; R – move to the right child and repeat.',
        'A leaf has no children, so its L and R are crossed off automatically – step back up to the parent.',
        'When every letter at the root is crossed off, you have finished. The same method works for in-order (L V R) and post-order (L R V) – only the letter order changes.'
      ]
    },
    {
      spec: '1.1.4', lesson: 3,
      heading: 'Balanced and unbalanced trees',
      points: [
        'A tree is <strong>balanced</strong> when its subtrees have roughly equal height. Balance keeps searching, inserting and deleting efficient – about log₂(n) comparisons (height 3 for 7 nodes).',
        'An <strong>unbalanced</strong> tree (e.g. A, B, C, D, E inserted in order – height 5 for 5 nodes) behaves like a linked list; the worst case is O(n).',
        'Why it matters: an unbalanced tree loses the benefit of using a tree – searching degrades towards the speed of a linked list.'
      ]
    },
    {
      spec: '1.1.4', lesson: 3,
      heading: 'Deleting a node – three cases',
      points: [
        '<strong>Leaf node</strong> (no children): simply remove it – the parent’s pointer to it is set to null.',
        '<strong>One child:</strong> the parent’s pointer is updated to point directly at the deleted node’s child, skipping it.',
        '<strong>Two children:</strong> replace the node’s value with its in-order successor, then delete that successor node instead (it will have at most one child).',
        'Exam tip: you are more likely to be asked which case applies than to redraw the whole tree – know the three names and what each one does.'
      ]
    }
  ],

  /* ===================================================== MISCONCEPTIONS (from the lessons) */
  misconceptions: [
    { spec: '1.1.1', lesson: 1, wrong: 'The 7th element of an array has index 7.', right: 'Arrays are zero-based, so the 7th element has index 6 and the last index is length − 1.' },
    { spec: '1.1.2', lesson: 1, wrong: '<code>remove()</code> and <code>pop()</code> both take an index.', right: '<code>remove()</code> takes a value; <code>pop()</code> takes an index (and returns the element).' },
    { spec: '1.1.2', lesson: 1, wrong: '<code>len()</code> of a 2D array gives the total number of items.', right: 'It gives the number of rows (outer elements). A 3 × 7 array has length 3, not 21.' },
    { spec: '1.1.3', lesson: 2, wrong: 'Enqueuing moves the front pointer.', right: 'Enqueue moves only the rear pointer; dequeue moves the front pointer.' },
    { spec: '1.1.4', lesson: 2, wrong: 'To read a linked list stored in an array, read the rows from top to bottom.', right: 'The array order and the list order are different – start at the start pointer and follow the Next pointers.' }
  ],

  /* ===================================================== EXAM TECHNIQUE (from the lessons) */
  examTips: [
    { spec: '1.1.1', lesson: 1, text: 'Decide which dimension comes first (row or column) and state it – either order is accepted if you are consistent and clear.' },
    { spec: '1.1.3', lesson: 2, text: 'For stack vs queue, refer to the order data is added and removed: LIFO/FIFO, push/pop vs enqueue/dequeue, and the pointers each uses.' },
    { spec: '1.1.3', lesson: 2, text: 'For a collision question, say a collision has occurred, name the method (linear probing or separate chaining), then apply it to the data.' },
    { spec: '1.1.4', lesson: 2, text: 'When you redraw a linked list, show both the new node in the right place and every pointer that changes.' },
    { spec: '1.1.4', lesson: 3, text: 'For a traversal question, give the order and a use for that traversal – each is usually a separate mark.' }
  ],

  /* ============================================================== FLASHCARDS */
  flashcards: [
    /* 1.1.1 */
    { id: 'u3t1-111-fc1', spec: '1.1.1', lesson: 1, front: 'What is an array?', back: 'A data structure that holds a number of elements of the same data type under a single identifier, processed efficiently using iteration.' },
    { id: 'u3t1-111-fc2', spec: '1.1.1', lesson: 1, front: 'Identifier, element and index?', back: 'Identifier: the name of the whole array. Element: one item in it. Index: the position number used to find an element.' },
    { id: 'u3t1-111-fc3', spec: '1.1.1', lesson: 1, front: 'What does “zero-based” mean?', back: 'Counting starts at 0, so the 7th element has index 6 and the last index is length − 1.' },
    { id: 'u3t1-111-fc4', spec: '1.1.1', lesson: 1, front: 'How many indices to access an element in a 1D, 2D and 3D array?', back: '1D: one (a[1]). 2D: two (a[row][column]). 3D: three (a[layer][row][column]).' },
    { id: 'u3t1-111-fc5', spec: '1.1.1', lesson: 1, front: 'An example use of a 1D, a 2D and a 3D array?', back: '1D: test scores. 2D: a seating plan or player scores per level. 3D: RGB values of each pixel in an image.' },
    { id: 'u3t1-111-fc6', spec: '1.1.1', lesson: 1, front: 'Why is an array called a static structure?', back: 'In most languages its size is fixed when it is declared.' },
    /* 1.1.2 */
    { id: 'u3t1-112-fc1', spec: '1.1.2', lesson: 1, front: 'Append vs insert?', back: 'Append adds to the end (a new last index). Insert adds at a given index, and later elements shift right.' },
    { id: 'u3t1-112-fc2', spec: '1.1.2', lesson: 1, front: 'Remove vs pop?', back: 'remove() deletes the first matching value. pop() deletes the element at an index and returns it.' },
    { id: 'u3t1-112-fc3', spec: '1.1.2', lesson: 1, front: 'Why does adding a column to a 2D array need a loop?', back: 'A column is one element from each inner list, so you must visit every row. A row is one element of the outer list.' },
    { id: 'u3t1-112-fc4', spec: '1.1.2', lesson: 1, front: 'Loop by value or by index?', back: 'By value when you only need each element; by index when you need to modify in place or know the position. One loop per dimension.' },
    /* 1.1.3 */
    { id: 'u3t1-113-fc1', spec: '1.1.3', lesson: 2, front: 'Stack: principle, operations and pointer?', back: 'LIFO. Push adds to the top; pop removes the top; peek looks without removing. A top pointer tracks the top element.' },
    { id: 'u3t1-113-fc2', spec: '1.1.3', lesson: 2, front: 'Queue: principle, operations and pointers?', back: 'FIFO. Enqueue adds at the rear; dequeue removes from the front. Front and rear pointers track the ends.' },
    { id: 'u3t1-113-fc3', spec: '1.1.3', lesson: 2, front: 'What does top = −1 tell you?', back: 'The stack is empty.' },
    { id: 'u3t1-113-fc4', spec: '1.1.3', lesson: 2, front: 'Uses of stacks and queues?', back: 'Stacks: undo, browser back button, recursion. Queues: print queue, order processing, keyboard buffer.' },
    { id: 'u3t1-113-fc5', spec: '1.1.3', lesson: 2, front: 'How does a hash table store and find data?', back: 'A hashing algorithm (often using MOD) turns the key into the index where the value is stored; the same key gives direct access to it.' },
    { id: 'u3t1-113-fc6', spec: '1.1.3', lesson: 2, front: 'What is a collision?', back: 'When the hashing algorithm generates a key (index) that is already in use.' },
    { id: 'u3t1-113-fc7', spec: '1.1.3', lesson: 2, front: 'Linear probing vs separate chaining?', back: 'Linear probing: store in the next available location (can cause clustering). Separate chaining: a linked list at that slot holds all values sharing the key (slower retrieval).' },
    { id: 'u3t1-113-fc8', spec: '1.1.3', lesson: 2, front: 'Hash table, collision and linear probing in Welsh?', back: 'Tabl stwnsh, gwrthdrawiad, archwilio llinol.' },
    /* 1.1.4 */
    { id: 'u3t1-114-fc1', spec: '1.1.4', lesson: 2, front: 'What is a node in a linked list?', back: 'An item holding data and a pointer to the next node. The last node points to null.' },
    { id: 'u3t1-114-fc2', spec: '1.1.4', lesson: 2, front: 'Advantages and disadvantages of a linked list?', back: 'Advantages: dynamic size, memory efficient, easy insertion and deletion (just update pointers). Disadvantages: sequential access only; reverse traversal is difficult.' },
    { id: 'u3t1-114-fc3', spec: '1.1.4', lesson: 2, front: 'Linked list in a 2D array: what are the columns?', back: 'Index, Data and Next pointer (the index of the next node). A start pointer holds the first node’s index; −1 marks the end.' },
    { id: 'u3t1-114-fc4', spec: '1.1.4', lesson: 2, front: 'What does a binary tree node record hold?', back: 'The data, a left child pointer and a right child pointer. A separate pointer points to the root.' },
    { id: 'u3t1-114-fc5', spec: '1.1.4', lesson: 2, front: 'Binary search tree insertion rule?', back: 'From the root: equal to or less than → go left; greater → go right. Repeat until an empty position is found.' },
    { id: 'u3t1-114-fc6', spec: '1.1.4', lesson: 2, front: 'Root, leaf, parent and child?', back: 'Root: the top node. Leaf: a node with no children. A parent node points to its child nodes.' },
    { id: 'u3t1-114-fc7', spec: '1.1.4', lesson: 3, front: 'Pre-order, in-order and post-order letters?', back: 'Pre-order V L R. In-order L V R. Post-order L R V.' },
    { id: 'u3t1-114-fc8', spec: '1.1.4', lesson: 3, front: 'A use of each traversal?', back: 'Pre-order: copying the tree. In-order: retrieving data in sorted order. Post-order: deleting the entire tree.' },
    { id: 'u3t1-114-fc9', spec: '1.1.4', lesson: 3, front: 'Balanced vs unbalanced tree?', back: 'Balanced: subtrees of roughly equal height – about log₂(n) comparisons. Unbalanced: behaves like a linked list – worst case O(n).' },
    { id: 'u3t1-114-fc10', spec: '1.1.4', lesson: 3, front: 'The three cases for deleting a node?', back: 'Leaf: remove it, parent pointer → null. One child: parent points to the child. Two children: replace with the in-order successor, then delete the successor.' },
    { id: 'u3t1-114-fc11', spec: '1.1.4', lesson: 3, front: 'The cross-off technique?', back: 'Write the order’s letters above every node and cross them off as you go; V means write the node down, L/R means move to that child; step back up when all are crossed off.' }
  ],

  /* =============================================================== QUESTIONS */
  questions: [
    /* ---------- 1.1.1 ---------- */
    {
      id: 'u3t1-111-q1', spec: '1.1.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Which is the best description of an array?',
      options: ['Many elements of the same data type under a single identifier', 'Many variables, each with its own identifier', 'Elements of different data types linked by pointers', 'A single value stored at a memory address'],
      answer: 0,
      feedback: ['', 'That is the problem an array solves.', 'Array elements share one data type and are found by index.', 'That describes a pointer.'],
      explanation: 'An array holds a number of elements of the same data type under a single identifier, processed efficiently using iteration.'
    },
    {
      id: 'u3t1-111-q2', spec: '1.1.1', lesson: 1, type: 'input', skill: 'application',
      question: 'Using the array below, what is <code>towns[3]</code>?',
      code: 'towns = ["Cardiff", "Swansea", "Newport", "Bangor", "Wrexham"]',
      accept: ['Bangor', '"Bangor"'],
      explanation: 'Indices start at 0: Cardiff 0, Swansea 1, Newport 2, Bangor 3.'
    },
    {
      id: 'u3t1-111-q3', spec: '1.1.1', lesson: 1, type: 'input', skill: 'application',
      question: 'An array has a length of 12. What is the index of its last element?',
      accept: ['11'],
      explanation: 'The last index is length − 1 = 11, because counting starts at 0.'
    },
    {
      id: 'u3t1-111-q4', spec: '1.1.1', lesson: 1, type: 'input', skill: 'application',
      question: 'Using the 2D array below (indexed [row][column]), what is <code>scores[1][2]</code>?',
      code: 'scores = [\n  [4, 9, 2, 6],\n  [7, 5, 1, 8],\n  [3, 0, 6, 2]\n]',
      accept: ['1'],
      explanation: 'Go to row 1 ([7, 5, 1, 8]), then column 2: 1.'
    },
    {
      id: 'u3t1-111-q5', spec: '1.1.1', lesson: 1, type: 'input', skill: 'application',
      question: 'For the <code>scores</code> array in the previous question (3 rows of 4), what does <code>len(scores)</code> return?',
      accept: ['3'],
      explanation: 'A 2D array is a list of lists, so len() counts the rows (outer elements): 3, not 12.'
    },
    {
      id: 'u3t1-111-q6', spec: '1.1.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Which would most suit a three-dimensional array?',
      options: ['The red, green and blue values of each pixel in an image', 'A list of test scores', 'A seating plan for one classroom', 'A single high score'],
      answer: 0,
      feedback: ['', 'One list of values is 1D.', 'Rows and columns of seats is 2D.', 'One value needs no array.'],
      explanation: 'An RGB image is a real 3D array: [row][column][channel].'
    },
    {
      id: 'u3t1-111-q7', spec: '1.1.1', lesson: 1, type: 'mcq', skill: 'technique',
      question: 'A 2D array <code>grid</code> has 4 rows and 7 columns. To change the element in row 3, column 6, which answer would earn the marks?',
      options: ['<code>grid[3][6] = value</code>, or <code>grid[6][3]</code> if you state columns come first and use that order consistently', 'Only <code>grid[3][6]</code> – any other order is always wrong', '<code>grid[4][7] = value</code>', '<code>grid[3, 6]</code> with no assignment'],
      answer: 0,
      feedback: ['', 'Either order is accepted if it is clear and consistent.', 'Indices are zero-based, and row 3 is index 3 here.', 'You must show the assignment of the new value.'],
      explanation: 'The order of the dimensions is the programmer’s choice – be clear and consistent, and show both the indices and the assignment.'
    },
    /* ---------- 1.1.2 ---------- */
    {
      id: 'u3t1-112-q1', spec: '1.1.2', lesson: 1, type: 'input', skill: 'application',
      question: 'After this code runs, what is <code>fruits[2]</code>?',
      code: 'fruits = ["apple", "banana", "cherry"]\nfruits.insert(1, "kiwi")',
      accept: ['banana', '"banana"'],
      explanation: 'Insert at index 1 shifts later elements right: ["apple", "kiwi", "banana", "cherry"]. Index 2 is banana.'
    },
    {
      id: 'u3t1-112-q2', spec: '1.1.2', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Which statement about <code>remove()</code> and <code>pop()</code> is correct?',
      options: ['remove() takes a value; pop() takes an index', 'remove() takes an index; pop() takes a value', 'Both take an index', 'Neither changes the length of the array'],
      answer: 0,
      feedback: ['', 'It is the other way round.', 'remove() works by value.', 'Both shrink the array.'],
      explanation: 'remove("banana") deletes the first matching value; pop(0) deletes and returns the element at index 0. Both shrink the array.'
    },
    {
      id: 'u3t1-112-q3', spec: '1.1.2', lesson: 1, type: 'mcq', skill: 'application',
      question: 'To add a new <strong>column</strong> to a 2D array stored as a list of rows, you…',
      options: ['Loop through every row and append to each one', 'Append one new list to the outer array', 'Pop the last row', 'Use a single insert() on the outer array'],
      answer: 0,
      feedback: ['', 'That adds a row.', 'That removes a row.', 'That adds a row at a position.'],
      explanation: 'A column is one element from each inner list, so every row must be visited.'
    },
    {
      id: 'u3t1-112-q4', spec: '1.1.2', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'How many nested loops are needed to visit every element of a 3D array?',
      options: ['3', '1', '2', '9'],
      answer: 0,
      feedback: ['', 'One loop only covers one dimension.', 'Two loops cover a 2D array.', 'One loop per dimension.'],
      explanation: 'Rule of thumb: one loop per dimension.'
    },
    {
      id: 'u3t1-112-q5', spec: '1.1.2', lesson: 1, type: 'mcq', skill: 'application',
      question: 'You need to double every number in a 1D array, in place. Which loop should you use?',
      options: ['A loop by index: <code>for i in range(len(nums))</code>', 'A loop by value: <code>for n in nums</code>', 'No loop is needed', 'Three nested loops'],
      answer: 0,
      feedback: ['', 'Looping by value gives you a copy of each element, not its position.', 'Each element must be visited.', 'A 1D array needs one loop.'],
      explanation: 'Loop by index when you need to modify elements in place or know their position: nums[i] = nums[i] * 2.'
    },
    {
      id: 'u3t1-112-q6', spec: '1.1.2', lesson: 1, type: 'input', skill: 'application',
      question: 'Write the Python to change "floor" to "flour" in this 2D array.',
      code: 'data = [\n  ["school", "pull", "where"],\n  ["path", "floor", "sugar"]\n]',
      accept: ['data[1][1] = "flour"', "data[1][1] = 'flour'", 'data[1][1]="flour"', "data[1][1]='flour'"],
      ignoreSpaces: true,
      explanation: '"floor" is in row 1, column 1: data[1][1] = "flour".'
    },
    /* ---------- 1.1.3 ---------- */
    {
      id: 'u3t1-113-q1', spec: '1.1.3', lesson: 2, type: 'mcq', skill: 'recall',
      question: 'Which data structure follows the Last In First Out (LIFO) principle?',
      options: ['Stack', 'Queue', 'Hash table', 'Linked list'],
      answer: 0,
      feedback: ['', 'A queue is FIFO.', 'A hash table uses keys, not an order of arrival.', 'A linked list is not defined by LIFO.'],
      explanation: 'A stack is LIFO: the last element added is the first one removed.'
    },
    {
      id: 'u3t1-113-q2', spec: '1.1.3', lesson: 2, type: 'mcq', skill: 'application',
      question: 'An empty stack has 4, 8 and 15 pushed onto it in that order. One pop is carried out, then a peek. What does the peek return?',
      options: ['8', '15', '4', 'The stack is empty'],
      answer: 0,
      feedback: ['', '15 was popped.', '4 is at the bottom.', 'Two items are still in the stack.'],
      explanation: 'Pop removes 15 (the last in). Peek then returns the new top, 8, without removing it.'
    },
    {
      id: 'u3t1-113-q3', spec: '1.1.3', lesson: 2, type: 'input', skill: 'application',
      question: 'Four items are pushed onto an empty, zero-indexed array-based stack (top starts at −1). What value does the top pointer hold?',
      accept: ['3'],
      explanation: 'Each push adds 1 to top: −1 → 0 → 1 → 2 → 3.'
    },
    {
      id: 'u3t1-113-q4', spec: '1.1.3', lesson: 2, type: 'input', skill: 'application',
      question: 'An array-based queue has front = 3 and rear = 7. How many items are in the queue?',
      accept: ['5'],
      explanation: 'Items sit at indices 3, 4, 5, 6 and 7: rear − front + 1 = 5.'
    },
    {
      id: 'u3t1-113-q5', spec: '1.1.3', lesson: 2, type: 'mcq', skill: 'recall',
      question: 'In an array-based queue, which pointer moves when an item is enqueued?',
      options: ['rear', 'front', 'Both front and rear', 'Neither – the array shifts instead'],
      answer: 0,
      feedback: ['', 'front moves on dequeue.', 'Only the end where the item is added changes.', 'Items do not shift – pointers move.'],
      explanation: 'Enqueue: rear += 1, then queue[rear] = item.'
    },
    {
      id: 'u3t1-113-q6', spec: '1.1.3', lesson: 2, type: 'input', skill: 'application',
      question: 'A hash table uses index = key MOD 10. At which index is the key 47 stored (assuming no collision)?',
      accept: ['7'],
      explanation: '47 MOD 10 = 7 (the remainder after dividing by 10).'
    },
    {
      id: 'u3t1-113-q7', spec: '1.1.3', lesson: 2, type: 'input', skill: 'application',
      question: 'A hash table uses index = key MOD 10 and linear probing. Keys 13, 23 and 33 are added in that order to an empty table. At which index is 33 stored?',
      accept: ['5'],
      explanation: '13 → 3. 23 → 3 is taken, so 4. 33 → 3 and 4 are taken, so 5.'
    },
    {
      id: 'u3t1-113-q8', spec: '1.1.3', lesson: 2, type: 'mcq', skill: 'recall',
      question: 'What is a drawback of separate chaining?',
      options: ['Retrieval is slower, as both the hash table and the linked list must be searched', 'It can never store more than one value per index', 'It needs the table to be sorted', 'It stops direct access for every key'],
      answer: 0,
      feedback: ['', 'Chaining exists to store several values per index.', 'Hash tables are not sorted.', 'Only colliding keys need the chain followed.'],
      explanation: 'Separate chaining slows retrieval at colliding indices. Linear probing’s drawback is clustering.'
    },
    {
      id: 'u3t1-113-q9', spec: '1.1.3', lesson: 2, type: 'mcq', skill: 'technique',
      question: 'A 3-mark question asks you to add a value that collides and explain how the collision is resolved. Which answer covers all three marks?',
      options: ['Say a collision has occurred at that index, name and explain the method (e.g. linear probing), and give the slot where the value ends up', 'Name linear probing only', 'Redraw the table with no explanation', 'Explain what a hash table is'],
      answer: 0,
      feedback: ['', 'Naming the method earns at most one mark.', 'The explanation is needed too.', 'That answers a different question.'],
      explanation: 'Identify the collision, explain and apply the method, then give the resulting position.'
    },
    /* ---------- 1.1.4 ---------- */
    {
      id: 'u3t1-114-q1', spec: '1.1.4', lesson: 2, type: 'mcq', skill: 'application',
      question: 'J is inserted into the alphabetical linked list B → F → M → T → null. Which pointers change?',
      options: ['F now points to J, and J points to M', 'B points to J, and J points to F', 'M points to J', 'Every node after J moves one place'],
      answer: 0,
      feedback: ['', 'J belongs between F and M.', 'J comes before M, so M’s pointer is unchanged.', 'Nodes never move – only pointers change.'],
      explanation: 'Insert in order by updating the adjacent pointers: F → J → M.'
    },
    {
      id: 'u3t1-114-q2', spec: '1.1.4', lesson: 2, type: 'mcq', skill: 'application',
      question: 'F is deleted from B → F → M → T → null. What changes?',
      options: ['B’s pointer now points to M', 'M’s pointer now points to B', 'F’s pointer is set to null and nothing else changes', 'T’s pointer now points to M'],
      answer: 0,
      feedback: ['', 'Pointers go forward from B.', 'B would still point to F.', 'T is still the last node.'],
      explanation: 'The previous node’s pointer is adjusted to skip the deleted node: B → M → T.'
    },
    {
      id: 'u3t1-114-q3', spec: '1.1.4', lesson: 2, type: 'input', skill: 'application',
      question: 'A linked list is stored in an array. Start pointer = 2. Give the data in list order, separated by commas.',
      code: 'Index  Data    Next\n0      Owen    3\n1      Hughes  0\n2      Bevan   4\n3      Price   -1\n4      Ellis   1',
      accept: ['Bevan, Ellis, Hughes, Owen, Price'],
      ignoreSpaces: true,
      explanation: 'Follow the pointers: 2 (Bevan) → 4 (Ellis) → 1 (Hughes) → 0 (Owen) → 3 (Price) → −1 (end).'
    },
    {
      id: 'u3t1-114-q4', spec: '1.1.4', lesson: 2, type: 'mcq', skill: 'recall',
      question: 'Which is a disadvantage of a linked list?',
      options: ['Access is sequential – there is no direct access to an item', 'Its size is fixed when it is declared', 'Inserting means shifting every later item', 'It wastes memory by pre-allocating space'],
      answer: 0,
      feedback: ['', 'A linked list is dynamic.', 'Insertion just updates pointers.', 'It is memory efficient – no pre-allocation.'],
      explanation: 'Linked lists can only be read by following pointers from the start, and reverse traversal is difficult when singly linked.'
    },
    {
      id: 'u3t1-114-q5', spec: '1.1.4', lesson: 2, type: 'mcq', skill: 'application',
      question: 'M is inserted into a binary search tree whose root is K and whose right child of K is R (R has no children). Where does M go?',
      options: ['Left child of R', 'Right child of R', 'Left child of K', 'It replaces R'],
      answer: 0,
      feedback: ['', 'M is less than R, so go left.', 'M is greater than K, so go right first.', 'Insertion never replaces a node.'],
      explanation: 'M &gt; K → go right to R. M ≤ R → go left. The left of R is empty, so M goes there.'
    },
    {
      id: 'u3t1-114-q6', spec: '1.1.4', lesson: 2, type: 'mcq', skill: 'recall',
      question: 'In a tree, what is a leaf?',
      options: ['A node with no children', 'The top node', 'A pointer between two nodes', 'A node with exactly two children'],
      answer: 0,
      feedback: ['', 'That is the root.', 'That is an edge or branch.', 'Leaves have no children.'],
      explanation: 'A leaf is a node with no children; the root is the top node.'
    },
    {
      id: 'u3t1-114-q7', spec: '1.1.4', lesson: 3, type: 'input', skill: 'application',
      question: 'Give the <strong>in-order</strong> traversal of the binary search tree built by inserting M, F, S, B, H, P, W, G (in that order). Separate the letters with commas.',
      accept: ['B, F, G, H, M, P, S, W'],
      ignoreSpaces: true,
      explanation: 'In-order (L V R) of a binary search tree gives the data in sorted order: B, F, G, H, M, P, S, W.'
    },
    {
      id: 'u3t1-114-q8', spec: '1.1.4', lesson: 3, type: 'input', skill: 'application',
      question: 'Give the <strong>pre-order</strong> traversal of the same tree (M, F, S, B, H, P, W, G inserted in order).',
      accept: ['M, F, B, H, G, S, P, W'],
      ignoreSpaces: true,
      explanation: 'V L R: M, then the left subtree F(B, H(G)), then the right subtree S(P, W).'
    },
    {
      id: 'u3t1-114-q9', spec: '1.1.4', lesson: 3, type: 'input', skill: 'application',
      question: 'Give the <strong>post-order</strong> traversal of the same tree (M, F, S, B, H, P, W, G inserted in order).',
      accept: ['B, G, H, F, P, W, S, M'],
      ignoreSpaces: true,
      explanation: 'L R V: the left subtree B, G, H, F; then the right subtree P, W, S; the root M is last.'
    },
    {
      id: 'u3t1-114-q10', spec: '1.1.4', lesson: 3, type: 'mcq', skill: 'recall',
      question: 'Which traversal would you use to retrieve the data from a binary search tree in sorted order?',
      options: ['In-order', 'Pre-order', 'Post-order', 'Any of them'],
      answer: 0,
      feedback: ['', 'Pre-order is used to copy a tree.', 'Post-order is used to delete a tree.', 'Only one gives sorted order.'],
      explanation: 'In-order (L V R) gives sorted order. Pre-order: copy the tree. Post-order: delete the entire tree.'
    },
    {
      id: 'u3t1-114-q11', spec: '1.1.4', lesson: 3, type: 'mcq', skill: 'recall',
      question: 'The values A, B, C, D, E are inserted into an empty binary search tree in that order. What is the result?',
      options: ['An unbalanced tree that behaves like a linked list', 'A balanced tree of height 3', 'A tree with A as a leaf', 'A tree where every node has two children'],
      answer: 0,
      feedback: ['', 'Each value goes right of the last, so the height is 5.', 'A is the root.', 'Each node has at most one child.'],
      explanation: 'Each value is greater than the last, so they form one long chain to the right – height 5 for 5 nodes, worst case O(n).'
    },
    {
      id: 'u3t1-114-q12', spec: '1.1.4', lesson: 3, type: 'mcq', skill: 'application',
      question: 'A node with two children is deleted from a binary search tree. What happens?',
      options: ['Its value is replaced by its in-order successor, and the successor node is deleted instead', 'Its parent’s pointer is set to null', 'Its parent points directly at its left child', 'The whole subtree is removed'],
      answer: 0,
      feedback: ['', 'That is the leaf case.', 'That is the one-child case.', 'Deletion keeps the rest of the tree.'],
      explanation: 'Two children: replace with the in-order successor, then delete that successor (it has at most one child).'
    },
    {
      id: 'u3t1-114-q13', spec: '1.1.4', lesson: 3, type: 'mcq', skill: 'technique',
      question: 'Using the cross-off technique for post-order, which letters do you write above each node?',
      options: ['L R V', 'V L R', 'L V R', 'R L V'],
      answer: 0,
      feedback: ['', 'That is pre-order.', 'That is in-order.', 'Left always comes before right.'],
      explanation: 'Post-order visits the left subtree, then the right subtree, then the root: L R V.'
    }
  ],

  /* ============================================================== EXAM-STYLE */
  exam: [
    {
      id: 'u3t1-111-e1', spec: '1.1.1', lesson: 1, marks: 2,
      context: 'A two-dimensional array <code>seats[ ]</code> holds a classroom seating plan with 3 rows (0–2) and 4 columns (0–3). The seat in row 2, column 1 holds "Gethin".',
      question: 'Describe how you would update this seat to hold "Nia".',
      markPoints: [
        'Correct indices, e.g. seats[2][1] (seats[1][2] accepted if columns-first is stated and used consistently).',
        'Assignment of the new value: seats[2][1] = "Nia".'
      ],
      technique: 'Show both the indices and the assignment, and keep the dimension order consistent.'
    },
    {
      id: 'u3t1-111-e2', spec: '1.1.1', lesson: 1, marks: 2,
      question: 'Demonstrate how a two-dimensional array could be used to store the results of football teams in a league.',
      markPoints: [
        'A sensible row/column structure with indices shown, e.g. one row per team; columns for name, played, won, points.',
        'Appropriate example data correctly placed, e.g. row 0: "Bala", 10, 7, 22.'
      ]
    },
    {
      id: 'u3t1-112-e1', spec: '1.1.2', lesson: 1, marks: 3,
      question: 'A 2D array <code>marks</code> is stored as a list of rows. Explain how you would (i) remove a row and (ii) remove a column, and why the two are different.',
      markPoints: [
        'Removing a row: one operation, e.g. marks.pop(index).',
        'Removing a column: loop through every row and pop the same index from each.',
        'A row is one element of the outer list; a column is spread across every inner list.'
      ]
    },
    {
      id: 'u3t1-113-e1', spec: '1.1.3', lesson: 2, marks: 4,
      question: 'Explain the differences between stack and queue data structures.',
      markPoints: [
        'A stack is LIFO; a queue is FIFO.',
        'In a stack the most recently added item is removed first; in a queue the item waiting longest is removed first.',
        'Stack: push to add, pop to remove. Queue: enqueue to add, dequeue to remove.',
        'Pointers: a top pointer for a stack; front and rear pointers for a queue.'
      ],
      technique: 'Refer to the order data is added and removed, and use the key terms.'
    },
    {
      id: 'u3t1-113-e2', spec: '1.1.3', lesson: 2, marks: 4,
      question: 'Explain the operation of a hash table.',
      markPoints: [
        'Data is stored as a key/index and a value.',
        'A hashing algorithm (often using MOD) generates the key that identifies where the data is stored.',
        'Data is retrieved directly using the key (direct access).',
        'A collision occurs when the key is already in use; it is resolved by linear probing (next available location) or separate chaining (a linked list at that index).'
      ]
    },
    {
      id: 'u3t1-113-e3', spec: '1.1.3', lesson: 2, marks: 3,
      context: 'A hash table has indices 0–9 and uses index = key MOD 10. The keys 23, 47 and 50 have already been stored.',
      question: 'The keys 63 and 33 are now added in that order. Using linear probing, state where each is stored and explain how the collisions are resolved.',
      markPoints: [
        '63 MOD 10 = 3, which is taken by 23 – a collision.',
        'Linear probing stores the data in the next available location: 63 at index 4.',
        '33 MOD 10 = 3; indices 3 and 4 are taken, so 33 is stored at index 5.'
      ],
      technique: 'Identify the collision, name and apply the method, give the final positions.'
    },
    {
      id: 'u3t1-114-e1', spec: '1.1.4', lesson: 2, marks: 4,
      context: 'This linked list holds data in alphabetical order: B → F → M → T → null.',
      question: '(i) Redraw the list after J has been inserted. (ii) Redraw the amended list after F has been deleted.',
      markPoints: [
        '(i) J in the correct position: B → F → J → M → T → null.',
        '(i) Both pointers redrawn: F → J and J → M.',
        '(ii) F removed: B → J → M → T → null.',
        '(ii) B’s pointer redirected to J.'
      ],
      technique: 'One mark for the node in the right place, one for the pointers.'
    },
    {
      id: 'u3t1-114-e2', spec: '1.1.4', lesson: 2, marks: 4,
      context: 'A linked list is stored in an array. Start pointer = 2. Index 0: Owen, next 3. Index 1: Hughes, next 0. Index 2: Bevan, next 4. Index 3: Price, next −1. Index 4: Ellis, next 1. Index 5 is free.',
      question: '(i) Jenkins is added at index 5. Show how the pointers change to insert it in alphabetical order. (ii) Show how the pointers change to then delete Ellis.',
      markPoints: [
        '(i) Hughes (index 1) now points to 5.',
        '(i) Jenkins (index 5) points to 0 (Owen).',
        '(ii) Bevan (index 2) now points to 1 (Hughes), skipping Ellis.',
        '(ii) Index 4 becomes a free slot; no data is moved.'
      ],
      technique: 'Follow the pointers, not the row order. Only the Next pointer values change.'
    },
    {
      id: 'u3t1-114-e3', spec: '1.1.4', lesson: 2, marks: 4,
      question: 'A binary search tree is built by inserting Mango, Fig, Plum, Apple, Kiwi, Pear in that order. (a) Draw the resulting tree. (b) State the rule used to decide whether a new value goes left or right.',
      markPoints: [
        'Mango is the root, with Fig to its left and Plum to its right.',
        'Apple left of Fig; Kiwi right of Fig.',
        'Pear left of Plum.',
        'Rule: equal to or less than the current node → go left; greater → go right; repeat until an empty position is reached.'
      ]
    },
    {
      id: 'u3t1-114-e4', spec: '1.1.4', lesson: 3, marks: 6,
      context: 'A binary tree stores names: the left pointer means “earlier or at the same position in the alphabet”, the right pointer means “later in the alphabet”. Data is entered in this order: Rhys, Elin, Tomos, Alun, Gwen, Siân, Wyn, Dewi.',
      question: '(a) Construct the tree. (b) Carry out a pre-order traversal and give one use. (c) Carry out a post-order traversal and give one use.',
      markPoints: [
        '(a) Rhys root; Elin left, Tomos right.',
        '(a) Alun left of Elin with Dewi right of Alun; Gwen right of Elin; Siân left of Tomos; Wyn right of Tomos.',
        '(b) Rhys, Elin, Alun, Dewi, Gwen, Tomos, Siân, Wyn.',
        '(b) Use: creating a copy of the tree.',
        '(c) Dewi, Alun, Gwen, Elin, Siân, Wyn, Tomos, Rhys.',
        '(c) Use: deleting the entire tree.'
      ],
      technique: 'Use the cross-off method. Each traversal has a mark for the order and a mark for its use.'
    },
    {
      id: 'u3t1-114-e5', spec: '1.1.4', lesson: 3, marks: 3,
      question: 'Describe how a node is deleted from a binary tree in each of the three possible cases.',
      markPoints: [
        'Leaf node: remove it and set the parent’s pointer to null.',
        'One child: the parent’s pointer is updated to point directly at the deleted node’s child.',
        'Two children: replace the node’s value with its in-order successor, then delete the successor node.'
      ]
    },
    {
      id: 'u3t1-114-e6', spec: '1.1.4', lesson: 3, marks: 2,
      question: 'Explain why a balanced binary tree is more efficient to search than an unbalanced one.',
      markPoints: [
        'A balanced tree has subtrees of roughly equal height, so a search takes about log₂(n) comparisons.',
        'An unbalanced tree behaves like a linked list, so the worst case is O(n).'
      ]
    }
  ],

  /* ================================================================= TRACING */
  traces: [
    {
      id: 'u3t1-112-t1', spec: '1.1.2', lesson: 1,
      title: 'Predict and trace: manipulating a 1D array',
      intro: '<p>Run the code one line at a time. After each line, write the array’s contents (separated by commas, without quotes) and its length.</p>',
      code: 'fruits = ["apple", "banana"]\nfruits.append("cherry")\nfruits.insert(1, "orange")\nfruits.remove("banana")\nfruits.pop(0)\nfruits[0] = "grape"',
      columns: ['Line', 'Contents', 'Length'],
      rows: [
        ['append("cherry")', 'apple, banana, cherry', '3'],
        ['insert(1, "orange")', 'apple, orange, banana, cherry', '4'],
        ['remove("banana")', 'apple, orange, cherry', '3'],
        ['pop(0)', 'orange, cherry', '2'],
        ['fruits[0] = "grape"', 'grape, cherry', '2']
      ],
      given: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0]],
      explanation: 'Append adds to the end; insert(1, …) shifts later items right; remove deletes by value; pop(0) deletes by index; the last line modifies index 0.'
    },
    {
      id: 'u3t1-113-t1', spec: '1.1.3', lesson: 2,
      title: 'Stack: push, pop and peek',
      intro: '<p>The stack starts empty with top = −1. After each operation, write the top pointer, the contents from bottom to top (separated by commas), and the value returned (leave it blank if nothing is returned).</p>',
      code: 'push("Cai")\npush("Ffion")\npush("Osian")\npop()\npush("Mali")\npeek()',
      columns: ['Operation', 'top', 'Contents (bottom → top)', 'Returned'],
      rows: [
        ['push("Cai")', '0', 'Cai', ''],
        ['push("Ffion")', '1', 'Cai, Ffion', ''],
        ['push("Osian")', '2', 'Cai, Ffion, Osian', ''],
        ['pop()', '1', 'Cai, Ffion', 'Osian'],
        ['push("Mali")', '2', 'Cai, Ffion, Mali', ''],
        ['peek()', '2', 'Cai, Ffion, Mali', 'Mali']
      ],
      given: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0]],
      explanation: 'Push: top += 1, then store. Pop returns the top item and top -= 1. Peek returns the top item without changing the pointer.'
    },
    {
      id: 'u3t1-113-t2', spec: '1.1.3', lesson: 2,
      title: 'Queue: front and rear pointers',
      intro: '<p>The queue starts empty with front = 0 and rear = −1. After each operation, write the front and rear pointers and the value returned (leave it blank if nothing is returned).</p>',
      code: 'enqueue("A")\nenqueue("B")\nenqueue("C")\ndequeue()\nenqueue("D")\ndequeue()',
      columns: ['Operation', 'front', 'rear', 'Returned'],
      rows: [
        ['enqueue("A")', '0', '0', ''],
        ['enqueue("B")', '0', '1', ''],
        ['enqueue("C")', '0', '2', ''],
        ['dequeue()', '1', '2', 'A'],
        ['enqueue("D")', '1', '3', ''],
        ['dequeue()', '2', '3', 'B']
      ],
      given: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0]],
      explanation: 'Enqueue moves only the rear pointer; dequeue returns queue[front] and moves front. Two items (C and D) are left: rear − front + 1 = 2.'
    },
    {
      id: 'u3t1-113-t3', spec: '1.1.3', lesson: 2,
      title: 'Hash table with linear probing',
      intro: '<p>A hash table has indices 0–9 and uses index = key MOD 10. Keys are added in the order shown. Write each key’s MOD 10 value and the index where it is finally stored, using linear probing.</p>',
      code: 'index = key MOD 10\nif index is taken: try the next location',
      columns: ['Key', 'Key MOD 10', 'Stored at'],
      rows: [
        ['34', '4', '4'],
        ['51', '1', '1'],
        ['74', '4', '5'],
        ['64', '4', '6'],
        ['19', '9', '9'],
        ['28', '8', '8']
      ],
      given: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0]],
      explanation: '74 collides at 4, so it goes to 5. 64 collides at 4 and 5 is taken, so it goes to 6. The others go straight to their MOD 10 index.'
    },
    {
      id: 'u3t1-114-t1', spec: '1.1.4', lesson: 2,
      title: 'Building a binary search tree',
      intro: '<p>Insert the values in order into an empty binary search tree (≤ go left, &gt; go right). For each value, write its parent and whether it is the parent’s left or right child.</p>',
      code: 'Insert: M, F, S, B, H, P, W, G',
      columns: ['Value', 'Parent', 'Left or right'],
      rows: [
        ['M', '—', 'root'],
        ['F', 'M', 'left'],
        ['S', 'M', 'right'],
        ['B', 'F', 'left'],
        ['H', 'F', 'right'],
        ['P', 'S', 'left'],
        ['W', 'S', 'right'],
        ['G', 'H', 'left']
      ],
      given: [[0, 0], [0, 1], [0, 2], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [6, 0], [7, 0]],
      explanation: 'G: G ≤ M → left to F; G &gt; F → right to H; G ≤ H → left, which is empty, so G is H’s left child.'
    }
  ]
});
