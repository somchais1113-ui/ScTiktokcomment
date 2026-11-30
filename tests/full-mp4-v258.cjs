/* Run: node tests/full-mp4-v258.cjs */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const sandbox={globalThis:null};sandbox.globalThis=sandbox;
vm.runInNewContext(fs.readFileSync('visual-motion.js','utf8'),sandbox);
const m=sandbox.SCMotion;
assert.equal(m.mp4Format(),null);
sandbox.HTMLCanvasElement=function(){};
sandbox.HTMLCanvasElement.prototype.captureStream=function(){};
sandbox.MediaRecorder={isTypeSupported:s=>s==='video/webm'};
assert.equal(m.mp4Format(),null);
sandbox.MediaRecorder={isTypeSupported:s=>s.startsWith('video/mp4;codecs=avc1')};
assert.equal(m.mp4Format().ext,'mp4');
for(const width of [540,720,1080])for(const bottom of [25,35,45])for(const fps of [15,24,30]){
 const s=m.fullVideoSpec(width,bottom,fps);
 assert.equal(s.w,width);assert.equal(s.h,width*16/9);assert.equal(s.top+s.panelHeight,s.h);assert.equal(s.fps,fps);
 assert.equal(s.top,m.fullSpec(width,bottom,fps).top);
}
assert.equal(m.fullSpec(1080,35,30).fps,8);
for(const f of ['visual-studio.js','sw.js'])new vm.Script(fs.readFileSync(f,'utf8'));
const html=fs.readFileSync('index.html','utf8'),studio=fs.readFileSync('visual-studio.js','utf8');
for(const id of ['visualFullMp4','visualFullGreen','visualFullGif']){assert.equal((html.match(new RegExp('id="'+id+'"','g'))||[]).length,1);assert(studio.includes("$('"+id+"').addEventListener"))}
assert(html.includes('visual-motion.js?v=2580')&&html.includes('visual-studio.js?v=2580'));
console.log('Full MP4 source regression PASS (not real browser encode)');
