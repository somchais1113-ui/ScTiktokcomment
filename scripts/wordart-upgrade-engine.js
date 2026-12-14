// V2.6.6: native WordArt extensions. Kept inside the isolated editor scope.
const creativeProfiles={
 'editorial-mix': {name:'Editorial Mix',colors:['#ffe35c','#ffe35c','#40270c'],scales:[.65,1.30,.80],fonts:['accent','main','accent'],align:'center',spacing:.88,italic:[0,2]},
 'vintage-bold': {name:'Vintage Bold',colors:['#ffe260','#ffe260','#493528'],scales:[1.07,1.07,1.07],fonts:['main'],align:'center',spacing:.92},
 'retro-script': {name:'Retro Script Pairing',colors:['#f3b8b0','#f3b8b0','#812e43'],scales:[1.2,.70,1.2],fonts:['main','accent','main'],align:'center',spacing:.76,italic:[1],outline:7},
 'playful-minimal': {name:'Playful Minimal',colors:['#ffffff','#ffffff','#17355d'],scales:[.65,1.35,1],fonts:['accent','main','main'],align:'center',spacing:1.03,decor:'stars'},
 'signature-layering': {name:'Signature Layering',colors:['#fff9ed','#fff9ed','#54412d'],scales:[1.15,.85,1.2],fonts:['main','accent','main'],align:'center',spacing:.78,italic:[1]},
 'magazine-left': {name:'Magazine Left',colors:['#f8eedb','#f8eedb','#221f1d'],scales:[.60,1.28,.90],fonts:['accent','main','accent'],align:'left',spacing:1.04,decor:'rule'},
 'serif-editorial': {name:'Serif Editorial',colors:['#f8dfaa','#f8dfaa','#563717'],scales:[1.05,.74,1.10],fonts:['serif','main','serif'],align:'center',spacing:1.12,decor:'rule'},
 'staggered-pop': {name:'Staggered Pop',colors:['#fbe4fb','#fbe4fb','#7d326d'],scales:[.95,1.15,.85],fonts:['main'],align:'stagger',spacing:1.10,outline:5,decor:'dots'},
 'stacked-poster': {name:'Stacked Poster',colors:['#ff721a','#ff721a','#122f49'],scales:[1.1,1.1,1.1],fonts:['main'],align:'fit',spacing:.89},
 'soft-sticker': {name:'Soft Sticker',colors:['#fff9f3','#fff9f3','#ce7586'],scales:[.85,1.15,1.0],fonts:['main','accent','main'],align:'center',spacing:1.25,outline:10,decor:'stars'},
 'split-headline': {name:'Split Headline',colors:['#f8fafc','#f8fafc','#10243b'],scales:[.65,1.33,.72],fonts:['accent','main','accent'],align:'right',spacing:1.08},
 'news-strip': {name:'News Strip',colors:['#ffffff','#ffffff','#112035'],scales:[.7,1.16,1.05],fonts:['main'],align:'left',spacing:1.20,decor:'stripe'},
 'clean-minimal': {name:'Clean Minimal',colors:['#ffffff','#ffffff','#121212'],scales:[.95,.95,.95],fonts:['main'],align:'left',spacing:1.3},
 'poster-offset': {name:'Poster Offset',colors:['#e9fc94','#e9fc94','#1e2c17'],scales:[1.13,.88,1.08],fonts:['main','accent','main'],align:'stagger',spacing:1.0,italic:[1],decor:'rule'},
 'wide-type': {name:'Wide Type',colors:['#b5f5ff','#b5f5ff','#17355d'],scales:[1.0,.8,1.0],fonts:['main','accent','main'],align:'fit',spacing:1.10,outline:1}
};
for(const [id,p] of Object.entries(creativeProfiles)){
 const [fill1,fill2,stroke]=p.colors;
 const row=[id,p.name,fill1,fill2,stroke,stroke,p.outline||0,0];STYLE_LIST.push(row);
 styles[id]={id,name:p.name,fill1,fill2,stroke,extrude:stroke,outline:p.outline||0,depth:0};
}
Object.assign(bgPresets,{
 'navy-studio':['#061323','#466b95'],'graphite':['#121212','#4b5563'],'white-studio':['#ffffff','#f1f5f9'],'solid-white':['#ffffff','#ffffff'],'solid-black':['#000000','#000000'],'solid-orange':['#ff6900','#ff6900'],'solid-yellow':['#fdd52b','#fdd52b'],'solid-blue':['#2563eb','#2563eb'],'solid-green':['#059669','#059669'],'solid-pink':['#ec4899','#ec4899'],'solid-red':['#dc2626','#dc2626'],'solid-cream':['#faf0df','#faf0df'],'soft-rose':['#e9a6ba','#fbe9ed'],'sky-pastel':['#aac9ef','#e0f0ff'],'lavender':['#bda6e5','#f0e8ff'],'peach':['#edb095','#ffe6cb'],'mint':['#9bd1be','#e1f5df'],'sage':['#6c8272','#d0ded0'],'sand':['#a38e75','#efe1ca'],'champagne':['#b58c56','#f9e8c0'],'wine':['#350d26','#a64170'],'teal-night':['#073c49','#087f96'],'electric-blue':['#112681','#268bff'],'sunset':['#9d174d','#fda34b'],'citrus':['#dc8f0d','#fbff8b'],'ice':['#96adbd','#f0fbff'],'copper':['#5a2918','#d48448'],'ocean':['#123a73','#4ec5c1'],'transparent':['#000000','#000000'],'custom-solid':['#000000','#000000']
});
const textureKinds=['halftone','paper-grain','diagonal','grid','crosshatch','linen','wave','checker','speckle','contour'];
const extraOverlays=['starburst','light-leak','vintage-dust','vignette','glow-band','confetti','sparkles','corner-flare','soft-halo','radial-rings'];
const extraDefaults={logoMode:'qa',logoVisible:true,logoSize:31,logoX:50,logoY:5,logoOpacity:100,logoImg:null,creativeAutoOutline:false,accentFont:'auto',lineOverrides:{},texture:'none',textureColor:'#ffffff',textureIntensity:22,textureScale:100,overlayScale:100,textureImg:null,overlayImg:null,bgLibrary:'',textureLibrary:'',overlayLibrary:''};
const legacyDefaults=defaults;
defaults=()=>({...legacyDefaults(),...extraDefaults,lineOverrides:{}});
Object.assign(state,extraDefaults,{lineOverrides:{}});
definitions.push(['logoSliders','logoSize','ความกว้างโลโก้ (%)',10,65,31,1],['logoSliders','logoX','ตำแหน่ง X (%)',0,100,50,1],['logoSliders','logoY','ระยะจากด้านบน (%)',0,75,5,1],['logoSliders','logoOpacity','ความทึบ (%)',0,100,100,1],['textureSliders','textureIntensity','ความเข้ม Texture (%)',0,100,22,1],['textureSliders','textureScale','ขนาด Texture (%)',25,250,100,5],['overlaySliders','overlayScale','ขนาด Overlay (%)',25,250,100,5]);
Object.assign(controlMap,{accentFont:'accentFont',textureSelect:'texture',textureColor:'textureColor'});
Object.assign(checkMap,{logoVisible:'logoVisible'});
const oldGetStyle=getStyle,oldFixReadability=fixReadability;
getStyle=function(){const s=oldGetStyle();if(state.creativeAutoOutline&&creativeProfiles[state.styleId])s.outline=Math.max(s.outline,5);return s};
fixReadability=function(){state.creativeAutoOutline=true;oldFixReadability()};
const legacyFontSpec=fontSpec;let creativeFont=null,creativeItalic=false;
fontSpec=(size,f)=>{const spec=legacyFontSpec(size,f||creativeFont||state.font);return creativeItalic?'italic '+spec:spec};
function withLineFont(font,italic,fn){const old=creativeFont,oi=creativeItalic;creativeFont=font;creativeItalic=italic;try{return fn()}finally{creativeFont=old;creativeItalic=oi}}
function getCreativeProfile(){return creativeProfiles[state.styleId]||(Object.keys(state.lineOverrides).length?{scales:[1],fonts:['main'],align:'center',spacing:1}:null)}
function creativeLines(lines){if(lines.length!==1)return lines;const tokens=segmentText(lines[0]);if(tokens.length<3||lines[0].length<12)return lines;const target=Math.ceil(tokens.reduce((n,t)=>n+t.text.length,0)/2);let n=0,at=1;for(let i=0;i<tokens.length-1;i++){n+=tokens[i].text.length;at=i+1;if(n>=target)break}const encode=ts=>ts.map(t=>t.highlighted?'['+t.text+']':t.text).join('').trim();const a=encode(tokens.slice(0,at)),b=encode(tokens.slice(at));return a&&b?[a,b]:lines}
function lineFormat(profile,index){const override=state.lineOverrides[index]||{};const kind=profile.fonts[index%profile.fonts.length];const f=override.font|| (kind==='accent'?(state.accentFont==='auto'?'Itim':state.accentFont):kind==='serif'?'Pridi':state.font);
 return {font:f,italic:override.italic??(profile.italic||[]).includes(index),factor:(profile.scales[index%profile.scales.length]||1)*(override.scale||100)/100}}
const originalCalculateLayout=calculateLayout;
calculateLayout=function(ctx,w,h,options){const p=getCreativeProfile();if(!p){const l=originalCalculateLayout(ctx,w,h,options);return keepBelowLogo(l,w,h)}
 const parsed=parseHeadline();parsed.lines=creativeLines(parsed.lines);const maxW=w*state.textWidth/100, maxBody=h*.64, maxLine=Math.max(32,maxW-2*state.backingPadding-22);
 let size=Math.min(w,h)*state.textSize/100,metrics=[],bodyH,boxW,boxH;
 for(let tries=0;tries<45;tries++){
  metrics=[];for(let i=0;i<parsed.lines.length;i++){const fmt=lineFormat(p,i),fs=size*fmt.factor;
   withLineFont(fmt.font,fmt.italic,()=>{const rows=wrapLines(ctx,[parsed.lines[i]],fs,maxLine);for(const tokens of rows){let actual=fs,width=measureRuns(ctx,tokens,fs);
    if(p.align==='fit'&&width>0){actual=Math.min(fs*1.35,fs*maxLine/width);width=measureRuns(ctx,tokens,actual)}
    metrics.push({...fmt,tokens,size:actual,width,advance:actual*state.lineSpacing/100*p.spacing})}})
  }
  bodyH=metrics.reduce((sum,m)=>sum+m.advance,0);boxH=bodyH+(parsed.badge?size*.82:0)+size*.32;
  boxW=Math.min(maxW,Math.max(1,...metrics.map(m=>m.width))+2*state.backingPadding+size*.2+(p.align==='stagger'?size*.35:0));
  if((boxH<=maxBody&&metrics.every(m=>m.width<=maxLine+size*.1))||size<=10)break;size*=.9;
 }
 const x=clamp(w*state.textX/100,Math.min(w/2,boxW/2+w*.025),Math.max(w/2,w-boxW/2-w*.025)),y=clamp(h*state.textY/100,Math.min(h/2,boxH/2+h*.035),Math.max(h/2,h-boxH/2-h*.035));
 return keepBelowLogo({parsed,lines:metrics.map(m=>m.tokens),metrics,size,lh:size*state.lineSpacing/100,bodyH,boxW,boxH,x,y,hasBadge:!!parsed.badge,startY:y-boxH/2+(parsed.badge?size*.82:0)+size*.14,profile:p},w,h)
};
const originalDrawText=drawText;
drawText=function(ctx,w,h){const p=getCreativeProfile();if(!p)return originalDrawText(ctx,w,h);
 const l=calculateLayout(ctx,w,h);layoutInfo=l;const s=getStyle();ctx.save();ctx.translate(l.x,l.y);ctx.rotate(state.textTilt*Math.PI/180);ctx.translate(-l.x,-l.y);
 if(l.hasBadge)drawBadge(ctx,l.parsed.badge,l.x,l.y-l.boxH/2+l.size*.3,l.size,l.boxW);
 let cursor=l.y-l.boxH/2+(l.hasBadge?l.size*.82:0)+l.size*.14;
 for(let i=0;i<l.metrics.length;i++){const m=l.metrics[i],y=cursor+m.advance/2;cursor+=m.advance;
 const margin=state.backingPadding+l.size*.1;let x=l.x;
 if(p.align==='left')x=l.x-l.boxW/2+margin+m.width/2;else if(p.align==='right')x=l.x+l.boxW/2-margin-m.width/2;else if(p.align==='stagger')x+=((i%2)?1:-1)*Math.min(l.size*.23,Math.max(0,(l.boxW-m.width)/2-margin));
 withLineFont(m.font,m.italic,()=>{if(state.backingStyle!=='none')drawTactileBackingLine(ctx,x,y,m.width,m.size*1.12,i);drawCreativeDecor(ctx,p.decor,x,y,m.width,m.size,i,s);drawStyledLine(ctx,m.tokens,x,y,m.size,s)})
 }
 ctx.restore();return l
};
function drawCreativeDecor(ctx,kind,x,y,width,size,i,s){if(!kind)return;ctx.save();ctx.fillStyle=kind==='stripe'?rgba(s.stroke,.82):state.hlFillColor;
 if(kind==='stripe')ctx.fillRect(x-width/2-size*.10,y-size*.48,width+size*.2,size*.96);
 else if(kind==='rule')ctx.fillRect(x-width/2,y+size*.56,width,Math.max(2,size*.026));
 else if(kind==='dots'){for(let j=0;j<3;j++){ctx.beginPath();ctx.arc(x+(j-1)*size*.17,y+size*.55,size*.032,0,Math.PI*2);ctx.fill()}}
 else if(kind==='stars'&&i===0){for(const side of [-1,1]){const xx=x+side*Math.max(0,width/2-size*.12),yy=y-size*.55,r=size*.12;ctx.beginPath();for(let k=0;k<8;k++){const a=k*Math.PI/4,rr=k%2?r*.32:r;ctx.lineTo(xx+Math.cos(a)*rr,yy+Math.sin(a)*rr)}ctx.closePath();ctx.fill()}}
 ctx.restore();
}
const baseLogoSources={qa:'./standard-logo.png',go:'./scwork-go-logo.png',master:'./assets/logos/scwork-master.jpg'};
let logoToken=0,logoPending=Promise.resolve(),logoCache=new Map();
function removeMasterWhite(img){
 const c=makeCanvas(),scale=Math.min(1,1200/img.naturalWidth);c.width=Math.round(img.naturalWidth*scale);c.height=Math.round(img.naturalHeight*scale);const ctx=c.getContext('2d');ctx.drawImage(img,0,0,c.width,c.height);const d=ctx.getImageData(0,0,c.width,c.height);
 let x0=c.width,y0=c.height,x1=-1,y1=-1;
 for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++){const j=(y*c.width+x)*4,r=d.data[j],g=d.data[j+1],b=d.data[j+2],lo=Math.min(r,g,b),hi=Math.max(r,g,b);if(lo>225&&hi-lo<24)d.data[j+3]=0;else if(lo>180&&hi-lo<25){d.data[j+3]=Math.round(255*(225-lo)/45)}if(d.data[j+3]>55){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)}}
 ctx.putImageData(d,0,0);if(x1<x0)return img;const out=makeCanvas();out.width=x1-x0+1;out.height=y1-y0+1;out.getContext('2d').drawImage(c,x0,y0,out.width,out.height,0,0,out.width,out.height);return out
}
function changeLogo(key){state.logoMode=key;const token=++logoToken;state.logoImg=null;$('logoSelect').value=key;scheduleRender();if(key==='none')return logoPending=Promise.resolve();
 logoPending=(async()=>{try{let im=logoCache.get(key);if(!im){const src=baseLogoSources[key]||mediaSources.logos.get(key)?.src;if(!src)return;im=await loadImage(src);if(key==='master')im=removeMasterWhite(im);logoCache.set(key,im)}if(token===logoToken){state.logoImg=im;scheduleRender()}}catch(e){if(token===logoToken)showToast('เปิดโลโก้ไม่ได้')}})();return logoPending
}
function logoRect(w,h){const im=state.logoImg;if(!state.logoVisible||state.logoMode==='none'||!im)return null;const iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height;if(!iw||!ih)return null;const sc=Math.min(w*state.logoSize/100/iw,h*.20/ih),dw=iw*sc,dh=ih*sc;return {x:clamp(w*state.logoX/100-dw/2,0,w-dw),y:clamp(h*state.logoY/100,0,h-dh),w:dw,h:dh}}
function keepBelowLogo(l,w,h){const r=logoRect(w,h);if(r&&r.y<h*.24&&l.x+l.boxW/2>r.x&&l.x-l.boxW/2<r.x+r.w){const top=r.y+r.h+h*.018;if(l.y-l.boxH/2<top&&top+l.boxH<h*.97){const shift=top-(l.y-l.boxH/2);l.y+=shift;l.startY+=shift}}return l}
function paintLogo(ctx,w,h){const r=logoRect(w,h);if(!r)return;ctx.save();ctx.globalAlpha=state.logoOpacity/100;ctx.drawImage(state.logoImg,r.x,r.y,r.w,r.h);ctx.restore()}
function isTransparent(){return state.bgPreset==='transparent'}
const legacyBackground=drawBackground,legacyFade=fade,legacyOverlay=drawOverlay,legacyRender=render,legacyExport=exportPng,legacyAuto=runAutoLayout,legacyRef=applyReference;
function effectFill(ctx,w,h,kind,color,opacity,scale){if(!opacity||kind==='none')return;ctx.save();const a=opacity/100,s=Math.max(7,Math.min(w,h)*.025*scale/100);ctx.fillStyle=rgba(color,a*.55);ctx.strokeStyle=rgba(color,a*.65);ctx.lineWidth=Math.max(1,s*.07);
 if(kind==='halftone'||kind==='grid'||kind==='checker'||kind==='linen'){let count=0;for(let y=0;y<h;y+=s)for(let x=0;x<w;x+=s){if(++count>18000)break;if(kind==='halftone'){ctx.beginPath();ctx.arc(x,y,s*(.1+.25*y/h),0,Math.PI*2);ctx.fill()}else if(kind==='checker'){if((Math.round(x/s)+Math.round(y/s))%2===0)ctx.fillRect(x,y,s,s)}else if(kind==='grid'){ctx.strokeRect(x,y,s,s)}else{ctx.fillRect(x,y,s,s*.08);ctx.fillRect(x,y,s*.08,s)}}}
 else if(['diagonal','crosshatch','wave','contour','radial-rings','starburst'].includes(kind)){const step=s*(kind==='starburst'?2:1);for(let i=-h;i<w+h;i+=step){ctx.beginPath();if(kind==='starburst'){const ang=i/Math.max(w,h)*Math.PI;ctx.moveTo(w*.5,h*.5);ctx.lineTo(w*.5+Math.cos(ang)*(w+h),h*.5+Math.sin(ang)*(w+h))}else if(kind==='radial-rings'||kind==='contour'){if(i<=0)continue;ctx.arc(w*.5,h*.5,i,0,Math.PI*2)}else if(kind==='wave'){ctx.moveTo(0,i);ctx.bezierCurveTo(w*.25,i-s*2,w*.75,i+s*2,w,i)}else{ctx.moveTo(i,0);ctx.lineTo(i+h,h);if(kind==='crosshatch'){ctx.moveTo(i,0);ctx.lineTo(i-h,h)}}ctx.stroke()}}
 else if(['light-leak','vignette','soft-halo','corner-flare','glow-band'].includes(kind)){const cx=kind==='corner-flare'?0:kind==='light-leak'?w*.92:w*.5,cy=kind==='corner-flare'?0:h*.40;const g=ctx.createRadialGradient(cx,cy,0,cx,cy,Math.max(w,h)*.74*scale/100);if(kind==='vignette'){g.addColorStop(0,rgba(color,0));g.addColorStop(.5,rgba(color,0));g.addColorStop(1,rgba(color,a*.85))}else{g.addColorStop(0,rgba(color,a*.85));g.addColorStop(1,rgba(color,0))}ctx.fillStyle=g;ctx.fillRect(0,0,w,h)}
 else{const n=kind==='paper-grain'?3500:kind==='speckle'?850:kind==='vintage-dust'?340:55;for(let i=0;i<n;i++){let x=seeded(i+8)*w,y=seeded(i*3+99)*h,r=(kind==='paper-grain'?1:kind==='speckle'?s*.12:s*.32)*(0.3+seeded(i+12));ctx.globalAlpha=.25+seeded(i+77)*.65;if(kind==='sparkles'){ctx.fillRect(x-r,y-1,r*2,2);ctx.fillRect(x-1,y-r,2,r*2)}else if(kind==='confetti'){ctx.save();ctx.translate(x,y);ctx.rotate(seeded(i)*3);ctx.fillRect(-r,-r,r*2,r*.65);ctx.restore()}else ctx.fillRect(x,y,Math.max(1,r),Math.max(1,r*.65))}}
 ctx.restore()
}
function drawMediaLayer(ctx,img,w,h,opacity,scale=100){if(!img||!opacity)return;ctx.save();ctx.globalAlpha=opacity/100;ctx.translate(w/2,h/2);cover(ctx,img,-w*scale/200,-h*scale/200,w*scale/100,h*scale/100);ctx.restore()}
drawOverlay=function(ctx,w,h){if(extraOverlays.includes(state.overlay))effectFill(ctx,w,h,state.overlay,state.overlayColor,state.overlayIntensity,state.overlayScale);else {ctx.save();const k=state.overlayScale/100;ctx.translate(w*(1-k)/2,h*(1-k)/2);ctx.scale(k,k);legacyOverlay(ctx,w,h);ctx.restore()}drawMediaLayer(ctx,state.overlayImg,w,h,state.overlayIntensity,state.overlayScale)};
drawBackground=function(ctx,w,h){if(isTransparent())return;
 if(state.bgPreset==='custom-solid'){const tint=state.tintIntensity;bgPresets['custom-solid']=[state.tint,state.tint];state.tintIntensity=0;try{legacyBackground(ctx,w,h)}finally{state.tintIntensity=tint}}
 else if(state.bgPreset.startsWith('solid-')){const tint=state.tintIntensity;state.tintIntensity=0;try{legacyBackground(ctx,w,h)}finally{state.tintIntensity=tint}}
 else legacyBackground(ctx,w,h);
 effectFill(ctx,w,h,state.texture,state.textureColor,state.textureIntensity,state.textureScale);drawMediaLayer(ctx,state.textureImg,w,h,state.textureIntensity,state.textureScale)
};
fade=function(ctx,w,h){if(!isTransparent())legacyFade(ctx,w,h)};
renderClean=function(){const [w,h]=getDimensions();for(const c of [cleanCanvas,baseCanvas])resizeCanvas(c,w,h);cleanCtx.clearRect(0,0,w,h);drawBackground(cleanCtx,w,h);drawBackgroundObject(cleanCtx,w,h);drawSubject(cleanCtx,w,h);fade(cleanCtx,w,h);drawHooks(cleanCtx,w,h);paintLogo(cleanCtx,w,h);baseCtx.clearRect(0,0,w,h);baseCtx.drawImage(cleanCanvas,0,0);drawText(cleanCtx,w,h);cleanRevision++;return cleanCanvas};
render=function(){legacyRender();$('canvasFrame').classList.toggle('transparent-preview',isTransparent());if(isTransparent()&&!state.edgeCheck&&!state.squint)$('renderStatus').textContent='Transparent PNG preview'};
exportPng=async function(){await Promise.race([logoPending,new Promise(resolve=>setTimeout(resolve,3500))]);return legacyExport()};
runAutoLayout=function(remix=false){const t=isTransparent();const prev=state.styleId;legacyAuto(remix);if(remix&&Math.random()<.65){const keys=Object.keys(creativeProfiles).filter(k=>k!==prev);state.styleId=keys[Math.floor(Math.random()*keys.length)];state.materialFinish='classic';state.backingStyle='none'}if(t)state.bgPreset='transparent';state.creativeAutoOutline=false;syncAllControlsFromState();refreshLineEditor();scheduleRender()};
applyReference=function(){const t=isTransparent();legacyRef();if(t){state.bgPreset='transparent';syncAllControlsFromState()}};
const mediaSources={logos:new Map(),backgrounds:new Map(),textures:new Map(),overlays:new Map()};
let mediaSeq=0;const mediaTokens={bgImg:0,textureImg:0,overlayImg:0};
const mediaConfigs={backgrounds:{select:'bgLibrary',file:'bgFile',key:'bgImg'},textures:{select:'textureLibrary',file:'textureFile',key:'textureImg'},overlays:{select:'overlayLibrary',file:'overlayFile',key:'overlayImg'}};
function addMedia(kind,item){const id='media-'+(++mediaSeq);mediaSources[kind].set(id,item);const select=$(kind==='logos'?'logoSelect':mediaConfigs[kind].select);select.add(new Option((item.folder?item.folder+' / ':'')+item.name,id));return id}
async function chooseMedia(kind,id){const cfg=mediaConfigs[kind], token=++mediaTokens[cfg.key];if(!id){state[cfg.key]=null;scheduleRender();return}try{const item=mediaSources[kind].get(id);if(!item)return;const im=await loadImage(item.src);if(token!==mediaTokens[cfg.key])return;state[cfg.key]=im;if(kind==='backgrounds'&&isTransparent()){state.bgPreset='midnight-blue';$('bgSelect').value=state.bgPreset}scheduleRender()}catch(e){showToast(e.message)}}
async function uploadMedia(kind,input){const files=Array.from(input.files||[]);let first='';for(const f of files){try{const src=await fileData(f);const id=addMedia(kind,{name:f.name,src,folder:'จากเครื่อง'});first||=id}catch(e){showToast(e.message)}}input.value='';if(first){if(kind==='logos'){await changeLogo(first)}else{$(mediaConfigs[kind].select).value=first;await chooseMedia(kind,first)}}}
function addPermanentSubject(item){const name=item.folder||'ทั่วไป',id='permanent-'+name;let f=assetLibrary.folders.find(f=>f.id===id);if(!f){f={id,name,items:[]};assetLibrary.folders.push(f)}f.items.push({id:'permanent-'+(++mediaSeq),name:item.name,src:item.src})}
async function loadAssetManifest(){if(typeof fetch!=='function')return;try{const response=await fetch('./assets/manifest.json',{cache:'no-cache'});if(!response.ok)throw Error('อ่านคลังถาวรไม่ได้');const m=await response.json();
 for(const kind of ['logos','backgrounds','textures','overlays','subjects','fonts','bg-obj'])for(const item of m[kind]||[]){if(typeof item.src!=='string'||!item.src.startsWith('./assets/'+kind+'/')||item.src.includes('..'))continue;if(kind==='subjects')addPermanentSubject(item);else if(kind==='bg-obj')addPermanentBgObject(item);else if(kind==='fonts'){if(typeof FontFace==='undefined')continue;const family='SCAsset '+String(item.name).replace(/[^\p{L}\p{N} _-]/gu,'').slice(0,65);try{const face=await new FontFace(family,'url("'+item.src.replace(/"/g,'%22')+'")',{weight:'100 900'}).load();document.fonts.add(face);fonts.push(family);$('fontSelect').add(new Option(family,family));$('accentFont').add(new Option(family,family));refreshLineEditor()}catch(e){console.warn('WordArt asset font',e)}}else if(item.src!==baseLogoSources.master)addMedia(kind,item)}
 renderFolderTabs();renderAssetGrid();renderBgObjectGrid()
 }catch(e){console.warn('WordArt permanent assets unavailable',e)}}
async function importSubjectFolder(input){const fs=Array.from(input.files||[]);let first=null;for(const file of fs){if(!file.type.startsWith('image/'))continue;try{const name=(file.webkitRelativePath||file.name).split('/').slice(0,-1).join('/')||'นำเข้าจากเครื่อง';let f=assetLibrary.folders.find(x=>x.name===name&&!x.id.startsWith('permanent-'));if(!f){f={id:'folder-local-'+(++mediaSeq),name,items:[]};assetLibrary.folders.push(f)}const src=await fileData(file);const item={id:'asset-'+(++mediaSeq),name:file.name,src};f.items.push(item);first??={f,item}}catch(e){showToast(e.message)}}input.value='';if(first){assetLibrary.activeFolderId=first.f.id;renderFolderTabs();await selectAssetItem(first.item)}}
function refreshLineEditor(){const e=$('lineEditor');e.replaceChildren();const lines=getCreativeProfile()?creativeLines(parseHeadline().lines):parseHeadline().lines;for(let i=0;i<Math.min(20,lines.length);i++){const row=document.createElement('div'),label=document.createElement('label'),sel=document.createElement('select'),scale=document.createElement('input'),ital=document.createElement('label'),check=document.createElement('input');row.className='line-editor-row';label.textContent=(i+1)+'. '+lines[i].slice(0,42);sel.add(new Option('Auto',''));for(const f of fonts)sel.add(new Option(f,f));sel.value=state.lineOverrides[i]?.font||'';sel.setAttribute('aria-label','ฟอนต์บรรทัด '+(i+1));scale.type='range';scale.min=55;scale.max=150;scale.value=state.lineOverrides[i]?.scale||100;scale.setAttribute('aria-label','ขนาดบรรทัด '+(i+1));check.type='checkbox';check.checked=state.lineOverrides[i]?.italic||false;const caption=document.createElement('span');caption.textContent=' เอียง';ital.append(check,caption);const update=()=>{const o={};if(sel.value)o.font=sel.value;if(Number(scale.value)!==100)o.scale=Number(scale.value);if(check.checked)o.italic=true;if(Object.keys(o).length)state.lineOverrides[i]=o;else delete state.lineOverrides[i];scheduleRender()};sel.onchange=scale.oninput=check.onchange=update;row.append(label,sel,scale,ital);e.append(row)}}
function initCreativeUpgrade(){
 for(const f of fonts)$('accentFont').add(new Option(f,f));for(const k of textureKinds)$('textureSelect').add(new Option(k.replaceAll('-',' '),k));for(const k of extraOverlays)$('overlaySelect').add(new Option(k.replaceAll('-',' '),k));
 syncAllControlsFromState();$('logoSelect').onchange=()=>changeLogo($('logoSelect').value);$('logoFile').onchange=()=>uploadMedia('logos',$('logoFile'));changeLogo(state.logoMode);
 for(const [kind,cfg] of Object.entries(mediaConfigs)){$(cfg.select).onchange=()=>chooseMedia(kind,$(cfg.select).value);$(cfg.file).onchange=()=>uploadMedia(kind,$(cfg.file))}
 $('clearBg').onclick=()=>{mediaTokens.bgImg++;state.bgImg=null;$('bgLibrary').value='';scheduleRender()};
 $('addSubjectFolder').onclick=()=>$('subjectFolderFiles').click();$('subjectFolderFiles').onchange=()=>importSubjectFolder($('subjectFolderFiles'));
 $('hideSettings').onclick=()=>{const hidden=host.dataset.settingsHidden!=='true';host.dataset.settingsHidden=String(hidden);$('hideSettings').textContent=hidden?'แสดงการตั้งค่า':'ซ่อนการตั้งค่า';$('hideSettings').setAttribute('aria-pressed',String(hidden));requestAnimationFrame(fitPreview)};
 $('headline').addEventListener('change',refreshLineEditor);$('styleSelect').addEventListener('change',()=>{state.creativeAutoOutline=false;if(creativeProfiles[state.styleId]){state.materialFinish='classic';state.backingStyle='none';syncAllControlsFromState();scheduleRender()}refreshLineEditor()});$('importSelected').addEventListener('click',()=>setTimeout(refreshLineEditor,0));
 const oldReset=$('resetBtn').onclick;$('resetBtn').onclick=()=>{const previous=state;oldReset();if(state!==previous){$('bgLibrary').value=$('textureLibrary').value=$('overlayLibrary').value='';for(const k of Object.keys(mediaTokens))mediaTokens[k]++;changeLogo(state.logoMode);refreshLineEditor()}};refreshLineEditor();loadAssetManifest()
}
