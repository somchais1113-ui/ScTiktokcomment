/* SCWORK Technical Visual Library v1 — deterministic local SVG, no network or AI API. */
(function(global){
'use strict';
const P={navy:'#17355D',orange:'#FF6900',ink:'#172D4B',muted:'#53657C',paper:'#FFFFFF',panel:'#F1F4F8',line:'#C9D4E1',cyan:'#00A9D6',magenta:'#DB267C',yellow:'#F7D33B'};
const sizes={portrait:[1080,1920],wide:[1920,1080],square:[1080,1080]};
const topics={
 ppi:{source:'KL-05-006',label:'EFFECTIVE PPI',match:/ppi|dpi|พิกเซล|ภาพแตก|รูปแตก|ภาพ.{0,8}ไม่ชัด|ความละเอียด|ขยายรูป/i,note:'จำนวนพิกเซลเทียบกับขนาดพิมพ์จริงกำหนด Effective PPI; การเพิ่มตัวเลข Resolution อย่างเดียวไม่เพิ่มรายละเอียดเดิม และ 300 PPI ไม่ใช่ข้อกำหนดทุกงาน',pages:[
 {name:'Same pixels',title:['ภาพเดิม จำนวนพิกเซลเดิม'],sub:'1,200 px · เปลี่ยนขนาดพิมพ์',diagram:'pixel',foot:['ขยายขนาดพิมพ์ → Effective PPI ลดลง']},
 {name:'300 vs 100',title:['300 PPI ไม่ใช่แค่ตัวเลข'],sub:'Effective PPI = Pixels ÷ Inches',diagram:'ppi',foot:['ขนาดพิมพ์จริงเป็นตัวกำหนดความละเอียด']},
 {name:'Check first',title:['ก่อนส่งไฟล์ไปพิมพ์'],sub:'CHECK THE ACTUAL PRINT SIZE',diagram:'check',foot:['เลือกความละเอียดตามงานและระยะมอง']}
 ]},
 color:{source:'KL-02-001',label:'RGB / CMYK',match:/rgb|cmyk|สีบนจอ|สีบนหน้าจอ|สีจอ|สีพิมพ์ไม่ตรง|สีเพี้ยน|gamut/i,note:'RGB ใช้แสงเปล่งออกมา CMYK ใช้หมึกบนวัสดุพิมพ์ ขอบเขตสีต่างกัน; สีบนภาพเป็นเพียงตัวอย่างแนวคิด ไม่ใช่ ICC conversion หรือปรู๊ฟจริง',pages:[
 {name:'Light vs ink',title:['แสง กับ หมึก'],sub:'RGB vs CMYK',diagram:'systems',foot:['จอเปล่งแสง · งานพิมพ์สะท้อนแสง']},
 {name:'Color difference',title:['สีเดียวกัน อาจดูต่างกัน'],sub:'GAMUT & PRINT CONDITIONS',diagram:'gamut',foot:['ภาพจำลองแนวคิด ไม่ใช่ค่าสีที่วัดจริง']},
 {name:'Proof workflow',title:['เช็กก่อนอนุมัติสี'],sub:'COLOR MANAGEMENT',diagram:'proof',foot:['ใช้ตัวอย่างพิมพ์จริงยืนยันผล']}
 ]},
 bleed:{source:'KL-05-001',label:'BLEED / TRIM',match:/bleed|ตัดตก|เผื่อตัด|ขอบขาว/i,note:'ตัวอย่างการ์ด 100 × 150 มม. เผื่อด้านละ 3 มม. ขยายภาพจนถึงขอบ Bleed; ค่าจริงและ Safe Area ให้ยืนยันกับโรงพิมพ์',pages:[
 {name:'Trim / bleed',title:['Bleed ไม่ใช่ขนาดสำเร็จ'],sub:'100 × 150 mm · 3 mm bleed',diagram:'bleed',foot:['พื้นที่รวม 106 × 156 mm · ตัวอย่างเท่านั้น']},
 {name:'White edge',title:['ทำไมถึงมีขอบขาว?'],sub:'CUTTING TOLERANCE',diagram:'edge',foot:['ขยายสีพื้นถึงแนว Bleed ไม่ใช่ตั้งค่าอย่างเดียว']},
 {name:'Safe area',title:['เผื่อขอบนอก เว้นขอบใน'],sub:'BLEED / TRIM / SAFE AREA',diagram:'safe',foot:['ระยะจริงอ้างอิงสเปกโรงพิมพ์']}
 ]}
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const r=(x,y,w,h,fill,stroke='none',sw=1,rx=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
const t=(x,y,s,size=26,fill=P.ink,weight=600,anchor='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-size="'+size+'" font-weight="'+weight+'" fill="'+fill+'">'+esc(s)+'</text>';
const l=(x,y,X,Y,c=P.navy,w=3,dash='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>';
const circle=(x,y,rad,fill)=>'<circle cx="'+x+'" cy="'+y+'" r="'+rad+'" fill="'+fill+'"/>';
const arrow=(x,y,X,Y,c=P.navy)=>l(x,y,X,Y,c,4)+'<path d="M'+(X-11)+' '+(Y-9)+' L'+X+' '+Y+' L'+(X-11)+' '+(Y+9)+'" stroke="'+c+'" stroke-width="4" fill="none" stroke-linecap="round"/>';
function grid(x,y,cell){let s='';for(let i=0;i<12;i++)for(let j=0;j<12;j++){const d=Math.hypot(i-5.5,j-5.5);s+=r(x+i*cell,y+j*cell,cell+.03,cell+.03,d<4?P.orange:(i+j)%3===0?'#244F80':P.navy)}return s}
function card(x,y,w,h){return r(x,y,w,h,P.panel,P.line,1,14)}
function flow(labels,details){let s='';for(let i=0;i<3;i++){const x=18+i*268;s+=card(x,100,228,260)+circle(x+114,145,24,i===1?P.orange:P.navy)+t(x+114,154,String(i+1).padStart(2,'0'),22,'#FFFFFF',700)+t(x+114,224,labels[i],25)+t(x+114,274,details[i][0],21,P.muted,500)+t(x+114,306,details[i][1],21,P.muted,500);if(i<2)s+=arrow(x+232,230,x+263,230)}return s}
function diagram(kind){let s='';switch(kind){
case 'pixel':return pixelDiagram();
case 'ppi':return card(20,50,760,355)+t(400,102,'1,200 pixels',46,P.navy,800)+l(65,125,735,125,P.line,2)+t(205,205,'÷ 4 inches',32)+t(595,205,'÷ 12 inches',32)+l(400,155,400,345,P.line,2)+t(205,296,'300',84,P.navy,800)+t(595,296,'100',84,P.orange,800)+t(205,336,'PPI',28)+t(595,336,'PPI',28);
case 'check':return flow(['Pixels','Print size','Effective PPI'],[['ต้นฉบับ','มีกี่พิกเซล'],['จะพิมพ์','ขนาดเท่าไร'],['เทียบกับ','สเปกงานจริง']]);
case 'systems':{
s+=card(20,40,370,380)+card(410,40,370,380)+t(205,92,'RGB',42,P.navy,800)+t(595,92,'CMYK',42,P.navy,800);
s+=r(68,125,274,173,'#111827','none',0,12)+r(84,141,242,141,'#111827')+circle(135,211,34,'#FF3434')+circle(205,211,34,'#28F15A')+circle(275,211,34,'#3D70FF')+l(205,298,205,321)+l(160,321,250,321)+t(205,367,'LIGHT',27,P.navy,800);
s+=r(459,125,272,173,'#FFFFFF',P.line,2,5);[P.cyan,P.magenta,P.yellow,'#202020'].forEach((c,i)=>{s+=r(477+i*60,149,52,120,c)+t(503+i*60,288,['C','M','Y','K'][i],20)});return s+t(595,367,'INK ON PAPER',27,P.navy,800)}
case 'gamut':return card(20,50,370,350)+card(410,50,370,350)+t(205,103,'SCREEN',28)+t(595,103,'PRINT',28)+r(80,134,250,172,'#FF6900','none',0,8)+r(470,134,250,172,'#CF713C','none',0,8)+t(205,352,'RGB example',23,P.muted)+t(595,352,'Print illustration',23,P.muted)+arrow(375,220,425,220,P.navy);
case 'proof':return flow(['Profile','Soft proof','Print proof'],[['ถามสเปก','โรงพิมพ์'],['จำลองสี','บนจอ'],['ตรวจ','ตัวอย่างจริง']]);
case 'bleed':{
const x=100,y=55,k=2.1,w=100*k,h=150*k,b=3*k;return r(x-b,y-b,w+2*b,h+2*b,P.orange)+r(x,y,w,h,'none',P.navy,3)+l(x,y+h+20,x+w,y+h+20,P.navy,2)+l(x,y+h+12,x,y+h+28)+l(x+w,y+h+12,x+w,y+h+28)+t(x+w/2,y+h+53,'100 mm',25)+l(x+w+24,y,x+w+24,y+h,P.navy,2)+l(x+w+16,y,x+w+32,y)+l(x+w+16,y+h,x+w+32,y+h)+t(x+w+42,y+h/2,'150 mm',25,P.ink,600,'start')+card(430,60,345,310)+r(454,110,30,30,P.orange)+t(500,133,'Bleed · 3 mm',25,P.ink,700,'start')+r(454,178,30,30,'none',P.navy,3)+t(500,201,'Trim line',25,P.ink,700,'start')+t(602,278,'106 × 156',42,P.navy,800)+t(602,314,'mm including bleed',22,P.muted)}
case 'edge':return card(20,40,370,370)+card(410,40,370,370)+t(205,91,'NO BLEED',27)+t(595,91,'WITH BLEED',27)+r(96,118,218,218,'#FFFFFF',P.line,1)+r(96,118,202,218,P.orange)+r(82,104,232,232,'none',P.navy,2)+r(486,104,232,246,P.orange)+r(500,118,218,218,'none',P.navy,2)+l(306,220,345,220,P.navy,2)+t(205,380,'ขอบขาว',26,P.navy,700)+t(595,380,'สีเต็มขอบ',26,P.navy,700);
case 'safe':return r(88,38,252,370,P.orange)+r(100,50,228,346,'#F7AF79',P.navy,3)+r(123,74,182,298,'#FFF5EB',P.navy,2)+t(214,213,'LOGO',34,P.navy,800)+t(214,250,'TEXT',24,P.navy)+card(390,65,390,320)+r(410,105,30,30,P.orange)+t(456,128,'Bleed',29,P.ink,700,'start')+r(410,185,30,30,'#F7AF79',P.navy,2)+t(456,208,'Trim',29,P.ink,700,'start')+r(410,265,30,30,'#FFF5EB',P.navy,2)+t(456,288,'Safe area',29,P.ink,700,'start');
default:throw Error('Unknown diagram');
}}
// Visual comparison uses the exact same 12×12 schematic grid, drawn at 1:3 physical scale.
function pixelDiagram(){return card(12,20,294,420)+card(324,20,464,420)+t(159,66,'4 in',30)+grid(111,147,8)+t(159,310,'300 PPI',34,P.navy,800)+t(159,353,'1,200 px',24,P.muted)+t(556,66,'12 in',30)+grid(412,85,24)+t(556,416,'100 PPI',32,P.orange,800)}
function makeSVG(topic,index,ratio,brand=true){const topicData=topics[topic],size=sizes[ratio],page=topicData?.pages[index];if(!size||!page)throw Error('Unknown visual selection');const [w,h]=size,top=ratio==='portrait'?400:315,bottom=h-175,scale=Math.min((w-120)/800,(bottom-top)/460),dw=800*scale,dh=460*scale,dy=top+(bottom-top-dh)/2,dx=(w-dw)/2,headline=ratio==='wide'?62:52;
let svg=r(0,0,w,h,P.paper)+r(0,0,w,12,P.navy)+r(60,65,66,8,P.orange)+t(60,116,topicData.label,26,P.navy,800,'start')+t(w-60,116,String(index+1).padStart(2,'0')+' / 03',23,P.muted,600,'end');
page.title.forEach((line,i)=>{svg+=t(w/2,ratio==='portrait'?240+i*64:205+i*64,line,headline,P.navy,800)});svg+=t(w/2,ratio==='portrait'?305:265,page.sub,29,P.muted,500);
svg+='<g transform="translate('+dx+' '+dy+') scale('+scale+')">'+(page.diagram==='pixel'?pixelDiagram():diagram(page.diagram))+'</g>';
page.foot.forEach((line,i)=>{svg+=t(w/2,h-112+i*36,line,ratio==='wide'?31:27,P.navy,600)});
svg+=l(60,h-72,w-60,h-72,P.line,2);if(brand)svg+=t(60,h-34,'SCWORK / PRINT KNOWLEDGE',22,P.navy,800,'start');svg+=t(w-60,h-34,'TECHNICAL VISUAL',20,P.muted,600,'end');
return '<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" font-family="Arial, Noto Sans Thai, Thonburi, Tahoma, sans-serif" role="img"><title>'+esc(page.title.join(' '))+'</title>'+svg+'</svg>'}
function matchTopic(q){const query=String(q||'').trim(),matches=Object.keys(topics).filter(k=>topics[k].match.test(query));if(matches.length!==1)return null;const k=matches[0];if(k==='color'&&/rich.?black|k100|ดำสี่สี|หมึกดำ|สีดำ|pantone|แพนโทน|over.?print|halftone|ฮาล์ฟโทน|icc|profile|โปรไฟล์/i.test(query))return null;const engine=global.SCContextual?.engine;if(engine){try{const r=engine.generate(query,{length:'long',tone:'hook',variant:0});if(r.status!=='grounded_draft'||r.sources?.length!==1||r.sources[0].id!==topics[k].source)return null}catch{return null}}return k}
function name(topic,i,ratio,ext){return 'SCWORK_'+topic+'_'+String(i+1).padStart(2,'0')+'_'+ratio+'.'+ext}
global.SCVisual=Object.freeze({makeSVG,matchTopic,sizes,topics,name});
if(!global.document)return;
const doc=global.document,$=id=>doc.getElementById(id),dlg=$('visualDialog');if(!dlg)return;
const topic=$('visualTopic'),ratio=$('visualRatio'),brand=$('visualBrand'),img=$('visualPreview'),msg=$('visualStatus'),share=$('visualShare');
let index=0,previewURL='',prepared=null,busy=false,token=0;
function getQuestion(){try{const o=typeof exportTarget==='function'?exportTarget():null;return o?.comment||''}catch{return ''}}
function resetShare(){prepared=null;share.hidden=true}
function show(){token++;resetShare();if(previewURL)URL.revokeObjectURL(previewURL);const svg=makeSVG(topic.value,index,ratio.value,brand.checked);previewURL=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}));img.src=previewURL;img.alt=topics[topic.value].pages[index].title.join(' ');const p=topics[topic.value];for(let i=0;i<3;i++){const b=$('visualPage'+i);b.textContent=String(i+1).padStart(2,'0')+' · '+p.pages[i].name;b.classList.toggle('active',i===index);b.setAttribute('aria-pressed',String(i===index))}$('visualInfo').textContent=sizes[ratio.value].join(' × ')+' px · 3 ภาพแยก · '+p.source;$('visualNote').textContent=p.note;msg.textContent=''}
function open(){if(dlg.open)return;const q=getQuestion(),matched=matchTopic(q);if(matched)topic.value=matched;index=0;$('visualSource').textContent=matched?'เลือกหัวข้อจากคำถามปัจจุบัน: '+q:q?'ยังไม่มี Visual Pack ที่ตรงแบบชัดเจน — เลือกหัวข้อเอง':'เลือกหัวข้อเพื่อสร้างภาพประกอบ';dlg.showModal();show()}
function downloadAsset(blob,n){if(typeof download==='function')return download(blob,n);const u=URL.createObjectURL(blob),a=doc.createElement('a');a.href=u;a.download=n;doc.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000)}
async function pngOf(svg,size){const u=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}));let canvas=null;try{const im=await new Promise((resolve,reject)=>{const image=new Image(),timeout=setTimeout(()=>reject(Error('โหลดภาพนานเกินไป')),12000);image.onload=()=>{clearTimeout(timeout);resolve(image)};image.onerror=()=>{clearTimeout(timeout);reject(Error('อ่าน SVG ไม่สำเร็จ'))};image.src=u});canvas=doc.createElement('canvas');[canvas.width,canvas.height]=size;const ctx=canvas.getContext('2d');if(!ctx)throw Error('Canvas ไม่พร้อม');ctx.drawImage(im,0,0,canvas.width,canvas.height);return await new Promise((resolve,reject)=>{const timeout=setTimeout(()=>reject(Error('Export ใช้เวลานานเกินไป')),20000);canvas.toBlob(b=>{clearTimeout(timeout);b?resolve(b):reject(Error('PNG export ไม่สำเร็จ'))},'image/png')})}finally{URL.revokeObjectURL(u);if(canvas){canvas.width=1;canvas.height=1}}}
function disable(v){busy=v;for(const id of ['visualPng','visualSvg','visualAll','visualTopic','visualRatio','visualBrand','visualPage0','visualPage1','visualPage2'])$(id).disabled=v}
async function exportPNG(all){if(busy)return;disable(true);const k=topic.value,r=ratio.value,i=index,b=brand.checked,request=token;resetShare();msg.textContent='กำลังเตรียม PNG…';try{if(all){const files=[];for(let n=0;n<3;n++){files.push({name:name(k,n,r,'png'),blob:await pngOf(makeSVG(k,n,r,b),sizes[r])})}if(typeof zipFiles!=='function')throw Error('ZIP engine ไม่พร้อม');const blob=await zipFiles(files);if(request!==token||!dlg.open)return;downloadAsset(blob,'SCWORK_'+k+'_'+r+'_3_visuals.zip');msg.textContent='ส่งออก ZIP: 3 PNG แยกแล้ว'}else{const blob=await pngOf(makeSVG(k,i,r,b),sizes[r]);if(request!==token||!dlg.open)return;const n=name(k,i,r,'png');downloadAsset(blob,n);try{prepared=new File([blob],n,{type:'image/png'});share.hidden=!(navigator.canShare&&navigator.share&&navigator.canShare({files:[prepared]}))}catch{prepared=null;share.hidden=true}msg.textContent='PNG พร้อมแล้ว'+(share.hidden?'':' · หรือเลือก Save to Photos / Share')}}catch(e){if(request===token)msg.textContent='Export ไม่สำเร็จ: '+e.message}finally{disable(false)}}
$('visualOpen').addEventListener('click',open);$('visualMobileOpen').addEventListener('click',open);$('visualClose').addEventListener('click',()=>dlg.close());dlg.addEventListener('close',()=>{token++;resetShare();if(previewURL){URL.revokeObjectURL(previewURL);previewURL=''}img.removeAttribute('src')});
topic.addEventListener('change',()=>{index=0;show()});ratio.addEventListener('change',show);brand.addEventListener('change',show);for(let n=0;n<3;n++)$('visualPage'+n).addEventListener('click',()=>{index=n;show()});
$('visualSvg').addEventListener('click',()=>{if(busy)return;downloadAsset(new Blob([makeSVG(topic.value,index,ratio.value,brand.checked)],{type:'image/svg+xml;charset=utf-8'}),name(topic.value,index,ratio.value,'svg'));msg.textContent='SVG พร้อมแล้ว'});
$('visualPng').addEventListener('click',()=>exportPNG(false));$('visualAll').addEventListener('click',()=>exportPNG(true));share.addEventListener('click',async()=>{if(!prepared)return;try{await navigator.share({files:[prepared]})}catch(e){if(e.name!=='AbortError')msg.textContent='Share ไม่สำเร็จ — ใช้ PNG download แทน'}});
})(typeof window!=='undefined'?window:globalThis);
