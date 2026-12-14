const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const os = require('node:os');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root,f), 'utf8');
const html = read('index.html'), cover = read('wordart.html'), sw = read('sw.js'), launcher = read('wordart-launcher.js');
const title = '#เทคนิคกราฟิก\nทำไม [300 DPI] ยังแตก? 😃 & สี+แสง';
let selected = Object.freeze({kind:'comment',comment:title,username:'private-user',photo:'private-avatar'});
const links = Array.from({length:2},()=>({href:'./wordart.html',events:{},addEventListener(k,v){this.events[k]=v},setAttribute(k,v){this[k]=v}}));
vm.runInNewContext(launcher,{URLSearchParams,document:{querySelectorAll:()=>links},exportTarget:()=>selected,console});
for(const link of links){
  link.events.click({currentTarget:link});
  const url = new URL(link.href,'https://example.test/');
  assert.equal(url.pathname,'/wordart.html');
  assert.equal(new URLSearchParams(url.hash.slice(1)).get('question'),title);
  assert(!link.href.includes('private-user')&&!link.href.includes('private-avatar'));
}
assert.equal(selected.comment,title);
selected=null;links[0].events.click({currentTarget:links[0]});assert.equal(links[0].href,'./wordart.html');
selected={kind:'comment',comment:'ก'.repeat(499)+'😃'};links[1].events.auxclick({currentTarget:links[1]});assert.equal(new URLSearchParams(new URL(links[1].href,'https://example.test/').hash.slice(1)).get('question'),'ก'.repeat(499));
for(const id of ['wordArtOpen','wordArtMobileOpen'])assert(new RegExp('id="'+id+'"[^>]*target="_blank"[^>]*rel="noopener noreferrer"').test(html));
assert(html.includes('wordart-launcher.js?v=2640')&&sw.includes('sc-comment-v2640')&&sw.includes("'./wordart.html'")&&sw.includes("'./wordart-launcher.js?v=2640'"));
assert(cover.startsWith('<!doctype html>')&&cover.trimEnd().endsWith('</html>')&&!cover.includes('existing code'));
assert(cover.includes('window.history.replaceState')&&cover.includes('textContent='));
console.log('PASS launcher desktop/mobile, source isolation, Unicode, empty fallback, cache, HTML');
const js = cover.split('<script>')[1].split('</script>')[0];
new vm.Script(js);
let canvas;
try { canvas=require('@napi-rs/canvas'); } catch {console.log('Canvas suite skipped: optional @napi-rs/canvas not installed');process.exit(0)}
const {createCanvas,Image,GlobalFonts}=canvas;
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'wordart-test-'));
for(const match of cover.matchAll(/@font-face\{font-family:'([^']+)';font-weight:(\d+);font-display:swap;src:url\(data:font\/ttf;base64,([^)]*)\)/g)){
  const file=path.join(dir,match[1].replace(/ /g,'-')+'-'+match[2]+'.ttf');
  fs.writeFileSync(file,Buffer.from(match[3],'base64'));GlobalFonts.registerFromPath(file,match[1]);
}
const map=new Map();
class El{
 constructor(tag='DIV'){this.tagName=tag.toUpperCase();this.value='';this.style={setProperty(){}};this.classList={add(){},remove(){},toggle(){}};this.children=[];this.checked=false;this.hidden=false;this.clientWidth=716;this.clientHeight=710;this.type='';this.dataset={};this.listeners={}}
 set innerHTML(v){for(const m of v.matchAll(/id="([^"]+)"/g))map.set(m[1],new El('input'));}
 append(...x){this.children.push(...x)}replaceChildren(){this.children=[]}add(v){this.children.push(v)}addEventListener(t,fn){this.listeners[t]=fn}setAttribute(){}remove(){}scrollIntoView(){}
}
for(const match of cover.matchAll(/id="([^"]+)"/g))map.set(match[1],new El());
map.set('mainCanvas',createCanvas(1080,1920));
const doc={getElementById:id=>map.get(id)||null,createElement:tag=>tag==='canvas'?createCanvas(1,1):new El(tag),fonts:{load:async()=>[],ready:Promise.resolve()},querySelectorAll:()=>[],body:new El(),head:new El()};
class Option{constructor(text,value){this.text=text;this.value=value}}
let replaced=false;
const win={innerWidth:1440,addEventListener(){},location:{hash:'#'+new URLSearchParams({question:title}),pathname:'/wordart.html',search:''},history:{replaceState(a,b,c){assert.equal(c,'/wordart.html');replaced=true}}};
const context={document:doc,window:win,Image,Option,Intl,Math,console,Uint8ClampedArray,requestAnimationFrame:()=>{},setTimeout:()=>1,clearTimeout(){},confirm:()=>true,prompt:()=>null,URL,URLSearchParams,Date,Buffer,assert,expectedTitle:title};
vm.createContext(context);
const suite=`
(async()=>{
 importCommentQuestion();
 assert.equal(state.headline,expectedTitle);assert.equal($('questionImportStatus').hidden,false);
 fontOptions();rangeControls();bindControls();syncAllControlsFromState();
 assert.equal($('fontSelect').children.length,13);assert.equal($('styleSelect').children.length,15);
 const subject=new Image();subject.src=Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="500"><circle cx="150" cy="85" r="65" fill="#f2b792"/><rect x="45" y="160" width="210" height="340" rx="40" fill="#1a4d85"/></svg>');await subject.decode();state.subjectImg=subject;
 state.ratio='9:16';const geo=analyzeSubjectGeometry(...getDimensions());assert(geo&&geo.headBox.top<geo.headBox.bottom);applyFaceAwarePlacement(geo);
 for(const r of ['9:16','16:9','4:5','1:1','free']){state.ratio=r;state.customW=640;state.customH=880;const c=renderClean(),d=getDimensions();assert.equal(c.width,d[0]);assert.equal(c.height,d[1])}
 state.ratio='free';state.customW=540;state.customH=960;state.autoMood='knowledge';runAutoLayout(false);const before=state.lastRecipe;runAutoLayout(true);assert.notEqual(before,state.lastRecipe);
 for(const id of Object.keys(styles)){state.styleId=id;renderClean()}
 for(const m of ['classic','chrome','plastic','distressed','goldfoil']){state.materialFinish=m;renderClean()}
 for(const b of ['none','torn-paper','masking-tape','dry-brush']){state.backingStyle=b;renderClean()}
 state.vsEnabled=true;state.censorEnabled=true;state.magEnabled=true;renderClean();
 state.ratio='9:16';state.edgeCheck=false;state.squint=false;state.showSafeZone=false;state.showFaceHud=false;const first=renderClean().toBuffer('image/png');
 state.edgeCheck=true;state.squint=true;state.showSafeZone=true;state.showFaceHud=true;const second=renderClean().toBuffer('image/png');assert(first.equals(second));
 assert.equal(first.readUInt32BE(16),1080);assert.equal(first.readUInt32BE(20),1920);
 render();assert($('scoreValue').textContent);state.edgeCheck=false;state.showFaceHud=false;state.showSafeZone=false;render();fixReadability();renderClean();
 console.log('PASS import, face heuristic, 5 ratios, Remix, 15 styles, 5 materials, 4 backing options, 3 effects, QA-independent 1080×1920 PNG, readability fix');
})()
`;
Promise.resolve(vm.runInContext(js.replace(/\ninit\(\);\s*$/,'\n')+'\n'+suite,context)).then(()=>assert(replaced,'import clears fragment')).catch(e=>{console.error(e);process.exitCode=1}).finally(()=>fs.rmSync(dir,{recursive:true,force:true}));
