"""V2.6.6 native-mode markup extensions; the legacy standalone file is unchanged."""
import re
def upgrade_markup(markup):
    def panel(title,body,open=False):
        return '<details class="panel cover-settings"'+(' open' if open else '')+'><summary>'+title+'</summary><div class="cover-panel-body">'+body+'</div></details>'
    # Group existing panels while preserving every original control / ID.
    def collapse(m):
        block=m[0]
        title=re.search(r'class="panel-title[^"]*"[^>]*>(.*?)</div>',block,re.S)
        if not title:return block
        label=re.sub(r'<[^>]+>','',title.group(1)).strip()
        if not label:return block
        start=title.start(); headerstart=block.rfind('<div class="panel-header">',0,start)
        if headerstart>=0: start=headerstart; end=title.end()+len('</div>') if block[title.end():].lstrip().startswith('</div>') else title.end()
        else:
            start=block.rfind('<div',0,title.start());end=title.end()
        # Avoid reconstructing nested markup: keep original headings hidden, wrap untouched panel.
        return '<details class="cover-settings"'+(' open' if label in ['ข้อความหน้าปก','WordArt &amp; Typography','ฉากหลัง'] else '')+'><summary>'+label+'</summary>'+block+'</details>'
    # Use actual top-level sections / div panels via depth-aware tokenization.
    def wrapsidebar(s):
        tokens=list(re.finditer(r'<(/?)(section|div)\b[^>]*>',s,re.I))
        blocks=[];depth=0;start=None
        for t in tokens:
            if not t.group(1):
                if depth==0 and 'class="panel"' in t[0]:start=t.start()
                depth+=1
            else:
                depth-=1
                if depth==0 and start is not None:
                    blocks.append((start,t.end()));start=None
        for a,b in reversed(blocks):s=s[:a]+collapse(re.match(r'[\s\S]+',s[a:b]))+s[b:]
        return s
    markup=re.sub(r'(<aside class="sidebar (?:left|right)"[^>]*>)(.*?)(</aside>)',lambda m:m[1]+wrapsidebar(m[2])+m[3],markup,flags=re.S)
    logo=panel('Logo System','''<label class="form-label" for="logoSelect">โลโก้</label><select id="logoSelect"><option value="qa">SCWORK Q&amp;A</option><option value="go">SCWORK Go!!</option><option value="master">SCWORK Printing Solutions</option><option value="none">ไม่มีโลโก้</option></select><label class="checkbox-row"><input type="checkbox" id="logoVisible" checked> แสดงโลโก้</label><label class="form-label" for="logoFile">เพิ่มโลโก้จากเครื่อง</label><input type="file" id="logoFile" accept="image/png,image/jpeg,image/webp,image/avif" multiple><div id="logoSliders"></div><p class="hint">ค่าเริ่มต้นด้านบนกึ่งกลาง · รักษาสัดส่วนเดิม</p>''',True)
    markup=markup.replace('<aside class="sidebar left" id="textPanel">','<aside class="sidebar left" id="textPanel">'+logo)
    markup=markup.replace('WordArt · 15 สไตล์','WordArt · 30 สไตล์')
    markup=markup.replace('<div id="textSliders"></div>', '''<label class="form-label" for="accentFont">ฟอนต์รอง (Creative styles)</label><select id="accentFont"><option value="auto">ตามสไตล์อัตโนมัติ</option></select><details class="advanced-controls"><summary>ฟอนต์ / ขนาดแต่ละบรรทัด</summary><p class="hint">นับบรรทัดข้อความ (ไม่รวมป้าย #) · Auto ใช้สไตล์หลัก</p><div id="lineEditor"></div></details><details class="advanced-controls"><summary>Advanced Typography</summary><div id="textSliders"></div></details>''')
    markup=markup.replace('<span id="dimensions"></span>','<span id="dimensions"></span><button class="btn" id="hideSettings" type="button" aria-pressed="false">ซ่อนการตั้งค่า</button>')
    markup=markup.replace('<input type="file" id="bgFile" accept="image/*">','<input type="file" id="bgFile" accept="image/*" multiple><label class="form-label" for="bgLibrary">Background Library</label><select id="bgLibrary"><option value="">เลือกภาพจากคลัง</option></select>')
    markup=markup.replace('<label class="form-label" for="overlaySelect">Texture / Overlay</label>','<label class="form-label" for="overlaySelect">Overlay</label>')
    markup=markup.replace('<div id="overlaySliders"></div>','<div id="overlaySliders"></div><label class="form-label" for="overlayLibrary">ภาพ Overlay</label><select id="overlayLibrary"><option value="">ไม่มีภาพ Overlay</option></select><input type="file" id="overlayFile" accept="image/*" multiple><label class="form-label" for="textureSelect">Texture</label><select id="textureSelect"><option value="none">ไม่มี</option></select><label class="form-label">สี Texture<input type="color" id="textureColor" value="#ffffff"></label><div id="textureSliders"></div><label class="form-label" for="textureLibrary">ภาพ Texture</label><select id="textureLibrary"><option value="">ไม่มีภาพ Texture</option></select><input type="file" id="textureFile" accept="image/*" multiple><details class="advanced-controls"><summary>วิธีเพิ่มคลังถาวร</summary><p class="hint">assets/backgrounds/ · assets/textures/ · assets/overlays/</p></details>')
    markup=markup.replace('<input type="file" id="subjectFiles" accept="image/*" multiple hidden>','<input type="file" id="subjectFiles" accept="image/*" multiple hidden><button type="button" class="btn full" id="addSubjectFolder">นำเข้าโฟลเดอร์ภาพคน</button><input type="file" id="subjectFolderFiles" accept="image/*" webkitdirectory multiple hidden><p class="hint">คลังถาวร: assets/subjects/somchai/ หรือ presenters/</p>')
    markup=markup.replace('<div class="canvasframe" id="canvasFrame">','<div class="canvasframe" id="canvasFrame">')
    return markup

def quick_workflow(markup):
    # Only the text entry and primary actions remain exposed; every settings accordion starts closed.
    def take_details(s,label):
        for m in re.finditer(r'<details\b[^>]*>\s*<summary>(.*?)</summary>',s,re.S):
            if m[1]!=label: continue
            start=m.start(); depth=0
            for t in re.finditer(r'<(/?)details\b[^>]*>',s[start:],re.S):
                depth+=-1 if t[1] else 1
                if depth==0:
                    end=start+t.end()
                    return s[:start]+s[end:],s[start:end]
        raise ValueError(label)
    markup=re.sub(r'(<details\b[^>]*?)\s+open(?=[\s>])',r'\1',markup)
    markup,logo=take_details(markup,'Logo System')
    markup,headline=take_details(markup,'ข้อความหน้าปก')
    headline=re.sub(r'^<details[^>]*><summary>.*?</summary>','',headline,flags=re.S)
    headline=headline.removesuffix('</details>').replace('<section class="panel">','<section class="panel quick-headline">',1).replace('สุ่มสไตล์ใหม่','สุ่มปก').replace('จัดหน้าปกอัตโนมัติ','จัดปกอัตโนมัติ')
    # Face-aware/mood controls remain available on demand, rather than occupying the first screen.
    a=headline.index('<div class="form-group" style="margin-bottom:8px;">')
    b=headline.index('<div class="btn-row" style="margin-bottom:6px;">',a)
    advanced=headline[a:b]
    headline=headline[:a]+headline[b:]
    a=headline.index('<div id="faceStatusBanner"')
    headline=headline[:a]+'<details class="advanced-controls"><summary>จัดวาง / หลบใบหน้า</summary>'+advanced+headline[a:]
    headline=headline.replace('</section>','</details></section>',1)
    markup,style=take_details(markup,'WordArt &amp; Typography')
    style=style.replace('<summary>WordArt &amp; Typography</summary>','<summary>ปรับสไตล์ WordArt</summary>')
    markup,reference=take_details(markup,'Reference Style Cloner')
    reference=re.sub(r'^<details[^>]*><summary>.*?</summary>','',reference,flags=re.S).removesuffix('</details>')
    filters='<details id="tonePanel" class="cover-settings"><summary>โทนสี / Color Filters</summary><div class="cover-panel-body"><div id="toneSwatches" class="tone-swatches" role="group" aria-label="โทนสีสำเร็จรูป"></div><div class="tone-info"><span id="toneName">สีเดิม</span><label for="toneIntensity">ความเข้ม <span id="toneAmount">100%</span></label></div><input type="range" id="toneIntensity" min="0" max="100" value="100" disabled><details class="advanced-controls"><summary>ใช้โทนจากภาพอ้างอิง</summary>'+reference+'</details></div></details>'
    left='<aside class="sidebar left" id="textPanel">'
    markup=markup.replace(left,left+headline+style+filters+logo,1)
    markup,subject=take_details(markup,'Subject Library')
    subject=subject.replace('<summary>Subject Library</summary>','<summary>Subject Library <span id="subjectCount" class="subject-count">Somchai</span></summary>',1)
    subject=subject.replace('<div class="btn-row"><button class="btn" id="addFolder">+ โฟลเดอร์</button><button class="btn" id="removeFolder">ลบโฟลเดอร์</button></div>','<div hidden><button class="btn" id="addFolder">+ โฟลเดอร์</button><button class="btn" id="removeFolder">ลบโฟลเดอร์</button><div id="folderTabs" class="folderbar"></div></div>')
    subject=subject.replace('<div id="folderTabs" class="folderbar"></div><div id="assetGrid"', '<div id="assetGrid"',1)
    subject=subject.replace('<div id="assetGrid" class="assetgrid"></div>','<div id="assetGrid" class="assetgrid" aria-label="ภาพ Somchai"></div><p id="subjectLoadStatus" class="hint" role="status" hidden></p>')
    subject=subject.replace('นำเข้าโฟลเดอร์ภาพคน','เพิ่มทั้งโฟลเดอร์')
    subject=subject.replace('คลังถาวร: assets/subjects/somchai/ หรือ presenters/','คลังถาวร: assets/subjects/somchai/')
    subject=subject.replace('<div id="subjectSliders"></div>','<div id="subjectSliders"></div><details class="advanced-controls"><summary>ปรับภาพคนเพิ่มเติม</summary><div id="subjectAdvancedSliders"></div>')
    subject=subject.replace('</section>','</details></section>',1)
    right='<aside class="sidebar right" id="imagePanel">'
    markup=markup.replace(right,right+subject,1)
    markup,quality=take_details(markup,'Quality check')
    # Score is always visible, even on mobile in Edit mode. All QA controls remain in the popover.
    qa='<div class="quick-topbar"><details id="qualityPanel" class="quick-quality"><summary>Quality Check <span class="quick-score" id="scoreValue">—</span><span class="quick-score-max">/100</span></summary><div class="quality-pop"><p class="hint" id="scoreHint">คะแนนประมาณการความเด่นของข้อความ</p><button class="btn full" id="fixReadability">แก้ความเด่นอัตโนมัติ</button><p class="hint">Safe Zone, Face HUD, Edge QA และ Squint เป็น Preview เท่านั้น ไม่ติดไฟล์ PNG</p></div></details></div>'
    markup=markup.replace('<div class="layout">',qa+'<div class="layout">',1)
    markup=markup.replace('ข้อความ / สไตล์','ข้อความ / สไตล์').replace('ภาพ / ลูกเล่น','เพิ่มคน / ฉากหลัง')
    return markup

def cover_objects(markup):
    # Keep the current photo backgrounds as full-canvas BG-Preset. BG-Obj is an independent transparent layer.
    markup=markup.replace('<summary>ฉากหลัง</summary>','<summary>BG-Preset</summary>')
    markup=markup.replace('>Background preset</label>','>BG-Preset</label>')
    markup=markup.replace('ปรับสไตล์ WordArt','ปรับสไตล์ Cover').replace('WordArt · 30 สไตล์','Cover · 30 สไตล์')
    obj='''<details class="cover-settings" id="bgObjPanel"><summary>BG-Obj <span id="bgObjCount" class="subject-count"></span></summary><div class="cover-panel-body"><div id="bgObjGrid" class="assetgrid" aria-label="คลัง BG-Obj"></div><p id="bgObjStatus" class="hint" role="status" hidden></p><div class="btn-row"><button type="button" class="btn" id="addBgObj">+ BG-Obj</button><button type="button" class="btn" id="clearBgObj">ซ่อน BG-Obj</button></div><input type="file" id="bgObjFile" accept="image/png,image/jpeg,image/webp,image/avif" multiple hidden><div id="bgObjSliders"></div><p class="hint">คลังถาวร: assets/bg-obj/ · ใช้ PNG หรือ WebP พื้นใสเพื่อคงความโปร่งใส</p></div></details>'''
    # Insert after the entire BG-Preset accordion, before the next right-hand panel.
    start=markup.index('<summary>BG-Preset</summary>')
    a=markup.rfind('<details',0,start);depth=0
    for t in re.finditer(r'<(/?)details\b[^>]*>',markup[a:]):
        depth+=-1 if t[1] else 1
        if depth==0:
            end=a+t.end()
            markup=markup[:end]+obj+markup[end:];break
    drag='''<div class="drag-toolbar" id="dragToolbar" hidden><span class="drag-label">ลากบนภาพ:</span><div class="drag-targets"><button type="button" class="btn" id="dragPerson" aria-pressed="true">คน</button><button type="button" class="btn" id="dragObject" aria-pressed="false">BG-Obj</button></div><div class="drag-size"><button type="button" class="btn" id="dragSmaller" aria-label="ลดขนาด Layer">−</button><button type="button" class="btn" id="dragLarger" aria-label="เพิ่มขนาด Layer">+</button></div></div>'''
    markup=markup.replace('<div class="preview-options">',drag+'<div class="preview-options">',1)
    markup=markup.replace('aria-label="ตัวอย่างหน้าปก"','aria-label="ตัวอย่างหน้าปก ลากเพื่อย้าย Layer ที่เลือก" tabindex="0"')
    return markup
