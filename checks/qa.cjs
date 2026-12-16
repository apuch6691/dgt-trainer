// Run with the Playwright/Chrome environment of checks/browser.cjs.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const http=require('node:http');
const path=require('node:path');
const types={'.html':'text/html','.js':'application/javascript','.svg':'image/svg+xml','.json':'application/json','.png':'image/png'};
const server=http.createServer((req,res)=>{
  const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html';
  const file=path.join(__dirname,'..',name);
  const type=types[path.extname(name)];
  if(!/^(?:figures\/)?[\w.-]+$/.test(name)||!type||!fs.existsSync(file))return res.writeHead(404).end();
  res.setHeader('Content-Type',type+'; charset=utf-8');
  res.end(fs.readFileSync(file));
});
const click=(p,s)=>p.locator(s).click();
const answer=(p,n)=>click(p,'.answer[data-n="'+n+'"]');
const dump=p=>p.evaluate(()=>JSON.stringify(Object.entries(localStorage).sort()));
const draft=p=>p.evaluate(()=>JSON.parse(localStorage.getItem(trainingStorage)));
const waitForAnswer=p=>p.locator('#next:visible').waitFor();
const waitForConflict=p=>p.locator('#training-notice:visible').waitFor();
const choose=(p,confirm=true)=>p.once('dialog',d=>confirm?d.accept():d.dismiss());

async function run(){
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const base='http://127.0.0.1:'+server.address().port+'/';
  const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH});
  const errors=[];
  let passed=0;
  async function check(name,fn){
    if(process.env.QA_FILTER && !new RegExp(process.env.QA_FILTER).test(name))return;
    const c=await browser.newContext({viewport:{width:360,height:740},serviceWorkers:'block'});
    c.setDefaultTimeout(5000);
    c.on('page',p=>p.on('pageerror',err=>errors.push(err.message)));
    const open=async(hash='')=>{const p=await c.newPage();await p.goto(base+hash);return p};
    try{
      await fn(await open(),open);
      assert.deepEqual(errors,[]);
      console.log('PASS',++passed,name);
    }finally{await c.close()}
  }
  try{
    await check('stale answer cannot change the mistake flag',async(a,open)=>{
      await click(a,'#start');await a.locator('.answer').first().waitFor();
      const b=await open();await click(b,'#resume-training');
      await answer(a,0);await waitForAnswer(a);
      const before=await dump(a);
      await answer(b,2);await waitForConflict(b);
      assert.equal(await b.evaluate(()=>getStored('mistake:concept-herd')),'0');
      assert.ok(await dump(a)===before);
    });
    await check('stale completion cannot replace result or a later draft',async(a,open)=>{
      await a.evaluate(()=>start([Q[0]]));await answer(a,0);await waitForAnswer(a);
      const b=await open();await click(b,'#resume-training');
      await click(a,'#next');await click(a,'#back');
      await a.evaluate(()=>start([Q[1]]));await answer(a,0);await click(a,'#next');await click(a,'#back');
      await click(a,'#start');await a.locator('.answer').first().waitFor();
      const before=await dump(a);await click(b,'#next');await waitForConflict(b);
      assert.equal(await b.evaluate(()=>getStored('result')),'0 / 1');
      assert.ok(await dump(a)===before);
    });
    await check('simultaneous answers and next steps, 12 rounds, reload both tabs',async(a,open)=>{
      assert.ok(await a.evaluate(()=>!!navigator.locks));
      await click(a,'#start');await a.locator('.answer').first().waitFor();
      const b=await open();
      const original=await draft(a);
      assert.equal(original.ids.length,1000);
      for(let pos=0;pos<12;pos++){
        if(pos){await a.reload();await click(a,'#resume-training');await b.reload()}
        await click(b,'#resume-training');
        const right=original.keys[pos];
        await Promise.all([answer(a,right),answer(b,(right+1)%3)]);
        await Promise.race([waitForAnswer(a),waitForAnswer(b)]);
        const current=await draft(a);
        const winner=current.answers[pos]===right?a:b, loser=winner===a?b:a;
        await Promise.all([waitForAnswer(winner),waitForConflict(loser)]);
        const row=await draft(a);
        assert.equal(row.position,pos);assert.equal(row.revision,pos*2+1);
        assert.equal(row.answers[pos],winner===a?right:(right+1)%3);
        assert.equal(await a.evaluate(id=>getStored('mistake:'+id),row.ids[pos]),winner===a?'0':'1');
        await loser.reload();await click(loser,'#resume-training');await waitForAnswer(loser);
        await Promise.all([click(winner,'#next'),click(loser,'#next')]);
        await Promise.race([waitForConflict(winner),waitForConflict(loser)]);
        const advanced=await draft(b);
        assert.equal(advanced.position,pos+1);assert.equal(advanced.revision,2*pos+2);
        assert.deepEqual(advanced.answers,row.answers);
        assert.deepEqual(advanced.ids,original.ids);
      }
    });
    await check('queued actions cannot reset a different session',async(a,open)=>{
      await click(a,'#start');await a.locator('.answer').first().waitFor();
      const b=await open();
      await a.evaluate(()=>new Promise(ready=>{
        navigator.locks.request(trainingStorage,()=>new Promise(done=>{window.releaseTestLock=done;ready()}));
      }));
      await a.evaluate(()=>document.querySelector('.answer').click());
      choose(b);
      await b.evaluate(()=>document.querySelector('#start').click());
      await a.evaluate(()=>window.releaseTestLock());
      await waitForAnswer(a);await waitForConflict(b);
      assert.equal((await draft(b)).revision,1);
      assert.equal((await draft(b)).answers[0],0);
    });
    await check('linked question, declined restart, saved position, score, incompatible draft',async(a,open)=>{
      await a.evaluate(()=>start([Q[0],Q[1],Q[2]]));
      await answer(a,0);await click(a,'#next');await a.waitForFunction(()=>i===1);
      await answer(a,0);await waitForAnswer(a);
      const saved=await draft(a);
      const b=await open('#priority-crossing');await answer(b,1);await click(b,'#next');await click(b,'#back');
      choose(b,false);await click(b,'#start');
      assert.deepEqual(await draft(a),saved);
      await a.close();await b.reload();await click(b,'#resume-training');await waitForAnswer(b);
      assert.deepEqual(await b.evaluate(()=>[i,score,missed.length,answered]),[1,1,1,true]);
      await click(b,'#next');await b.waitForFunction(()=>i===2);
      await answer(b,saved.keys[2]);await click(b,'#next');await click(b,'#back');
      assert.equal(await draft(b),null);assert.equal(await b.evaluate(()=>getStored('result')),'2 / 3');
      await b.evaluate(()=>setStored(trainingStorage,'{"schema":999}'));
      await b.reload();choose(b,false);await click(b,'#start');assert.deepEqual(await draft(b),{schema:999});
    });
    await check('two tabs editing an exam retain answers on different questions',async(a,open)=>{
      await click(a,'#exam');await click(a,'#begin-exam');await a.locator('#clock').waitFor();
      const b=await open();await click(b,'#exam');await b.locator('#clock').waitFor();
      for(let pos=0;pos<24;pos+=2){
        // Capture the first question's answer callback before the storage event re-renders it.
        await b.waitForFunction(n=>document.querySelector('#app small')?.textContent.includes((n+1)+'/30'),pos);
        await b.evaluate(()=>{window.firstAnswer=document.querySelector('[data-choice="2"]').onclick});
        await click(a,'#forward');await a.waitForFunction(n=>examData().active.position===n,pos+1);
        await Promise.all([a.evaluate(()=>document.querySelector('[data-choice="1"]').onclick()),b.evaluate(()=>window.firstAnswer())]);
        const expected=Array.from({length:pos+2},(_,i)=>i%2?1:2);
        for(const p of [a,b])await p.waitForFunction(v=>examData().active.answers.slice(0,v.length).join()===v.join(),expected);
        if(pos<22){await click(a,'#forward');await a.waitForFunction(n=>examData().active.position===n,pos+2)}
      }
      choose(a);await click(a,'#finish');await b.locator('#begin-exam').waitFor();
      assert.equal(await b.evaluate(()=>examData().history.length),1);
      assert.deepEqual(await b.evaluate(()=>examData().history[0].answers.slice(0,24)),Array.from({length:24},(_,i)=>i%2?1:2));
    });
    await check('real saved diagrams, 29 mistakes including blanks, missing ID, immutable history',async(a)=>{
      await a.evaluate(()=>{
        const active=newExam(Date.now());
        const ids=['concept-herd','pass-left-turn','priority-crossing'];
        active.ids=ids.concat(Q.map(q=>q.id).filter(id=>!ids.includes(id)).slice(0,27));
        active.questions=active.ids.map(id=>snapshotQuestion(Q.find(q=>q.id===id)));
        active.answers[0]=active.questions[0].key;
        active.answers[1]=(active.questions[1].key+1)%3;
        setStored(examStorage,JSON.stringify({active,history:[]}));
      });
      await click(a,'#exam');choose(a);await click(a,'#finish');await click(a,'summary');
      const history=await a.evaluate(()=>getStored(examStorage));
      const entry=JSON.parse(history).history[0];
      assert.equal(entry.mistakes.length,29);
      for(const q of entry.questions.slice(0,2)){
        assert.ok(q.illustration);
        const img=a.locator('details img[src="'+q.illustration.src+'"]').first();
        assert.equal(await img.getAttribute('alt'),q.illustration.alt);
        assert.ok(await img.evaluate(async el=>{el.loading='eager';await el.decode();return el.naturalWidth>0}));
      }
      await click(a,'details button');await a.locator('.answer').first().waitFor();
      assert.deepEqual((await draft(a)).ids,entry.mistakes);
      await answer(a,0);await waitForAnswer(a);await click(a,'#exit');
      assert.equal(await a.evaluate(()=>getStored(examStorage)),history);
      await a.evaluate(()=>{
        const data=examData(), entry=data.history[0];
        entry.ids[1]=entry.mistakes[0]=entry.questions[0].id='missing-id';
        setStored(examStorage,JSON.stringify(data));
      });
      await click(a,'#exam');await click(a,'summary');
      assert.match(await a.locator('details').innerText(),/отсутствует вопросов: 1/);
      assert.match(await a.locator('details button').innerText(),/28/);
    });
    await check('write denied throughout training, results, lessons, exam and history',async(a)=>{
      await a.evaluate(()=>{
        localStorage.setItem('mistake:concept-instructor','1');
        Storage.prototype.setItem=()=>{throw new DOMException('full','QuotaExceededError')};
        start([Q[0]]);
      });
      const warned=async()=>assert.ok(await a.locator('#storage-warning').isVisible());
      await warned();await answer(a,2);await waitForAnswer(a);await warned();
      await click(a,'#next');await a.locator('#back').waitFor();await warned();
      await click(a,'#back');await warned();
      assert.ok(await a.evaluate(()=>readErrors().includes('concept-instructor')&&readErrors().includes('concept-herd')));
      await click(a,'#lessons');await warned();await click(a,'[data-lesson="5"]');await warned();await click(a,'#back');
      await click(a,'#exam');await click(a,'#begin-exam');await a.locator('#clock').waitFor();await warned();
      await click(a,'[data-choice="2"]');await a.waitForFunction(()=>examData().active.answers[0]===2);
      choose(a);await click(a,'#finish');await a.locator('summary').waitFor();await warned();
      assert.equal(await a.evaluate(()=>localStorage.getItem(examStorage)),null);
    });
    await check('failed backup preserves original and gives a truthful message',async(a)=>{
      await a.evaluate(()=>{
        localStorage.setItem(examStorage,'broken');
        Storage.prototype.setItem=()=>{throw new DOMException('full','QuotaExceededError')};
      });
      await click(a,'#exam');await a.locator('#begin-exam').waitFor();
      assert.match(await a.locator('#app').innerText(),/Не удалось записать резервную копию/);
      assert.equal(await a.evaluate(()=>localStorage.getItem(examStorage)),'broken');
    });
    for(const api of ['locks','indexedDB']){
      await check('stale tab is rejected without '+api,async(a,open)=>{
        const disable=p=>p.evaluate(name=>{
          Object.defineProperty(name==='locks'?navigator:window,name,{value:undefined});
        },api);
        await disable(a);
        await click(a,'#start');await a.locator('.answer').first().waitFor();
        const b=await open();await disable(b);
        await click(b,'#resume-training');
        await answer(a,0);await waitForAnswer(a);
        await answer(b,2);await waitForConflict(b);
        assert.equal((await draft(b)).answers[0],0);
        assert.equal(await b.evaluate(()=>getStored('mistake:concept-herd')),'0');
      });
    }
    await check('speech cancellation, unavailable API and all practice links',async(a)=>{
      await click(a,'#lessons');await click(a,'[data-lesson="5"]');
      const ids=await a.locator('#app a[href^="#"]').evaluateAll(links=>links.map(l=>l.hash.slice(1)));
      assert.equal(ids.length,8);
      for(const id of ids){
        await a.goto(base+'#'+id);
        await a.waitForFunction(id=>items.length===1&&items[0].id===id,id);
      }
      await a.evaluate(()=>{
        window.speechCalls=[];
        Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{
          cancel(){speechCalls.push('cancel')},speak(u){speechCalls.push(u.lang)}
        }});
        start(Q.slice(0,2));
      });
      await click(a,'#voice');await answer(a,0);await click(a,'#next');await a.waitForFunction(()=>i===1);
      assert.deepEqual(await a.evaluate(()=>speechCalls.slice(-2)),['es-ES','cancel']);
      await click(a,'#voice');await click(a,'#exit');
      assert.deepEqual(await a.evaluate(()=>speechCalls.slice(-2)),['es-ES','cancel']);
      await a.evaluate(()=>{Object.defineProperty(window,'speechSynthesis',{value:undefined});start([Q[0]])});
      assert.ok(await a.locator('#voice').isHidden());
    });
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
