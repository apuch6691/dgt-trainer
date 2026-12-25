const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

function openApp(storage = new Map(), browser = {}) {
  const app = {innerHTML:''};
  const storageWarning = {hidden:true};
  const elements = new Map();
  const answers = [0, 1, 2].map(n => ({
    dataset: {n}, classList: new Set()
  }));
  const chapters = Array.from({length: 16}, (_, lesson) => ({dataset: {lesson}}));
  const button = id => {
    if (!app.innerHTML.includes('id="' + id + '"')) return null;
    if (!elements.has(id)) elements.set(id, {append() {}});
    return elements.get(id);
  };
  const context = vm.createContext({
    window: browser,
    navigator: {}, URL, confirm: text=>browser.confirm ? browser.confirm(text) : true,
    document: {
      createElement: () => ({style:{}}),
      getElementById: id => id === 'app' ? app : id === 'storage-warning' ? storageWarning : button(id),
      querySelectorAll: selector => selector === '.answer' ? answers : chapters
    },
    localStorage: {
      getItem: key => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value)
    }
  });
  for (const name of ['core-questions.js','curriculum.js','intensive-lessons.js','intensive-questions.js','traffic-control-questions.js','road-safety-questions.js','incident-visibility-questions.js','fundamentals-questions.js','mobility-questions.js','document-questions.js','speed-questions.js','manoeuvre-questions.js','visuals.js','imported-questions.js','bank.js']) vm.runInContext(read(name),context);
  vm.runInContext(read('index.html').match(/<script>([\s\S]+?)<\/script>/)[1], context);
  return {app, answers, chapters, button, storageWarning, run: code => vm.runInContext(code, context)};
}

test('bank has unique permanent IDs, three distinct options and valid answers', () => {
  const {run, app} = openApp();
  const total = 350 + run('importedQuestions.length');
  assert.equal(run('Q.length'), total);
  assert.equal(run('new Set(Q.map(q => q.id)).size'), total);
  assert.equal(run('new Set(Q.map(q => q[0])).size'), total);
  assert.equal(run(`Q.every(q => q.id && q[0] && q[1] && q[6]
    && new Set(q.slice(2, 5)).size === 3 && q.slice(2, 5).every(Boolean)
    && Number.isInteger(q[5]) && q[5] >= 0 && q[5] < 3)`), true);
  assert.ok(app.innerHTML.includes(String(total) + ' вопрос'));
  assert.equal(run('Q.every(q => ["www.boe.es","boe.es","www.dgt.es","sede.dgt.gob.es","revista.dgt.es"].includes(new URL(editorialRecords[q.id].source).hostname) && L[editorialRecords[q.id].chapter] && editorialRecords[q.id].article && editorialRecords[q.id].reviewed)'),true);
  assert.equal(run('Object.keys(editorialRecords).length'),total);
  assert.equal(run('Object.keys(optionsRu).length'), total);
  assert.equal(run(`Q.every(q => optionsRu[q.id]?.length === 3 &&
    optionsRu[q.id].every(a => a.trim()) && new Set(optionsRu[q.id]).size === 3)`), true);
});

test('all registered figures belong to published questions, exist offline and have a visual review', () => {
  const {run} = openApp();
  const questions = JSON.parse(run('JSON.stringify(questionBank)'));
  const registered = JSON.parse(run('JSON.stringify(Object.keys(questionVisuals))'));
  assert.deepEqual(registered.sort(), questions.filter(q=>q.illustration).map(q=>q.id).sort());
  const audit = read('VISUAL_AUDIT.md');
  const cache = read('sw.js');
  const paths = new Set();
  for (const q of questions) {
    assert.ok(audit.includes('| `'+q.id+'` |'),q.id);
    if (!q.illustration) continue;
    const {src, alt, solution} = q.illustration;
    const svg = read(src);
    assert.ok(alt.trim() && q.artwork && cache.includes("'./"+src+"'"),q.id);
    assert.match(svg,/<svg\b/);
    assert.equal(svg.includes('id="solution"'),solution,q.id);
    paths.add(src);
  }
  for (const file of fs.readdirSync(path.join(__dirname,'..','figures'))) assert.ok(paths.has('figures/'+file),file);
});

test('opening the app preserves stored history even if this build cannot interpret it', () => {
  const storage = new Map([['errors-v06', '["future-id","concept-herd"]']]);
  const {run, answers} = openApp(storage);
  assert.equal(run('readErrors().join()'), 'concept-herd');
  assert.equal(storage.get('errors-v06'), '["future-id","concept-herd"]');
  run('start([Q[0]])');
  answers[0].onclick();
  assert.equal(run('readErrors().length'), 0);
  assert.ok(storage.get('errors-v06').includes('future-id'));
});

test('each developed chapter opens its quiz from the lesson screen', () => {
  const {app, button, chapters, run} = openApp();
  for (const [chapter, baseline] of [13,15,36,37,41,19,16,13,50,15,13,13,15,24,15,15].entries()) {
    const count = baseline + run('importedQuestions.filter(q => q.chapter === ' + chapter + ').length');
    button('lessons').onclick();
    chapters[chapter].onclick();
    assert.match(app.innerHTML, new RegExp('Тест по уроку · ' + count));
    button('chapter-quiz').onclick();
    assert.match(app.innerHTML, new RegExp('Вопрос 1 / ' + count));
    button('exit').onclick();
  }

});

test('old mistakes migrate and a new mistake survives reopening and clears after correction', () => {
  const storage = new Map([['errors-v05', '[0, 7, 999, 0]']]);
  const initial = openApp(storage);
  assert.deepEqual(JSON.parse(storage.get('errors-v06')), ['concept-herd', 'sign-stop']);
  initial.button('lessons').onclick();
  initial.chapters[7].onclick();
  initial.button('chapter-quiz').onclick();
  initial.answers[0].onclick();
  initial.button('next').onclick();
  assert.match(initial.app.innerHTML, /src="priority-crossing.svg"/);
  initial.answers[0].onclick();
  assert.equal(initial.button('diagram').src, 'priority-crossing.svg#solution');
  assert.ok(initial.run('readErrors()').includes('priority-crossing'));

  const reopened = openApp(storage);
  reopened.button('errors').onclick();
  reopened.answers[0].onclick();
  reopened.button('next').onclick();
  reopened.answers[1].onclick();
  reopened.button('next').onclick();
  reopened.answers[1].onclick();
  reopened.button('next').onclick();
  assert.equal(reopened.run('readErrors().length'), 0);
  assert.match(reopened.app.innerHTML, /3 \/ 3/);
});

test('study feedback reveals the answer and lets the learner retry just the missed question', () => {
  const {run, app, answers, button} = openApp();
  run('start(Q.slice(0, 2))');
  answers[2].onclick();
  assert.match(button('feedback').textContent, /Правильный ответ — Conductor/);
  button('next').onclick();
  answers[1].onclick();
  button('next').onclick();
  button('retry').onclick();
  assert.match(app.innerHTML, /Вопрос 1 \/ 1/);
  answers[0].onclick();
  button('next').onclick();
  assert.equal(button('retry'), null);
});

test('offline shell precaches and serves the curriculum after a network failure', async () => {
  const handlers = {};
  const cached = new Map();
  const cache = {
    async addAll(urls) { for (const url of urls) cached.set(url, new Response(url)); },
    async match(url) { return cached.get(url); }
  };
  vm.runInNewContext(read('sw.js'), {
    self: {
      location: {href: 'https://example.test/dgt-trainer/sw.js'},
      addEventListener: (name, handler) => { handlers[name] = handler; },
      skipWaiting: () => {}
    },
    URL, Response,
    caches: {open: async () => cache},
    fetch: async () => { throw new Error('offline'); }
  });
  let installed;
  handlers.install({waitUntil: promise => { installed = promise; }});
  await installed;
  const url = 'https://example.test/dgt-trainer/curriculum.js';
  let response;
  handlers.fetch({
    request: {url, method: 'GET', mode: 'no-cors'},
    respondWith: promise => { response = promise; }
  });
  assert.equal(await (await response).text(), url);
  handlers.fetch({
    request: {url: 'https://example.test/dgt-trainer/other.html', method: 'GET', mode: 'navigate'},
    respondWith: () => assert.fail('Unknown navigation must pass through')
  });
  const manifest = JSON.parse(read('manifest.json'));
  for (const icon of manifest.icons) {
    assert.ok(cached.has(new URL(icon.src, url).href));
    const bytes = fs.readFileSync(path.join(__dirname, '..', icon.src));
    assert.equal(icon.sizes, bytes.readUInt32BE(16) + 'x' + bytes.readUInt32BE(20));
  }
});

test('each published ID has exactly one accepted editorial record', () => {
  const {run} = openApp();
  const ids = JSON.parse(run('JSON.stringify(questionBank.map(q => q.id))')).sort();
  const rows = read('EDITORIAL_REVIEW.md').split(/\r?\n/);
  const accepted = rows.filter(line => line.endsWith('| Принят |'))
    .map(line => line.match(/^\| \x60([^\x60]+)\x60 \|/)[1]).sort();
  assert.deepEqual(accepted, ids);
});

test('training and mistake feedback show only the Russian explanation for every question', () => {
  const {run, answers, button} = openApp();
  const bank = run('questionBank');
  assert.ok(bank.some(q => q.explanationEs));
  assert.ok(bank.some(q => !q.explanationEs));
  for (const [i,q] of bank.entries()) {
    for (const correct of [true,false]) {
      run('start([Q[' + i + ']])');
      answers[correct ? q.answer : (q.answer+1)%3].onclick();
      const prefix = correct ? 'Верно. ' : 'Ошибка. Правильный ответ — ' + q.options[q.answer] + '. ';
      assert.equal(button('feedback').textContent, prefix + q.explanation, q.id);
    }
  }
});

test('leaving a linked question clears its ID after completion or exit and preserves the query', () => {
  for (const complete of [true,false]) {
    const {run,button,answers} = openApp();
    run(`window.location = new URL('https://example.org/dgt/?from=test#' + Q[0].id);
      globalThis.history = {replaceState(state,title,url) {
        window.location = new URL(url,window.location);
      }};
      openLocation();`);
    assert.equal(run('items.length'),1);
    if (complete) {
      answers[0].onclick();
      button('next').onclick();
      button('back').onclick();
    } else button('exit').onclick();
    assert.equal(run('window.location.href'),'https://example.org/dgt/?from=test');
    run('openLocation()');
    assert.ok(button('exam'));
  }
});

test('QA-001: a failed write warns immediately and existing saved values stay readable', () => {
  const storage = new Map([['mistake:concept-instructor','1']]);
  const h = openApp(storage);
  h.run('start([Q[0]])');
  storage.set = () => { const error = new Error('full'); error.name = 'QuotaExceededError'; throw error; };
  h.answers[2].onclick();
  assert.equal(h.storageWarning.hidden,false);
  assert.equal(h.run("getStored('mistake:' + Q[0].id)"),'1');
  assert.equal(h.run("getStored('mistake:concept-instructor')"),'1');
  h.button('next').onclick();
  assert.match(h.app.innerHTML,/Результат/);
  assert.equal(h.storageWarning.hidden,false);
  assert.equal(storage.has('result'),false);
  h.button('back').onclick();
  assert.equal(h.storageWarning.hidden,false);
});

test('QA-001: healthy storage persists changes without a warning', () => {
  const storage = new Map();
  const h = openApp(storage);
  h.run('start([Q[0]])');
  h.answers[0].onclick();
  h.button('next').onclick();
  assert.equal(h.storageWarning.hidden,true);
  assert.equal(storage.get('result'),'1 / 1');
});

test('QA-006: speech is cancelled at question transitions, completion and exit', () => {
  let cancelled=0, spoken=0;
  const h=openApp(new Map(),{speechSynthesis:{cancel(){cancelled++},speak(){spoken++}},
    SpeechSynthesisUtterance: class {constructor(text){this.text=text}}});
  h.run('start(Q.slice(0,2))');
  h.button('voice').onclick();
  assert.equal(spoken,1);
  h.answers[0].onclick();
  let before=cancelled;
  h.button('next').onclick();
  assert.ok(cancelled>before);
  h.answers[0].onclick();
  before=cancelled;
  h.button('next').onclick();
  assert.ok(cancelled>before);
  h.run('start([Q[0]])');
  before=cancelled;
  h.button('exit').onclick();
  assert.ok(cancelled>before);
  const without=openApp();
  without.run('start([Q[0]])');
  assert.equal(without.button('voice').hidden,true);
  assert.doesNotThrow(()=>without.button('voice').onclick());
});

test('QA-004: training restores position, selected answer and score after reopening', () => {
  const storage=new Map();
  let h=openApp(storage);
  h.run('start(Q.slice(0,3))');
  h.answers[0].onclick();
  h.button('next').onclick();
  h.answers[0].onclick(); // second answer is wrong
  h.button('exit').onclick();
  h=openApp(storage);
  assert.match(h.app.innerHTML,/Продолжить тренировку/);
  h.button('resume-training').onclick();
  assert.equal(h.run('i'),1);
  assert.equal(h.run('score'),1);
  assert.equal(h.run('answered'),true);
  assert.equal(h.run('missed.length'),1);
  assert.match(h.button('feedback').textContent,/Ошибка/);
  h.button('next').onclick();
  assert.equal(h.run('i'),2);
  h.answers[h.run('items[i][5]')].onclick();
  h.button('next').onclick();
  assert.match(h.app.innerHTML,/Результат: 2 \/ 3/);
  assert.equal(storage.get('category-b-training-v1'),'null');
});

test('QA-004: declining restart and a linked question do not replace saved training', () => {
  const storage=new Map();
  let h=openApp(storage);
  h.run('start(Q.slice(0,3))');
  h.answers[0].onclick();
  const saved=storage.get('category-b-training-v1');
  h=openApp(storage,{confirm:()=>false});
  h.button('start').onclick();
  assert.equal(storage.get('category-b-training-v1'),saved);
  h.run("start([Q[1]],{persist:false})");
  h.answers[1].onclick();
  h.button('next').onclick();
  assert.equal(storage.get('category-b-training-v1'),saved);
});

test('QA-004: a stale training tab cannot overwrite the more recent revision', () => {
  const storage=new Map();
  const a=openApp(storage);
  a.run('start(Q.slice(0,3))');
  const b=openApp(storage);
  b.button('resume-training').onclick();
  a.answers[0].onclick();
  const saved=storage.get('category-b-training-v1');
  b.answers[2].onclick();
  assert.equal(storage.get('category-b-training-v1'),saved);
  assert.equal(storage.get('mistake:concept-herd'),'0');
});

test('QA-004: a stale final step cannot replace a later result or clear another draft', () => {
  const storage=new Map();
  const a=openApp(storage);
  a.run('start([Q[0]])');
  a.answers[0].onclick();
  const b=openApp(storage);
  b.button('resume-training').onclick();
  a.button('next').onclick();
  a.run('start([Q[1]])');
  a.answers[0].onclick();
  a.button('next').onclick();
  a.run('start(Q.slice(0,3))');
  const before=Array.from(storage);
  b.button('next').onclick();
  assert.deepEqual(Array.from(storage),before);
});

test('QA-004: a confirmation cannot replace a draft changed during the prompt', () => {
  const storage=new Map();
  const a=openApp(storage);
  a.run('start(Q.slice(0,2))');
  const b=openApp(storage,{confirm(){a.answers[0].onclick();return true;}});
  b.button('start').onclick();
  const current=JSON.parse(storage.get('category-b-training-v1'));
  assert.deepEqual(current.answers,[0,null]);
});

test('QA-005: overtaking lesson links only to existing questions in its own chapter', () => {
  const {run,button,chapters,app}=openApp();
  assert.ok(run('curriculum[5].practice.every(item=>lessonQuestions[5].some(q=>q.id===item.id))'));
  button('lessons').onclick();chapters[5].onclick();
  assert.match(app.innerHTML,/#pass-cycle-speed-margin/);
  assert.match(app.innerHTML,/01.10.2026/);
});
