/* Unit 4: Computer Architecture, Data, Communication and Applications (A2). Lesson files go in resources/unit4/. */
RS.course.registerUnit({
  number: 4,
  level: 'A2',
  title: 'Computer Architecture, Data, Communication and Applications',
  assessment: 'Written examination: 2 hours · 20% of A level',
  summary: 'Computer architecture, communication, data representation, organisation and structure of data, programs, algorithms and software applications.',
  topics: [
    {
      number: 1,
      title: 'Hardware and communication',
      summary: 'Contemporary architecture; limits to parallelisation and runtime calculations; assembly language; voice input; wireless networking.',
      spec: [
        { code: '1.1.1', lessons: [], text: 'Identify and describe the main components of contemporary computer architecture.' },
        { code: '1.1.2', lessons: [], text: 'Describe and explain the limiting factors to parallelisation in parallel processing.' },
        { code: '1.1.3', lessons: [], text: 'Calculate the runtime of given tasks as a result of parallelisation and evaluate the effect of parallelisation.' },
        { code: '1.2.1', lessons: [], text: 'Write simple programs in assembly language and demonstrate how these programs could be executed.' },
        { code: '1.3.1', lessons: [], text: 'Describe and differentiate between voice input for command and control systems to operate a computer system, vocabulary dictation systems for general input and voice print recognition for security. Discuss the suitability of each system in different situations.' },
        { code: '1.4.1', lessons: [], text: 'Identify and describe applications where connecting a portable device to a network is required.' },
        { code: '1.4.2', lessons: [], text: 'Describe the hardware required to make a wireless connection and explain how this might be achieved using contemporary wireless technologies.' }
      ]
    },
    {
      number: 2,
      title: 'Data transmission',
      summary: 'Calculating data transfer rates and lowest cost routes; the internet as world-wide infrastructure.',
      spec: [
        { code: '2.1.1', lessons: [], text: 'Calculate data transfer rates on a network.' },
        { code: '2.1.2', lessons: [], text: 'Calculate lowest cost routes on a network.' },
        { code: '2.1.3', lessons: [], text: 'Describe the internet in terms of a world-wide communications infrastructure.' }
      ]
    },
    {
      number: 3,
      title: 'Data representation and data types',
      summary: 'AS content at a more demanding level, plus logical and arithmetic shifts, overflow and underflow.',
      spec: [
        { code: '3.1.1', lessons: [], text: 'Apply binary arithmetic techniques.' },
        { code: '3.1.2', lessons: [], text: 'Explain the representation of positive and negative integers in a fixed-length store using both two’s complement, and sign and magnitude representation.' },
        { code: '3.1.3', lessons: [], text: 'Describe the nature and uses of floating point form.' },
        { code: '3.1.4', lessons: [], text: 'State the advantages and disadvantages of representing numbers in integer and floating point forms.' },
        { code: '3.1.5', lessons: [], text: 'Convert between real number and floating point form.' },
        { code: '3.1.6', lessons: [], text: 'Describe truncation and rounding, and explain their effect upon accuracy.' },
        { code: '3.1.7', lessons: [], text: 'Explain and use shift functions: logical and arithmetic shifts. Interpret and apply shifts in algorithms and programs.' },
        { code: '3.1.8', lessons: [], text: 'Describe the causes of overflow and underflow.' }
      ]
    },
    {
      number: 4,
      title: 'Organisation and structure of data',
      summary: 'Creating, organising and processing files; hashing algorithms; multi-level indexes; managing overflow and file reorganisation.',
      spec: [
        { code: '4.1.1', lessons: [], text: 'Describe how files may be created, organised, updated and processed by programs.' },
        { code: '4.2.1', lessons: [], text: 'Explain the purpose of, and be able to use, a hashing algorithm.' },
        { code: '4.2.2', lessons: [], text: 'Compare different hashing algorithms.' },
        { code: '4.2.3', lessons: [], text: 'Explain the use of multi-level indexes.' },
        { code: '4.2.4', lessons: [], text: 'Explain the techniques used to manage overflow and the need for file re-organisation.' }
      ]
    },
    {
      number: 5,
      title: 'Databases and distributed systems',
      summary: 'Consistency, redundancy and independence; normalisation to 3NF; entity relationship modelling; SQL; DBMS and data dictionaries; Big Data; distributed systems.',
      spec: [
        { code: '5.1.1', lessons: [], text: 'Explain what is meant by data consistency, data redundancy and data independence.' },
        { code: '5.1.2', lessons: [], text: 'Explain what is meant by relational database organisation and data normalisation (first, second and third normal forms).' },
        { code: '5.1.3', lessons: [], text: 'Restructure data into third normal form.' },
        { code: '5.1.4', lessons: [], text: 'Explain and apply entity relationship modelling and use it to analyse problems.' },
        { code: '5.1.5', lessons: [], text: 'Explain how the data can be manipulated to provide the user with useful information.' },
        { code: '5.2.1', lessons: [], text: 'Explain and apply appropriate techniques for data validation and verification of data in databases.' },
        { code: '5.3.1', lessons: [], text: 'Explain the purpose of query languages.' },
        { code: '5.3.2', lessons: [], text: 'Construct and run queries using Structured Query Language (SQL).' },
        { code: '5.4.1', lessons: [], text: 'Explain the purpose of a database management system (DBMS) and data dictionaries.' },
        { code: '5.5.1', lessons: [], text: 'Explain what is meant by Big Data, predictive analytics, data warehousing and data mining.' },
        { code: '5.6.1', lessons: [], text: 'Explain that distribution can apply to both data and processing.' },
        { code: '5.6.2', lessons: [], text: 'Describe distributed databases and the advantages of such distribution.' }
      ]
    },
    {
      number: 6,
      title: 'The operating system',
      summary: 'Types of operating system; interrupts and priorities; memory management and buffering; scheduling, process states, time-slicing, polling and threading.',
      spec: [
        { code: '6.1.1', lessons: [], text: 'Explain the following types of system: batch, single-user (standalone), multi-user (multi-access), multi-tasking and multi-programming.' },
        { code: '6.2.1', lessons: [], text: 'Describe a range of conditions or events which could generate interrupts.' },
        { code: '6.2.2', lessons: [], text: 'Describe interrupt handling and the use of priorities.' },
        { code: '6.2.3', lessons: [], text: 'Describe the factors involved in allocating differing priorities.' },
        { code: '6.3.1', lessons: [], text: 'Explain the reasons for, and possible consequences of, partitioning of main memory.' },
        { code: '6.3.2', lessons: [], text: 'Describe methods of data transfer including the use of buffers to allow for differences in speed of devices.' },
        { code: '6.3.3', lessons: [], text: 'Describe buffering and explain why double buffering is used.' },
        { code: '6.4.1', lessons: [], text: 'Describe the principles of high level scheduling: processor allocation, allocation of devices and the significance of job priorities.' },
        { code: '6.4.2', lessons: [], text: 'Explain the three basic states of a process: running, ready and blocked.' },
        { code: '6.4.3', lessons: [], text: 'Explain the role of time-slicing, polling and threading.' }
      ]
    },
    {
      number: 7,
      title: 'The need for different types of software systems and their attributes',
      summary: 'Safety-related, control and expert systems; information exchange systems; search engines; effects of the internet.',
      spec: [
        { code: '7.1.1', lessons: [], text: 'Explain the use of a range of types of software including safety related, control, expert, wide and local area information exchange systems.' },
        { code: '7.2.1', lessons: [], text: 'Explain that some computer applications are safety related and require a high level of dependability, and hence that the development of safety critical systems is a highly specialised field.' },
        { code: '7.3.1', lessons: [], text: 'State the nature and scope of computer control and automation.' },
        { code: '7.3.2', lessons: [], text: 'Describe the benefits and implications of automation.' },
        { code: '7.4.1', lessons: [], text: 'Discuss the possible effects of expert systems on professional groups and the wider community.' },
        { code: '7.5.1', lessons: [], text: 'Describe the use of search engines on the internet.' },
        { code: '7.5.2', lessons: [], text: 'Describe common contemporary applications.' },
        { code: '7.5.3', lessons: [], text: 'Discuss the possible effects of the internet upon professional groups and the wider community.' }
      ]
    },
    {
      number: 8,
      title: 'Data security and integrity processes',
      summary: 'Online updating; cryptography; biometrics; malicious software; black hat and white hat hacking; penetration testing.',
      spec: [
        { code: '8.1.1', lessons: [], text: 'Explain the special security and integrity problems which can arise during online updating of files.' },
        { code: '8.2.1', lessons: [], text: 'Describe the need for and the purpose of cryptography.' },
        { code: '8.2.2', lessons: [], text: 'Describe techniques of cryptography and their role in protecting data.' },
        { code: '8.2.3', lessons: [], text: 'Follow algorithms and programs used in cryptography.' },
        { code: '8.2.4', lessons: [], text: 'Compare cryptographic methods and their relative strength.' },
        { code: '8.3.1', lessons: [], text: 'Describe the purpose and use of contemporary biometric technologies.' },
        { code: '8.3.2', lessons: [], text: 'Describe the benefits and drawbacks of biometric technologies.' },
        { code: '8.3.3', lessons: [], text: 'Describe the complexities of capturing, storing and processing biometric data.' },
        { code: '8.4.1', lessons: [], text: 'Describe types and mechanisms of malicious software and their vectors.' },
        { code: '8.4.2', lessons: [], text: 'Describe black hat hacking, white hat hacking and penetration testing.' }
      ]
    }
  ]
});
