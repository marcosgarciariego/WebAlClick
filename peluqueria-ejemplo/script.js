'use strict';
const nav = document.querySelector('#nav');
const toggle = document.querySelector('.navtoggle');
function closeNav(){nav.classList.remove('is-open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Abrir menú');}
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('is-open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeNav));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('is-open')){closeNav();toggle.focus();}});
window.addEventListener('resize',()=>{if(window.innerWidth>760)closeNav();});
const wa=document.querySelector('#wa-dialog');
document.querySelectorAll('[data-wa]').forEach(b=>b.addEventListener('click',()=>wa.showModal()));
const photo=document.querySelector('#photo-dialog');
document.querySelectorAll('[data-photo]').forEach(b=>b.addEventListener('click',()=>{const source=b.querySelector('img');if(source.classList.contains('photo-failed'))return;const target=photo.querySelector('img');target.src=source.currentSrc||source.src;target.alt=source.alt;photo.querySelector('p').textContent=source.alt;photo.showModal();}));
document.querySelectorAll('dialog').forEach(d=>{d.querySelectorAll('.close-dialog,[data-close]').forEach(b=>b.addEventListener('click',()=>d.close()));d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}});});
const localDate=new Date();const today=[localDate.getFullYear(),String(localDate.getMonth()+1).padStart(2,'0'),String(localDate.getDate()).padStart(2,'0')].join('-');
document.querySelectorAll('input[type=date]').forEach(el=>el.min=today);
document.querySelectorAll('[data-demo-form]').forEach(form=>{
  const status=form.querySelector('.form-status');
  const day=form.elements.dia;const hour=form.elements.hora;
  const isHair=!!form.elements.servicio;
  function updateHours(){const weekday=day.value?new Date(day.value+'T12:00:00').getDay():null;const closed=isHair&&(weekday===0||weekday===1);day.setCustomValidity(closed?'El estudio cierra los domingos y lunes. Elige otro día.':'');Array.from(hour.options).forEach(o=>{if(!o.value)return;const late=Number(o.value.split(':')[0])>=16;o.disabled=closed||(isHair&&weekday===6&&late)||(!isHair&&weekday===0&&late);});if(hour.selectedOptions[0]?.disabled)hour.value='';}
  day.addEventListener('change',updateHours);
  form.addEventListener('input',()=>{status.hidden=true;});
  form.addEventListener('submit',e=>{e.preventDefault();updateHours();if(!form.reportValidity())return;status.textContent=form.dataset.success;status.hidden=false;form.reset();updateHours();});
});
document.querySelectorAll('[data-service]').forEach(a=>a.addEventListener('click',()=>{const s=document.querySelector('#servicio');if(s){s.value=a.dataset.service;s.dispatchEvent(new Event('input',{bubbles:true}));}}));
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=localDate.getFullYear());
document.querySelectorAll('main img').forEach(img=>{const fail=()=>{img.classList.add('photo-failed');img.parentElement.classList.add('image-missing');};img.addEventListener('error',fail);if(img.complete&&!img.naturalWidth)fail();});
