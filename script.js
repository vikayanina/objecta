const dialog=document.querySelector('#info-dialog');
const details={
  contact:['Contact','Contact details will be added when Objecta launches.'],
  about:['About us','Objecta is a media outlet focused on everyday objects and the culture surrounding them. We explore how familiar items look, how they evolve, how they are used, and what they can reveal about people, the times, and the environment.'],
  instagram:['Instagram','The official Objecta Instagram link has not been connected yet.'],
  buy:['Issue 10 — Cutlery','The print edition explores the history, rituals and social meanings of everyday cutlery. Online ordering is not available yet.']
};
document.querySelectorAll('[data-dialog]').forEach(button=>button.addEventListener('click',()=>{let [title,copy]=details[button.dataset.dialog];dialog.querySelector('#dialog-title').textContent=title;dialog.querySelector('#dialog-text').textContent=copy;dialog.showModal()}));
dialog?.querySelector('.close-dialog').addEventListener('click',()=>dialog.close());
dialog?.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
document.querySelectorAll('.newsletter').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();const email=new FormData(form).get('email');const status=form.querySelector('.form-status');try{localStorage.setItem('objecta-newsletter-interest',email);status.textContent='Saved on this device. The live newsletter is not connected yet.';}catch{status.textContent='The live newsletter is not connected yet.';}form.reset()}));
document.querySelectorAll('.card-strip,.book-strip').forEach(el=>{el.addEventListener('keydown',e=>{if(e.target!==el)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();el.scrollBy({left:(e.key==='ArrowRight'?1:-1)*Math.min(el.clientWidth*.8,360),behavior:'smooth'})}})});
