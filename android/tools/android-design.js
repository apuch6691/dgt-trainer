/* Android-only visual layer. All educational behavior remains in the existing app. */
(() => {
  'use strict';
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const count = n => Number.isSafeInteger(n) && n >= 0 ? n : 0;
  const welcomeKey = 'android-welcome-v1';
  const themeKey = 'android-theme-v1';
  function renderHome(app, draft, bankCount, chapterCount, result, errors) {
    const resume = draft?.rows
      ? '<button class="dgt-primary" id="resume-training">Продолжить тренировку <span class="dgt-sub">'+(draft.position+1)+' / '+draft.rows.length+'</span></button>'
      : draft ? '<p class="dgt-warning">Сохранённая тренировка не может быть восстановлена в этой версии. Она не будет заменена без вашего подтверждения.</p>' : '';
    const action = draft ? 'Начать новую тренировку' : 'Начать тренировку';
    app.innerHTML = '<section class="dgt-home" aria-label="Подготовка к DGT">'
      + '<div class="dgt-home-heading"><h2>Подготовка к DGT</h2><p>Категория B · ES/RU</p></div>'
      + '<img class="dgt-home-photo" src="design/coast.webp" alt="Дорога вдоль средиземноморского побережья" width="1024" height="1536">'
      + resume + '<button class="'+(draft?.rows?'dgt-secondary':'dgt-primary')+'" id="start">'+action+'</button>'
      + '<div class="dgt-stats"><div><strong>'+count(bankCount)+'</strong><span>вопросов</span></div><div><strong>'+count(chapterCount)+'</strong><span>глав</span></div></div>'
      + '<div class="dgt-nav"><button id="lessons"><span>Учебные главы</span><span class="dgt-sub">Темы и словарь</span></button>'
      + '<button id="exam"><span>Пробный экзамен B</span><span class="dgt-sub">30 вопросов</span></button>'
      + '<button id="errors"><span>Мои ошибки</span><span class="dgt-sub">'+count(errors)+'</span></button></div>'
      + '<p class="dgt-result">Последний результат: <strong>'+esc(result || 'нет')+'</strong></p>'
      + '</section>';
  }
  function progress(position, total) {
    const safeTotal = Math.max(1,count(total));
    const safePosition = Math.min(safeTotal,Math.max(1,count(position)));
    const percent = Math.round(safePosition / safeTotal * 100);
    return '<div class="dgt-progress" aria-label="Прогресс тренировки"><small>Вопрос '+safePosition+' / '+safeTotal+'</small><div class="dgt-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="'+safeTotal+'" aria-valuenow="'+safePosition+'"><span style="width:'+percent+'%"></span></div></div>';
  }
  function applyTheme(theme) {
    const dark = theme === 'dark';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    const button = document.getElementById('dgt-theme');
    if (button) {
      button.textContent = dark ? 'Светлая' : 'Тёмная';
      button.setAttribute('aria-pressed',String(dark));
      button.setAttribute('aria-label',dark?'Включить светлую тему':'Включить тёмную тему');
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if(meta) meta.content = '#12283F';
  }
  function init() {
    const themeButton = document.getElementById('dgt-theme');
    const welcome = document.getElementById('dgt-welcome');
    const start = document.getElementById('dgt-welcome-start');
    applyTheme(getStored(themeKey));
    themeButton.addEventListener('click',()=>{
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      setStored(themeKey,next); applyTheme(next);
    });
    function openWelcome() {
      if(!welcome.hidden)return;
      welcome.hidden=false;
      document.body.classList.add('dgt-welcome-open');
      start.focus();
    }
    function closeWelcome() {
      welcome.hidden=true;
      document.body.classList.remove('dgt-welcome-open');
      setStored(welcomeKey,'1');
      document.getElementById('resume-training')?.focus();
      if(!document.getElementById('resume-training'))document.getElementById('start')?.focus();
    }
    start.addEventListener('click',closeWelcome);
    // A linked question opens directly. A fresh launch shows the welcome only once.
    if(!getStored(welcomeKey) && !window.location.hash && document.querySelector('.dgt-home'))openWelcome();
  }
  window.dgtDesign = Object.freeze({renderHome,progress,init});
})();
