/* Made-up students' progress files for testing the class view (not real pupils). */
'use strict';
const { loadSite } = require('./load-site');

/** Returns [{ name, text }] progress files, deterministic. */
function classFiles() {
  const people = [
    ['Alex Test', '13A', 0.9, 'green'], ['Bea Sample', '13A', 0.3, 'green'], ['Cai Example', '13A', 0.55, 'amber'],
    ['Dani Demo', '13B', 0.2, 'red'], ['Efa Mock', '13B', 0.75, 'amber'], ['Finn Trial', '13B', 0.45, 'red']
  ];
  const { RS } = loadSite();
  const files = [];
  people.forEach(([name, group, skill, mood], i) => {
    const rnd = RS.utils.seededRandom(i + 7);
    const checklist = {};
    RS.course.unit(1).topics.forEach((t) => t.spec.forEach((e) => {
      const r = rnd();
      if (r < 0.25) return; // not rated
      checklist['1:' + e.code] = { rating: r < 0.5 ? mood : ['red', 'amber', 'green'][Math.floor(rnd() * 3)], ts: 1 };
    }));
    const marks = {};
    const w = RS.examWeights.units[1];
    let q = 0;
    Object.keys(w.topics).forEach((n) => {
      for (let k = 0; k < 3; k++) {
        if (rnd() < 0.35) continue;
        const outOf = 4 + Math.floor(rnd() * 6);
        const score = Math.max(0, Math.min(outOf, Math.round(outOf * (skill + (rnd() - 0.5) * 0.4))));
        marks[`1:${2016 + (q % 4)}-Q${++q}`] = { score, outOf, topics: [Number(n)], year: 2016, ts: 1, attempts: 1 };
      }
    });
    const state = RS.store.sanitise({ checklist, student: { name, group } });
    const data = RS.classData.buildExport(state, marks, new Date(Date.UTC(2026, 11, 1 + i)));
    files.push({ name: RS.classData.fileName(state.student), text: JSON.stringify(data) });
  });
  return files;
}

module.exports = { classFiles };
