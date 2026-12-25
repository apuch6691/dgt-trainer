// node checks/upgrade.cjs <previous trusted release SHA>
// Run with the Playwright/Chrome environment used by checks/browser.cjs.
// Intended for append-only releases with a new service-worker cache.
const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const revision = process.argv[2];
assert.match(revision || '', /^[a-f0-9]{7,40}$/, 'Supply a trusted previous release SHA');
const git = (...args) => execFileSync('git', args, {cwd:root, maxBuffer:16*1024*1024});
const previous = git('rev-parse', '--verify', revision+'^{commit}').toString().trim();
const tracked = new Set(git('ls-tree','-r','--name-only','-z',previous).toString().split('\0'));
const changes = new Map();
for (const name of git('diff','--no-renames','--name-only','-z',previous).toString().split('\0')) {
  if (name && tracked.has(name) && /\.(js|html|json|svg|png)$/.test(name))
    changes.set(name, git('show',previous+':'+name));
}
assert.ok(changes.has('sw.js'), 'Expected a service worker update');
const types = {'.html':'text/html','.js':'application/javascript','.json':'application/json','.svg':'image/svg+xml','.png':'image/png'};
let old = true;
const server = http.createServer((req,res) => {
  const url = new URL(req.url,'http://localhost');
  const name = url.pathname.slice(5) || 'index.html';
  const type = types[path.extname(name)];
  if (!url.pathname.startsWith('/dgt/') || !/^(?:figures\/)?[\w.-]+$/.test(name) ||
      !type || (old ? !tracked.has(name) : !fs.existsSync(path.join(root,name)))) {
    res.writeHead(404).end();
    return;
  }
  res.setHeader('Cache-Control','no-store');
  res.setHeader('Content-Type',type);
  res.end(old && changes.has(name) ? changes.get(name) : fs.readFileSync(path.join(root,name)));
});

async function main() {
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  let browser;
  try {
    browser = await chromium.launch({executablePath:process.env.BROWSER_PATH});
    const context = await browser.newContext({viewport:{width:360,height:740}});
    const page = await context.newPage();
    const errors = [];
    page.on('dialog', dialog=>dialog.accept());
    page.on('pageerror',err=>errors.push(err.message));
    const base = 'http://127.0.0.1:'+server.address().port+'/dgt/';
    await page.goto(base);
    await page.waitForFunction(()=>navigator.serviceWorker.controller);
    const appCaches=()=>page.evaluate(async()=>(await caches.keys()).filter(k=>/^dgt-v\d+$/.test(k)));
    const oldCaches=await appCaches();
    assert.equal(oldCaches.length,1);
    const bank = () => page.evaluate(()=>questionBank);
    const before = await bank();
    const sample = before[0];
    const click = selector => page.locator(selector).click();
    await page.goto(base+'#'+sample.id);
    await page.locator('.answer').nth((sample.answer+1)%3).click();
    await click('#next');
    await click('#back');
    // Earlier builds can leave the question fragment on the results screen.
    await page.goto(base);
    await page.reload();
    await click('#exam');
    await click('#begin-exam');
    await page.locator('[data-choice]').nth(2).click();
    await click('#forward');
    await page.waitForFunction(()=>examData().active.position===1);
    const state = () => page.evaluate(()=>({
      exam:examData(), mistakes:readErrors(), result:getStored('result'),
      training:getStored('category-b-training-v1')
    }));
    // 0.42.0 was briefly deployed and restored training sessions. Verify that
    // those sessions also survive this release, along with an active exam.
    if (await page.evaluate(()=>typeof trainingStorage !== 'undefined')) {
      await click('#exam-home');
      await click('#start');
      await page.locator('.answer').nth((sample.answer+1)%3).click();
      await click('#next');
      await page.waitForFunction(()=>i===1 && !answered);
      await click('#exit');
    }
    const saved = await state();
    assert.equal(saved.exam.active.questions.length,30);
    assert.equal(saved.exam.active.answers[0],2);
    assert.deepEqual(saved.mistakes,[sample.id]);
    assert.equal(saved.result,'0 / 1');
    old = false;
    await page.evaluate(async()=>{
      const reg = await navigator.serviceWorker.ready;
      const changed = new Promise((resolve,reject)=>{
        const id = setTimeout(()=>reject(Error('controller timeout')),20000);
        navigator.serviceWorker.addEventListener('controllerchange',()=>{
          clearTimeout(id);
          resolve();
        },{once:true});
      });
      await reg.update();
      await changed;
    });
    await context.setOffline(true);
    await page.reload();
    const newCaches=await appCaches();
    assert.equal(newCaches.length,1);
    assert.notEqual(newCaches[0],oldCaches[0]);
    console.log('Replaced PWA cache',oldCaches[0],'->',newCaches[0]);
    if (saved.training && saved.training !== 'null') {
      const draft=JSON.parse(saved.training);
      assert.equal(draft.position,1);
      await click('#resume-training');
      assert.deepEqual(await page.evaluate(()=>({position:i,answers:trainingAnswers,ids:items.map(q=>q.id),score,missed:missed.map(q=>q.id)})),
        {position:draft.position,answers:draft.answers,ids:draft.ids,score:0,missed:[sample.id]});
      await click('#exit');
      console.log('Saved training also survived the offline upgrade.');
    }
    await click('#exam');
    await page.locator('#clock').waitFor();
    assert.deepEqual(await state(),saved);
    const current = await bank();
    assert.deepEqual(current.slice(0,before.length),before);
    assert.ok(current.length>=before.length);
    await page.goto(base);
    await click('#errors');
    await page.locator('.answer').nth(sample.answer).click();
    await click('#next');
    await click('#back');
    assert.deepEqual((await state()).mistakes,[]);
    await page.goto(base+'?from=link#'+sample.id);
    await page.locator('.answer').nth(sample.answer).click();
    await click('#next');
    await click('#back');
    assert.equal(page.url(),base+'?from=link');
    await page.reload();
    await page.locator('#exam').waitFor();
    const chapters = await page.evaluate(()=>L.length);
    for(let i=0;i<chapters;i++){
      await click('#lessons');
      await click('[data-lesson="'+i+'"]');
      await click('#chapter-quiz');
      await page.locator('.answer').first().waitFor();
      assert.equal(await page.evaluate(()=>items.length),current.filter(q=>q.chapter===i).length);
      assert.equal(await page.locator('.answer').count(),3);
      await click('#translate');
      assert.equal(await page.locator('.option-ru:visible').count(),3);
      await page.locator('.answer').nth(await page.evaluate(()=>items[0][5])).click();
      await page.locator('#next:visible').waitFor();
      await click('#exit');
    }
    const stats = await page.evaluate(async startAt=>{
      let images=0;
      for(const row of questionBank.slice(startAt)){
        const q=Q.find(x=>x.id===row.id);
        start([q],{persist:false});
        const img=document.getElementById('diagram');
        if(Boolean(img)!==Boolean(row.illustration))throw Error('Diagram: '+row.id);
        if(img){
          await img.decode();
          if(!img.naturalWidth || img.getBoundingClientRect().right>innerWidth)throw Error(row.id);
          images++;
        }
        document.getElementById('translate').click();
        const choices=[...document.querySelectorAll('.answer')];
        if(choices.length!==3 || choices.some((button,i)=>
          button.querySelector('[lang=es]').textContent!==row.options[i] ||
          button.querySelector('.option-ru').textContent!==row.optionsRu[i]))throw Error('Choices: '+row.id);
        choices[row.answer].click();
        const feedback=document.getElementById('feedback');
        if(!feedback.textContent.includes(row.article) ||
           feedback.firstChild.textContent!=='Верно. '+row.explanation ||
           document.documentElement.scrollWidth>innerWidth ||
           feedback.querySelector('a').href!==row.source)throw Error('Feedback: '+row.id);
      }
      return images;
    },before.length);
    assert.deepEqual((await state()).exam,saved.exam);
    assert.deepEqual(errors,[]);
    console.log('Offline upgrade passed:',before.length,'->',current.length,
      'questions,',chapters,'chapters,',stats,'new question images, saved exam and retry.');
  } finally {
    if(browser) await browser.close();
    server.close();
  }
}
main().catch(error=>{console.error(error);process.exitCode=1});
