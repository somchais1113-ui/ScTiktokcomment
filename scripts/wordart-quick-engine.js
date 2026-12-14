// V2.6.7: quick workflow, compact palette controls and lightweight subject previews.
const tonePresets=[
 ['Warm Vintage','#d5a16d','#f1d8ad','#785035'],['Film Matte','#888e81','#cbd0bf','#393d38'],
 ['Cinematic Teal','#164e63','#e8a76b','#0f2c35'],['Golden Hour','#f4b85a','#f9e5c0','#9c4a2b'],
 ['Clean Studio','#b8c5d1','#ffffff','#526174'],['Moody Green','#143d36','#d2caaa','#344b40'],
 ['Soft Pastel','#e8cbe5','#fae6d1','#61577e'],['Retro Pop','#f4cc3c','#fff4bd','#365c75'],
 ['High Contrast','#808080','#ffffff','#151515'],['Cool Editorial','#263d65','#e1e7ed','#334b78'],
 ['Deep Emerald','#064e3b','#d7e5c0','#064e3b'],['Cream Nostalgia','#eee0c9','#fff5e2','#5c4839']
];
const quickDefaults=defaults;
defaults=()=>({...quickDefaults(),bgPreset:'transparent',toneId:-1,toneStrength:100,toneBase:null});
Object.assign(state,{bgPreset:'transparent',toneId:-1,toneStrength:100,toneBase:null});
for(const d of definitions)if(['subjectBottomFade','rimStrength'].includes(d[1]))d[0]='subjectAdvancedSliders';
const paletteKeys=['customFill1','customFill2','customStroke','customExtrude','hlFillColor','badgeBg','tint','overlayColor','textureColor'];
function toneMix(a,b,t){return hex(rgb(a).map((v,i)=>v+(rgb(b)[i]-v)*t))}
function captureTone(){const s=getStyle();return {...Object.fromEntries(paletteKeys.map(k=>[k,state[k]])),useCustomPalette:state.useCustomPalette,fill1:s.fill1,fill2:s.fill2,stroke:s.stroke,extrude:s.extrude}}
function clearTone(restore=true){if(state.toneBase&&restore){for(const k of paletteKeys)state[k]=state.toneBase[k];state.useCustomPalette=state.toneBase.useCustomPalette}state.toneId=-1;state.toneBase=null;paintTone()}
function applyTone(index){if(index<0){clearTone();syncAllControlsFromState();scheduleRender();return}if(!tonePresets[index])return;
 if(!state.toneBase)state.toneBase=captureTone();state.toneId=index;const b=state.toneBase,[,accent,light,dark]=tonePresets[index],t=state.toneStrength/100;
 state.useCustomPalette=t>0||b.useCustomPalette;state.customFill1=toneMix(b.fill1,light,t);state.customFill2=toneMix(b.fill2,accent,t);state.customStroke=toneMix(b.stroke,dark,t);state.customExtrude=toneMix(b.extrude,dark,t);
 const target={hlFillColor:light,badgeBg:dark,tint:accent,overlayColor:accent,textureColor:light};for(const k of Object.keys(target))state[k]=toneMix(b[k],target[k],t);
 syncAllControlsFromState();paintTone();scheduleRender()
}
const toneButtons=[];
function paintTone(){if(!$('toneSwatches'))return;toneButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===state.toneId+1)));$('toneName').textContent=state.toneId<0?'สีเดิม':tonePresets[state.toneId][0];$('toneIntensity').disabled=state.toneId<0;$('toneIntensity').value=state.toneStrength;$('toneAmount').textContent=state.toneStrength+'%'}
const toneAuto=runAutoLayout,toneRef=applyReference,toneFix=fixReadability;
runAutoLayout=function(remix){clearTone();toneAuto(remix)};
applyReference=function(){if(refColors.length)clearTone();toneRef()};
fixReadability=function(){clearTone();toneFix()};
const somchaiFolderId='permanent-somchai';
let gridSignature='',gridButtons=new Map(),subjectPending=Promise.resolve(true),subjectCache=new Map(),subjectLoadError=false;
function initSomchaiLibrary(){assetLibrary.folders=[{id:somchaiFolderId,name:'Somchai',items:[]}];assetLibrary.activeFolderId=somchaiFolderId;renderFolderTabs();renderAssetGrid()}
addPermanentSubject=function(item){if(String(item.folder).split('/')[0].toLowerCase()!=='somchai')return;const f=currentFolder();if(!f||f.items.some(x=>x.src===item.src))return;
 const thumb=typeof item.thumb==='string'&&item.thumb.startsWith('./assets/wordart-thumbs/')&&!item.thumb.includes('..')?item.thumb:item.src;
 f.items.push({id:'permanent-'+(++mediaSeq),name:item.name,src:item.src,thumb,permanent:true})};
renderFolderTabs=function(){const f=currentFolder();$('folderTabs').replaceChildren();$('removeFolder').disabled=true;$('subjectCount').textContent='Somchai · '+(f?.items.length||0)};
function updateSubjectSelection(){for(const [id,b] of gridButtons){const active=id===assetLibrary.activeItemId;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))}
 $('removeAsset').disabled=!currentFolder()?.items.some(i=>i.id===assetLibrary.activeItemId&&!i.permanent)}
renderAssetGrid=function(){const items=currentFolder()?.items||[],box=$('assetGrid'),signature=items.map(i=>i.id).join('|');if(signature!==gridSignature||!gridButtons.size){gridSignature=signature;box.replaceChildren();gridButtons=new Map();
 if(!items.length){const p=document.createElement('p');p.className='hint';p.textContent='กำลังอ่านคลัง Somchai / เพิ่มรูปจากเครื่องได้';box.append(p)}
 items.forEach((item,index)=>{const b=document.createElement('button'),im=new Image(),label=document.createElement('span');b.type='button';b.className='asset';b.title=item.name;b.setAttribute('aria-label','Somchai '+(index+1)+' · '+item.name);
 im.alt='';im.loading='lazy';im.decoding='async';im.width=144;im.height=168;im.src=item.thumb||item.src;label.textContent='รูป '+(index+1);b.append(im,label);b.onclick=()=>selectAssetItem(item);box.append(b);gridButtons.set(item.id,b)})}
 $('subjectCount').textContent='Somchai · '+items.length;updateSubjectSelection()};
function subjectStatus(message){$('subjectLoadStatus').textContent=message;$('subjectLoadStatus').hidden=!message}
function rememberSubject(src,im){subjectCache.delete(src);subjectCache.set(src,im);while(subjectCache.size>3)subjectCache.delete(subjectCache.keys().next().value)}
selectAssetItem=function(item){const token=++subjectLoadToken;assetLibrary.activeItemId=item.id;updateSubjectSelection();subjectLoadError=false;subjectStatus('กำลังโหลดภาพต้นฉบับ…');const previous=state.subjectImg;let fullReady=false;
 const cached=subjectCache.get(item.src);if(cached){state.subjectImg=cached;processedSource=null;rememberSubject(item.src,cached);subjectStatus('');scheduleRender();return subjectPending=Promise.resolve(true)}
 // A compact alpha thumbnail gives immediate feedback; original PNG replaces it when ready.
 if(item.thumb&&item.thumb!==item.src)loadImage(item.thumb).then(im=>{if(token===subjectLoadToken&&!fullReady){state.subjectImg=im;processedSource=null;scheduleRender()}}).catch(()=>{});
 subjectPending=(async()=>{try{const im=await loadImage(item.src);if(token!==subjectLoadToken)return false;fullReady=true;state.subjectImg=im;rememberSubject(item.src,im);processedSource=null;subjectStatus('');scheduleRender();return true}catch(e){if(token===subjectLoadToken){fullReady=true;state.subjectImg=previous;assetLibrary.activeItemId='';subjectLoadError=true;updateSubjectSelection();subjectStatus('โหลดภาพต้นฉบับไม่ได้ · เลือกอีกครั้ง');scheduleRender()}return false}})();return subjectPending
};
const clearQuickSubject=clearSubject;
clearSubject=function(){clearQuickSubject();subjectLoadError=false;subjectPending=Promise.resolve(true);subjectStatus('')};
async function ensureSubjectReady(){const token=subjectLoadToken;if(!await subjectPending||token!==subjectLoadToken||subjectLoadError)throw Error('กรุณารอภาพต้นฉบับ หรือเลือกภาพอีกครั้ง')}
const originalQuickExport=exportPng;
exportPng=async function(){// Never export a temporary thumbnail, even if clicked while loading.
 try{await ensureSubjectReady()}catch(e){showToast(e.message);return}return originalQuickExport()};
async function addLocalSomchai(input){const files=Array.from(input.files||[]),folder=currentFolder();let first=null;
 for(const file of files){if(!file.type.startsWith('image/'))continue;try{if(file.size>30*1024*1024)throw Error('รูปต้องไม่เกิน 30 MB');const src=URL.createObjectURL(file);const item={id:'local-'+(++mediaSeq),name:file.name,src,permanent:false};folder.items.push(item);first??=item}catch(e){showToast(e.message)}}
 input.value='';renderAssetGrid();if(first)await selectAssetItem(first)
}
function initQuickWorkflow(){
 const sw=$('toneSwatches');[null,...tonePresets].forEach((p,i)=>{const b=document.createElement('button');b.type='button';b.className='tone-dot'+(p?'':' tone-none');b.title=p?p[0]:'สีเดิม';b.setAttribute('aria-label',b.title);if(p)b.style.background='conic-gradient('+p[1]+' 0deg 120deg,'+p[2]+' 120deg 240deg,'+p[3]+' 240deg 360deg)';b.onclick=()=>applyTone(i-1);sw.append(b);toneButtons.push(b)});paintTone();
 $('toneIntensity').oninput=()=>{state.toneStrength=Number($('toneIntensity').value);applyTone(state.toneId)};
 $('styleSelect').addEventListener('change',()=>{if(state.toneBase){clearTone();syncAllControlsFromState();scheduleRender()}});
 for(const [id,key] of Object.entries(controlMap))if(paletteKeys.includes(key))$(id).addEventListener('input',()=>{if(state.toneBase)clearTone(false)});
 $('customPalette').addEventListener('change',()=>{if(state.toneBase)clearTone(false)});
 $('subjectFiles').onchange=()=>addLocalSomchai($('subjectFiles'));$('subjectFolderFiles').onchange=()=>addLocalSomchai($('subjectFolderFiles'));
 $('removeAsset').onclick=()=>{const f=currentFolder(),a=f?.items.find(i=>i.id===assetLibrary.activeItemId);if(!a||a.permanent||!confirm('ลบรูปนี้จากคลังชั่วคราว?'))return;clearSubject();f.items=f.items.filter(i=>i!==a);subjectCache.delete(a.src);URL.revokeObjectURL(a.src);renderAssetGrid()};
 $('clearSubject').onclick=clearSubject;
 const reset=$('resetBtn').onclick;$('resetBtn').onclick=()=>{const previous=state;reset();if(previous!==state){paintTone();for(const el of root.querySelectorAll('details[open]'))el.open=false}};
 $('exportBtn').onclick=exportPng;
}
