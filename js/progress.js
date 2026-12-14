/*
 * Progress calculations used by the home page and dashboard (no DOM code).
 *
 * "Mastered" items for a topic are:
 *   - question-bank questions whose most recent answer was correct
 *   - flashcards marked "I know this"
 *   - exam-style questions self-assessed at half marks or more
 *   - trace tables completed with every cell correct
 *
 * Students may not sit every unit, so summaries are worked out one unit at a time: functions that
 * take an optional `unit` count only that unit's revision topics.
 */
(function (root) {
  'use strict';
  var RS = (root.RS = root.RS || {});
  var percent = RS.utils.percent;

  function topicStats(topic, state) {
    var s = {
      id: topic.id,
      questions: topic.questions.length, attempted: 0, lastCorrect: 0, attempts: 0, correct: 0,
      flashcards: topic.flashcards.length, known: 0,
      exam: topic.exam.length, examAttempted: 0, examScore: 0, examMarks: 0, examGood: 0,
      traces: topic.traces.length, tracesAttempted: 0, tracesComplete: 0,
      lastActivity: state.lastVisited[topic.id] || 0
    };
    topic.questions.forEach(function (q) {
      var r = state.questions[q.id];
      if (!r) return;
      s.attempted++; s.attempts += r.attempts; s.correct += r.correct;
      if (r.last === 'correct') s.lastCorrect++;
      s.lastActivity = Math.max(s.lastActivity, r.ts);
    });
    var flashcardsSeen = 0;
    topic.flashcards.forEach(function (f) {
      if (state.flashcards[f.id]) flashcardsSeen++;
      if (state.flashcards[f.id] === 'known') s.known++;
    });
    topic.exam.forEach(function (e) {
      var r = state.exam[e.id];
      if (!r) return;
      s.examAttempted++; s.examScore += r.score; s.examMarks += r.marks;
      if (r.score * 2 >= r.marks) s.examGood++;
      s.lastActivity = Math.max(s.lastActivity, r.ts);
    });
    topic.traces.forEach(function (t) {
      var r = state.traces[t.id];
      if (!r) return;
      s.tracesAttempted++;
      if (r.correct === r.total) s.tracesComplete++;
      s.lastActivity = Math.max(s.lastActivity, r.ts);
    });
    s.totalItems = s.questions + s.flashcards + s.exam + s.traces;
    s.masteredItems = s.lastCorrect + s.known + s.examGood + s.tracesComplete;
    s.mastery = percent(s.masteredItems, s.totalItems);
    s.accuracy = s.attempts ? percent(s.correct, s.attempts) : null;
    s.started = s.attempted + flashcardsSeen + s.examAttempted + s.tracesAttempted > 0;
    return s;
  }

  /** Revision topics, optionally only those in one unit. */
  function topicsIn(unit) {
    return RS.content.topics().filter(function (t) { return !unit || t.unit === Number(unit); });
  }

  /** Unit numbers that have revision content, in order. */
  function revisionUnits() {
    var seen = [];
    RS.content.topics().forEach(function (t) { if (seen.indexOf(t.unit) === -1) seen.push(t.unit); });
    return seen.sort(function (a, b) { return a - b; });
  }

  /** The revision units to show progress for: the ones the student chose, or all of them. */
  function myUnits(state) {
    var all = revisionUnits();
    var chosen = (state.units || []).filter(function (u) { return all.indexOf(u) !== -1; });
    return chosen.length ? chosen : all;
  }

  function allTopicStats(state, unit) {
    return topicsIn(unit).map(function (t) { return topicStats(t, state); });
  }

  function overall(state, unit) {
    var stats = allTopicStats(state, unit);
    var o = { attempted: 0, attempts: 0, correct: 0, known: 0, flashcards: 0, masteredItems: 0, totalItems: 0,
      examScore: 0, examMarks: 0, quizzes: quizzesFor(state, unit).length };
    stats.forEach(function (s) {
      o.attempted += s.attempted; o.attempts += s.attempts; o.correct += s.correct;
      o.known += s.known; o.flashcards += s.flashcards;
      o.masteredItems += s.masteredItems; o.totalItems += s.totalItems;
      o.examScore += s.examScore; o.examMarks += s.examMarks;
    });
    o.accuracy = o.attempts ? percent(o.correct, o.attempts) : null;
    o.mastery = percent(o.masteredItems, o.totalItems);
    return o;
  }

  /** Completed quizzes, optionally only those that included a topic from one unit. */
  function quizzesFor(state, unit) {
    if (!unit) return state.quizHistory;
    var ids = topicsIn(unit).map(function (t) { return t.id; });
    return state.quizHistory.filter(function (r) { return r.topics.some(function (id) { return ids.indexOf(id) !== -1; }); });
  }

  /** Accuracy split by question skill type (recall, application, exam technique). */
  function skillStats(state, unit) {
    var out = {};
    Object.keys(RS.content.SKILLS).forEach(function (k) { out[k] = { attempts: 0, correct: 0, questions: 0 }; });
    var questions = [];
    topicsIn(unit).forEach(function (t) { questions = questions.concat(t.questions); });
    questions.forEach(function (q) {
      var bucket = out[q.skill];
      if (!bucket) return;
      bucket.questions++;
      var r = state.questions[q.id];
      if (r) { bucket.attempts += r.attempts; bucket.correct += r.correct; }
    });
    Object.keys(out).forEach(function (k) {
      out[k].accuracy = out[k].attempts ? percent(out[k].correct, out[k].attempts) : null;
    });
    return out;
  }

  /** Up to `limit` topics to focus on next: weakest started topics first, then unstarted ones. */
  function suggestions(state, limit, unit) {
    var stats = allTopicStats(state, unit);
    var weak = stats.filter(function (s) { return s.accuracy !== null && s.accuracy < 70; })
      .sort(function (a, b) { return a.accuracy - b.accuracy; })
      .map(function (s) { return { id: s.id, reason: 'Question accuracy is ' + s.accuracy + '%.' }; });
    var unstarted = stats.filter(function (s) { return !s.started; })
      .map(function (s) { return { id: s.id, reason: 'Not started yet.' }; });
    var lowMastery = stats.filter(function (s) { return s.started && s.accuracy !== null && s.accuracy >= 70 && s.mastery < 60; })
      .sort(function (a, b) { return a.mastery - b.mastery; })
      .map(function (s) { return { id: s.id, reason: 'Good accuracy, but only ' + s.mastery + '% of items mastered so far.' }; });
    return weak.concat(unstarted, lowMastery).slice(0, limit || 3);
  }

  /** Whether one revision item counts as mastered (the same rules as topicStats). */
  function isMastered(kind, item, state) {
    var r;
    if (kind === 'questions') { r = state.questions[item.id]; return r ? { tried: true, ok: r.last === 'correct' } : { tried: false, ok: false }; }
    if (kind === 'flashcards') { r = state.flashcards[item.id]; return { tried: !!r, ok: r === 'known' }; }
    if (kind === 'exam') { r = state.exam[item.id]; return r ? { tried: true, ok: r.score * 2 >= r.marks } : { tried: false, ok: false }; }
    r = state.traces[item.id];
    return r ? { tried: true, ok: r.correct === r.total } : { tried: false, ok: false };
  }

  /**
   * Practice on one specification entry: how many revision items are tagged with it, how many
   * the student has tried and how many are mastered. Null when the course topic has no
   * revision content.
   */
  function specStats(state, unit, topicNumber, code) {
    var topic = RS.content.forCourseTopic(unit, topicNumber);
    if (!topic) return null;
    var s = { total: 0, tried: 0, mastered: 0 };
    ['questions', 'flashcards', 'exam', 'traces'].forEach(function (kind) {
      topic[kind].forEach(function (item) {
        if (item.spec !== code) return;
        var m = isMastered(kind, item, state);
        s.total++;
        if (m.tried) s.tried++;
        if (m.ok) s.mastered++;
      });
    });
    s.mastery = s.total ? percent(s.mastered, s.total) : null;
    return s;
  }

  /** Checklist ratings for a course unit: counts of red, amber, green and unrated entries. */
  function checklistSummary(state, unit) {
    var u = RS.course.unit(unit);
    var out = { red: 0, amber: 0, green: 0, unrated: 0, total: 0 };
    if (!u) return out;
    u.topics.forEach(function (t) {
      t.spec.forEach(function (e) {
        var c = state.checklist[unit + ':' + e.code];
        out.total++;
        out[c ? c.rating : 'unrated']++;
      });
    });
    return out;
  }

  /** Rated confident, but at least two practice items tried and under half of them mastered. */
  function needsCheck(rating, stats) {
    return rating === 'green' && !!stats && stats.tried >= 2 && stats.mastered * 2 < stats.tried;
  }

  /** Marks on past paper questions the student recorded in the exam bank for one spec topic, or null if none. */
  function pastPaperScore(unit, topicNumber, marks) {
    var all = marks || RS.store.examBankMarks();
    var r = { questions: 0, score: 0, outOf: 0 };
    Object.keys(all).forEach(function (k) {
      var e = all[k];
      if (k.split(':')[0] !== String(unit) || e.topics.indexOf(Number(topicNumber)) === -1) return;
      r.questions++; r.score += e.score; r.outOf += e.outOf;
    });
    if (!r.questions) return null;
    r.percent = percent(r.score, r.outOf);
    return r;
  }

  /** Plain-words band for a past paper percentage (the same bands as the exam bank). */
  function scoreBand(p) { return p >= 70 ? 'Strong' : p >= 50 ? 'Secure' : p >= 30 ? 'Developing' : 'Needs work'; }

  /** How much each rating adds to a topic's need: not confident counts in full, confident not at all. */
  var NEED = { red: 1, amber: 0.5, doubt: 0.5, unrated: 0.5, green: 0 };

  /**
   * Topics of a course unit in the order to revise them. Each topic's priority is its exam weight
   * (average marks a paper in past papers, from RS.examWeights) times the share of its specification
   * points the student still needs: "Not confident" counts in full, "Getting there" and "Not rated"
   * count half, "Confident" counts nothing, and "Confident" with low practice results counts half.
   * When the student has recorded marks on at least two past paper questions on the topic in the
   * exam bank, the need is the average of that and the share of past paper marks they dropped.
   * Topics with no specification points (assessed elsewhere) are left out.
   */
  function reviseFirst(state, unit, examBankMarks) {
    var u = RS.course.unit(unit);
    var weights = (RS.examWeights && RS.examWeights.units[unit]) || { papers: [], topics: {} };
    var nPapers = weights.papers.length;
    var marks = examBankMarks || RS.store.examBankMarks();
    var rows = [];
    if (!u) return rows;
    u.topics.forEach(function (t) {
      if (!t.spec.length) return;
      var w = weights.topics[t.number] || { marks: 0, questions: 0, byYear: {} };
      var r = {
        unit: Number(unit), topic: t.number, title: t.title,
        papers: Object.keys(w.byYear).length, totalPapers: nPapers, questions: w.questions,
        avgMarks: nPapers ? Math.round((w.marks / nPapers) * 10) / 10 : 0,
        lastYear: Object.keys(w.byYear).map(Number).reduce(function (a, b) { return Math.max(a, b); }, 0),
        points: t.spec.length, red: 0, amber: 0, doubt: 0, green: 0, unrated: 0, todo: []
      };
      var need = 0;
      t.spec.forEach(function (e) {
        var c = state.checklist[unit + ':' + e.code];
        var rating = c ? c.rating : 'unrated';
        if (rating === 'green' && needsCheck(rating, specStats(state, unit, t.number, e.code))) rating = 'doubt';
        r[rating]++;
        need += NEED[rating];
        if (rating === 'red' || rating === 'amber' || rating === 'doubt') r.todo.push({ code: e.code, rating: rating, text: e.text });
      });
      r.todo.sort(function (a, b) { return NEED[b.rating] - NEED[a.rating]; });
      r.ratingNeed = need / t.spec.length;
      r.pastPapers = pastPaperScore(unit, t.number, marks);
      r.need = r.pastPapers && r.pastPapers.questions >= 2 ?
        (r.ratingNeed + (1 - r.pastPapers.score / r.pastPapers.outOf)) / 2 : r.ratingNeed;
      r.priority = Math.round(r.avgMarks * r.need * 10) / 10;
      rows.push(r);
    });
    return rows.sort(function (a, b) { return (b.priority - a.priority) || (b.avgMarks - a.avgMarks) || (a.topic - b.topic); });
  }

  RS.progress = {
    pastPaperScore: pastPaperScore,
    scoreBand: scoreBand,
    needsCheck: needsCheck,
    reviseFirst: reviseFirst,
    specStats: specStats,
    checklistSummary: checklistSummary,
    topicStats: topicStats,
    topicsIn: topicsIn,
    revisionUnits: revisionUnits,
    myUnits: myUnits,
    quizzesFor: quizzesFor,
    allTopicStats: allTopicStats,
    overall: overall,
    skillStats: skillStats,
    suggestions: suggestions
  };
})(typeof window !== 'undefined' ? window : globalThis);
