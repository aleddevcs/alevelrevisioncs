/*
 * Revision: Unit 1, Topic 7 – Database systems.
 * Written only from the Topic 7 lesson resources (resources/unit1/topic7), Lessons 1–2: the slides,
 * quizzes, exam practice sheets and notes. Items are in specification order (7.1.1 first, although
 * Lesson 2 teaches it); every item has `spec` and `lesson`. All questions and scenarios are original.
 */
RS.content.registerTopic({
  id: 'u1-t7',
  unit: 1,
  topic: 7,
  title: 'Database systems',
  icon: 'database',
  colour: 'amber',
  summary: 'Flat files and relational databases; primary keys, foreign keys, indexes and links; entity relationship diagrams; benefits and drawbacks of relational and other contemporary database systems; user views.',
  keywords: ['database', 'flat file', 'relational database', 'table', 'record', 'field', 'redundancy', 'inconsistency', 'primary key', 'composite key', 'foreign key', 'referential integrity', 'index', 'primary index', 'secondary index', 'unique index', 'link', 'relationship', 'one-to-one', 'one-to-many', 'many-to-many', 'link table', 'entity', 'ERD', 'crow’s foot', 'view', 'virtual table', 'access rights', 'read-only', 'security', 'schema', 'unstructured data', 'scalability', 'document store', 'key-value store', 'distributed database'],
  specRefs: [
    'Lesson 1 – 7.1.2 keys, indexes and links; 7.1.3 entity relationship modelling',
    'Lesson 2 – 7.1.1 benefits and drawbacks of relational and other database systems; 7.1.4 different users’ views'
  ],

  /* =================================================================== NOTES */
  notes: [
    /* ---------- 7.1.1 ---------- */
    {
      spec: '7.1.1', lesson: 2,
      heading: 'Benefits of a relational database',
      points: [
        '<strong>Fewer errors</strong> – avoids data duplication, so inconsistency is minimised. Validation checks the data is reasonable; verification checks it is consistent.',
        '<strong>Easier to change</strong> – edit a fact in one place, change the data format, and add or remove data easily.',
        '<strong>Secure and recoverable</strong> – views, passwords and write-protection; easier to back up and to restore after a disaster.',
        '<strong>Gets answers</strong> – queries and searches, quick sorting, data-entry forms, reports and calculated fields.',
        'It is built on a <strong>primary key</strong> in each table, <strong>foreign keys</strong> as links, and one-to-one or one-to-many relationships, so the data is normalised.'
      ]
    },
    {
      spec: '7.1.1', lesson: 2,
      heading: 'Drawbacks of a relational database',
      points: [
        '<strong>Unstructured data</strong> – not ideal for images, video, or varied data such as IoT sensor readings.',
        '<strong>Performance at scale</strong> – can slow down with huge volumes of data and many users at once.',
        '<strong>Fixed schema</strong> – the tables are defined in advance, so changing requirements are harder to handle.',
        '<strong>Resource hungry</strong> – needs more storage and processing power as it grows.',
        '<strong>Scalability depends on the data</strong> – strong for structured data with complex links, weaker for huge, fast, unstructured data. Say which kind of data you mean; do not list it as both a benefit and a drawback.'
      ]
    },
    {
      spec: '7.1.1', lesson: 2,
      heading: 'Other contemporary database systems',
      html: '<table><thead><tr><th scope="col">Type</th><th scope="col">What it stores</th><th scope="col">Benefit</th><th scope="col">Drawback</th></tr></thead><tbody>' +
        '<tr><td>Document store</td><td>Flexible, self-describing documents, such as a post with its photos and tags</td><td>Handles varied data with no fixed columns</td><td>Data may be repeated; fewer built-in consistency checks</td></tr>' +
        '<tr><td>Key-value store</td><td>A value against a unique key, like a very large dictionary</td><td>Very fast look-up by key</td><td>Hard to search by anything except the key</td></tr>' +
        '<tr><td>Distributed database</td><td>Data spread over many servers, often in the cloud</td><td>Copes with huge volume; survives a server failing</td><td>Harder to keep copies consistent and to manage</td></tr>' +
        '</tbody></table>' +
        '<p><strong>There is no single best database.</strong> A one-user price list is fine as a flat file; linked, structured data that must be accurate and secure suits a relational database; huge, fast or unstructured data may suit another type.</p>'
    },
    /* ---------- 7.1.2 ---------- */
    {
      spec: '7.1.2', lesson: 1,
      heading: 'Flat file vs relational database',
      html: '<table><thead><tr><th scope="col"></th><th scope="col">Flat file</th><th scope="col">Relational database</th></tr></thead><tbody>' +
        '<tr><td>Structure</td><td>One big table</td><td>Several linked tables</td></tr>' +
        '<tr><td>Repeated data</td><td>Same facts stored again and again</td><td>Each fact stored once</td></tr>' +
        '<tr><td>Changing data</td><td>Edit every copy; easy to miss one</td><td>Edit one row</td></tr>' +
        '<tr><td>Consistency</td><td>Copies can disagree</td><td>One copy, so always the same</td></tr>' +
        '<tr><td>Connecting data</td><td>Nothing links the rows</td><td>Keys link the tables</td></tr>' +
        '</tbody></table>' +
        '<ul><li><strong>Redundancy</strong> = the same data stored more than once.</li>' +
        '<li><strong>Inconsistency</strong> = copies that no longer match.</li>' +
        '<li>Flat file problems: change one fact and miss a copy; delete a row and lose other facts with it; cannot add something new (such as a new staff member) until a related record exists.</li></ul>'
    },
    {
      spec: '7.1.2', lesson: 1,
      heading: 'Primary keys and foreign keys',
      points: [
        '<strong>Primary key</strong> – a field (or fields) that uniquely identifies every record in a table. It must be <strong>unique</strong>, <strong>never empty</strong> and <strong>stable</strong> (does not change).',
        'Names, surnames and phone numbers make poor keys: two people can share a name, and phone numbers change. Use an ID field such as BorrowerID.',
        '<strong>Composite key</strong> – two or more fields that are unique only when combined, e.g. (BorrowerID, BookID, LoanDate). A simple ID is usually added instead.',
        '<strong>Foreign key</strong> – a field in one table that is the primary key of another table. It creates the link.',
        '<strong>Referential integrity</strong> – every foreign key value must match a real primary key, so the database refuses a record that points at something that does not exist. No orphan records.'
      ]
    },
    {
      spec: '7.1.2', lesson: 1,
      heading: 'Indexes and links',
      points: [
        'An <strong>index</strong> works like the index at the back of a book: the database jumps straight to the record instead of checking every row.',
        '<strong>Primary index</strong> – made automatically on the primary key.',
        '<strong>Unique index</strong> – stops two records sharing a value, such as an email address.',
        '<strong>Secondary index</strong> – on a field searched often that is not the key, such as Surname. A table can have several.',
        'Trade-off: searches get faster, but an index takes up storage and slows down adding and editing records.',
        '<strong>Links</strong> are the relationships between tables, made by a foreign key matching a primary key: one-to-one, one-to-many or many-to-many.'
      ]
    },
    /* ---------- 7.1.3 ---------- */
    {
      spec: '7.1.3', lesson: 1,
      heading: 'Three kinds of link',
      html: '<table><thead><tr><th scope="col">Link</th><th scope="col">Example</th><th scope="col">Meaning</th></tr></thead><tbody>' +
        '<tr><td>One-to-one (1:1)</td><td>Borrower – LibraryCard</td><td>One borrower has one card; one card belongs to one borrower.</td></tr>' +
        '<tr><td>One-to-many (1:M)</td><td>Borrower – Loan</td><td>One borrower makes many loans; each loan is for one borrower.</td></tr>' +
        '<tr><td>Many-to-many (M:M)</td><td>Book – Author</td><td>A book can have many authors; an author writes many books.</td></tr>' +
        '</tbody></table>' +
        '<p>A <strong>many-to-many</strong> link cannot be stored directly – neither table can hold the foreign key. Add a <strong>link table</strong> in the middle (e.g. BookAuthor) holding a foreign key to <em>both</em> tables. Each side then becomes one-to-many, with the crow’s foot at the link table.</p>'
    },
    {
      spec: '7.1.3', lesson: 1,
      heading: 'Drawing an ERD',
      points: [
        '<strong>Rectangle</strong> = an entity (a table). <strong>Line</strong> = a relationship. <strong>Crow’s foot</strong> = the MANY end.',
        'Step 1: list the entities – the things stored.',
        'Step 2: link each related pair.',
        'Step 3: put a crow’s foot on each MANY end.',
        'Step 4: replace any many-to-many with a link table.',
        'Your notes also show ovals and diamonds (Chen notation), but draw plain rectangles and crow’s feet in the exam.'
      ]
    },
    /* ---------- 7.1.4 ---------- */
    {
      spec: '7.1.4', lesson: 2,
      heading: 'What is a view?',
      points: [
        'A <strong>view</strong> is a virtual table showing only the data one user or group needs. One database, many views.',
        'It hides columns and/or rows of the real table – it is <strong>not</strong> a second copy.',
        'Change a value in the real table and every view that shows it updates automatically.',
        'A view can pull several tables together, so a user sees one simple screen without needing to know about keys or joins.',
        'Share everything and private data goes where it is not needed; share too little and a role cannot do its job. Each role gets what it needs, no more.'
      ]
    },
    {
      spec: '7.1.4', lesson: 2,
      heading: 'Advantages of different views',
      points: [
        '<strong>Data security</strong> – sensitive fields or tables are hidden from users who do not need them.',
        '<strong>Role-based access</strong> – different user groups get different views, access rights or privileges.',
        '<strong>Read-only access / data integrity</strong> – some data is visible but cannot be edited, so users cannot make unauthorised or accidental changes.',
        '<strong>Restricted actions</strong> – a role can be stopped from running queries, altering the structure or deleting records.',
        '<strong>Pre-defined queries</strong> – a complicated query is built once and offered ready to use.',
        '<strong>Simpler access</strong> – data from several tables appears as one, and views can be reused by other developers.',
        '<strong>Usability and performance</strong> – users see only what the task needs, and less data is fetched.'
      ]
    }
  ],

  /* ============================================================ MISCONCEPTIONS */
  misconceptions: [
    { spec: '7.1.1', lesson: 2, wrong: 'A relational database is always the best choice.', right: 'It depends on the data. Huge, fast or unstructured data (photos, video, sensor readings) may suit a document store or distributed database better.' },
    { spec: '7.1.2', lesson: 1, wrong: 'A name or phone number makes a good primary key.', right: 'Two people can share a name, and phone numbers change. A primary key must be unique, never empty and stable – use an ID field.' },
    { spec: '7.1.2', lesson: 1, wrong: 'Adding indexes to every field just makes the database faster.', right: 'Searches get faster, but each index takes up storage and slows down adding and editing records.' },
    { spec: '7.1.3', lesson: 1, wrong: 'A many-to-many link can be stored by adding a column listing all the related records.', right: 'Add a link table holding a foreign key to both tables, turning the many-to-many into two one-to-many links.' },
    { spec: '7.1.4', lesson: 2, wrong: 'A view is a second copy of the table.', right: 'A view is a virtual table. The data is stored once; the view only shows part of it, and updates when the real table changes.' }
  ],

  /* ===================================================== EXAM TECHNIQUE (from the lessons) */
  examTips: [
    { spec: '7.1.1', lesson: 2, text: 'Six-mark answers are marked point by point: each point must be different. Point, reason, example – and use the scenario in every point.' },
    { spec: '7.1.1', lesson: 2, text: '“Discuss” means both sides and a judgement. Eleven-mark answers are banded, so reasoning, balance and examples count.' },
    { spec: '7.1.1', lesson: 2, text: '“Faster” or “better” on its own earns nothing – say what it does and why that helps.' },
    { spec: '7.1.2', lesson: 1, text: 'When asked for a primary key, name the field and give a reason: unique, never empty or does not change.' },
    { spec: '7.1.3', lesson: 1, text: 'In an ERD, every entity must be drawn and the many end marked on each link to earn that link’s mark.' },
    { spec: '7.1.4', lesson: 2, text: 'For views: name the advantage, say why it helps, then give an example from the scenario.' }
  ],

  /* ================================================================ FLASHCARDS */
  flashcards: [
    /* 7.1.1 */
    { id: 'u1t7-711-fc1', spec: '7.1.1', lesson: 2, front: 'Two benefits of a relational database over a flat file?', back: 'Any two: avoids duplication; minimised inconsistency; easier to change data; easier security (views, passwords); easier backup and restore; queries, sorting, forms and reports.' },
    { id: 'u1t7-711-fc2', spec: '7.1.1', lesson: 2, front: 'Four drawbacks of a relational database?', back: 'Not ideal for unstructured data; can slow down with huge volumes and many users; fixed schema; needs more storage and processing power as it grows.' },
    { id: 'u1t7-711-fc3', spec: '7.1.1', lesson: 2, front: 'Document store?', back: 'Stores flexible, self-describing documents. Handles varied data with no fixed columns, but data may be repeated with fewer consistency checks.' },
    { id: 'u1t7-711-fc4', spec: '7.1.1', lesson: 2, front: 'Key-value store?', back: 'Stores a value against a unique key. Very fast look-up by key, but hard to search by anything else.' },
    { id: 'u1t7-711-fc5', spec: '7.1.1', lesson: 2, front: 'Distributed database?', back: 'Spreads data over many servers. Copes with huge volume and survives a server failing, but copies are harder to keep consistent.' },
    /* 7.1.2 */
    { id: 'u1t7-712-fc1', spec: '7.1.2', lesson: 1, front: 'Redundancy and inconsistency?', back: 'Redundancy: the same data stored more than once. Inconsistency: copies that no longer match.' },
    { id: 'u1t7-712-fc2', spec: '7.1.2', lesson: 1, front: 'Primary key?', back: 'A field (or fields) that uniquely identifies every record in a table. Unique, never empty, stable.' },
    { id: 'u1t7-712-fc3', spec: '7.1.2', lesson: 1, front: 'Foreign key?', back: 'A field in one table that is the primary key of another table. It creates the link.' },
    { id: 'u1t7-712-fc4', spec: '7.1.2', lesson: 1, front: 'Referential integrity?', back: 'Every foreign key value must match a real primary key – no orphan records.' },
    { id: 'u1t7-712-fc5', spec: '7.1.2', lesson: 1, front: 'Composite key?', back: 'Two or more fields that are unique only when combined.' },
    { id: 'u1t7-712-fc6', spec: '7.1.2', lesson: 1, front: 'Index – benefit and cost?', back: 'Finds records without checking every row, so searches are faster. Costs storage and slows down adding and editing.' },
    /* 7.1.3 */
    { id: 'u1t7-713-fc1', spec: '7.1.3', lesson: 1, front: 'ERD symbols?', back: 'Rectangle = entity; line = relationship; crow’s foot = the MANY end.' },
    { id: 'u1t7-713-fc2', spec: '7.1.3', lesson: 1, front: 'How is a many-to-many link stored?', back: 'With a link table holding a foreign key to both tables – two one-to-many links, crow’s feet at the link table.' },
    /* 7.1.4 */
    { id: 'u1t7-714-fc1', spec: '7.1.4', lesson: 2, front: 'View?', back: 'A virtual table showing only the data one user or group needs. Not a copy – it updates when the real table changes.' },
    { id: 'u1t7-714-fc2', spec: '7.1.4', lesson: 2, front: 'Three advantages of different users having different views?', back: 'Any three: security (hidden fields); role-based access rights; read-only data prevents unauthorised changes; pre-defined queries; simpler access to several tables; usability; performance.' }
  ],

  /* ================================================================= QUESTIONS */
  questions: [
    /* ---------- 7.1.1 ---------- */
    {
      id: 'u1t7-711-q1', spec: '7.1.1', lesson: 2, type: 'mcq', skill: 'recall',
      question: 'Which of these is a <strong>drawback</strong> of a relational database?',
      options: ['Its tables must be defined in advance, so changing requirements are harder', 'Each fact is stored only once', 'It can give different users different views', 'It can be backed up and restored after a disaster'],
      answer: 0,
      feedback: ['', 'That avoids duplication – a benefit.', 'Views improve security – a benefit.', 'Easier backup and restore is a benefit.'],
      explanation: 'A fixed schema is a drawback: the structure is planned in advance, so changing requirements are harder to handle.'
    },
    {
      id: 'u1t7-711-q2', spec: '7.1.1', lesson: 2, type: 'mcq', skill: 'application',
      question: 'A wildlife charity collects millions of camera-trap photos and video clips, each with different tags and notes. Which type of database suits this best?',
      options: ['A document store', 'A flat file', 'One relational table with a column for every possible tag', 'A key-value store searched by any tag'],
      answer: 0,
      feedback: ['', 'One table with no links cannot cope with this volume or variety.', 'Unstructured, varied data does not fit fixed columns.', 'A key-value store is hard to search by anything except the key.'],
      explanation: 'Varied, unstructured content with no fixed columns suits a document store.'
    },
    {
      id: 'u1t7-711-q3', spec: '7.1.1', lesson: 2, type: 'mcq', skill: 'recall',
      question: 'What is a key-value store best at?',
      options: ['Very fast look-up of a value using its unique key', 'Searching by any field in any combination', 'Linking many tables with foreign keys', 'Storing data across many servers so one can fail'],
      answer: 0,
      feedback: ['', 'That is its weakness – it is hard to search by anything except the key.', 'That describes a relational database.', 'That describes a distributed database.'],
      explanation: 'A key-value store is like a very large dictionary: very fast look-up by key, but hard to search any other way.'
    },
    {
      id: 'u1t7-711-q4', spec: '7.1.1', lesson: 2, type: 'mcq', skill: 'application',
      question: 'A dentist’s surgery stores patients, appointments and treatments. Accuracy and security matter most. Which is the sensible choice?',
      options: ['A relational database', 'A flat file', 'A key-value store', 'A document store'],
      answer: 0,
      feedback: ['', 'Patients, appointments and treatments link together; a flat file would repeat data.', 'The surgery needs to search and report on many fields, not just one key.', 'The data is structured with fixed fields, so it does not need a document store.'],
      explanation: 'Structured, linked data where accuracy and security matter suits a relational database, with views for each role.'
    },
    {
      id: 'u1t7-711-q5', spec: '7.1.1', lesson: 2, type: 'mcq', skill: 'technique',
      question: 'Which sentence would earn a mark in a “benefits of a relational database” answer about a gym?',
      options: ['It avoids duplication, so a member’s address is stored once and changed in one place, and the copies cannot disagree.', 'A relational database is better and faster.', 'It is more secure and better than a flat file.', 'Relational databases are used by lots of companies.'],
      answer: 0,
      feedback: ['', '“Better” and “faster” alone are too vague.', 'Vague – it needs to say what makes it more secure, e.g. views or passwords.', 'This is not a benefit of the system.'],
      explanation: 'Point, reason, example: name the benefit, say why it helps, and use the scenario.'
    },
    {
      id: 'u1t7-711-q6', spec: '7.1.1', lesson: 2, type: 'mcq', skill: 'technique',
      question: 'An 11-mark question says “<strong>Discuss</strong> the benefits and drawbacks of using a relational database”. What does a top-band answer need?',
      options: ['Many different points on both sides, explained with examples, and a judgement', 'Only benefits, as many as possible', 'One benefit and one drawback explained in great detail', 'A list of key terms with definitions'],
      answer: 0,
      feedback: ['', '“Discuss” needs both sides – a one-sided answer is not balanced.', 'The top band needs nine or more detailed points.', 'Definitions alone have no reasoning or balance.'],
      explanation: 'Discuss = both sides + a judgement. The top band needs nine or more relevant, detailed points, balanced and justified with examples.'
    },
    /* ---------- 7.1.2 ---------- */
    {
      id: 'u1t7-712-q1', spec: '7.1.2', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A library keeps every loan in one table, with the borrower’s address typed on every row. A borrower moves house. What is the main risk?',
      options: ['A row is missed, so the table holds two different addresses for one borrower', 'The table is deleted', 'The borrower’s loans are lost', 'The database refuses the change'],
      answer: 0,
      feedback: ['', 'Editing data does not delete the table.', 'Changing an address does not remove loans.', 'A flat file will accept the edit – that is the problem.'],
      explanation: 'Redundancy (the same address stored many times) leads to inconsistency when one copy is missed.'
    },
    {
      id: 'u1t7-712-q2', spec: '7.1.2', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Which pair of features must a primary key have?',
      options: ['Unique for every record and never empty', 'Short and easy to remember', 'The first field and written in capitals', 'Always a number'],
      answer: 0,
      feedback: ['', 'Being memorable does not make it a key.', 'Its position or format does not matter.', 'A key can be text, e.g. B102.'],
      explanation: 'A primary key must be unique and never empty (and ideally stable).'
    },
    {
      id: 'u1t7-712-q3', spec: '7.1.2', lesson: 1, type: 'input', skill: 'application',
      question: 'Loan (LoanID, BookID, BorrowerID, DateOut). The Borrower table has primary key BorrowerID and the Book table has primary key BookID. Name <strong>one</strong> foreign key in the Loan table.',
      accept: ['BookID', 'BorrowerID'],
      explanation: 'BookID and BorrowerID are both foreign keys: each is the primary key of another table and links the loan to it. LoanID is the primary key.'
    },
    {
      id: 'u1t7-712-q4', spec: '7.1.2', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A loan is entered with BorrowerID R77, but there is no borrower R77. What does referential integrity do?',
      options: ['Refuses the new loan', 'Accepts it and creates borrower R77', 'Accepts it with BorrowerID left empty', 'Deletes the other loans'],
      answer: 0,
      feedback: ['', 'The database does not invent records.', 'It does not quietly change the data.', 'It does not touch other records.'],
      explanation: 'Every foreign key value must match a real primary key, so the loan is rejected – no orphan records.'
    },
    {
      id: 'u1t7-712-q5', spec: '7.1.2', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'Staff often search the Book table by Title. Why add a secondary index on Title?',
      options: ['Searches by title are faster because not every row is checked', 'Every title becomes unique', 'Title becomes the primary key', 'It saves storage space'],
      answer: 0,
      feedback: ['', 'That would be a unique index – two books can share a title.', 'An index does not change the key.', 'An index uses extra storage.'],
      explanation: 'A secondary index is on a field searched often that is not the key. It speeds up searches but costs storage and slows editing.'
    },
    {
      id: 'u1t7-712-q6', spec: '7.1.2', lesson: 1, type: 'input', skill: 'recall',
      question: 'What word describes the problem of the same data being stored more than once?',
      accept: ['redundancy', 'data redundancy', 'duplication', 'data duplication'],
      explanation: 'Redundancy = the same data stored more than once. It leads to inconsistency.'
    },
    /* ---------- 7.1.3 ---------- */
    {
      id: 'u1t7-713-q1', spec: '7.1.3', lesson: 1, type: 'mcq', skill: 'application',
      question: 'A borrower makes many loans and each loan is for one borrower. Where does the crow’s foot go on the ERD?',
      options: ['At the Loan end', 'At the Borrower end', 'At both ends', 'Neither end'],
      answer: 0,
      feedback: ['', 'The crow’s foot marks the MANY end – there are many loans.', 'Both ends would mean many-to-many.', 'One-to-many always has one crow’s foot.'],
      explanation: 'One borrower to many loans: the crow’s foot goes at Loan.'
    },
    {
      id: 'u1t7-713-q2', spec: '7.1.3', lesson: 1, type: 'mcq', skill: 'application',
      question: 'Which pair has a <strong>many-to-many</strong> relationship?',
      options: ['Book and Author', 'Borrower and LibraryCard', 'Borrower and Loan', 'Loan and Book'],
      answer: 0,
      feedback: ['', 'One borrower has one card – one-to-one.', 'One borrower has many loans – one-to-many.', 'One book has many loans, but each loan is for one book – one-to-many.'],
      explanation: 'A book can have many authors and an author writes many books.'
    },
    {
      id: 'u1t7-713-q3', spec: '7.1.3', lesson: 1, type: 'mcq', skill: 'recall',
      question: 'How is a many-to-many relationship stored in a relational database?',
      options: ['A link table holding a foreign key to each of the two tables', 'An extra column in one table listing every related record', 'A second copy of one of the tables', 'It cannot be stored'],
      answer: 0,
      feedback: ['', 'A list in one field breaks the one-fact-per-field rule and cannot be linked.', 'Copying a table causes redundancy.', 'It can – with a link table.'],
      explanation: 'The link table turns the many-to-many into two one-to-many links.'
    },
    {
      id: 'u1t7-713-q4', spec: '7.1.3', lesson: 1, type: 'mcq', skill: 'technique',
      question: 'An ERD question asks for customers, rooms and bookings. A student draws Customer joined straight to Room with crow’s feet at both ends. What is the best advice?',
      options: ['Add a Booking entity in the middle, with the crow’s foot at Booking on both links', 'Remove the crow’s feet', 'Draw the entities as ovals', 'It is fine as drawn and will earn full marks'],
      answer: 0,
      feedback: ['', 'The many ends must be marked to earn the link marks.', 'Use plain rectangles in the exam.', 'Missing an entity named in the question loses marks.'],
      explanation: 'Draw every entity in the question, and resolve many-to-many with a link entity – Booking is the link here.'
    },
    {
      id: 'u1t7-713-q5', spec: '7.1.3', lesson: 1, type: 'input', skill: 'recall',
      question: 'In an ERD, what shape represents an entity?',
      accept: ['rectangle', 'a rectangle', 'box', 'a box'],
      explanation: 'Rectangle = entity, line = relationship, crow’s foot = the many end.'
    },
    /* ---------- 7.1.4 ---------- */
    {
      id: 'u1t7-714-q1', spec: '7.1.4', lesson: 2, type: 'mcq', skill: 'recall',
      question: 'What is a view in a database?',
      options: ['A virtual table showing only the data one user or group needs', 'A second copy of the whole database', 'A backup of the tables', 'An index that speeds up searches'],
      answer: 0,
      feedback: ['', 'A view is not a copy – the data is stored once.', 'A backup is a copy kept for recovery.', 'That is an index.'],
      explanation: 'One database, many views: each view shows a slice of the real tables.'
    },
    {
      id: 'u1t7-714-q2', spec: '7.1.4', lesson: 2, type: 'mcq', skill: 'application',
      question: 'At a dentist’s surgery, receptionists can see patients’ phone numbers and appointments but not their treatment notes. Which advantage of views is this?',
      options: ['Data security', 'Lower cost', 'Faster backups', 'Removing the need for keys'],
      answer: 0,
      feedback: ['', 'Views are about who sees what, not cost.', 'Views do not change how backups work.', 'Every table still needs a primary key.'],
      explanation: 'Sensitive fields are hidden from users who do not need them.'
    },
    {
      id: 'u1t7-714-q3', spec: '7.1.4', lesson: 2, type: 'mcq', skill: 'application',
      question: 'A patient’s phone number is changed in the Patient table. What happens to the receptionist’s view?',
      options: ['It shows the new number automatically', 'It shows the old number until it is rebuilt', 'It shows both numbers', 'It is deleted'],
      answer: 0,
      feedback: ['', 'A view is not a stored copy, so it cannot go out of date.', 'The data is stored once, so there is only one number.', 'Changing data does not remove views.'],
      explanation: 'A view is a virtual table, so it always reflects the real table.'
    },
    {
      id: 'u1t7-714-q4', spec: '7.1.4', lesson: 2, type: 'mcq', skill: 'application',
      question: 'Dentists can see the price list but cannot edit it. Which benefit of views does this give?',
      options: ['It prevents unauthorised changes', 'It makes the table smaller', 'It speeds up adding new records', 'It removes the need for a primary key'],
      answer: 0,
      feedback: ['', 'The real table is the same size.', 'Read-only access does not speed up adding records.', 'Keys are still needed.'],
      explanation: 'Read-only access protects data integrity: users cannot make unauthorised or accidental changes.'
    },
    {
      id: 'u1t7-714-q5', spec: '7.1.4', lesson: 2, type: 'mcq', skill: 'technique',
      question: 'Which answer point about views would earn the most credit for the dentist’s surgery?',
      options: ['Read-only access: the practice manager can view treatments but not edit them, so prices cannot be changed by mistake.', 'Views make it more secure.', 'Views are good because everyone can see everything.', 'Views are a type of index.'],
      answer: 0,
      feedback: ['', 'Too vague – say what is hidden and give an example.', 'That is the opposite of the point of views.', 'Incorrect – a view is a virtual table.'],
      explanation: 'Name the advantage, say why it helps, and give an example from the scenario – examples earn extra credit.'
    }
  ],

  /* ============================================================== EXAM-STYLE */
  exam: [
    {
      id: 'u1t7-711-e1', spec: '7.1.1', lesson: 2, marks: 6,
      context: 'A small theatre stores customers, shows and ticket sales in one large spreadsheet. The manager is thinking of moving to a relational database.',
      question: 'Discuss the benefits of a relational database system over a flat file system for the theatre.',
      markPoints: [
        'Avoids data duplication – each customer is stored once.',
        'Minimised inconsistency – one copy cannot disagree with itself.',
        'Easier to change data and the data format, and to add or remove data.',
        'A primary key in each table, with foreign keys linking the tables.',
        'One-to-one and one-to-many relationships can be modelled; the data is normalised.',
        'Easier to keep secure: different views, passwords and write-protection.',
        'Easier to back up and to restore after a disaster.',
        'Queries, searches, sorting, data-entry forms, reports and calculated fields.',
        'Validation checks the data is reasonable; verification checks consistency.'
      ],
      technique: 'One mark per different point, up to six. “Faster” or “better” alone earns nothing; reasons and examples support a point but do not add marks.'
    },
    {
      id: 'u1t7-711-e2', spec: '7.1.1', lesson: 2, marks: 3,
      question: 'Name one database system other than a relational database. Describe what it stores and give one benefit of using it.',
      markPoints: [
        'Names a type: document store / key-value store / distributed database.',
        'Describes it: flexible self-describing documents / a value stored against a unique key / data spread over many servers.',
        'Benefit: handles varied data with no fixed columns / very fast look-up by key / copes with huge volume and survives a server failing.'
      ],
      technique: 'Know one example with a benefit and a drawback.'
    },
    {
      id: 'u1t7-712-e1', spec: '7.1.2', lesson: 1, marks: 5,
      context: 'A music school stores its lessons in two tables.<br>Pupil (PupilID, Name, Instrument)<br>Lesson (LessonID, PupilID, LessonDate, Room)',
      question: '(a) State the primary key of the Pupil table and give one reason it is suitable. [2]<br>(b) Name the type of key that PupilID is in the Lesson table and explain what it does. [2]<br>(c) State one benefit of adding an index to the Name field. [1]',
      markPoints: [
        '(a) PupilID.',
        '(a) It is unique for each pupil / never empty / does not change (Name is unsuitable because two pupils can share a name).',
        '(b) Foreign key.',
        '(b) It is the primary key of Pupil held in Lesson, linking each lesson to one pupil.',
        '(c) Searching by name is faster because the database does not check every row.'
      ],
      technique: '“Makes the database faster” alone is too vague for (c) – say what gets faster.'
    },
    {
      id: 'u1t7-712-e2', spec: '7.1.2', lesson: 1, marks: 2,
      question: 'A music school first kept every lesson in ONE table, with the pupil’s name and phone number on every row. Describe one problem this causes.',
      markPoints: [
        'The pupil’s details are repeated on every row (redundancy).',
        'If a phone number changes every copy must be edited, and a missed row leaves the data inconsistent.',
        'Also: wasted storage / deleting a pupil’s last lesson loses their details / a pupil cannot be stored until they have a lesson.'
      ]
    },
    {
      id: 'u1t7-713-e1', spec: '7.1.3', lesson: 1, marks: 4,
      context: 'A bike repair workshop stores details of customers, bikes, repairs and mechanics. A customer owns many bikes, and each bike belongs to one customer. A bike can have many repairs; each repair is for one bike. A mechanic carries out many repairs; each repair is done by one mechanic.',
      question: 'Draw an entity relationship diagram for the workshop.',
      markPoints: [
        'Four entities: Customer, Bike, Repair and Mechanic.',
        'Customer to Bike is one-to-many, crow’s foot at Bike.',
        'Bike to Repair is one-to-many, crow’s foot at Repair.',
        'Mechanic to Repair is one-to-many, crow’s foot at Repair.'
      ],
      technique: 'Draw every entity, then link each pair and mark the many end on every link.'
    },
    {
      id: 'u1t7-714-e1', spec: '7.1.4', lesson: 2, marks: 6,
      context: 'A dentist’s surgery stores patients, appointments, treatments and payments in one database. Receptionists, dentists and the practice manager all use it.',
      question: 'Describe the advantages of different users having different views of the data.',
      markPoints: [
        'Different user groups have different views, access rights or privileges.',
        'Security: fields or tables can be hidden, e.g. receptionists cannot see treatment notes.',
        'Some data can be read-only, preventing unauthorised changes, e.g. dentists can read but not edit payments.',
        'Users can be stopped from running queries, altering the structure or deleting records.',
        'A complicated query can be pre-defined and offered ready to use, e.g. today’s appointments for each dentist.',
        'A view can simplify access to data spread over several tables, e.g. patient, appointment and dentist shown together.',
        'Performance: views can be set up for speed and reused by other developers.',
        'Usability: users see only what they need, so the screen is simpler and quicker to use.'
      ],
      technique: 'One mark per different point; use the surgery in every point – relevant examples earn extra credit.'
    }
  ],

  /* ============================================================ TRACE TABLES */
  traces: [
    {
      id: 'u1t7-711-t1', spec: '7.1.1', lesson: 2,
      title: 'Which database?',
      intro: '<p>For each scenario, choose a sensible type of database (flat file, relational, document store or distributed) and give the reason.</p>',
      code: 'Choose the type that fits the data and what is done with it.',
      columns: ['Scenario', 'Sensible choice', 'Why'],
      rows: [
        ['Café menu with prices', 'Flat file', 'One table, one user, nothing to link'],
        ['College: students, tutors, courses', 'Relational', 'Linked, structured data; views for each role'],
        ['Video-sharing site’s clips and comments', 'Document store', 'Varied, unstructured content with no fixed columns'],
        ['Readings from thousands of smart meters', 'Distributed', 'Huge volume arriving fast; one server struggles']
      ],
      given: [[0, 0], [1, 0], [2, 0], [3, 0]],
      explanation: 'There is no single best database: the choice depends on the data and what is done with it.'
    },
    {
      id: 'u1t7-712-t1', spec: '7.1.2', lesson: 1,
      title: 'Key detective: a library',
      intro: '<p>The library uses these tables:<br>Borrower (BorrowerID, Name, Phone)<br>Book (BookID, Title, Genre)<br>Loan (LoanID, BorrowerID, BookID, DateOut)<br>Fill in the primary key and any foreign keys of each table.</p>',
      code: 'Primary key: unique, never empty, stable. Foreign key: the primary key of another table.',
      columns: ['Table', 'Primary key', 'Foreign key(s)'],
      rows: [
        ['Borrower', 'BorrowerID', 'None'],
        ['Book', 'BookID', 'None'],
        ['Loan', 'LoanID', 'BorrowerID, BookID']
      ],
      given: [[0, 0], [1, 0], [2, 0]],
      explanation: 'Each table has an ID as its primary key. Loan holds the primary keys of Borrower and Book as foreign keys, which links each loan to one borrower and one book.'
    },
    {
      id: 'u1t7-713-t1', spec: '7.1.3', lesson: 1,
      title: 'Resolving many-to-many: a library',
      intro: '<p>A book can have many authors and an author can write many books. Each loan is for one book and one borrower. Fill in the type of each link and where the crow’s foot goes once the many-to-many is resolved with a link entity called BookAuthor.</p>',
      code: 'Crow’s foot = the MANY end. Replace any many-to-many with a link table.',
      columns: ['Link', 'Type', 'Crow’s foot at'],
      rows: [
        ['Borrower – Loan', 'One-to-many', 'Loan'],
        ['Book – Loan', 'One-to-many', 'Loan'],
        ['Book – Author (before)', 'Many-to-many', 'Both ends'],
        ['Book – BookAuthor', 'One-to-many', 'BookAuthor'],
        ['Author – BookAuthor', 'One-to-many', 'BookAuthor']
      ],
      given: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0]],
      explanation: 'BookAuthor holds a foreign key to Book and to Author, turning the many-to-many into two one-to-many links with the crow’s feet at the link entity.'
    }
  ]
});
