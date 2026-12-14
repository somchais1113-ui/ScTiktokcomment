"""Generate the in-page WordArt mode from the complete standalone source.
Run from repo root; engine functions are unchanged except the DOM adapter,
layout and import lifecycle. No iframe, separate navigation or duplicate globals.
"""
from pathlib import Path
import json, re
from importlib.util import spec_from_file_location, module_from_spec
root=Path(__file__).resolve().parents[1]
source=(root/'wordart.html').read_text()
css=source.split('<style>',1)[1].split('</style>',1)[0]
fonts=re.findall(r'@font-face\{[^}]+\}',css)
assert len(fonts)>=3
(root/'wordart-mode-fonts.css').write_text('\n'.join(fonts)+'\n')
css=re.sub(r'@font-face\{[^}]+\}', '',css)
# Use the existing app's tokens, font, header and button conventions, not WordArt's original theme.
css=re.sub(r':root\{[^}]+\}', ':host{--accent:var(--blue);color:var(--text);font:inherit;display:flex;flex-direction:column;min-width:0;min-height:0;flex:1 1 0}',css,count=1)
css=re.sub(r'body\{[^}]+\}', '',css,count=1)
# Drop the standalone responsive rules; the shared editor defines the new viewport layout.
css='\n'.join(line for line in css.splitlines() if not line.startswith('@media'))
css+=(root/'scripts/wordart-mode-ui.css').read_text()
markup=source.split('</head><body>',1)[1].split('<script>',1)[0].strip()
markup=re.sub(r'<header>.*?</header>','',markup, count=1,flags=re.S)
markup=markup.replace('<div class="mobile-nav"><button class="btn" id="mobileText">ข้อความ / สไตล์</button><button class="btn" id="mobileImage">ภาพ / ลูกเล่น</button></div>','<div class="mobile-nav" id="coverEditTabs"><button type="button" class="btn active" id="mobileText" aria-pressed="true">ข้อความ / สไตล์</button><button type="button" class="btn" id="mobileImage" aria-pressed="false">ภาพ / ลูกเล่น</button></div>')
markup=markup.replace('<p class="hint" id="questionImportStatus"', '<button type="button" class="btn full" id="importSelected">ใช้คำถามที่เลือกจาก Comment</button><p class="hint" id="questionImportStatus"')
markup=markup.replace('<div id="toast"', '<nav class="cover-view-tabs" aria-label="Cover workspace"><button type="button" id="coverPreview" aria-pressed="false">Preview</button><button type="button" id="coverEdit" aria-pressed="true">Edit</button></nav><div id="toast"')
# Inline events cannot share the global scope with app.js. Keep action names as data.
spec=spec_from_file_location("upgrade_markup",root/"scripts/wordart-upgrade-markup.py")
upgrade=module_from_spec(spec);spec.loader.exec_module(upgrade)
markup=upgrade.cover_objects(upgrade.quick_workflow(upgrade.upgrade_markup(markup)))
markup=re.sub(r'onclick="([^"]+)"',r'data-cover-action="\1"',markup)
engine=source.split('<script>',1)[1].split('</script>',1)[0]
engine=engine.replace("const $=id=>document.getElementById(id);","const $=id=>id==='exportBtn'?exportButton:id==='resetBtn'?resetButton:root.getElementById(id);")
engine=engine.replace('const fontSpec=', 'let fontSpec=')
engine=engine.replace('SCWORK_WordArt_','SCWORK_Cover_')
engine=engine.replace('const canvas=renderClean();const blob=', 'await ensureCoverAssetsReady();const canvas=renderClean();const blob=')
engine=engine.replace('document.getElementById(', '$(').replace('document.querySelectorAll(', 'root.querySelectorAll(')
# Do not navigate or use URL fragments; the text is passed by the controller.
start=engine.index('function importCommentQuestion(){')
end=engine.index('function init(){', start)
engine=engine[:start]+'''function importCommentQuestion(raw){
  const value=String(raw??'').trim().slice(0,500).replace(/[\\uD800-\\uDBFF]$/,'');
  if(!value)return false;
  state.headline=value;$('headline').value=value;refreshLineEditor();
  const msg=$('questionImportStatus');msg.textContent='นำคำถามจาก Comment Studio มาแล้ว · แก้ไขได้โดยไม่กระทบต้นฉบับ';msg.hidden=false;
  scheduleRender();return true;
}
'''+engine[end:]
engine=engine.replace('function init(){importCommentQuestion();','function init(){')
engine=engine.replace('initSampleAssets();scheduleRender();','initSomchaiLibrary();scheduleRender();')
engine=engine.replace('function fitPreview(){const [w,h]=getDimensions();const box=$(\'stage\');','function fitPreview(){const [w,h]=getDimensions();const box=$(\'stage\');if(!box.clientWidth||!box.clientHeight)return;')
engine=engine.replace('Math.max(100,box.clientWidth-pad)','Math.max(1,box.clientWidth-pad)').replace('Math.max(180,box.clientHeight-pad)','Math.max(1,box.clientHeight-pad)').replace('Math.max(90,w*fit)','Math.max(1,w*fit)')
engine=engine.replace('function scheduleRender(){if(renderPending)return;', 'function scheduleRender(){if(host.hidden||renderPending)return;').replace('renderPending=false;try{render()}','renderPending=false;if(host.hidden)return;try{render()}')
# The reset handler should clear the import badge as the headline goes back to defaults.
engine=engine.replace("state=defaults();state.subjectImg=img;syncAllControlsFromState();", "state=defaults();state.subjectImg=img;$('questionImportStatus').hidden=true;syncAllControlsFromState();")
assert engine.rstrip().endswith('init();')
engine=engine.rstrip()[:-len('init();')]+(root/'scripts/wordart-upgrade-engine.js').read_text()+'\n'+(root/'scripts/wordart-quick-engine.js').read_text()+'\n'+(root/'scripts/cover-object-engine.js').read_text()+'\ninit();\n'
engine=engine.rstrip()[:-len('init();')]+'''
init();
initCreativeUpgrade();
initQuickWorkflow();
initCoverObjects();
const actions={
  'applyFaceAwarePlacementOnly()':applyFaceAwarePlacementOnly,
  'runAutoLayout(false)':()=>runAutoLayout(false),
  'runAutoLayout(true)':()=>runAutoLayout(true),
};
for(const button of root.querySelectorAll('[data-cover-action]')){
  const key=button.dataset.coverAction;
  const swatch=/^setBackingColor\\('(#(?:[0-9a-f]{6}))'\\)$/i.exec(key);
  const action=swatch?()=>setBackingColor(swatch[1]):actions[key];
  if(action)button.addEventListener('click',action);
}
let view='edit',editTab='text';
function paintView(){
  host.dataset.coverView=view;host.dataset.coverEdit=editTab;
  $('coverPreview').setAttribute('aria-pressed',String(view==='preview'));
  $('coverEdit').setAttribute('aria-pressed',String(view==='edit'));
  $('mobileText').setAttribute('aria-pressed',String(editTab==='text'));
  $('mobileImage').setAttribute('aria-pressed',String(editTab==='image'));
  $('mobileText').classList.toggle('active',editTab==='text');
  $('mobileImage').classList.toggle('active',editTab==='image');
  if(view==='preview')requestAnimationFrame(()=>{fitPreview();scheduleRender()});
}
$('coverPreview').onclick=()=>{root.activeElement?.blur();view='preview';paintView()};
$('coverEdit').onclick=()=>{view='edit';paintView()};
$('mobileText').onclick=()=>{editTab='text';paintView()};
$('mobileImage').onclick=()=>{editTab='image';paintView()};
$('importSelected').onclick=()=>{const next=getQuestion();if(!next){showToast('ยังไม่มีคำถามที่เลือก');return}if(next===state.headline||confirm('แทนที่ข้อความหน้าปกด้วยคำถามที่เลือก?'))importCommentQuestion(next)};
paintView();
return {importCommentQuestion,refresh(){fitPreview();scheduleRender()}};
'''
assert 'document.getElementById' not in engine and 'document.querySelectorAll' not in engine and 'window.history' not in engine
result='/* Generated by scripts/build-wordart-mode.py from wordart.html. */\n(function(){\n"use strict";\nwindow.SCWordArtMount=function(host,{exportButton,resetButton,getQuestion}){\nconst root=host.attachShadow({mode:"open"});\nroot.innerHTML='+json.dumps('<style>'+css+'</style>'+markup,ensure_ascii=False)+';\n'+engine+'\n};\n})();\n'
(root/'wordart-mode.js').write_text(result)
