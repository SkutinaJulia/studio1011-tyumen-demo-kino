
if(matchMedia('(max-width:860px)').matches)document.getElementById('top').setAttribute('data-v-span','1.4');
Vibe.mount(document.querySelector('.v-page'));
const bar=document.querySelector('.bar');
addEventListener('scroll',()=>bar.classList.toggle('is-scrolled',scrollY>40),{passive:true});
const act=document.getElementById('ucheniki'),frames=[...act.querySelectorAll('[data-film]')];
let last=-1,live=true;
function frame(){const p=parseFloat(getComputedStyle(act).getPropertyValue('--v-p'))||0;const k=Math.min(2,Math.floor(p*3));if(k!==last){frames.forEach((f,i)=>{f.classList.toggle('is-active',i===k);f.setAttribute('aria-hidden',i===k?'false':'true')});last=k}if(live)requestAnimationFrame(frame)}
new IntersectionObserver(es=>{live=es[0].isIntersecting;if(live)frame()}).observe(act);frame();
const hours=document.getElementById('hours');
if(hours){
 const result=document.getElementById('rent-total'),note=document.getElementById('rent-note'),send=document.getElementById('rent-send'),feedback=document.getElementById('rent-feedback');
 const prices={'0.5':1500,'1':2500,'1.5':4000};
 function update(){const h=Number(hours.value);const valid=hours.value.trim()!==''&&Number.isFinite(h)&&h>=.5&&h<=24&&Number.isInteger(h*2);const price=valid?prices[String(h)]:null;
 result.textContent=price?price.toLocaleString('ru-RU')+' ₽':valid?'Уточнить у студии':'Укажите от 0,5 часа';
 note.textContent=price?'По опубликованному прайсу. Без фотографа. Свободное время и актуальный тариф подтвердит студия.':valid?'Для этой продолжительности нет подтвержденного тарифа. Уточните стоимость у администратора.':'Введите число от 0,5 до 24 с шагом 0,5 часа.';
 hours.setAttribute('aria-invalid',valid?'false':'true');
 const text=valid?'Здравствуйте! Хочу арендовать Fotki на '+h.toLocaleString('ru-RU')+' ч.'+(price?' По опубликованному прайсу – '+price.toLocaleString('ru-RU')+' ₽ без фотографа.':' Подскажите стоимость.')+' Какая дата и время свободны?':'Здравствуйте! Подскажите условия аренды Fotki.';
 send.dataset.message=text;feedback.textContent='';
 }
 hours.addEventListener('input',update);update();
 send.addEventListener('click',()=>{navigator.clipboard?.writeText(send.dataset.message).then(()=>{feedback.textContent='Запрос скопирован – вставьте его в чат.'}).catch(()=>{feedback.textContent=send.dataset.message})});
}
