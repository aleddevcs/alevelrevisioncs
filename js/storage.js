/*
 * Progress storage using localStorage. Everything is kept under one key so it
 * is easy to export, import and reset. If localStorage is unavailable (for
 * example, some private browsing modes) the site keeps working in memory.
 */
(function (root) {
  'use strict';
  var RS = (root.RS = root.RS || {});

  var KEY = 'alrcs.progress.v1';
  var VERSION = 1;
  var HISTORY_LIMIT = 50;
  var RATINGS = ['red', 'amber', 'green'];
  var CHECK_KEY = /^[1-5]:\d+(\.\d+)*$/;

  function defaults() {
    return {
      version: VERSION,
      questions: {},   // id -> { attempts, correct, last: 'correct'|'incorrect', ts }
      flashcards: {},  // id -> 'known' | 'learning'
      exam: {},        // id -> { score, marks, ts }
      traces: {},      // id -> { correct, total, ts }
      quizHistory: [], // newest first: { ts, topics, total, correct, incorrect, unanswered }
      activeQuiz: null,
      lastVisited: {}, // topicId -> ts
      units: [],       // units the student is studying (unit numbers); empty = not chosen yet
      checklist: {},   // 'unit:spec code' (e.g. '1:1.2.1') -> { rating: 'red'|'amber'|'green', ts }
      student: { name: '', group: '' } // remembered for "Send my progress to my teacher"
    };
  }

  function getStorage() {
    try {
      var s = root.localStorage;
      var probe = '__alrcs_probe__';
      s.setItem(probe, '1');
      s.removeItem(probe);
      return s;
    } catch (e) {
      return null;
    }
  }

  var storage = getStorage();

  /*
   * Marks the student recorded on real past paper questions in the exam bank. The exam bank is
   * served from the same address (aleddevcs.github.io), so it shares this browser storage.
   * Format: { version: 1, marks: { 'unit:2016-Q1': { score, outOf, topics: [spec topic numbers], year, ts, attempts } } }
   */
  var EXAM_BANK_KEY = 'wjec-exambank.marks.v1';

  function cleanExamBank(raw) {
    var out = {};
    var m = isObject(raw) && isObject(raw.marks) ? raw.marks : {};
    Object.keys(m).forEach(function (k) {
      var e = m[k];
      if (!/^[134]:\d{4}-Q\d+$/.test(k) || !isObject(e) || !isNum(e.score) || !isNum(e.outOf) || !e.outOf || e.score > e.outOf) return;
      out[k] = {
        score: e.score, outOf: e.outOf, year: isNum(e.year) ? e.year : 0, ts: isNum(e.ts) ? e.ts : 0,
        attempts: isNum(e.attempts) ? e.attempts : 1,
        topics: Array.isArray(e.topics) ? e.topics.filter(function (t) { return Number.isInteger(t) && t > 0; }) : []
      };
    });
    return out;
  }

  function readExamBank() {
    if (!storage) return {};
    try { return cleanExamBank(JSON.parse(storage.getItem(EXAM_BANK_KEY) || '{}')); } catch (e) { return {}; }
  }
  var state = load();

  function isObject(v) { return v !== null && typeof v === 'object' && !Array.isArray(v); }
  /** A short single line of plain text (names typed by students), or ''. */
  function cleanText(v, max) {
    return typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max) : '';
  }
  function isNum(v) { return typeof v === 'number' && isFinite(v) && v >= 0; }

  /** Keep only well-formed fields so corrupt or hand-edited data cannot break the site. */
  function sanitise(raw) {
    var clean = defaults();
    if (!isObject(raw)) return clean;

    if (isObject(raw.questions)) {
      Object.keys(raw.questions).forEach(function (id) {
        var q = raw.questions[id];
        if (isObject(q) && isNum(q.attempts) && isNum(q.correct) && (q.last === 'correct' || q.last === 'incorrect')) {
          clean.questions[id] = { attempts: q.attempts, correct: Math.min(q.correct, q.attempts), last: q.last, ts: isNum(q.ts) ? q.ts : 0 };
        }
      });
    }
    if (isObject(raw.flashcards)) {
      Object.keys(raw.flashcards).forEach(function (id) {
        var v = raw.flashcards[id];
        if (v === 'known' || v === 'learning') clean.flashcards[id] = v;
      });
    }
    if (isObject(raw.exam)) {
      Object.keys(raw.exam).forEach(function (id) {
        var e = raw.exam[id];
        if (isObject(e) && isNum(e.score) && isNum(e.marks) && e.score <= e.marks) {
          clean.exam[id] = { score: e.score, marks: e.marks, ts: isNum(e.ts) ? e.ts : 0 };
        }
      });
    }
    if (isObject(raw.traces)) {
      Object.keys(raw.traces).forEach(function (id) {
        var t = raw.traces[id];
        if (isObject(t) && isNum(t.correct) && isNum(t.total) && t.correct <= t.total) {
          clean.traces[id] = { correct: t.correct, total: t.total, ts: isNum(t.ts) ? t.ts : 0 };
        }
      });
    }
    if (Array.isArray(raw.quizHistory)) {
      clean.quizHistory = raw.quizHistory.filter(function (r) {
        return isObject(r) && isNum(r.ts) && isNum(r.total) && isNum(r.correct) && isNum(r.incorrect) && isNum(r.unanswered);
      }).map(function (r) {
        return {
          ts: r.ts, total: r.total, correct: r.correct, incorrect: r.incorrect, unanswered: r.unanswered,
          topics: Array.isArray(r.topics) ? r.topics.filter(function (t) { return typeof t === 'string'; }) : []
        };
      }).slice(0, HISTORY_LIMIT);
    }
    if (isObject(raw.activeQuiz) && Array.isArray(raw.activeQuiz.ids) && isObject(raw.activeQuiz.responses)) {
      clean.activeQuiz = raw.activeQuiz;
    }
    if (isObject(raw.lastVisited)) {
      Object.keys(raw.lastVisited).forEach(function (id) {
        if (isNum(raw.lastVisited[id])) clean.lastVisited[id] = raw.lastVisited[id];
      });
    }
    if (Array.isArray(raw.units)) {
      clean.units = raw.units.filter(function (n, i, a) { return Number.isInteger(n) && n >= 1 && n <= 5 && a.indexOf(n) === i; }).sort(function (a, b) { return a - b; });
    }
    if (isObject(raw.student)) {
      clean.student = { name: cleanText(raw.student.name, 60), group: cleanText(raw.student.group, 30) };
    }
    if (isObject(raw.checklist)) {
      Object.keys(raw.checklist).forEach(function (key) {
        var c = raw.checklist[key];
        if (CHECK_KEY.test(key) && isObject(c) && RATINGS.indexOf(c.rating) !== -1) {
          clean.checklist[key] = { rating: c.rating, ts: isNum(c.ts) ? c.ts : 0 };
        }
      });
    }
    return clean;
  }

  function load() {
    if (!storage) return defaults();
    try {
      var text = storage.getItem(KEY);
      return text ? sanitise(JSON.parse(text)) : defaults();
    } catch (e) {
      return defaults(); // corrupt JSON: start again rather than crash
    }
  }

  function save() {
    if (!storage) return false;
    try {
      storage.setItem(KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      return false; // quota exceeded or storage disabled mid-session
    }
  }

  function now() { return Date.now(); }

  var store = {
    KEY: KEY,
    get persistent() { return !!storage; },
    get state() { return state; },

    reload: function () { state = load(); return state; },

    recordQuestion: function (id, isCorrect) {
      var q = state.questions[id] || { attempts: 0, correct: 0, last: 'incorrect', ts: 0 };
      q.attempts += 1;
      if (isCorrect) q.correct += 1;
      q.last = isCorrect ? 'correct' : 'incorrect';
      q.ts = now();
      state.questions[id] = q;
      save();
    },

    setFlashcard: function (id, status) {
      if (status === 'known' || status === 'learning') state.flashcards[id] = status;
      else delete state.flashcards[id];
      save();
    },

    recordExam: function (id, score, marks) {
      state.exam[id] = { score: Math.max(0, Math.min(score, marks)), marks: marks, ts: now() };
      save();
    },

    recordTrace: function (id, correct, total) {
      state.traces[id] = { correct: correct, total: total, ts: now() };
      save();
    },

    addQuizResult: function (result) {
      state.quizHistory.unshift({
        ts: now(), topics: result.topics || [], total: result.total,
        correct: result.correct, incorrect: result.incorrect, unanswered: result.unanswered
      });
      state.quizHistory = state.quizHistory.slice(0, HISTORY_LIMIT);
      save();
    },

    getActiveQuiz: function () { return state.activeQuiz; },
    setActiveQuiz: function (session) { state.activeQuiz = session; save(); },
    clearActiveQuiz: function () { state.activeQuiz = null; save(); },

    touchTopic: function (id) { state.lastVisited[id] = now(); save(); },

    /** Units the student has said they are studying (an empty list means "not chosen"). */
    setUnits: function (units) {
      state.units = sanitise({ units: units }).units;
      save();
    },

    /** Rate a specification point in the revision checklist; a rating of null clears it. */
    setChecklist: function (key, rating) {
      if (!CHECK_KEY.test(key)) return;
      if (RATINGS.indexOf(rating) !== -1) state.checklist[key] = { rating: rating, ts: now() };
      else delete state.checklist[key];
      save();
    },

    EXAM_BANK_KEY: EXAM_BANK_KEY,
    /** Validators, also used to check files students send to their teacher. */
    sanitise: sanitise,
    cleanExamBank: cleanExamBank,
    cleanText: cleanText,

    setStudent: function (name, group) {
      state.student = { name: cleanText(name, 60), group: cleanText(group, 30) };
      save();
    },
    /** Past paper marks recorded in the exam bank (read fresh each time, as the exam bank may have changed them). */
    examBankMarks: function () { return readExamBank(); },

    exportData: function () {
      return JSON.stringify({ app: 'alevel-cs-revision', exported: new Date().toISOString(), data: state, examBank: { version: 1, marks: readExamBank() } }, null, 2);
    },

    /** Import exported JSON. Returns { ok, message }. Existing progress is replaced. */
    importData: function (text) {
      var parsed;
      try { parsed = JSON.parse(text); } catch (e) { return { ok: false, message: 'That file is not valid JSON.' }; }
      if (!isObject(parsed) || parsed.app !== 'alevel-cs-revision' || !isObject(parsed.data)) {
        return { ok: false, message: 'That file is not a progress export from this site.' };
      }
      state = sanitise(parsed.data);
      save();
      if (isObject(parsed.examBank) && storage) {
        // Merge, keeping whichever mark for a question is newer.
        var mine = readExamBank();
        var theirs = cleanExamBank(parsed.examBank);
        Object.keys(theirs).forEach(function (k) { if (!mine[k] || theirs[k].ts > mine[k].ts) mine[k] = theirs[k]; });
        try { storage.setItem(EXAM_BANK_KEY, JSON.stringify({ version: 1, marks: mine })); } catch (e) { /* ignore */ }
      }
      return { ok: true, message: 'Progress imported.' };
    },

    reset: function () {
      state = defaults();
      if (storage) { try { storage.removeItem(KEY); } catch (e) { /* ignore */ } }
    },

    _sanitise: sanitise
  };

  RS.store = store;
})(typeof window !== 'undefined' ? window : globalThis);
