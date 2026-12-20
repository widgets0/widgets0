const index=Number(new URLSearchParams(location.search).get('i'))||0;
const item=examples17[index];
document.body.style.setProperty('--light',item.accent);
const root=document.querySelector('#app'), get=id=>document.getElementById(id);
const money=num=>num.toLocaleString('ru-RU')+' ₽';
const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
const next=(text='Продолжить')=>'<button class="next" id="next">'+text+'</button>';
function page(title,body,cb){
 root.innerHTML='<h1>'+title+'</h1>'+body;
 if(cb)get('next').onclick=cb;
 window.scrollTo(0,0);
}
function options(label,id,values){
 return '<label>'+label+'<select id="'+id+'">'+values.map(v=>'<option>'+v+'</option>').join('')+'</select></label>'
}
function picker(id,list,current,fn){
 const box=get(id);
 box.innerHTML=list.map(v=>'<button aria-pressed="'+(v===current)+'">'+v+'</button>').join('');
 [...box.children].forEach((btn,i)=>btn.onclick=()=>{
  for(const b of box.children)b.setAttribute('aria-pressed',b===btn);
  fn(list[i]);
 })
}
function submitLead(summary,fields='',read=()=>'',action='Оставить заявку'){
 const date=index!==7&&(item.time||item.offset);
 page(item.tool,`<div class="panel">${summary}</div>
 <form>${fields}
 ${date?`<label>${item.when}<input type="date" id="date" required min="${date17(1)}" value="${date17(item.offset||2)}"></label>`:''}
 ${item.time&&index!==7?options('Желаемое время','time',index===7?['19:00','11:00','15:00']:[item.time,'12:00','16:00','18:00']):''}
 <label>Имя<input required maxlength="45" id="client" value="${item.person}" pattern=".*\\S.*"></label>
 <label>Телефон<input required type="tel" id="tel" pattern="(\\+7|8)[0-9]{10}" title="Введите +7 и 10 цифр без пробелов" value="+79000002183"></label>
 ${next(action)}</form>`);
 root.querySelector('form').onsubmit=e=>{
  e.preventDefault();
  const who=get('client').value+' · '+get('tel').value;
  const details=[read(),date?item.when+' · '+day17(get('date').value)+(item.time?' · '+get('time').value:''):''].filter(Boolean).join(' · ');
  page('Пример заявки в Telegram','<b id="who"></b><div class="panel">'+summary+'</div><p id="details"></p><small>Отправка и бронирование отключены</small>'+next('Попробовать ещё раз'),()=>location.reload());
  get('who').textContent=who;get('details').textContent=details;
 }
}
function cleaning(){
 page('Рассчитайте стоимость уборки','<label>Площадь квартиры · <b id="sqm"></b><input type="range" min="20" max="150" value="55" id="area"></label>'+options('Сколько окон помыть?','windows',[3,0,1,2,4,5,6])+'<div class="panel">Предварительно <b id="price"></b></div>'+next('Выбрать время'),()=>submitLead('Квартира '+get('sqm').textContent+' · окон к мытью — '+get('windows').value+'<br>Расчёт '+get('price').textContent,options('Район выезда','district',['м. Сокол','м. Динамо','м. Аэропорт']),()=>get('district').value));
 const update=()=>{get('sqm').textContent=get('area').value+' м²';get('price').textContent=money(get('area').value*70+get('windows').value*500)};
 get('windows').onchange=get('area').oninput=update;update();
}
function storePromo(){
 page('−20% на первый заказ','<img class="photo" src="top-soft-red.webp" alt="Красный топ Софт"><p>Скидка на новую коллекцию. Выберите размер топа «Софт» и получите промокод.</p><div class="row" id="sizes"></div>'+next('Получить промокод'),()=>submitLead('Топ «Софт» · размер '+size+'<br>Промокод FIRST20 · −20%',options('Куда прислать код?','channel',['Telegram','СМС']),()=>get('channel').value,'Получить код'));
 let size='M';picker('sizes',['XS','S','M','L'],size,x=>size=x)
}
function salon(){
 page('Подарок к первому визиту','<div class="wheel">'+wheel17+'</div><div id="prize" role="status"></div>'+next('Крутить колесо'),()=>{
  const prize=Math.floor(Math.random()*6),gift=['Скидка 15%','Уход для рук','Скидка 10%','Дизайн двух ногтей','Скидка 20%','Скраб для рук'][prize];
  get('next').disabled=true;
  root.querySelector('.dial17').style.transform='rotate('+(1440-prize*60)+'deg)';
  setTimeout(()=>{
   get('prize').textContent='Ваш подарок — '+gift;
   get('next').disabled=false;get('next').textContent='Выбрать время';
   get('next').onclick=()=>submitLead('Маникюр с покрытием · '+gift,options('Снятие покрытия','remove',['Без снятия','Со снятием']),()=>get('remove').value,'Запросить запись')
  },motion?1700:0)
 })
}
function property(){
 const flats=[['Роща',1,38,7.8],['Берег',1,42,9.3],['Роща',2,56,11.4],['Парк',2,61,11.9],['Берег',2,67,13.2],['Парк',3,78,14.2],['Роща',3,84,15.1]];
 let rooms=2;
 page('Подберите квартиру','Комнат<div class="row" id="rooms"></div><label>Бюджет до <output id="budget"></output><input id="limit" type="range" min="8" max="18" step=".5" value="12"></label><div id="flats"></div>');
 function render(){
  const limit=+get('limit').value;
  get('budget').textContent=limit.toLocaleString('ru')+' млн ₽';
  const matches=flats.filter(f=>f[1]===rooms&&f[3]<=limit);
  const plan=f=>{
   const split=f[1]===1?'M50 4V36H104':f[1]===2?'M47 4V54H104M69 4V54':'M4 35H104M42 4V35M65 35V80';
   const path=f[0]==='Берег'?'M4 4H92V16H105V80H4Z':f[0]==='Парк'?'M4 4H105V70H80V80H4Z':'M4 4H105V80H4Z';
   return '<svg viewBox="0 0 110 86" width="93" fill="none" stroke="#48301c" stroke-width="3" aria-hidden="true"><path fill="#fff9ee" d="'+path+'"/><path d="'+split+'M4 56H28V80"/><path stroke="#db9751" stroke-width="5" d="M12 4H30M54 80H63M105 41V49"/></svg>'
  };
  const title=f=>'ЖК «'+f[0]+'» · '+f[2]+' м²<br>'+f[1]+'-комн. · '+f[3].toLocaleString('ru')+' млн ₽';
  get('flats').innerHTML=matches.length?'Выберите квартиру для просмотра'+matches.map(f=>'<button class="flat">'+plan(f)+'<span>'+title(f)+' ↗</span></button>').join(''):'Нет вариантов. Увеличьте бюджет или выберите меньше комнат.';
  root.querySelectorAll('.flat').forEach((b,i)=>b.onclick=()=>submitLead(title(matches[i])+'<br>Бюджет до '+limit.toLocaleString('ru')+' млн ₽',options('Способ оплаты','pay',['Ипотека','Свои средства','Рассрочка']),()=>get('pay').value,'Запросить просмотр'))
 }
 picker('rooms',[1,2,3],rooms,x=>{rooms=x;render()});get('limit').oninput=render;render()
}
function travel(){
 let pos=0,liked=[];
 function draw(){
  if(pos===tours17.length){
   if(!liked.length)return page('Пока нет избранных отелей','Попробуйте ещё раз.'+next('Вернуться к турам'),travel);
   const summary=liked.map(t=>t[0]+' «'+t[1]+'»').join('<br>');
   return submitLead(summary+'<br>7 ночей',options('Город вылета','from',['Москва','Казань','Санкт-Петербург'])+options('Кто летит?','group',['2 взрослых','1 взрослый','2 взрослых и ребёнок','Семья из четырёх человек']),()=>get('from').value+' · '+get('group').value,'Узнать цены')
  }
  const [place,hotel,price,img]=tours17[pos];
  page('Выберите отели',`Вариант ${pos+1} из 4 · В избранном ${liked.length}
  <div id="tour"><img src="travel/${img}.jpg" alt=""><div><b>${place} · «${hotel}»</b>7 ночей · от ${money(price*1000)}</div></div>
  <div class="row"><button id="skip">← Пропустить</button><button id="like" style="background:var(--light)">♥ Нравится</button></div>
  <small>Листайте фото влево или вправо. Отели и цены для примера.</small>`);
  const el=get('tour');let start=null,locked=false;
  function swipe(yes){
   if(locked)return;locked=true;
   if(yes)liked.push(tours17[pos]);
   pos++;
   if(!motion)return draw();
   el.animate([{transform:el.style.transform||'none'},{transform:'translateX('+(yes?90:-90)+'%) rotate('+(yes?10:-10)+'deg)',opacity:0}],{duration:210}).onfinish=draw
  }
  get('like').onclick=()=>swipe(true);get('skip').onclick=()=>swipe(false);
  el.onpointerdown=e=>{start=e.clientX;el.setPointerCapture(e.pointerId)};
  el.onpointermove=e=>{if(start!==null)el.style.transform='translateX('+(e.clientX-start)+'px)'};
  el.onpointercancel=()=>{start=null;el.style.transform=''};
  el.onpointerup=e=>{if(start===null)return;const delta=e.clientX-start;el.onpointercancel();if(Math.abs(delta)>42)swipe(delta>0)}
 }
 draw()
}
function quiz(){
 const ask=(question,answers,fn)=>{
  page(question,'<img class="photo" src="../demo/widgets/assets/candle-tinder-3.jpg" alt="Свечи">'+answers.map(a=>'<button class="flat">'+a+'</button>').join(''));
  root.querySelectorAll('button').forEach(b=>b.onclick=()=>fn(b.textContent))
 };
 ask('Вы уже делали свечи?',['С нуля','Есть опыт'],level=>ask('Для чего хотите делать свечи?',['Для себя','На продажу'],goal=>{
  const course=level==='С нуля'?(goal==='Для себя'?'Первые свечи':'От первой свечи до заказа'):(goal==='Для себя'?'Сложные ароматы':'Своя мастерская');
  submitLead('Курс «'+course+'»<br>'+level+' · '+goal,'',()=>'', 'Запросить пробный урок')
 }))
}
function delivery(){
 let score=0;
 page('Соберите баллы на заказ','<p>Нажимайте на монеты. Каждая даёт 40 баллов. Один балл — один рубль скидки.</p><div id="coins">'+[1,2,3].map(n=>'<button aria-label="Монета '+n+'"><img alt="" src="../demo/assets/bike-game/bonus-cut.png"></button>').join('')+'</div><div class="panel" id="score">0 баллов</div>'+next('Выбрать набор'),()=>{
  page('Повторить заказ',options('Набор','food',['Классика','Овощной'])+options('Порций','qty',[2,1,3,4])+'<p id="total" class="panel"></p>'+next('Выбрать доставку'),()=>submitLead(get('food').value+' · порций — '+get('qty').value+'<br>'+get('total').textContent));
  const update=()=>get('total').textContent='Бонус −'+score+' ₽ · итого '+money((get('food').value==='Классика'?600:500)*get('qty').value-score);
  get('food').onchange=get('qty').onchange=update;update()
 });
 get('next').disabled=true;
 root.querySelectorAll('#coins button').forEach(b=>b.onclick=()=>{b.disabled=true;score+=40;get('score').textContent=score+' баллов';get('next').disabled=false})
}
function fitness(){
 let kind='Йога',day=1,slot='19:00';
 const days=Array.from({length:5},(_,i)=>new Date(date17(i+1)+'T12:00:00').toLocaleDateString('ru-RU',{weekday:'short',day:'numeric',month:'short'}));
 page('Пробное занятие в студии «Центр»','<div class="row" id="kind"></div>'+options('Подготовка','level',['Начинающий','Есть опыт'])+'<label>День занятия</label><div class="row" id="days"></div><label>Время</label><div class="row" id="slots"></div>'+next('Запросить запись'),()=>submitLead('Студия «Центр» · '+kind+'<br>'+get('level').value+' · '+days[day]+' · '+slot,'',()=>'', 'Запросить пробное занятие'));
 function refresh(){
  const schedule=kind==='Йога'?['11:00','15:00','19:00']:kind==='Пилатес'?['09:30','14:00','20:00']:['08:30','12:00','18:30'];
  if(day%2===0)schedule.shift();
  if(!schedule.includes(slot))slot=schedule.at(-1);
  picker('slots',schedule,slot,v=>slot=v)
 }
 picker('kind',['Йога','Пилатес','Стретчинг'],kind,v=>{kind=v;refresh()});
 picker('days',days,days[day],v=>{day=days.indexOf(v);refresh()});refresh()
}
[cleaning,storePromo,salon,property,travel,quiz,delivery,fitness][index]();
