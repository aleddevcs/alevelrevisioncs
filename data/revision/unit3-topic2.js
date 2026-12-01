/*
 * Revision: Unit 3, Topic 2 – Logical operations.
 * Written only from the Unit 3 Topic 2 lesson resources (resources/unit3/topic2): the three slide decks,
 * the interactive tools and the snapshot assessment. Items are in specification order; every item has
 * `spec` and `lesson`. NOT is written as <span class="ovl">A</span> (a bar over the letter); NAND is ↑ and
 * NOR is ↓, as on the slides.
 */
RS.content.registerTopic({
  id: 'u3-t2',
  unit: 3,
  topic: 2,
  title: 'Logical operations',
  icon: 'logic',
  colour: 'cyan',
  summary: 'Truth tables for AND, OR, NOT, XOR, NAND and NOR in both directions; masking, clearing registers and XOR encryption; the Boolean laws, De Morgan’s laws, and simplifying step by step with every law named.',
  keywords: ['Boolean', 'truth table', 'AND', 'OR', 'NOT', 'XOR', 'NAND', 'NOR', 'expression from a table', 'mask', 'masking', 'clearing a register', 'encryption', 'decryption', 'key', 'ciphertext', 'identity', 'annulment', 'idempotent', 'complement', 'associative', 'commutative', 'absorption', 'distributive', 'factoring', 'De Morgan', 'simplify'],
  specRefs: [
    'Lesson 1 – 2.1.1 truth tables, including NAND and NOR, in both directions',
    'Lesson 2 – 2.1.2 masking, clearing registers and encryption; 2.1.3 the Boolean laws and De Morgan’s laws',
    'Lesson 3 – 2.1.3 absorption, distributive law, factoring and full simplifications'
  ],

  /* =================================================================== NOTES */
  notes: [
    /* ---------- 2.1.1 ---------- */
    {
      spec: '2.1.1', lesson: 1,
      heading: 'The six operators',
      html: '<table><thead><tr><th scope="col">A</th><th scope="col">B</th><th scope="col">A · B (AND)</th><th scope="col">A + B (OR)</th><th scope="col">A ⊕ B (XOR)</th><th scope="col">A ↑ B (NAND)</th><th scope="col">A ↓ B (NOR)</th></tr></thead><tbody>' +
        '<tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td></tr>' +
        '<tr><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td></tr>' +
        '<tr><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td></tr>' +
        '<tr><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td></tr>' +
        '</tbody></table>' +
        '<p>NOT (<span class="ovl">A</span>) is the only single-input operator: it flips the input. AND is 1 only when both inputs are 1; OR is 1 if at least one input is 1; XOR is 1 only when the inputs differ.</p>'
    },
    {
      spec: '2.1.1', lesson: 1,
      heading: 'New for the spec: NAND and NOR',
      points: [
        '<strong>NAND (A ↑ B)</strong> is “NOT AND” – take the AND output and flip every value. The output is 0 only when both inputs are 1; every other combination gives 1. It is the exact opposite pattern to AND.',
        '<strong>NOR (A ↓ B)</strong> is “NOT OR” – take the OR output and flip every value. The output is 1 only when both inputs are 0; any 1 among the inputs drags the output to 0. It is the exact opposite pattern to OR.'
      ]
    },
    {
      spec: '2.1.1', lesson: 1,
      heading: 'Drawing a truth table from an expression',
      points: [
        '<strong>Step 1:</strong> list every input combination (2 inputs: 4 rows; 3 inputs: 8 rows).',
        '<strong>Step 2:</strong> add a column for each NOT term.',
        '<strong>Step 3:</strong> break the expression down term by term, one column per operation.',
        '<strong>Step 4:</strong> combine the columns for the full expression.',
        'Inputs first, then work outward one operation at a time – never jump straight to the full expression.',
        'Example: for <span class="ovl">A</span> · B + B the final column matches the B column on every row, so <span class="ovl">A</span> · B + B = B. Comparing output columns like this is how a truth table <em>proves</em> two expressions are equal.'
      ]
    },
    {
      spec: '2.1.1', lesson: 1,
      heading: 'Going backwards: an expression from a truth table',
      points: [
        '<strong>1. Find every row where the output is 1.</strong> Ignore every row where the output is 0.',
        '<strong>2. Write each 1-row as an AND term</strong> – AND the inputs together, putting a NOT on any input that is 0 in that row. Row (0, 1, 1) → <span class="ovl">A</span> · B · C.',
        '<strong>3. OR the terms together</strong> to give the full expression.',
        '<strong>4. Simplify if you can</strong> using the Boolean laws – not required, but often possible.',
        'Step 3 alone answers a “write this as a Boolean expression” question; simplifying further is a bonus.'
      ]
    },
    /* ---------- 2.1.2 ---------- */
    {
      spec: '2.1.2', lesson: 2,
      heading: 'What is a mask?',
      points: [
        'A <strong>mask</strong> is a binary number used with a logical operator to identify or manipulate specific bits in a register.',
        'AND with a mask isolates a bit or group of bits: everywhere the mask is 0, the result is forced to 0; where the mask is 1, the original bit passes through unchanged.',
        'Example – the 3rd most significant bit of 10111011: mask 00100000, AND, result 00100000. Only that bit’s real value survives – here, 1.',
        'This is how real systems check flags, permissions and status bits: one register, many independent yes/no values packed into it.'
      ]
    },
    {
      spec: '2.1.2', lesson: 2,
      heading: 'Clearing a register – two methods',
      html: '<table><thead><tr><th scope="col">Method</th><th scope="col">Original</th><th scope="col">Mask</th><th scope="col">Result</th></tr></thead><tbody>' +
        '<tr><td>1: AND with all zeros</td><td>10011001</td><td>00000000</td><td>00000000</td></tr>' +
        '<tr><td>2: XOR with itself</td><td>10011001</td><td>10011001</td><td>00000000</td></tr>' +
        '</tbody></table>' +
        '<p>XOR any value with itself and every bit cancels to 0, so no separate zero mask is needed.</p>'
    },
    {
      spec: '2.1.2', lesson: 2,
      heading: 'Encryption with XOR',
      points: [
        'Encryption scrambles plaintext into ciphertext, using a key known only to the sender and recipient.',
        '<strong>Encrypt:</strong> XOR the original data with the key to produce the ciphertext.',
        '<strong>Decrypt:</strong> XOR the ciphertext with the <em>same</em> key to recover the original data – XOR is its own inverse.',
        'It works because A ⊕ B ⊕ B = A: applying the same key twice cancels itself out.',
        'Example: data 10101010 ⊕ key 11010001 = ciphertext 01111011; 01111011 ⊕ 11010001 = 10101010 again.'
      ]
    },
    /* ---------- 2.1.3 ---------- */
    {
      spec: '2.1.3', lesson: 2,
      heading: 'Proving a law with a truth table',
      points: [
        'Build a truth table for both sides of the law and compare the output columns. If they match on every row, the two sides are equal.',
        'Most laws feel obvious once stated – the goal is to recognise them and name them, because you have to name the law on every line of a simplification.'
      ]
    },
    {
      spec: '2.1.3', lesson: 2,
      heading: 'The toolkit of laws',
      html: '<table><thead><tr><th scope="col">Law</th><th scope="col">OR form</th><th scope="col">AND form</th></tr></thead><tbody>' +
        '<tr><td>Identity</td><td>A + 0 = A</td><td>A · 1 = A</td></tr>' +
        '<tr><td>Annulment</td><td>A + 1 = 1</td><td>A · 0 = 0</td></tr>' +
        '<tr><td>Idempotent</td><td>A + A = A</td><td>A · A = A</td></tr>' +
        '<tr><td>Complement</td><td>A + <span class="ovl">A</span> = 1</td><td>A · <span class="ovl">A</span> = 0</td></tr>' +
        '<tr><td>Associative</td><td>A + (B + C) = (A + B) + C</td><td>A · (B · C) = (A · B) · C</td></tr>' +
        '<tr><td>Commutative</td><td>A + B = B + A</td><td>A · B = B · A</td></tr>' +
        '<tr><td>Absorption</td><td>A + (A · B) = A</td><td>A · (A + B) = A</td></tr>' +
        '</tbody></table>' +
        '<p>Associative is why you can drop brackets in a chain of the same operator; commutative is what lets you rearrange terms freely.</p>'
    },
    {
      spec: '2.1.3', lesson: 2,
      heading: 'De Morgan’s laws',
      points: [
        '<strong>Form 1:</strong> NOT(A + B) = <span class="ovl">A</span> · <span class="ovl">B</span> – NOT(A OR B) is the same as (NOT A) AND (NOT B).',
        '<strong>Form 2:</strong> NOT(A · B) = <span class="ovl">A</span> + <span class="ovl">B</span> – NOT(A AND B) is the same as (NOT A) OR (NOT B).',
        '<strong>Applying it in two steps:</strong> 1. change the operator (AND becomes OR, or OR becomes AND); 2. negate each variable either side of it.',
        'Example: NOT(A + B) → change + to · → negate A and B → <span class="ovl">A</span> · <span class="ovl">B</span>.'
      ]
    },
    {
      spec: '2.1.3', lesson: 3,
      heading: 'Proving absorption algebraically',
      html: '<table><thead><tr><th scope="col">A + (A · B)</th><th scope="col">Law</th></tr></thead><tbody>' +
        '<tr><td>= (A · 1) + (A · B)</td><td>Identity: A = A · 1</td></tr>' +
        '<tr><td>= A · (1 + B)</td><td>Distributive</td></tr>' +
        '<tr><td>= A · 1</td><td>Annulment: 1 + B = 1</td></tr>' +
        '<tr><td>= A</td><td>Identity: A · 1 = A</td></tr>' +
        '</tbody></table>' +
        '<table><thead><tr><th scope="col">A · (A + B)</th><th scope="col">Law</th></tr></thead><tbody>' +
        '<tr><td>= (A + 0) · (A + B)</td><td>Identity: A = A + 0</td></tr>' +
        '<tr><td>= A + (0 · B)</td><td>Distributive</td></tr>' +
        '<tr><td>= A + 0</td><td>Annulment: 0 · B = 0</td></tr>' +
        '<tr><td>= A</td><td>Identity: A + 0 = A</td></tr>' +
        '</tbody></table>' +
        '<p>The second proof is the mirror image of the first, with AND and OR swapped throughout. It also works with more terms: A · (A + B + C) = A · (A + (B + C)) by the associative law, which is A. Any A · (A + anything) collapses to A.</p>'
    },
    {
      spec: '2.1.3', lesson: 3,
      heading: 'Distributive law and factoring',
      points: [
        '<strong>Distributive (expanding):</strong> A · (X + Y) = A · X + A · Y. Multiply the outside term into every term inside the brackets, one at a time – it works the same way with a negated term outside: <span class="ovl">A</span> · (B + C) = <span class="ovl">A</span> · B + <span class="ovl">A</span> · C.',
        '<strong>The OR form:</strong> (A + X) · (A + Y) = A + (X · Y).',
        '<strong>Factoring</strong> is the reverse of distributive: X · Y + X · Z = X · (Y + Z). Both terms share X, so pull it outside the brackets. The factor doesn’t have to be the first variable you see.'
      ]
    },
    {
      spec: '2.1.3', lesson: 3,
      heading: 'Putting it together',
      html: '<table><thead><tr><th scope="col">X · Y + X · <span class="ovl">Y</span> + Y · <span class="ovl">Y</span></th><th scope="col">Law</th></tr></thead><tbody>' +
        '<tr><td>= X · Y + X · <span class="ovl">Y</span></td><td>Complement: Y · <span class="ovl">Y</span> = 0, drop the term</td></tr>' +
        '<tr><td>= X · (Y + <span class="ovl">Y</span>)</td><td>Factoring</td></tr>' +
        '<tr><td>= X · 1</td><td>Complement: Y + <span class="ovl">Y</span> = 1</td></tr>' +
        '<tr><td>= X</td><td>Identity: X · 1 = X</td></tr>' +
        '</tbody></table>' +
        '<p>One mark per correctly justified step: write one law per line, and name it.</p>'
    },
    {
      spec: '2.1.3', lesson: 3,
      heading: 'When De Morgan’s is the shortcut',
      points: [
        'NOT(A · B) + A = <span class="ovl">A</span> + <span class="ovl">B</span> + A (De Morgan’s) = 1 + <span class="ovl">B</span> (Complement: <span class="ovl">A</span> + A = 1) = 1 (Annulment).',
        'Without De Morgan’s an expression like this is stuck – you can’t simplify a NOT wrapped around two variables any other way.',
        'The mark for using De Morgan’s can be awarded even before you reach the final answer, so always show that line and name it.'
      ]
    }
  ],

  /* ===================================================== MISCONCEPTIONS (from the lessons) */
  misconceptions: [
    { spec: '2.1.1', lesson: 1, wrong: 'To write an expression from a truth table, use the rows where the output is 0.', right: 'Use only the rows where the output is 1: one AND term per 1-row, then OR the terms together.' },
    { spec: '2.1.2', lesson: 2, wrong: 'Decrypting XOR-encrypted data needs a different key or a different operation.', right: 'Use the same key and the same operation: ciphertext ⊕ key gives back the original data, because A ⊕ B ⊕ B = A.' },
    { spec: '2.1.3', lesson: 2, wrong: 'NOT(A · B) is the same as <span class="ovl">A</span> · <span class="ovl">B</span>.', right: 'Change the operator as well as negating each variable: NOT(A · B) = <span class="ovl">A</span> + <span class="ovl">B</span>.' }
  ],

  /* ===================================================== EXAM TECHNIQUE (from the lessons) */
  examTips: [
    { spec: '2.1.1', lesson: 1, text: 'Inputs first, then one column per NOT term and per operation – never jump straight to the full expression.' },
    { spec: '2.1.1', lesson: 1, text: 'Circle the 1-rows before you write anything when finding an expression from a table.' },
    { spec: '2.1.2', lesson: 2, text: 'For a masking question, show the register, the mask, the operation (AND) and the result, then state what the result tells you.' },
    { spec: '2.1.3', lesson: 3, text: 'One mark per correctly justified step: one law per line, and name the law – including where you used De Morgan’s.' }
  ],

  /* ============================================================== FLASHCARDS */
  flashcards: [
    /* 2.1.1 */
    { id: 'u3t2-211-fc1', spec: '2.1.1', lesson: 1, front: 'A ↑ B and A ↓ B?', back: 'NAND (NOT AND) and NOR (NOT OR).' },
    { id: 'u3t2-211-fc2', spec: '2.1.1', lesson: 1, front: 'When is A ↑ B equal to 0?', back: 'Only when both inputs are 1. Every other combination gives 1.' },
    { id: 'u3t2-211-fc3', spec: '2.1.1', lesson: 1, front: 'When is A ↓ B equal to 1?', back: 'Only when both inputs are 0. Any 1 among the inputs gives 0.' },
    { id: 'u3t2-211-fc4', spec: '2.1.1', lesson: 1, front: 'When is A ⊕ B equal to 1?', back: 'Only when the inputs differ.' },
    { id: 'u3t2-211-fc5', spec: '2.1.1', lesson: 1, front: 'Four steps to draw a truth table from an expression?', back: 'List every input combination; add a column per NOT term; work term by term; combine for the full expression.' },
    { id: 'u3t2-211-fc6', spec: '2.1.1', lesson: 1, front: 'Four steps to write an expression from a truth table?', back: 'Find the rows where the output is 1; write each as an AND term (NOT on any 0 input); OR the terms together; simplify if you can.' },
    /* 2.1.2 */
    { id: 'u3t2-212-fc1', spec: '2.1.2', lesson: 2, front: 'What is a mask?', back: 'A binary number used with a logical operator to identify or manipulate specific bits in a register.' },
    { id: 'u3t2-212-fc2', spec: '2.1.2', lesson: 2, front: 'AND with a mask: what do the 0s and 1s in the mask do?', back: 'Where the mask is 0 the result is forced to 0; where it is 1 the original bit passes through unchanged.' },
    { id: 'u3t2-212-fc3', spec: '2.1.2', lesson: 2, front: 'Two ways to clear a register?', back: 'AND it with an all-zero mask, or XOR it with itself.' },
    { id: 'u3t2-212-fc4', spec: '2.1.2', lesson: 2, front: 'How is XOR used to encrypt and decrypt?', back: 'Data ⊕ key = ciphertext. Ciphertext ⊕ the same key = the original data.' },
    { id: 'u3t2-212-fc5', spec: '2.1.2', lesson: 2, front: 'Why does XOR decryption work?', back: 'A ⊕ B ⊕ B = A – applying the same key twice cancels itself out. XOR is its own inverse.' },
    /* 2.1.3 */
    { id: 'u3t2-213-fc1', spec: '2.1.3', lesson: 2, front: 'Identity and annulment laws?', back: 'Identity: A + 0 = A, A · 1 = A. Annulment: A + 1 = 1, A · 0 = 0.' },
    { id: 'u3t2-213-fc2', spec: '2.1.3', lesson: 2, front: 'Idempotent and complement laws?', back: 'Idempotent: A + A = A, A · A = A. Complement: A + <span class="ovl">A</span> = 1, A · <span class="ovl">A</span> = 0.' },
    { id: 'u3t2-213-fc3', spec: '2.1.3', lesson: 2, front: 'Associative and commutative laws?', back: 'Associative: A + (B + C) = (A + B) + C, A · (B · C) = (A · B) · C. Commutative: A + B = B + A, A · B = B · A.' },
    { id: 'u3t2-213-fc4', spec: '2.1.3', lesson: 2, front: 'De Morgan’s laws?', back: 'NOT(A + B) = <span class="ovl">A</span> · <span class="ovl">B</span>. NOT(A · B) = <span class="ovl">A</span> + <span class="ovl">B</span>.' },
    { id: 'u3t2-213-fc5', spec: '2.1.3', lesson: 2, front: 'Two steps to apply De Morgan’s law?', back: '1. Change the operator (AND ↔ OR). 2. Negate each variable either side of it.' },
    { id: 'u3t2-213-fc6', spec: '2.1.3', lesson: 3, front: 'Absorption law?', back: 'A + (A · B) = A and A · (A + B) = A. Any A · (A + anything) collapses to A.' },
    { id: 'u3t2-213-fc7', spec: '2.1.3', lesson: 3, front: 'Prove A + (A · B) = A algebraically (the laws in order)?', back: 'Identity (A = A · 1), Distributive (A · (1 + B)), Annulment (1 + B = 1), Identity (A · 1 = A).' },
    { id: 'u3t2-213-fc8', spec: '2.1.3', lesson: 3, front: 'Distributive law – both forms?', back: 'A · (X + Y) = A · X + A · Y. (A + X) · (A + Y) = A + (X · Y).' },
    { id: 'u3t2-213-fc9', spec: '2.1.3', lesson: 3, front: 'What is factoring?', back: 'The reverse of distributive: X · Y + X · Z = X · (Y + Z) – pull the common factor outside the brackets.' },
    { id: 'u3t2-213-fc10', spec: '2.1.3', lesson: 3, front: 'How is a simplification question marked?', back: 'One mark per correctly justified step – each line with its law named. The De Morgan’s mark can be awarded before the final answer.' }
  ],

  /* =============================================================== QUESTIONS */
  questions: [
    /* ---------- 2.1.1 ---------- */
    {
      id: 'u3t2-211-q1', spec: '2.1.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'For which inputs is A ↑ B (NAND) equal to 0?',
      options: ['A = 1, B = 1', 'A = 0, B = 0', 'A = 0, B = 1', 'Never'],
      answer: 0,
      feedback: ['', 'That gives 1 – NAND is 0 only when both inputs are 1.', 'NAND gives 1 here.', 'NAND is 0 for exactly one combination.'],
      explanation: 'NAND is NOT AND: AND is 1 only for 1, 1, so NAND is 0 only for 1, 1.'
    },
    {
      id: 'u3t2-211-q2', spec: '2.1.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'For which inputs is A ↓ B (NOR) equal to 1?',
      options: ['A = 0, B = 0', 'A = 1, B = 1', 'A = 1, B = 0', 'Whenever the inputs differ'],
      answer: 0,
      feedback: ['', 'Any 1 among the inputs makes NOR 0.', 'Any 1 among the inputs makes NOR 0.', 'That describes XOR.'],
      explanation: 'NOR is NOT OR: OR is 0 only for 0, 0, so NOR is 1 only for 0, 0.'
    },
    {
      id: 'u3t2-211-q3', spec: '2.1.1', lesson: 1, type: 'input', skill: 'application',
      question: 'Give the NOR output column for the rows A, B = 00, 01, 10, 11 (four digits, in order).',
      accept: ['1000'],
      ignoreSpaces: true,
      explanation: 'OR gives 0, 1, 1, 1; NOR flips every value: 1, 0, 0, 0.'
    },
    {
      id: 'u3t2-211-q4', spec: '2.1.1', lesson: 1, type: 'input', skill: 'application',
      question: 'Give the NAND output column for the rows A, B = 00, 01, 10, 11 (four digits, in order).',
      accept: ['1110'],
      ignoreSpaces: true,
      explanation: 'AND gives 0, 0, 0, 1; NAND flips every value: 1, 1, 1, 0.'
    },
    {
      id: 'u3t2-211-q5', spec: '2.1.1', lesson: 1, type: 'input', skill: 'application',
      question: 'Give the output column for <code>(A + B) · <span class="ovl">C</span></code> for the rows A, B, C = 000 to 111 (eight digits, in order).',
      accept: ['00101010'],
      ignoreSpaces: true,
      explanation: 'A + B is 0, 0, 1, 1, 1, 1, 1, 1 and <span class="ovl">C</span> is 1, 0, 1, 0, 1, 0, 1, 0. AND them: 0, 0, 1, 0, 1, 0, 1, 0.'
    },
    {
      id: 'u3t2-211-q6', spec: '2.1.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A 2-input truth table has output 1 only in the rows A, B = 0, 1 and A, B = 1, 0. Which expression does it represent?',
      options: ['Ā · B + A · B̄', 'A · B + Ā · B̄', 'Ā + B', 'A · B̄'],
      answer: 0,
      feedback: ['', 'Those are the rows where the output is 0.', 'Write one AND term for each 1-row.', 'That only covers one of the two 1-rows.'],
      explanation: 'Row 0, 1 → <span class="ovl">A</span> · B; row 1, 0 → A · <span class="ovl">B</span>; OR them together. (This is the XOR pattern.)'
    },
    {
      id: 'u3t2-211-q7', spec: '2.1.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'Which AND term represents the row A = 1, B = 0, C = 1 of a truth table?',
      options: ['A · B̄ · C', 'Ā · B · C̄', 'A + B̄ + C', 'A · B · C'],
      answer: 0,
      feedback: ['', 'Only put a NOT on the inputs that are 0.', 'Each row is an AND term, not an OR.', 'B is 0 in this row, so it needs a NOT.'],
      explanation: 'AND the inputs together, with a NOT on any input that is 0 in that row.'
    },
    {
      id: 'u3t2-211-q8', spec: '2.1.1', lesson: 1, type: 'mcq', skill: 'technique',
      question: 'When writing a Boolean expression from a truth table, which rows do you use?',
      options: ['Only the rows where the output is 1', 'Only the rows where the output is 0', 'Every row', 'The first and last rows'],
      answer: 0,
      feedback: ['', 'Ignore the 0-rows.', 'Only the 1-rows matter.', 'Only the 1-rows matter.'],
      explanation: 'Circle the 1-rows first, write one AND term per 1-row, then OR them together.'
    },
    {
      id: 'u3t2-211-q9', spec: '2.1.1', lesson: 1, type: 'mcq', skill: 'technique',
      question: 'You are drawing a truth table for <code><span class="ovl">A</span> · B + C</code>. Which columns should you write, in order?',
      options: ['A, B, C, then Ā, then Ā · B, then the full expression', 'A, B, C, then the full expression straight away', 'The full expression first, then the inputs', 'Ā · B + C only'],
      answer: 0,
      feedback: ['', 'Never jump straight to the full expression.', 'Inputs come first.', 'You need every input combination first.'],
      explanation: 'Inputs first, then NOT columns, then term by term, then the full expression.'
    },
    /* ---------- 2.1.2 ---------- */
    {
      id: 'u3t2-212-q1', spec: '2.1.2', lesson: 2, type: 'mcq', skill: 'recall',
      question: 'What is a mask?',
      options: ['A binary number used with a logical operator to identify or manipulate specific bits in a register', 'A key used to encrypt a whole file', 'A register that has been cleared', 'A truth table for AND'],
      answer: 0,
      feedback: ['', 'That’s an encryption key.', 'A mask is applied to a register; it isn’t the register.', 'A mask is a binary number, not a table.'],
      explanation: 'A mask picks out the bits you care about; AND forces every other bit to 0.'
    },
    {
      id: 'u3t2-212-q2', spec: '2.1.2', lesson: 2, type: 'input', skill: 'application',
      question: 'You want to find the 2nd most significant bit of the register <code>01011100</code> using AND. What mask do you use? Give 8 bits.',
      accept: ['01000000'],
      ignoreSpaces: true,
      explanation: 'A 1 in the position you want to look at, 0 everywhere else. 01011100 AND 01000000 = 01000000, so the bit is 1.'
    },
    {
      id: 'u3t2-212-q3', spec: '2.1.2', lesson: 2, type: 'input', skill: 'application',
      question: 'Use AND with the mask <code>00001111</code> to extract the least significant 4 bits of <code>10101101</code>. Give the 8-bit result.',
      accept: ['00001101'],
      ignoreSpaces: true,
      explanation: 'Where the mask is 0 the result is 0; where it is 1 the bit passes through: 00001101.'
    },
    {
      id: 'u3t2-212-q4', spec: '2.1.2', lesson: 2, type: 'mcq', skill: 'recall',
      question: 'Which of these clears the register <code>01110110</code> to all zeros?',
      options: ['XOR it with 01110110', 'OR it with 00000000', 'AND it with 11111111', 'XOR it with 00000000'],
      answer: 0,
      feedback: ['', 'OR with 0 leaves every bit unchanged.', 'AND with 1 leaves every bit unchanged.', 'XOR with 0 leaves every bit unchanged.'],
      explanation: 'XOR any value with itself and every bit cancels to 0. AND with 00000000 also works.'
    },
    {
      id: 'u3t2-212-q5', spec: '2.1.2', lesson: 2, type: 'input', skill: 'application',
      question: 'Encrypt the data <code>01010101</code> with the key <code>00111100</code> using XOR. Give the 8-bit ciphertext.',
      accept: ['01101001'],
      ignoreSpaces: true,
      explanation: 'XOR bit by bit – 1 where the bits differ: 01101001.'
    },
    {
      id: 'u3t2-212-q6', spec: '2.1.2', lesson: 2, type: 'input', skill: 'application',
      question: 'The ciphertext <code>10011100</code> was made by XOR with the key <code>11110000</code>. Decrypt it. Give the 8-bit original data.',
      accept: ['01101100'],
      ignoreSpaces: true,
      explanation: 'XOR the ciphertext with the same key: 10011100 ⊕ 11110000 = 01101100.'
    },
    {
      id: 'u3t2-212-q7', spec: '2.1.2', lesson: 2, type: 'mcq', skill: 'recall',
      question: 'Why does XOR-ing the ciphertext with the same key give back the original data?',
      options: ['A ⊕ B ⊕ B = A – the key cancels itself out', 'XOR always gives 0', 'The key is stored inside the ciphertext', 'XOR reverses the order of the bits'],
      answer: 0,
      feedback: ['', 'XOR gives 1 where bits differ.', 'The key is known only to sender and recipient.', 'XOR works bit by bit; it doesn’t reorder anything.'],
      explanation: 'XOR is its own inverse: applying the same key twice cancels itself out.'
    },
    {
      id: 'u3t2-212-q8', spec: '2.1.2', lesson: 2, type: 'mcq', skill: 'technique',
      question: 'A question asks you to use a mask to find the state of one bit. Which answer earns full marks?',
      options: ['The mask, the operation (AND) and the result, then the bit’s value', 'Just the bit’s value', 'The mask only', 'A truth table for AND'],
      answer: 0,
      feedback: ['', 'The working earns most of the marks.', 'You also need the operation and the result.', 'Show the mask applied to this register.'],
      explanation: 'Marks are for using an AND mask, the correct result, and stating the value of the bit.'
    },
    /* ---------- 2.1.3 ---------- */
    {
      id: 'u3t2-213-q1', spec: '2.1.3', lesson: 2, type: 'mcq', skill: 'recall',
      question: 'Which law is A · <span class="ovl">A</span> = 0?',
      options: ['Complement', 'Annulment', 'Identity', 'Idempotent'],
      answer: 0,
      feedback: ['', 'Annulment is A · 0 = 0.', 'Identity is A · 1 = A.', 'Idempotent is A · A = A.'],
      explanation: 'A and its NOT together always resolve: A · <span class="ovl">A</span> = 0 and A + <span class="ovl">A</span> = 1.'
    },
    {
      id: 'u3t2-213-q2', spec: '2.1.3', lesson: 2, type: 'mcq', skill: 'recall',
      question: 'Which law is A + 1 = 1?',
      options: ['Annulment', 'Identity', 'Complement', 'Absorption'],
      answer: 0,
      feedback: ['', 'Identity is A + 0 = A.', 'Complement involves <span class="ovl">A</span>.', 'Absorption is A + A · B = A.'],
      explanation: 'Annulment: combining with 1 (OR) or 0 (AND) forces the result.'
    },
    {
      id: 'u3t2-213-q3', spec: '2.1.3', lesson: 2, type: 'mcq', skill: 'application',
      question: 'Apply De Morgan’s law to NOT(P + Q).',
      options: ['P̄ · Q̄', 'P̄ + Q̄', 'P · Q', 'P̄ + Q'],
      answer: 0,
      feedback: ['', 'Change the operator too: + becomes ·.', 'Negate each variable as well.', 'Negate both variables.'],
      explanation: 'Step 1: change + to ·. Step 2: negate each variable. NOT(P + Q) = <span class="ovl">P</span> · <span class="ovl">Q</span>.'
    },
    {
      id: 'u3t2-213-q4', spec: '2.1.3', lesson: 2, type: 'mcq', skill: 'application',
      question: 'Apply De Morgan’s law to NOT(X · Y).',
      options: ['X̄ + Ȳ', 'X̄ · Ȳ', 'X + Y', 'X̄ · Y'],
      answer: 0,
      feedback: ['', 'Change the operator: · becomes +.', 'Negate each variable as well.', 'Change the operator and negate both variables.'],
      explanation: 'NOT(X AND Y) is the same as (NOT X) OR (NOT Y).'
    },
    {
      id: 'u3t2-213-q5', spec: '2.1.3', lesson: 2, type: 'mcq', skill: 'technique',
      question: 'How do you prove a Boolean law, such as De Morgan’s, with a truth table?',
      options: ['Build columns for both sides and show they match on every row', 'Show they match on the first row', 'Simplify one side until it looks like the other', 'Write out the law twice'],
      answer: 0,
      feedback: ['', 'They must match on every row.', 'That is an algebraic proof, not a truth-table proof.', 'That doesn’t prove anything.'],
      explanation: 'Compare the output columns for both sides – if they match on every row, the two sides are equal.'
    },
    {
      id: 'u3t2-213-q6', spec: '2.1.3', lesson: 3, type: 'mcq', skill: 'recall',
      question: 'Which law is used in the step <code>A · (1 + B)</code> → <code>A · 1</code>?',
      options: ['Annulment', 'Identity', 'Complement', 'Distributive'],
      answer: 0,
      feedback: ['', 'Identity would be A · 1 → A.', 'There is no <span class="ovl">B</span> here.', 'Nothing is being expanded.'],
      explanation: '1 + B = 1 is annulment.'
    },
    {
      id: 'u3t2-213-q7', spec: '2.1.3', lesson: 3, type: 'mcq', skill: 'application',
      question: 'Expand <code>P · (Q + <span class="ovl">R</span>)</code>.',
      options: ['P · Q + P · R̄', 'P · Q + R̄', 'P + Q · R̄', 'P · Q · R̄'],
      answer: 0,
      feedback: ['', 'Multiply P into every term inside the brackets.', 'That uses the wrong operators.', 'The bracket contains an OR.'],
      explanation: 'Distributive: A · (X + Y) = A · X + A · Y.'
    },
    {
      id: 'u3t2-213-q8', spec: '2.1.3', lesson: 3, type: 'mcq', skill: 'application',
      question: 'Factorise <code>M · N + M · K</code>.',
      options: ['M · (N + K)', 'M + N · K', '(M + N) · K', 'M · N · K'],
      answer: 0,
      feedback: ['', 'Factoring keeps the AND: M · (…).', 'The common factor is M.', 'The terms are ORed, so a bracket is needed.'],
      explanation: 'Both terms share M, so pull it outside the brackets.'
    },
    {
      id: 'u3t2-213-q9', spec: '2.1.3', lesson: 3, type: 'input', skill: 'application',
      question: 'Simplify <code>C · (C + D + E)</code>. Give the final answer.',
      accept: ['C'],
      explanation: 'C · (C + (D + E)) by the associative law, then absorption: any C · (C + anything) collapses to C.'
    },
    {
      id: 'u3t2-213-q10', spec: '2.1.3', lesson: 3, type: 'input', skill: 'application',
      question: 'Simplify <code>NOT(P · Q) + Q</code>. Give the final answer.',
      accept: ['1'],
      explanation: '= <span class="ovl">P</span> + <span class="ovl">Q</span> + Q (De Morgan’s) = <span class="ovl">P</span> + 1 (Complement) = 1 (Annulment).'
    },
    {
      id: 'u3t2-213-q11', spec: '2.1.3', lesson: 3, type: 'mcq', skill: 'application',
      question: 'Simplify <code>(<span class="ovl">A</span> + B) · (<span class="ovl">A</span> + <span class="ovl">B</span>)</code>.',
      options: ['Ā', 'B', '1', 'Ā · B'],
      answer: 0,
      feedback: ['', 'Use (A + X) · (A + Y) = A + (X · Y).', 'B · <span class="ovl">B</span> = 0, not 1.', 'Check the OR form of the distributive law.'],
      explanation: '= <span class="ovl">A</span> + (B · <span class="ovl">B</span>) (Distributive) = <span class="ovl">A</span> + 0 (Complement) = <span class="ovl">A</span> (Identity).'
    },
    {
      id: 'u3t2-213-q12', spec: '2.1.3', lesson: 3, type: 'mcq', skill: 'application',
      question: 'Simplify <code>B · NOT(A · B)</code>.',
      options: ['Ā · B', '0', 'B', 'Ā + B̄'],
      answer: 0,
      feedback: ['', 'Only the B · <span class="ovl">B</span> term becomes 0.', 'Apply De Morgan’s first, then expand.', 'That is only the first step.'],
      explanation: '= B · (<span class="ovl">A</span> + <span class="ovl">B</span>) (De Morgan’s) = B · <span class="ovl">A</span> + B · <span class="ovl">B</span> (Distributive) = B · <span class="ovl">A</span> + 0 (Complement) = <span class="ovl">A</span> · B (Identity, Commutative).'
    },
    {
      id: 'u3t2-213-q13', spec: '2.1.3', lesson: 3, type: 'mcq', skill: 'technique',
      question: 'A student writes the correct final answer to a 4-mark simplification, but shows no steps. What do they get?',
      options: ['Very little – marks are for each correctly justified step', 'Full marks for the right answer', 'Full marks if a truth table is added', 'Half marks'],
      answer: 0,
      feedback: ['', 'The mark scheme awards one mark per justified step.', 'Simplification marks are for algebraic steps with laws named.', 'Marks are per step, not halved.'],
      explanation: 'One mark per correctly justified step: one law per line, and name the law.'
    }
  ],

  /* ============================================================== EXAM-STYLE */
  exam: [
    {
      id: 'u3t2-211-e1', spec: '2.1.1', lesson: 1, marks: 4,
      question: 'Complete a truth table for A ↓ B, NOT(A ↓ B) and A · NOT(A ↓ B) for all values of A and B.',
      markPoints: [
        'All four A, B combinations used: 00, 01, 10, 11.',
        'A ↓ B: 1, 0, 0, 0.',
        'NOT(A ↓ B): 0, 1, 1, 1.',
        'A · NOT(A ↓ B): 0, 0, 1, 1.'
      ],
      technique: 'Work left to right, one column per operation.'
    },
    {
      id: 'u3t2-211-e2', spec: '2.1.1', lesson: 1, marks: 4,
      question: 'Draw a truth table to show the value of R for all possible values of A, B and C, where <code>R = (A + B) · <span class="ovl">C</span></code>.',
      markPoints: [
        'All 8 input combinations listed, 000 to 111.',
        'Correct A + B column: 0, 0, 1, 1, 1, 1, 1, 1.',
        'Correct <span class="ovl">C</span> column: 1, 0, 1, 0, 1, 0, 1, 0.',
        'Correct R column: 0, 0, 1, 0, 1, 0, 1, 0.'
      ]
    },
    {
      id: 'u3t2-211-e3', spec: '2.1.1', lesson: 1, marks: 2,
      context: 'A truth table for inputs A, B and C has output q = 1 only in the rows 001, 100 and 101.',
      question: 'Write q as a Boolean expression.',
      markPoints: [
        'One AND term per 1-row: <span class="ovl">A</span> · <span class="ovl">B</span> · C, A · <span class="ovl">B</span> · <span class="ovl">C</span> and A · <span class="ovl">B</span> · C.',
        'Terms ORed together: q = <span class="ovl">A</span> · <span class="ovl">B</span> · C + A · <span class="ovl">B</span> · <span class="ovl">C</span> + A · <span class="ovl">B</span> · C.'
      ],
      technique: 'Writing the ORed terms answers the question; simplifying is a bonus.'
    },
    {
      id: 'u3t2-212-e1', spec: '2.1.2', lesson: 2, marks: 3,
      question: 'Using an appropriate mask and logical operation, determine the state of the 4th most significant bit of the register <code>10010110</code>.',
      markPoints: [
        'Mask 00010000, using AND.',
        'Result: 00010000.',
        'The result is not zero, so the 4th most significant bit is 1.'
      ]
    },
    {
      id: 'u3t2-212-e2', spec: '2.1.2', lesson: 2, marks: 3,
      question: 'Design a mask and use it to show how a logical operation can extract the most significant 4 bits of the register <code>01011011</code>.',
      markPoints: [
        'Mask 11110000 (1s in bits 7–4, 0s in bits 3–0).',
        'AND applied to the register.',
        'Result 01010000 – the most significant 4 bits are 0101.'
      ]
    },
    {
      id: 'u3t2-212-e3', spec: '2.1.2', lesson: 2, marks: 4,
      question: 'Describe how XOR can be used to encrypt the data <code>00101101</code> with the key <code>10110011</code> and then decrypt it. Show the ciphertext.',
      markPoints: [
        'XOR the data with the key to give the ciphertext.',
        'Ciphertext: 10011110.',
        'XOR the ciphertext with the same key: 10011110 ⊕ 10110011 = 00101101.',
        'This recovers the original data because A ⊕ B ⊕ B = A (XOR is its own inverse).'
      ]
    },
    {
      id: 'u3t2-213-e1', spec: '2.1.3', lesson: 2, marks: 3,
      question: 'Use a truth table to prove De Morgan’s law NOT(A · B) = <span class="ovl">A</span> + <span class="ovl">B</span>.',
      markPoints: [
        'Correct A · B column (0, 0, 0, 1) and NOT(A · B) column (1, 1, 1, 0).',
        'Correct <span class="ovl">A</span> (1, 1, 0, 0) and <span class="ovl">B</span> (1, 0, 1, 0) columns.',
        'Correct <span class="ovl">A</span> + <span class="ovl">B</span> column (1, 1, 1, 0), matching NOT(A · B) on every row.'
      ]
    },
    {
      id: 'u3t2-213-e2', spec: '2.1.3', lesson: 3, marks: 4,
      question: 'Prove algebraically that <code>A · (A + B) = A</code>, naming the law used at each step.',
      markPoints: [
        '= (A + 0) · (A + B) (Identity).',
        '= A + (0 · B) (Distributive).',
        '= A + 0 (Annulment).',
        '= A (Identity).'
      ],
      technique: 'This is the mirror image of the proof of A + (A · B) = A.'
    },
    {
      id: 'u3t2-213-e3', spec: '2.1.3', lesson: 3, marks: 4,
      question: 'Simplify <code>B · NOT(A · B)</code> using De Morgan’s law and Boolean identities. Identify where you have used De Morgan’s law.',
      markPoints: [
        '= B · (<span class="ovl">A</span> + <span class="ovl">B</span>) (De Morgan’s).',
        '= B · <span class="ovl">A</span> + B · <span class="ovl">B</span> (Distributive).',
        '= B · <span class="ovl">A</span> + 0 (Complement).',
        '= <span class="ovl">A</span> · B (Identity).'
      ],
      technique: 'The De Morgan’s mark can be awarded even before the final answer – show that line and name it.'
    },
    {
      id: 'u3t2-213-e4', spec: '2.1.3', lesson: 3, marks: 3,
      question: 'Simplify <code>P · (P + Q) + Q · (P + R)</code>, naming each law.',
      markPoints: [
        '= P + Q · (P + R) (Absorption: P · (P + Q) = P).',
        '= P + Q · P + Q · R (Distributive).',
        '= P + Q · R (Absorption: P + P · Q = P).'
      ]
    }
  ],

  /* ================================================================= TRACING */
  traces: [
    {
      id: 'u3t2-211-t1', spec: '2.1.1', lesson: 1,
      title: 'Truth table: NAND and NOR',
      intro: '<p>Build NAND and NOR from AND and OR: work out each column, then flip it. Use 0 and 1.</p>',
      code: 'A ↑ B = NOT(A · B)    A ↓ B = NOT(A + B)',
      columns: ['A', 'B', 'A·B', 'A↑B', 'A+B', 'A↓B'],
      rows: [
        ['0', '0', '0', '1', '0', '1'],
        ['0', '1', '0', '1', '1', '0'],
        ['1', '0', '0', '1', '1', '0'],
        ['1', '1', '1', '0', '1', '0']
      ],
      given: [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [2, 1], [3, 0], [3, 1]],
      explanation: 'NAND is the AND column flipped (0 only for 1, 1). NOR is the OR column flipped (1 only for 0, 0).'
    },
    {
      id: 'u3t2-211-t2', spec: '2.1.1', lesson: 1,
      title: 'Truth table: Q = A · B̄ + C',
      intro: '<p>Use the four steps: inputs, the NOT column, the AND term, then the full expression. Use 0 and 1.</p>',
      code: 'Q = A · B̄ + C',
      columns: ['A', 'B', 'C', 'B̄', 'A·B̄', 'Q'],
      rows: [
        ['0', '0', '0', '1', '0', '0'],
        ['0', '0', '1', '1', '0', '1'],
        ['0', '1', '0', '0', '0', '0'],
        ['0', '1', '1', '0', '0', '1'],
        ['1', '0', '0', '1', '1', '1'],
        ['1', '0', '1', '1', '1', '1'],
        ['1', '1', '0', '0', '0', '0'],
        ['1', '1', '1', '0', '0', '1']
      ],
      given: [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2], [3, 0], [3, 1], [3, 2], [4, 0], [4, 1], [4, 2], [5, 0], [5, 1], [5, 2], [6, 0], [6, 1], [6, 2], [7, 0], [7, 1], [7, 2]],
      explanation: 'A · B̄ is 1 only when A = 1 and B = 0 (rows 100 and 101). Q is 1 whenever A · B̄ is 1 or C is 1.'
    },
    {
      id: 'u3t2-212-t1', spec: '2.1.2', lesson: 2,
      title: 'XOR encryption and decryption',
      intro: '<p>Encrypt the data with the key using XOR, bit by bit. Then XOR the ciphertext with the same key to decrypt it.</p>',
      code: 'ciphertext = data ⊕ key    data = ciphertext ⊕ key',
      columns: ['Bit', 'Data', 'Key', 'Ciphertext', 'Decrypted'],
      rows: [
        ['7', '1', '0', '1', '1'],
        ['6', '1', '1', '0', '1'],
        ['5', '0', '1', '1', '0'],
        ['4', '0', '0', '0', '0'],
        ['3', '1', '0', '1', '1'],
        ['2', '0', '1', '1', '0'],
        ['1', '1', '1', '0', '1'],
        ['0', '0', '0', '0', '0']
      ],
      given: [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2], [3, 0], [3, 1], [3, 2], [4, 0], [4, 1], [4, 2], [5, 0], [5, 1], [5, 2], [6, 0], [6, 1], [6, 2], [7, 0], [7, 1], [7, 2]],
      explanation: 'Data 11001010 ⊕ key 01100110 = ciphertext 10101100. XOR with the same key again gives back 11001010, because A ⊕ B ⊕ B = A.'
    },
    {
      id: 'u3t2-213-t1', spec: '2.1.3', lesson: 2,
      title: 'Prove De Morgan’s law: NOT(A · B) = Ā + B̄',
      intro: '<p>Build both sides of the law and compare the two output columns. Use 0 and 1.</p>',
      code: 'NOT(A · B) = Ā + B̄',
      columns: ['A', 'B', 'A·B', 'NOT(A·B)', 'Ā', 'B̄', 'Ā+B̄'],
      rows: [
        ['0', '0', '0', '1', '1', '1', '1'],
        ['0', '1', '0', '1', '1', '0', '1'],
        ['1', '0', '0', '1', '0', '1', '1'],
        ['1', '1', '1', '0', '0', '0', '0']
      ],
      given: [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [2, 1], [3, 0], [3, 1]],
      explanation: 'The NOT(A·B) and Ā+B̄ columns match on every row (1, 1, 1, 0), so the two sides are equal.'
    }
  ]
});
