'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const vm=require('node:vm');
const {stage, adaptHtml}=require('./stage-assets.cjs');

test('packaged bank and diagrams are byte-identical; only index gets local adapter',()=>{
  const root=path.resolve(__dirname,'../..');
  const temp=fs.mkdtempSync(path.join(os.tmpdir(),'dgt-android-'));
  try{
    const assets=path.join(temp,'assets'), res=path.join(temp,'res');
    const files=stage(root,assets,res);
    assert.ok(files.length>400);
    for(const f of files)if(f!=='index.html')
      assert.deepEqual(fs.readFileSync(path.join(assets,f)),fs.readFileSync(path.join(root,f)),f);
    const html=fs.readFileSync(path.join(assets,'index.html'),'utf8');
    assert.match(html,/android-bridge\.js/);
    assert.doesNotMatch(html,/navigator\.serviceWorker\.register\(/);
    assert.match(html,/connect-src 'none'/);
    const inline=html.match(/<script>([\s\S]*?)<\/script>/)[1];
    new vm.Script(inline);
    assert.ok(fs.existsSync(path.join(assets,'android-bridge.js')));
    assert.deepEqual(fs.readFileSync(path.join(res,'drawable-nodpi','dgt_launcher.png')),fs.readFileSync(path.join(root,'icon-512.png')));
    assert.throws(()=>adaptHtml('<html></html>'),/integration anchor/);
  }finally{fs.rmSync(temp,{recursive:true,force:true});}
});
test('native navigation and speech bridge degrades gracefully without the platform',()=>{
  const calls=[];
  const controls={exit:{hidden:false,disabled:false,click:()=>calls.push('exit')}};
  const context={window:{addEventListener(){}},document:{getElementById:id=>controls[id]}};
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(path.join(__dirname,'android-bridge.js'),'utf8'),context);
  assert.equal(context.window.dgtAndroid.available(),false);
  assert.equal(context.window.dgtAndroid.speak('hola'),false);
  assert.equal(context.window.dgtAndroidBack(),true);
  assert.deepEqual(calls,['exit']);
  controls.exit.hidden=true;
  assert.equal(context.window.dgtAndroidBack(),false);
  context.window.DgtNative={postMessage:s=>calls.push(JSON.parse(s))};
  assert.equal(context.window.dgtAndroid.speak('hola'),true);
  assert.equal(context.window.dgtAndroid.cancel(),true);
  assert.deepEqual(calls.slice(1),[{action:'speak',text:'hola'},{action:'cancel'}]);
});
