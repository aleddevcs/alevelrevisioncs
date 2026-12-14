/* Unit tests for the quiz engine, storage, progress calculations and search. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadSite } = require('../helpers/load-site');

const plain = (v) => JSON.parse(JSON.stringify(v)); // copy out of the VM context for deepEqual

test('normaliseAnswer ignores case, spacing, curly quotes, minus signs and a trailing full stop', () => {
  const { RS } = loadSite();
  const n = RS.utils.normaliseAnswer;
  assert.equal(n('  Hello   World. '), 'hello world');
  assert.equal(n('1011 0110', { ignoreSpaces: true }), '10110110');
  assert.equal(n('ABC', { caseSensitive: true }), 'ABC');
  assert.equal(n('−' + '10'), '-10');
  assert.equal(n('it’s'), "it's");
  assert.equal(n(null), '');
});

test('examBankUrl links units 1, 3 and 4 topics to the exam bank and skips topics without past papers', () => {
  const { RS } = loadSite();
  const url = RS.utils.examBankUrl;
  assert.equal(url(1, 9), 'https://aleddevcs.github.io/exambank/?unit=1&topic=9');
  assert.equal(url('3', '2'), 'https://aleddevcs.github.io/exambank/?unit=3&topic=2');
  assert.equal(url(4, 8), 'https://aleddevcs.github.io/exambank/?unit=4&topic=8');
  assert.equal(url(1, 15), null, 'Unit 1 topic 15 is examined in Unit 2');
  assert.equal(url(2, 1), null);
  assert.equal(url(5, 1), null);
  assert.equal(url(4, 9), null);
});

test('shuffle returns a permutation and does not modify its input', () => {
  const { RS } = loadSite();
  const input = [1, 2, 3, 4, 5, 6, 7, 8];
  const out = RS.utils.shuffle(input, RS.utils.seededRandom(42));
  assert.deepEqual(input, [1, 2, 3, 4, 5, 6, 7, 8]);
  assert.deepEqual([...out].sort((a, b) => a - b), input);
  assert.notDeepEqual(plain(out), input, 'a seeded shuffle of 8 items should change the order');
});

test('markQuestion marks multiple-choice and typed answers', () => {
  const { RS } = loadSite();
  const mcq = { type: 'mcq', options: ['a', 'b', 'c'], answer: 1 };
  assert.equal(RS.quiz.markQuestion(mcq, 1), true);
  assert.equal(RS.quiz.markQuestion(mcq, '1'), true);
  assert.equal(RS.quiz.markQuestion(mcq, 0), false);
  assert.equal(RS.quiz.markQuestion(mcq, null), false, 'unanswered is never correct');

  const input = { type: 'input', accept: ['C8', '0xC8'], ignoreSpaces: true };
  assert.equal(RS.quiz.markQuestion(input, ' c8 '), true);
  assert.equal(RS.quiz.markQuestion(input, '0x C8'), true);
  assert.equal(RS.quiz.markQuestion(input, '200'), false);
  assert.equal(RS.quiz.markQuestion(input, '   '), false, 'blank input is never correct');
});

test('buildPool filters by topic and skill, limits the count and has no duplicates', () => {
  const { RS } = loadSite();
  const all = RS.quiz.buildPool({});
  assert.equal(all.length, RS.content.allQuestions().length);
  assert.equal(new Set(all).size, all.length);

  const proc = RS.quiz.buildPool({ topics: ['u1-t1'] });
  assert.ok(proc.length > 0 && proc.every((id) => RS.content.question(id).topicId === 'u1-t1'));

  const technique = RS.quiz.buildPool({ skill: 'technique' });
  assert.ok(technique.length > 0 && technique.every((id) => RS.content.question(id).skill === 'technique'));

  assert.equal(RS.quiz.buildPool({ count: 5 }).length, 5);
  assert.deepEqual(plain(RS.quiz.buildPool({ topics: ['no-such-topic'] })), []);
});

test('a quiz session scores correct, incorrect, skipped and untouched questions', () => {
  const { RS } = loadSite();
  const ids = RS.quiz.buildPool({ topics: ['u1-t1'], count: 4, rng: RS.utils.seededRandom(1) });
  const session = RS.quiz.createSession(ids, { topics: ['u1-t1'] }, RS.utils.seededRandom(2));
  assert.ok(RS.quiz.isValidSession(session));

  const [a, b, c] = ids.map((id) => RS.content.question(id));
  const right = (q) => (q.type === 'mcq' ? q.answer : q.accept[0]);
  const wrong = (q) => (q.type === 'mcq' ? (q.answer + 1) % q.options.length : 'definitely wrong');

  assert.equal(RS.quiz.answer(session, a.id, right(a)), true);
  assert.equal(RS.quiz.answer(session, b.id, wrong(b)), false);
  RS.quiz.skip(session, c.id);
  // the fourth question is never visited

  const s = RS.quiz.summary(session);
  assert.equal(s.total, 4);
  assert.equal(s.correct, 1);
  assert.equal(s.incorrect, 1);
  assert.equal(s.unanswered, 2);
  assert.equal(s.percent, 25);
  assert.deepEqual(plain(s.wrongIds), [b.id]);
  assert.deepEqual(plain(s.unansweredIds), [c.id, ids[3]]);

  // A skipped question can still be answered later.
  RS.quiz.answer(session, c.id, right(c));
  assert.equal(RS.quiz.summary(session).correct, 2);
});

test('MCQ option order is a permutation of the original options', () => {
  const { RS } = loadSite();
  const ids = RS.quiz.buildPool({});
  const session = RS.quiz.createSession(ids, {});
  for (const id of ids) {
    const q = RS.content.question(id);
    if (q.type !== 'mcq') continue;
    assert.deepEqual(plain([...session.optionOrder[id]].sort()), plain(q.options.map((_, i) => i)));
  }
});

test('isValidSession rejects sessions that refer to removed questions or are malformed', () => {
  const { RS } = loadSite();
  assert.equal(RS.quiz.isValidSession(null), false);
  assert.equal(RS.quiz.isValidSession({ ids: [], current: 0, responses: {} }), false);
  assert.equal(RS.quiz.isValidSession({ ids: ['not-a-question'], current: 0, responses: {} }), false);
  assert.equal(RS.quiz.isValidSession({ ids: ['u1t1-111-q1'], current: 5, responses: {} }), false);
  assert.equal(RS.quiz.isValidSession({ ids: ['u1t1-111-q1'], current: 0, responses: {} }), true);
});

test('storage records progress and survives a reload', () => {
  const site = loadSite();
  const { RS } = site;
  assert.equal(RS.store.persistent, true);
  RS.store.recordQuestion('proc-q1', true);
  RS.store.recordQuestion('proc-q1', false);
  RS.store.setFlashcard('proc-fc-1', 'known');
  RS.store.recordExam('proc-e1', 9, 4); // score is capped at the marks available
  RS.store.recordTrace('proc-t1', 10, 15);
  RS.store.addQuizResult({ topics: ['processor'], total: 10, correct: 7, incorrect: 2, unanswered: 1 });

  const saved = site.context.localStorage.getItem(RS.store.KEY);
  const reloaded = loadSite({ storage: { [RS.store.KEY]: saved } }).RS.store.state;
  assert.deepEqual(plain(reloaded.questions['proc-q1']).attempts, 2);
  assert.equal(reloaded.questions['proc-q1'].correct, 1);
  assert.equal(reloaded.questions['proc-q1'].last, 'incorrect');
  assert.equal(reloaded.flashcards['proc-fc-1'], 'known');
  assert.equal(reloaded.exam['proc-e1'].score, 4);
  assert.equal(reloaded.traces['proc-t1'].correct, 10);
  assert.equal(reloaded.quizHistory.length, 1);
});

test('corrupt or hand-edited storage does not break the site', () => {
  const { RS } = loadSite({ storage: { 'alrcs.progress.v1': '{not json' } });
  assert.deepEqual(plain(RS.store.state.questions), {});

  const bad = JSON.stringify({
    questions: { ok: { attempts: 2, correct: 5, last: 'correct', ts: 1 }, bad: { attempts: 'x' } },
    flashcards: { a: 'known', b: 'maybe' },
    exam: { e: { score: 9, marks: 4 } },
    quizHistory: [{ ts: 1, total: 3, correct: 1, incorrect: 1, unanswered: 1, topics: ['x', 5] }, 'junk']
  });
  const s = loadSite({ storage: { 'alrcs.progress.v1': bad } }).RS.store.state;
  assert.equal(s.questions.ok.correct, 2, 'correct is capped at attempts');
  assert.equal(s.questions.bad, undefined);
  assert.deepEqual(plain(s.flashcards), { a: 'known' });
  assert.deepEqual(plain(s.exam), {}, 'a score above the marks is rejected');
  assert.equal(s.quizHistory.length, 1);
  assert.deepEqual(plain(s.quizHistory[0].topics), ['x']);
});

test('the site still works when localStorage is blocked', () => {
  const { RS } = loadSite({ storage: null });
  assert.equal(RS.store.persistent, false);
  RS.store.recordQuestion('proc-q1', true);
  assert.equal(RS.store.state.questions['proc-q1'].correct, 1);
});

test('export and import round-trip, and invalid imports are rejected', () => {
  const a = loadSite().RS;
  a.store.recordQuestion('dr-q1', true);
  a.store.setFlashcard('dr-fc-1', 'learning');
  const exported = a.store.exportData();

  const b = loadSite().RS;
  assert.equal(b.store.importData('nonsense').ok, false);
  assert.equal(b.store.importData('{"app":"something-else","data":{}}').ok, false);
  const res = b.store.importData(exported);
  assert.equal(res.ok, true);
  assert.equal(b.store.state.questions['dr-q1'].correct, 1);
  assert.equal(b.store.state.flashcards['dr-fc-1'], 'learning');

  b.store.reset();
  assert.deepEqual(plain(b.store.state.questions), {});
});

test('progress statistics and mastery are calculated correctly', () => {
  const { RS } = loadSite();
  const topic = RS.content.topic('u1-t1');
  const empty = RS.progress.topicStats(topic, RS.store.state);
  assert.equal(empty.mastery, 0);
  assert.equal(empty.accuracy, null);
  assert.equal(empty.started, false);

  RS.store.recordQuestion(topic.questions[0].id, true);
  RS.store.recordQuestion(topic.questions[1].id, false);
  RS.store.recordQuestion(topic.questions[1].id, true);
  RS.store.setFlashcard(topic.flashcards[0].id, 'known');
  RS.store.setFlashcard(topic.flashcards[1].id, 'learning');
  RS.store.recordExam(topic.exam[0].id, 0, topic.exam[0].marks); // below half marks
  RS.store.recordTrace(topic.traces[0].id, 9, 9);

  const s = RS.progress.topicStats(topic, RS.store.state);
  assert.equal(s.attempted, 2);
  assert.equal(s.attempts, 3);
  assert.equal(s.accuracy, 67); // 2 correct of 3 attempts
  assert.equal(s.lastCorrect, 2);
  assert.equal(s.known, 1);
  assert.equal(s.examGood, 0);
  assert.equal(s.tracesComplete, 1);
  assert.equal(s.masteredItems, 4);
  assert.equal(s.started, true);

  const skills = RS.progress.skillStats(RS.store.state);
  const totalAttempts = Object.values(skills).reduce((n, k) => n + k.attempts, 0);
  assert.equal(totalAttempts, 3);

  const sugg = RS.progress.suggestions(RS.store.state, 3);
  assert.equal(sugg.length, Math.min(3, RS.content.topics().length));
  assert.ok(sugg.every((x) => RS.content.topic(x.id)));
});

test('progress is worked out separately for each unit', () => {
  const { RS } = loadSite();
  const u1 = RS.content.topic('u1-t1');
  RS.store.recordQuestion(u1.questions[0].id, true);
  RS.store.addQuizResult({ topics: ['u1-t1'], total: 1, correct: 1, incorrect: 0, unanswered: 0 });

  assert.deepEqual(plain(RS.progress.revisionUnits()), [1, 3]);
  const one = RS.progress.overall(RS.store.state, 1);
  const three = RS.progress.overall(RS.store.state, 3);
  const all = RS.progress.overall(RS.store.state);
  assert.equal(one.attempts, 1);
  assert.equal(three.attempts, 0);
  assert.equal(one.totalItems + three.totalItems, all.totalItems);
  assert.equal(one.quizzes, 1);
  assert.equal(three.quizzes, 0);
  assert.ok(RS.progress.allTopicStats(RS.store.state, 3).every((s) => RS.content.topic(s.id).unit === 3));
  assert.ok(RS.progress.suggestions(RS.store.state, 5, 3).every((x) => RS.content.topic(x.id).unit === 3));
  const skills3 = RS.progress.skillStats(RS.store.state, 3);
  assert.equal(Object.values(skills3).reduce((n, k) => n + k.attempts, 0), 0);
});

test('the units a student is studying are saved and validated', () => {
  const { RS } = loadSite();
  assert.deepEqual(plain(RS.progress.myUnits(RS.store.state)), [1, 3], 'all revision units until the student chooses');
  RS.store.setUnits([3]);
  assert.deepEqual(plain(RS.progress.myUnits(RS.store.state)), [3]);
  RS.store.setUnits([3, 3, 9, 'x', 1]);
  assert.deepEqual(plain(RS.store.state.units), [1, 3], 'duplicates and invalid units are dropped');
  const saved = loadSite({ storage: { 'alrcs.progress.v1': JSON.stringify({ units: [3] }) } }).RS;
  assert.deepEqual(plain(saved.progress.myUnits(saved.store.state)), [3]);
});

test('search finds topics, notes and questions and requires every word', () => {
  const { RS } = loadSite();
  const results = RS.search.search('von neumann');
  assert.ok(results.length > 0);
  assert.ok(results.some((r) => r.topicId === 'u1-t1'));
  assert.ok(RS.search.search('fragmentation head').some((r) => r.kind === 'Flashcard' || r.kind === 'Notes'));
  assert.deepEqual(plain(RS.search.search('   ')), []);
  assert.deepEqual(plain(RS.search.search('zzzz-not-a-word')), []);
  const topicHit = RS.search.search('Hardware and communication')[0];
  assert.ok(['Topic', 'Course topic'].includes(topicHit.kind), 'topic titles rank first');
});

test('buildPool can limit a quiz to one specification entry', () => {
  const { RS } = loadSite();
  const ids = RS.quiz.buildPool({ topics: ['u1-t1'], spec: '1.2.1' });
  assert.ok(ids.length >= 3);
  assert.ok(ids.every((id) => RS.content.question(id).spec === '1.2.1'));
});

test('select returns items in specification order', () => {
  const { RS } = loadSite();
  const t = RS.content.topic('u1-t1');
  const order = RS.course.topic(1, 1).spec.map((e) => e.code);
  const ranks = RS.content.select(t, 'questions', {}).map((q) => order.indexOf(q.spec));
  assert.deepEqual(plain(ranks), plain([...ranks].sort((a, b) => a - b)));
});

test('buildPool can limit a quiz to one lesson', () => {
  const { RS } = loadSite();
  const ids = RS.quiz.buildPool({ topics: ['u1-t1'], lesson: 3 });
  assert.ok(ids.length >= 6);
  assert.ok(ids.every((id) => RS.content.question(id).lesson === 3));
});

test('checklist ratings are saved, validated and cleared', () => {
  const site = loadSite();
  const { RS } = site;
  RS.store.setChecklist('1:1.2.1', 'green');
  RS.store.setChecklist('4:3.1.2', 'red');
  RS.store.setChecklist('1:1.2.2', 'amber');
  RS.store.setChecklist('1:1.2.2', null); // cleared
  RS.store.setChecklist('1:1.3.1', 'purple'); // not a rating
  RS.store.setChecklist('not a key', 'green');
  const saved = site.context.localStorage.getItem(RS.store.KEY);
  const reloaded = loadSite({ storage: { [RS.store.KEY]: saved } }).RS.store.state;
  assert.deepEqual(Object.keys(reloaded.checklist).sort(), ['1:1.2.1', '4:3.1.2']);
  assert.equal(reloaded.checklist['1:1.2.1'].rating, 'green');

  const dirty = { checklist: { '1:1.1.1': { rating: 'amber', ts: 5 }, '9:1.1.1': { rating: 'red' }, '1:x': { rating: 'red' }, '3:1.1.1': 'green', '3:1.1.2': { rating: 'blue' } } };
  const clean = loadSite({ storage: { [RS.store.KEY]: JSON.stringify(dirty) } }).RS.store.state.checklist;
  assert.deepEqual(plain(clean), { '1:1.1.1': { rating: 'amber', ts: 5 } });

  // Ratings travel with export and import.
  const b = loadSite();
  assert.equal(b.RS.store.importData(RS.store.exportData()).ok, true);
  assert.equal(b.RS.store.state.checklist['4:3.1.2'].rating, 'red');
});

test('checklist summary counts every specification point in a unit', () => {
  const { RS } = loadSite();
  const total = (u) => RS.course.unit(u).topics.reduce((n, t) => n + t.spec.length, 0);
  RS.store.setChecklist('4:1.1.1', 'green');
  RS.store.setChecklist('4:1.1.2', 'red');
  const s = RS.progress.checklistSummary(RS.store.state, 4);
  assert.equal(s.total, total(4));
  assert.equal(s.total, 63);
  assert.deepEqual([s.green, s.amber, s.red, s.unrated], [1, 0, 1, total(4) - 2]);
  assert.equal(RS.progress.checklistSummary(RS.store.state, 1).total, total(1));
});

test('specStats counts practice items tagged with one specification point', () => {
  const { RS } = loadSite();
  const topic = RS.content.forCourseTopic(1, 1);
  const code = topic.questions[0].spec;
  const tagged = ['questions', 'flashcards', 'exam', 'traces'].reduce((n, k) => n + topic[k].filter((i) => i.spec === code).length, 0);
  let s = RS.progress.specStats(RS.store.state, 1, 1, code);
  assert.deepEqual(plain(s), { total: tagged, tried: 0, mastered: 0, mastery: 0 });

  const qs = topic.questions.filter((q) => q.spec === code);
  RS.store.recordQuestion(qs[0].id, true);
  RS.store.recordQuestion(qs[1].id, false);
  const fc = topic.flashcards.find((f) => f.spec === code);
  if (fc) RS.store.setFlashcard(fc.id, 'known');
  s = RS.progress.specStats(RS.store.state, 1, 1, code);
  assert.equal(s.tried, fc ? 3 : 2);
  assert.equal(s.mastered, fc ? 2 : 1);
  assert.equal(RS.progress.specStats(RS.store.state, 4, 1, '1.1.1'), null, 'no revision content for Unit 4 yet');
});

test('exam weights use the same topic numbers and titles as the course units', () => {
  const { RS } = loadSite();
  for (const unit of [1, 3, 4]) {
    const w = RS.examWeights.units[unit];
    assert.ok(w.papers.length >= 7, `Unit ${unit} has past papers`);
    for (const [n, t] of Object.entries(w.topics)) {
      const course = RS.course.topic(unit, Number(n));
      assert.ok(course, `Unit ${unit} topic ${n} exists in the course`);
      assert.equal(course.title.toLowerCase(), t.title.toLowerCase(), `Unit ${unit} topic ${n} title`);
      assert.equal(Object.values(t.byYear).reduce((a, b) => a + b, 0), t.marks);
    }
  }
});

test('reviseFirst ranks topics by exam weight times what the student still needs', () => {
  const { RS } = loadSite();
  const state = RS.store.state;
  const w = RS.examWeights.units[1];
  let rows = RS.progress.reviseFirst(state, 1);
  assert.equal(rows.length, 16, 'topic 15 (assessed in Unit 2) is left out');
  assert.ok(!rows.some((r) => r.topic === 15));
  // Nothing rated: every topic counts half, so the order is exam weight alone.
  for (let i = 1; i < rows.length; i++) assert.ok(rows[i - 1].avgMarks >= rows[i].avgMarks);
  const nine = rows.find((r) => r.topic === 9);
  assert.equal(nine.avgMarks, Math.round((w.topics[9].marks / w.papers.length) * 10) / 10);
  assert.equal(nine.priority, Math.round(nine.avgMarks * 0.5 * 10) / 10);

  // Rating every point of the top topic Confident takes it out of the list's top.
  const top = rows[0];
  RS.course.topic(1, top.topic).spec.forEach((e) => RS.store.setChecklist('1:' + e.code, 'green'));
  rows = RS.progress.reviseFirst(state, 1);
  assert.equal(rows.find((r) => r.topic === top.topic).priority, 0);
  assert.notEqual(rows[0].topic, top.topic);

  // Not confident on a lighter topic outranks the same topic left unrated.
  const t2 = RS.course.topic(1, 2);
  t2.spec.forEach((e) => RS.store.setChecklist('1:' + e.code, 'red'));
  const r2 = RS.progress.reviseFirst(state, 1).find((r) => r.topic === 2);
  assert.equal(r2.need, 1);
  assert.equal(r2.red, t2.spec.length);
  assert.deepEqual(plain(r2.todo.map((x) => x.code)), plain(t2.spec.map((e) => e.code)));

  // Confident with poor practice counts as a doubt, not as known.
  const topic = RS.content.forCourseTopic(1, 1);
  topic.questions.filter((q) => q.spec === '1.1.1').slice(0, 2).forEach((q) => RS.store.recordQuestion(q.id, false));
  RS.store.setChecklist('1:1.1.1', 'green');
  const r1 = RS.progress.reviseFirst(state, 1).find((r) => r.topic === 1);
  assert.equal(r1.doubt, 1);
  assert.equal(r1.todo[0].code, '1.1.1');
});

test('past paper marks from the exam bank are read, validated and scored per topic', () => {
  const KEY = 'wjec-exambank.marks.v1';
  const marks = {
    '1:2016-Q1': { score: 3, outOf: 7, topics: [9], year: 2016, ts: 1, attempts: 1 },
    '1:2017-Q4': { score: 6, outOf: 8, topics: [9, 10], year: 2017, ts: 2, attempts: 2 },
    '3:2019-Q2': { score: 5, outOf: 5, topics: [9], year: 2019, ts: 3 },
    '1:2018-Q2': { score: 9, outOf: 4, topics: [9] },   // more than the marks available
    'nonsense': { score: 1, outOf: 2, topics: [9] }
  };
  const { RS } = loadSite({ storage: { [KEY]: JSON.stringify({ version: 1, marks }) } });
  assert.deepEqual(Object.keys(RS.store.examBankMarks()).sort(), ['1:2016-Q1', '1:2017-Q4', '3:2019-Q2']);
  assert.deepEqual(plain(RS.progress.pastPaperScore(1, 9)), { questions: 2, score: 9, outOf: 15, percent: 60 });
  assert.equal(RS.progress.pastPaperScore(1, 10).questions, 1);
  assert.equal(RS.progress.pastPaperScore(1, 2), null);
  assert.equal(RS.progress.pastPaperScore(3, 9).percent, 100);
  assert.equal(RS.progress.scoreBand(60), 'Secure');

  // Two or more marked questions blend into the revise-first need: (0.5 rating need + 0.4 marks dropped) / 2.
  const rows = RS.progress.reviseFirst(RS.store.state, 1);
  const nine = rows.find((r) => r.topic === 9);
  assert.equal(nine.need, (0.5 + 0.4) / 2);
  assert.equal(rows.find((r) => r.topic === 10).need, 0.5, 'one marked question is not enough to change the order');

  // Corrupt exam bank data is ignored.
  assert.deepEqual(plain(loadSite({ storage: { [KEY]: '{oops' } }).RS.store.examBankMarks()), {});
});

test('export includes exam bank marks and import merges them, keeping the newer mark', () => {
  const KEY = 'wjec-exambank.marks.v1';
  const a = loadSite({ storage: { [KEY]: JSON.stringify({ version: 1, marks: {
    '1:2016-Q1': { score: 3, outOf: 7, topics: [9], ts: 10 }, '4:2019-Q5': { score: 2, outOf: 6, topics: [5], ts: 10 } } }) } });
  const exported = a.RS.store.exportData();
  const b = loadSite({ storage: { [KEY]: JSON.stringify({ version: 1, marks: {
    '1:2016-Q1': { score: 7, outOf: 7, topics: [9], ts: 20 } } }) } });
  assert.equal(b.RS.store.importData(exported).ok, true);
  const merged = b.RS.store.examBankMarks();
  assert.equal(merged['1:2016-Q1'].score, 7, 'the newer mark on this device is kept');
  assert.equal(merged['4:2019-Q5'].score, 2);
});

test('class view: student files are built, validated, merged and summarised', () => {
  const { classFiles } = require('../helpers/class-fixtures');
  const { RS } = loadSite();
  const files = classFiles();
  const parsed = files.map((f) => RS.classData.parse(f.text, f.name));
  assert.ok(parsed.every((p) => p.ok));
  assert.equal(parsed[0].student.name, 'Alex Test');
  assert.equal(RS.classData.fileName({ name: 'Jo  O’Brien', group: '13/A' }), 'cs-progress-Jo-O-Brien-13-A.json');

  // Bad files are rejected with a helpful message.
  assert.match(RS.classData.parse('nope', 'a.json').message, /not valid JSON/);
  assert.match(RS.classData.parse(RS.store.exportData(), 'b.json').message, /Send my progress to my teacher/);
  assert.match(RS.classData.parse(JSON.stringify({ app: 'alevel-cs-revision-class', student: { name: '  ' } }), 'c.json').message, /no student name/);
  // Hostile content is cleaned, not trusted.
  const evil = RS.classData.parse(JSON.stringify({ app: 'alevel-cs-revision-class', student: { name: '<img src=x>\n'.repeat(20), group: 1 },
    progress: { checklist: { '1:1.1.1': { rating: 'green' }, 'x': { rating: 'red' } } }, examBank: { marks: { '1:2016-Q1': { score: 99, outOf: 2 } } } }), 'd.json');
  assert.ok(evil.ok);
  assert.ok(evil.student.name.length <= 60 && !/\n/.test(evil.student.name));
  assert.equal(evil.student.group, '');
  assert.deepEqual(Object.keys(evil.student.state.checklist), ['1:1.1.1']);
  assert.deepEqual(plain(evil.student.marks), {});

  // The newest file per student wins.
  const older = Object.assign({}, parsed[0].student, { exported: 1, file: 'old.json' });
  const merged = RS.classData.merge([older].concat(parsed.map((p) => p.student)));
  assert.equal(merged.length, 6);
  assert.notEqual(merged.find((s) => s.name === 'Alex Test').file, 'old.json');

  const sum = RS.classData.unitSummary(merged, 1);
  assert.equal(sum.topics.length, 16);
  assert.equal(sum.students.length, 6);
  const t9 = sum.topics.find((t) => t.topic === 9);
  const pooled = merged.reduce((acc, s) => { const p = RS.progress.pastPaperScore(1, 9, s.marks); return p ? [acc[0] + p.score, acc[1] + p.outOf] : acc; }, [0, 0]);
  assert.equal(t9.percent, RS.utils.percent(pooled[0], pooled[1]));
  for (let i = 1; i < sum.ranked.length; i++) assert.ok(sum.ranked[i - 1].priority >= sum.ranked[i].priority);
  // Gaps: mostly Confident but under half on 2+ questions.
  sum.gaps.forEach((g) => { assert.ok(g.percent < 50 && g.questions >= 2 && g.confident >= g.points / 2); });
  assert.ok(sum.gaps.some((g) => g.name === 'Bea Sample'), 'the over-confident test student is flagged');

  const csv = RS.classData.toCsv(sum).split('\r\n');
  assert.equal(csv.length, 8); // header, 6 students, trailing blank
  assert.match(csv[0], /^Student,Class,Past paper questions marked,Checklist points rated,Topic 1 Hardware/);
  assert.match(csv[1], /^Alex Test,13A,\d+,\d+ of 108,/);
  assert.match(RS.classData.toCsv({ topics: [], students: [{ student: { name: '=HYPERLINK("x")', group: '' }, marked: 0, rated: 0, points: 0, byTopic: {} }] }), /'=HYPERLINK/);
});
