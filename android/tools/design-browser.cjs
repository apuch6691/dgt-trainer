'use strict';
// Smoke/full visual-bank test against staged assets, not an Android emulator.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const http=require('node:http');
const path=require('node:path');
const root=path.resolve(__dirname,'../app/build/generated/dgt-assets');
const types={'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml'};
(async()=>{
  const server=http.createServer((req,res)=>{
    const url=new URL(req.url,'http://localhost');
    const name=url.pathname==='/'?'index.html':url.pathname.slice(1);
    if(!/^(?:(?:figures|design)\/)?[a-zA-Z0-9._-]+$/.test(name)||!types[path.extname(name)]||!fs.existsSync(path.join(root,name)))return res.writeHead(404).end();
    res.setHeader('content-type',types[path.extname(name)]);res.end(fs.readFileSync(path.join(root,name)));
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  let browser;
  try{
    browser=await chromium.launch({executablePath:process.env.BROWSER_PATH||undefined,headless:true,args:['--no-sandbox']});
    const context=await browser.newContext({viewport:{width:360,height:800},deviceScaleFactor:1});
    const base='http://127.0.0.1:'+server.address().port+'/';
    const page=await context.newPage();
    const errors=[],external=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('request',req=>{if(!req.url().startsWith(base)&&!req.url().startsWith('data:'))external.push(req.url());});
    page.on('dialog',d=>d.accept());
    await page.goto(base);
    await page.locator('#dgt-welcome:visible').waitFor();
    assert.equal(await page.locator('#app').isVisible(),false);
    assert.equal(await page.locator('#dgt-welcome').evaluate(n=>getComputedStyle(n).backgroundImage.includes('coast.webp')),true);
    if(process.env.DGT_SCREENSHOTS)await page.screenshot({path:path.join(process.env.DGT_SCREENSHOTS,'01-welcome.png'),fullPage:true});
    await page.locator('#dgt-welcome-start').click();
    await page.locator('#start:visible').waitFor();
    await page.locator('.dgt-home-photo').evaluate(e=>e.decode());
    assert.match(await page.locator('.dgt-stats').innerText(),/1000/);
    assert.match(await page.locator('.dgt-stats').innerText(),/16/);
    if(process.env.DGT_SCREENSHOTS)await page.screenshot({path:path.join(process.env.DGT_SCREENSHOTS,'02-home.png'),fullPage:true});
    await page.locator('#dgt-theme').click();
    assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
    await page.reload();
    assert.equal(await page.locator('#dgt-welcome').isVisible(),false);
    assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
    if(process.env.DGT_SCREENSHOTS)await page.screenshot({path:path.join(process.env.DGT_SCREENSHOTS,'03-dark.png'),fullPage:true});
    await page.locator('#dgt-theme').click();
    await page.locator('#start').click();
    await page.locator('.answer').first().waitFor();
    await page.locator('#translate').click();
    assert.equal(await page.locator('.option-ru:visible').count(),3);
    await page.locator('.answer').nth(await page.evaluate(()=>items[0][5])).click();
    await page.locator('#next:visible').waitFor();
    await page.locator('#next').click();
    await page.waitForFunction(()=>i===1&&!answered);
    await page.evaluate(()=>window.dgtAndroidBack());
    await page.locator('#resume-training:visible').waitFor();
    await page.reload();
    await page.locator('#resume-training').click();
    assert.equal(await page.evaluate(()=>i===1&&score===1),true);
    await page.locator('#exit').click();
    await page.locator('#exam').click();
    await page.locator('#begin-exam').click();
    await page.locator('[data-choice]').nth(2).click();
    await page.waitForFunction(()=>examData().active.answers[0]===2);
    await page.locator('#forward').click();
    await page.waitForFunction(()=>examData().active.position===1);
    await page.locator('#exam-home').click();
    await page.reload();
    await page.locator('#exam').click();
    await page.waitForFunction(()=>examData().active.position===1&&examData().active.answers[0]===2);
    await page.locator('#exam-home').click();
    for(const [w,h] of [[320,640],[360,800],[412,860],[800,360],[1024,760]]){
      await page.setViewportSize({width:w,height:h});
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'Home overflow at '+w);
    }
    await page.setViewportSize({width:360,height:800});
    await page.goto(base+'#priority-crossing');
    await page.locator('#diagram').evaluate(e=>e.decode());
    if(process.env.DGT_SCREENSHOTS)await page.screenshot({path:path.join(process.env.DGT_SCREENSHOTS,'04-question.png'),fullPage:true});
    await page.locator('#exit').click();
    // Exercise every unchanged question, all local visual files and translations through the new UI.
    const all=await page.evaluate(async()=>{
      let images=0,questions=0;
      for(const q of Q){
        start([q],{persist:false});
        if(document.querySelectorAll('.answer').length!==3)throw Error('Missing answers '+q.id);
        document.getElementById('translate').click();
        if([...document.querySelectorAll('.option-ru')].some(n=>n.hidden||!n.textContent.trim()))throw Error('Translation '+q.id);
        const pic=document.getElementById('diagram');
        if(pic){await pic.decode();if(!pic.naturalWidth||!pic.alt)throw Error('Diagram '+q.id);images++;}
        if(document.documentElement.scrollWidth>innerWidth)throw Error('Overflow '+q.id);
        questions++;
      }
      home();
      for(let n=0;n<L.length;n++){
        showLesson(n);
        if(!document.getElementById('back'))throw Error('Lesson '+n);
        if(document.documentElement.scrollWidth>innerWidth)throw Error('Lesson overflow '+n);
      }
      home();
      return {questions,images,chapters:L.length};
    });
    assert.equal(all.questions,1000);assert.equal(all.chapters,16);
    assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
    console.log('Android staged browser: '+JSON.stringify(all)+'; welcome, theme persistence, training and exam resume, navigation, five viewports, no external requests/errors.');
  }finally{if(browser)await browser.close();await new Promise(resolve=>server.close(resolve));}
})().catch(e=>{console.error(e);process.exitCode=1;});
