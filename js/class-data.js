/*
 * Class view data (no DOM code).
 *
 * Students download a progress file for their teacher ("Send my progress to my teacher" on the
 * dashboard) and hand it in to a Microsoft Teams assignment. The teacher loads everyone's files on
 * the class page (#/class), where they are read in the browser only: nothing is uploaded or saved.
 *
 * File format: { app: 'alevel-cs-revision-class', version: 1, exported, student: { name, group },
 *                progress: { questions, flashcards, exam, traces, checklist, units }, examBank: { marks } }
 */
(function (root) {
  'use strict';
  var RS = (root.RS = root.RS || {});
  var APP = 'alevel-cs-revision-class';

  /** The file a student hands in: their progress and exam bank marks, without quiz history or drafts. */
  function buildExport(state, examBankMarks, now) {
    return {
      app: APP, version: 1, exported: (now || new Date()).toISOString(),
      student: { name: state.student.name, group: state.student.group },
      progress: {
        questions: state.questions, flashcards: state.flashcards, exam: state.exam, traces: state.traces,
        checklist: state.checklist, units: state.units
      },
      examBank: { version: 1, marks: examBankMarks }
    };
  }

  /** A safe file name, e.g. "cs-progress-Jo-Bloggs-13A.json". */
  function fileName(student) {
    var part = function (s) { return String(s || '').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, ''); };
    return ['cs-progress', part(student.name) || 'student', part(student.group)].filter(Boolean).join('-') + '.json';
  }

  /** Read one handed-in file. Returns { ok, student } or { ok: false, message }. Untrusted input. */
  function parse(text, file) {
    var raw;
    try { raw = JSON.parse(text); } catch (e) { return { ok: false, message: file + ' is not a progress file (not valid JSON).' }; }
    if (!raw || raw.app !== APP || typeof raw.student !== 'object' || !raw.student) {
      var hint = raw && raw.app === 'alevel-cs-revision' ? ' It is a backup made with Export progress; ask the student to use “Send my progress to my teacher” instead.' : '';
      return { ok: false, message: file + ' is not a progress file for the class view.' + hint };
    }
    var name = RS.store.cleanText(raw.student.name, 60);
    if (!name) return { ok: false, message: file + ' has no student name.' };
    var state = RS.store.sanitise(raw.progress || {});
    var exported = Date.parse(raw.exported) || 0;
    return {
      ok: true,
      student: {
        name: name, group: RS.store.cleanText(raw.student.group, 30), exported: exported, file: file,
        state: state, marks: RS.store.cleanExamBank(raw.examBank || {})
      }
    };
  }

  /** One entry per student (same name and class, ignoring case): the most recently exported file wins. */
  function merge(students) {
    var byKey = {};
    students.forEach(function (s) {
      var key = (s.name + '|' + s.group).toLowerCase();
      if (!byKey[key] || s.exported > byKey[key].exported) byKey[key] = s;
    });
    return Object.keys(byKey).map(function (k) { return byKey[k]; })
      .sort(function (a, b) { return a.name.localeCompare(b.name) || a.group.localeCompare(b.group); });
  }

  /**
   * Everything the class page shows for one unit.
   *  topics:   the unit's topics, each with the class's pooled past paper score, how many students
   *            have marked questions on it, rating counts and a class priority (exam weight x the
   *            average of each student's revise-first need)
   *  students: per student, each topic's past paper score, ratings and need, plus coverage
   *  gaps:     students who rate a topic mostly Confident but score under half on its past papers
   */
  function unitSummary(students, unit) {
    var u = RS.course.unit(unit);
    var topicList = u ? u.topics.filter(function (t) { return t.spec.length; }) : [];
    var perStudent = students.map(function (s) {
      var rows = RS.progress.reviseFirst(s.state, unit, s.marks);
      var byTopic = {};
      rows.forEach(function (r) { byTopic[r.topic] = r; });
      var marked = Object.keys(s.marks).filter(function (k) { return k.split(':')[0] === String(unit); }).length;
      var rated = rows.reduce(function (n, r) { return n + r.points - r.unrated; }, 0);
      var points = rows.reduce(function (n, r) { return n + r.points; }, 0);
      return { student: s, byTopic: byTopic, marked: marked, rated: rated, points: points };
    });

    var topics = topicList.map(function (t) {
      var x = { topic: t.number, title: t.title, score: 0, outOf: 0, students: 0, red: 0, amber: 0, green: 0, unrated: 0, need: 0, avgMarks: 0 };
      perStudent.forEach(function (p) {
        var r = p.byTopic[t.number];
        if (!r) return;
        x.avgMarks = r.avgMarks;
        x.need += r.need;
        x.red += r.red; x.amber += r.amber + r.doubt; x.green += r.green; x.unrated += r.unrated;
        if (r.pastPapers) { x.students++; x.score += r.pastPapers.score; x.outOf += r.pastPapers.outOf; }
      });
      x.percent = x.outOf ? RS.utils.percent(x.score, x.outOf) : null;
      x.need = perStudent.length ? x.need / perStudent.length : 0;
      x.priority = Math.round(x.avgMarks * x.need * 10) / 10;
      return x;
    });

    var gaps = [];
    perStudent.forEach(function (p) {
      Object.keys(p.byTopic).forEach(function (n) {
        var r = p.byTopic[n];
        if (r.pastPapers && r.pastPapers.questions >= 2 && r.pastPapers.percent < 50 && r.green + r.doubt >= r.points / 2) {
          gaps.push({ name: p.student.name, group: p.student.group, topic: r.topic, title: r.title, percent: r.pastPapers.percent,
            questions: r.pastPapers.questions, confident: r.green + r.doubt, points: r.points });
        }
      });
    });
    gaps.sort(function (a, b) { return a.percent - b.percent || a.name.localeCompare(b.name); });

    return {
      unit: unit, topics: topics, students: perStudent, gaps: gaps,
      ranked: topics.slice().sort(function (a, b) { return b.priority - a.priority || b.avgMarks - a.avgMarks || a.topic - b.topic; })
    };
  }

  /** Comma-separated values for a spreadsheet: one row per student, past paper % per topic. */
  function toCsv(summary) {
    var cell = function (v) {
      var s = v == null ? '' : String(v);
      if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // stop spreadsheet formulas in names
      return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    };
    var head = ['Student', 'Class', 'Past paper questions marked', 'Checklist points rated']
      .concat(summary.topics.map(function (t) { return 'Topic ' + t.topic + ' ' + t.title + ' (past paper %)'; }));
    var lines = [head.map(cell).join(',')];
    summary.students.forEach(function (p) {
      lines.push([p.student.name, p.student.group, p.marked, p.rated + ' of ' + p.points].concat(summary.topics.map(function (t) {
        var r = p.byTopic[t.topic];
        return r && r.pastPapers ? r.pastPapers.percent : '';
      })).map(cell).join(','));
    });
    return lines.join('\r\n') + '\r\n';
  }

  RS.classData = { APP: APP, buildExport: buildExport, fileName: fileName, parse: parse, merge: merge, unitSummary: unitSummary, toCsv: toCsv };
})(typeof window !== 'undefined' ? window : globalThis);
