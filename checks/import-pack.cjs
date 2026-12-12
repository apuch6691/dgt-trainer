// Run from any directory. The supplied package is parsed only as JSON.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const norm = s => s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

function fields(obj, names, optional = []) {
  const required = names.split(' ');
  if (!obj || Array.isArray(obj) || typeof obj !== 'object' ||
      required.some(key => !Object.hasOwn(obj, key)) ||
      Object.keys(obj).some(key => !required.includes(key) && !optional.includes(key)))
    throw Error('Expected fields: ' + names);
}

function plain(s) {
  if (typeof s !== 'string' || !s.trim() || /[<>\u0000-\u001f]/u.test(s))
    throw Error('Expected non-empty plain text on one line');
}

function date(s) {
  return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) &&
    Number.isFinite(Date.parse(s)) && new Date(s).toISOString().slice(0,10) === s;
}

function similarity(a, b) {
  const x = new Set(norm(a).split(' ')), y = new Set(norm(b).split(' '));
  const common = [...x].filter(w => y.has(w)).length;
  return common / (x.size + y.size - common);
}

function validate(pack, bank, revision, today, dir = root) {
  fields(pack, 'schemaVersion questions');
  if (pack.schemaVersion !== 1 || !Array.isArray(pack.questions) || !pack.questions.length)
    throw Error('Expected schemaVersion 1 and a non-empty questions array');
  const seen = [...bank], rows = [], matches = [];
  for (const [i, q] of pack.questions.entries()) {
    try {
      fields(q, 'id chapter subtopic es ru options optionsRu correct explanation source article effective reviewed rights visual', ['explanationEs']);
      for (const key of ['id','subtopic','es','ru','explanation','source','article']) plain(q[key]);
      if (Object.hasOwn(q,'explanationEs')) plain(q.explanationEs);
      if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)+$/.test(q.id) || !Number.isInteger(q.chapter) ||
          q.chapter < 1 || q.chapter > 16 || !['A','B','C'].includes(q.correct) || q.rights !== 'original')
        throw Error('Invalid ID, chapter, key or rights');
      const u = new URL(q.source);
      if (u.protocol !== 'https:' || u.username || u.password || u.port || u.pathname === '/' ||
          !['www.boe.es','boe.es','www.dgt.es','sede.dgt.gob.es','revista.dgt.es'].includes(u.hostname))
        throw Error('Expected a direct HTTPS BOE/DGT source');
      if (!date(q.reviewed) || !date(q.effective) || q.effective > q.reviewed || q.reviewed > today)
        throw Error('Invalid effective/reviewed dates');
      for (const [key, stem, explanation, letters] of [
        ['options','es','explanationEs',/[a-záéíóúñ]/i], ['optionsRu','ru','explanation',/[а-яё]/i]
      ]) {
        const opts = q[key];
        if (!Array.isArray(opts) || opts.length !== 3) throw Error(key + ': expected three options');
        opts.forEach(plain);
        if (!letters.test(q[stem]) || (Object.hasOwn(q,explanation) && !letters.test(q[explanation])) ||
            opts.some(s => !norm(s) || (key === 'options' && /[а-яё]/i.test(s))) || new Set(opts.map(norm)).size !== 3) throw Error(key + ': language or duplicate choices');
      }
      const duplicate = seen.find(other => other.id === q.id || norm(other.es) === norm(q.es) || norm(other.ru) === norm(q.ru));
      if (duplicate) throw Error('Duplicate of ' + duplicate.id);
      const nearest = seen.map(o => ({id:o.id, score:Math.max(similarity(o.es,q.es), similarity(o.ru,q.ru))}))
        .sort((a,b) => b.score-a.score).slice(0,3);
      matches.push({id:q.id, nearest:nearest.map(n => n.id)});
      const {correct, visual, rights, ...content} = q;
      const row = {...content, chapter:q.chapter-1, answer:'ABC'.indexOf(correct), revision, status:'published'};
      if (visual && 'src' in visual) {
        fields(visual,'src alt');
        plain(visual.alt);
        if (/["&]/.test(visual.alt) || !/^figures\/[a-z0-9-]+\.svg$/.test(visual.src) ||
            !fs.existsSync(path.join(dir,visual.src))) throw Error('Invalid SVG reference or alt');
        row.illustration = {...visual, solution:false};
        row.artworkRevision = revision;
      } else {
        fields(visual,'reason');
        plain(visual.reason);
      }
      row.visualReview = visual;
      rows.push(row);
      seen.push(row);
    } catch (e) { throw Error('questions[' + i + '] ' + (q?.id || '') + ': ' + e.message); }
  }
  return {rows, matches};
}

function run(args, dir = root) {
  const [file, mode, digest] = args;
  if (!file || !(args.length === 1 || (args.length === 3 && mode === '--accept')))
    throw Error('Usage: node checks/import-pack.cjs PACK.json [--accept SHA256]');
  const raw = fs.readFileSync(file);
  const hash = crypto.createHash('sha256').update(raw).digest('hex');
  if (mode && digest !== hash) throw Error('Package changed: run the check again');
  const output = path.join(dir,'imported-questions.js'), lock = output + '.lock';
  if (mode) fs.closeSync(fs.openSync(lock,'wx'));
  try {
    const html = fs.readFileSync(path.join(dir,'index.html'),'utf8'), ctx = vm.createContext({});
    for (const [,script] of html.matchAll(/<script src="([\w-]+\.js)"><\/script>/g)) {
      if (script !== 'exam.js') vm.runInContext(fs.readFileSync(path.join(dir,script),'utf8'),ctx);
    }
    const bank = vm.runInContext('questionBank',ctx), imported = vm.runInContext('importedQuestions',ctx);
    const revision = html.match(/Версия (\d+\.\d+\.\d+)/)[1];
    const {rows,matches} = validate(JSON.parse(raw.toString('utf8').replace(/^\uFEFF/,'')),bank,revision,
      new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid'}).format(new Date()),dir);
    if (mode) {
      const temp = output + '.' + crypto.randomUUID() + '.tmp';
      try {
        fs.writeFileSync(temp,'const importedQuestions = ' + JSON.stringify([...imported,...rows],null,2) + ';\n',{flag:'wx'});
        fs.renameSync(temp,output);
      } finally { fs.rmSync(temp,{force:true}); }
    }
    return {applied:Boolean(mode), count:rows.length, sha256:hash, matches};
  } finally { if (mode) fs.unlinkSync(lock); }
}

module.exports = {run, validate};
if (require.main === module) {
  try { console.log(JSON.stringify(run(process.argv.slice(2)),null,2)); }
  catch (e) { console.error(e.message); process.exitCode = 1; }
}
