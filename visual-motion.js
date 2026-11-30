/* SCWORK local Motion Visual Engine v1. No external libraries or API. */
(function(global){
'use strict';
const navy='#17355D',orange='#FF6900',ink='#172D4B',muted='#53657C',panel='#F1F4F8',line='#C9D4E1',C='#00A9D6',M='#DB267C',Y='#F7D33B';
const themes={
 ppi:['SAME PIXELS · DIFFERENT SIZE','จำนวนพิกเซลเท่าเดิม ขนาดพิมพ์เพิ่มขึ้น PPI ลดลง'],
 color:['RGB / CMYK · CONCEPT','ภาพจำลองการผสมแสงและหมึก ไม่ใช่ Color Proof'],
 bleed:['BLEED / TRIM','เผื่อภาพออกนอกแนวตัดตามสเปกโรงพิมพ์'],
 black:['K100 / RICH BLACK','สูตรหมึกและปริมาณหมึกรวมต้องยืนยันกับโรงพิมพ์'],
 pantone:['COATED / UNCOATED','สีจำลองบนผิวกระดาษ ไม่ใช่ค่า Pantone จริง'],
 halftone:['AM HALFTONE · FIXED SPACING','ระยะห่างจุดคงที่ เปลี่ยนขนาดจุด'],
 overprint:['OVERPRINT / KNOCKOUT','ภาพจำลองการซ้อนหมึก ไม่ใช่ Color Proof'],
 register:['CMYK · REGISTRATION','ภาพขยายจำลองตำแหน่งเพลทสี'],
 fold:['CREASE / FOLD','ภาพจำลองแรงยืดที่ผิวด้านนอก ไม่ใช่ผลทดสอบวัสดุ']
};
const pro=global.SCProKnowledge;if(pro)for(const [key,d] of Object.entries(pro.data))themes[key.startsWith('basic-')?key.slice(6):'pro-'+key]=[d.pages[0][2],d.pages[0][3]];
function phaseAt(t,duration=5,loop=true){const v=Math.max(0,Number(t)||0)/Math.max(.1,duration);return loop?(1-Math.cos(2*Math.PI*(v%1)))/2:Math.min(1,v)}
function draw(ctx,w,h,topic,p){if(!themes[topic])throw Error('Unknown motion topic');p=Math.max(0,Math.min(1,p));ctx.save();ctx.clearRect(0,0,w,h);ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h);ctx.restore();ctx.save();const sx=w/1080,logicalH=h/sx;ctx.scale(sx,sx);
const R=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)},D=(x,y,r,c)=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=c;ctx.fill()},L=(x,y,X,Y,c=navy,sw=3)=>{ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.lineWidth=sw;ctx.strokeStyle=c;ctx.stroke()},T=(s,x,y,size=28,c=ink,weight=600)=>{ctx.font=weight+' '+size+'px Arial, "Noto Sans Thai", Thonburi, Tahoma, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=c;ctx.fillText(s,x,y,1000)},O=(x,y,w,h,c=navy,sw=3)=>{ctx.strokeStyle=c;ctx.lineWidth=sw;ctx.strokeRect(x,y,w,h)};
R(0,0,1080,8,orange);T(themes[topic][0],540,42,30,navy,800);T(themes[topic][1],540,logicalH-86,25,navy,500);
// Fit the animation between the stationary heading and platform-safe footer.
const maxH=Math.max(50,logicalH-174),scale=Math.min(920/800,maxH/440);ctx.save();ctx.translate((1080-800*scale)/2,74+(maxH-440*scale)/2);ctx.scale(scale,scale);
const grid=(x,y,cell)=>{for(let i=0;i<12;i++)for(let j=0;j<12;j++)R(x+i*cell,y+j*cell,cell+.05,cell+.05,Math.hypot(i-5.5,j-5.5)<4?orange:navy)};
const pair=()=>{R(18,20,372,390,panel);R(410,20,372,390,panel)};
if(topic.startsWith('pro-')||pro?.data['basic-'+topic]){pro.paint(ctx,topic.startsWith('pro-')?topic.slice(4):'basic-'+topic,0,p);ctx.restore();ctx.restore();return;}
switch(topic){
case 'ppi':{const cell=8+16*p,inch=4+8*p;pair();T('4 inches',204,62,29);grid(156,135,8);T('300 PPI',204,359,40,navy,800);T(inch.toFixed(1)+' inches',596,62,29);grid(596-cell*6,202-cell*6,cell);T(Math.round(1200/inch)+' PPI',596,381,40,orange,800);break}
case 'color':{pair();T('RGB · LIGHT',204,62,28);T('CMY · INK',596,62,28);R(43,96,322,230,'#121820');ctx.globalCompositeOperation='lighter';['#FF0000','#00FF00','#0000FF'].forEach((c,i)=>{const a=i*Math.PI*2/3-Math.PI/2,off=70-47*p;D(204+Math.cos(a)*off,211+Math.sin(a)*off,65,c)});ctx.globalCompositeOperation='source-over';R(435,96,322,230,'#fff');ctx.globalCompositeOperation='multiply';[C,M,Y].forEach((c,i)=>{const a=i*Math.PI*2/3-Math.PI/2,off=70-47*p;D(596+Math.cos(a)*off,211+Math.sin(a)*off,65,c)});ctx.globalCompositeOperation='source-over';T('Additive',204,368,26);T('Subtractive',596,368,26);break}
case 'bleed':{pair();T('NO BLEED',204,62,29);T('WITH BLEED',596,62,29);for(const [x,b] of [[204,false],[596,true]]){R(x-122,100,244,240,'#fff');R(x-108-(b?14:0),114-(b?14:0),216+(b?28:0),212+(b?28:0),orange);const dx=p*12;O(x-108+dx,114,216,212,navy,4);L(x-108+dx,87,x-108+dx,345,navy,2);T(b?'สีเต็มขอบ':'เสี่ยงเกิดขอบขาว',x,373,25)}break}
case 'black':{pair();T('K100',204,63,31);T('RICH BLACK',596,63,31);const cols=[C,M,Y,'#202020'];for(let i=0;i<4;i++){R(42+i*82,103,65,78,i===3?cols[i]:'#fff');O(42+i*82,103,65,78,line,2);T(['C','M','Y','K'][i],74+i*82,206,24);R(434+i*82,103,65,78,cols[i]);if(i<3)R(434+i*82,103,65,78*(1-p),'#fff');O(434+i*82,103,65,78,line,2);T(['C','M','Y','K'][i],466+i*82,206,24)}R(62,245,284,100,'#303030');const v=Math.round(48-28*p);R(454,245,284,100,'rgb('+v+','+v+','+v+')');T('K only',204,377,25);T('CMY + K ตามสเปก',596,377,25);break}
case 'pantone':{pair();T('C · COATED',204,62,28);T('U · UNCOATED',596,62,28);R(53,110,302,225,'#E96B29');R(445,110,302,225,'#C5784D');ctx.globalAlpha=.16*p;for(let i=0;i<20;i++)L(450+i*15,110,450+i*15,335,'#5C4233',1);ctx.globalAlpha=1;R(53,110,302,4+8*p,'#F6C49E');T('ผิวเคลือบ',204,372,25);T('ไม่เคลือบ',596,372,25);break}
case 'halftone':{R(18,20,764,390,panel);const rad=3+13*p;for(let i=0;i<17;i++)for(let j=0;j<7;j++)D(62+i*42,70+j*42,rad,navy);T('พื้นที่จุดหมึก ≈ '+Math.round(Math.PI*rad*rad/(42*42)*100)+'%',400,383,32,navy,800);break}
case 'overprint':{pair();T('OVERPRINT',204,63,28);T('KNOCKOUT',596,63,28);for(const [x,over] of [[40,true],[432,false]]){R(x+20,112,185,185,C);const xx=x+145-60*p;R(xx,162,175,165,Y);if(over){const left=Math.max(x+20,xx),right=Math.min(x+205,xx+175);if(right>left)R(left,162,right-left,135,'#299B60')}}T('หมึกซ้อน',204,374,25);T('เว้นสีด้านล่าง',596,374,25);break}
case 'register':{pair();T('ALIGNED',204,64,29);T('SHIFTED',596,64,29);for(const [x,d] of [[204,0],[596,25*p]]){D(x-d,220,90,C);D(x+d,220,90,M);D(x,220+d,90,Y);D(x,220,90-d*.5,'#263241');L(x-125,220,x+125,220,navy,2);L(x,94,x,346,navy,2)}T('ตรงตำแหน่ง',204,375,25);T('คลาดตำแหน่ง',596,375,25);break}
case 'fold':{R(18,20,764,390,panel);const y=275-136*p;ctx.lineJoin='round';ctx.lineCap='round';ctx.beginPath();ctx.moveTo(130,275);ctx.lineTo(400,y);ctx.lineTo(670,275);ctx.lineWidth=42;ctx.strokeStyle='#D6B58D';ctx.stroke();ctx.beginPath();ctx.moveTo(130,253);ctx.lineTo(400,y-22);ctx.lineTo(670,253);ctx.lineWidth=10;ctx.strokeStyle=orange;ctx.stroke();if(p>.55){ctx.globalAlpha=(p-.55)/.45;for(let i=-2;i<=2;i++)L(400+i*13,y-25+Math.abs(i)*5,404+i*13,y-11+Math.abs(i)*5,'#fff',3);ctx.globalAlpha=1}T('OUTER SURFACE · แรงยืด',400,365,29,navy,700);break}
}ctx.restore();ctx.restore()}
// GIF89a with bounded 9-bit LZW dictionaries, no full-frame accumulation.
const palette=new Uint8Array(768);for(let i=0;i<256;i++){palette[i*3]=Math.round(((i>>5)&7)*255/7);palette[i*3+1]=Math.round(((i>>2)&7)*255/7);palette[i*3+2]=Math.round((i&3)*255/3)}
function quantize(rgba){const out=new Uint8Array(rgba.length/4);for(let j=0,i=0;j<out.length;j++,i+=4)out[j]=(Math.round(rgba[i]*7/255)<<5)|(Math.round(rgba[i+1]*7/255)<<2)|Math.round(rgba[i+2]*3/255);return out}
function lzw(pixels){let bytes=[],acc=0,bits=0,next=258,dict=new Map();function code(v){acc|=v<<bits;bits+=9;while(bits>=8){bytes.push(acc&255);acc>>>=8;bits-=8}}code(256);if(pixels.length){let prefix=pixels[0];for(let i=1;i<pixels.length;i++){const c=pixels[i],key=prefix*256+c,hit=dict.get(key);if(hit!==undefined){prefix=hit;continue}code(prefix);if(next<510){dict.set(key,next++)}else{code(256);dict.clear();next=258}prefix=c}code(prefix)}code(257);if(bits)bytes.push(acc&255);return Uint8Array.from(bytes)}
const le=n=>[n&255,(n>>8)&255],ascii=s=>Array.from(s,x=>x.charCodeAt(0));
function gifHeader(w,h,loop){return Uint8Array.from([...ascii('GIF89a'),...le(w),...le(h),0xF7,0,0,...palette,...(loop?[0x21,0xFF,11,...ascii('NETSCAPE2.0'),3,1,0,0,0]:[])])}
function gifFrame(w,h,rgba,delay){const data=lzw(quantize(rgba)),parts=[Uint8Array.from([0x21,0xF9,4,4,...le(delay),0,0,0x2C,0,0,0,0,...le(w),...le(h),0,8])];for(let i=0;i<data.length;i+=255){const sub=data.subarray(i,i+255);parts.push(Uint8Array.of(sub.length),sub)}parts.push(Uint8Array.of(0));return parts}
function videoFormat(){if(!global.MediaRecorder||!global.HTMLCanvasElement?.prototype.captureStream)return null;for(const mime of ['video/mp4;codecs=avc1.42001f','video/mp4','video/webm;codecs=vp8','video/webm']){try{if(global.MediaRecorder.isTypeSupported(mime))return {mime,ext:mime.startsWith('video/mp4')?'mp4':'webm'}}catch{}}return null}
function dimensions(bottom,width){const height=Math.round((1920-Math.round(1920*(100-bottom)/100))*width/1080);return [width,Math.max(2,Math.round(height/2)*2)]}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function gif(opts){const [w,h]=dimensions(opts.bottom,540),canvas=global.document.createElement('canvas');canvas.width=w;canvas.height=h;const ctx=canvas.getContext('2d',{willReadFrequently:true});if(!ctx)throw Error('Canvas unavailable');const fps=Math.min(15,opts.fps),frames=Math.max(2,Math.round(opts.duration*fps)),parts=[gifHeader(w,h,opts.loop)];let bytes=parts[0].length;
try{for(let i=0;i<frames;i++){if(opts.cancelled())throw Error('ยกเลิกแล้ว');draw(ctx,w,h,opts.topic,phaseAt(opts.loop?i/fps:i/(frames-1)*opts.duration,opts.duration,opts.loop));const chunks=gifFrame(w,h,ctx.getImageData(0,0,w,h).data,Math.round((i+1)*100/fps)-Math.round(i*100/fps));for(const c of chunks){parts.push(c);bytes+=c.length}if(bytes>24*1024*1024)throw Error('GIF ใหญ่เกิน 24 MB · ลด Duration');if(i%3===0){opts.progress((i+1)/frames);await wait(0)}}parts.push(Uint8Array.of(0x3B));return new Blob(parts,{type:'image/gif'})}finally{canvas.width=1;canvas.height=1}}
async function video(opts){const fmt=videoFormat();if(!fmt)throw Error('เบราว์เซอร์นี้ไม่รองรับ Video Export');const [w,h]=dimensions(opts.bottom,720),canvas=global.document.createElement('canvas');canvas.width=w;canvas.height=h;const ctx=canvas.getContext('2d');let stream,recorder,interval,timeout;
try{if(!ctx)throw Error('Canvas unavailable');draw(ctx,w,h,opts.topic,0);stream=canvas.captureStream(opts.fps);recorder=new MediaRecorder(stream,{mimeType:fmt.mime,videoBitsPerSecond:3000000});const chunks=[];return await new Promise((resolve,reject)=>{let done=false;const fail=e=>{if(done)return;done=true;reject(e)};recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};recorder.onerror=e=>fail(e.error||Error('Video recording failed'));recorder.onstop=()=>{if(done)return;done=true;if(opts.cancelled())return reject(Error('ยกเลิกแล้ว'));const mime=recorder.mimeType||fmt.mime,blob=new Blob(chunks,{type:mime});blob.size?resolve({blob,ext:mime.startsWith('video/mp4')?'mp4':'webm'}):reject(Error('Video export empty'))};recorder.start(250);const started=performance.now();interval=setInterval(()=>{if(done)return;if(opts.cancelled()||global.document.hidden){fail(Error('ยกเลิกหรือออกจากหน้าจอ'));return}const elapsed=(performance.now()-started)/1000;try{draw(ctx,w,h,opts.topic,phaseAt(Math.min(opts.duration,elapsed),opts.duration,opts.loop));opts.progress(Math.min(1,elapsed/opts.duration));if(elapsed>=opts.duration){clearInterval(interval);if(recorder.state==='recording')recorder.stop()}}catch(e){fail(e)}},1000/opts.fps);timeout=setTimeout(()=>fail(Error('Video export timeout')),opts.duration*1000+8000)})}finally{clearInterval(interval);clearTimeout(timeout);if(recorder&&recorder.state!=='inactive')try{recorder.stop()}catch{}if(stream)stream.getTracks().forEach(t=>t.stop());canvas.width=1;canvas.height=1}}

// Unified GIF: first frame contains static header and bottom; subsequent frames
// update the opaque bottom only. Transparent index 0 is never used for opaque pixels.
const unifiedPalette=(()=>{const a=new Uint8Array(768);let i=1;
for(let r=0;r<6;r++)for(let g=0;g<6;g++)for(let b=0;b<6;b++)a.set([r*51,g*51,b*51],i++*3);
for(let j=1;j<=20;j++){const v=Math.round(j*255/21);a.set([v,v,v],i++*3)}
for(const hex of ['17355D','FF6900','172D4B','53657C','F1F4F8','C9D4E1','00A9D6','DB267C','F7D33B','263241','202020','303030','E96B29','C5784D','D6B58D','299B60','626262','181A20','F8F8FA'])a.set([parseInt(hex.slice(0,2),16),parseInt(hex.slice(2,4),16),parseInt(hex.slice(4,6),16)],i++*3);return a})();
let unifiedLookup=null;
function fullQuantize(rgba){if(!unifiedLookup){unifiedLookup=new Uint8Array(32768);for(let k=0;k<32768;k++){const r=Math.round((k>>10)*255/31),g=Math.round(((k>>5)&31)*255/31),b=Math.round((k&31)*255/31);let best=1,err=Infinity;for(let n=1;n<256;n++){const j=n*3,d=(r-unifiedPalette[j])**2+(g-unifiedPalette[j+1])**2+(b-unifiedPalette[j+2])**2;if(d<err){best=n;err=d;if(!d)break}}unifiedLookup[k]=best}}
const out=new Uint8Array(rgba.length/4);for(let j=0,i=0;j<out.length;j++,i+=4){if(rgba[i+3]<128){out[j]=0;continue}out[j]=unifiedLookup[((rgba[i]>>3)<<10)|((rgba[i+1]>>3)<<5)|(rgba[i+2]>>3)]}return out}
function fullGifHeader(w,h,loop){return Uint8Array.from([...ascii('GIF89a'),...le(w),...le(h),0xF7,0,0,...unifiedPalette,...(loop?[0x21,0xFF,11,...ascii('NETSCAPE2.0'),3,1,0,0,0]:[])])}
function fullGifFrame(w,h,rgba,delay,top=0){const data=lzw(fullQuantize(rgba)),parts=[Uint8Array.from([0x21,0xF9,4,5,...le(delay),0,0,0x2C,0,0,...le(top),...le(w),...le(h),0,8])];for(let i=0;i<data.length;i+=255){const sub=data.subarray(i,i+255);parts.push(Uint8Array.of(sub.length),sub)}parts.push(Uint8Array.of(0));return parts}
function fullSpec(width,bottom,requestedFPS){const w=[540,720,1080].includes(Number(width))?Number(width):720,h=w*16/9,b=Math.max(25,Math.min(45,Number(bottom)||35)),originalTop=1920-Math.round(1920*b/100),top=Math.round(originalTop*w/1080),limit=w===1080?8:w===720?12:15;return {w,h,top,panelHeight:h-top,fps:Math.max(1,Math.min(limit,Number(requestedFPS)||15)),limit}}
async function loadHeader(svg){const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}));try{return await new Promise((resolve,reject)=>{const im=new Image(),timer=setTimeout(()=>reject(Error('โหลด Header ไม่สำเร็จ')),12000);im.onload=()=>{clearTimeout(timer);resolve(im)};im.onerror=()=>{clearTimeout(timer);reject(Error('อ่าน Header ไม่สำเร็จ'))};im.src=url})}finally{URL.revokeObjectURL(url)}}
async function fullGif(opts){const {w,h,top,panelHeight,fps}=fullSpec(opts.width,opts.bottom,opts.fps),frames=Math.max(2,Math.round(opts.duration*fps)),parts=[fullGifHeader(w,h,opts.loop)];let bytes=parts[0].length,full=null,panel=null;
const append=chunks=>{for(const c of chunks){parts.push(c);bytes+=c.length}if(bytes>24*1024*1024)throw Error('GIF ใหญ่เกิน 24 MB · ลดความละเอียดหรือ Duration')};
try{if(opts.cancelled())throw Error('ยกเลิกแล้ว');const header=await loadHeader(opts.headerSVG);if(opts.cancelled())throw Error('ยกเลิกแล้ว');full=global.document.createElement('canvas');full.width=w;full.height=h;const fc=full.getContext('2d',{willReadFrequently:true});panel=global.document.createElement('canvas');panel.width=w;panel.height=panelHeight;const pc=panel.getContext('2d',{willReadFrequently:true});if(!fc||!pc)throw Error('Canvas unavailable');
fc.clearRect(0,0,w,h);fc.drawImage(header,0,0,w,h);
for(let i=0;i<frames;i++){if(opts.cancelled())throw Error('ยกเลิกแล้ว');draw(pc,w,panelHeight,opts.topic,phaseAt(opts.loop?i/fps:i/(frames-1)*opts.duration,opts.duration,opts.loop));const delay=Math.max(2,Math.round((i+1)*100/fps)-Math.round(i*100/fps));if(i===0){fc.drawImage(panel,0,top);append(fullGifFrame(w,h,fc.getImageData(0,0,w,h).data,delay));full.width=1;full.height=1;full=null}else{append(fullGifFrame(w,panelHeight,pc.getImageData(0,0,w,panelHeight).data,delay,top))}opts.progress((i+1)/frames);await wait(0)}
parts.push(Uint8Array.of(0x3B));return new Blob(parts,{type:'image/gif'})}finally{if(full){full.width=1;full.height=1}if(panel){panel.width=1;panel.height=1}}}


/* Full portrait H.264 MP4; native encoder only, never relabel WebM. */
function mp4Format(){
 if(!global.MediaRecorder||!global.HTMLCanvasElement?.prototype.captureStream)return null;
 for(const mime of ['video/mp4;codecs=avc1.640028','video/mp4;codecs=avc1.4D4028','video/mp4;codecs=avc1.420028','video/mp4;codecs=avc1']){
  try{if(global.MediaRecorder.isTypeSupported(mime))return {mime,ext:'mp4'}}catch{}
 }
 return null;
}

function exportBitrate(w){return w===1080?24000000:w===720?12000000:6000000}
function headerRects(tip,w,h){const f=Math.min(900/tip.w,174/tip.h),cw=tip.w*f,ch=tip.h*f,sx=w/1080,sy=h/1920;return {logo:[270*sx,22*sy,540*sx,218*sy],tip:[(1080-cw)/2*sx,(248+(174-ch)/2)*sy,cw*sx,ch*sy]}}
function containedRect(iw,ih,rect){if(!(iw>0&&ih>0))throw Error('Invalid source image');const [x,y,w,h]=rect,s=Math.min(w/iw,h/ih),dw=iw*s,dh=ih*s;return [x+(w-dw)/2,y+(h-dh)/2,dw,dh]}
function loadOriginal(src){if(typeof src!=='string'||!/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(src))return Promise.reject(Error('Invalid header source'));return new Promise((resolve,reject)=>{const im=new Image(),timer=setTimeout(()=>reject(Error('โหลด Header ไม่สำเร็จ')),12000);im.onload=()=>{clearTimeout(timer);resolve(im)};im.onerror=()=>{clearTimeout(timer);reject(Error('อ่าน Header ไม่สำเร็จ'))};im.src=src})}
async function nativeHeader(assets,w,h){if(!assets?.tip?.src||!assets.logo)throw Error('Header source unavailable');const [logo,tip]=await Promise.all([loadOriginal(assets.logo),loadOriginal(assets.tip.src)]),c=global.document.createElement('canvas');c.width=w;c.height=Math.ceil(422*h/1920);try{const ctx=c.getContext('2d');if(!ctx)throw Error('Canvas unavailable');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';const r=headerRects(assets.tip,w,h);for(const [im,rect] of [[logo,r.logo],[tip,r.tip]])ctx.drawImage(im,...containedRect(im.naturalWidth,im.naturalHeight,rect));return c}catch(e){c.width=1;c.height=1;throw e}}
function mp4Dimensions(bytes){const dv=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength),str=(p,n)=>String.fromCharCode(...bytes.subarray(p,p+n));function boxes(start,end){const out=[];for(let p=start;p+8<=end;){let size=dv.getUint32(p),head=8;if(size===1){if(p+16>end)break;size=dv.getUint32(p+8)*4294967296+dv.getUint32(p+12);head=16}else if(size===0)size=end-p;if(size<head||p+size>end)break;out.push({type:str(p+4,4),start:p+head,end:p+size});p+=size}return out}
const moov=boxes(0,bytes.length).find(b=>b.type==='moov');if(!moov)return null;for(const tr of boxes(moov.start,moov.end).filter(b=>b.type==='trak')){const children=boxes(tr.start,tr.end),mdia=children.find(b=>b.type==='mdia'),tkhd=children.find(b=>b.type==='tkhd');if(!mdia||!tkhd)continue;const md=boxes(mdia.start,mdia.end),handler=md.find(b=>b.type==='hdlr');if(!handler||handler.start+12>handler.end||str(handler.start+8,4)!=='vide')continue;const minf=md.find(b=>b.type==='minf'),stbl=minf&&boxes(minf.start,minf.end).find(b=>b.type==='stbl'),stsd=stbl&&boxes(stbl.start,stbl.end).find(b=>b.type==='stsd');if(stsd&&stsd.start+8<=stsd.end){for(const e of boxes(stsd.start+8,stsd.end)){if(['avc1','avc3','hvc1','hev1','encv','mp4v','ap4h','ap4x'].includes(e.type)&&e.start+28<=e.end){const w=dv.getUint16(e.start+24),h=dv.getUint16(e.start+26);if(w&&h)return {w,h,source:'sample-entry',codec:e.type}}}}if(tkhd.end-tkhd.start>=84){const w=dv.getUint32(tkhd.end-8)/65536,h=dv.getUint32(tkhd.end-4)/65536;if(w>0&&h>0)return {w,h,source:'track-header'}}}return null}

function fullVideoSpec(width,bottom,requestedFPS){
 const spec=fullSpec(width,bottom,requestedFPS);
 return {...spec,fps:[15,24,30].includes(Number(requestedFPS))?Number(requestedFPS):30,limit:30,bitrate:exportBitrate(spec.w)};
}
function drawFullFrame(fc,pc,header,spec,topic,phase,background){
 const {w,h,top,panelHeight}=spec;
 fc.fillStyle=background;fc.fillRect(0,0,w,h);
 fc.imageSmoothingEnabled=true;fc.imageSmoothingQuality='high';fc.drawImage(header,0,0);
 draw(pc,w,panelHeight,topic,phase);
 fc.drawImage(pc.canvas,0,top);
}
async function fullVideo(opts){
 const fmt=mp4Format();
 if(!fmt)throw Error('เบราว์เซอร์นี้ไม่รองรับ H.264 MP4 โดยตรง · ลอง Safari หรือ Chrome รุ่นใหม่');
 const spec=fullVideoSpec(opts.width,opts.bottom,opts.fps),{w,h,panelHeight,fps}=spec;
 const duration=Math.max(1,Math.min(10,Number(opts.duration)||5)),background=opts.background==='green'?'#00FF00':'#FFFFFF';
 let full,panel,stream,recorder,interval,timeout,header;
 try{
  if(opts.cancelled())throw Error('ยกเลิกแล้ว');
  header=await nativeHeader(opts.headerAssets,w,h);
  if(opts.cancelled()||global.document.hidden)throw Error('ยกเลิกแล้ว');
  full=global.document.createElement('canvas');full.width=w;full.height=h;
  panel=global.document.createElement('canvas');panel.width=w;panel.height=panelHeight;
  const fc=full.getContext('2d',{alpha:false}),pc=panel.getContext('2d');
  if(!fc||!pc)throw Error('Canvas unavailable');
  drawFullFrame(fc,pc,header,spec,opts.topic,0,background);
  stream=full.captureStream(fps);
  const track=stream.getVideoTracks()[0];if(track){try{track.contentHint='detail'}catch{}const actual=track.getSettings?.();if(actual?.width&&actual?.height&&(actual.width!==w||actual.height!==h))throw Error('Capture resolution mismatch: '+actual.width+' × '+actual.height)}
  recorder=new global.MediaRecorder(stream,{mimeType:fmt.mime,videoBitsPerSecond:spec.bitrate});
  const chunks=[];
  return await new Promise((resolve,reject)=>{
   let done=false;
   const fail=e=>{if(done)return;done=true;reject(e)};
   recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
   recorder.onerror=e=>fail(e.error||Error('MP4 recording failed'));
   recorder.onstop=async()=>{
    if(done)return;
    try{
     if(opts.cancelled())throw Error('ยกเลิกแล้ว');
     const mime=recorder.mimeType||fmt.mime;
     if(!/^video\/mp4(?:;|$)/i.test(mime))throw Error('Encoder ไม่ได้ส่งออก MP4');
     const blob=new Blob(chunks,{type:'video/mp4'});
     const prefix=new Uint8Array(await blob.slice(0,16).arrayBuffer());
     if(prefix.length<12||String.fromCharCode(...prefix.slice(4,8))!=='ftyp')throw Error('ไฟล์ MP4 ไม่สมบูรณ์');
     if(opts.cancelled())throw Error('ยกเลิกแล้ว');
     const actual=mp4Dimensions(new Uint8Array(await blob.arrayBuffer()));if(!actual)throw Error('ไม่สามารถตรวจสอบ Resolution ของ MP4 ได้');if(actual.w!==w||actual.h!==h)throw Error('MP4 ไม่ตรง Resolution: '+actual.w+' × '+actual.h+' px');if(opts.cancelled())throw Error('ยกเลิกแล้ว');if(done)return;done=true;resolve(blob);
    }catch(e){fail(e)}
   };
   recorder.start();const started=performance.now();
   interval=setInterval(()=>{
    if(done)return;
    if(opts.cancelled()||global.document.hidden){fail(Error('ยกเลิกหรือออกจากหน้าจอ'));return}
    const elapsed=(performance.now()-started)/1000;
    try{
     if(elapsed>=duration){
      clearInterval(interval);opts.progress(1);
      if(recorder.state==='recording')recorder.stop();
      return;
     }
     drawFullFrame(fc,pc,header,spec,opts.topic,phaseAt(elapsed,duration,opts.loop),background);
     opts.progress(Math.min(1,elapsed/duration));
    }catch(e){fail(e)}
   },1000/fps);
   timeout=setTimeout(()=>fail(Error('MP4 export timeout')),duration*1000+12000);
  });
 }finally{
  clearInterval(interval);clearTimeout(timeout);
  if(recorder&&recorder.state!=='inactive')try{recorder.stop()}catch{}
  if(stream)stream.getTracks().forEach(t=>t.stop());
  if(full){full.width=1;full.height=1}if(panel){panel.width=1;panel.height=1}if(header){header.width=1;header.height=1}
 }
}

global.SCMotion=Object.freeze({themes,phaseAt,draw,dimensions,quantize,lzw,gifHeader,gifFrame,videoFormat,gif,video,fullSpec,fullQuantize,fullGifHeader,fullGifFrame,fullGif,mp4Format,fullVideoSpec,drawFullFrame,fullVideo,exportBitrate,headerRects,containedRect,mp4Dimensions,nativeHeader});
})(typeof window!=='undefined'?window:globalThis);
