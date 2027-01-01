'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

function shellFiles(root) {
  // Extract the same offline asset set the released web app uses.
  const source = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
  const files = vm.runInNewContext(source + '\nSHELL;', {
    URL, self: {location:{href:'https://pack.local/sw.js'}, addEventListener() {}}
  }, {timeout: 1000});
  assert.ok(Array.isArray(files) && files.length > 10);
  return [...new Set(files.map(value => {
    const url = new URL(value);
    assert.equal(url.origin,'https://pack.local');
    assert.ok(!url.search && !url.hash);
    const name = url.pathname.substring(1) || 'index.html';
    assert.match(name, /^(?:figures\/)?[a-zA-Z0-9._-]+\.(?:html|js|json|svg|png)$/);
    assert.ok(!name.includes('..'));
    return name;
  }))];
}
function replaceOnce(html, from, to) {
  assert.equal(html.split(from).length,2,'Android integration anchor changed: '+from.slice(0,100));
  return html.replace(from,to);
}
function adaptHtml(original) {
  let html = replaceOnce(original,'<meta charset="utf-8">',
    '<meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'self\' \'unsafe-inline\'; style-src \'self\' \'unsafe-inline\'; img-src \'self\' data:; manifest-src \'self\'; connect-src \'none\'; frame-src \'none\'; object-src \'none\'; base-uri \'none\'; form-action \'none\'">');
  html = replaceOnce(html,'<script src="bank.js"></script>',
    '<script src="bank.js"></script><script src="android-bridge.js"></script>');
  html = replaceOnce(html, 'function cancelTrainingSpeech() {',
    'function cancelTrainingSpeech() {\n  window.dgtAndroid?.cancel();');
  html = replaceOnce(html, 'function canSpeakTraining() {',
    'function canSpeakTraining() {\n  if(window.dgtAndroid?.available())return true;');
  html = replaceOnce(html, 'if(canSpeakTraining()){try{let u=new window.SpeechSynthesisUtterance(',
    'if(canSpeakTraining()){try{if(window.dgtAndroid?.speak([q[0], ...q.slice(2,5).map((text,n)=>String.fromCharCode(65+n)+\'. \'+text)].join(\'. \')))return;let u=new window.SpeechSynthesisUtterance(');
  html = replaceOnce(html, "if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});",
    '/* Android updates replace all packaged assets atomically; no service worker cache. */');
  return html;
}
function stage(root, assets, res) {
  const files = shellFiles(root);
  for (const name of files) assert.ok(fs.statSync(path.join(root,name)).isFile(), name);
  const html = adaptHtml(fs.readFileSync(path.join(root,'index.html'),'utf8'));
  // Only generated directories owned by this build are cleared by the CLI.
  fs.rmSync(assets,{recursive:true,force:true});
  fs.rmSync(res,{recursive:true,force:true});
  fs.mkdirSync(assets,{recursive:true});
  fs.mkdirSync(path.join(res,'drawable-nodpi'),{recursive:true});
  for (const name of files) {
    const dst = path.join(assets,name);
    fs.mkdirSync(path.dirname(dst),{recursive:true});
    if (name==='index.html') fs.writeFileSync(dst,html);
    else fs.copyFileSync(path.join(root,name),dst);
  }
  fs.copyFileSync(path.join(__dirname,'android-bridge.js'),path.join(assets,'android-bridge.js'));
  fs.copyFileSync(path.join(root,'icon-512.png'),path.join(res,'drawable-nodpi','dgt_launcher.png'));
  return files;
}
module.exports = {shellFiles, adaptHtml, stage};
if (require.main === module) {
  const root = path.resolve(__dirname,'../..');
  const output = path.join(root,'android','app','build','generated');
  const files = stage(root,path.join(output,'dgt-assets'),path.join(output,'dgt-res'));
  console.log('Packaged '+files.length+' existing web assets + native adapter. Web source untouched.');
}
