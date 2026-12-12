const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');
const {run, validate} = require('../checks/import-pack.cjs');
const template = require('../checks/pack-template.json');
const root = path.resolve(__dirname,'..');

test('invalid packages and normalized duplicates are rejected before acceptance', () => {
  for (const change of [
    q => q.correct = 'D', q => q.chapter = 0, q => q.options.pop(),
    q => q.optionsRu[2] = q.optionsRu[0].toUpperCase(), q => q.ru = q.es,
    q => q.source = 'https://dgt.es.example.org/rule', q => q.reviewed = '2026-02-31',
    q => q.rights = 'unknown', q => q.effective = '2099-01-01', q => q.es = '<b>test</b>',
    q => q.visual = {src:'../example.svg', alt:'Схема'}, q => delete q.explanation,
    q => q.explanation = 'Solo español', q => q.explanation = ' ',
    q => { delete q.explanation; q.explanationEs = 'Texto'; },
    q => delete q.es, q => delete q.ru, q => delete q.optionsRu,
    q => q.explanationEn = 'Unknown field', q => q.explanationEs = null,
    q => q.explanationEs = '  ', q => q.explanationEs = 'Только русский',
    q => q.explanationEs = '<b>Texto</b>', q => q.explanationEs = 'Dos\nlíneas'
  ]) {
    const pack = structuredClone(template);
    change(pack.questions[0]);
    assert.throws(() => validate(pack,[],'1.0.0','2026-12-11'));
  }
  const pack = structuredClone(template);
  pack.questions.push({...pack.questions[0],id:'another-id',es:pack.questions[0].es.toUpperCase()});
  assert.throws(() => validate(pack,[],'1.0.0','2026-12-11'),/Duplicate/);
});

test('v1 accepts a mix of Russian-only and legacy explanations without filling absent fields', () => {
  const pack = structuredClone(template);
  assert.ok(!Object.hasOwn(pack.questions[0],'explanationEs'));
  pack.questions.push({...pack.questions[0], id:'legacy-example', es:'Otra pregunta', ru:'Другой вопрос',
    explanationEs:'Explicación anterior'});
  const {rows} = validate(pack,[],'1.0.0','2026-12-11');
  assert.equal(rows[0].explanation,pack.questions[0].explanation);
  assert.ok(!Object.hasOwn(rows[0],'explanationEs'));
  assert.equal(rows[1].explanationEs,'Explicación anterior');
});

test('dry run, digest, atomic append, runtime mapping and repeated import', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(),'dgt-import-'));
  t.after(() => fs.rmSync(dir,{recursive:true,force:true}));
  const html = fs.readFileSync(path.join(root,'index.html'),'utf8');
  fs.writeFileSync(path.join(dir,'index.html'),html);
  const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]).filter(x=>x!=='exam.js');
  for (const f of scripts) fs.copyFileSync(path.join(root,f),path.join(dir,f));
  function bank() {
    const ctx = vm.createContext({});
    for (const f of scripts) vm.runInContext(fs.readFileSync(path.join(dir,f),'utf8'),ctx);
    return JSON.parse(vm.runInContext('JSON.stringify(questionBank)',ctx));
  }
  const file = path.join(dir,'pack.json'), before = bank();
  const pack = structuredClone(template);
  pack.questions[0].reviewed = '2020-01-01';
  fs.mkdirSync(path.join(dir,'figures'));
  const src = 'figures/man-park-cycle.svg';
  fs.copyFileSync(path.join(root,src),path.join(dir,src));
  pack.questions[0].visual = {src, alt:'Схема парковки'};
  fs.writeFileSync(file, JSON.stringify(pack));
  const checked = run([file],dir);
  assert.equal(checked.applied,false);
  assert.equal(checked.matches[0].nearest.length,3);
  assert.throws(()=>run([file,'--accept','x'],dir),/changed/);
  assert.deepEqual(bank(),before);
  run([file,'--accept',checked.sha256],dir);
  const after = bank();
  assert.deepEqual(after.slice(0,-1),before);
  assert.deepEqual(after.at(-1).illustration,{...pack.questions[0].visual, solution:false});
  assert.equal(after.at(-1).chapter,4);
  assert.equal(after.at(-1).answer,1);
  assert.equal(after.at(-1).explanation,pack.questions[0].explanation);
  assert.ok(!Object.hasOwn(after.at(-1),'explanationEs'));
  assert.throws(()=>run([file,'--accept',checked.sha256],dir),/Duplicate/);
  assert.deepEqual(bank(),after);
});
