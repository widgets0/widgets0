const box=document.querySelector('#box'),by=id=>document.getElementById(id);
const mode=location.search.slice(1);
document.body.className=mode;
const note='<small>Демо · Данные не отправляются</small>';
const phone='<label>Телефон<input type="tel" name="tel" value="+79000002183" required pattern="(\\+7|8)[0-9]{10}" title="Введите +7 и десять цифр без пробелов"></label>';
const contacts='<label>Имя<input name="customer" value="Анна" maxlength="40" required pattern=".*\\S.*"></label>'+phone;
const next=text=>'<button class="primary">'+text+'</button>';
function page(html){box.innerHTML=html;window.scrollTo(0,0)}
function submit(title,summary){
 box.querySelector('form').onsubmit=e=>{
  e.preventDefault();
  const values=Object.fromEntries(new FormData(e.target));
  const order=summary(values);
  page('<h1>'+title+'</h1><div class="panel"></div><b>Пример заявки в Telegram</b><p id="who"></p>'+next('Попробовать ещё раз')+note);
  box.querySelector('.panel').textContent=order;
  by('who').textContent=[values.customer,values.tel].filter(Boolean).join(' · ');
  box.querySelector('button').onclick=()=>location.reload()
 }
}
function promo(){
 page('<section class="offer"><img src="top-soft-red.webp" alt="Топ «Софт» из новой коллекции"><form><p>Новая коллекция</p><h1><strong>−20%</strong> на первый заказ</h1><div>Укажите телефон, чтобы получить персональный промокод.</div>'+phone+next('Получить код')+note+'</form></section>');
 submit('Ваш промокод FIRST20',()=> 'Скидка 20% на первый заказ\nНовая коллекция · топ «Софт»')
}
function pick(id,values,index,change){
 const parent=by(id);
 parent.innerHTML=values.map((text,i)=>'<button aria-pressed="'+(i===index)+'">'+text+'</button>').join('');
 [...parent.children].forEach((btn,i)=>btn.onclick=()=>{
  for(const b of parent.children)b.setAttribute('aria-pressed',b===btn);
  change(i)
 })
}
function booking(){
 const types=['Йога','Пилатес','Стретчинг'],days=week19();
 let kind=0,day=2,time='19:00';
 function slots(){
  const hours=[['11:00','15:00','19:00'],['09:30','14:00','20:00'],['08:30','12:00','18:30']][kind];
  if(day%2)hours.shift();
  if(!hours.includes(time))time=hours.at(-1);
  pick('slots',hours,hours.indexOf(time),i=>time=hours[i]);
  by('dayText').textContent='День занятия · '+days[day].date
 }
 function show(){
  page('<h1>Пробная тренировка</h1><div class="profile"><img src="travel/1517841905240-472988babdf9.jpg" alt=""><div><b>Анна · Инструктор студии «Центр»</b><span>Для начинающих · 60 мин · Бесплатно</span></div></div><div class="row" id="kind"></div><label id="dayText"></label><div class="row" id="days"></div><label>Удобное время</label><div class="row" id="slots"></div>'+next('Запросить запись')+'<small>Демо · Время подтверждает администратор</small>');
  pick('kind',types,kind,i=>{kind=i;slots()});
  pick('days',days.map(d=>d.label+'<b>'+d.day+'</b>'),day,i=>{day=i;slots()});slots();
  box.querySelector('.primary').onclick=()=>{
   const details=types[kind]+' · '+days[day].date+' · '+time+'\nАнна · Студия «Центр» · 60 мин · Бесплатно';
   page('<h1>Ваше занятие</h1><div class="panel">'+details+'</div><button class="link">← Изменить время</button><form>'+contacts+next('Отправить запрос')+'</form>'+note);
   box.querySelector('.link').onclick=show;
   submit('Запрос на запись',()=>details+'\nОжидает подтверждения администратора')
  }
 }
 show()
}
function tour(){
 const details=[
  ['1611892440504-42a792e24d32',5,'Всё включено','Первая линия, песчаный пляж и детский клуб.'],
  ['1566665797739-1674de7a421a',4,'Всё включено','Собственный пляж и школа дайвинга у рифа.'],
  ['1566073771259-6a8506099945',5,'Полупансион','Вилла на воде с террасой и выходом в лагуну.'],
  ['1582719478250-c89cae4dc85b',4,'Завтраки','Тихий отель в тропическом саду, до моря 300 м.']
 ];
 const list=tours17.map(([place,name,price,photo],i)=>{
  const [room,stars,food,copy]=details[i];
  return {place,name,price:price.toLocaleString('ru')+' 000 ₽',photos:[photo,room],stars:'★'.repeat(stars),food,copy}
 });
 const liked=new Set();
 const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
 function show(i){
  if(i>=list.length)return review();
  const t=list[i];let pic=0,origin=null,locked=false;
  page(`<div class="top"><h1>Выберите отели</h1><b>♥ ${liked.size}　 ${i+1} / 4</b></div>
  <div id="photo"><img alt="" src="travel/${t.photos[0]}.jpg"><div><h2>${t.place} · ${t.name}</h2><span>${t.stars}</span><br>7 ночей · от ${t.price}</div><button id="other">Фото 1 / 2 →</button></div>
  <div class="info"><b>${t.food} · 2 взрослых</b>${t.copy}</div>
  <div class="row"><button id="skip">× Пропустить</button><button id="like">♥ Нравится</button></div>
  <button class="link" id="list">Посмотреть подборку (${liked.size}) →</button><small>Демо · Отели и цены условные, фото для примера</small>`);
  const el=by('photo');
  by('other').onclick=()=>{pic=1-pic;el.querySelector('img').src='travel/'+t.photos[pic]+'.jpg';by('other').textContent='Фото '+(pic+1)+' / 2 →'};
  by('list').onclick=()=>review(i);
  function swipe(yes){
   if(locked)return;locked=true;
   if(yes)liked.add(t);else liked.delete(t);
   if(reduced)return show(i+1);
   el.animate([{transform:el.style.transform||'none'},{transform:'translateX('+(yes?90:-90)+'%) rotate('+(yes?10:-10)+'deg)',opacity:0}],{duration:210}).onfinish=()=>show(i+1)
  }
  by('like').onclick=()=>swipe(true);by('skip').onclick=()=>swipe(false);
  el.onpointerdown=e=>{if(e.target.closest('button'))return;origin=e.clientX;el.setPointerCapture(e.pointerId)};
  el.onpointermove=e=>{if(origin!==null)el.style.transform='translateX('+(e.clientX-origin)+'px)'};
  el.onpointercancel=()=>{origin=null;el.style.transform=''};
  el.onpointerup=e=>{if(origin===null)return;const delta=e.clientX-origin;el.onpointercancel();if(Math.abs(delta)>42)swipe(delta>0)}
 }
 function review(at=0){
  const hotels=[...liked];
  page('<h1>Ваша подборка</h1>'+hotels.map(t=>`<div class="hotel"><img alt="" src="travel/${t.photos[0]}.jpg"><div><b>${t.place} · ${t.name}</b><br>7 ночей · от ${t.price}</div><button aria-label="Убрать ${t.name}">×</button></div>`).join('')+(hotels.length?next('Уточнить стоимость'):'<p class="panel">Вы пока не выбрали отели. Смахните фото вправо или нажмите «Нравится».</p>')+'<button class="link">← К отелям</button>'+note);
  box.querySelector('.link').onclick=()=>show(at);
  box.querySelectorAll('.hotel button').forEach((btn,i)=>btn.onclick=()=>{liked.delete(hotels[i]);review(at)});
  if(!hotels.length)return;
  box.querySelector('.primary').onclick=()=>{
   const selection=hotels.map(t=>t.place+' «'+t.name+'»').join(', ');
   page(`<h1>Уточните даты поездки</h1><div class="panel">${selection} · 7 ночей</div><button class="link">← Изменить подборку</button>
    <form class="compact"><label>Вылет из<select name="city"><option>Москвы</option><option>Казани</option><option>Санкт-Петербурга</option></select></label>
    <label>Кто летит<select name="guests"><option>2 взрослых</option><option>1 взрослый</option><option>2 взрослых и ребёнок</option></select></label>
    <label>Дата вылета<input type="date" name="date" value="${date17(30)}" min="${date17(1)}" required></label>${contacts}${next('Запросить цены')}</form>${note}`);
   box.querySelector('.link').onclick=()=>review(at);
   submit('Запрос цен на туры',v=>selection+'\nИз '+v.city+' · '+day17(v.date)+' · 7 ночей\n'+v.guests)
  }
 }
 show(0)
}
function messengers(){
 const list=[['Telegram','✈','#2aabee'],['WhatsApp','✆','#25d366'],['ВКонтакте','VK','#0077ff']];
 function show(){
  page('<div class="msSite"><div class="msHero"><small>Студия «Лента»</small><h1>Маникюр, который держится</h1><p>Запись на этой неделе · свободные окна</p></div><div class="msLines"><i></i><i></i><i></i></div><div class="msPanel"><small>Обычно отвечаем за 10 минут</small><b>Куда вам удобнее написать?</b>'+list.map(([name,ic,c])=>'<button data-ms="'+name+'" style="--c:'+c+'"><i>'+ic+'</i>'+name+'</button>').join('')+'<small>Демо · сообщение не отправится</small></div></div>');
  box.querySelectorAll('[data-ms]').forEach(b=>b.onclick=()=>write(b.dataset.ms));
 }
 function write(mode){
  page('<button class="link">← Выбрать другой мессенджер</button><h1>Написать в '+mode+'</h1><form><label>Как к вам обращаться<input name="name" value="Анна" required maxlength="40" pattern=".*\\S.*"></label><label>Сообщение<textarea name="msg" rows="3" required>Здравствуйте! Хочу записаться на маникюр.</textarea></label>'+next('Открыть чат')+note+'</form>');
  box.querySelector('.link').onclick=show;
  box.querySelector('form').onsubmit=e=>{
   e.preventDefault();
   const v=Object.fromEntries(new FormData(e.target));
   page('<h1>Сообщение готово</h1><div class="panel">'+v.msg+'</div><b>'+v.name+' · '+mode+'</b><p class="msHint">В рабочем виджете кнопка откроет чат в выбранном мессенджере с этим сообщением.</p>'+next('Попробовать ещё раз')+note);
   box.querySelector('button').onclick=show;
  }
 }
 show()
}
function video(){
 function show(){
  page('<div class="vwHead"><small>Видеовиджет · пример на сайте</small><h1>Уборка за 60 секунд</h1></div><div class="vwPlayer"><video controls playsinline preload="metadata" poster="video-poster.jpg"><source src="cleaning.mp4" type="video/mp4"></video><span class="vwBadge">▶ Видео</span></div><p class="vwCopy">Покажите продукт или услугу в деле, а под видео оставьте кнопку с заявкой.</p><button class="primary" id="vwCta">Получить расчёт</button>'+note);
  by('vwCta').onclick=form;
 }
 function form(){
  page('<h1>Получить расчёт</h1><p class="vwCopy">Заявка после просмотра видео.</p><form><label>Имя<input name="customer" value="Анна" required maxlength="40" pattern=".*\\S.*"></label>'+phone+next('Оставить заявку')+note+'</form>');
  submit('Пример заявки в Telegram',()=> 'Заявка после видео\nКлиент посмотрел ролик «Уборка за 60 секунд»');
 }
 show()
}
({promo,booking,tour,messengers,video})[mode]();
