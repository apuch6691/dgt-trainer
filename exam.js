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
  return editorialRecords[id].chapter;
}

function newExam(now) {
  if (new Set(Q.map(q => q.id)).size < 30) return null;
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
  let saved;
  try { saved = JSON.parse(raw); } catch { saved = null; }
  const history = Array.isArray(saved?.history) ? saved.history.filter(validExamResult) : [];
  const active = saved?.active ?? null;
  const validActive = active === null || (
    validExamSheet(active) && typeof active.token === 'string' && active.token.length > 0 &&
    Number.isSafeInteger(active.deadline) && active.deadline > 0
  );
  const positionValid = !active || (Number.isInteger(active.position) && active.position >= 0 && active.position < 30);
  const damaged = !Array.isArray(saved?.history) || history.length !== saved.history.length || !validActive || !positionValid;
  if (active && validActive && !positionValid) active.position = 0;
  const unavailable = Boolean(active && validActive && active.ids.some(id => !Q.some(q => q.id === id)));
  return {active: validActive ? active : null, history, damaged, unavailable};
}

function validExamSheet(entry) {
  return Array.isArray(entry?.ids) && entry.ids.length === 30 &&
    new Set(entry.ids).size === 30 && entry.ids.every(id => typeof id === 'string' && id.length > 0) &&
    Array.isArray(entry.answers) && entry.answers.length === 30 &&
    entry.answers.every(value => value === null || (Number.isInteger(value) && value >= 0 && value <= 2));
}

function validExamResult(entry) {
  return validExamSheet(entry) && Number.isFinite(new Date(entry.finished).getTime()) &&
    Number.isSafeInteger(entry.finished) && Array.isArray(entry.mistakes) &&
    new Set(entry.mistakes).size === entry.mistakes.length &&
    entry.mistakes.every(id => entry.ids.includes(id));
}

function examMistakes(attempt) {
  return attempt.ids.filter((id, i) => attempt.answers[i] !== Q.find(q => q.id === id)?.[5]);
}

async function changeExam(action, token, update) {
  if (action === 'open') examScreen = true;
  function apply() {
    if (!examScreen) return;
    const data = examData();
    const now = Date.now();
    let changed = false;
    let notice = '';
    if (data.unavailable) {
      if (action !== 'archive' || token !== data.active.token) {
        stopExamClock();
        examScreen = true;
        app.innerHTML = '<p>В этой попытке есть вопросы из другой версии. Обновите приложение, чтобы продолжить, или сохраните попытку в архив и начните заново.</p><button id="archive-exam">Перенести попытку в архив</button><button id="exam-home">Главная</button>';
        document.getElementById('archive-exam').onclick = () => {
          if (confirm('Перенести незавершённую попытку в архив на устройстве?')) changeExam('archive', data.active.token);
        };
        document.getElementById('exam-home').onclick = () => {stopExamClock();home()};
        return;
      }
      data.active = null;
      data.damaged = true;
    }
    if (data.damaged) {
      // Keep the entire original, including unknown future IDs, before saving a repaired record.
      setStored(examStorage + '-backup-' + crypto.randomUUID(), getStored(examStorage));
      notice = 'Сохранённые данные восстановлены. Исходная запись оставлена в резервной копии на устройстве.';
      changed = true;
    }
    if (!data.active && action === 'start') {
      data.active = newExam(now);
      changed = Boolean(data.active) || changed;
      if (!data.active) notice = 'Для экзамена нужно не менее 30 разных вопросов.';
    }
    const attempt = data.active;
    if (attempt && (attempt.deadline <= now || (action === 'finish' && attempt.token === token))) {
      data.history.unshift({...attempt, finished: Math.min(now, attempt.deadline), mistakes: examMistakes(attempt)});
      data.active = null;
      changed = true;
    } else if (attempt && attempt.token === token && update) {
      update(attempt);
      changed = true;
    }
    if (changed) setStored(examStorage, JSON.stringify({active: data.active, history: data.history}));
    renderExam(data, notice);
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

function renderExam(data, notice = '') {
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
    const unanswered = [];
    attempt.answers.forEach((value,i) => {if (value === null) unanswered.push(i);});
    app.innerHTML = '<small>Экзамен · ' + (pos+1) + '/30 · <span id="clock"></span></small><h2 lang="es">' + q[0] + '</h2>'
      + (q.illustration ? '<img src="'+q.illustration.src+'" alt="'+q.illustration.alt+'">' : '')
      + q.slice(2,5).map((text,n) => '<button lang="es" data-choice="'+n+'" aria-pressed="'+(attempt.answers[pos]===n)+'">'+(attempt.answers[pos]===n?'● ':'○ ')+text+'</button>').join('')
      + '<button id="previous">Назад</button><button id="forward">Далее</button>'
      + (unanswered.length ? '<details><summary>Без ответа (' + unanswered.length + ')</summary>' +
        unanswered.map(i => '<button data-jump="'+i+'">Вопрос '+(i+1)+'</button>').join('') + '</details>' : '')
      + '<button id="finish">Завершить экзамен</button><button id="exam-home">Главная · таймер продолжится</button>';
    const modify = fn => changeExam('edit', attempt.token, fn);
    document.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>modify(a=>{a.answers[pos]=Number(b.dataset.choice)}));
    document.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>modify(a=>{a.position=Number(b.dataset.jump)}));
    for (const [id, delta] of [['previous',-1],['forward',1]]) {
      const button = document.getElementById(id);
      button.disabled = pos+delta < 0 || pos+delta >= 30;
      button.onclick = ()=>modify(a=>{a.position=pos+delta});
    }
    document.getElementById('finish').onclick = ()=>{
      const blanks = attempt.answers.filter(value=>value===null).length;
      if (confirm('Завершить экзамен? Без ответа: '+blanks+'.')) changeExam('finish',attempt.token);
    };
    const clock = document.getElementById('clock');
    const tick = ()=>{
      if (document.getElementById('clock') !== clock) {
        clearInterval(interval);
        return;
      }
      const left = Math.max(0, Math.ceil((attempt.deadline-Date.now())/1000));
      clock.textContent = Math.floor(left/60)+':'+String(left%60).padStart(2,'0');
      if (!left) {clearInterval(interval);changeExam('expire',attempt.token);}
    };
    const interval = setInterval(tick, 500);
    examClock = interval;
    tick();
  }
  if (notice) {
    const message = document.createElement('p');
    message.setAttribute('role','status');
    message.textContent = notice;
    app.prepend(message);
  }
  document.getElementById('exam-home').onclick = ()=>{stopExamClock();home()};
}

window.addEventListener?.('storage', event=>{
  if ((event.key === null || event.key === examStorage) && examScreen) changeExam('sync');
});
