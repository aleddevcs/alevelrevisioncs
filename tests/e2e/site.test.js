/*
 * End-to-end tests in a real browser (Playwright + Chromium).
 * Run with: npm run test:e2e   (see README.md for setup)
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { chromium } = require('playwright');
const { createServer } = require('../../scripts/serve');

const PORT = 8765;
const BASE = `http://localhost:${PORT}/`;
let server;
let browser;

test.before(async () => {
  server = createServer().listen(PORT);
  const launch = {};
  if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
  browser = await chromium.launch(launch);
});

test.after(async () => {
  if (browser) await browser.close();
  if (server) server.close();
});

/** New page in a fresh context; collects any JavaScript errors. */
async function openPage(options = {}) {
  const context = await browser.newContext({ acceptDownloads: true, ...options });
  const page = await context.newPage();
  page.errors = [];
  page.on('pageerror', (e) => page.errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') page.errors.push(m.text()); });
  return page;
}

async function go(page, hash) {
  await page.goto(BASE + hash);
  await page.waitForSelector('#app h1');
}

/** Answer the quiz question currently on screen, correctly or not. */
async function answerCurrent(page, correctly) {
  const q = await page.evaluate(() => {
    const s = window.RS.store.getActiveQuiz();
    const question = window.RS.content.question(s.ids[s.current]);
    return { type: question.type, answer: question.answer, options: (question.options || []).length, accept: question.accept };
  });
  if (q.type === 'mcq') {
    const idx = correctly ? q.answer : (q.answer + 1) % q.options;
    await page.locator(`.option[data-index="${idx}"] label`).click();
  } else {
    await page.fill('.question-card .text-input', correctly ? q.accept[0] : 'definitely wrong');
  }
  await page.click('.question-card button[type=submit]');
  await page.waitForSelector('.feedback-title');
}

test('every page and topic tab renders without JavaScript errors', async () => {
  const page = await openPage();
  await go(page, '#/');
  const topics = await page.evaluate(() => window.RS.content.topics().map((t) => ({ id: t.id, traces: t.traces.length })));
  assert.ok(topics.length >= 1);
  const revisionCount = await page.evaluate(() => window.RS.content.topics().length);
  assert.equal(await page.locator('.topic-grid:not(.unit-grid) .topic-card').count(), revisionCount);

  const hashes = ['#/quiz', '#/dashboard', '#/about', '#/search?q=cache', '#/question/u1t1-111-q1'];
  for (let l = 1; l <= 4; l++) hashes.push(`#/topic/u1-t1/notes?lesson=${l}`, `#/topic/u1-t1/questions?lesson=${l}`);
  for (const code of ['1.1.1', '1.3.1', '1.7.1']) hashes.push(`#/topic/u1-t1/notes?spec=${code}`, `#/topic/u1-t1/flashcards?spec=${code}`);
  for (const t of topics) {
    for (const tab of ['notes', 'flashcards', 'questions', 'exam']) hashes.push(`#/topic/${t.id}/${tab}`);
    if (t.traces) hashes.push(`#/topic/${t.id}/tracing`);
  }
  for (const h of hashes) {
    await go(page, h);
    assert.ok((await page.locator('#app h1').textContent()).trim().length > 0, `${h} has a heading`);
  }
  assert.deepEqual(page.errors, []);
  await page.context().close();
});

test('topic pages link to past paper questions in the exam bank', async () => {
  const page = await openPage();
  const expected = 'https://aleddevcs.github.io/exambank/?unit=1&topic=1';
  await go(page, '#/topic/u1-t1');
  const header = page.locator('.topic-header a:has-text("Practise past paper questions")');
  assert.equal(await header.getAttribute('href'), expected);
  assert.equal(await header.getAttribute('target'), '_blank');
  await go(page, '#/topic/u1-t1/exam');
  assert.equal(await page.getAttribute('.exam-bank-note a', 'href'), expected);
  await go(page, '#/unit/3/topic/2');
  assert.equal(await page.getAttribute('.course-header a:has-text("Practise past paper questions")', 'href'),
    'https://aleddevcs.github.io/exambank/?unit=3&topic=2');
  await go(page, '#/unit/2/topic/1');
  assert.equal(await page.locator('a:has-text("Practise past paper questions")').count(), 0);
  assert.deepEqual(page.errors, []);
  await page.context().close();
});

test('navigation links, breadcrumbs and the not-found page work', async () => {
  const page = await openPage();
  await go(page, '#/');
  await page.click('.site-nav a[data-nav="dashboard"]');
  await page.waitForSelector('h1:has-text("Revision dashboard")');
  assert.equal(await page.getAttribute('.site-nav a[data-nav="dashboard"]', 'aria-current'), 'page');

  await go(page, '#/');
  await page.click('.topic-grid:not(.unit-grid) .topic-card >> nth=0');
  await page.waitForSelector('.topic-header h1');
  await page.click('.tab:has-text("Flashcards")');
  await page.waitForSelector('.flashcard');
  await page.click('.breadcrumbs a');
  await page.waitForSelector('.topic-grid');

  await go(page, '#/this/does/not/exist');
  assert.equal(await page.textContent('#app h1'), 'Page not found');
  assert.deepEqual(page.errors, []);
  await page.context().close();
});

test('flashcards reveal and their status persists after a refresh', async () => {
  const page = await openPage();
  await go(page, '#/topic/u1-t1/flashcards');
  const card = page.locator('.flashcard');
  assert.equal(await card.getAttribute('aria-expanded'), 'false');
  await card.press('Enter'); // keyboard operable
  assert.equal(await page.locator('.flashcard').getAttribute('aria-expanded'), 'true');
  assert.ok(await page.locator('.fc-back').isVisible());
  await page.click('button:has-text("I know this")');
  assert.match(await page.textContent('.fc-counter'), /Card 2 of/);
  await page.reload();
  await page.waitForSelector('.flashcard');
  assert.match(await page.textContent('.tab-panel > p.muted'), /^1 known/);
  await page.context().close();
});

test('question bank gives instant feedback, rejects empty answers and can be retried', async () => {
  const page = await openPage();
  await go(page, '#/question/u1t1-123-q1'); // typed-answer question: 4 + 3 + 2 + 1 = 10
  await page.click('button:has-text("Check answer")');
  assert.match(await page.textContent('.feedback'), /Type an answer first/);
  assert.equal(await page.evaluate(() => Object.keys(window.RS.store.state.questions).length), 0, 'empty answer is not recorded');

  await page.fill('.text-input', '9');
  await page.click('button:has-text("Check answer")');
  assert.match(await page.textContent('.feedback-title'), /Not quite/);
  assert.match(await page.textContent('.feedback'), /Accepted answer:\s*10/);

  await go(page, '#/topic/u1-t1/questions');
  const first = page.locator('.bank-item:has(.option)').first(); // the bank is shuffled
  await first.locator('.option label').first().click();
  await first.locator('button[type=submit]').click();
  await first.locator('.feedback-title').waitFor();
  await first.locator('button:has-text("Try again")').click();
  assert.equal(await first.locator('.feedback-title').count(), 0, 'Try again resets the card');
  assert.deepEqual(page.errors, []);
  await page.context().close();
});

test('a quiz survives a refresh, handles unanswered questions and shows a summary', async () => {
  const page = await openPage();
  await go(page, '#/quiz');

  // Edge case: no topics selected.
  await page.click('button:has-text("Clear all")');
  await page.click('button:has-text("Start quiz")');
  assert.match(await page.textContent('.form-error'), /Choose at least one topic/);

  await page.check('#qt-u1-t1');
  await page.selectOption('#q-count', '5');
  await page.click('button:has-text("Start quiz")');
  await page.waitForSelector('.question-card');
  assert.match(page.url(), /#\/quiz\/run$/);

  await answerCurrent(page, true);
  assert.match(await page.textContent('.quiz-head'), /1 of 5 answered · 1 correct/, 'status updates immediately');
  assert.equal(await page.locator('.qnav-correct').count(), 1);
  await page.click('button:has-text("Next question")');
  await answerCurrent(page, false);
  await page.click('button:has-text("Next question")');
  await page.click('button:has-text("Skip for now")'); // question 3 skipped
  await page.waitForSelector('.qnav.is-current:has-text("4")');

  // Refresh mid-quiz: the same question and previous answers are restored.
  await page.reload();
  await page.waitForSelector('.qnav.is-current:has-text("4")');
  assert.match(await page.textContent('.quiz-head'), /2 of 5 answered · 1 correct/);
  await page.click('.qnav >> nth=0');
  await page.waitForSelector('.question-card.is-correct');

  // Ending early asks for confirmation because 3 questions are unanswered.
  await page.click('button:has-text("End quiz now")');
  assert.match(await page.textContent('.confirm'), /3 unanswered questions/);
  await page.click('button:has-text("Finish and see results")');
  await page.waitForSelector('h1:has-text("Quiz results")');
  assert.match(await page.textContent('.score'), /You scored 1 out of 5/);
  assert.match(await page.textContent('.result-counts'), /1 correct\s*1 incorrect\s*3 unanswered/);
  assert.equal(await page.locator('.review-item').count(), 4);
  assert.equal(await page.locator('.review-item.is-unanswered').count(), 3);

  // Results also survive a refresh, and the retry button builds a new quiz.
  await page.reload();
  await page.waitForSelector('.results-summary');
  await page.click('button:has-text("Retry incorrect and unanswered (4)")');
  await page.waitForSelector('.question-card');
  assert.equal(await page.locator('.qnav').count(), 4);

  await go(page, '#/dashboard');
  assert.match(await page.textContent('.stat-grid'), /Quizzes completed/);
  assert.match(await page.textContent('.history'), /1\/5/);
  assert.deepEqual(page.errors, []);
  await page.context().close();
});

test('exam-style self-assessment and drafts are saved', async () => {
  const page = await openPage();
  await go(page, '#/topic/u1-t1/exam');
  const card = page.locator('.exam-card').first();
  await card.locator('textarea').fill('The PC is copied to the MAR...');
  await card.locator('button:has-text("Show indicative answer")').click();
  await card.locator('.mark-points input').nth(0).check();
  await card.locator('.mark-points input').nth(1).check();
  await card.locator('button:has-text("Save my mark")').click();
  assert.match(await card.locator('.mark-result').textContent(), /Saved: 2 out of 2/);
  await page.reload();
  await page.waitForSelector('.exam-card');
  assert.match(await page.locator('.exam-card').first().textContent(), /Last self-assessment: 2\/2/);
  assert.equal(await page.locator('.exam-card textarea').first().inputValue(), 'The PC is copied to the MAR...');
  await page.context().close();
});

test('trace tables mark each cell', async () => {
  const page = await openPage();
  await go(page, '#/topic/u1-t1/tracing');
  const card = page.locator('.trace-card').first();
  await card.locator('button:has-text("Show answers")').click();
  await card.locator('button:has-text("Check table")').click();
  assert.match(await card.locator('.mark-result').textContent(), /30 of 30 cells correct/);
  await card.locator('button:has-text("Clear")').click();
  await card.locator('.cell-input:not([readonly])').first().fill('99');
  await card.locator('button:has-text("Check table")').click();
  assert.match(await card.locator('.mark-result').textContent(), /5 of 30 cells correct/);
  assert.equal(await card.locator('.cell-bad').count(), 25, 'the 5 cells that should be left empty are already correct');
  await page.context().close();
});

test('search from the header finds and links to content', async () => {
  const page = await openPage();
  await go(page, '#/');
  await page.fill('#search-input', 'cache');
  await page.press('#search-input', 'Enter');
  await page.waitForSelector('.search-result');
  assert.ok((await page.locator('.search-result').count()) > 3);
  await page.click('.search-result a >> nth=0');
  await page.waitForFunction(() => !location.hash.startsWith('#/search'));
  await go(page, '#/search?q=%3Cscript%3Ealert(1)%3C%2Fscript%3E');
  assert.equal(await page.locator('#app script').count(), 0, 'search terms are escaped');
  assert.deepEqual(page.errors, []);
  await page.context().close();
});

test('dashboard export downloads progress and reset clears it', async () => {
  const page = await openPage();
  await go(page, '#/question/u1t1-123-q1');
  await page.fill('.text-input', '10');
  await page.click('button:has-text("Check answer")');
  await go(page, '#/dashboard');
  const [download] = await Promise.all([page.waitForEvent('download'), page.click('button:has-text("Export progress")')]);
  assert.match(download.suggestedFilename(), /^cs-revision-progress-\d{4}-\d{2}-\d{2}\.json$/);
  const exportedFile = await download.path();
  await page.click('button:has-text("Reset progress")');
  await page.click('button:has-text("Yes, delete my progress")');
  await page.waitForSelector('h1:has-text("Revision dashboard")');
  assert.equal(await page.evaluate(() => Object.keys(window.RS.store.state.questions).length), 0);

  // Importing a file that is not an export is rejected with a message.
  await page.setInputFiles('#import-file', { name: 'bad.json', mimeType: 'application/json', buffer: Buffer.from('{"hello":1}') });
  await page.waitForSelector('.mark-result:has-text("not a progress export")');
  // Importing the exported file restores the progress.
  await page.setInputFiles('#import-file', exportedFile);
  await page.waitForFunction(() => window.RS.store.state.questions['u1t1-123-q1'] && window.RS.store.state.questions['u1t1-123-q1'].correct === 1);
  await page.context().close();
});

test('progress is shown per unit and students can choose their units', async () => {
  const page = await openPage();
  await go(page, '#/question/u1t1-123-q1');
  await page.fill('.text-input', '10');
  await page.click('button:has-text("Check answer")');

  // Home: one mastery summary per unit, and topics grouped by unit.
  await go(page, '#/');
  assert.equal(await page.locator('.unit-progress').count(), 2);
  assert.match(await page.textContent('.unit-progress >> nth=0'), /Unit 1 mastery[\s\S]*accuracy: 100%/);
  assert.match(await page.textContent('.unit-progress >> nth=1'), /Unit 3 mastery[\s\S]*No questions answered yet/);

  // Dashboard: each unit has its own figures.
  await go(page, '#/dashboard?unit=3');
  assert.match(await page.textContent('#unit-heading'), /Unit 3/);
  assert.match(await page.textContent('.stat-grid'), /—\s*Question accuracy/);
  assert.ok((await page.$$eval('.dash-table tbody th', (els) => els.map((e) => e.textContent))).every((t) => !/Hardware/.test(t)));
  await page.click('.unit-tabs a:has-text("Unit 1")');
  await page.waitForSelector('#unit-heading:has-text("Unit 1")');
  assert.match(await page.textContent('.stat-grid'), /100%\s*Question accuracy/);

  // A student sitting only Unit 3 sees only Unit 3, and quizzes start with only its topics ticked.
  await page.uncheck('#my-unit-1');
  await page.waitForFunction(() => window.RS.store.state.units.join() === '3');
  assert.equal(await page.locator('.unit-tabs').count(), 0);
  assert.match(await page.textContent('#unit-heading'), /Unit 3/);
  await go(page, '#/');
  assert.equal(await page.locator('.unit-progress').count(), 1);
  await go(page, '#/quiz');
  assert.equal(await page.isChecked('#qt-u1-t1'), false);
  assert.equal(await page.isChecked('#qt-u3-t1'), true);
  await page.click('button:has-text("Only Unit 1")');
  assert.equal(await page.isChecked('#qt-u1-t1'), true);
  assert.equal(await page.isChecked('#qt-u3-t1'), false);
  assert.deepEqual(page.errors, []);
  await page.context().close();
});

test('theme toggle switches to dark mode and is remembered', async () => {
  const page = await openPage({ colorScheme: 'light' });
  await go(page, '#/');
  await page.click('#theme-toggle');
  assert.equal(await page.getAttribute('html', 'data-theme'), 'dark');
  await page.reload();
  await page.waitForSelector('.topic-grid');
  assert.equal(await page.getAttribute('html', 'data-theme'), 'dark');
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  assert.equal(bg, 'rgb(15, 20, 32)');
  await page.context().close();
});

test('layout fits a phone screen and the mobile menu works', async () => {
  const page = await openPage({ viewport: { width: 375, height: 740 }, isMobile: true, hasTouch: true });
  for (const h of ['#/', '#/topic/u1-t1/notes', '#/topic/u1-t1/tracing?lesson=2', '#/quiz', '#/dashboard', '#/unit/1', '#/unit/1/topic/4', '#/unit/1/topic/3/lesson/1']) {
    await go(page, h);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    assert.ok(overflow <= 0, `${h} scrolls horizontally by ${overflow}px`);
  }
  assert.equal(await page.isVisible('.site-nav'), false);
  await page.click('#nav-toggle');
  assert.equal(await page.isVisible('.site-nav'), true);
  await page.click('.site-nav a[data-nav="about"]');
  await page.waitForSelector('h1:has-text("About this site")');
  assert.equal(await page.isVisible('.site-nav'), false, 'menu closes after navigating');
  await page.context().close();
});

test('course units, topics and lessons link to working resources', async () => {
  const page = await openPage();
  await go(page, '#/');
  assert.equal(await page.locator('.unit-grid .unit-card').count(), 5);
  await page.click('.site-nav a[data-nav="units"]');
  await page.waitForSelector('h1:has-text("Course units")');
  await page.click('.unit-card >> nth=0');
  await page.waitForSelector('.course-header h1');
  assert.equal(await page.locator('.course-row').count(), 17, 'Unit 1 has 17 topics');

  await go(page, '#/unit/1/topic/8');
  assert.equal(await page.locator('a.course-row').count(), 2);
  assert.equal(await page.locator('.course-row.is-planned').count(), 1, 'lesson 3 shows as coming soon');
  await go(page, '#/unit/1/topic/9');
  assert.match(await page.textContent('.empty-state'), /coming soon/);

  // Every lesson page renders, and every resource link on it returns the file.
  const lessons = await page.evaluate(() => window.RS.course.allLessons().map((l) => `#/unit/${l.unit}/topic/${l.topic}/lesson/${l.number}`));
  assert.ok(lessons.length >= 13);
  for (const hash of lessons) {
    await go(page, hash);
    const hrefs = await page.$$eval('.activity-card a[target=_blank], .resource-list a[download]', (as) => as.map((a) => a.href));
    assert.ok(hrefs.length > 0, `${hash} has resources`);
    for (const href of hrefs) {
      const res = await page.request.get(href);
      assert.equal(res.status(), 200, `${hash}: ${href}`);
    }
  }

  // An activity can be shown inside the page.
  await go(page, '#/unit/1/topic/2/lesson/3');
  await page.click('.activity-card button:has-text("Show on this page") >> nth=0');
  const frame = page.frameLocator('.activity-frame iframe').first();
  await frame.locator('body').waitFor();
  assert.ok((await frame.locator('body').textContent()).length > 20);

  // Topic resources, and revision for Topics 2–4 in specification order.
  await go(page, '#/unit/1/topic/2');
  assert.match(await page.textContent('.resource-list'), /cheat sheet/i);
  const specOrder = {
    '1/2': ['2.1.1', '2.1.2', '2.1.3'],
    '1/3': ['3.1.1', '3.1.2', '3.1.3', '3.2.1', '3.2.2', '3.2.3'],
    '1/4': ['4.1.1', '4.1.2', '4.2.1', '4.2.2', '4.3.1', '4.3.2', '4.4.1', '4.4.2', '4.4.3', '4.4.4', '4.4.5'],
    '1/5': ['5.1.1', '5.1.2', '5.1.3', '5.1.4', '5.1.5'],
    '1/6': ['6.1.1', '6.1.2', '6.1.3', '6.1.4', '6.1.5', '6.1.6', '6.1.7', '6.1.8', '6.1.9'],
    '1/7': ['7.1.1', '7.1.2', '7.1.3', '7.1.4'],
    '1/8': ['8.1.1', '8.2.1', '8.3.1', '8.4.1'],
    '3/1': ['1.1.1', '1.1.2', '1.1.3', '1.1.4'],
    '3/2': ['2.1.1', '2.1.2', '2.1.3'],
    '3/3': ['3.1.1', '3.2.1', '3.3.1', '3.4.1', '3.4.2', '3.4.3', '3.4.4', '3.5.1', '3.5.2', '3.5.3', '3.5.4', '3.6.1', '3.7.1', '3.8.1', '3.8.2', '3.9.1', '3.9.2', '3.9.3', '3.10.1'],
    '3/4': ['4.1.1', '4.1.2', '4.1.3', '4.1.4', '4.1.5'],
    '3/5': ['5.1.1', '5.2.1'],
    '3/6': ['6.1.1', '6.1.2', '6.1.3', '6.2.1', '6.3.1'],
    '3/7': ['7.1.1', '7.1.2', '7.1.3'],
    '3/8': ['8.1.1', '8.1.2', '8.1.3'],
    '3/9': ['9.1.1']
  };
  for (const [key, codes] of Object.entries(specOrder)) {
    const [u, n] = key.split('/');
    await go(page, `#/unit/${u}/topic/${n}`);
    await page.click('.revision-panel a:has-text("Notes")');
    await page.waitForFunction((id) => location.hash === `#/topic/${id}/notes`, `u${u}-t${n}`);
    await page.waitForSelector('.spec-heading .spec-code');
    assert.deepEqual(await page.$$eval('.spec-heading .spec-code', (els) => els.map((e) => e.textContent)), codes, `Unit ${u} Topic ${n} notes follow specification order`);
  }

  // Topic 1: revision built from the lessons, filtered by lesson.
  await go(page, '#/unit/1/topic/1');
  await page.click('.revision-panel a:has-text("Notes")');
  await page.waitForSelector('.topic-header h1:has-text("Hardware and communication")');
  const headings = await page.$$eval('.spec-heading .spec-code', (els) => els.map((e) => e.textContent));
  assert.deepEqual(headings, ['1.1.1', '1.2.1', '1.2.2', '1.2.3', '1.3.1', '1.4.1', '1.4.2', '1.5.1', '1.6.1', '1.7.1', '1.7.2', '1.7.3', '1.7.4', '1.8.1'], 'notes follow specification order');
  await page.selectOption('#lesson-filter', 'lesson=3');
  await page.waitForFunction(() => location.hash === '#/topic/u1-t1/notes?lesson=3');
  assert.deepEqual(await page.$$eval('.spec-heading .spec-code', (els) => els.map((e) => e.textContent)), ['1.5.1', '1.6.1', '1.7.1']);
  await page.selectOption('#lesson-filter', 'spec=1.3.1');
  await page.waitForFunction(() => location.hash === '#/topic/u1-t1/notes?spec=1.3.1');
  assert.match(await page.textContent('.spec-statement'), /Describe the fetch-execute cycle/);

  // "Quiz this lesson" from a lesson page gives a quiz on that lesson only.
  await go(page, '#/unit/1/topic/1/lesson/2');
  await page.click('.revision-panel a:has-text("Quiz this lesson")');
  await page.waitForSelector('#q-lesson');
  assert.equal(await page.inputValue('#q-lesson'), 'lesson=2');
  await page.selectOption('#q-count', '0');
  await page.click('button:has-text("Start quiz")');
  await page.waitForSelector('.question-card');
  const lessonsInQuiz = await page.evaluate(() => [...new Set(window.RS.store.getActiveQuiz().ids.map((id) => window.RS.content.question(id).lesson))]);
  assert.deepEqual(lessonsInQuiz, [2]);

  await go(page, '#/unit/9');
  assert.equal(await page.textContent('#app h1'), 'Page not found');
  assert.deepEqual(page.errors, []);
  await page.context().close();
});

test('the site works when opened directly from disk (file://)', async () => {
  const page = await openPage();
  await page.goto('file://' + path.resolve(__dirname, '..', '..', 'index.html'));
  await page.waitForSelector('.topic-card');
  assert.ok(await page.locator('.topic-grid:not(.unit-grid) .topic-card').count() >= 1);
  assert.deepEqual(page.errors, []);
  await page.context().close();
});

test('revision checklist: rate, filter, persist and compare with practice', async () => {
  const page = await openPage();
  await go(page, '#/checklist?unit=1');
  assert.equal(await page.getAttribute('[data-nav="checklist"]', 'aria-current'), 'page');
  assert.equal(await page.locator('.checklist-item').count(), 108);

  // Get a practice question for 1.1.1 wrong twice, then rate 1.1.1 Confident.
  await page.evaluate(() => {
    const t = window.RS.content.forCourseTopic(1, 1);
    t.questions.filter((q) => q.spec === '1.1.1').slice(0, 2).forEach((q) => window.RS.store.recordQuestion(q.id, false));
  });
  await page.reload();
  await page.waitForSelector('.checklist-item');
  await page.click('label[for="rate-1-1-1-1-green"]');
  await page.click('label[for="rate-1-2-1-1-red"]');
  assert.match(await page.textContent('.checklist-summary'), /1\s*confident[\s\S]*1\s*not confident[\s\S]*106\s*not rated/);
  assert.match(await page.textContent('[data-code="1.1.1"] .checklist-warning'), /mastered 0 of the 2/);

  // The filter shows only matching points and is kept in the URL.
  await page.selectOption('#checklist-filter', 'red');
  assert.equal(await page.locator('.checklist-item:visible').count(), 1);
  assert.match(page.url(), /show=red/);
  await page.selectOption('#checklist-filter', 'check');
  assert.equal(await page.locator('.checklist-item:visible').count(), 1);

  // Ratings survive a reload, and clearing works.
  await page.reload();
  await page.waitForSelector('.checklist-item');
  assert.equal(await page.isChecked('#rate-1-1-1-1-green'), true);
  assert.equal(await page.inputValue('#checklist-filter'), 'check', 'the filter is restored from the URL');
  await page.selectOption('#checklist-filter', 'all');
  await page.click('[data-code="2.1.1"] .rating-clear');
  assert.equal(await page.evaluate(() => window.RS.store.state.checklist['1:2.1.1']), undefined);

  // Unit 4 has every specification point, with links to the exam bank.
  await page.click('.unit-tabs a:has-text("Unit 4")');
  await page.waitForSelector('#unit-heading:has-text("Unit 4")');
  assert.equal(await page.locator('.checklist-item').count(), 63);
  assert.equal(await page.locator('.checklist-topic').count(), 8);
  assert.match(await page.getAttribute('#checklist-topic-8 a[href*="exambank"]', 'href'), /unit=4&topic=8/);
  assert.deepEqual(page.errors, []);
});

test('revise these first: ranked by exam weight, reacts to ratings, and shows on the dashboard', async () => {
  const page = await openPage();
  await go(page, '#/checklist?unit=1');
  await page.waitForSelector('.revise-first-item');
  assert.match(await page.textContent('.revise-first'), /haven’t rated anything/);
  assert.equal(await page.locator('.revise-first-item').count(), 5);
  const first = await page.getAttribute('.revise-first-item >> nth=0', 'data-topic');

  // Rate every point of the top topic Confident: it leaves the top five.
  const codes = await page.evaluate((t) => window.RS.course.topic(1, Number(t)).spec.map((e) => e.code), first);
  for (const c of codes) await page.click(`label[for="rate-1-${c.replace(/\./g, '-')}-green"]`);
  assert.equal(await page.locator(`.revise-first-item[data-topic="${first}"]`).count(), 0);

  // A Not confident point is listed under its topic and links to it.
  await page.click('label[for="rate-1-2-1-3-red"]');
  const item = page.locator('.revise-first-item[data-topic="2"]');
  assert.match(await item.textContent(), /1 not confident[\s\S]*Start with: 2\.1\.3/);
  await item.locator('.revise-first-todo a').click();
  assert.equal(await page.evaluate(() => document.activeElement.id), 'spec-1-2-1-3');

  // Show every topic.
  await page.click('.revise-first button:has-text("Show all")');
  assert.equal(await page.locator('.revise-first-item').count(), 16);

  // The dashboard shows the top three for the unit.
  await go(page, '#/dashboard?unit=1');
  assert.equal(await page.locator('#dash-revise-first li').count(), 3);
  assert.doesNotMatch(await page.textContent('#dash-revise-first'), new RegExp('Topic ' + first + ':'));
  assert.deepEqual(page.errors, []);
});

test('past paper marks from the exam bank appear on the checklist and change the order', async () => {
  const page = await openPage();
  await page.goto(BASE + '#/checklist?unit=1');
  await page.evaluate(() => localStorage.setItem('wjec-exambank.marks.v1', JSON.stringify({ version: 1, marks: {
    '1:2016-Q1': { score: 7, outOf: 7, topics: [9], year: 2016, ts: 1, attempts: 1 },
    '1:2017-Q2': { score: 8, outOf: 8, topics: [9], year: 2017, ts: 1, attempts: 1 },
    '1:2018-Q3': { score: 0, outOf: 9, topics: [2], year: 2018, ts: 1, attempts: 1 },
    '1:2019-Q3': { score: 1, outOf: 9, topics: [2], year: 2019, ts: 1, attempts: 1 } } })));
  await page.reload();
  await page.waitForSelector('.revise-first-item');
  assert.match(await page.textContent('#checklist-topic-9 .past-paper'), /Past paper score: 100% \(strong\)[\s\S]*15 of 15 marks on 2 questions/);
  assert.match(await page.textContent('#checklist-topic-2 .past-paper'), /6% \(needs work\)/);
  assert.match(await page.textContent('#checklist-topic-3 .past-paper'), /none yet/);
  // Topic 9 (full marks) drops below topic 2 (almost no marks), although topic 9 is worth more.
  const order = await page.locator('.revise-first-item').evaluateAll((els) => els.map((e) => e.dataset.topic));
  assert.ok(order.indexOf('2') !== -1 && (order.indexOf('9') === -1 || order.indexOf('2') < order.indexOf('9')), order.join(','));
  assert.deepEqual(page.errors, []);
});

test('class view: students send a file, the teacher loads a Teams zip and sees the class', async () => {
  const fs = require('fs');
  const os = require('os');
  const { classFiles } = require('../helpers/class-fixtures');
  const { makeZip } = require('../helpers/make-zip');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'class-'));
  const files = classFiles();
  const zip = path.join(dir, 'Student Work.zip');
  fs.writeFileSync(zip, makeZip(files.slice(0, 5).map((f) => ({ name: 'Revision progress/' + f.name.replace('.json', '') + '/' + f.name, text: f.text }))));
  const loose = path.join(dir, files[5].name);
  fs.writeFileSync(loose, files[5].text);
  const bad = path.join(dir, 'notes.json');
  fs.writeFileSync(bad, '{"hello": 1}');

  // Student side: a name is required, then the file downloads.
  const page = await openPage();
  await go(page, '#/dashboard');
  await page.click('text=Download file for my teacher');
  assert.match(await page.textContent('#send-teacher .mark-result'), /Type your name/);
  await page.fill('#send-name', 'Jo Bloggs');
  await page.fill('#send-group', '13A');
  const [download] = await Promise.all([page.waitForEvent('download'), page.click('text=Download file for my teacher')]);
  assert.equal(download.suggestedFilename(), 'cs-progress-Jo-Bloggs-13A.json');
  const sent = JSON.parse(fs.readFileSync(await download.path(), 'utf8'));
  assert.equal(sent.app, 'alevel-cs-revision-class');
  assert.equal(sent.student.name, 'Jo Bloggs');
  assert.equal(sent.progress.quizHistory, undefined, 'quiz history is not sent');

  // Teacher side.
  await go(page, '#/class');
  await page.setInputFiles('#class-files', [zip, loose, bad]);
  await page.waitForSelector('.class-heat');
  assert.match(await page.textContent('.class-status'), /6 students loaded/);
  assert.match(await page.textContent('.class-problems'), /notes\.json is not a progress file/);
  assert.equal(await page.locator('.class-heat tbody tr').count(), 7); // 6 students + whole class
  assert.equal(await page.locator('.class-first-table tbody tr').count(), 5);
  assert.ok(await page.locator('.class-gap-list li').count() >= 1);

  await page.click('.class-heat button:has-text("Bea Sample")');
  await page.waitForSelector('#class-student');
  assert.match(await page.textContent('#class-student'), /Bea Sample \(13A\)[\s\S]*Revise these first/);

  await page.selectOption('#class-metric', 'rating');
  assert.match(await page.textContent('.class-heat-card'), /Self-rating|rated Confident/);
  const [csv] = await Promise.all([page.waitForEvent('download'), page.click('text=Download as CSV')]);
  assert.equal(fs.readFileSync(await csv.path(), 'utf8').trim().split('\r\n').length, 7);

  // Other units work too, and nothing is kept after a reload.
  await page.click('.unit-tabs a:has-text("Unit 4")');
  await page.waitForSelector('#unit-heading:has-text("Unit 4")');
  await page.reload();
  await page.waitForSelector('.class-drop');
  assert.equal(await page.locator('.class-heat').count(), 0);
  assert.deepEqual(page.errors, []);
});
