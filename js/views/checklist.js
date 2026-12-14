/*
 * Revision checklist: every specification entry for a unit, which the student rates
 * "Not confident", "Getting there" or "Confident". Next to each rating it shows how the
 * student has done on the site's practice items for that entry, so the two can be compared.
 * Ratings are saved with the rest of the progress (RS.store, key 'unit:code').
 */
(function (root) {
  'use strict';
  var RS = (root.RS = root.RS || {});
  var h = RS.utils.h;

  var RATINGS = [
    { value: 'red', label: 'Not confident', mark: '✗' },
    { value: 'amber', label: 'Getting there', mark: '~' },
    { value: 'green', label: 'Confident', mark: '✓' }
  ];
  var FILTERS = [
    { value: 'all', label: 'All specification points' },
    { value: 'red', label: 'Not confident' },
    { value: 'amber', label: 'Getting there' },
    { value: 'green', label: 'Confident' },
    { value: 'unrated', label: 'Not rated yet' },
    { value: 'check', label: 'Rated confident but practice is low' }
  ];

  /** Course units that have specification entries to rate. */
  function checklistUnits() {
    return RS.course.units().filter(function (u) {
      return u.topics.some(function (t) { return t.spec.length; });
    }).map(function (u) { return u.number; });
  }

  /** The unit in the URL, else the first unit the student said they study, else the first unit. */
  function pickUnit(query, units, state) {
    var asked = Number(query && query.unit);
    if (units.indexOf(asked) !== -1) return asked;
    var mine = (state.units || []).filter(function (n) { return units.indexOf(n) !== -1; });
    return mine.length ? mine[0] : units[0];
  }

  function ratingOf(state, unit, code) {
    var c = state.checklist[unit + ':' + code];
    return c ? c.rating : 'unrated';
  }

  var needsCheck = RS.progress.needsCheck;

  function render(app, params) {
    var state = RS.store.state;
    var units = checklistUnits();
    var unit = pickUnit(params && params.query, units, state);
    var filter = FILTERS.some(function (f) { return f.value === (params.query && params.query.show); }) ? params.query.show : 'all';
    var courseUnit = RS.course.unit(unit);

    app.appendChild(h('h1', null, 'Revision checklist'));
    app.appendChild(h('p', { class: 'lead' }, 'Every point in the WJEC specification for a unit. Rate how confident you feel about each one, then use the practice figures to check whether you are right.'));

    var tabs = h('nav', { class: 'tabs unit-tabs no-print', 'aria-label': 'Units' });
    units.forEach(function (n) {
      tabs.appendChild(h('a', { href: '#/checklist?unit=' + n, class: 'tab' + (n === unit ? ' is-active' : ''), 'aria-current': n === unit ? 'page' : null }, 'Unit ' + n));
    });
    app.appendChild(tabs);
    app.appendChild(h('h2', { class: 'section-title', id: 'unit-heading' }, 'Unit ' + unit + ': ' + courseUnit.title + ' (' + courseUnit.level + ')'));

    // Summary of ratings for the unit (numbers shown, not just a coloured bar).
    var summary = h('div', { class: 'card checklist-summary', role: 'status', 'aria-live': 'polite' });
    app.appendChild(summary);

    // Revise these first: topics ranked by exam weight and the student's ratings.
    var showAllFirst = false;
    var firstSection = h('section', { class: 'card revise-first', id: 'revise-first', 'aria-labelledby': 'revise-first-heading' });
    app.appendChild(firstSection);

    // Controls: filter and print.
    var select = h('select', { id: 'checklist-filter' }, FILTERS.map(function (f) {
      return h('option', { value: f.value, selected: f.value === filter }, f.label);
    }));
    select.addEventListener('change', function () { filter = select.value; applyFilter(); });
    app.appendChild(h('div', { class: 'checklist-controls no-print' },
      h('label', { for: 'checklist-filter' }, 'Show'), select,
      h('button', { type: 'button', class: 'btn', onclick: function () { root.print(); } }, 'Print checklist')));

    var sections = [];
    courseUnit.topics.forEach(function (t) {
      if (!t.spec.length) return;
      var revision = RS.course.revisionFor(t);
      var counts = h('p', { class: 'checklist-topic-counts muted small' });
      var list = h('ol', { class: 'checklist-list' });
      var empty = h('p', { class: 'muted small checklist-empty', hidden: true }, 'Nothing in this topic matches the filter.');
      var section = h('section', { class: 'card checklist-topic', id: 'checklist-topic-' + t.number },
        h('div', { class: 'checklist-topic-head' },
          h('div', null,
            h('h3', null, 'Topic ' + t.number + ': ' + t.title),
            counts,
            pastPaperLine(t.number)),
          h('div', { class: 'checklist-topic-links no-print' },
            revision ? h('a', { class: 'btn btn-small', href: '#/topic/' + revision.id }, 'Revise this topic') : null,
            RS.ui.examBankLink(unit, t.number, 'btn btn-small'))),
        list, empty);
      var rows = t.spec.map(function (e) { return specRow(t, e, revision); });
      rows.forEach(function (r) { list.appendChild(r.el); });
      sections.push({ el: section, rows: rows, counts: counts, empty: empty });
      app.appendChild(section);
    });

    var noMatch = h('p', { class: 'card muted', hidden: true }, 'No specification points match this filter.');
    app.appendChild(noMatch);

    app.appendChild(h('p', { class: 'muted small' },
      'Practice figures count the questions, flashcards, exam-style questions and trace tables on this site that are tagged with a specification point. An item counts as mastered when your latest answer was correct, you marked a flashcard as known, you gave yourself at least half marks, or every cell of a trace table was correct. ',
      'Ratings are saved on this device and are included when you export your progress from the ', h('a', { href: '#/dashboard' }, 'dashboard'), '.'));
    app.appendChild(h('p', { class: 'muted small' }, 'Specification wording: WJEC GCE AS/A Level Computer Science specification (version 2, March 2019). Always check the current specification for your course.'));

    function specRow(t, e, revision) {
      var key = unit + ':' + e.code;
      var name = 'rate-' + unit + '-' + e.code.replace(/\./g, '-');
      var li = h('li', { class: 'checklist-item', id: specId(e.code), tabindex: '-1', dataset: { code: e.code } });
      var stats = RS.progress.specStats(state, unit, t.number, e.code);

      var fieldset = h('fieldset', { class: 'rating no-print-controls' },
        h('legend', { class: 'visually-hidden' }, 'How confident are you with ' + e.code + '?'));
      RATINGS.forEach(function (r) {
        var id = name + '-' + r.value;
        var input = h('input', { type: 'radio', name: name, id: id, value: r.value, class: 'visually-hidden' });
        input.addEventListener('change', function () {
          if (!input.checked) return;
          RS.store.setChecklist(key, r.value);
          update();
        });
        fieldset.appendChild(input);
        fieldset.appendChild(h('label', { for: id, class: 'rating-option rating-' + r.value },
          h('span', { class: 'rating-mark', 'aria-hidden': 'true' }, r.mark), r.label));
      });
      var clear = h('button', { type: 'button', class: 'btn btn-small rating-clear no-print' }, 'Clear', h('span', { class: 'visually-hidden' }, ' rating for ' + e.code));
      clear.addEventListener('click', function () { RS.store.setChecklist(key, null); update(); });

      var practice = h('p', { class: 'checklist-practice small' });
      var warning = h('p', { class: 'checklist-warning small', hidden: true });

      li.appendChild(h('div', { class: 'checklist-item-main' },
        h('span', { class: 'spec-code' }, e.code),
        h('p', { class: 'checklist-text' }, e.text)));
      li.appendChild(h('div', { class: 'checklist-item-side' },
        h('span', { class: 'rating-printed', 'aria-hidden': 'true' }),
        fieldset, clear));
      li.appendChild(practice);
      li.appendChild(warning);

      var row = { el: li, rating: 'unrated', stats: stats };

      function update() {
        var rating = ratingOf(RS.store.state, unit, e.code);
        row.rating = rating;
        li.className = 'checklist-item is-' + rating;
        Array.prototype.forEach.call(fieldset.querySelectorAll('input'), function (i) { i.checked = i.value === rating; });
        clear.hidden = rating === 'unrated';
        var r = RATINGS.filter(function (x) { return x.value === rating; })[0];
        li.querySelector('.rating-printed').textContent = r ? r.mark + ' ' + r.label : 'Not rated';
        warning.hidden = !needsCheck(rating, stats);
        warning.textContent = warning.hidden ? '' : 'You rated this Confident, but you have mastered ' + stats.mastered + ' of the ' + stats.tried + ' practice items you have tried. Worth another look.';
        refreshCounts();
      }
      row.update = update;

      if (!stats) practice.appendChild(h('span', { class: 'muted' }, 'No practice items on this site for this topic yet.'));
      else if (!stats.total) practice.appendChild(h('span', { class: 'muted' }, 'No practice items tagged with this point yet.'));
      else {
        practice.appendChild(h('span', null, 'Practice: ' + stats.mastered + ' of ' + stats.total + ' items mastered' + (stats.tried ? ' (' + stats.tried + ' tried)' : ' (none tried yet)') + '. '));
        practice.appendChild(h('a', { class: 'no-print', href: '#/topic/' + revision.id + '?spec=' + e.code }, 'Practise ' + e.code));
      }
      return row;
    }

    function matches(row) {
      if (filter === 'all') return true;
      if (filter === 'check') return needsCheck(row.rating, row.stats);
      return row.rating === filter;
    }

    function applyFilter() {
      var anyShown = false;
      sections.forEach(function (s) {
        var shown = 0;
        s.rows.forEach(function (r) { var ok = matches(r); r.el.hidden = !ok; if (ok) shown++; });
        s.el.hidden = !shown;
        if (shown) anyShown = true;
      });
      noMatch.hidden = anyShown;
      var url = '#/checklist?unit=' + unit + (filter !== 'all' ? '&show=' + filter : '');
      if (location.hash !== url && root.history && root.history.replaceState) root.history.replaceState(null, '', url);
    }

    /** "Past paper questions: 62% (secure) on 5 questions you marked in the exam bank", with a meter. */
    function pastPaperLine(topicNumber, compact) {
      var pp = RS.progress.pastPaperScore(unit, topicNumber);
      var href = RS.utils.examBankUrl(unit, topicNumber);
      if (!pp) {
        if (compact || !href) return null;
        return h('p', { class: 'past-paper small muted' }, 'Past paper score: none yet. Record your marks under questions in the ',
          h('a', { href: href + '&mine=todo', target: '_blank', rel: 'noopener' }, 'exam bank', h('span', { class: 'visually-hidden' }, ' (opens in a new tab)')), ' to see it here.');
      }
      var band = RS.progress.scoreBand(pp.percent);
      return h('p', { class: 'past-paper small' },
        h('span', { class: 'pp-meter', 'aria-hidden': 'true' }, h('span', { class: 'pp-fill pp-' + band.toLowerCase().replace(' ', '-'), style: 'width:' + pp.percent + '%' })),
        h('strong', null, 'Past paper score: ' + pp.percent + '% (' + band.toLowerCase() + ')'),
        ' – ' + pp.score + ' of ' + pp.outOf + ' marks on ' + pp.questions + ' question' + (pp.questions === 1 ? '' : 's') + ' you marked' +
        (pp.questions < 3 ? '. Mark a few more for a fairer picture.' : '.'));
    }

    function specId(code) { return 'spec-' + unit + '-' + code.replace(/\./g, '-'); }

    /** Scroll to a specification point in the list below, showing it if the filter hides it. */
    function goToSpec(code) {
      var el = document.getElementById(specId(code));
      if (!el) return;
      if (el.hidden || el.closest('[hidden]')) { filter = 'all'; select.value = 'all'; applyFilter(); }
      el.scrollIntoView({ block: 'center' });
      el.focus({ preventScroll: true });
    }

    function renderFirst() {
      var rows = RS.progress.reviseFirst(RS.store.state, unit);
      var rated = rows.some(function (r) { return r.red + r.amber + r.green + r.doubt > 0; });
      var papers = rows.length ? rows[0].totalPapers : 0;
      var top = rows.filter(function (r) { return r.priority > 0; });
      var shown = showAllFirst ? rows : top.slice(0, 5);
      firstSection.innerHTML = '';
      firstSection.appendChild(h('h2', { id: 'revise-first-heading' }, 'Revise these first'));
      firstSection.appendChild(h('p', { class: 'small' }, rated ?
        'Topics in order of how much they have been worth in the ' + papers + ' past papers, weighted by your ratings below and by the marks you have recorded on past paper questions in the exam bank. A topic moves down as you rate its points Confident and score well on its past paper questions.' :
        'You haven’t rated anything in Unit ' + unit + ' yet, so this is in order of how much each topic has been worth in the ' + papers + ' past papers. Rate the points below to make it your own.'));
      if (!shown.length) {
        firstSection.appendChild(h('p', { class: 'revise-first-done' }, 'You have rated every examined topic in this unit Confident. Keep practising to check, and look at the full list below.'));
      }
      var ol = h('ol', { class: 'revise-first-list' });
      shown.forEach(function (r) {
        var t = RS.course.topic(unit, r.topic);
        var revision = RS.course.revisionFor(t);
        var parts = [];
        if (r.red) parts.push(r.red + ' not confident');
        if (r.amber) parts.push(r.amber + ' getting there');
        if (r.doubt) parts.push(r.doubt + ' confident but practice is low');
        if (r.green) parts.push(r.green + ' confident');
        if (r.unrated) parts.push(r.unrated + ' not rated');
        var todo = r.todo.slice(0, 6);
        ol.appendChild(h('li', { class: 'revise-first-item', dataset: { topic: String(r.topic) } },
          h('div', { class: 'revise-first-main' },
            h('h3', null, 'Topic ' + r.topic + ': ' + r.title),
            h('p', { class: 'small revise-first-weight' }, r.papers ?
              'On ' + r.papers + ' of ' + r.totalPapers + ' papers, ' + r.avgMarks + ' marks a paper on average' + (r.lastYear ? ' (last in ' + r.lastYear + ')' : '') + '.' :
              'Not in any past paper so far.'),
            h('p', { class: 'small muted' }, 'Your ratings: ' + parts.join(', ') + '.'),
            pastPaperLine(r.topic, true),
            todo.length ? h('p', { class: 'small revise-first-todo' }, 'Start with: ', todo.map(function (x, i) {
              var label = x.rating === 'red' ? 'not confident' : x.rating === 'amber' ? 'getting there' : 'check your practice';
              return [i ? ', ' : '', h('a', { href: '#' + specId(x.code), class: 'todo-' + x.rating, title: x.text, onclick: function (ev) { ev.preventDefault(); goToSpec(x.code); } },
                x.code, h('span', { class: 'visually-hidden' }, ' (' + label + ')'))];
            }), r.todo.length > todo.length ? ' and ' + (r.todo.length - todo.length) + ' more' : '') : null),
          h('div', { class: 'revise-first-links no-print' },
            revision ? h('a', { class: 'btn btn-small', href: '#/topic/' + revision.id }, 'Revise') : null,
            RS.ui.examBankLink(unit, r.topic, 'btn btn-small'))));
      });
      firstSection.appendChild(ol);
      if (rows.length > top.slice(0, 5).length) {
        firstSection.appendChild(h('button', { type: 'button', class: 'btn btn-small no-print', 'aria-expanded': String(showAllFirst),
          onclick: function () { showAllFirst = !showAllFirst; renderFirst(); } },
        showAllFirst ? 'Show the top ' + Math.min(5, top.length) + ' only' : 'Show all ' + rows.length + ' topics in order'));
      }
      firstSection.appendChild(h('p', { class: 'muted small' },
        'Past papers are a guide, not a prediction: any part of the specification can be examined. Marks for a question tagged with two topics count for both. Figures come from the ',
        h('a', { href: RS.utils.EXAM_BANK_URL + '?unit=' + unit + '&view=analysis', target: '_blank', rel: 'noopener' }, 'exam bank’s topic analysis', h('span', { class: 'visually-hidden' }, ' (opens in a new tab)')), '.'));
    }

    var ready = false;
    function refreshCounts() {
      if (!ready) return;
      renderFirst();
      var all = { red: 0, amber: 0, green: 0, unrated: 0, total: 0 };
      sections.forEach(function (s) {
        var c = { red: 0, amber: 0, green: 0, unrated: 0 };
        s.rows.forEach(function (r) { c[r.rating]++; all[r.rating]++; all.total++; });
        s.counts.textContent = s.rows.length + ' points: ' + c.green + ' confident, ' + c.amber + ' getting there, ' + c.red + ' not confident, ' + c.unrated + ' not rated';
      });
      summary.innerHTML = '';
      summary.appendChild(h('div', { class: 'checklist-bar', 'aria-hidden': 'true' },
        ['green', 'amber', 'red', 'unrated'].map(function (k) {
          return all[k] ? h('span', { class: 'seg seg-' + k, style: 'flex-grow:' + all[k] }) : null;
        })));
      summary.appendChild(h('ul', { class: 'checklist-counts' },
        RATINGS.slice().reverse().map(function (r) {
          return h('li', { class: 'count-' + r.value }, h('span', { class: 'rating-mark', 'aria-hidden': 'true' }, r.mark), h('strong', null, String(all[r.value])), ' ' + r.label.toLowerCase());
        }),
        h('li', { class: 'count-unrated' }, h('strong', null, String(all.unrated)), ' not rated yet'),
        h('li', { class: 'count-total muted' }, 'of ' + all.total + ' specification points in Unit ' + unit)));
    }

    ready = true;
    sections.forEach(function (s) { s.rows.forEach(function (r) { r.update(); }); });
    refreshCounts();
    applyFilter();
  }

  RS.views = RS.views || {};
  RS.views.checklist = { render: render, checklistUnits: checklistUnits };
})(typeof window !== 'undefined' ? window : globalThis);
