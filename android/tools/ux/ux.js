/* Independent, isolated navigation prototype for the existing verified DGT bank.
   The production PWA and existing Android storage are not modified. */
(() => {
  'use strict';
  const BANK = new Map(Q.map(q=>[q.id,q]));
  const ALL = Q.map(q=>q.id);
  const CHAPTERS = L.map((l,i)=>({name:l[0],es:l[1],glossary:l[2],ids:(lessonQuestions[i]||[]).map(q=>q.id),i}));
  const TICKETS = Array.from({length:Math.ceil(ALL.length/30)},(_,i)=>ALL.slice(i*30,i*30+30));
  const KEY = 'dgt-ux-prototype-v1';
  const $ = id=>document.getElementById(id);
  const esc = v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const attr = esc;
  const asset = src=>{const [file,fragment]=src.split('#');return (window.DGT_UX_ASSETS?.[file]||file)+(fragment?'#'+fragment:'');};
  const isAnswer = v=>Number.isInteger(v)&&v>=0&&v<=2;
  const newState = ()=>({schema:1,theme:'light',answerMode:'confirm',favorites:[],last:{},sessions:{},history:[]});
  let state=newState(), writable=true, screen='home', currentKey=null, selected=null, translated=false, timer=null, returnScreen='home';
  function validIds(list){return Array.isArray(list)&&list.every(id=>BANK.has(id))&&new Set(list).size===list.length;}
  function validSession(s){return s&&['practice','exam'].includes(s.kind)&&validIds(s.ids)&&s.ids.length>0&&Array.isArray(s.answers)&&s.answers.length===s.ids.length&&s.answers.every(a=>a===null||isAnswer(a))&&Number.isInteger(s.pos)&&s.pos>=0&&s.pos<s.ids.length&&typeof s.title==='string'&&(s.kind!=='exam'||(s.ids.length===30&&Number.isSafeInteger(s.deadline)&&s.deadline>0&&['instant','confirm'].includes(s.mode)));}
  let previous=null;
  function snapshot(id){
    const q=BANK.get(id);
    return q ? [q[0],q[1],...q.slice(2,7),...(optionsRu[id]||[])] : null;
  }
  function archive(h){
    if(!h || !Array.isArray(h.ids)||!h.ids.length||!h.ids.every(id=>typeof id==='string')||
       new Set(h.ids).size!==h.ids.length||!Array.isArray(h.answers)||h.answers.length!==h.ids.length||
       !h.answers.every(a=>a===null||isAnswer(a))||typeof h.title!=='string'||
       !['practice','exam'].includes(h.kind)||!Number.isSafeInteger(h.finished))return null;
    const valid=Array.isArray(h.keys)&&h.keys.length===h.ids.length&&h.keys.every(v=>v===null||isAnswer(v));
    const keys=valid?h.keys:h.ids.map(id=>BANK.get(id)?.[5]??null);
    const copies=h.kind==='exam'?h.ids.map((id,i)=>{
      const row=h.copies?.[i];
      return Array.isArray(row)&&row.length===10&&row[5]===keys[i]&&row.every((v,j)=>j===5||typeof v==='string')?row:valid?null:snapshot(id);
    }):undefined;
    return {...h,keys,copies,legacy:!valid||!!h.legacy};
  }
  function load(){
    try{
      previous=localStorage.getItem(KEY);const data=JSON.parse(previous??'null');
      if(!data)return;
      if(data.schema!==1)throw Error('Unsupported prototype storage');
      state={...newState(),theme:data.theme==='dark'?'dark':'light',answerMode:data.answerMode==='instant'?'instant':'confirm',
        favorites:Array.isArray(data.favorites)?[...new Set(data.favorites.filter(id=>BANK.has(id)))]:[],
        last:{},sessions:{},history:[]};
      for(const [id,value] of Object.entries(data.last||{}))if(BANK.has(id)&&['correct','wrong','missed'].includes(value))state.last[id]=value;
      for(const [key,value] of Object.entries(data.sessions||{}))if(/^[a-z0-9:-]+$/.test(key)&&validSession(value))state.sessions[key]=value;
      if(Array.isArray(data.history))state.history=data.history.map(archive).filter(Boolean).slice(0,30);
      if(data.history?.length!==state.history.length||Object.keys(data.sessions||{}).length!==Object.keys(state.sessions).length){
        if(previous)localStorage.setItem(KEY+'-backup',previous);
      }
      if(data.history?.some(h=>!h?.keys))save();
    }catch{try{if(previous)localStorage.setItem(KEY+'-backup',previous);}catch{} writable=false;$('storage-warning').hidden=false;}
  }
  function save(){
    if(!writable)return;
    try{
      if(localStorage.getItem(KEY)!==previous)throw Error('Another window changed progress');
      const value=JSON.stringify(state);
      localStorage.setItem(KEY,value);
      previous=value;
    }catch{writable=false;$('storage-warning').hidden=false;}
  }
  function countCorrect(ids){return ids.filter(id=>state.last[id]==='correct').length;}
  function errors(){return ALL.filter(id=>['wrong','missed'].includes(state.last[id]));}
  function percent(c,t){return t?Math.round(100*c/t):0;}
  function meter(c,t){return '<div class="meter" role="progressbar" aria-valuenow="'+c+'" aria-valuemax="'+Math.max(1,t)+'" aria-valuemin="0"><span style="width:'+percent(c,t)+'%"></span></div>';}
  function icon(name){
    const paths={
      home:'M3 10 12 3l9 7v11h-6v-8H9v8H3Z',
      topics:'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1v15',
      practice:'M5 4h14v17H5z M8 12l3 3 5-6',
      exam:'M12 5a8 8 0 1 1 0 16 8 8 0 1 1 0-16M12 9v4l3 2M10 2h4',
      repeat:'M4 10a8 8 0 1 1 1 7M4 4v6h6',
      star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z',
      settings:'M3 7h6m4 0h8M3 17h10m4 0h4M9 4h4v6H9zM13 14h4v6h-4z',
      close:'M5 5l14 14M5 19 19 5',back:'M15 5l-7 7 7 7',more:'M9 5l7 7-7 7'
    };
    return '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>';
  }
  function glyph(name){return '<span class="glyph">'+icon(name)+'</span>';}
  function card(id,symbol,title,sub,primary=false){return '<button id="'+id+'" class="action-card '+(primary?'exam-card':'')+'">'+glyph(symbol)+'<span class="details"><b>'+title+'</b><small>'+sub+'</small></span><span class="arrow" aria-hidden="true">'+icon('more')+'</span></button>';}
  function button(id,text,cls='',attrs={}){
    const extra=Object.entries(attrs).filter(([,v])=>v!==false).map(([k,v])=>' '+k+'="'+attr(v)+'"').join('');
    return '<button id="'+id+'" class="'+cls+'"'+extra+'>'+text+'</button>';
  }

  function setClick(id,fn){const n=$(id);if(n)n.onclick=fn;}
  function stopTimer(){if(timer){clearInterval(timer);timer=null;}}
  function cancelSpeech(){window.dgtAndroid?.cancel();try{window.speechSynthesis?.cancel();}catch{}}
  function setTheme(){document.documentElement.dataset.theme=state.theme;}
  function top(title='',time=false){$('top').innerHTML=title?'<button id="nav-back" aria-label="Назад">'+icon('back')+'</button><div class="header-text">'+esc(title)+'</div>'+(time?'<span class="timer" id="clock" aria-label="Оставшееся время"></span>':'<button id="settings" aria-label="Настройки">'+icon('settings')+'</button>'):'<div class="brand"><img src="'+attr(asset('design/road-mark.png'))+'" alt="">DGT Trainer ES/RU</div><button id="settings" aria-label="Настройки">'+icon('settings')+'</button>';setClick('settings',()=>{returnScreen=screen;go('settings');});setClick('nav-back',()=>back());}
  function nav(active){$('bottom').hidden=false;$('bottom').innerHTML=[['home','home','Главная'],['topics','topics','Темы'],['practice','practice','Практика']].map(([id,icon,label])=>'<button data-nav="'+id+'" '+(active===id?'aria-current="page"':'')+'><span aria-hidden="true">'+glyph(icon)+'</span><span>'+label+'</span></button>').join('');$('bottom').querySelectorAll('button').forEach(b=>b.onclick=()=>go(b.dataset.nav));}
  function base(title,active='home',body=''){top(title);nav(active);const m=$('ux-main');m.className='';m.innerHTML=body;window.scrollTo(0,0);}
  function go(target){stopTimer();cancelSpeech();screen=target;selected=null;translated=false;currentKey=null;switch(target){case 'home':home();break;case 'tickets':tickets();break;case 'topics':topics(false);break;case 'practice':practice();break;case 'marathon':collection('marathon','Марафон',ALL,'Весь банк вопросов — в своём темпе.');break;case 'errors':collection('errors','Работа над ошибками',errors(),'Повторяйте вопросы, на которые ответили неправильно или пропустили на экзамене.');break;case 'favorites':collection('favorites','Избранное',state.favorites,'Сохранённые для повторения вопросы.');break;case 'progress':progress();break;case 'settings':settings();break;default:home();}}
  function home(){
    const n=countCorrect(ALL), ticketsDone=TICKETS.filter(ids=>countCorrect(ids)===ids.length).length;
    const pending=Object.entries(state.sessions).sort((a,b)=>(b[1].updated||0)-(a[1].updated||0));
    const next=pending.find(([k])=>/^(ticket|topic):/.test(k))||pending[0];
    const chapter=CHAPTERS.find(c=>countCorrect(c.ids)<c.ids.length);
    const title=next?'Продолжить · '+esc(next[1].title)+' · '+(next[1].pos+1)+' / '+next[1].ids.length:
      chapter?(n?'Продолжить':'Начать обучение')+' · Глава '+(chapter.i+1):'Перейти к практике';
    base('','home',`<section class="summary"><div class="eyebrow">Категория B · ES / RU</div>
      <button id="progress">Последний ответ верный <b>${n} / ${ALL.length}</b></button>
      ${meter(n,ALL.length)}<div class="metrics">
      ${button('errors','Ошибки · '+errors().length)}${button('tickets','Билеты · '+ticketsDone+' / '+TICKETS.length)}</div></section>
      ${button('resume',title,'primary wide route')}
      ${pending.length>1?button('pending','Все незавершённые · '+pending.length,'wide'):''}
      <h2 class="section-title">Разделы</h2>
      ${card('topics','topics','Учебные главы','Теория, словарь и практика')}
      ${card('exam','exam',state.sessions.exam?'Вернуться к экзамену':'Пробный экзамен','30 вопросов · 30 минут')}
      ${card('repeat','repeat','Повторение',errors().length+' ошибок · в избранном '+state.favorites.length)}
      <p class="muted small">Авторский тренажёр. Неофициальное приложение.</p>`);
    for(const id of ['tickets','topics','errors','progress'])setClick(id,()=>go(id));
    setClick('exam',examSetup);setClick('repeat',()=>go('practice'));
    setClick('resume',()=>next?openSession(next[0]):chapter?lesson(chapter.i):go('practice'));
    setClick('pending',()=>{
      dialog('<h2>Продолжить</h2>'+pending.map(([,s],i)=>button('p'+i,esc(s.title)+' · '+(s.pos+1)+' / '+s.ids.length)).join('')+button('dismiss','Закрыть'));
      pending.forEach(([key],i)=>setClick('p'+i,()=>{closeDialog();openSession(key);}));
      setClick('dismiss',closeDialog);
    });
  }
  function practice(){
    base('Практика','practice',card('exam','exam',state.sessions.exam?'Продолжить экзамен':'Пробный экзамен','30 вопросов · 30 минут',true)+
      '<h2 class="section-title">Повторение</h2>'+card('errors','repeat','Ошибки',errors().length+' к повторению')+
      card('favorites','star','Избранное',state.favorites.length+' сохранено')+
      '<h2 class="section-title">Тренировки</h2>'+card('tickets','practice','Учебные билеты',TICKETS.length+' подборки')+
      card('progress','topics','Прогресс и история','Результаты по темам и попыткам')+
      card('marathon','more','Марафон',ALL.length+' вопросов'));
    setClick('exam',examSetup);
    for(const id of ['errors','favorites','tickets','progress','marathon'])setClick(id,()=>go(id));
  }






  function tickets(){
    base('Учебные билеты','practice','<h1>Выберите билет</h1><p class="muted">Авторские подборки; по 30 вопросов, последний — '+(TICKETS.at(-1)?.length||0)+'.</p><div class="list">'+TICKETS.map((ids,i)=>{const c=countCorrect(ids),s=state.sessions['ticket:'+i];return '<button class="list-row '+(c===ids.length?'done':'')+'" data-ticket="'+i+'"><span class="n">'+(i+1)+'</span><span class="row-text"><b>Билет '+(i+1)+'</b><small>'+c+' / '+ids.length+' правильно'+(s?' · в процессе':'')+'</small></span><span class="ticket-meter"><span style="width:'+percent(c,ids.length)+'%"></span></span></button>';}).join('')+'</div>');
    document.querySelectorAll('[data-ticket]').forEach(b=>b.onclick=()=>beginPractice('ticket:'+b.dataset.ticket,'Билет '+(Number(b.dataset.ticket)+1),TICKETS[Number(b.dataset.ticket)]));
  }
  function topics(reference){
    base('Темы','topics','<h1>Учебные главы</h1><input id="topic-search" class="search" placeholder="Поиск по теме или термину" aria-label="Поиск по темам"><div class="list" id="topic-list"></div>');
    function draw(){const term=$('topic-search').value.toLowerCase().trim();$('topic-list').innerHTML=CHAPTERS.filter(c=>[c.name,c.es,c.glossary].join(' ').toLowerCase().includes(term)).map(c=>{const n=countCorrect(c.ids);return '<button class="list-row '+(n===c.ids.length&&n?'done':'')+'" data-topic="'+c.i+'"><span class="n">'+(c.i+1)+'</span><span class="row-text"><b>'+esc(c.name)+'</b><small>'+esc(c.es)+' · '+c.ids.length+' вопросов</small></span><span class="label">'+(n+'/'+c.ids.length)+meter(n,c.ids.length)+'</span></button>';}).join('')||'<p class="muted">Ничего не найдено.</p>';
      document.querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>{const c=CHAPTERS[Number(b.dataset.topic)];lesson(c.i);});}
    $('topic-search').oninput=draw;draw();
  }
  function officialLink(src,label){return typeof src==='string'&&/^https:\/\/(www\.)?(boe\.es|dgt\.es|sede\.dgt\.gob\.es)\//i.test(src)?'<a href="'+attr(src)+'" target="_blank" rel="noopener noreferrer">'+esc(label||'Официальный источник')+'</a>':'';}
  function lesson(i){screen='lesson';const c=CHAPTERS[i],item=curriculum[i];base(c.name,'topics','<article class="lesson"><div class="eyebrow">'+esc(c.es)+'</div><h1>'+esc(item?.title||c.name)+'</h1><details open><summary>Конспект</summary>'+(item?.paragraphs||[]).map(t=>'<p>'+esc(t)+'</p>').join('')+'</details><p class="glossary"><b>Словарь</b><br>'+esc(c.glossary)+'</p><p>'+officialLink(item?.source?.[0],item?.source?.[1])+'</p>'+button('lesson-practice','Тренироваться · '+c.ids.length+' вопросов','primary wide')+'</article>');setClick('lesson-practice',()=>beginPractice('topic:'+i,c.name,c.ids));}
  function collection(key,title,ids,description){const s=state.sessions[key],n=ids.length;base(title,'practice','<section class="sheet"><div class="eyebrow">Практика</div><h1>'+esc(title)+'</h1><div class="result-number">'+n+'</div><p>'+esc(description)+'</p>'+((key==='marathon')?meter(countCorrect(ids),n):'')+(s?'<p class="muted">Сохранённая подборка: '+s.answers.filter(a=>a!==null).length+' / '+s.ids.length+'</p>':'')+((s||n)?button('begin',s?'Продолжить':'Начать','primary wide'):'<p class="hint">Пока здесь нет вопросов.</p>')+'</section>');setClick('begin',()=>beginPractice(key,title,ids));}
  function beginPractice(key,title,ids){if(state.sessions[key])return openSession(key);if(!ids.length)return;state.sessions[key]={kind:'practice',ids:[...ids],answers:ids.map(()=>null),pos:0,title,updated:Date.now(),mode:'instant'};save();openSession(key);}
  function dialog(body){const el=$('overlay');el.innerHTML='<section class="dialog" role="dialog" aria-modal="true">'+body+'</section>';el.hidden=false;el.querySelector('input,button')?.focus();}
  function closeDialog(){$('overlay').hidden=true;$('overlay').innerHTML='';}
  function shuffle(list){const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
  function examSetup(){if(state.sessions.exam)return openSession('exam');if(ALL.length<30)return;dialog('<h2>Режим экзамена</h2><p class="muted">30 вопросов, 30 минут. Результат и объяснения — после завершения.</p><label><input type="radio" name="answer-mode" value="instant" '+(state.answerMode==='instant'?'checked':'')+'><span><b>Одно нажатие</b><small>Сразу сохранить ответ и перейти дальше.</small></span></label><label><input type="radio" name="answer-mode" value="confirm" '+(state.answerMode==='confirm'?'checked':'')+'><span><b>С подтверждением</b><small>Выбрать вариант, затем подтвердить.</small></span></label>'+button('start-exam','Начать экзамен','primary')+button('cancel-dialog','Отмена'));
    setClick('cancel-dialog',closeDialog);setClick('start-exam',()=>{const mode=document.querySelector('[name="answer-mode"]:checked').value;state.answerMode=mode;const initial=CHAPTERS.filter(c=>c.ids.length).map(c=>shuffle(c.ids)[0]);const ids=shuffle([...initial,...shuffle(ALL.filter(id=>!initial.includes(id))).slice(0,30-initial.length)]);state.sessions.exam={kind:'exam',ids,answers:ids.map(()=>null),pos:0,title:'Пробный экзамен',updated:Date.now(),deadline:Date.now()+30*60000,mode};closeDialog();save();openSession('exam');});}
  function openSession(key){const s=state.sessions[key];if(!validSession(s))return go('home');stopTimer();cancelSpeech();screen='question';currentKey=key;selected=null;translated=false;if(s.kind==='exam'&&Date.now()>=s.deadline)return finishSession(true);renderQuestion(true);if(s.kind==='exam'){tick();timer=setInterval(tick,1000);}}
  function tick(){const s=state.sessions[currentKey];if(!s||s.kind!=='exam')return stopTimer();const remain=Math.max(0,Math.ceil((s.deadline-Date.now())/1000));if($('clock'))$('clock').textContent=String(Math.floor(remain/60)).padStart(2,'0')+':'+String(remain%60).padStart(2,'0');if(!remain)finishSession(true);}
  function navigate(pos){const s=state.sessions[currentKey];if(!s||pos<0||pos>=s.ids.length)return;cancelSpeech();s.pos=pos;s.updated=Date.now();selected=null;translated=false;save();renderQuestion(true);}
  function commit(n){const s=state.sessions[currentKey];if(!s||!isAnswer(n))return;if(s.kind==='exam'&&Date.now()>=s.deadline)return finishSession(true);if(s.kind==='practice'&&s.answers[s.pos]!==null)return;const q=BANK.get(s.ids[s.pos]);s.answers[s.pos]=n;s.updated=Date.now();if(s.kind==='practice')state.last[q.id]=n===q[5]?'correct':'wrong';selected=null;if(s.kind==='exam'){const after=s.answers.findIndex((a,i)=>i>s.pos&&a===null);const next=after>=0?after:s.answers.indexOf(null);if(next>=0)return navigate(next);}save();renderQuestion(false);}
  function speak(q){const msg=[q[0],...q.slice(2,5)].join('. ');cancelSpeech();if(window.dgtAndroid?.available()){window.dgtAndroid.speak(msg);return;}try{if(window.speechSynthesis&&window.SpeechSynthesisUtterance){const u=new SpeechSynthesisUtterance(msg);u.lang='es-ES';const voice=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('es')&&v.localService);if(voice)u.voice=voice;else return;window.speechSynthesis.speak(u);}}catch{}}
  function renderQuestion(scroll){const s=state.sessions[currentKey];if(!s)return go('home');const exam=s.kind==='exam',q=BANK.get(s.ids[s.pos]),answer=s.answers[s.pos],locked=!exam&&answer!==null,fav=state.favorites.includes(q.id);
    $('bottom').hidden=true;
    $('top').innerHTML=button('nav-back',icon('close'),'',{'aria-label':'Закрыть'})+
      button('counter','Вопрос '+(s.pos+1)+' / '+s.ids.length,'question-counter',{'aria-haspopup':'dialog'})+
      (exam?'<span class="timer" id="clock"></span>':'')+
      button('favorite',icon('star'),'fav',{'aria-pressed':String(fav),'aria-label':'Избранное'});
    setClick('nav-back',back);
    setClick('counter',()=>{
      dialog('<h2>Выберите вопрос</h2>'+button('dismiss','Закрыть')+'<div class="numbers">'+numbers()+'</div>');
      setClick('dismiss',closeDialog);
      document.querySelectorAll('[data-number]').forEach(b=>b.onclick=()=>{closeDialog();navigate(Number(b.dataset.number));});
      $('overlay').querySelector('.current')?.scrollIntoView?.({block:'center'});
    });
    const chapter=CHAPTERS.find(c=>c.ids.includes(q.id));
    const numbers=()=>s.ids.map((id,i)=>{const a=s.answers[i];return '<button class="q-number '+(i===s.pos?'current ':'')+(a===null?'':exam?'answered':a===BANK.get(id)[5]?'good':'wrong')+'" data-number="'+i+'" '+(i===s.pos?'aria-current="true"':'')+' aria-label="Вопрос '+(i+1)+'">'+(i+1)+'</button>';}).join('');
    const image=q.illustration?'<img class="q-image" src="'+attr(asset(q.illustration.src))+'" alt="'+attr(locked?q.illustration.alt:'Иллюстрация к заданию')+'">':'';
    const feedback=locked?'<div class="q-feedback" role="status"><strong style="color:var('+(answer===q[5]?'--green-ink':'--red-ink')+')">'+(answer===q[5]?'Правильно':'Неверно. Верный ответ: '+['A','B','C'][q[5]])+'</strong><p>'+esc(q[6])+'</p>'+officialLink(editorialRecords[q.id]?.source,editorialRecords[q.id]?.article)+'</div>':'';
    let body=meter(s.pos+1,s.ids.length)+image+'<h1 class="question-title" lang="es">'+esc(q[0])+'</h1><div class="q-actions-inline">'+(exam?'':button('translate',translated?'Скрыть':'Перевод')+(window.dgtAndroid?.available()||window.speechSynthesis?button('speak','Озвучить'):'')+(chapter?button('hint','Шпаргалка'):''))+'</div>'+(translated?'<div class="translation">'+esc(q[1])+'</div>':'')+'<div class="answers">'+q.slice(2,5).map((v,n)=>'<button data-answer="'+n+'" class="choice '+(locked?(n===q[5]?'correct':n===answer?'incorrect':''):n===(selected??answer)?'sel':'')+'" '+(locked?'disabled':'')+' aria-pressed="'+(n===(selected??answer))+'"><span class="letter">'+['A','B','C'][n]+'</span><span class="copy"><span lang="es">'+esc(v)+'</span>'+(translated?'<span class="ru-choice">'+esc(optionsRu[q.id]?.[n])+'</span>':'')+'</span></button>').join('')+'</div>'+feedback;
    const confirming=exam&&s.mode==='confirm'&&selected!==null,complete=s.answers.every(a=>a!==null);
    const next=s.pos===s.ids.length-1?s.answers.indexOf(null):s.pos+1;
    body+='<div class="q-controls">'+button('prev',icon('back'),'',{disabled:s.pos===0,'aria-label':'Предыдущий'})+
      (confirming?button('confirm-answer','Подтвердить ответ','primary'):button('next',complete?'Завершить':s.pos===s.ids.length-1?'К пропуску':'Далее','primary',{disabled:!complete&&next===s.pos}))+
      button('forward',icon('more'),'',{disabled:s.pos===s.ids.length-1,'aria-label':'Следующий'})+'</div>'+
      button('finish-session',exam?'Завершить экзамен':complete?'Завершить тренировку':'Сохранить и выйти','wide finish-row',{disabled:confirming});
    const m=$('ux-main');m.className='q-main';m.innerHTML=body;
    setClick('hint',()=>{
      const item=curriculum[chapter.i];
      dialog('<h2>'+esc(chapter.name)+'</h2>'+button('dismiss','Вернуться к вопросу','primary')+
        (item?.paragraphs||[]).map(t=>'<p>'+esc(t)+'</p>').join('')+'<p class="glossary">'+esc(chapter.glossary)+'</p>');
      setClick('dismiss',closeDialog);
    });
    document.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{const n=Number(b.dataset.answer);if(exam&&s.mode==='confirm'){selected=n;renderQuestion(false);}else commit(n);});
    setClick('translate',()=>{translated=!translated;renderQuestion(false);});setClick('speak',()=>speak(q));setClick('favorite',()=>{state.favorites=fav?state.favorites.filter(id=>id!==q.id):[...state.favorites,q.id];save();renderQuestion(false);});
    setClick('confirm-answer',()=>{if(selected!==null)commit(selected);});
    setClick('prev',()=>navigate(s.pos-1));setClick('forward',()=>navigate(s.pos+1));
    setClick('next',()=>complete?finishSession(false):navigate(next));
    setClick('finish-session',()=>{if(!exam&&!s.answers.every(a=>a!==null))return go('home');if(exam&&s.answers.some(a=>a===null)){dialog('<h2>Завершить экзамен?</h2><p>Без ответа: '+s.answers.filter(a=>a===null).length+'. Они будут засчитаны как ошибки.</p>'+button('finish-yes','Завершить','primary')+button('finish-no','Продолжить'));setClick('finish-yes',()=>{closeDialog();finishSession(false);});setClick('finish-no',closeDialog);}else finishSession(false);});
    if(exam)tick();if(scroll)window.scrollTo(0,0);
  }
  function finishSession(expired){const s=state.sessions[currentKey];if(!s)return;stopTimer();closeDialog();cancelSpeech();const h=archive({kind:s.kind,title:s.title,ids:[...s.ids],answers:[...s.answers],finished:Date.now(),expired:!!expired});if(s.kind==='exam')for(let i=0;i<h.ids.length;i++){const a=h.answers[i];state.last[h.ids[i]]=a===null?'missed':a===BANK.get(h.ids[i])[5]?'correct':'wrong';}delete state.sessions[currentKey];state.history=[h,...state.history].slice(0,30);save();currentKey=null;result(h);}
  function result(h){screen='result';if(h.keys.includes(null))return base('Архив','practice','<h1>'+esc(h.title)+'</h1><p>Часть вопросов недоступна. Точный результат восстановить нельзя.</p>');const wrong=h.ids.filter((id,i)=>h.answers[i]!==h.keys[i]),c=h.ids.length-wrong.length;const exam=h.kind==='exam';base('Результат','home','<section class="sheet"><div class="eyebrow">'+esc(h.title)+'</div><h1 class="result-status">'+(exam?(wrong.length<=3?'Тренировочный экзамен пройден':'Нужно ещё потренироваться'):'Тренировка завершена')+'</h1><div class="result-number">'+c+' / '+h.ids.length+'</div>'+meter(c,h.ids.length)+'<p>Ошибок и пропусков: '+wrong.length+'</p>'+(h.expired?'<p class="hint">Время вышло.</p>':'')+(h.legacy?'<p>Старая попытка. Ключи восстановлены по базе при переносе.</p>':'')+(wrong.some(id=>BANK.has(id))?button('review','Повторить ошибки','primary wide'):'')+button('home-result','На главную','wide finish-row')+'</section>'+(h.copies||[]).map((q,i)=>q?'<details class="sheet"><summary>'+(i+1)+'. '+esc(q[0])+'</summary><p>'+esc(q[1])+'</p>'+q.slice(2,5).map((v,j)=>'<p>'+esc(v)+' · '+esc(q[7+j])+(h.answers[i]===j?' (ваш ответ)':'')+(h.keys[i]===j?' (верно)':'')+'</p>').join('')+'<p>'+esc(q[6])+'</p></details>':'').join(''));setClick('home-result',()=>go('home'));setClick('review',()=>beginPractice('review:'+h.finished,'Повторение ошибок',wrong.filter(id=>BANK.has(id))));}
  function progress(){const n=countCorrect(ALL);base('Ваш прогресс','progress','<section class="sheet"><h1>'+n+' / '+ALL.length+'</h1><p class="muted">Вопросы с последним правильным ответом</p>'+meter(n,ALL.length)+'</section><h2 class="section-title">По темам</h2><div class="list">'+CHAPTERS.map(c=>'<button data-study="'+c.i+'" class="sheet"><b>'+esc(c.name)+'</b><p class="muted">'+countCorrect(c.ids)+' / '+c.ids.length+'</p>'+meter(countCorrect(c.ids),c.ids.length)+'</button>').join('')+'</div><h2 class="section-title">Последние результаты</h2>'+(state.history.length?'<div class="list">'+state.history.map((h,i)=>'<button class="list-row" data-result="'+i+'"><span class="row-text"><b>'+esc(h.title)+'</b><small>'+new Date(h.finished).toLocaleDateString('ru-RU')+'</small></span><span class="label">'+(h.keys.includes(null)?'—':h.ids.filter((id,j)=>h.answers[j]===h.keys[j]).length)+'/'+h.ids.length+'</span></button>').join('')+'</div>':'<p class="muted">Здесь будут завершённые тренировки и экзамены.</p>'));document.querySelectorAll('[data-study]').forEach(b=>b.onclick=()=>{const c=CHAPTERS[+b.dataset.study];beginPractice('topic:'+c.i,c.name,c.ids);});document.querySelectorAll('[data-result]').forEach(b=>b.onclick=()=>result(state.history[Number(b.dataset.result)]));}
  function settings(){base('Настройки','home','<section class="sheet"><h1>Настройки</h1><div class="settings-row"><label for="theme">Оформление</label><select id="theme"><option value="light">Светлое</option><option value="dark">Тёмное</option></select></div><div class="settings-row"><label for="answer-mode">Экзамен</label><select id="answer-mode"><option value="confirm">Подтверждение</option><option value="instant">Одно нажатие</option></select></div><p class="muted" style="margin-top:15px">Дизайн-прототип. Прогресс сохраняется отдельно от основной версии, только в этом браузере или установке.</p></section>');$('theme').value=state.theme;$('theme').onchange=e=>{state.theme=e.target.value;setTheme();save();};$('answer-mode').value=state.answerMode;$('answer-mode').onchange=e=>{state.answerMode=e.target.value;save();};}
  function back(){if(!$('overlay').hidden){closeDialog();return true;}if(screen==='home')return false;if(screen==='lesson'){go('topics');return true;}if(screen==='settings'){go(returnScreen==='question'?'home':returnScreen);return true;}go('home');return true;}
  window.dgtUxBack=back;
  if(!window.dgtAndroidBack)window.dgtAndroidBack=back;
  $('overlay').onclick=e=>{if(e.target===$('overlay'))closeDialog();};
  window.addEventListener('keydown',e=>{if(e.key==='Escape')back();});
  load();setTheme();go('home');
})();
