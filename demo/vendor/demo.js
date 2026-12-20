// No leads leave this page, no storage persists across demo sessions.
const demoStore = { getItem() { return null }, setItem() {}, removeItem() {} };
function demoNote(text) {
  let note = document.querySelector('[data-demo-note]');
  if (!note) {
    note = document.createElement('div');
    note.dataset.demoNote = '';
    note.setAttribute('role','status');
    note.style.cssText = "position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:2147483647;width:max-content;max-width:90%;padding:10px 16px;color:#fff;background:#222;border-radius:8px;font:14px/1.35 system-ui;text-align:center;pointer-events:none;";
    document.body.append(note);
  }
  note.textContent = text;
  clearTimeout(demoNote.timer);
  demoNote.timer = setTimeout(()=>note.remove(),3500);
}
async function simulateRequest() {
  await new Promise(resolve=>setTimeout(resolve,300));
  demoNote('Демо · Данные не отправлены');
  return {ok:true, status:200};
}
document.addEventListener('click', e=>{
  const a=e.target.closest('a[href]');
  if(a && /^https?:/.test(a.protocol) && a.origin !== location.origin) {
    e.preventDefault();
    demoNote('В демо переход на внешний сайт отключён');
  }
},true);
