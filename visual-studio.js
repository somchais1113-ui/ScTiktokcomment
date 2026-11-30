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

Object.assign(topics,{
 black:{source:'KL-02-002',label:'RICH BLACK / K100',match:/rich.?black|k100|100k|ดำสี่สี|ดำสนิท|หมึกดำ/i,note:'K100 ใช้เพลท K เท่านั้น ส่วน Rich Black เพิ่ม CMY ตามสเปกงาน; สูตรและ TAC ต้องยืนยันกับผู้ผลิต สีบนจอไม่ใช่ปรู๊ฟ',pages:[
 {name:'Ink separation',title:['ดำหนึ่งสี กับ ดำหลายสี'],sub:'K100 vs RICH BLACK',diagram:'blackplates',foot:['Rich Black ไม่มีสูตรเดียวสำหรับทุกงาน']},
 {name:'Small vs large',title:['เลือกดำให้เหมาะกับงาน'],sub:'SMALL TEXT / LARGE SOLIDS',diagram:'blackuse',foot:['ตัวอักษรเล็กมักใช้ K100 เพื่อลดความเสี่ยงสีเหลื่อม']},
 {name:'Ink limit',title:['ตรวจสูตรดำก่อนผลิต'],sub:'TOTAL AREA COVERAGE',diagram:'blackcheck',foot:['ยืนยันปริมาณหมึกรวมกับโรงพิมพ์']}]},
 pantone:{source:'KL-02-003',label:'PANTONE C / U',match:/pantone|แพนโทน|แพนทอน|coated.*uncoated/i,note:'C และ U คือการอ้างอิงตัวอย่างบนกระดาษเคลือบและไม่เคลือบ สีที่วาดเป็นตัวอย่าง ไม่ใช่ค่ามาตรฐาน Pantone',pages:[
 {name:'Paper surfaces',title:['C กับ U ต่างกันที่วัสดุ'],sub:'COATED / UNCOATED',diagram:'paper',foot:['ผิวกระดาษมีผลต่อการมองเห็นสี']},
 {name:'Same code',title:['รหัสเดียวกัน สีอาจดูต่างกัน'],sub:'SAME NUMBER · DIFFERENT STOCK',diagram:'swatches',foot:['สีจำลอง ไม่ใช่ตัวอย่างสี Pantone จริง']},
 {name:'Approval',title:['ระบุรหัสและวัสดุให้ครบ'],sub:'SPOT COLOR APPROVAL',diagram:'pantcheck',foot:['เทียบตัวอย่างจริงบนวัสดุที่จะผลิต']}]},
 halftone:{source:'VIS-REF-01',external:'https://helpx.adobe.com/indesign/desktop/print/ink-and-color-management/specify-halftone-frequency-and-resolution.html',label:'HALFTONE / LPI',match:/half.?tone|ฮาล์ฟโทน|ฮาฟโทน|screen.?ruling|line.?screen|\blpi\b|เม็ดสกรีน/i,note:'AM Halftone เปลี่ยนพื้นที่จุดเพื่อจำลองน้ำหนักสี; LPI คือจำนวนแนวเซลล์ต่อหนึ่งนิ้ว ไม่ใช่ DPI; ค่าที่เหมาะสมขึ้นกับกระบวนการพิมพ์และวัสดุ. อ้างอิง Adobe InDesign: Specify halftone frequency and resolution. ภาพขยายไม่ใช่ฟิล์มผลิตจริง',pages:[
 {name:'Dot tone',title:['จุดเล็ก จุดใหญ่ น้ำหนักต่างกัน'],sub:'AM HALFTONE · FIXED SPACING',diagram:'dots',foot:['ระยะห่างเท่าเดิม เปลี่ยนขนาดจุด']},
 {name:'Screen ruling',title:['LPI คือความถี่ของสกรีน'],sub:'SAME AREA · DIFFERENT FREQUENCY',diagram:'ruling',foot:['LPI สูงขึ้น จุดถี่ขึ้นในระบบ AM']},
 {name:'Print choice',title:['เลือกสกรีนตามงานจริง'],sub:'SCREEN / SUBSTRATE / PRESS',diagram:'dotcheck',foot:['ไม่ใช้ค่า LPI เดียวกับทุกวัสดุและเครื่องพิมพ์']}]},
 overprint:{source:'KL-05-003',label:'OVERPRINT / KNOCKOUT',match:/over.?print|knockout|โอเวอร์ปริ้น|โอเวอร์พริ้น|พิมพ์ทับ|สีขาวหาย|โลโก้ขาวหาย/i,note:'Overprint คงหมึกด้านล่าง ส่วน Knockout เว้นพื้นที่สีด้านล่าง; สีขาว CMYK ไม่มีหมึก ไม่เหมือน Spot White; ผลจริงขึ้นกับการตั้งค่าและ RIP',pages:[
 {name:'Ink overlap',title:['พิมพ์ทับ หรือ เว้นสี'],sub:'OVERPRINT / KNOCKOUT',diagram:'overlap',foot:['ภาพจำลองการแยกสี ไม่ใช่ปรู๊ฟสี']},
 {name:'White disappears',title:['ทำไมตัวอักษรขาวถึงหาย?'],sub:'WHITE CMYK · NO INK',diagram:'whiteover',foot:['กรณีไม่มีการแก้ White Overprint โดยระบบ']},
 {name:'Preflight',title:['ตรวจการแยกสีก่อนส่งพิมพ์'],sub:'OVERPRINT PREVIEW',diagram:'overcheck',foot:['หมึกขาวจริงเป็นกรณี Spot White แยกต่างหาก']}]},
 register:{source:'KL-05-002',label:'MISREGISTRATION',match:/mis.?registration|registration|สีเหลื่อม|สีซ้อน|ลงทะเบียนสี|trapping|แทรป/i,note:'สีแต่ละเพลทต้องลงตรงตำแหน่ง การเหลื่อมสร้างขอบสีหรือช่องว่าง; Trapping ช่วยลดช่องว่างบางกรณี ไม่ใช่การแก้ Registration เครื่องพิมพ์',pages:[
 {name:'Aligned vs shifted',title:['สีเหลื่อมเกิดจากตำแหน่งสี'],sub:'REGISTERED / MISREGISTERED',diagram:'reg',foot:['ภาพขยายเพื่อให้เห็นการคลาดตำแหน่ง']},
 {name:'Gap and trap',title:['ขอบขาว กับ การเผื่อ Trap'],sub:'TRAPPING REDUCES GAPS',diagram:'trap',foot:['Trap ช่วยลดช่องว่าง ไม่ได้แก้ตำแหน่งเพลท']},
 {name:'Check register',title:['ตรวจ Register ก่อนผลิตจริง'],sub:'PREPRESS / PRESS CHECK',diagram:'regcheck',foot:['ยืนยันค่าเผื่อและตัวอย่างกับผู้ผลิต']}]},
 fold:{source:'VIS-REF-02',external:'https://www.iggesund.com/insights/paperboard-know-how/graphics-handbook/graphics-handbook-publication/finishing-options/creasing-and-folding/',label:'FOLD CRACKING',match:/fold.?crack|สีแตก.*พับ|รอยพับ.*แตก|กล่อง.*แตก|กระดาษ.*แตก.*พับ|creasing|รอยกดพับ/i,note:'เมื่อพับ ชั้นผิวด้านนอกเกิดแรงยืดจนเสี่ยงแตกร้าว; การกดรอยพับที่เหมาะสมช่วยควบคุมการพับ ต้องพิจารณาชนิดและความหนากระดาษ ทิศเส้นใย และผิวเคลือบ. อ้างอิง Holmen/Iggesund Graphics Handbook: Creasing and folding',pages:[
 {name:'Outer surface',title:['ทำไมสีแตกตรงรอยพับ?'],sub:'OUTER SURFACE STRESS',diagram:'crack',foot:['ภาพจำลองรอยแตกของชั้นผิวด้านนอก']},
 {name:'Crease first',title:['กดรอยพับก่อนขึ้นรูป'],sub:'CREASE / FOLD',diagram:'crease',foot:['รอยกดพับที่เหมาะสมช่วยลดความเสี่ยง']},
 {name:'Production check',title:['ทดสอบพับก่อนอนุมัติ'],sub:'BOARD / GRAIN / CREASE',diagram:'foldcheck',foot:['เลือกสเปกตามกระดาษและกระบวนการจริง']}]}
});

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

case 'blackplates':{
let z=card(20,35,370,390)+card(410,35,370,390)+t(205,85,'K100',38)+t(595,85,'RICH BLACK',34);
for(let i=0;i<4;i++){const x=55+i*79,c=[P.cyan,P.magenta,P.yellow,'#202020'][i];z+=r(x,115,65,80,i===3?c:'#FFFFFF',P.line,1,4)+t(x+32,222,['C','M','Y','K'][i],22)+t(x+32,255,i===3?'100%':'0%',19);z+=r(x+390,115,65,80,c,P.line,1,4)+t(x+422,222,['C','M','Y','K'][i],22)}
return z+r(70,285,270,85,'#303030','none',0,6)+r(460,285,270,85,'#141414','none',0,6)+t(595,255,'ตามสเปก',20,P.muted)+t(400,451,'สีดำจำลอง / NOT A PROOF',20,P.muted)}
case 'blackuse':return card(20,40,370,380)+card(410,40,370,380)+t(205,95,'SMALL TEXT',28)+t(595,95,'LARGE SOLID',28)+t(205,220,'Aa',100,'#202020',800)+r(465,130,260,160,'#151515','none',0,6)+t(205,355,'K100',32,P.navy,800)+t(595,355,'Rich Black',32,P.navy,800);
case 'blackcheck':return flow(['Ink recipe','TAC','Print proof'],[['ตรวจสูตร','แยกสี'],['จำกัดหมึก','ตามสเปก'],['ตรวจ','ตัวอย่างจริง']]);
case 'paper':{let z=card(20,45,370,370)+card(410,45,370,370)+t(205,100,'C · COATED',30)+t(595,100,'U · UNCOATED',30);z+=r(65,165,280,100,'#DCCCB4')+r(65,147,280,18,'#DDE5ED')+r(65,130,280,17,P.orange)+r(455,147,280,118,'#DCCCB4')+r(455,130,280,17,'#D57A45');for(let i=0;i<14;i++){z+=l(465+i*19,148,470+i*19,169,'#C38A58',2)}return z+t(205,355,'ผิวเคลือบ',27)+t(595,355,'ไม่เคลือบ',27)}
case 'swatches':return card(20,40,370,375)+card(410,40,370,375)+r(65,95,280,210,'#E96B29')+r(455,95,280,210,'#C5784D')+t(205,350,'XXX C',36)+t(595,350,'XXX U',36)+t(400,448,'CONCEPT ONLY · NOT PANTONE VALUES',20,P.muted);
case 'pantcheck':return flow(['Color code','C / U','Print proof'],[['ระบุ','รหัสสี'],['ระบุผิว','กระดาษ'],['ตรวจ','ตัวอย่างจริง']]);
case 'dots':{let z='';[3,7,11].forEach((rad,i)=>{const x=18+i*263;z+=card(x,42,238,370)+t(x+119,85,['LIGHT','MID','DARK'][i],25);for(let a=0;a<8;a++)for(let b=0;b<8;b++)z+=circle(x+26+a*26,123+b*26,rad,P.navy);z+=t(x+119,373,['จุดเล็ก','จุดกลาง','จุดใหญ่'][i],25)});return z}
case 'ruling':{let z='';[7,14].forEach((n,i)=>{const x=20+i*390,step=260/n;z+=card(x,30,370,400)+t(x+185,75,i?'HIGH LPI':'LOW LPI',29);for(let a=0;a<n;a++)for(let b=0;b<n;b++)z+=circle(x+55+(a+.5)*step,103+(b+.5)*step,step*.32,P.navy);z+=t(x+185,402,'พื้นที่เท่ากัน',25)});return z}
case 'dotcheck':return flow(['Screen','Material','Press test'],[['เลือก','ความถี่'],['ดูชนิด','วัสดุ'],['ตรวจ','งานพิมพ์จริง']]);
case 'overlap':{let z=card(20,40,370,380)+card(410,40,370,380)+t(205,95,'OVERPRINT',30)+t(595,95,'KNOCKOUT',30);z+=r(65,140,200,200,P.cyan)+r(145,180,200,160,P.yellow)+r(145,180,120,160,'#299B60');z+=r(455,140,200,200,P.cyan)+r(535,180,200,160,P.yellow);return z+t(205,383,'หมึกซ้อน',25)+t(595,383,'เว้นสีด้านล่าง',25)}
case 'whiteover':return card(20,40,370,380)+card(410,40,370,380)+t(205,95,'KNOCKOUT',30)+t(595,95,'OVERPRINT',30)+r(65,140,280,180,P.orange)+r(455,140,280,180,P.orange)+t(205,250,'WHITE',50,'#FFFFFF',800)+t(205,375,'มองเห็น',28)+t(595,375,'อาจหาย',28);
case 'overcheck':return flow(['Attributes','Preview','Separation'],[['ตรวจ','Overprint'],['ดูผล','จำลอง'],['ตรวจ','เพลทสี']]);
case 'reg':{let z=card(20,35,370,390)+card(410,35,370,390)+t(205,83,'ALIGNED',29)+t(595,83,'SHIFTED',29);for(let i=0;i<2;i++){const x=205+i*390;z+=circle(x-4*i,226,94,P.cyan)+circle(x+13*i,226,94,P.magenta)+circle(x+9*i,229+8*i,88,P.yellow)+circle(x,226,76,'#263241')+l(x-130,226,x+130,226,P.navy,2)+l(x,96,x,356,P.navy,2)}return z+t(205,397,'ตรงตำแหน่ง',24)+t(595,397,'คลาดตำแหน่ง',24)}
case 'trap':return card(20,40,370,380)+card(410,40,370,380)+t(205,95,'GAP',32)+t(595,95,'TRAP',32)+r(65,140,130,180,P.navy)+r(208,140,137,180,P.yellow)+r(455,140,150,180,P.navy)+r(591,140,144,180,P.yellow)+r(591,140,14,180,'#818040')+t(205,375,'ช่องขาว',25)+t(595,375,'ขอบซ้อน',25);
case 'regcheck':return flow(['Separation','Register','Press proof'],[['ตรวจ','เพลทสี'],['ตรวจ','ตำแหน่ง'],['ยืนยัน','ตัวอย่าง']]);
case 'crack':{let z=card(20,30,760,400);z+='<path d="M180 310 L365 125 Q400 90 435 125 L620 310" stroke="#D6B58D" stroke-width="46" fill="none" stroke-linejoin="round"/><path d="M164 294 L349 109 Q400 58 451 109 L636 294" stroke="'+P.orange+'" stroke-width="13" fill="none" stroke-linejoin="round"/>';for(let i=0;i<5;i++)z+=l(364+i*17,91+Math.abs(i-2)*6,369+i*17,113+Math.abs(i-2)*6,'#FFFFFF',4);return z+t(400,375,'ชั้นผิวด้านนอกถูกยืด',29)+t(400,413,'OUTER SURFACE',22,P.muted)}
case 'crease':{let z=card(20,30,370,395)+card(410,30,370,395)+t(205,85,'CREASE',32)+t(595,85,'FOLD',32);z+='<path d="M65 245 H345" stroke="#D6B58D" stroke-width="32"/><path d="M205 110 V225" stroke="'+P.navy+'" stroke-width="14"/><path d="M120 270 H183 V285 H227 V270 H290" stroke="'+P.navy+'" stroke-width="8" fill="none"/><path d="M480 280 L595 165 L710 280" stroke="#D6B58D" stroke-width="32" fill="none" stroke-linejoin="round"/><path d="M468 268 L595 141 L722 268" stroke="'+P.orange+'" stroke-width="9" fill="none" stroke-linejoin="round"/>';return z+t(205,382,'กดรอย',25)+t(595,382,'พับตามแนว',25)}
case 'foldcheck':return flow(['Board','Grain','Crease test'],[['ชนิดและ','ความหนา'],['ตรวจ','ทิศเส้นใย'],['ทดลองพับ','ก่อนผลิต']]);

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
function matchTopic(q){const query=String(q||'').trim();let matches=Object.keys(topics).filter(k=>topics[k].match.test(query));if(matches.length>1&&matches.includes('color')&&matches.some(k=>['black','pantone','overprint','halftone','register'].includes(k)))matches=matches.filter(k=>k!=='color');if(matches.length!==1)return null;const k=matches[0],engine=global.SCContextual?.engine;if(k==='color'&&/rich.?black|k100|ดำสี่สี|หมึกดำ|สีดำ|pantone|แพนโทน|over.?print|halftone|ฮาล์ฟโทน|icc|profile|โปรไฟล์/i.test(query))return null;if(topics[k].external)return k;if(engine){try{const r=engine.generate(query,{length:'long',tone:'hook',variant:0});if(r.status!=='grounded_draft'||r.sources?.length!==1||r.sources[0].id!==topics[k].source)return null}catch{return null}}return k}
function name(topic,i,ratio,ext){return 'SCWORK_'+topic+'_'+String(i+1).padStart(2,'0')+'_'+ratio+'.'+ext}
global.SCVisual=Object.freeze({makeSVG,matchTopic,sizes,topics,name});
if(!global.document)return;
const doc=global.document,$=id=>doc.getElementById(id),dlg=$('visualDialog');if(!dlg)return;
const topic=$('visualTopic'),ratio=$('visualRatio'),brand=$('visualBrand'),img=$('visualPreview'),msg=$('visualStatus'),share=$('visualShare');
let index=0,previewURL='',prepared=null,busy=false,token=0;
function getQuestion(){try{const o=typeof exportTarget==='function'?exportTarget():null;return o?.comment||''}catch{return ''}}
function resetShare(){prepared=null;share.hidden=true}
function show(){token++;resetShare();if(previewURL)URL.revokeObjectURL(previewURL);const svg=makeSVG(topic.value,index,ratio.value,brand.checked);previewURL=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}));img.src=previewURL;img.alt=topics[topic.value].pages[index].title.join(' ');const p=topics[topic.value];for(let i=0;i<3;i++){const b=$('visualPage'+i);b.textContent=String(i+1).padStart(2,'0')+' · '+p.pages[i].name;b.classList.toggle('active',i===index);b.setAttribute('aria-pressed',String(i===index))}$('visualInfo').textContent=sizes[ratio.value].join(' × ')+' px · 3 ภาพแยก · '+p.source;$('visualNote').textContent=p.note;const link=$('visualReference');link.hidden=!p.external;if(p.external){link.href=p.external;link.textContent='Technical reference · '+p.source}else{link.removeAttribute('href');link.textContent=''}msg.textContent=''}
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
