/* Revision dashboard: performance per unit (by topic and skill), history, and progress export/import. */
(function (root) {
  'use strict';
  var RS = (root.RS = root.RS || {});
  var h = RS.utils.h;
  var ui = RS.ui;

  function stat(label, value, detail) {
    return h('div', { class: 'card stat' }, h('p', { class: 'stat-value' }, value), h('p', { class: 'stat-label' }, label), detail ? h('p', { class: 'stat-detail' }, detail) : null);
  }

  /** The unit to show: the one in the URL if the student studies it, otherwise their first unit. */
  function pickUnit(query, units) {
    var asked = Number(query && query.unit);
    return units.indexOf(asked) !== -1 ? asked : units[0];
  }

  function unitName(n) {
    var u = RS.course.unit(n);
    return 'Unit ' + n + (u ? ': ' + u.title + ' (' + u.level + ')' : '');
  }

  /** Checkboxes for the units the student is sitting; progress is only shown for these. */
  function unitChooser(state) {
    var all = RS.progress.revisionUnits();
    var mine = RS.progress.myUnits(state);
    var boxes = [];
    var fs = h('fieldset', { class: 'unit-chooser' }, h('legend', null, 'Units I’m studying'));
    all.forEach(function (n) {
      var id = 'my-unit-' + n;
      var cb = h('input', { type: 'checkbox', id: id, value: String(n), checked: mine.indexOf(n) !== -1 });
      cb.addEventListener('change', function () {
        var picked = boxes.filter(function (b) { return b.checked; }).map(function (b) { return Number(b.value); });
        if (!picked.length) { cb.checked = true; return; } // at least one unit
        RS.store.setUnits(picked.length === all.length ? [] : picked);
        RS.app.refresh();
      });
      boxes.push(cb);
      fs.appendChild(h('div', { class: 'check' }, cb, h('label', { for: id }, unitName(n))));
    });
    return h('section', { class: 'card' }, fs,
      h('p', { class: 'muted small' }, 'Progress is worked out separately for each unit. Untick a unit you are not sitting to hide it here, on the home page and in quizzes.'));
  }

  function render(app, params) {
    var state = RS.store.state;
    var units = RS.progress.myUnits(state);

    app.appendChild(h('h1', null, 'Revision dashboard'));
    app.appendChild(h('p', { class: 'lead' }, 'Your performance on this device, unit by unit. Use it to decide what to revise next.'));
    if (RS.progress.revisionUnits().length > 1) app.appendChild(unitChooser(state));
    if (!units.length) return;

    var unit = pickUnit(params && params.query, units);
    if (units.length > 1) {
      var tabs = h('nav', { class: 'tabs unit-tabs', 'aria-label': 'Units' });
      units.forEach(function (n) {
        tabs.appendChild(h('a', { href: '#/dashboard?unit=' + n, class: 'tab' + (n === unit ? ' is-active' : ''), 'aria-current': n === unit ? 'page' : null }, 'Unit ' + n));
      });
      app.appendChild(tabs);
    }
    app.appendChild(h('h2', { class: 'section-title', id: 'unit-heading' }, unitName(unit)));

    var o = RS.progress.overall(state, unit);
    app.appendChild(h('div', { class: 'stat-grid' },
      stat('Unit ' + unit + ' mastery', o.mastery + '%', o.masteredItems + ' of ' + o.totalItems + ' items'),
      stat('Question accuracy', o.accuracy === null ? '—' : o.accuracy + '%', o.correct + ' correct from ' + RS.utils.plural(o.attempts, 'attempt')),
      stat('Flashcards known', o.known + ' / ' + o.flashcards),
      stat('Exam-style marks', o.examMarks ? o.examScore + ' / ' + o.examMarks : '—', 'self-assessed'),
      stat('Quizzes completed', String(o.quizzes))));

    // Focus suggestions
    var sugg = RS.progress.suggestions(state, 3, unit);
    if (sugg.length) {
      app.appendChild(h('section', { class: 'card' },
        h('h2', null, 'Suggested next steps'),
        h('ul', { class: 'suggestions' }, sugg.map(function (s) {
          var t = RS.content.topic(s.id);
          return h('li', null, ui.topicIcon(t), h('div', null, h('a', { href: '#/topic/' + t.id }, t.title), h('p', { class: 'muted small' }, s.reason)));
        }))));
    }

    // Revise these first: exam weight combined with the student's checklist ratings.
    var first = RS.progress.reviseFirst(state, unit).filter(function (r) { return r.priority > 0; }).slice(0, 3);
    if (first.length) {
      var rated = RS.progress.checklistSummary(state, unit);
      app.appendChild(h('section', { class: 'card', id: 'dash-revise-first' },
        h('h2', null, 'Revise these first'),
        h('p', { class: 'muted small' }, rated.total - rated.unrated ?
          'Based on how much each topic has been worth in past papers and your ratings in the revision checklist.' :
          'Based on how much each topic has been worth in past papers. Rate yourself in the revision checklist to make this your own.'),
        h('ol', { class: 'dash-first' }, first.map(function (r) {
          return h('li', null, h('strong', null, 'Topic ' + r.topic + ': ' + r.title), ' – ',
            h('span', { class: 'muted' }, r.papers + ' of ' + r.totalPapers + ' papers, ' + r.avgMarks + ' marks a paper on average' +
              (r.pastPapers ? '; your past paper score ' + r.pastPapers.percent + '%' : '')));
        })),
        h('a', { class: 'btn btn-small', href: '#/checklist?unit=' + unit + '#revise-first' }, 'Open the revision checklist')));
    }

    // Per-topic table
    var table = h('table', { class: 'data-table dash-table' },
      h('caption', null, 'Unit ' + unit + ' performance by topic'),
      h('thead', null, h('tr', null,
        h('th', { scope: 'col' }, 'Topic'), h('th', { scope: 'col' }, 'Mastery'), h('th', { scope: 'col' }, 'Question accuracy'),
        h('th', { scope: 'col' }, 'Questions tried'), h('th', { scope: 'col' }, 'Flashcards known'), h('th', { scope: 'col' }, 'Exam-style marks'),
        h('th', { scope: 'col' }, 'Traces complete'), h('th', { scope: 'col' }, 'Last activity'))));
    var tb = h('tbody');
    RS.progress.allTopicStats(state, unit).forEach(function (s) {
      var t = RS.content.topic(s.id);
      var acc = s.accuracy === null ? h('span', { class: 'muted' }, '—') :
        h('span', { class: 'acc acc-' + (s.accuracy >= 70 ? 'good' : s.accuracy >= 40 ? 'mid' : 'low') }, s.accuracy + '%');
      tb.appendChild(h('tr', null,
        h('th', { scope: 'row' }, h('a', { href: '#/topic/' + t.id }, 'Topic ' + t.topic + ': ' + t.title)),
        h('td', { 'data-label': 'Mastery' }, h('div', { class: 'cell-bar' }, ui.progressBar(s.mastery, t.title + ' mastery'), h('span', null, s.mastery + '%'))),
        h('td', { 'data-label': 'Question accuracy' }, acc),
        h('td', { 'data-label': 'Questions tried' }, s.attempted + ' / ' + s.questions),
        h('td', { 'data-label': 'Flashcards known' }, s.known + ' / ' + s.flashcards),
        h('td', { 'data-label': 'Exam-style marks' }, s.examMarks ? s.examScore + ' / ' + s.examMarks : '—'),
        h('td', { 'data-label': 'Traces complete' }, s.traces ? s.tracesComplete + ' / ' + s.traces : 'n/a'),
        h('td', { 'data-label': 'Last activity' }, s.lastActivity ? RS.utils.formatDate(s.lastActivity) : '—')));
    });
    table.appendChild(tb);
    app.appendChild(h('div', { class: 'card table-scroll' }, table));

    // Skill-type breakdown
    var sk = RS.progress.skillStats(state, unit);
    app.appendChild(h('section', { class: 'card' },
      h('h2', null, 'Accuracy by skill'),
      h('p', { class: 'muted small' }, 'Recall questions test what you know; application questions ask you to use it in a new situation; exam-technique questions focus on how to answer well.'),
      h('div', { class: 'skill-bars' }, Object.keys(sk).map(function (k) {
        var v = sk[k];
        return h('div', { class: 'skill-row' },
          h('span', { class: 'skill-name' }, RS.content.SKILLS[k].label),
          ui.progressBar(v.accuracy || 0, RS.content.SKILLS[k].label + ' accuracy'),
          h('span', { class: 'skill-value' }, v.accuracy === null ? 'not tried' : v.accuracy + '% (' + v.attempts + ')'));
      }))));

    // Quiz history
    var hist = RS.progress.quizzesFor(state, unit).slice(0, 10);
    var histSec = h('section', { class: 'card' }, h('h2', null, 'Recent quizzes with Unit ' + unit + ' topics'));
    if (!hist.length) histSec.appendChild(h('p', { class: 'muted' }, 'No quizzes completed yet. ', h('a', { href: '#/quiz' }, 'Start one now'), '.'));
    else {
      histSec.appendChild(h('ul', { class: 'history' }, hist.map(function (r) {
        var unitIds = RS.progress.topicsIn(unit).map(function (t) { return t.id; });
        var names = unitIds.every(function (id) { return r.topics.indexOf(id) !== -1; }) && r.topics.length === unitIds.length ? 'All Unit ' + unit + ' topics' :
          r.topics.map(function (id) { var t = RS.content.topic(id); return t ? t.title + (t.unit !== unit ? ' (Unit ' + t.unit + ')' : '') : id; }).join(', ');
        return h('li', null,
          h('span', { class: 'history-score' }, r.correct + '/' + r.total),
          h('span', null, names || 'Selected questions'),
          h('span', { class: 'muted small' }, RS.utils.formatDate(r.ts) + (r.unanswered ? ' · ' + r.unanswered + ' unanswered' : '')));
      })));
    }
    app.appendChild(histSec);

    app.appendChild(h('p', { class: 'muted small' }, 'How mastery is calculated: an item counts as mastered when your latest answer to a question was correct, you marked a flashcard as known, you self-assessed an exam-style answer at half marks or more, or you completed a trace table with every cell correct.'));

    // Send progress to the teacher (handed in as a file through a Microsoft Teams assignment).
    var who = state.student || { name: '', group: '' };
    var nameIn = h('input', { type: 'text', id: 'send-name', class: 'text-input', autocomplete: 'name', maxlength: '60', value: who.name });
    var groupIn = h('input', { type: 'text', id: 'send-group', class: 'text-input', maxlength: '30', value: who.group, placeholder: 'e.g. 13A' });
    var sendMsg = h('p', { class: 'mark-result', role: 'status' });
    function sendProgress() {
      var name = RS.store.cleanText(nameIn.value, 60);
      if (!name) { sendMsg.textContent = 'Type your name first, so your teacher knows whose file it is.'; nameIn.focus(); return; }
      RS.store.setStudent(name, groupIn.value);
      var data = RS.classData.buildExport(RS.store.state, RS.store.examBankMarks());
      var blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
      var a = h('a', { href: URL.createObjectURL(blob), download: RS.classData.fileName(RS.store.state.student) });
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 0);
      sendMsg.textContent = 'Downloaded ' + a.download + '. Now attach it to your teacher’s assignment in Microsoft Teams and hand in.';
    }
    app.appendChild(h('section', { class: 'card', id: 'send-teacher' },
      h('h2', null, 'Send my progress to my teacher'),
      h('p', null, 'This downloads a file with your checklist ratings, your past paper marks from the exam bank and your practice results on this site, for all units. It does not include your quiz history or written answers. Attach it to your teacher’s assignment in Microsoft Teams.'),
      h('div', { class: 'send-fields' },
        h('div', null, h('label', { for: 'send-name' }, 'Your name'), nameIn),
        h('div', null, h('label', { for: 'send-group' }, 'Class (optional)'), groupIn)),
      h('div', { class: 'question-actions' }, h('button', { type: 'button', class: 'btn btn-primary', onclick: sendProgress }, 'Download file for my teacher')),
      sendMsg));

    // Data management
    var msg = h('p', { class: 'mark-result', role: 'status' });
    var fileInput = h('input', { type: 'file', accept: 'application/json,.json', id: 'import-file', class: 'visually-hidden', tabindex: '-1', 'aria-hidden': 'true' });
    fileInput.addEventListener('change', function () {
      var f = fileInput.files && fileInput.files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function () {
        var res = RS.store.importData(String(reader.result));
        if (res.ok) RS.app.refresh(); else msg.textContent = res.message;
      };
      reader.readAsText(f);
    });
    var confirmReset = h('div', { class: 'confirm', hidden: true },
      h('p', null, 'This permanently deletes all progress saved on this device. Export a copy first if you might want it back.'),
      h('div', { class: 'question-actions' },
        h('button', { type: 'button', class: 'btn btn-danger', onclick: function () { RS.store.reset(); RS.app.refresh(); } }, 'Yes, delete my progress'),
        h('button', { type: 'button', class: 'btn', onclick: function () { confirmReset.hidden = true; } }, 'Cancel')));

    app.appendChild(h('section', { class: 'card' },
      h('h2', null, 'Your data'),
      h('p', null, RS.store.persistent ?
        'Progress is stored in this browser on this device only. It does not sync between devices or browsers, and clearing your browsing data will remove it. To move progress to another device, export it here and import the file there.' :
        'Your browser is blocking local storage, so progress will be lost when you close this page.'),
      h('div', { class: 'question-actions' },
        h('button', { type: 'button', class: 'btn', onclick: exportProgress }, 'Export progress'),
        h('button', { type: 'button', class: 'btn', onclick: function () { fileInput.click(); } }, 'Import progress'),
        fileInput,
        h('button', { type: 'button', class: 'btn btn-danger', onclick: function () { confirmReset.hidden = false; } }, 'Reset progress')),
      confirmReset,
      msg));

    function exportProgress() {
      var blob = new Blob([RS.store.exportData()], { type: 'application/json' });
      var a = h('a', { href: URL.createObjectURL(blob), download: 'cs-revision-progress-' + new Date().toISOString().slice(0, 10) + '.json' });
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 0);
      msg.textContent = 'Progress exported.';
    }
  }

  RS.views = RS.views || {};
  RS.views.dashboard = { render: render };
})(typeof window !== 'undefined' ? window : globalThis);
