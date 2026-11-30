/* Local, on-demand ProRes 4444 export; no media upload. */
(function(global){
'use strict';
function spec(duration,fps){duration=Number(duration);fps=Number(fps);if(![3,5].includes(duration))throw Error('ProRes รุ่นทดลองรองรับ 3 หรือ 5 วินาที · เลือก Duration ใหม่');if(![15,24,30].includes(fps))throw Error('Unsupported FPS');return {w:1080,h:1920,duration,fps,frames:duration*fps}}
function png(canvas){return new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('PNG frame timeout')),20000);canvas.toBlob(b=>{clearTimeout(timer);b?resolve(b):reject(Error('PNG frame failed'))},'image/png')})}
function probeCanvas(){const c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d');x.fillStyle='#FF6900';x.fillRect(8,0,8,16);return c}
async function exportMOV(opts){
 const s=spec(opts.duration,opts.fps),motion=global.SCMotion;if(!motion?.nativeHeader||!global.Worker||!global.WebAssembly)throw Error('อุปกรณ์นี้ไม่รองรับ ProRes Encoder');
 let worker,header,panel,full,probe,checkTimer;let pending=null,seq=0,aborted=false,phase='init';
 const abort=err=>{aborted=true;if(pending){clearTimeout(pending.timer);pending.reject(err);pending=null}worker?.terminate()};
 const check=()=>{if(aborted||opts.cancelled()||document.hidden)throw Error('ยกเลิกหรือออกจากหน้าจอ')};
 function rpc(cmd,data={},transfer=[],ms=60000){check();return new Promise((resolve,reject)=>{const id=++seq;const timer=setTimeout(()=>abort(Error('ProRes '+phase+' timeout · ลองใช้ Mac/Desktop')),ms);pending={id,resolve,reject,timer};try{worker.postMessage({id,cmd,...data},transfer)}catch(e){abort(e)}})}
 try{
  check();worker=new Worker(new URL('./visual-prores-worker.js?v=2600',document.baseURI));worker.onmessage=e=>{const d=e.data;if(d.stage){opts.status(d.stage+' · '+Math.round((d.ratio||0)*100)+'%');return}if(!pending||d.id!==pending.id)return;const p=pending;pending=null;clearTimeout(p.timer);d.ok?p.resolve(d):p.reject(Error(d.error||'Encoder error'))};
  worker.onerror=e=>abort(Error(e.message||'ProRes worker ไม่พร้อม'));worker.onmessageerror=()=>abort(Error('ProRes worker message error'));
  checkTimer=setInterval(()=>{if(opts.cancelled()||document.hidden)abort(Error('ยกเลิกหรือออกจากหน้าจอ'))},200);
  opts.status('โหลด Encoder และตรวจ Alpha…');probe=probeCanvas();const probeBuffer=await (await png(probe)).arrayBuffer();probe.width=probe.height=1;probe=null;
  await rpc('init',{probe:probeBuffer,frames:s.frames,fps:s.fps},[probeBuffer],180000);check();
  const layout=motion.fullVideoSpec(1080,opts.bottom,s.fps);
  header=await motion.nativeHeader(opts.headerAssets,s.w,s.h);check();
  panel=document.createElement('canvas');panel.width=s.w;panel.height=layout.panelHeight;const pc=panel.getContext('2d');
  full=document.createElement('canvas');full.width=s.w;full.height=s.h;const fc=full.getContext('2d');if(!fc||!pc)throw Error('Canvas unavailable');
  phase='frames';for(let i=0;i<s.frames;i++){check();fc.clearRect(0,0,s.w,s.h);fc.drawImage(header,0,0);motion.draw(pc,s.w,layout.panelHeight,opts.topic,motion.phaseAt(opts.loop?i/s.fps:i/(s.frames-1)*s.duration,s.duration,opts.loop));fc.drawImage(panel,0,layout.top);
  const buf=await (await png(full)).arrayBuffer();check();await rpc('frame',{index:i,buffer:buf},[buf]);opts.status('Render Full HD · '+(i+1)+' / '+s.frames)}
  for(const c of [full,panel,header]){c.width=1;c.height=1}full=panel=header=null;phase='encode';opts.status('Encode ProRes 4444…');
  const result=await rpc('encode',{},[],360000);check();const bytes=new Uint8Array(result.buffer);const d=motion.mp4Dimensions(bytes);if(!d||d.w!==s.w||d.h!==s.h||d.codec!=='ap4h')throw Error('MOV ไม่ผ่านการตรวจ Codec / Resolution');
  return new Blob([result.buffer],{type:'video/quicktime'});
 }finally{clearInterval(checkTimer);worker?.terminate();for(const c of [header,panel,full,probe])if(c){c.width=1;c.height=1}}
}
global.SCProRes=Object.freeze({spec,exportMOV});
})(typeof window!=='undefined'?window:globalThis);
