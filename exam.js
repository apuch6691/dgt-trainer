// The active attempt and its history share one storage write on completion.
const examStorage = 'category-b-exams-v1';
let examClock;
let examScreen = false;

function shuffled(values) {
  const copy = [...values];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function examTopic(id) {
  if (id === 'driver-phone') return 9;
  return Number(Object.keys(lessonQuestions).find(key => lessonQuestions[key].some(q => q.id === id)));
}

function newExam(now) {
  const groups = new Map();
  for (const q of shuffled(Q)) {
    const topic = examTopic(q.id);
    if (!groups.has(topic)) groups.set(topic, []);
    groups.get(topic).push(q.id);
  }
  const ids = [];
  while (ids.length < 30) {
    for (const group of shuffled(groups.values())) {
      if (group.length) ids.push(group.pop());
      if (ids.length === 30) break;
    }
  }
  return {token: crypto.randomUUID(), ids: shuffled(ids), answers: Array(30).fill(null),
    position: 0, deadline: now + 30 * 60000};
}

function examData() {
  const raw = getStored(examStorage);
  if (!raw) return {active: null, history: []};
  const data = JSON.parse(raw);
  if (!Array.isArray(data.history)) throw Error('Invalid exam history');
  return data;
}

function examMistakes(attempt) {
  return attempt.ids.filter((id, i) => attempt.answers[i] !== Q.find(q => q.id === id)?.[5]);
}

async function changeExam(action, token, update) {
  function apply() {
    const data = examData();
    const now = Date.now();
    if (!data.active && action === 'start') data.active = newExam(now);
    const attempt = data.active;
    if (attempt && (attempt.deadline <= now || (action === 'finish' && attempt.token === token))) {
      data.history.unshift({...attempt, finished: Math.min(now, attempt.deadline), mistakes: examMistakes(attempt)});
      data.active = null;
    } else if (attempt && attempt.token === token && update) {
      update(attempt);
    }
    setStored(examStorage, JSON.stringify(data));
    renderExam(data);
  }
  try {
    if (navigator.locks) await navigator.locks.request(examStorage, apply);
    else apply();
  } catch {
    stopExamClock();
    app.innerHTML = '<p>Не удалось прочитать экзаменационную попытку. Сохранённая запись оставлена на устройстве.</p><button id="exam-home">Главная</button>';
    document.getElementById('exam-home').onclick = home;
  }
}

function stopExamClock() {
  clearInterval(examClock);
  examScreen = false;
}

function renderExam(data) {
  stopExamClock();
  examScreen = true;
  const attempt = data.active;
  if (!attempt) {
    app.innerHTML = '<h2>Пробный экзамен B</h2><p>30 вопросов на испанском · 30 минут · допустимо 3 ошибки. Пропущенный вопрос считается ошибкой.</p>'
      + '<button id="begin-exam">Начать экзамен</button><button id="exam-home">Главная</button><h3>История попыток</h3>';
    document.getElementById('begin-exam').onclick = () => changeExam('start');
    for (const entry of data.history) {
      const details = document.createElement('details');
      const summary = document.createElement('summary');
      summary.textContent = new Date(entry.finished).toLocaleString('ru') + ' · ' +
        (entry.mistakes.length <= 3 ? 'Сдан' : 'Не сдан') + ' · ошибок: ' + entry.mistakes.length;
      details.append(summary);
      for (const id of entry.mistakes) {
        const q = Q.find(item => item.id === id);
        if (!q) continue;
        const p = document.createElement('p');
        const answer = entry.answers[entry.ids.indexOf(id)];
        p.textContent = L[examTopic(id)][0] + ' · ' + q[0] + ' · Ваш ответ: ' +
          (answer === null ? 'пропущен' : q[2 + answer]) + ' · Верно: ' + q[2 + q[5]] + '. ' + q[6];
        details.append(p);
      }
      app.append(details);
    }
  } else {
    const pos = attempt.position;
    const q = Q.find(item => item.id === attempt.ids[pos]);
    app.innerHTML = '<small>Экзамен · ' + (pos+1) + '/30 · <span id="clock"></span></small><h2 lang="es">' + q[0] + '</h2>'
      + (q.illustration ? '<img style="max-width:100%" src="'+q.illustration.src+'" alt="'+q.illustration.alt+'">' : '')
      + q.slice(2,5).map((text,n) => '<button lang="es" data-choice="'+n+'" aria-pressed="'+(attempt.answers[pos]===n)+'">'+(attempt.answers[pos]===n?'● ':'○ ')+text+'</button>').join('')
      + '<button id="previous">Назад</button><button id="forward">Далее</button><button id="finish">Завершить экзамен</button><button id="exam-home">Главная · таймер продолжится</button>';
    const modify = fn => changeExam('edit', attempt.token, fn);
    document.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>modify(a=>{a.answers[pos]=Number(b.dataset.choice)}));
    for (const [id, delta] of [['previous',-1],['forward',1]]) {
      const button = document.getElementById(id);
      button.disabled = pos+delta < 0 || pos+delta >= 30;
      button.onclick = ()=>modify(a=>{a.position=pos+delta});
    }
    document.getElementById('finish').onclick = ()=>{
      const blanks = attempt.answers.filter(value=>value===null).length;
      if (confirm('Завершить экзамен? Без ответа: '+blanks+'.')) changeExam('finish',attempt.token);
    };
    const tick = ()=>{
      const left = Math.max(0, Math.ceil((attempt.deadline-Date.now())/1000));
      document.getElementById('clock').textContent = Math.floor(left/60)+':'+String(left%60).padStart(2,'0');
      if (!left) {stopExamClock();changeExam('expire',attempt.token);}
    };
    examClock = setInterval(tick, 500);
    tick();
  }
  document.getElementById('exam-home').onclick = ()=>{stopExamClock();home()};
}

window.addEventListener?.('storage', event=>{
  if (event.key === examStorage && examScreen) renderExam(examData());
});
