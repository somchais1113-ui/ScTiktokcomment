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
