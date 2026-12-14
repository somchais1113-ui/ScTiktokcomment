// V2.6.8 — independent BG-Obj layer and direct manipulation on Cover preview.
const preCoverDefaults=defaults;
const bgObjectDefaults={bgObjImg:null,bgObjId:'',bgObjScale:90,bgObjX:50,bgObjY:50,bgObjOpacity:100};
defaults=()=>({...preCoverDefaults(),...bgObjectDefaults});
Object.assign(state,bgObjectDefaults);
definitions.push(['bgObjSliders','bgObjScale','ขนาด (%)',10,200,90,1],['bgObjSliders','bgObjX','ตำแหน่ง X',0,100,50,1],['bgObjSliders','bgObjY','ตำแหน่ง Y',0,100,50,1],['bgObjSliders','bgObjOpacity','ความทึบ (%)',0,100,100,1]);
const bgObjectItems=[],bgObjectButtons=new Map();
let bgObjectToken=0,bgObjPending=Promise.resolve(true),bgObjError=false,bgObjSignature=null;
const bgObjCache=new Map();
function objectRect(w,h,img=state.bgObjImg){
 if(!img)return null;const iw=img.naturalWidth||img.width,ih=img.naturalHeight||img.height;if(!iw||!ih)return null;
 const k=Math.min(w/iw,h/ih)*state.bgObjScale/100,dw=iw*k,dh=ih*k;
 return {x:w*state.bgObjX/100-dw/2,y:h*state.bgObjY/100-dh/2,w:dw,h:dh}
}
function drawBackgroundObject(ctx,w,h){const r=objectRect(w,h);if(!r||!state.bgObjOpacity)return;ctx.save();ctx.globalAlpha=state.bgObjOpacity/100;ctx.drawImage(state.bgObjImg,r.x,r.y,r.w,r.h);ctx.restore()}
function addPermanentBgObject(item){
 if(bgObjectItems.some(x=>x.src===item.src))return;
 const thumb=typeof item.thumb==='string'&&item.thumb.startsWith('./assets/wordart-thumbs/')&&!item.thumb.includes('..')?item.thumb:item.src;
 bgObjectItems.push({id:'bgobj-'+(++mediaSeq),name:item.name,src:item.src,thumb,permanent:true})
}
function bgObjectStatus(msg){$('bgObjStatus').textContent=msg;$('bgObjStatus').hidden=!msg}
function paintBgObjSelection(){for(const [id,b] of bgObjectButtons){const yes=id===state.bgObjId;b.classList.toggle('active',yes);b.setAttribute('aria-pressed',String(yes))}}
function renderBgObjectGrid(){
 const box=$('bgObjGrid'),signature=bgObjectItems.map(x=>x.id).join('|');
 if(bgObjSignature!==signature){bgObjSignature=signature;box.replaceChildren();bgObjectButtons.clear();
  if(!bgObjectItems.length){const p=document.createElement('p');p.className='hint';p.textContent='ยังไม่มี BG-Obj · เพิ่มจากเครื่องได้';box.append(p)}
  for(const item of bgObjectItems){const button=document.createElement('button'),image=new Image(),label=document.createElement('span');button.type='button';button.className='asset';button.title=item.name;button.setAttribute('aria-label','BG-Obj '+item.name);image.alt='';image.loading='lazy';image.decoding='async';image.width=144;image.height=168;image.src=item.thumb||item.src;label.textContent=item.name;button.append(image,label);button.onclick=()=>selectBgObject(item);box.append(button);bgObjectButtons.set(item.id,button)}
 }
 $('bgObjCount').textContent=String(bgObjectItems.length)+' รูป';paintBgObjSelection()
}
function cacheBgObj(item,im){bgObjCache.delete(item.src);bgObjCache.set(item.src,im);while(bgObjCache.size>2)bgObjCache.delete(bgObjCache.keys().next().value)}
function selectBgObject(item){const token=++bgObjectToken;bgObjError=false;state.bgObjId=item.id;paintBgObjSelection();bgObjectStatus('กำลังโหลดภาพต้นฉบับ…');let ready=false;
 const cache=bgObjCache.get(item.src);if(cache){state.bgObjImg=cache;cacheBgObj(item,cache);bgObjectStatus('');dragTarget='bgObj';scheduleRender();return bgObjPending=Promise.resolve(true)}
 // Keep the actual alpha; a small preview is temporary and never used for output.
 if(item.thumb&&item.thumb!==item.src)loadImage(item.thumb).then(im=>{if(token===bgObjectToken&&!ready){state.bgObjImg=im;dragTarget='bgObj';scheduleRender()}}).catch(()=>{});
 bgObjPending=(async()=>{try{const im=await loadImage(item.src);if(token!==bgObjectToken)return false;ready=true;state.bgObjImg=im;cacheBgObj(item,im);bgObjectStatus('');dragTarget='bgObj';scheduleRender();return true}catch(e){if(token===bgObjectToken){ready=true;state.bgObjImg=null;state.bgObjId='';bgObjError=true;paintBgObjSelection();bgObjectStatus('โหลด BG-Obj ไม่สำเร็จ · เลือกอีกครั้ง');scheduleRender()}return false}})();return bgObjPending;
}
function clearBgObject(){bgObjectToken++;state.bgObjImg=null;state.bgObjId='';bgObjError=false;bgObjPending=Promise.resolve(true);paintBgObjSelection();bgObjectStatus('');scheduleRender()}
async function uploadBgObjects(input){let first=null;for(const file of Array.from(input.files||[])){if(!file.type.startsWith('image/'))continue;try{if(file.size>30*1024*1024)throw Error('รูปต้องไม่เกิน 30 MB');const src=URL.createObjectURL(file);const item={id:'bgobj-local-'+(++mediaSeq),name:file.name,src};bgObjectItems.push(item);first??=item}catch(e){showToast(e.message)}}input.value='';renderBgObjectGrid();if(first)await selectBgObject(first)}
async function ensureCoverAssetsReady(){const token=bgObjectToken,subjectToken=subjectLoadToken;await ensureSubjectReady();if(!await bgObjPending||bgObjError||token!==bgObjectToken||subjectToken!==subjectLoadToken)throw Error('กรุณารอภาพต้นฉบับ หรือเลือกภาพอีกครั้ง')}

let dragTarget='subject',dragSession=null;
function hasLayer(target){return Boolean(target==='subject'?state.subjectImg:state.bgObjImg)}
function updateDragControls(){
 if(!hasLayer(dragTarget))dragTarget=hasLayer('subject')?'subject':'bgObj';
 $('dragToolbar').hidden=!hasLayer('subject')&&!hasLayer('bgObj');
 for(const [kind,id] of [['subject','dragPerson'],['bgObj','dragObject']]){const b=$(id);b.disabled=!hasLayer(kind);b.setAttribute('aria-pressed',String(dragTarget===kind&&hasLayer(kind)))}
 $('dragSmaller').disabled=$('dragLarger').disabled=!hasLayer(dragTarget);
 mainCanvas.classList?.toggle('draggable-cover',hasLayer(dragTarget));mainCanvas.classList?.toggle('cover-dragging',!!dragSession)
}
function layerKeys(target){return target==='subject'?['subjectX','subjectY','subjectScale']:['bgObjX','bgObjY','bgObjScale']}
function syncDragged(keys){for(const key of keys)$('slider-'+key).value=state[key];updateLabels();scheduleRender()}
function startCoverDrag(event){
 if(dragSession||event.isPrimary===false||(event.pointerType!=='touch'&&event.button!==undefined&&event.button!==0)||!hasLayer(dragTarget))return;
 const box=mainCanvas.getBoundingClientRect?.();if(!box?.width||!box.height)return;
 const [w,h]=getDimensions(),r=dragTarget==='subject'?getSubjectRect(w,h):objectRect(w,h);
 // Start only on the selected object's bounds, never on the outer stage.
 const px=(event.clientX-box.left)*w/box.width,py=(event.clientY-box.top)*h/box.height;
 if(!r||px<r.x||px>r.x+r.w||py<r.y||py>r.y+r.h)return;
 const [xKey,yKey]=layerKeys(dragTarget);dragSession={pointerId:event.pointerId,x:event.clientX,y:event.clientY,width:box.width,height:box.height,xKey,yKey,startX:state[xKey],startY:state[yKey]};
 event.preventDefault?.();mainCanvas.setPointerCapture?.(event.pointerId);updateDragControls()
}
function moveCoverDrag(event){
 const d=dragSession;if(!d||d.pointerId!==event.pointerId)return;
 event.preventDefault?.();state[d.xKey]=clamp(Math.round(d.startX+(event.clientX-d.x)*100/d.width),0,100);state[d.yKey]=clamp(Math.round(d.startY+(event.clientY-d.y)*100/d.height),0,100);syncDragged([d.xKey,d.yKey])
}
function endCoverDrag(event){
 if(!dragSession||event.pointerId!==dragSession.pointerId)return;
 const id=dragSession.pointerId;dragSession=null;if(mainCanvas.hasPointerCapture?.(id))mainCanvas.releasePointerCapture(id);updateDragControls();scheduleRender()
}
function changeLayerScale(delta){if(!hasLayer(dragTarget))return;const key=layerKeys(dragTarget)[2],min=dragTarget==='subject'?20:10;state[key]=clamp(state[key]+delta,min,200);syncDragged([key])}
const oldCoverScore=evaluateSquintReadability;
evaluateSquintReadability=function(...args){if(dragSession)return;return oldCoverScore(...args)};
const oldObjectRender=render;
render=function(){oldObjectRender();updateDragControls()};
function initCoverObjects(){
 renderBgObjectGrid();updateDragControls();
 $('addBgObj').onclick=()=>$('bgObjFile').click();$('bgObjFile').onchange=()=>uploadBgObjects($('bgObjFile'));$('clearBgObj').onclick=clearBgObject;
 $('dragPerson').onclick=()=>{dragTarget='subject';updateDragControls()};$('dragObject').onclick=()=>{dragTarget='bgObj';updateDragControls()};
 $('dragSmaller').onclick=()=>changeLayerScale(-5);$('dragLarger').onclick=()=>changeLayerScale(5);
 mainCanvas.onpointerdown=startCoverDrag;mainCanvas.onpointermove=moveCoverDrag;mainCanvas.onpointerup=endCoverDrag;mainCanvas.onpointercancel=endCoverDrag;mainCanvas.onlostpointercapture=endCoverDrag;
 mainCanvas.onkeydown=e=>{if(!hasLayer(dragTarget)||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();const [x,y]=layerKeys(dragTarget),step=e.shiftKey?5:1;const key=e.key==='ArrowLeft'||e.key==='ArrowRight'?x:y;state[key]=clamp(state[key]+(e.key==='ArrowLeft'||e.key==='ArrowUp'?-step:step),0,100);syncDragged([key])};
 const resetBefore=$('resetBtn').onclick;$('resetBtn').onclick=()=>{const previous=state;resetBefore();if(previous!==state){clearBgObject();dragTarget='subject';dragSession=null;updateDragControls()}};
 // Selecting a person returns direct manipulation to the person, even if BG-Obj was selected previously.
 const selectPerson=selectAssetItem;selectAssetItem=function(item){dragTarget='subject';return selectPerson(item)};
}
