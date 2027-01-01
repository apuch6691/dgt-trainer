'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const {stage}=require('./stage-assets.cjs');
const root=path.resolve(__dirname,'../..');
const files=fs.readFileSync(path.join(root,'index.html'),'utf8').matchAll(/<script src="([^"]+)"[^>]*><\/script>/g);
const scripts=[...files].map(m=>m[1]).filter(x=>x!=='exam.js');
function make(rootDir,output,standalone){
  const read=p=>fs.readFileSync(p,'utf8');
  function inline(s){return '<script>'+s.replace(/<\/script/gi,'<\\/script')+'</script>';}
  let html=read(path.join(__dirname,'ux/index.html'));
  html=html.replace('<!-- BANK_SCRIPTS -->',scripts.map(s=>'<script src="'+s+'"></script>').join('\n'));
  if(!standalone){stage(rootDir,output,path.join(path.dirname(output),'dgt-res'));for(const name of ['ux.css','ux.js'])fs.copyFileSync(path.join(__dirname,'ux',name),path.join(output,name));for(const file of ['exam.js','android-design.js','android-design.css'])fs.rmSync(path.join(output,file),{force:true});fs.writeFileSync(path.join(output,'index.html'),html.replace("script-src 'self' 'unsafe-inline'","script-src 'self'"));return;}
  const ctx=vm.createContext({});for(const s of scripts)vm.runInContext(read(path.join(rootDir,s)),ctx,{filename:s});
  const data=vm.runInContext('({ids:Q.map(q=>q.id),images:[...new Set(Q.filter(q=>q.illustration).map(q=>q.illustration.src))],chapters:L.length})',ctx);
  assert.equal(data.ids.length,1000);assert.equal(new Set(data.ids).size,1000);assert.equal(data.chapters,16);
  const assets={};for(const f of [...data.images,'design/coast.webp','design/road-mark.png']){const p=f.startsWith('design/')?path.join(__dirname,f):path.join(rootDir,f);const mime=f.endsWith('.svg')?'image/svg+xml':f.endsWith('.webp')?'image/webp':'image/png';assets[f]='data:'+mime+';base64,'+fs.readFileSync(p).toString('base64');}
  html=html.replace('<link rel="stylesheet" href="ux.css">','<style>'+read(path.join(__dirname,'ux/ux.css'))+'</style>');
  html=html.replace(/<script src="([^"]+)"><\/script>/g,(_,s)=>inline(read(s==='ux.js'?path.join(__dirname,'ux',s):s==='android-bridge.js'?path.join(__dirname,s):path.join(rootDir,s))));
  html=html.replace('<script>',()=>inline('window.DGT_UX_ASSETS='+JSON.stringify(assets)+';')+'<script>');
  fs.mkdirSync(path.dirname(output),{recursive:true});fs.writeFileSync(output,html);console.log('Standalone: '+data.ids.length+' questions, '+data.chapters+' chapters, '+data.images.length+' original images.');
}
module.exports={make};
if(require.main===module)make(root,process.argv[2]||path.join(root,'android/app/build/generated/dgt-assets'),process.argv[3]==='--standalone');
