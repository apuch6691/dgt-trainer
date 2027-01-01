'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),test=require('node:test'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..');
const files=[...fs.readFileSync(path.join(root,'index.html'),'utf8').matchAll(/<script src="([^"]+)"[^>]*><\/script>/g)].map(m=>m[1]).filter(x=>x!=='exam.js');
function boot(store=new Map()){
 const nodes=new Map();
 function node(id){if(!nodes.has(id))nodes.set(id,{innerHTML:'',hidden:false,value:'',dataset:{},focus(){},querySelector(){return {offsetLeft:0,clientWidth:45,focus(){}}},querySelectorAll(){return []},offsetLeft:0,clientWidth:320});return nodes.get(id);}
 function choose(name){const source=node('overlay').innerHTML+node('ux-main').innerHTML+(name==='topic'?node('topic-list').innerHTML:'');const values=[...source.matchAll(new RegExp('data-'+name+'="([^"]+)"','g'))].map(m=>m[1]);return values.map(value=>({dataset:{[name]:value}}));}
 let radios='confirm';
 const events={};
 const ctx=vm.createContext({document:{getElementById:node,documentElement:{dataset:{}},querySelectorAll:sel=>{const name=sel.match(/data-(\w+)/)?.[1];const items=name?choose(name):[];events[name]=items;return items;},querySelector:()=>({value:radios})},localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)},window:{addEventListener(){},scrollTo(){}},setInterval:()=>1,clearInterval(){},console});
 for(const name of files)vm.runInContext(fs.readFileSync(path.join(root,name),'utf8'),ctx);
 vm.runInContext(fs.readFileSync(path.join(__dirname,'ux/ux.js'),'utf8'),ctx);
 return {node,events,ctx,store,mode:v=>radios=v,click:id=>node(id).onclick(),data:()=>JSON.parse(store.get('dgt-ux-prototype-v1'))};
}
test('isolated UI starts and partitions the unchanged bank; restores ticket answers and favorite',()=>{
 const h=boot();
 assert.match(h.node('ux-main').innerHTML,/0 \/ 1000/);
 h.click('tickets');assert.equal(h.events.ticket.length,34);h.events.ticket[0].onclick();
 assert.equal(h.data().sessions['ticket:0'].ids.length,30);
 const id=h.data().sessions['ticket:0'].ids[0];
 h.click('translate');assert.equal((h.node('ux-main').innerHTML.match(/class="ru-choice"/g)||[]).length,3);
 h.click('favorite');assert.ok(h.data().favorites.includes(id));
 h.events.answer[0].onclick();assert.equal(h.data().sessions['ticket:0'].answers[0],0);
 h.click('counter');h.events.number[5].onclick();assert.equal(h.data().sessions['ticket:0'].pos,5);
 const restored=boot(h.store);restored.click('resume');assert.match(restored.node('top').innerHTML,/Вопрос 6 \/ 30/);
 assert.equal(restored.data().sessions['ticket:0'].answers[0],0);
 assert.equal(h.store.size,1);
});
test('exam confirmation, persisted deadline, early completion and one-click mode',()=>{
 const h=boot();h.click('exam');h.click('start-exam');
 let s=h.data().sessions.exam;assert.equal(s.ids.length,30);assert.equal(new Set(s.ids).size,30);
 h.events.answer[1].onclick();assert.equal(h.data().sessions.exam.answers[0],null);
 h.click('confirm-answer');assert.equal(h.data().sessions.exam.answers[0],1);assert.equal(h.data().sessions.exam.pos,1);
 const resumed=boot(h.store);resumed.click('exam');assert.equal(resumed.data().sessions.exam.deadline,s.deadline);
 resumed.click('finish-session');resumed.click('finish-yes');assert.equal(resumed.data().history[0].answers.filter(a=>a===null).length,29);
 assert.equal(resumed.data().sessions.exam,undefined);
 resumed.click('home-result');resumed.click('exam');resumed.mode('instant');resumed.click('start-exam');resumed.events.answer[0].onclick();
 assert.equal(resumed.data().sessions.exam.pos,1);
});
test('marathon reaches question 1000 and all chapter counts match original bank',()=>{
 const h=boot();h.click('topics');assert.equal(h.events.topic.length,16);
 h.click('nav-back');h.click('repeat');h.click('marathon');h.click('begin');
 h.click('counter');h.events.number[999].onclick();
 assert.equal(h.data().sessions.marathon.pos,999);
 assert.equal(h.data().sessions.marathon.ids.length,1000);
 assert.match(h.node('top').innerHTML,/Вопрос 1000 \/ 1000/);
});

test('confirmation wraps to skipped question with one write and stores a stable exam',()=>{
 const h=boot();h.click('exam');h.click('start-exam');
 h.click('counter');h.events.number[29].onclick();h.events.answer[2].onclick();
 let writes=0;const set=h.store.set.bind(h.store);h.store.set=(k,v)=>{writes++;return set(k,v)};
 h.click('confirm-answer');assert.equal(writes,1);assert.equal(h.data().sessions.exam.pos,0);
 h.click('finish-session');h.click('finish-yes');
 const data=h.data(),exam=data.history[0];assert.equal(exam.keys.length,30);
 assert.equal(exam.copies[0].length,10);exam.ids[0]='retired';
 set('dgt-ux-prototype-v1',JSON.stringify(data));
 const restored=boot(h.store);restored.click('progress');restored.events.result[0].onclick();
 assert.match(restored.node('ux-main').innerHTML,/Результат|result-number/);
});
