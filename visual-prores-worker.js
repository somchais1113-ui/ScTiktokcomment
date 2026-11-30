/* Optional local ProRes encoder. Classic worker, pinned single-thread core. */
'use strict';
const BASE='https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.10/dist/umd';
let core=null,loaded=false,bytes=0,count=0,log=[],state='new',expected=0,encoderFPS=30;
const limit=96*1024*1024;
const name=n=>'frame_'+String(n).padStart(5,'0')+'.png';
const send=(id,data,transfer=[])=>self.postMessage({id,...data},transfer);
const report=(stage,ratio)=>self.postMessage({stage,ratio});
function run(args){log=[];core.setTimeout(-1);core.exec(...args);const ret=core.ret;core.reset();if(ret!==0)throw Error('FFmpeg: '+log.slice(-4).join(' ').slice(-650));}
function rm(path){try{core.FS.unlink(path)}catch{}}
function encodeArgs(input,fps,out,frames){return ['-y','-framerate',String(fps),'-start_number','0','-i',input,'-frames:v',String(frames),'-an','-c:v','prores_ks','-profile:v','4','-pix_fmt','yuva444p10le','-alpha_bits','16','-threads','1','-f','mov',out]}
async function init(probe,frames,fps){
 if(state!=='new')throw Error('Invalid init state');state='loading';if(![15,24,30].includes(fps)||!Number.isInteger(frames)||frames<1||frames>150)throw Error('Invalid frame configuration');
 report('โหลด Encoder',0);
 const res=await fetch(BASE+'/ffmpeg-core.js');if(!res.ok)throw Error('โหลด FFmpeg ไม่สำเร็จ');const js=URL.createObjectURL(new Blob([await res.arrayBuffer()],{type:'text/javascript'}));
 try{importScripts(js)}finally{URL.revokeObjectURL(js)}
 if(typeof createFFmpegCore!=='function')throw Error('FFmpeg core unavailable');
 core=await createFFmpegCore({mainScriptUrlOrBlob:BASE+'/ffmpeg-core.js#'+btoa(JSON.stringify({wasmURL:BASE+'/ffmpeg-core.wasm',workerURL:''}))});
 core.setLogger(({message})=>{log.push(String(message));if(log.length>40)log.shift()});
 core.setProgress(({progress})=>{if(state==='encoding'&&Number.isFinite(progress))report('Encode ProRes 4444',Math.max(0,Math.min(1,progress)))});
 report('ตรวจ Codec และ Alpha',0);
 try{core.FS.writeFile('probe_00000.png',new Uint8Array(probe));run(encodeArgs('probe_%05d.png',30,'probe.mov',1));run(['-y','-i','probe.mov','-frames:v','1','-vf','alphaextract','-pix_fmt','gray','-f','rawvideo','probe.raw']);const raw=core.FS.readFile('probe.raw');if(raw.length!==256||raw[0]>3||raw[15]<252||raw[8*16+7]>3||raw[8*16+8]<252)throw Error('ProRes encoder ไม่รักษา Alpha Channel')}finally{for(const p of ['probe_00000.png','probe.mov','probe.raw'])rm(p)}
 expected=frames;encoderFPS=fps;loaded=true;state='frames';
}
self.onmessage=async e=>{const {id,cmd}=e.data;try{
 if(cmd==='init'){await init(e.data.probe,e.data.frames,e.data.fps);send(id,{ok:true});return}
 if(!loaded||state!=='frames')throw Error('Encoder not ready');
 if(cmd==='frame'){const {index,buffer}=e.data;if(index!==count||index>=expected||!(buffer instanceof ArrayBuffer))throw Error('Invalid frame');bytes+=buffer.byteLength;if(bytes>limit)throw Error('PNG frame data เกิน 96 MB · ลด Duration');core.FS.writeFile(name(index),new Uint8Array(buffer));count++;send(id,{ok:true});return}
 if(cmd==='encode'){if(count!==expected)throw Error('Frame sequence incomplete');state='encoding';report('Encode ProRes 4444',0);run(encodeArgs('frame_%05d.png',encoderFPS,'overlay.mov',count));for(let i=0;i<count;i++)rm(name(i));const st=core.FS.stat('overlay.mov');if(st.size>180*1024*1024)throw Error('MOV เกิน 180 MB');report('ตรวจ Alpha จาก MOV จริง',0);try{run(['-y','-i','overlay.mov','-frames:v','1','-vf','alphaextract','-pix_fmt','gray','-f','rawvideo','output-alpha.raw']);const alpha=core.FS.readFile('output-alpha.raw');if(alpha.length!==1080*1920||alpha[600*1080+540]>3||alpha[900*1080+540]>3||alpha[1900*1080+540]<252)throw Error('MOV ไม่ผ่านการตรวจ Alpha ของพื้นที่วิดีโอ / แผงล่าง')}finally{rm('output-alpha.raw')}const data=core.FS.readFile('overlay.mov'),buffer=data.slice().buffer;rm('overlay.mov');state='done';send(id,{ok:true,buffer},[buffer]);return}
 throw Error('Unknown command');
 }catch(err){state='failed';send(id,{ok:false,error:String(err?.message||err).slice(0,900)})}};
