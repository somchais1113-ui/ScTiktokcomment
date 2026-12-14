const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm'),path=require('node:path'),os=require('node:os');
const {createCanvas,Image,GlobalFonts}=require('@napi-rs/canvas');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const html=read('index.html'),generated=read('wordart-mode.js'),controller=read('wordart-controller.js'),app=read('app.js'),sw=read('sw.js');
assert(/id="multiMode"[^>]*>Compose<\/button><button[^>]*id="wordArtOpen"/.test(html));
assert(!html.includes('target="_blank" rel="noopener noreferrer" title="สร้างหน้าปก'));
assert(!html.includes('id="wordArtMobileOpen"'));
assert(html.includes('id="wordArtWorkspace" hidden')&&html.includes('wordart-mode.js?v=2680'));
for(const f of ['wordart-mode.js','wordart-controller.js','wordart-mode-fonts.css'])assert(sw.includes(f+'?v=2680'));assert(sw.includes('app.js?v=2650'));
assert(sw.includes('sc-comment-v2680'));
assert(!generated.includes('<iframe')&&!generated.includes('window.history')&&!controller.includes('window.open'));
assert(app.includes("if(document.body.dataset.studioMode==='wordart')return;if(e.target.matches"));
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'wordart-mode-'));
for(const match of read('wordart-mode-fonts.css').matchAll(/@font-face\{font-family:'([^']+)';font-weight:(\d+);font-display:swap;src:url\(data:font\/ttf;base64,([^)]*)\)/g)){
 const f=path.join(dir,match[1].replace(/ /g,'-')+'-'+match[2]+'.ttf');fs.writeFileSync(f,Buffer.from(match[3],'base64'));GlobalFonts.registerFromPath(f,match[1]);
}
let shadow,downloads=[],frames=[],appModeClicks=0,confirmResult=true;
class El{
 constructor(tag='DIV'){this.tagName=tag.toUpperCase();this.type='';this.hidden=false;this.dataset={};this.attributes={};this.value='';this.children=[];this.events={};this.style={setProperty(){}};this.clientWidth=716;this.clientHeight=710;this.classes=new Set();this.classList={add:x=>this.classes.add(x),remove:x=>this.classes.delete(x),contains:x=>this.classes.has(x),toggle:(x,v)=>(v??!this.classes.has(x))?this.classes.add(x):this.classes.delete(x)}}
 set innerHTML(v){if(this===shadow)parse(v,shadow.map);else this.fragment=v;}
 append(...nodes){this.children.push(...nodes);for(const n of nodes)if(n?.fragment)parse(n.fragment,shadow.map)}
 replaceChildren(){this.children=[]}add(x){this.children.push(x)}
 addEventListener(n,fn){(this.events[n]??=[]).push(fn)}
 setAttribute(k,v){this.attributes[k]=v}
 click(){const ev={target:this,currentTarget:this};for(const fn of this.events.click||[])fn(ev);return this.onclick?.(ev)}
 dispatch(n){for(const fn of this.events[n]||[])fn({target:this,currentTarget:this});this['on'+n]?.({target:this,currentTarget:this})}
 matches(){return false}blur(){}remove(){}scrollIntoView(){}
 attachShadow(){shadow=new El();shadow.map=new Map();shadow.getElementById=id=>shadow.map.get(id)||null;shadow.querySelectorAll=sel=>sel==='[data-cover-action]'?Array.from(shadow.map.values()).filter(el=>el.dataset?.coverAction):[];this.shadowRoot=shadow;return shadow}
}
function parse(markup,map){
 for(const m of markup.matchAll(/<([a-z][\w-]*)\b([^>]*?)>/gi)){
  const attrs=m[2],id=/\bid="([^"]+)"/.exec(attrs)?.[1],action=/data-cover-action="([^"]+)"/.exec(attrs)?.[1];if(!id&&!action)continue;
  const el=id==='mainCanvas'?createCanvas(1080,1920):new El(m[1]);
  if(id!=='mainCanvas'){el.type=/\btype="([^"]+)"/.exec(attrs)?.[1]||'';el.hidden=/\bhidden\b/.test(attrs);if(action)el.dataset.coverAction=action}
  map.set(id||'action-'+map.size,el);
 }
}
const nodes=new Map();parse(html,nodes);
const body=new El('body'),head=new El('head'),workspace=new El(),host=nodes.get('wordArtWorkspace');host.hidden=true;
nodes.get('multiMode').classList.add('active');
nodes.get('singleMode').onclick=()=>{appModeClicks++;nodes.get('singleMode').classList.add('active')};
nodes.get('multiMode').onclick=()=>{appModeClicks++;nodes.get('multiMode').classList.add('active')};
const title='#เทคนิคกราฟิก\nทำไมภาพ [300 DPI] ยังแตก? 😃';
let selected=Object.freeze({kind:'comment',comment:title,username:'PRIVATE',photo:'PRIVATE'});
const document={body,head,activeElement:null,getElementById:id=>nodes.get(id),querySelector:()=>workspace,createElement(tag){if(tag==='canvas')return createCanvas(1,1);const el=new El(tag);if(tag==='a')el.click=()=>downloads.push(el.download);return el},fonts:{ready:Promise.resolve(),load:async()=>[]}};
const window={innerWidth:1440,addEventListener(){}};
class TestImage extends Image{set src(v){super.src=typeof v==='string'&&v.startsWith('./')?fs.readFileSync(path.join(__dirname,'..',decodeURIComponent(v))):v}get src(){return super.src}}
const context={console,window,document,fetch:async()=>({ok:true,json:async()=>JSON.parse(read("assets/manifest.json"))}),Image:TestImage,Option:class{constructor(text,value){this.text=text;this.value=value}},Intl,Math,URL,Date,Uint8ClampedArray,requestAnimationFrame:fn=>{frames.push(fn);return frames.length},setTimeout:()=>1,clearTimeout(){},confirm:()=>confirmResult,prompt:()=>null,alert:s=>{throw Error(s)},exportTarget:()=>selected};
vm.createContext(context);
// Instrument only the test VM to inspect actual generated engine state, not production code.
const instrumented=generated.replace('return {importCommentQuestion,refresh(){fitPreview();scheduleRender()}};', 'return {importCommentQuestion,refresh(){fitPreview();scheduleRender()},test:{getState:()=>state,renderClean,render,runAutoLayout,analyzeSubjectGeometry,fixReadability,styles,getDimensions,assetLibrary,bgPresets,creativeProfiles,textureKinds,extraOverlays,logoRect,calculateLayout,changeLogo,showToast,tonePresets,applyTone,selectAssetItem,ensureSubjectReady,renderAssetGrid,addPermanentBgObject,renderBgObjectGrid,selectBgObject,clearBgObject,objectRect,startCoverDrag,moveCoverDrag,endCoverDrag,changeLayerScale,ensureCoverAssetsReady}};');
assert.notEqual(instrumented,generated);
vm.runInContext(instrumented,context);
let mounted=0,instance;const mount=window.SCWordArtMount;window.SCWordArtMount=(...a)=>{mounted++;return instance=mount(...a)};
vm.runInContext(controller,context);
const $=id=>shadow.getElementById(id);
(async()=>{
 nodes.get('wordArtOpen').click();assert.equal(mounted,1);assert.equal(host.hidden,false);assert.equal(workspace.inert,true);assert.equal(body.dataset.studioMode,'wordart');
 assert.equal($('headline').value,title);assert.equal($('fontSelect').children.length,13);assert.equal($('styleSelect').children.length,30);
 assert.equal(instance.test.getState().bgPreset,'transparent');
 assert(!/<details\b[^>]*\sopen[\s>]/.test(JSON.parse(generated.split('root.innerHTML=')[1].split(';\n')[0])));
 const markup=JSON.parse(generated.split('root.innerHTML=')[1].split(';\n')[0]);
 assert(markup.indexOf('Subject Library')<markup.indexOf('<summary>BG-Preset'));
 assert(markup.indexOf('<summary>BG-Preset')<markup.indexOf('<summary>BG-Obj'));assert(html.includes('>Cover</button>'));assert(markup.includes('สุ่มปก')&&!markup.includes('สุ่มสไตล์ใหม่'));
 assert.equal($('toneSwatches').children.length,13);assert.equal(instance.test.tonePresets.length,12);
 const ts=instance.test.getState();const style=ts.styleId;for(let i=0;i<12;i++){instance.test.applyTone(i);assert.equal(ts.bgPreset,'transparent');assert.equal(ts.styleId,style);assert.equal(ts.toneId,i);assert(ts.useCustomPalette)}
 $('toneIntensity').value=0;$('toneIntensity').dispatch('input');assert.equal(ts.useCustomPalette,false);
 instance.test.applyTone(-1);assert.equal(ts.toneId,-1);assert.equal(ts.bgPreset,'transparent');
 // Allow the manifest promise to resolve, inspect all user-uploaded images without eager full decode.
 await new Promise(setImmediate);
 assert.equal(instance.test.assetLibrary.folders.length,1);const folder=instance.test.assetLibrary.folders[0];assert.equal(folder.name,'Somchai');const manifestCount=JSON.parse(read("assets/manifest.json")).subjects.filter(x=>x.folder.split("/")[0].toLowerCase()==="somchai").length;assert.equal(folder.items.length,manifestCount);assert(manifestCount>=36);
 assert(folder.items.every(i=>i.permanent&&i.thumb.includes('wordart-thumbs/')&&i.src.includes('/somchai/')));
 assert.equal($('assetGrid').children.length,manifestCount);
 const grid=$('assetGrid').children.slice();assert(grid.every(b=>b.children[0].loading==='lazy'&&b.children[0].decoding==='async'));
 await instance.test.selectAssetItem(folder.items[0]);await instance.test.ensureSubjectReady();assert(instance.test.getState().subjectImg.naturalWidth>320);assert.equal($('assetGrid').children[0],grid[0]);
 $('clearSubject').click();assert.equal(instance.test.getState().subjectImg,null);
 assert.equal(nodes.get('wordArtExport').hidden,false);assert.equal(nodes.get('wordArtReset').hidden,false);
 assert.equal(nodes.get('multiMode').classList.contains('active'),false);
 assert(!String($('headline').value).includes('PRIVATE'));
 $('headline').value='ข้อความปกที่แก้แล้ว';$('headline').dispatch('input');assert.equal(instance.test.getState().headline,'ข้อความปกที่แก้แล้ว');
 $('mobileImage').click();assert.equal(host.dataset.coverEdit,'image');$('coverPreview').click();assert.equal(host.dataset.coverView,'preview');$('coverEdit').click();assert.equal(host.dataset.coverView,'edit');
 nodes.get('singleMode').click();assert.equal(host.hidden,true);assert.equal(workspace.inert,false);assert.equal(appModeClicks,1);assert.equal(nodes.get('wordArtExport').hidden,true);
 nodes.get('wordArtOpen').click();assert.equal(mounted,1);assert.equal($('headline').value,'ข้อความปกที่แก้แล้ว');assert.equal(selected.comment,title);
 selected=Object.freeze({kind:'comment',comment:'คำถามใหม่'});confirmResult=false;$('importSelected').click();assert.equal($('headline').value,'ข้อความปกที่แก้แล้ว');confirmResult=true;$('importSelected').click();assert.equal($('headline').value,'คำถามใหม่');
 selected={kind:'comment',comment:'ก'.repeat(499)+'😃'};$('importSelected').click();assert.equal($('headline').value,'ก'.repeat(499));selected=null;$('importSelected').click();assert.equal($('headline').value,'ก'.repeat(499));
 assert.equal(document.getElementById('headline'),undefined);
 const s=instance.test.getState();s.headline=title;
 // Transparent preview and PNG must share actual alpha, not a baked checkerboard.
 assert.equal(Object.keys(instance.test.styles).length,30);assert(Object.keys(instance.test.bgPresets).length>=30);
 s.bgPreset='transparent';s.subjectImg=null;s.logoMode='none';s.headline='';s.overlay='light-leak';s.texture='halftone';
 let transparent=instance.test.renderClean();assert.equal(transparent.getContext('2d').getImageData(0,0,1,1).data[3],0);
 assert.equal(transparent.getContext('2d').getImageData(100,100,1,1).data[3],0);
 s.headline=title;s.styleId='editorial-mix';s.textY=60;const l=instance.test.calculateLayout(transparent.getContext('2d'),1080,1920);
 assert(l.metrics.length>1&&l.metrics.some(x=>x.font!==s.font)&&new Set(l.metrics.map(x=>x.size)).size>1);
 const pngs=new Set();for(const id of Object.keys(instance.test.creativeProfiles)){s.styleId=id;pngs.add(require('crypto').createHash('sha256').update(instance.test.renderClean().toBuffer('image/png')).digest('hex'))}assert.equal(pngs.size,15);
 const logo=new Image();logo.src=fs.readFileSync(path.join(__dirname,'../standard-logo.png'));await logo.decode();s.logoImg=logo;s.logoMode='qa';s.logoVisible=true;
 const r=instance.test.logoRect(1080,1920);assert(r.y<192&&r.w<=1080*.32&&r.h>0);let out=instance.test.renderClean();assert(out.getContext('2d').getImageData(Math.floor(r.x+r.w/2),Math.floor(r.y+r.h/2),1,1).data[3]>0);
 s.logoVisible=false;assert.equal(instance.test.logoRect(1080,1920),null);
 $('hideSettings').click();assert.equal(host.dataset.settingsHidden,'true');$('hideSettings').click();assert.equal(host.dataset.settingsHidden,'false');
 s.bgPreset='custom-solid';s.tint='#336699';s.texture='none';s.overlay='none';s.headline='';out=instance.test.renderClean();assert.deepEqual(Array.from(out.getContext('2d').getImageData(10,900,1,1).data),[51,102,153,255]);
 s.ratio='free';s.customW=360;s.customH=640;s.headline=title;for(const kind of instance.test.textureKinds){s.texture=kind;instance.test.renderClean()}for(const kind of instance.test.extraOverlays){s.overlay=kind;instance.test.renderClean()}
 s.ratio='9:16';s.bgPreset='midnight-blue';s.texture='none';s.overlay='spotlight';s.styleId='thumbnail-gold';s.logoVisible=true;
 const subject=new Image();subject.src=Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="500"><circle cx="150" cy="85" r="65" fill="#f2b792"/><rect x="45" y="160" width="210" height="340" rx="40" fill="#1a4d85"/></svg>');await subject.decode();s.subjectImg=subject;
 // A transparent BG object is independent of BG-Preset and is composited behind the person.
 const fixture=createCanvas(80,80);const fc=fixture.getContext('2d');fc.fillStyle='#fa4f20';fc.fillRect(8,8,64,64);
 const objSrc='data:image/png;base64,'+fixture.toBuffer('image/png').toString('base64');
 const objItem={id:'test-bgobj',name:'fixture',src:objSrc};
 await instance.test.selectBgObject(objItem);await instance.test.ensureCoverAssetsReady();
 s.ratio='free';s.customW=400;s.customH=400;s.bgPreset='transparent';s.bgObjX=22;s.bgObjY=25;s.bgObjScale=40;s.bgObjOpacity=100;s.headline='';s.logoVisible=false;s.subjectImg=null;
 let bgCanvas=instance.test.renderClean();const rect=instance.test.objectRect(400,400);
 assert.equal(bgCanvas.getContext('2d').getImageData(399,399,1,1).data[3],0);
 const pixel=bgCanvas.getContext('2d').getImageData(Math.round(rect.x+rect.w/2),Math.round(rect.y+rect.h/2),1,1).data;
 assert(pixel[0]>230&&pixel[3]===255);
 s.bgObjOpacity=50;assert(instance.test.renderClean().getContext('2d').getImageData(Math.round(rect.x+rect.w/2),Math.round(rect.y+rect.h/2),1,1).data[3]<140);
 // Pointer deltas mapped from displayed preview to canvas percentages, not full-resolution pixels.
 const preview=$('mainCanvas');preview.getBoundingClientRect=()=>({left:10,top:20,width:200,height:200});
 $('dragObject').click();const objX=s.bgObjX,objY=s.bgObjY;
 const event=(x,y)=>({clientX:x,clientY:y,pointerId:7,button:0,pointerType:'touch',preventDefault(){}});
 instance.test.startCoverDrag(event(10+objX*2,20+objY*2));instance.test.moveCoverDrag(event(10+objX*2+20,20+objY*2-10));instance.test.endCoverDrag(event(0,0));
 assert.equal(s.bgObjX,objX+10);assert.equal(s.bgObjY,objY-5);
 const oldScale=s.bgObjScale;instance.test.changeLayerScale(5);assert.equal(s.bgObjScale,oldScale+5);
 s.subjectImg=subject;s.subjectX=50;s.subjectY=50;$('dragPerson').click();
 instance.test.startCoverDrag(event(110,120));instance.test.moveCoverDrag(event(90,140));instance.test.endCoverDrag(event(0,0));assert.equal(s.subjectX,40);assert.equal(s.subjectY,60);
 $('clearBgObj').click();assert.equal(s.bgObjImg,null);assert.equal(s.bgPreset,'transparent');
 s.ratio='9:16';s.bgPreset='midnight-blue';s.headline=title;s.logoVisible=true;
 const geo=instance.test.analyzeSubjectGeometry(...instance.test.getDimensions());assert(geo&&geo.headBox.top<geo.headBox.bottom);
 for(const r of ['9:16','16:9','4:5','1:1','free']){s.ratio=r;s.customW=640;s.customH=880;const c=instance.test.renderClean(),d=instance.test.getDimensions();assert.equal(c.width,d[0]);assert.equal(c.height,d[1])}
 s.ratio='free';s.customW=540;s.customH=960;s.autoMood='knowledge';
 const action=key=>Array.from(shadow.map.values()).find(x=>x.dataset?.coverAction===key);
 action('runAutoLayout(false)').click();const before=s.lastRecipe;action('runAutoLayout(true)').click();assert.notEqual(before,s.lastRecipe);
 action("setBackingColor('#dc2626')").click();assert.equal(s.backingColor,'#dc2626');
 for(const id of Object.keys(instance.test.styles)){s.styleId=id;instance.test.renderClean()}
 for(const m of ['classic','chrome','plastic','distressed','goldfoil']){s.materialFinish=m;instance.test.renderClean()}
 for(const b of ['none','torn-paper','masking-tape','dry-brush']){s.backingStyle=b;instance.test.renderClean()}
 s.vsEnabled=s.censorEnabled=s.magEnabled=true;
 s.ratio='9:16';s.edgeCheck=s.squint=s.showSafeZone=s.showFaceHud=false;const clean=instance.test.renderClean().toBuffer('image/png');
 s.edgeCheck=s.squint=s.showSafeZone=s.showFaceHud=true;const qa=instance.test.renderClean().toBuffer('image/png');assert(clean.equals(qa));assert.equal(qa.readUInt32BE(16),1080);assert.equal(qa.readUInt32BE(20),1920);
 // Shared header export uses the cover engine, including the clean PNG path.
 await nodes.get('wordArtExport').click();assert(downloads.some(name=>name.startsWith('SCWORK_Cover_1080x1920')));
 nodes.get('wordArtReset').click();assert.equal(instance.test.getState().ratio,'9:16');assert.equal(instance.test.getState().bgPreset,'transparent');assert.equal(instance.test.getState().toneId,-1);assert.equal($('questionImportStatus').hidden,true);
 nodes.get('multiMode').click();assert.equal(body.dataset.studioMode,'comment');assert.equal(appModeClicks,2);
 console.log('PASS single-page mode, one mount, isolated scope, mode/state retention, shared reset/export, mobile Preview/Edit, optional explicit import, 5 ratios, Remix, 30 styles, 5 materials, backing, viral effects, QA-independent PNG');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>fs.rmSync(dir,{recursive:true,force:true}));
