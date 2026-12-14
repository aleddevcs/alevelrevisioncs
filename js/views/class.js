/*
 * Class view for teachers (#/class): load the progress files students handed in through a
 * Microsoft Teams assignment and see the whole class at once. Files are read in this browser only;
 * nothing is uploaded or saved, and the data is gone when the page is reloaded.
 */
(function (root) {
  'use strict';
  var RS = (root.RS = root.RS || {});
  var h = RS.utils.h;

  var loaded = [];      // every valid file read so far (merged per student when shown)
  var problems = [];    // messages about files that could not be read
  var opts = { metric: 'papers', showAll: false, student: null };

  function band(p) { return RS.progress.scoreBand(p).toLowerCase().replace(' ', '-'); }

  function readFiles(files, done) {
    var jobs = Array.prototype.map.call(files, function (f) {
      if (/\.zip$/i.test(f.name)) {
        return f.arrayBuffer().then(RS.zip.readJsonFiles).then(function (list) {
          if (!list.length) problems.push(f.name + ' has no progress files in it.');
          return list;
        }, function (err) { problems.push(f.name + ': ' + err.message); return []; });
      }
      if (!/\.json$/i.test(f.name)) { problems.push(f.name + ' was skipped (choose .json or .zip files).'); return Promise.resolve([]); }
      if (f.size > 5 * 1024 * 1024) { problems.push(f.name + ' is too large to be a progress file.'); return Promise.resolve([]); }
      return f.text().then(function (text) { return [{ name: f.name, text: text }]; });
    });
    Promise.all(jobs).then(function (lists) {
      lists.forEach(function (list) {
        list.forEach(function (item) {
          if (item.error) { problems.push(item.name + ': ' + item.error); return; }
          var res = RS.classData.parse(item.text, item.name);
          if (res.ok) loaded.push(res.student); else problems.push(res.message);
        });
      });
      done();
    });
  }

  function render(app, params) {
    var units = RS.views.checklist.checklistUnits();
    var asked = Number(params.query && params.query.unit);
    var unit = units.indexOf(asked) !== -1 ? asked : units[0];
    var students = RS.classData.merge(loaded);

    app.appendChild(h('h1', null, 'Class view'));
    app.appendChild(h('p', { class: 'lead' }, 'For teachers: see your class’s checklist ratings and past paper scores together, topic by topic.'));
    app.appendChild(h('div', { class: 'card class-privacy' },
      h('p', null, h('strong', null, 'Private by design. '), 'The files you choose are read in this browser only. Nothing is uploaded or saved, and the class data disappears when you close or reload this page. Students’ files contain their names, so keep them in your school’s Teams and OneDrive as you would other student work.')));

    // How to collect the files.
    app.appendChild(h('details', { class: 'card class-howto', open: students.length ? null : true },
      h('summary', null, 'How to collect the files in Microsoft Teams'),
      h('ol', null,
        h('li', null, 'In your class team, create an assignment, for example “Revision progress”. In the instructions, ask students to open this site’s ', h('strong', null, 'Dashboard'), ', use ', h('strong', null, 'Send my progress to my teacher'), ', and attach the downloaded file before handing in.'),
        h('li', null, 'When students have handed in, download their files. In the class team’s ', h('strong', null, 'Files'), ', choose ', h('strong', null, 'Open in SharePoint'), ', go to the ', h('strong', null, 'Student Work'), ' folder for the assignment, select it and choose ', h('strong', null, 'Download'), '. You get one zip file. (You can also download students’ files one at a time.)'),
        h('li', null, 'Drop the zip file, or the separate .json files, below. Repeat every few weeks with a new assignment to see progress.'))));

    // File picker and drop zone.
    var input = h('input', { type: 'file', id: 'class-files', multiple: true, accept: '.json,.zip,application/json,application/zip', class: 'visually-hidden' });
    var status = h('div', { class: 'class-status', role: 'status', 'aria-live': 'polite' });
    function after() { RS.app.refresh(); }
    input.addEventListener('change', function () { status.textContent = 'Reading files…'; readFiles(input.files, after); });
    var drop = h('div', { class: 'card class-drop' },
      h('p', null, h('strong', null, 'Drop students’ progress files here'), ' (.json files, or the zip from SharePoint)'),
      h('label', { for: 'class-files', class: 'btn btn-primary' }, 'Choose files'), input,
      loaded.length ? h('button', { type: 'button', class: 'btn', onclick: function () { loaded = []; problems = []; opts.student = null; after(); } }, 'Clear all') : null,
      status);
    ['dragenter', 'dragover'].forEach(function (ev) {
      drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add('is-over'); });
    });
    ['dragleave', 'drop'].forEach(function (ev) {
      drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove('is-over'); });
    });
    drop.addEventListener('drop', function (e) {
      if (e.dataTransfer && e.dataTransfer.files.length) { status.textContent = 'Reading files…'; readFiles(e.dataTransfer.files, after); }
    });
    app.appendChild(drop);

    if (loaded.length) {
      status.appendChild(h('p', null, students.length + ' student' + (students.length === 1 ? '' : 's') + ' loaded' +
        (loaded.length > students.length ? ' (' + (loaded.length - students.length) + ' duplicate or older file' + (loaded.length - students.length === 1 ? '' : 's') + ' from the same students ignored)' : '') + '.'));
    }
    if (problems.length) {
      status.appendChild(h('details', { class: 'class-problems' },
        h('summary', null, problems.length + ' file' + (problems.length === 1 ? '' : 's') + ' could not be read'),
        h('ul', null, problems.map(function (m) { return h('li', null, m); }))));
    }
    if (!students.length) return;

    var tabs = h('nav', { class: 'tabs unit-tabs', 'aria-label': 'Units' });
    units.forEach(function (n) {
      tabs.appendChild(h('a', { href: '#/class?unit=' + n, class: 'tab' + (n === unit ? ' is-active' : ''), 'aria-current': n === unit ? 'page' : null }, 'Unit ' + n));
    });
    app.appendChild(tabs);
    var cu = RS.course.unit(unit);
    app.appendChild(h('h2', { class: 'section-title', id: 'unit-heading' }, 'Unit ' + unit + ': ' + cu.title));

    var sum = RS.classData.unitSummary(students, unit);
    app.appendChild(teachFirst(sum, unit));
    app.appendChild(heatmap(sum, unit));
    if (opts.student) {
      var picked = sum.students.filter(function (p) { return key(p.student) === opts.student; })[0];
      if (picked) app.appendChild(studentPanel(picked, unit));
    }
    app.appendChild(gapsSection(sum));
  }

  function key(s) { return (s.name + '|' + s.group).toLowerCase(); }

  /** Topics ranked for the class: exam weight x the class's average need. */
  function teachFirst(sum, unit) {
    var list = opts.showAll ? sum.ranked : sum.ranked.slice(0, 5);
    var sec = h('section', { class: 'card class-first', id: 'class-first' },
      h('h2', null, 'Topics to teach first'),
      h('p', { class: 'small muted' }, 'Each topic’s exam weight (average marks a past paper) times how much your students still need it, from their checklist ratings and past paper scores. This is the class version of the students’ “Revise these first” list.'));
    var table = h('table', { class: 'data-table class-first-table' },
      h('thead', null, h('tr', null,
        h('th', { scope: 'col' }, '#'), h('th', { scope: 'col' }, 'Topic'), h('th', { scope: 'col' }, 'Marks a paper'),
        h('th', { scope: 'col' }, 'Class past paper score'), h('th', { scope: 'col' }, 'Students’ ratings'))));
    var tb = h('tbody');
    list.forEach(function (t, i) {
      var ratings = [t.red + ' not confident', t.amber + ' getting there', t.green + ' confident', t.unrated + ' not rated'].join(', ');
      tb.appendChild(h('tr', { dataset: { topic: String(t.topic) } },
        h('td', null, String(i + 1)),
        h('th', { scope: 'row' }, 'Topic ' + t.topic + ': ' + t.title),
        h('td', null, String(t.avgMarks)),
        h('td', null, t.percent === null ? h('span', { class: 'muted' }, 'No marks yet') :
          [h('span', { class: 'score-chip score-' + band(t.percent) }, t.percent + '%'), ' from ' + t.students + ' student' + (t.students === 1 ? '' : 's')]),
        h('td', { class: 'small' }, ratings)));
    });
    table.appendChild(tb);
    sec.appendChild(h('div', { class: 'table-scroll' }, table));
    sec.appendChild(h('button', { type: 'button', class: 'btn btn-small', onclick: function () { opts.showAll = !opts.showAll; RS.app.refresh(); } },
      opts.showAll ? 'Show the top 5' : 'Show all ' + sum.ranked.length + ' topics'));
    return sec;
  }

  /** Students down the side, topics across, one figure per cell (numbers always printed). */
  function heatmap(sum, unit) {
    var metric = opts.metric;
    var select = h('select', { id: 'class-metric' },
      h('option', { value: 'papers', selected: metric === 'papers' }, 'Past paper score (% of marks)'),
      h('option', { value: 'rating', selected: metric === 'rating' }, 'Self-rating (% of points rated Confident)'));
    select.addEventListener('change', function () { opts.metric = select.value; RS.app.refresh(); });
    var csv = h('button', { type: 'button', class: 'btn btn-small', onclick: function () {
      var blob = new Blob([RS.classData.toCsv(sum)], { type: 'text/csv' });
      var a = h('a', { href: URL.createObjectURL(blob), download: 'class-unit' + unit + '-past-paper-scores-' + new Date().toISOString().slice(0, 10) + '.csv' });
      document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 0);
    } }, 'Download as CSV (for Excel)');

    var table = h('table', { class: 'data-table class-heat' },
      h('caption', { class: 'visually-hidden' }, (metric === 'papers' ? 'Past paper score' : 'Self-rating') + ' for each student and topic in Unit ' + unit),
      h('thead', null, h('tr', null,
        h('th', { scope: 'col' }, 'Student'),
        sum.topics.map(function (t) { return h('th', { scope: 'col', class: 'heat-topic', title: t.title }, String(t.topic)); }),
        h('th', { scope: 'col' }, 'Questions marked'), h('th', { scope: 'col' }, 'Points rated'), h('th', { scope: 'col' }, 'File sent'))));
    var tb = h('tbody');
    sum.students.forEach(function (p) {
      var s = p.student;
      var k = key(s);
      tb.appendChild(h('tr', { class: opts.student === k ? 'is-picked' : null },
        h('th', { scope: 'row' }, h('button', { type: 'button', class: 'link-like', 'aria-expanded': String(opts.student === k), onclick: function () {
          opts.student = opts.student === k ? null : k; RS.app.refresh();
        } }, s.name), s.group ? h('span', { class: 'muted small' }, ' ' + s.group) : null),
        sum.topics.map(function (t) { return heatCell(p.byTopic[t.topic], metric, s.name, t); }),
        h('td', { class: p.marked < 5 ? 'low-cover' : null }, String(p.marked)),
        h('td', null, p.rated + ' / ' + p.points),
        h('td', { class: 'small' }, s.exported ? RS.utils.formatDate(s.exported) : '—')));
    });
    // Class row.
    tb.appendChild(h('tr', { class: 'class-total' },
      h('th', { scope: 'row' }, 'Whole class'),
      sum.topics.map(function (t) {
        if (metric === 'papers') return t.percent === null ? h('td', { class: 'heat-empty' }, '–') :
          h('td', { class: 'heat score-' + band(t.percent), title: t.title + ': ' + t.score + ' of ' + t.outOf + ' marks, ' + t.students + ' students' }, t.percent + '%');
        var rated = t.red + t.amber + t.green;
        var pc = rated ? RS.utils.percent(t.green, t.red + t.amber + t.green + t.unrated) : null;
        return pc === null ? h('td', { class: 'heat-empty' }, '–') : h('td', { class: 'heat score-' + band(pc) }, pc + '%');
      }),
      h('td', null), h('td', null), h('td', null)));
    table.appendChild(tb);

    return h('section', { class: 'card class-heat-card' },
      h('h2', null, 'Every student, every topic'),
      h('div', { class: 'class-controls' }, h('label', { for: 'class-metric' }, 'Show'), select, csv),
      h('p', { class: 'small muted' }, metric === 'papers' ?
        'Marks students recorded on past paper questions in the exam bank, as a percentage of the marks available on the questions they marked. Hover over a figure to see how many questions it is based on: treat figures from one or two questions with care. Click a name to see that student’s details.' :
        'The share of each topic’s specification points the student rated Confident in their checklist. Points they haven’t rated count as not confident. Click a name to see that student’s details.'),
      h('div', { class: 'heat-legend small', 'aria-hidden': 'true' }, 'Key: ',
        ['needs-work', 'developing', 'secure', 'strong'].map(function (b, i) {
          return h('span', { class: 'score-chip score-' + b }, ['Under 30%', '30–49%', '50–69%', '70%+'][i]);
        }), metric === 'papers' ? h('span', null, '* based on fewer than 3 questions.') : null,
        h('span', null, 'Columns are specification topic numbers (hover for the name).')),
      h('div', { class: 'table-scroll' }, table));
  }

  function heatCell(r, metric, name, t) {
    if (!r) return h('td', { class: 'heat-empty' }, '–');
    if (metric === 'papers') {
      if (!r.pastPapers) return h('td', { class: 'heat-empty', title: name + ', ' + t.title + ': no past paper questions marked' }, '–');
      var pp = r.pastPapers;
      return h('td', { class: 'heat score-' + band(pp.percent) + (pp.questions < 3 ? ' is-thin' : ''),
        title: name + ', ' + t.title + ': ' + pp.score + ' of ' + pp.outOf + ' marks on ' + pp.questions + ' question' + (pp.questions === 1 ? '' : 's') },
      pp.percent + '%', pp.questions < 3 ? h('span', { class: 'thin-mark', 'aria-label': ' (based on ' + pp.questions + ')' }, '*') : null);
    }
    var rated = r.points - r.unrated;
    if (!rated) return h('td', { class: 'heat-empty', title: name + ', ' + t.title + ': not rated' }, '–');
    var pc = RS.utils.percent(r.green, r.points);
    return h('td', { class: 'heat score-' + band(pc),
      title: name + ', ' + t.title + ': ' + r.green + ' confident, ' + (r.amber + r.doubt) + ' getting there, ' + r.red + ' not confident, ' + r.unrated + ' not rated' }, pc + '%');
  }

  function studentPanel(p, unit) {
    var s = p.student;
    var rows = Object.keys(p.byTopic).map(function (n) { return p.byTopic[n]; })
      .sort(function (a, b) { return b.priority - a.priority || a.topic - b.topic; });
    return h('section', { class: 'card class-student', id: 'class-student' },
      h('h2', null, s.name + (s.group ? ' (' + s.group + ')' : '')),
      h('p', { class: 'small muted' }, 'File sent ' + (s.exported ? RS.utils.formatDate(s.exported) : 'on an unknown date') + ' · ' + p.marked + ' past paper questions marked · ' + p.rated + ' of ' + p.points + ' checklist points rated.'),
      h('h3', null, 'Their “Revise these first” list for Unit ' + unit),
      h('ol', { class: 'class-student-list' }, rows.slice(0, 5).map(function (r) {
        return h('li', null, h('strong', null, 'Topic ' + r.topic + ': ' + r.title), h('br'),
          h('span', { class: 'small' }, (r.pastPapers ? 'Past paper score ' + r.pastPapers.percent + '% on ' + r.pastPapers.questions + ' question' + (r.pastPapers.questions === 1 ? '' : 's') + '. ' : 'No past paper marks. ') +
            'Ratings: ' + r.red + ' not confident, ' + (r.amber + r.doubt) + ' getting there, ' + r.green + ' confident, ' + r.unrated + ' not rated.'),
          r.todo.length ? h('span', { class: 'small muted' }, ' Weakest points: ' + r.todo.slice(0, 5).map(function (x) { return x.code; }).join(', ') + '.') : null);
      })),
      h('button', { type: 'button', class: 'btn btn-small', onclick: function () { opts.student = null; RS.app.refresh(); } }, 'Close'));
  }

  function gapsSection(sum) {
    var sec = h('section', { class: 'card class-gaps' },
      h('h2', null, 'Confident, but dropping marks'),
      h('p', { class: 'small muted' }, 'Students who rated at least half of a topic’s points Confident but scored under 50% on two or more of its past paper questions. Worth a conversation.'));
    if (!sum.gaps.length) { sec.appendChild(h('p', null, 'None at the moment.')); return sec; }
    sec.appendChild(h('ul', { class: 'class-gap-list' }, sum.gaps.map(function (g) {
      return h('li', null, h('strong', null, g.name), g.group ? ' (' + g.group + ')' : '', ': Topic ' + g.topic + ' ' + g.title + ' – rated ' + g.confident + ' of ' + g.points + ' points Confident, scored ' + g.percent + '% on ' + g.questions + ' questions.');
    })));
    return sec;
  }

  RS.views = RS.views || {};
  RS.views.class = { render: render, _reset: function () { loaded = []; problems = []; opts = { metric: 'papers', showAll: false, student: null }; } };
})(typeof window !== 'undefined' ? window : globalThis);
