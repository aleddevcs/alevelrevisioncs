/*
 * Revision: Unit 1, Topic 6 – Organisation of data.
 * Written only from the Topic 6 lesson resources (resources/unit1/topic6), Lessons 1–3: the slides,
 * Teams posts, notes and practice pages. Items are in specification order; every item has `spec` and `lesson`.
 * The slides print only "Spec 6", so the 6.1.x codes are inferred from the lesson objectives (see data/course/unit1.js).
 * Practice questions are original: past-paper questions and mark schemes are not copied.
 */
RS.content.registerTopic({
  id: 'u1-t6',
  unit: 1,
  topic: 6,
  title: 'Organisation of data',
  icon: 'database',
  colour: 'green',
  summary: 'Files, records, fields and key fields; fixed and variable length records; file design; serial, sequential, indexed sequential and direct access; master and transaction files; batch processing; backups, generations, transaction logs and archiving; hashing, collisions and overflow; validation and verification.',
  keywords: ['file', 'record', 'field', 'key field', 'primary key', 'fixed length', 'variable length', 'truncation', 'file design', 'serial', 'sequential', 'indexed sequential', 'index', 'direct access', 'random access', 'master file', 'transaction file', 'update', 'temporary file', 'error file', 'batch processing', 'backup', 'generations', 'grandfather father son', 'transaction log', 'access rights', 'archive', 'archiving', 'hashing', 'MOD', 'collision', 'overflow area', 'reorganise', 'validation', 'verification', 'presence check', 'range check', 'format check', 'length check', 'type check', 'look-up check', 'check digit', 'double entry', 'visual check'],
  specRefs: [
    'Lesson 1 – 6.1.1 files, records, fields and key fields; 6.1.2 fixed and variable length records; 6.1.3 file design; 6.1.4 serial, sequential, indexed sequential and direct access',
    'Lesson 2 – 6.1.5 master and transaction files, updating and adding records; 6.1.6 batch processing; 6.1.7 file security and archiving',
    'Lesson 3 – 6.1.3 file design with validation; 6.1.8 hashing, collisions, overflow and reorganising; 6.1.9 validation and verification'
  ],

  /* =================================================================== NOTES */
  notes: [
    /* ---------- 6.1.1 ---------- */
    {
      spec: '6.1.1', lesson: 1,
      heading: 'Why programs need files',
      points: [
        'Data held in RAM (variables and arrays) is <strong>lost</strong> when the program ends or the power goes off.',
        'A file is stored on <strong>secondary storage</strong>, so the data is kept permanently and can be reused, shared and processed later.',
        'Files are at the heart of data processing: payroll, utility bills, stock control and exam results all depend on them.',
        'A file is Topic 5’s records, stored permanently.'
      ]
    },
    {
      spec: '6.1.1', lesson: 1,
      heading: 'File, record, field and key field',
      html: '<table><thead><tr><th scope="col">Term</th><th scope="col">Meaning</th><th scope="col">Example (a club’s member file)</th></tr></thead><tbody>' +
        '<tr><td>File</td><td>A collection of related records</td><td>All the members</td></tr>' +
        '<tr><td>Record</td><td>All the data about one entity (one row)</td><td>One member</td></tr>' +
        '<tr><td>Field</td><td>One item of data within a record</td><td>Surname</td></tr>' +
        '<tr><td>Key field</td><td>A field that is unique for each record, so it identifies that record</td><td>MemberID</td></tr>' +
        '</tbody></table>'
    },
    /* ---------- 6.1.2 ---------- */
    {
      spec: '6.1.2', lesson: 1,
      heading: 'Fixed vs variable length records: learn them as pairs',
      html: '<table><thead><tr><th scope="col">Fixed length records…</th><th scope="col">…whereas variable length records…</th></tr></thead><tbody>' +
        '<tr><td>have the same number of bytes and fields in each record</td><td>have a different number of bytes or fields in each record</td></tr>' +
        '<tr><td>are easier to program: the space needed can be calculated</td><td>make it harder to calculate how much space is needed</td></tr>' +
        '<tr><td>are quicker to read and write: start and end positions are known</td><td>are slower: start and end positions are worked out at read/write time</td></tr>' +
        '<tr><td>waste storage: short values are padded with blank space</td><td>save storage: no blank space</td></tr>' +
        '<tr><td>truncate values that are too long for the field</td><td>avoid truncation: fields extend to fit the data</td></tr>' +
        '</tbody></table>' +
        '<p><strong>Careful:</strong> variable length records need field separators and an end-of-record marker, and these cost space too.</p>'
    },
    {
      spec: '6.1.2', lesson: 1,
      heading: 'Choosing fixed or variable length fields',
      points: [
        'Ask: <strong>is this data always the same length?</strong>',
        '<strong>Fixed length</strong> suits data that is always the same length: date of birth (8 characters), National Insurance number, telephone number.',
        '<strong>Variable length</strong> suits data whose length varies a lot: surname, address, a product description.',
        'Size of a fixed length record = the sum of its field lengths. Size of the file = record size × number of records.'
      ]
    },
    /* ---------- 6.1.3 ---------- */
    {
      spec: '6.1.3', lesson: 1,
      heading: 'Designing a file',
      html: '<p>For each field: give it a clear name, choose a data type, decide fixed or variable length, and decide whether it is the key field.</p>' +
        '<table><thead><tr><th scope="col">Field name</th><th scope="col">Data type</th><th scope="col">Length</th><th scope="col">Key field?</th></tr></thead><tbody>' +
        '<tr><td>MemberID</td><td>String</td><td>5 (fixed)</td><td>Yes</td></tr>' +
        '<tr><td>Surname</td><td>String</td><td>Variable</td><td>No</td></tr>' +
        '<tr><td>DOB</td><td>Date</td><td>8 (fixed)</td><td>No</td></tr>' +
        '<tr><td>Phone</td><td>String</td><td>11 (fixed)</td><td>No</td></tr>' +
        '<tr><td>MembershipPaid</td><td>Boolean</td><td>1</td><td>No</td></tr>' +
        '</tbody></table>' +
        '<p>A phone number is a <strong>string</strong>: it has a leading 0 and no arithmetic is done on it.</p>'
    },
    {
      spec: '6.1.3', lesson: 3,
      heading: 'Designing a master and a transaction file together',
      points: [
        'Mark the <strong>primary key</strong> of the master file, e.g. MemberID.',
        'The transaction file must include the <strong>same key field</strong>, so each transaction can be matched to its master record.',
        'Suggest a validation check for fields in each file, e.g. a format check on MemberID, a look-up check on MembershipType, a range check on the minutes of a visit.',
        'Use a different check for each field when a question asks for different checks.'
      ]
    },
    /* ---------- 6.1.4 ---------- */
    {
      spec: '6.1.4', lesson: 1,
      heading: 'Four ways to organise a file',
      html: '<table><thead><tr><th scope="col">Organisation</th><th scope="col">How records are stored</th><th scope="col">Typical use</th></tr></thead><tbody>' +
        '<tr><td>Serial</td><td>In the order they were added</td><td>Transaction file, log</td></tr>' +
        '<tr><td>Sequential</td><td>In order of the key field</td><td>Master file processed in order</td></tr>' +
        '<tr><td>Indexed sequential</td><td>Sequential, plus an index of locations</td><td>Stock file: batch runs and single look-ups</td></tr>' +
        '<tr><td>Direct (random)</td><td>Location calculated from the key</td><td>Booking system: fast single look-ups</td></tr>' +
        '</tbody></table>'
    },
    {
      spec: '6.1.4', lesson: 1,
      heading: 'Searching: serial, sequential and indexed sequential',
      points: [
        '<strong>Serial:</strong> to show a key is missing, every record must be read. Adding a record is easy: append it to the end.',
        '<strong>Sequential:</strong> the search can stop as soon as it passes where the key would be. Adding a record means inserting it in key order (Lesson 2).',
        '<strong>Sequential is ideal when every record is processed in order</strong>: it is read from beginning to end and no storage is needed for an index.',
        '<strong>Indexed sequential:</strong> a separate index holds the location of each block of records. Read the index, jump to the right block, then read through that block. This gives fast access to one record while the file can still be read in key order.',
        'The index needs <strong>reorganising</strong> from time to time as records are added.',
        'With 1,000 records: serial and sequential take about 500 reads on average; indexed sequential takes the index plus one block; direct access usually takes 1 read.'
      ]
    },
    /* ---------- 6.1.5 ---------- */
    {
      spec: '6.1.5', lesson: 2,
      heading: 'Master files and transaction files',
      html: '<table><thead><tr><th scope="col"></th><th scope="col">Master file</th><th scope="col">Transaction file</th></tr></thead><tbody>' +
        '<tr><th scope="row">Holds</th><td>The main, long-term data about each entity</td><td>Changes or events collected over a period</td></tr>' +
        '<tr><th scope="row">Lifetime</th><td>Permanent; changes slowly</td><td>Temporary: no longer needed once the master is updated</td></tr>' +
        '<tr><th scope="row">Organisation</th><td>Sequential (key field order)</td><td>Serial (the order things happened)</td></tr>' +
        '<tr><th scope="row">Payroll</th><td>Employee details, pay rate, pay to date</td><td>Hours worked this week</td></tr>' +
        '<tr><th scope="row">Utility bills</th><td>Customer details, usage to date</td><td>Energy usage readings</td></tr>' +
        '<tr><th scope="row">Library</th><td>Member details, books on loan</td><td>Loans and returns today</td></tr>' +
        '</tbody></table>'
    },
    {
      spec: '6.1.5', lesson: 2,
      heading: 'Updating a master file',
      points: [
        '<strong>Inputs:</strong> the old master file (sequential) and the <strong>sorted</strong> transaction file.',
        '<strong>Process:</strong> the update program compares the two files record by record, in key order.',
        '<strong>Outputs:</strong> a new master file, documents (e.g. payslips or bills) and an error file.',
        'Master key smaller → no transaction for it: copy the record unchanged. Keys match → update the record and produce the document. Transaction key smaller → no master record for it: write it to the error file.',
        '<strong>Why sort first?</strong> Then both files are read once, side by side. Unsorted, the program would have to search the whole master file again for every transaction.'
      ]
    },
    {
      spec: '6.1.5', lesson: 2,
      heading: 'Adding a record to a sequential file',
      points: [
        'Records are stored one after another, so there is no gap to put a new record in: the file must be rewritten using a <strong>temporary file</strong>.',
        '1. Copy records from the original file to the temporary file until the insertion point is found (the first key bigger than the new key).',
        '2. Write the new record to the temporary file.',
        '3. Copy the rest of the original file across.',
        '4. If the new key is bigger than every key, it is written at the end.',
        '5. The temporary file replaces the original file.'
      ]
    },
    /* ---------- 6.1.6 ---------- */
    {
      spec: '6.1.6', lesson: 2,
      heading: 'Batch processing',
      points: [
        'Data is collected over a period, then processed together in one single operation – e.g. time sheets collected all week, then payroll is run.',
        'The process runs with <strong>no user interaction</strong>.',
        'It can run <strong>off-peak</strong>, avoiding times when demand for computer resources is high.',
        'Errors are written to an error file to deal with later, not dealt with as they happen.'
      ]
    },
    /* ---------- 6.1.7 ---------- */
    {
      spec: '6.1.7', lesson: 2,
      heading: 'Preventing accidental data loss',
      html: '<p>Data can be lost through hardware failure, file corruption, accidental deletion, or fire and flood.</p>' +
        '<table><thead><tr><th scope="col">Method</th><th scope="col">How it prevents data loss</th></tr></thead><tbody>' +
        '<tr><td>Backups</td><td>A copy of files is kept, so they can be restored after loss or corruption. Autosave is an example.</td></tr>' +
        '<tr><td>Generations of files</td><td>The three most recent master files are kept: grandfather, father and son. If the son is corrupted, rerun the update using the father and that run’s transactions. Keep a generation off site in case of disaster.</td></tr>' +
        '<tr><td>Transaction logs</td><td>Every change is recorded in order. To restore to a point in time, take the last backup and replay the log up to that point. Only changes are stored, so it saves space and time compared with a full backup after every change.</td></tr>' +
        '<tr><td>Access rights</td><td>Users can be stopped from changing or deleting files they should not, e.g. read-only file attributes.</td></tr>' +
        '</tbody></table>'
    },
    {
      spec: '6.1.7', lesson: 2,
      heading: 'Generations, and backup vs archive',
      html: '<p><strong>Grandfather, father, son:</strong> after each update run the son becomes the father, the father becomes the grandfather, and the old grandfather’s storage is reused.</p>' +
        '<table><thead><tr><th scope="col"></th><th scope="col">Backup</th><th scope="col">Archive</th></tr></thead><tbody>' +
        '<tr><th scope="row">Purpose</th><td>Restore data after it is lost or corrupted</td><td>Keep data that is no longer in use but may be needed in future</td></tr>' +
        '<tr><th scope="row">Data</th><td>A copy of current, live files</td><td>Old files, moved out of the live system</td></tr>' +
        '<tr><th scope="row">When</th><td>Regularly, e.g. every night</td><td>When data stops being used, e.g. last year’s records</td></tr>' +
        '<tr><th scope="row">Effect on the live system</th><td>None: the originals stay</td><td>Frees space: the files are removed from the live system</td></tr>' +
        '</tbody></table>'
    },
    /* ---------- 6.1.8 ---------- */
    {
      spec: '6.1.8', lesson: 3,
      heading: 'Direct access and hashing',
      points: [
        'A <strong>hashing algorithm</strong> calculates the physical location (address) of a record from its <strong>key field</strong>.',
        'Example: address = key MOD 11, the remainder when the key is divided by 11. 213 MOD 11: 11 × 19 = 209, so the address is 4.',
        'To find a record, hash its key and read that address: usually <strong>one read</strong>.',
        'Each record goes straight to its calculated address when it is stored.'
      ]
    },
    {
      spec: '6.1.8', lesson: 3,
      heading: 'Collisions, overflow and reorganising',
      points: [
        'A <strong>collision</strong> happens when two keys hash to the same address.',
        'The latest colliding record is stored in an <strong>overflow area</strong>. To find it, read its address, find it is not there, then search the overflow area.',
        'When many records are in overflow, access becomes <strong>slow</strong>: the advantage of direct access is lost.',
        'The file is then <strong>reorganised</strong>: a new hashing algorithm and a larger file are used, and every record is rehashed to its new address.',
        'For 6 marks, build the chain: location calculated → from the key field → collision → overflow area → slow access → reorganise.'
      ]
    },
    /* ---------- 6.1.9 ---------- */
    {
      spec: '6.1.9', lesson: 3,
      heading: 'Validation checks',
      html: '<p>Validation is an automatic check, done by the program, that data is <strong>reasonable and allowed</strong>. It cannot check that data is correct.</p>' +
        '<table><thead><tr><th scope="col">Check</th><th scope="col">What it checks</th><th scope="col">Example</th></tr></thead><tbody>' +
        '<tr><td>Presence</td><td>A value has been entered</td><td>Surname must not be blank</td></tr>' +
        '<tr><td>Range</td><td>Within set limits</td><td>Hours worked between 0 and 60</td></tr>' +
        '<tr><td>Format</td><td>Matches a pattern</td><td>Employee ID is a letter then 4 digits</td></tr>' +
        '<tr><td>Length</td><td>Number of characters</td><td>Phone number is 11 characters</td></tr>' +
        '<tr><td>Type</td><td>Correct data type</td><td>Hours must be a number</td></tr>' +
        '<tr><td>Look-up</td><td>Value is in a list</td><td>Department is Sales, Admin or IT</td></tr>' +
        '<tr><td>Check digit</td><td>An extra digit calculated from the others</td><td>Last digit of an ISBN or barcode</td></tr>' +
        '</tbody></table>' +
        '<p>In an algorithm: input → check → error message saying what is wrong → re-input, looping until the data is valid.</p>'
    },
    {
      spec: '6.1.9', lesson: 3,
      heading: 'Validation vs verification',
      points: [
        '<strong>Validation:</strong> is the data reasonable? Done automatically by the program.',
        '<strong>Verification:</strong> was the data entered or copied accurately from its source?',
        '<strong>Double entry</strong> – the data is entered twice and the two are compared; if they differ it must be re-entered (e.g. password and confirm password).',
        '<strong>Visual check</strong> – a person compares the data on screen with the original source document.',
        '<strong>Valid does not mean correct:</strong> a date of 12/03/2008 typed instead of 21/03/2008 passes validation (it is a real date) but fails verification (it does not match the source).'
      ]
    }
  ],

  /* ========================================================= MISCONCEPTIONS */
  misconceptions: [
    { spec: '6.1.2', lesson: 1, wrong: 'Variable length records always use less space than fixed length records.', right: 'Variable length records need field separators and an end-of-record marker, which cost space. Fixed length only looks smaller if long values are truncated.' },
    { spec: '6.1.4', lesson: 1, wrong: 'Serial and sequential mean the same thing.', right: 'Serial files are in the order records were added; sequential files are in key field order.' },
    { spec: '6.1.5', lesson: 2, wrong: 'A new record can be slotted into the middle of a sequential file.', right: 'There is no gap, so the file is rewritten: copy to a temporary file, insert the new record at the right point, copy the rest, then replace the original.' },
    { spec: '6.1.7', lesson: 2, wrong: 'A backup and an archive are the same thing.', right: 'A backup is a copy of current data to restore after loss; an archive is old data no longer in use, moved out of the live system but kept in case it is needed.' },
    { spec: '6.1.9', lesson: 3, wrong: 'If data passes validation, it must be correct.', right: 'Validation only checks that data is reasonable. Verification checks that it matches the source.' }
  ],

  /* ===================================================== EXAM TECHNIQUE (from the lessons) */
  examTips: [
    { spec: '6.1.2', lesson: 1, text: 'For “explain the difference” questions, write in pairs: “Fixed length records … whereas variable length records …”. Write both halves of every pair, and give examples when asked.' },
    { spec: '6.1.4', lesson: 1, text: 'For sequential vs indexed sequential, say how each is read, when each is quick, what the index holds and that the index needs reorganising.' },
    { spec: '6.1.5', lesson: 2, text: 'Remember: transaction file = serial; master file = sequential. Say the transactions are sorted before the update.' },
    { spec: '6.1.7', lesson: 2, text: 'For file security methods, name the method and then say how it prevents data loss – two marks per method.' },
    { spec: '6.1.8', lesson: 3, text: 'Direct access in 6 marks: location calculated → from the key field → collision → overflow area → slow access → reorganise. Write one sentence for each link.' },
    { spec: '6.1.9', lesson: 3, text: 'Learn the six main validation checks (presence, range, format, length, type, look-up) and always give an example for the field in the question.' }
  ],

  /* ============================================================== FLASHCARDS */
  flashcards: [
    /* 6.1.1 */
    { id: 'u1t6-611-fc1', spec: '6.1.1', lesson: 1, front: 'Why store data in a file rather than in RAM?', back: 'Data in RAM is lost when the program ends or the power goes off. A file on secondary storage keeps it permanently so it can be reused, shared and processed later.' },
    { id: 'u1t6-611-fc2', spec: '6.1.1', lesson: 1, front: 'File, record and field?', back: 'File: a collection of related records. Record: all the data about one entity. Field: one item of data in a record.' },
    { id: 'u1t6-611-fc3', spec: '6.1.1', lesson: 1, front: 'Key field?', back: 'A field that is unique for each record, so it identifies the record – e.g. MemberID.' },
    /* 6.1.2 */
    { id: 'u1t6-612-fc1', spec: '6.1.2', lesson: 1, front: 'Two advantages of fixed length records?', back: 'Easier to program (the space can be calculated) and quicker to read/write (start and end positions are known).' },
    { id: 'u1t6-612-fc2', spec: '6.1.2', lesson: 1, front: 'Two advantages of variable length records?', back: 'No wasted blank space, and no truncation of long values.' },
    { id: 'u1t6-612-fc3', spec: '6.1.2', lesson: 1, front: 'Examples of fixed length and variable length data?', back: 'Fixed: date of birth, NI number, phone number. Variable: surname, address.' },
    /* 6.1.3 */
    { id: 'u1t6-613-fc1', spec: '6.1.3', lesson: 1, front: 'Four decisions for each field when designing a file?', back: 'Its name, its data type, fixed or variable length, and whether it is the key field.' },
    { id: 'u1t6-613-fc2', spec: '6.1.3', lesson: 3, front: 'Which field must appear in both a master file and its transaction file?', back: 'The key field (e.g. MemberID), so each transaction can be matched to its master record.' },
    /* 6.1.4 */
    { id: 'u1t6-614-fc1', spec: '6.1.4', lesson: 1, front: 'Serial vs sequential?', back: 'Serial: records in the order they were added. Sequential: records in key field order.' },
    { id: 'u1t6-614-fc2', spec: '6.1.4', lesson: 1, front: 'Indexed sequential?', back: 'A sequential file plus a separate index holding the location of each block, giving fast access to one record while still allowing key-order processing.' },
    { id: 'u1t6-614-fc3', spec: '6.1.4', lesson: 1, front: 'Direct (random) access?', back: 'The record’s location is calculated from its key, so it can usually be read in one go.' },
    /* 6.1.5 */
    { id: 'u1t6-615-fc1', spec: '6.1.5', lesson: 2, front: 'Master file vs transaction file?', back: 'Master: long-term data about each entity, sequential. Transaction: changes collected over a period, serial and temporary.' },
    { id: 'u1t6-615-fc2', spec: '6.1.5', lesson: 2, front: 'Inputs and outputs of a master file update?', back: 'Inputs: old master file and sorted transaction file. Outputs: new master file, documents (e.g. bills) and an error file.' },
    { id: 'u1t6-615-fc3', spec: '6.1.5', lesson: 2, front: 'Why sort the transactions before an update?', back: 'So both files are read once, side by side, in key order – no searching the master again for each transaction.' },
    { id: 'u1t6-615-fc4', spec: '6.1.5', lesson: 2, front: 'Why is a temporary file needed to add a record to a sequential file?', back: 'There is no gap to insert into, so records are copied to a temporary file with the new record inserted in key order, and the temporary file replaces the original.' },
    /* 6.1.6 */
    { id: 'u1t6-616-fc1', spec: '6.1.6', lesson: 2, front: 'Batch processing?', back: 'Data collected over a period is processed together in one operation, with no user interaction, often off-peak. Errors go to a file for later.' },
    /* 6.1.7 */
    { id: 'u1t6-617-fc1', spec: '6.1.7', lesson: 2, front: 'Grandfather, father, son?', back: 'The three most recent generations of the master file. If the son is corrupted, rerun the update with the father and that run’s transactions.' },
    { id: 'u1t6-617-fc2', spec: '6.1.7', lesson: 2, front: 'Transaction log?', back: 'A record of every change in order. Restore by taking the last backup and replaying the log to a point in time.' },
    { id: 'u1t6-617-fc3', spec: '6.1.7', lesson: 2, front: 'Backup vs archive?', back: 'Backup: a copy of current data to restore after loss. Archive: data no longer in use but may be needed in future, moved out of the live system.' },
    /* 6.1.8 */
    { id: 'u1t6-618-fc1', spec: '6.1.8', lesson: 3, front: 'Hashing algorithm?', back: 'A calculation on the key field that gives the record’s address, e.g. address = key MOD 11.' },
    { id: 'u1t6-618-fc2', spec: '6.1.8', lesson: 3, front: 'Collision and overflow area?', back: 'A collision is two keys hashing to the same address. The latest colliding record goes in the overflow area.' },
    { id: 'u1t6-618-fc3', spec: '6.1.8', lesson: 3, front: 'Why and how is a direct access file reorganised?', back: 'Too many records in overflow make access slow. Use a new hashing algorithm and a larger file, and rehash every record.' },
    /* 6.1.9 */
    { id: 'u1t6-619-fc1', spec: '6.1.9', lesson: 3, front: 'The six main validation checks?', back: 'Presence, range, format, length, type and look-up (plus check digit).' },
    { id: 'u1t6-619-fc2', spec: '6.1.9', lesson: 3, front: 'Validation vs verification?', back: 'Validation: is the data reasonable? (automatic). Verification: was it entered or copied accurately from the source?' },
    { id: 'u1t6-619-fc3', spec: '6.1.9', lesson: 3, front: 'Two verification methods?', back: 'Double entry (enter twice and compare) and visual check (compare the screen with the source document).' }
  ],

  /* =============================================================== QUESTIONS */
  questions: [
    /* ---------- 6.1.1 ---------- */
    {
      id: 'u1t6-611-q1', spec: '6.1.1', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Why do programs store data in files rather than only in variables and arrays?',
      options: ['Data in a file is kept permanently on secondary storage', 'Files are always faster to access than RAM', 'Variables cannot hold text', 'Files stop data from ever being lost'],
      answer: 0,
      feedback: ['', 'RAM is faster than secondary storage – that is not the reason.', 'Variables can hold strings.', 'Files can still be lost or corrupted – that is why backups are needed.'],
      explanation: 'Data in RAM is lost when the program ends or the power goes off. A file on secondary storage keeps it so it can be reused, shared and processed later.'
    },
    {
      id: 'u1t6-611-q2', spec: '6.1.1', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A school stores a file of students with the fields StudentID, Surname, Form and DateOfBirth. Which is the most suitable key field?',
      options: ['StudentID', 'Surname', 'Form', 'DateOfBirth'],
      answer: 0,
      feedback: ['', 'Two students can share a surname.', 'Many students are in the same form.', 'Two students can share a birthday.'],
      explanation: 'A key field must be unique for each record. Only StudentID is guaranteed to be different for every student.'
    },
    {
      id: 'u1t6-611-q3', spec: '6.1.1', lesson: 1, type: 'input', skill: 'recall',
      question: 'What is the name for all the data about one entity in a file (one row)?',
      accept: ['record', 'a record'],
      explanation: 'A record holds all the data about one entity; a file is a collection of related records.'
    },
    /* ---------- 6.1.2 ---------- */
    {
      id: 'u1t6-612-q1', spec: '6.1.2', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Which is an advantage of <strong>fixed length</strong> records?',
      options: ['Start and end positions are known, so reading and writing is quicker', 'No blank space is stored', 'Long values are never truncated', 'Each record can have a different number of fields'],
      answer: 0,
      feedback: ['', 'That is an advantage of variable length records – fixed length fields pad short values with blank space.', 'Fixed length fields truncate values that are too long.', 'That describes variable length records.'],
      explanation: 'Every fixed length record is the same size, so the program knows where each record and field starts and ends.'
    },
    {
      id: 'u1t6-612-q2', spec: '6.1.2', lesson: 1, type: 'mcq', skill: 'application',
      question: 'Which field is best suited to a <strong>variable length</strong> field?',
      options: ['A customer’s home address', 'A date of birth stored as DDMMYYYY', 'A National Insurance number', 'An 11-digit phone number'],
      answer: 0,
      feedback: ['', 'Always 8 characters, so fixed length suits it.', 'Always the same length, so fixed length suits it.', 'Always 11 characters, so fixed length suits it.'],
      explanation: 'Addresses vary a lot in length, so a fixed length field would either waste space or truncate long addresses.'
    },
    {
      id: 'u1t6-612-q3', spec: '6.1.2', lesson: 1, type: 'input', skill: 'application',
      question: 'A fixed length record has the fields ProductID (6 characters), Name (20), Price (6) and InStock (1). One character takes one byte. How many bytes does a file of 500 of these records need?',
      accept: ['16500', '16,500', '16500 bytes', '16,500 bytes'],
      explanation: 'Record size = 6 + 20 + 6 + 1 = 33 bytes. File size = 33 × 500 = 16,500 bytes.'
    },
    {
      id: 'u1t6-612-q4', spec: '6.1.2', lesson: 1, type: 'mcq', skill: 'technique',
      question: 'A question asks you to <em>explain the difference</em> between fixed and variable length records. Which answer is written in the best style?',
      options: [
        'Fixed length records waste storage on blank space, whereas variable length records save storage because there is no blank space.',
        'Fixed length records waste storage.',
        'Variable length records are better.',
        'Fixed length records are fixed and variable length records are variable.'
      ],
      answer: 0,
      feedback: ['', 'Only one half of the pair – the comparison with variable length is missing.', 'No reason or comparison is given.', 'This just repeats the question words.'],
      explanation: 'Write both halves of each comparison: “Fixed length … whereas variable length …”.'
    },
    /* ---------- 6.1.3 ---------- */
    {
      id: 'u1t6-613-q1', spec: '6.1.3', lesson: 1, type: 'mcq', skill: 'application',
      question: 'When designing a file, which data type is best for a mobile phone number such as 07700 900123?',
      options: ['String', 'Integer', 'Real', 'Boolean'],
      answer: 0,
      feedback: ['', 'An integer would lose the leading 0, and no arithmetic is done on phone numbers.', 'A phone number has no fractional part, and no arithmetic is done on it.', 'A Boolean only holds true or false.'],
      explanation: 'A phone number has a leading 0 and is never used in calculations, so it is stored as a string.'
    },
    {
      id: 'u1t6-613-q2', spec: '6.1.3', lesson: 3, type: 'mcq', skill: 'application',
      question: 'A gym has a master file of Members (key field MemberID) and a transaction file of Visits. Which field must also be in the Visits file?',
      options: ['MemberID', 'Surname', 'DateJoined', 'MembershipType'],
      answer: 0,
      feedback: ['', 'Surnames are not unique, so a visit could not be matched to the right member.', 'This belongs in the master file only.', 'This belongs in the master file only.'],
      explanation: 'The transaction file must hold the master file’s key field so each visit can be matched to the correct member record.'
    },
    /* ---------- 6.1.4 ---------- */
    {
      id: 'u1t6-614-q1', spec: '6.1.4', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'How are the records in a <strong>serial</strong> file stored?',
      options: ['In the order they were added', 'In order of the key field', 'At an address calculated from the key', 'In key order with a separate index'],
      answer: 0,
      feedback: ['', 'That is a sequential file.', 'That is a direct (random) access file.', 'That is an indexed sequential file.'],
      explanation: 'A serial file simply has new records appended to the end, so they are in the order they were added.'
    },
    {
      id: 'u1t6-614-q2', spec: '6.1.4', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A sequential file holds the keys 102, 108, 115, 121, 130. A program searches for 117. After reading which record can it stop and report that 117 is missing?',
      options: ['121', '115', '130', '102'],
      answer: 0,
      feedback: ['', '117 could still come after 115, so it must read on.', 'It can stop earlier: 121 is already bigger than 117.', '117 could be later in the file.'],
      explanation: 'The file is in key order, so once 121 is read (bigger than 117) the program knows 117 would have come before it.'
    },
    {
      id: 'u1t6-614-q3', spec: '6.1.4', lesson: 1, type: 'mcq', skill: 'application',
      question: 'An indexed sequential file has the index: Block 1 – keys up to 240; Block 2 – up to 380; Block 3 – up to 520. Which block holds the record with key 395?',
      options: ['Block 3', 'Block 2', 'Block 1', 'It must be searched from the start of the file'],
      answer: 0,
      feedback: ['', 'Block 2 only holds keys up to 380.', 'Block 1 only holds keys up to 240.', 'The index lets the program jump straight to the right block.'],
      explanation: '395 is bigger than 380 but not bigger than 520, so the index points to Block 3, which is then read until 395 is found.'
    },
    {
      id: 'u1t6-614-q4', spec: '6.1.4', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Which statement about indexed sequential files is true?',
      options: ['The index needs reorganising from time to time as records are added', 'No extra storage is needed for the index', 'Records are stored in the order they were added', 'The location is calculated from the key with a hashing algorithm'],
      answer: 0,
      feedback: ['', 'The index takes extra storage – a plain sequential file avoids this.', 'That is a serial file; indexed sequential files are in key order.', 'That is direct access.'],
      explanation: 'An indexed sequential file is a sequential file plus a separate index of locations, which must be reorganised periodically.'
    },
    /* ---------- 6.1.5 ---------- */
    {
      id: 'u1t6-615-q1', spec: '6.1.5', lesson: 2, type: 'mcq', skill: 'recall',
      question: 'How is a <strong>transaction</strong> file usually organised?',
      options: ['Serially, in the order the transactions happened', 'Sequentially, in key field order', 'With an index of block locations', 'By hashing the key field'],
      answer: 0,
      feedback: ['', 'That is how the master file is organised.', 'That is an indexed sequential file.', 'That is a direct access file.'],
      explanation: 'Transactions are recorded as they happen, so the transaction file is serial. It is sorted into key order before the update.'
    },
    {
      id: 'u1t6-615-q2', spec: '6.1.5', lesson: 2, type: 'mcq', skill: 'application',
      question: 'For an electricity company, which data belongs in the <strong>transaction</strong> file?',
      options: ['This month’s energy usage readings', 'Customers’ names and addresses', 'Each customer’s tariff', 'Each customer’s usage to date'],
      answer: 0,
      feedback: ['', 'Long-term data about a customer – master file.', 'Long-term data about a customer – master file.', 'This is kept in the master file and updated by the transactions.'],
      explanation: 'A transaction is a change or event collected over a period – here, the usage readings that update the master file.'
    },
    {
      id: 'u1t6-615-q3', spec: '6.1.5', lesson: 2, type: 'mcq', skill: 'application',
      question: 'During an update run, the next master record has key 214 and the next transaction has key 209. What should the program do?',
      options: ['Write transaction 209 to the error file', 'Copy master record 214 unchanged', 'Update master record 214', 'Stop the update'],
      answer: 0,
      feedback: ['', 'It would only copy 214 if the master key were smaller than the transaction key.', 'The keys do not match.', 'Errors are logged and the run carries on.'],
      explanation: 'The transaction key is smaller, so there is no master record for 209: it is written to the error file.'
    },
    {
      id: 'u1t6-615-q4', spec: '6.1.5', lesson: 2, type: 'mcq', skill: 'recall',
      question: 'Why are records added to a sequential file by using a temporary file?',
      options: ['There is no gap to insert into, so the file is rewritten in key order', 'The original file is read-only', 'A temporary file is quicker to search', 'It sorts the transaction file'],
      answer: 0,
      feedback: ['', 'Files are not read-only for this reason.', 'Searching is not the purpose.', 'Sorting transactions is a separate step before an update.'],
      explanation: 'Records are stored one after another, so the file is copied to a temporary file with the new record inserted, then the temporary file replaces the original.'
    },
    {
      id: 'u1t6-615-q5', spec: '6.1.5', lesson: 2, type: 'input', skill: 'application',
      question: 'A sequential file holds the keys 310, 325, 340, 362. A record with key 350 is added. How many records are copied to the temporary file <strong>before</strong> the new record is written?',
      accept: ['3', 'three'],
      explanation: '310, 325 and 340 are copied. 362 is the first key bigger than 350, so the new record is written before it.'
    },
    /* ---------- 6.1.6 ---------- */
    {
      id: 'u1t6-616-q1', spec: '6.1.6', lesson: 2, type: 'mcq', skill: 'recall',
      question: 'Which is a feature of <strong>batch processing</strong>?',
      options: ['Data is collected over a period and processed in one operation with no user interaction', 'Each transaction is processed the moment it happens', 'A user must confirm each record as it is processed', 'Errors stop the run until they are fixed'],
      answer: 0,
      feedback: ['', 'That is not batch processing – the data is processed together later.', 'Batch processing runs with no user interaction.', 'Errors are written to an error file to deal with later.'],
      explanation: 'Batch processing collects data (e.g. a week of time sheets) and processes it together, often off-peak, with no user interaction.'
    },
    {
      id: 'u1t6-616-q2', spec: '6.1.6', lesson: 2, type: 'mcq', skill: 'application',
      question: 'Why might a payroll batch run be scheduled for 2 a.m.?',
      options: ['It is off-peak, when demand for computer resources is low', 'Employees must watch the run', 'The transaction file is only sorted at night', 'Backups are not possible during the day'],
      answer: 0,
      feedback: ['', 'Batch processing needs no user interaction.', 'Sorting can happen at any time.', 'Backups are unrelated to the timing of the run.'],
      explanation: 'Batch runs need no user interaction, so they can be run off-peak to avoid busy times.'
    },
    /* ---------- 6.1.7 ---------- */
    {
      id: 'u1t6-617-q1', spec: '6.1.7', lesson: 2, type: 'mcq', skill: 'application',
      question: 'After update run 4, the son master file is found to be corrupted. How can it be recreated?',
      options: ['Rerun update 4 using the father and run 4’s transaction file', 'Copy the grandfather file', 'Rerun update 4 using the corrupted son', 'Restore it from the archive'],
      answer: 0,
      feedback: ['', 'The grandfather is two runs out of date.', 'The son is the corrupted file.', 'An archive holds old data no longer in use, not the current master.'],
      explanation: 'The son was produced from the father plus run 4’s transactions, so repeating that run recreates it.'
    },
    {
      id: 'u1t6-617-q2', spec: '6.1.7', lesson: 2, type: 'mcq', skill: 'recall',
      question: 'Which best describes <strong>archiving</strong>?',
      options: ['Moving data that is no longer in use, but may be needed in future, out of the live system', 'Making a nightly copy of current files to restore after loss', 'Recording every change so it can be replayed', 'Keeping the three most recent master files'],
      answer: 0,
      feedback: ['', 'That is a backup.', 'That is a transaction log.', 'That is generations of files.'],
      explanation: 'An archive keeps old data that may be needed again and frees space in the live system.'
    },
    {
      id: 'u1t6-617-q3', spec: '6.1.7', lesson: 2, type: 'mcq', skill: 'recall',
      question: 'How is a <strong>transaction log</strong> used to restore data?',
      options: ['Take the last backup and replay the logged changes up to the required point', 'Copy the grandfather file', 'Re-enter the data by hand using double entry', 'Move the log into the archive'],
      answer: 0,
      feedback: ['', 'That uses generations of files, not a transaction log.', 'That is verification, not recovery.', 'Archiving does not restore data.'],
      explanation: 'The log holds every change in order, so replaying it on top of the last backup restores the data to a point in time.'
    },
    {
      id: 'u1t6-617-q4', spec: '6.1.7', lesson: 2, type: 'mcq', skill: 'technique',
      question: 'A 6-mark question asks you to describe methods of file security that prevent accidental data loss. Which plan fits the marks best?',
      options: ['Three methods, each named and then explained in terms of how it prevents loss', 'Six methods named in a list', 'One method described in great detail', 'A definition of data loss and its causes'],
      answer: 0,
      feedback: ['', 'Names alone earn at most half the marks – explain how each prevents loss.', 'Marks are spread across methods, so one method caps your score.', 'Causes are useful context but the marks are for methods.'],
      explanation: 'Aim for three methods × 2 marks: name the method, then say how it prevents data loss.'
    },
    /* ---------- 6.1.8 ---------- */
    {
      id: 'u1t6-618-q1', spec: '6.1.8', lesson: 3, type: 'input', skill: 'application',
      question: 'A direct access file uses address = key MOD 11. What is the address of the record with key 150?',
      accept: ['7'],
      explanation: '11 × 13 = 143, and 150 − 143 = 7, so the address is 7.'
    },
    {
      id: 'u1t6-618-q2', spec: '6.1.8', lesson: 3, type: 'mcq', skill: 'application',
      question: 'Using address = key MOD 11, the record with key 130 is already stored. Which new key causes a <strong>collision</strong> with it?',
      options: ['262', '264', '131', '140'],
      answer: 0,
      feedback: ['', '264 MOD 11 = 0, but 130 MOD 11 = 9.', '131 MOD 11 = 10, not 9.', '140 MOD 11 = 8, not 9.'],
      explanation: '130 MOD 11 = 9 (11 × 11 = 121). 262 MOD 11 = 9 too (11 × 23 = 253), so the two keys collide.'
    },
    {
      id: 'u1t6-618-q3', spec: '6.1.8', lesson: 3, type: 'mcq', skill: 'recall',
      question: 'Where is a record stored when its calculated address is already occupied?',
      options: ['In an overflow area', 'At the end of the index', 'In the transaction file', 'It replaces the existing record'],
      answer: 0,
      feedback: ['', 'Direct access files do not use an index.', 'The transaction file holds changes, not colliding records.', 'Overwriting would lose data.'],
      explanation: 'The latest colliding record is stored in the overflow area.'
    },
    {
      id: 'u1t6-618-q4', spec: '6.1.8', lesson: 3, type: 'mcq', skill: 'recall',
      question: 'Why might a direct access file need to be <strong>reorganised</strong>?',
      options: ['Many records are in the overflow area, so access has become slow', 'The records are no longer in the order they were added', 'The index is out of date', 'The transaction file is too large'],
      answer: 0,
      feedback: ['', 'Direct access files are not stored in the order added.', 'That is a reason to reorganise an indexed sequential file.', 'Transaction files are not part of direct access.'],
      explanation: 'With many records in overflow, extra reads are needed, so a new hashing algorithm and a larger file are used and every record is rehashed.'
    },
    {
      id: 'u1t6-618-q5', spec: '6.1.8', lesson: 3, type: 'mcq', skill: 'technique',
      question: 'Which order of points best builds a 6-mark answer describing direct access files?',
      options: [
        'Location calculated → from the key field → collision → overflow area → slow access → reorganise',
        'Overflow area → reorganise → collision → key field',
        'Index → block → record',
        'Serial → sequential → indexed sequential → direct'
      ],
      answer: 0,
      feedback: ['', 'The points are there but out of order, and the start (location calculated) is missing.', 'That describes indexed sequential access.', 'That compares organisations rather than describing direct access.'],
      explanation: 'Write one sentence for each link in the chain, so each mark point follows from the last.'
    },
    /* ---------- 6.1.9 ---------- */
    {
      id: 'u1t6-619-q1', spec: '6.1.9', lesson: 3, type: 'mcq', skill: 'application',
      question: 'A Grade field must be one of A, B, C, D, E or U. Which validation check is most suitable?',
      options: ['Look-up check', 'Range check', 'Length check', 'Presence check'],
      answer: 0,
      feedback: ['', 'A range check suits numbers between limits, not a list of letters.', 'A length check would accept any single character, such as Z.', 'A presence check only checks that something has been entered.'],
      explanation: 'A look-up check checks the value is in a list of allowed values.'
    },
    {
      id: 'u1t6-619-q2', spec: '6.1.9', lesson: 3, type: 'mcq', skill: 'application',
      question: 'A product code must be two letters followed by three digits, e.g. KB204. Which validation check is most suitable?',
      options: ['Format check', 'Range check', 'Type check', 'Look-up check'],
      answer: 0,
      feedback: ['', 'A range check sets numeric limits; the code is a pattern.', 'A type check would only check it is text.', 'A look-up needs a list of every allowed code.'],
      explanation: 'A format check checks the data matches a pattern – here two letters then three digits.'
    },
    {
      id: 'u1t6-619-q3', spec: '6.1.9', lesson: 3, type: 'mcq', skill: 'recall',
      question: 'Which is an example of <strong>verification</strong>?',
      options: ['Typing a new email address twice and comparing the two', 'Checking a quantity is between 1 and 99', 'Checking a postcode field is not blank', 'Checking an age is a whole number'],
      answer: 0,
      feedback: ['', 'That is a range check – validation.', 'That is a presence check – validation.', 'That is a type check – validation.'],
      explanation: 'Double entry checks the data was entered accurately, which is verification. The others check the data is reasonable – validation.'
    },
    {
      id: 'u1t6-619-q4', spec: '6.1.9', lesson: 3, type: 'mcq', skill: 'application',
      question: 'A receptionist types a date of birth as 14/07/2009 instead of 17/04/2009. What happens?',
      options: ['It passes validation but should fail verification', 'It fails validation but passes verification', 'It fails both validation and verification', 'It passes both, so it is correct'],
      answer: 0,
      feedback: ['', '14/07/2009 is a real, reasonable date, so validation accepts it.', 'It is a valid date, so validation accepts it.', 'Valid does not mean correct – a visual check against the source would catch it.'],
      explanation: '14/07/2009 is a real date, so validation accepts it. It does not match the source document, so a careful verification check would reject it.'
    },
    {
      id: 'u1t6-619-q5', spec: '6.1.9', lesson: 3, type: 'input', skill: 'recall',
      question: 'Which validation check makes sure a value has been entered (the field is not left blank)?',
      accept: ['presence', 'presence check', 'a presence check'],
      explanation: 'A presence check makes sure a value has been entered.'
    }
  ],

  /* ============================================================ EXAM-STYLE */
  exam: [
    {
      id: 'u1t6-611-e1', spec: '6.1.1', lesson: 1, marks: 3,
      question: 'A vet’s surgery stores details of the animals it treats. Using this example, explain the terms <strong>record</strong>, <strong>field</strong> and <strong>key field</strong>.',
      markPoints: [
        'Record: all the data about one entity, e.g. everything stored about one animal.',
        'Field: one item of data within a record, e.g. the animal’s name or species.',
        'Key field: a field that is unique for each record, e.g. AnimalID.',
        'The key field identifies the record, so it can be found or matched.'
      ],
      technique: 'Give a definition and an example from the scenario for each term.'
    },
    {
      id: 'u1t6-612-e1', spec: '6.1.2', lesson: 1, marks: 6,
      question: 'Explain the difference between fixed length and variable length records. Give one example of data suited to each.',
      markPoints: [
        'Fixed: same number of bytes/fields in each record, whereas variable: different number of bytes/fields.',
        'Fixed: easier to program as space can be calculated, whereas variable: harder to calculate the space needed.',
        'Fixed: quicker to read/write as start and end positions are known, whereas variable: slower, positions worked out at read/write time.',
        'Fixed: wastes storage on blank space, whereas variable: saves storage.',
        'Fixed: long values are truncated, whereas variable: no truncation.',
        'Fixed example: date of birth / NI number / phone number.',
        'Variable example: surname / address.'
      ],
      technique: 'Write each point as a complete pair using “whereas” – one half on its own is worth less.'
    },
    {
      id: 'u1t6-614-e1', spec: '6.1.4', lesson: 1, marks: 5,
      question: 'A warehouse keeps a stock file. Each night every record is processed in key order, and during the day staff look up single items. Explain why an <strong>indexed sequential</strong> file suits this better than a <strong>sequential</strong> file.',
      context: 'Think about how each organisation is read, and what is added for indexed sequential.',
      markPoints: [
        'A sequential file is read from beginning to end in key order.',
        'Sequential is quick for the nightly run when every record is processed (no index is needed).',
        'Finding one item in a sequential file means reading many records, which is slow.',
        'Indexed sequential adds a separate index holding the location of each block of records.',
        'The index allows direct access to a single record, so daytime look-ups are fast.',
        'The records are still in key order, so the nightly run can still process them sequentially.',
        'The index takes extra storage and needs reorganising from time to time.'
      ],
      technique: 'Link each feature to the scenario: the nightly run and the single look-ups.'
    },
    {
      id: 'u1t6-615-e1', spec: '6.1.5', lesson: 2, marks: 4,
      question: 'Describe how a sequential master file is updated using a transaction file.',
      markPoints: [
        'The transaction file is sorted into the same key order as the master file.',
        'The old master file and the sorted transaction file are read record by record, side by side.',
        'Where keys match, the master record is updated (and a document such as a bill is produced).',
        'Master records with no transaction are copied unchanged to the new master file.',
        'Transactions with no matching master record are written to an error file.',
        'The output is a new master file.'
      ],
      technique: 'Name the inputs, the process and the outputs.'
    },
    {
      id: 'u1t6-615-e2', spec: '6.1.5', lesson: 2, marks: 5,
      question: 'Describe how a new record is added to a sequential file.',
      markPoints: [
        'Records in a sequential file are in key field order.',
        'There is no gap to insert into, so a temporary file is used.',
        'Records are copied from the original file to the temporary file until the insertion point is found.',
        'The insertion point is just before the first record with a bigger key.',
        'The new record is written to the temporary file, then the rest of the original file is copied.',
        'If the new key is the biggest, the record is written at the end.',
        'The temporary file replaces the original file.'
      ],
      technique: 'Describe the steps in order and finish with the temporary file replacing the original.'
    },
    {
      id: 'u1t6-616-e1', spec: '6.1.6', lesson: 2, marks: 3,
      question: 'A library updates its loans master file using batch processing. Describe <strong>three</strong> features of batch processing.',
      markPoints: [
        'Data (loans and returns) is collected over a period, then processed together in one operation.',
        'It runs with no user interaction.',
        'It can run off-peak, when demand for computer resources is low.',
        'Errors are written to an error file to deal with later.'
      ]
    },
    {
      id: 'u1t6-617-e1', spec: '6.1.7', lesson: 2, marks: 6,
      question: 'A dental practice is worried about losing patient data by accident. Describe <strong>three</strong> methods it could use to prevent accidental data loss.',
      markPoints: [
        'Backups: regular copies of the files are made…',
        '…so files can be restored after hardware failure, corruption or deletion.',
        'Generations of files: the three most recent master files (grandfather, father, son) are kept…',
        '…so if one is corrupted it can be recreated from the previous one and the transactions; one generation stored off site.',
        'Transaction logs: every change is recorded…',
        '…so the last backup plus the replayed log restores data to a point in time, using less space than full backups.',
        'Access rights: staff are only given rights to change or delete the files they need…',
        '…e.g. read-only attributes stop accidental changes.'
      ],
      technique: 'Three methods × 2 marks: name the method, then say how it prevents loss.'
    },
    {
      id: 'u1t6-617-e2', spec: '6.1.7', lesson: 2, marks: 2,
      question: 'Explain the difference between a <strong>backup</strong> and an <strong>archive</strong>.',
      markPoints: [
        'A backup is a copy of current data, used to restore it after loss or corruption; the original stays in the live system.',
        'An archive holds data that is no longer in use but may be needed in future; it is moved out of the live system.'
      ]
    },
    {
      id: 'u1t6-613-e1', spec: '6.1.3', lesson: 3, marks: 4,
      question: 'A swimming club keeps a master file of Swimmers (SwimmerID, Surname, DateOfBirth, Squad) and a transaction file of RaceTimes (SwimmerID, RaceDate, TimeSeconds). Identify the key field of the master file, explain why SwimmerID is in the transaction file, and suggest a suitable validation check for two other fields.',
      markPoints: [
        'The key field of Swimmers is SwimmerID.',
        'SwimmerID is in RaceTimes so each race time can be matched to the correct swimmer’s master record.',
        'Squad: look-up check, e.g. must be one of a list of squads.',
        'TimeSeconds: range check / type check, e.g. a number between 10 and 1200.',
        'Surname: presence check; DateOfBirth: format check, e.g. DD/MM/YYYY.'
      ],
      technique: 'Give a different check for each field, with an example of what it allows.'
    },
    {
      id: 'u1t6-618-e1', spec: '6.1.8', lesson: 3, marks: 6,
      question: 'Describe direct (random) access files in terms of hashing algorithms, overflow areas and the need to reorganise files.',
      markPoints: [
        'The physical location of a record is calculated using a hashing algorithm.',
        'The calculation is done on the key field, e.g. key MOD 11.',
        'A collision happens when two keys hash to the same location.',
        'The latest colliding record is stored in an overflow area.',
        'When many records are in the overflow area, access becomes slow.',
        'The file is reorganised with a new hashing algorithm and a larger file.'
      ],
      technique: 'One sentence for each link in the chain.'
    },
    {
      id: 'u1t6-619-e1', spec: '6.1.9', lesson: 3, marks: 2,
      question: 'Explain the difference between validation and verification. Give an example of each.',
      markPoints: [
        'Validation is an automatic check that data is reasonable/allowed, e.g. a range check that hours are between 0 and 60.',
        'Verification checks the data was entered/copied accurately from its source, e.g. double entry or a visual check.'
      ]
    }
  ],

  /* ================================================================== TRACES */
  traces: [
    {
      id: 'u1t6-615-t1', spec: '6.1.5', lesson: 2,
      title: 'Updating a master file',
      intro: '<p>The old master file holds the keys 102, 105, 109, 113, 120. The sorted transaction file holds 105, 109, 111, 120. For each comparison, write the action: <strong>Copy</strong> (master key smaller), <strong>Update</strong> (keys match) or <strong>Error</strong> (transaction key smaller).</p>',
      code: 'if master key < transaction key  → Copy the master record unchanged, read the next master\nif keys match                     → Update the master record, read the next of each\nif transaction key < master key  → write the transaction to the Error file, read the next transaction\nwhen the transactions run out     → Copy the remaining master records',
      columns: ['Master key', 'Transaction key', 'Action'],
      rows: [
        ['102', '105', 'Copy'],
        ['105', '105', 'Update'],
        ['109', '109', 'Update'],
        ['113', '111', 'Error'],
        ['113', '120', 'Copy'],
        ['120', '120', 'Update']
      ],
      given: [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [2, 1], [3, 0], [3, 1], [4, 0], [4, 1], [5, 0], [5, 1]],
      explanation: 'New master: 102, 105, 109, 113, 120 (three updated). Error file: 111, because there is no master record with that key.'
    },
    {
      id: 'u1t6-615-t2', spec: '6.1.5', lesson: 2,
      title: 'Adding a record to a sequential file',
      intro: '<p>The original file holds the keys 204, 211, 218, 230. Trace the algorithm adding a new record with key 215. For each record read, write whether the new record is written first (Yes/No), what is written to tempFile (separate keys with commas), and the value of <code>inserted</code> afterwards.</p>',
      code: 'set inserted = FALSE\nwhile not end of oldFile\n  read record from oldFile\n  if inserted = FALSE AND record.key > newRecord.key then\n    write newRecord to tempFile\n    set inserted = TRUE\n  end if\n  write record to tempFile\nend while\nif inserted = FALSE then\n  write newRecord to tempFile\nend if',
      columns: ['Record read', 'New record written first?', 'Written to tempFile', 'inserted'],
      rows: [
        ['204', 'No', '204', 'FALSE'],
        ['211', 'No', '211', 'FALSE'],
        ['218', 'Yes', '215, 218', 'TRUE'],
        ['230', 'No', '230', 'TRUE']
      ],
      given: [[0, 0], [0, 1], [0, 2], [0, 3], [1, 0], [2, 0], [3, 0]],
      explanation: '218 is the first key bigger than 215, so 215 is written just before it and inserted becomes TRUE. The temporary file holds 204, 211, 215, 218, 230 and then replaces the original.'
    },
    {
      id: 'u1t6-618-t1', spec: '6.1.8', lesson: 3,
      title: 'Hashing into a direct access file',
      intro: '<p>Records are stored in a file with addresses 0 to 12 using <strong>address = key MOD 13</strong>. Store the keys in the order shown. Write the working, the address, and whether the record is <strong>Stored</strong> at its address or goes to <strong>Overflow</strong> because of a collision.</p>',
      code: 'address = key MOD 13   (the remainder when the key is divided by 13)',
      columns: ['Key', 'Working', 'Address', 'Outcome'],
      rows: [
        ['140', '13 × 10 = 130', '10', 'Stored'],
        ['275', '13 × 21 = 273', '2', 'Stored'],
        ['312', '13 × 24 = 312', '0', 'Stored'],
        ['166', '13 × 12 = 156', '10', 'Overflow'],
        ['401', '13 × 30 = 390', '11', 'Stored'],
        ['88', '13 × 6 = 78', '10', 'Overflow']
      ],
      given: [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [2, 1], [3, 0], [3, 1], [4, 0], [4, 1], [5, 0], [5, 1]],
      explanation: '166 and 88 both hash to address 10, which already holds 140, so they collide and go to the overflow area. With more collisions like this, the file would be reorganised with a new hashing algorithm and a larger file.'
    },
    {
      id: 'u1t6-619-t1', spec: '6.1.9', lesson: 3,
      title: 'A range check in an algorithm',
      intro: '<p>Hours worked must be between 1 and 48. The user types 0, then 52, then 48. For each input, write whether the loop condition is True or False, and whether an error message is output (Yes/No).</p>',
      code: 'input hours\nwhile hours < 1 OR hours > 48\n  output "Hours must be between 1 and 48"\n  input hours\nend while',
      columns: ['hours', 'hours < 1 OR hours > 48', 'Error message?'],
      rows: [
        ['0', 'True', 'Yes'],
        ['52', 'True', 'Yes'],
        ['48', 'False', 'No']
      ],
      given: [[0, 0], [1, 0], [2, 0]],
      explanation: '0 is below 1 and 52 is above 48, so both are rejected with an error and re-input. 48 is within the range (the limit is included), so the loop ends and 48 is accepted.'
    }
  ]
});
