// Set NODE_PATH to the directory containing Playwright and BROWSER_PATH to Chromium.
const {chromium, devices} = require('playwright');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const types = {'.html':'text/html', '.js':'application/javascript', '.json':'application/json', '.svg':'image/svg+xml', '.png':'image/png'};

async function main() {
  const server = http.createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const name = url.pathname === '/dgt/' ? 'index.html' : url.pathname.slice(5);
    if (!url.pathname.startsWith('/dgt/') || !/^(?:figures\/)?[\w.-]+$/.test(name) || !types[path.extname(name)] || !fs.existsSync(path.join(root,name))) {
      res.writeHead(404).end();
      return;
    }
    res.setHeader('Content-Type', types[path.extname(name)]);
    res.end(fs.readFileSync(path.join(root, name)));
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  let browser;
  try {
    browser = await chromium.launch({executablePath: process.env.BROWSER_PATH});
    const context = await browser.newContext({viewport:{width:360,height:740}});
    const page = await context.newPage();
    const errors = [];
    page.on('dialog', dialog=>dialog.accept());
    page.on('pageerror', err => errors.push(err.message));
    const base = 'http://127.0.0.1:' + server.address().port + '/dgt/';
    await page.goto(base);
    await page.evaluate(async () => {
      await navigator.serviceWorker.ready;
      if (!navigator.serviceWorker.controller) await new Promise(resolve => navigator.serviceWorker.addEventListener('controllerchange',resolve,{once:true}));
    });
    await page.locator('#start').click();
    await page.locator('.answer').first().waitFor();
    const other = await context.newPage();
    await other.goto(base+'#concept-herd');
    await page.goto(base+'#concept-stroller');
    await Promise.all([other.locator('.answer').nth(1).click(), page.locator('.answer').first().click()]);
    assert.deepEqual(await page.evaluate(()=>readErrors().sort()), ['concept-herd','concept-stroller']);
    await other.close();
    await page.goto(base);
    await page.locator('#start').click();
    const bankSize = await page.evaluate(()=>Q.length);
    for (let i=0; i<bankSize; i++) {
      await page.waitForFunction(pos=>i===pos && !answered && document.querySelectorAll('.answer').length===3,i);
      assert.equal(await page.locator('.answer').count(),3);
      assert.equal(await page.locator('.option-ru:visible').count(),0);
      await page.locator('#translate').click();
      assert.equal(await page.locator('.option-ru:visible').count(),3);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await page.locator('.answer').nth(await page.evaluate(() => items[i][5])).click();
      await page.locator('#next:visible').waitFor();
      assert.ok(await page.evaluate(() => {
        const row = editorialRecords[items[i].id];
        return document.querySelector('#feedback').firstChild.textContent === 'Верно. ' + row.explanation;
      }));
      await page.locator('#next').click();
    }
    await page.locator('#back').waitFor();
    assert.ok((await page.locator('#app').innerText()).includes(bankSize+' / '+bankSize));
    await context.setOffline(true);
    await page.reload();
    for (const width of [360,1280]) {
      await page.setViewportSize({width,height:800});
      const totals = await page.evaluate(async () => {
        let count = 0;
        async function inspect(img) {
          await img.decode();
          const box = img.getBoundingClientRect();
          if (!img.alt || img.src.includes('#solution') || box.width < 200 || box.right > innerWidth || box.left < 0) throw Error(img.src);
        }
        for (const q of Q.filter(item => item.illustration)) {
          start([q],{persist:false});
          await inspect(document.getElementById('diagram'));
          count++;
        }
        for (let chapter = 0; chapter < L.length; chapter++) {
          showLesson(chapter);
          for (const img of document.querySelectorAll('figure img')) await inspect(img);
        }
        return count;
      });
      assert.equal(totals,await page.evaluate(()=>Object.keys(questionVisuals).length));
    }
    await page.goto(base+'#priority-crossing');
    await page.locator('#diagram').waitFor();
    assert.ok(await page.locator('#diagram').evaluate(async img=>{await img.decode();return img.naturalWidth>0}));
    await page.locator('.answer').first().click();
    await page.locator('#next').click();
    await page.locator('#retry').click();
    await page.locator('.answer').nth(1).click();
    await page.locator('#next').click();
    assert.equal(await page.evaluate(()=>readErrors().length),0);
    await page.setViewportSize({width:740,height:360});
    await page.reload();
    await page.locator('#diagram').waitFor();
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await page.goto(base);
    await page.locator('#exam').click();
    for (const wrong of [3,4]) {
      await page.locator('#begin-exam').click();
      await page.locator('#clock').waitFor();
      const ids = await page.evaluate(()=>examData().active.ids);
      assert.equal(new Set(ids).size,30);
      assert.equal(await page.locator('#translate,#feedback,#voice').count(),0);
      for (let pos=0; pos<30; pos++) {
        const key = await page.evaluate(id=>Q.find(q=>q.id===id)[5],ids[pos]);
        const choice = (key + Number(pos < wrong)) % 3;
        await page.locator('[data-choice]').nth(choice).click();
        await page.waitForFunction(([pos,n])=>examData().active.answers[pos]===n,[pos,choice]);
        if (pos===8) {
          await page.reload();
          await page.locator('#exam').click();
          await page.locator('[aria-pressed="true"]').waitFor();
          assert.equal(await page.evaluate(()=>examData().active.position),8);
        }
        if (pos<29) {
          await page.locator('#forward').click();
          await page.waitForFunction(n=>examData().active.position===n,pos+1);
        }
      }
      await page.locator('#finish').click();
      await page.locator('#begin-exam').waitFor();
      assert.match(await page.locator('summary').first().innerText(), new RegExp((wrong===3?'Сдан':'Не сдан')+' · ошибок: '+wrong));
    }
    await page.locator('#begin-exam').click();
    await page.locator('#clock').waitFor();
    await page.clock.install();
    await page.clock.fastForward(30*60000+1000);
    await page.locator('#begin-exam').waitFor();
    assert.equal(await page.evaluate(()=>examData().history[0].mistakes.length),30);
    const mobile = await browser.newContext(devices['Pixel 7']);
    const phone = await mobile.newPage();
    await phone.goto(base);
    await phone.evaluate(async () => {
      await navigator.serviceWorker.ready;
      if (!navigator.serviceWorker.controller) await new Promise(resolve => navigator.serviceWorker.addEventListener('controllerchange',resolve,{once:true}));
    });
    await mobile.setOffline(true);
    await phone.reload();
    await phone.goto(base+'#control-lane-diagonal');
    await phone.locator('#diagram').evaluate(async img => {
      await img.decode();
      if (img.getBoundingClientRect().right > innerWidth || img.naturalWidth !== 400) throw Error(img.src);
    });
    await mobile.close();
    assert.deepEqual(errors,[]);
    console.log('Browser passed: all translations and answers, score, offline reload, diagram, retry, portrait and landscape.');
  } finally {
    if (browser) await browser.close();
    server.close();
  }
}
main().catch(error=>{console.error(error);process.exitCode=1});
