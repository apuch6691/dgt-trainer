/* Included only in the packaged Android page. No web version changes. */
(() => {
  'use strict';
  function send(action, text) {
    try {
      if (typeof window.DgtNative?.postMessage !== 'function') return false;
      window.DgtNative.postMessage(JSON.stringify({action, ...(text ? {text} : {})}));
      return true;
    } catch { return false; }
  }
  window.dgtAndroid = Object.freeze({
    available: () => typeof window.DgtNative?.postMessage === 'function',
    speak: text => send('speak', text),
    cancel: () => send('cancel')
  });
  window.dgtAndroidBack = () => {
    if(window.dgtUxBack)return window.dgtUxBack();
    const welcome = document.getElementById('dgt-welcome');
    if(welcome && !welcome.hidden){
      document.getElementById('dgt-welcome-start')?.click();
      return true;
    }
    // Reuse the web app's own controls so that timer and training semantics stay intact.
    for (const id of ['exit', 'exam-home', 'chapters', 'back']) {
      const button = document.getElementById(id);
      if (button && !button.hidden && !button.disabled) {
        button.click();
        return true;
      }
    }
    return false;
  };
  window.addEventListener('pagehide', () => window.dgtAndroid.cancel());
})();
