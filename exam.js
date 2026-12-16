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

// Keys of the last release that stored attempts without a question snapshot.
const legacyExamKeys = new Map([
  ..."concept-herd concept-wheelchair concept-walking-bike signal-red priority-emergency speed-two-each speed-travesia reverse-junction reverse-obscured stop-hidden-sign stop-bicycle-lane park-time-limit priority-right priority-roundabout priority-yield-braking agent-vertical-safety agent-swinging-light agent-whistle-long agent-flag-yellow cargo-sliding cargo-divisible cargo-full-width gap-wet gap-long-combination gap-heavy control-ped-red control-fire-exit control-amber-stop control-amber-too-close control-black-red-arrow control-green-filter-merge control-green-filter-ped control-lane-signal-scope control-lane-green-main-red control-lane-diagonal control-cycle-lamp control-bus-horizontal control-tram-oblique control-bridge-queue control-rail-lifting control-tunnel-entry-red control-rail-stalled lane-blind-crest lane-shoulder licence-address licence-after-65 pass-return-space driver-sleepy-control driver-earphones vulnerable-cycle-group vulnerable-zebra vehicle-tyre-equivalent light-day-tunnel light-blinded-driver crash-medical-help crash-witness alcohol-preventive drug-presence medicine-mix points-shared points-final speed-dirt pass-cycle-lanes pass-following-truck sign-minimum-blue child-rear-seat fuel-engine incident-report-place incident-obstruction aid-helmet aid-move beam-reversible beam-front-fog-bends layout-middle layout-divided layout-contraflow-trailer layout-left-oneway term-queue term-travesia move-private-exit move-decel-entry move-uturn-rail park-manual-slope park-vado park-double-row park-effective-space walk-unlit walk-push-side walk-cross-angle equip-speed-display equip-horn-tone safe-school-coach".split(' ').map(id => [id, 0]),
  ..."concept-stroller concept-instructor speed-urban-single sign-stop driver-phone speed-shared-surface speed-count-direction reverse-missed-turn reverse-motorway reverse-pedestrian stop-crosswalk stop-motorway-rest stop-turn-space priority-crossing priority-paved priority-motorway-entry priority-yield-empty agent-over-green agent-horizontal-crossing agent-arm-slow agent-flag-red agent-vehicle-arm-stop cargo-lights cargo-indivisible cargo-night gap-brake-test gap-city gap-planned-slowing control-ped-green control-ped-flash control-red-far-side control-amber-stop-sign control-lane-red-cross control-bus-white-scope control-rail-approach control-rail-cargo-warning lane-urban-destination licence-conditions licence-expired pass-queues pass-overtaken-speed driver-screen-video vulnerable-pedestrian-turn vulnerable-bus-refuge vehicle-tyre-cord vehicle-mirrors light-overtaken-glare crash-safe-stop crash-absent-owner alcohol-minor-cycle drug-saliva alcohol-coffee points-first points-course speed-trailer-motorway speed-minimum pass-opposing-cycle pass-return-signal sign-no-traffic door-cycle-check incident-belted incident-safe-exit aid-location beam-country beam-city-park beam-plate beam-meeting layout-refuge layout-contraflow-cones layout-lane-change term-platform term-tare move-uturn-wait move-arm-conflict move-left-blind park-roadside walk-green-traffic herd-turn equip-reflector equip-controls safe-tunnel-gap safe-tunnel-queue safe-first-narrow safe-steep".split(' ').map(id => [id, 1]),
  ..."concept-moped-rider safety-belt speed-bus-lane speed-posted-lower reverse-parking-limit reverse-dead-end reverse-minimum stop-tram stop-tunnel park-alignment priority-tram priority-blocked-exit agent-vertical-inside agent-horizontal-lowered agent-whistle-short agent-flag-green cargo-dust cargo-panel gap-overtaker gap-no-passing control-amber-yield control-black-amber-arrow control-green-filter control-green-filter-exclusive control-lane-green-yield control-tram-flash control-rail-unguarded lane-rural-right lane-long-trailer licence-original-found pass-left-turn pass-abort driver-medicine driver-pet vulnerable-cycle-crossing vehicle-tyre-depth vehicle-washer light-urban-night light-rear-fog crash-traces alcohol-second alcohol-contrast drug-prescribed points-partial points-bonus speed-conventional speed-roadworks pass-tunnel-one sign-entry-face child-airbag incident-identify incident-stay aid-drink beam-parked beam-road-lit beam-travesia beam-failure layout-one-way-island layout-triple layout-temporary-width term-unmarked-lane term-light-trailer term-laden move-accel-check move-bus-depart park-loading park-theft walk-left walk-refuge-wait equip-glass-colours equip-spare-kit equip-brake-lamp safe-tunnel-fire safe-splash".split(' ').map(id => [id, 2]),
]);

function snapshotQuestion(q) {
  return {id:q.id, prompt:q[0], choices:q.slice(2,5), key:q[5], explanation:q[6], explanationLanguage:'ru',
    topic:L[examTopic(q.id)][0], illustration:q.illustration || null};
}

// Older snapshots stored either RU or ES + " — " + RU. Read them without
// rewriting history or replacing the saved explanation with a later revision.
function examExplanation(q) {
  const text = q.explanation;
  if (q.explanationLanguage === 'ru' || text === editorialRecords[q.id]?.explanation) return text;
  const es = editorialRecords[q.id]?.explanationEs;
  if (es && text.startsWith(es + ' — ')) return text.slice(es.length + 3);
  // The question may have changed or left the bank. Preserve Russian dashes and abbreviations.
  const split = text.indexOf(' — ');
  if (split < 0) return text;
  const prefix = text.slice(0, split);
  const rest = text.slice(split + 3);
  return /[a-záéíóúñ]/.test(prefix) && !/[а-яё]/i.test(prefix) && /[а-яё]/i.test(rest) ? rest : text;
}

function validSnapshot(q, id) {
  return q?.id === id && typeof q.prompt === 'string' && typeof q.explanation === 'string' &&
    typeof q.topic === 'string' && Array.isArray(q.choices) && q.choices.length === 3 &&
    q.choices.every(choice => typeof choice === 'string') && Number.isInteger(q.key) && q.key >= 0 && q.key < 3 &&
    (!q.illustration || (typeof q.illustration.alt === 'string' && /^(?:figures\/)?[\w-]+\.svg$/.test(q.illustration.src)));
}

function examEscape(text) {
  return text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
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
  const order = shuffled(ids);
  return {token: crypto.randomUUID(), ids: order, questions: order.map(id => snapshotQuestion(Q.find(q => q.id === id))), answers: Array(30).fill(null),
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
  let unavailable = false;
  let migrated = false;
  if (active && validActive) {
    if (active.questions === undefined) {
      const rows = active.ids.map(id => Q.find(q => q.id === id));
      if (rows.every(q => q && legacyExamKeys.get(q.id) === q[5])) {
        active.questions = rows.map(snapshotQuestion);
        migrated = true;
      } else unavailable = true;
    } else {
      unavailable = !Array.isArray(active.questions) || active.questions.length !== 30 ||
        !active.questions.every((q,i) => validSnapshot(q,active.ids[i]));
    }
  }
  return {active: validActive ? active : null, history, damaged, unavailable, migrated};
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
  return attempt.ids.filter((id, i) => attempt.answers[i] !== attempt.questions[i].key);
}

async function changeExam(action, token, update) {
  if (action === 'open') examScreen = true;
  function apply() {
    if (!examScreen) return;
    const data = examData();
    const now = Date.now();
    let changed = Boolean(data.migrated);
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
      const backedUp = setStored(examStorage + '-backup-' + crypto.randomUUID(), getStored(examStorage));
      notice = backedUp
        ? 'Сохранённые данные восстановлены. Исходная запись оставлена в резервной копии на устройстве.'
        : 'Не удалось записать резервную копию на устройство. Восстановление действует только до перезагрузки.';
      changed = true;
    }
    if (!data.active && action === 'start') {
      data.active = newExam(now);
      changed = Boolean(data.active) || changed;
      if (!data.active) notice = 'Для экзамена нужно не менее 30 разных вопросов.';
    }
    const attempt = data.active;
    if (attempt && (attempt.deadline <= now || (action === 'finish' && attempt.token === token))) {
      const mistakes = examMistakes(attempt);
      const questions = attempt.questions.filter(q => mistakes.includes(q.id));
      data.history.unshift({...attempt, questions, finished: Math.min(now, attempt.deadline), mistakes});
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
    if (typeof withProgressLock === 'function') await withProgressLock(examStorage, apply);
    else if (navigator.locks) await navigator.locks.request(examStorage, apply);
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
      const reviewRows = entry.mistakes.map(id => Q.find(q => q.id === id)).filter(Boolean);
      if (reviewRows.length) {
        const retry = document.createElement('button');
        retry.textContent = 'Повторить ошибки экзамена по актуальному банку (' + reviewRows.length + ')';
        retry.onclick = () => {
          stopExamClock();
          if (typeof requestTraining === 'function') requestTraining(reviewRows);
          else start(reviewRows);
        };
        details.append(retry);
      }
      if (reviewRows.length !== entry.mistakes.length) {
        const unavailable = document.createElement('p');
        unavailable.textContent = 'В актуальном банке отсутствует вопросов: ' + (entry.mistakes.length - reviewRows.length) + '. Сохранённые результаты не изменены.';
        details.append(unavailable);
      }
      for (const id of entry.mistakes) {
        const live = Q.find(item => item.id === id);
        const q = entry.questions?.find?.(item => validSnapshot(item,id)) ||
          (entry.questions === undefined && live && legacyExamKeys.get(id) === live[5] && snapshotQuestion(live));
        if (!q) continue;
        const p = document.createElement('p');
        const answer = entry.answers[entry.ids.indexOf(id)];
        p.textContent = q.topic + ' · ' + q.prompt + ' · Ваш ответ: ' +
          (answer === null ? 'пропущен' : q.choices[answer]) + ' · Верно: ' + q.choices[q.key] + '. ' + examExplanation(q);
        if (q.illustration) {
          const image = document.createElement('img');
          image.src = q.illustration.src;
          image.alt = q.illustration.alt;
          image.loading = 'lazy';
          p.append(image);
        }
        details.append(p);
      }
      app.append(details);
    }
  } else {
    const pos = attempt.position;
    const q = attempt.questions[pos];
    const unanswered = [];
    attempt.answers.forEach((value,i) => {if (value === null) unanswered.push(i);});
    app.innerHTML = '<small>Экзамен · ' + (pos+1) + '/30 · <span id="clock"></span></small><h2 lang="es">' + examEscape(q.prompt) + '</h2>'
      + (q.illustration ? '<img src="'+q.illustration.src+'" alt="'+examEscape(q.illustration.alt)+'">' : '')
      + q.choices.map((text,n) => '<button lang="es" data-choice="'+n+'" aria-pressed="'+(attempt.answers[pos]===n)+'">'+(attempt.answers[pos]===n?'● ':'○ ')+examEscape(text)+'</button>').join('')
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
