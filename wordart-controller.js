/* WordArt is a native, same-document mode; its state lives alongside Comment state. */
(function(){
  'use strict';
  const byId=id=>document.getElementById(id);
  const host=byId('wordArtWorkspace'), modeButton=byId('wordArtOpen');
  const exportButton=byId('wordArtExport'), resetButton=byId('wordArtReset');
  const workspace=document.querySelector('.workspace');
  const modeButtons=[byId('singleMode'),byId('multiMode')];
  let instance=null;
  function selectedQuestion(){
    try{
      const comment=typeof exportTarget==='function'?exportTarget():null;
      return comment?.kind==='comment'?String(comment.comment??'').trim().slice(0,500).replace(/[\uD800-\uDBFF]$/,''):'';
    }catch(error){console.warn('WordArt could not read question',error);return ''}
  }
  function setMode(cover){
    document.body.dataset.studioMode=cover?'wordart':'comment';
    host.hidden=!cover;workspace.inert=cover;
    modeButton.classList.toggle('active',cover);
    modeButton.setAttribute('aria-pressed',String(cover));
    exportButton.hidden=resetButton.hidden=!cover;
    if(cover)for(const button of modeButtons)button.classList.remove('active');
  }
  function addFontStyles(){
    const link=document.createElement('link');link.rel='stylesheet';link.href='./wordart-mode-fonts.css?v=2650';
    link.onload=()=>Promise.allSettled(['Studio Sans','Studio Looped','Studio Serif'].map(f=>document.fonts.load('700 48px "'+f+'"','ภาษาไทย'))).then(()=>instance?.refresh());
    document.head.append(link);
  }
  function open(){
    if(instance&&!host.hidden)return;
    const previous=modeButtons.find(b=>b.classList.contains('active'))||modeButtons[1];
    if(document.activeElement?.matches('input,textarea,select'))document.activeElement.blur();
    const bg=byId('backgroundDialog');if(bg?.open)bg.close();
    setMode(true);
    try{
      if(!instance){
        addFontStyles();
        instance=window.SCWordArtMount(host,{exportButton,resetButton,getQuestion:selectedQuestion});
        // Import only the selected text on first entry. Later switches preserve cover edits.
        instance.importCommentQuestion(selectedQuestion());
      }
      requestAnimationFrame(()=>instance.refresh());
    }catch(error){
      console.error('WordArt mode initialization failed',error);
      setMode(false);previous.classList.add('active');
      modeButton.disabled=true;
      alert('เปิด WordArt ไม่สำเร็จ กรุณารีเฟรชเพื่อโหลดเวอร์ชันล่าสุด');
    }
  }
  modeButton.addEventListener('click',open);
  for(const button of modeButtons)button.addEventListener('click',()=>{
    if(host.hidden)return;
    host.shadowRoot?.activeElement?.blur();setMode(false);
    // The existing single/compose onclick performs the mode change and canvas fit.
  },true);
})();
