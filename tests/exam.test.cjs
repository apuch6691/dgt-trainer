const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {randomUUID} = require('node:crypto');
const source = fs.readFileSync(path.join(__dirname, '..', 'exam.js'), 'utf8');
const key = 'category-b-exams-v1';

function harness(initial) {
  const rows = Array.from({length: 40}, (_, i) =>
    Object.assign(['¿Pregunta?', 'Вопрос?', 'a','b','c', i%3, 'Правило'], {id:'q'+i}));
  const storage = new Map(initial === undefined ? [] : [[key, initial]]);
  const nodes = new Map();
  const events = {};
  const node = () => ({children:[], append(child){this.children.push(child)}, setAttribute(){}});
  const app = {...node(), prepend(){}, innerHTML:''};
  function button(id) {
    if (!nodes.has(id)) nodes.set(id,node());
    return nodes.get(id);
  }
  const jumps = [];
  let repeated = [];
  const context = vm.createContext({
    Q: rows, L: [['Тема']], editorialRecords:Object.fromEntries(rows.map(q=>[q.id,{chapter:0}])),
    document: {
      getElementById: button,
      createElement: node,
      querySelectorAll: selector => {
        if (selector !== '[data-jump]') return [];
        jumps.length = 0;
        jumps.push(...Array.from(app.innerHTML.matchAll(/data-jump="(\d+)"/g), match=>({dataset:{jump: match[1]}})));
        return jumps;
      }
    },
    getStored:k=>storage.get(k)??null, setStored:(k,v)=>storage.set(k,v),
    app, navigator:{}, crypto:{randomUUID}, Date,
    confirm:()=>true, home(){}, start(rows){repeated = Array.from(rows,q=>q.id)}, setInterval:()=>1, clearInterval(){},
    window:{addEventListener:(name,fn)=>{events[name]=fn}}
  });
  vm.runInContext(source,context);
  const run = script => vm.runInContext(script,context);
  const saved = () => JSON.parse(storage.get(key));
  const sheet = () => JSON.parse(run('JSON.stringify(newExam(Date.now()))'));
  return {run,sheet,saved,storage,app,button,jumps,events,repeated:()=>repeated};
}

test('damaged JSON is backed up and a new exam can start', async () => {
  const h = harness('broken');
  await h.run("changeExam('open')");
  assert.ok([...h.storage].some(([k,v])=>k.startsWith(key+'-backup-') && v==='broken'));
  assert.deepEqual(h.saved(), {active:null, history:[]});
  await h.button('begin-exam').onclick();
  assert.equal(h.saved().active.ids.length,30);
});

test('partial corruption keeps completed attempts and valid answers, and repairs the cursor', async () => {
  const h = harness();
  const active = h.sheet();
  active.position = 92;
  active.answers[0] = 2;
  const complete = {...h.sheet(), finished:Date.now(), mistakes:[]};
  const original = JSON.stringify({active, history:[complete, {finished:0}]});
  h.storage.set(key, original);
  await h.run("changeExam('open')");
  assert.deepEqual(h.saved().history,[complete]);
  assert.equal(h.saved().active.position,0);
  assert.equal(h.saved().active.answers[0],2);
  assert.ok([...h.storage.values()].includes(original));
});

test('an active attempt containing an unavailable question is archived only on request', async () => {
  const h = harness();
  const active = h.sheet();
  active.ids[0] = 'future-id';
  const original = JSON.stringify({active, history:[]});
  h.storage.set(key,original);
  await h.run("changeExam('open')");
  assert.match(h.app.innerHTML,/другой версии/);
  assert.equal(h.storage.size,1);
  assert.equal(h.storage.get(key),original);
  await h.button('archive-exam').onclick();
  assert.deepEqual(h.saved(),{active:null, history:[]});
  assert.ok([...h.storage.values()].includes(original));
});

test('unanswered overview jumps directly to a blank and keeps earlier answers', async () => {
  const h = harness();
  const active = h.sheet();
  active.answers[0] = 1;
  active.answers[5] = 2;
  h.storage.set(key,JSON.stringify({active, history:[]}));
  await h.run("changeExam('open')");
  assert.equal(h.jumps.length,28);
  assert.ok(h.jumps.every(b=>!['0','5'].includes(b.dataset.jump)));
  await h.jumps.find(b=>b.dataset.jump==='14').onclick();
  assert.equal(h.saved().active.position,14);
  assert.deepEqual(h.saved().active.answers,active.answers);
});

test('an expired attempt synchronized across tabs is closed exactly once', async () => {
  const h = harness();
  const active = h.sheet();
  h.storage.set(key,JSON.stringify({active, history:[]}));
  await h.run("changeExam('open')");
  active.deadline = Date.now()-1;
  h.storage.set(key,JSON.stringify({active, history:[]}));
  h.events.storage({key});
  h.events.storage({key});
  assert.equal(h.saved().active,null);
  assert.equal(h.saved().history.length,1);
  assert.equal(h.saved().history[0].mistakes.length,30);
});

test('exam creation ends safely when there are fewer than 30 distinct questions', () => {
  const h = harness();
  assert.equal(h.run('Q.length = 29; newExam(Date.now())'),null);
});

test('a resumed snapshot keeps its question, choices and grading after a removal or key change', async () => {
  const h = harness();
  const active = h.sheet();
  active.answers = active.questions.map(q => q.key);
  active.questions[0].prompt = 'Pregunta guardada';
  h.storage.set(key, JSON.stringify({active, history:[]}));
  h.run('Q.splice(0, Q.length);');
  await h.run("changeExam('open')");
  assert.match(h.app.innerHTML, /Pregunta guardada/);
  await h.run("changeExam('finish', examData().active.token)");
  assert.deepEqual(h.saved().history[0].mistakes, []);
});

test('old exam results show only saved Russian explanations without rewriting snapshots', async () => {
  const h = harness();
  const active = h.sheet();
  assert.equal(active.questions[0].explanationLanguage,'ru');
  const saved = 'MMA — разрешённая масса. Пример — 2200 кг.';
  for (const q of active.questions) delete q.explanationLanguage;
  active.questions[0].explanation = 'Texto anterior. — ' + saved;
  active.questions[1].explanation = saved;
  active.questions[2].explanation = 'Texto anterior. — Правило — исключение.';
  const first = active.ids[0];
  h.run('editorialRecords[' + JSON.stringify(first) + '] = {chapter:0, explanationEs:"Texto anterior.", explanation:"Новая редакция"}');
  h.storage.set(key, JSON.stringify({active,history:[]}));
  await h.run("changeExam('open')");
  await h.run("changeExam('finish', examData().active.token)");
  const result = h.saved().history[0];
  assert.deepEqual(result.questions,active.questions);
  const review = h.app.children.at(-1).children.filter(p=>!p.onclick).slice(1).map(p=>p.textContent);
  assert.equal(review.length,30);
  assert.ok(review[0].endsWith(saved) && review[1].endsWith(saved));
  assert.ok(review[2].endsWith('Правило — исключение.'));
  assert.ok(review.every(text=>!text.includes('Texto anterior.') && !text.includes('Новая редакция')));
  assert.equal(h.run("examExplanation({id:'removed', explanationLanguage:'ru', explanation:'Stop — остановка'})"), 'Stop — остановка');
});

test('legacy sheets migrate with original keys and a mismatched key blocks even expiry', async () => {
  const h = harness();
  h.run("Q.forEach((q,i) => {const [id,k] = [...legacyExamKeys][i]; q.id=id; q[5]=k; editorialRecords[id]={chapter:0}})");
  const old = h.sheet();
  delete old.questions;
  const raw = JSON.stringify({active:old,history:[]});
  h.storage.set(key,raw);
  await h.run("changeExam('open')");
  assert.equal(h.saved().active.questions.length,30);
  assert.deepEqual(h.saved().active.answers,old.answers);
  old.deadline = Date.now()-1;
  const expired = JSON.stringify({active:old,history:[]});
  h.storage.set(key,expired);
  h.run("const changed = Q.find(q => q.id === examData().active.ids[0]); changed[5] = (changed[5]+1)%3");
  await h.run("changeExam('open')");
  assert.match(h.app.innerHTML,/другой версии/);
  assert.equal(h.storage.get(key),expired);
});

test('QA-002: mistake history renders the saved illustration, not the current bank image', async () => {
  const h = harness();
  const active = h.sheet();
  const saved = {src:'priority-crossing.svg',alt:'Сохранённая схема'};
  active.questions[0].illustration=saved;
  active.questions[1].illustration={src:'figures/left-indicator.svg',alt:'Сохранённая схема обгона'};
  h.storage.set(key,JSON.stringify({active,history:[]}));
  await h.run("changeExam('open')");
  await h.run("changeExam('finish', examData().active.token)");
  const entries=h.app.children.at(-1).children.filter(p=>!p.onclick);
  assert.equal(entries[1].children[0].src,saved.src);
  assert.equal(entries[1].children[0].alt,saved.alt);
  assert.equal(entries[2].children[0].src,'figures/left-indicator.svg');
  assert.equal(entries[3].children.length,0);
});

test('QA-003: all 29 exam mistakes including blanks can be repeated without changing history', async () => {
  const h=harness();
  const active=h.sheet();
  active.answers[0]=active.questions[0].key;
  active.answers[1]=(active.questions[1].key+1)%3;
  h.storage.set(key,JSON.stringify({active,history:[]}));
  await h.run("changeExam('open')");
  await h.run("changeExam('finish', examData().active.token)");
  const saved=h.storage.get(key);
  const result=h.saved().history[0];
  assert.equal(result.mistakes.length,29);
  const retry=h.app.children.at(-1).children.find(x=>typeof x.onclick==='function');
  assert.match(retry.textContent,/29/);
  retry.onclick();
  assert.deepEqual(h.repeated(),result.mistakes);
  assert.equal(h.storage.get(key),saved);
});
