if(salonIds.includes(start)){
 document.body.classList.add('salon');
 const actions={42:book29,43:hot29,44:spa29,45:calc29,46:color29,47:quiz29,48:spin29,49:swipe29,50:menu29,51:()=>rating23(true)};
 actions[start]()
}
function form29(id,lines,label='Оставить заявку',guard){
 const f=document.createElement('form');
 f.innerHTML=input('Имя','client','','placeholder="Анна" maxlength="50"')+input('Телефон','phone','','type="tel" placeholder="+7 (___) ___-__-__" maxlength="24"')+'<label class="check consent28"><input id="consent28" type="checkbox" required><span>Согласен на обработку персональных данных</span></label>'+button(label);
 q28('section>small').before(f);
 bindLead28(id,lines,guard)
}
function book29(back,s={service:0,master:0,day:0,time:1},school=false){
 const services=school?['Scratch · 7–9 лет','Python · 10–14 лет','Создание игр · 10–14 лет']:['Стрижка и укладка','Стрижка','Укладка'],masters=school?['Мария','Иван','Любой']:['Алина','Мария','Любой мастер'],times=['10:00','14:00','18:00'];
 const days=Array.from({length:14},(_,i)=>{
  const d=new Date();d.setDate(d.getDate()+1+i);
  return [d.toLocaleDateString('ru-RU',{weekday:'short'}),d.getDate(),d.toLocaleDateString('ru-RU',{day:'numeric',month:'long'})]
 });
 const calendar=days.map(([day,n,date],i)=>`<button aria-label="${date}" aria-pressed="${s.day===i}">${day}<b>${n}</b></button>`).join('');
 page(school?58:42,school?'Бесплатный урок':'Запись в салон',select(school?'Программирование для детей':'Услуга','service',services)+segmented('master',school?'Преподаватель':'Мастер',masters,s.master)+'<div><label id="date28"></label><div id="calendar">'+calendar+'</div></div>'+segmented('time',school?'Время по Москве':'Желаемое время',times,s.time)+button('Продолжить'),{back});
 const picker=q28('select');picker.selectedIndex=s.service;picker.onchange=()=>s.service=picker.selectedIndex;
 function date(i){s.day=i;el('date28').textContent='Желаемая дата · '+days[i][2]}
 date(s.day);choice28('calendar',date);choice28('time',i=>s.time=i);choice28('master',i=>s.master=i);
 bind28(()=>dealerLead(school?58:42,[(school?'Пробный урок · ':'')+services[s.service],masters[s.master]+' · '+days[s.day][2]+' в '+times[s.time]+(school?' МСК':''),'Время подтвердит администратор'],()=>book29(back,s,school),'Запросить запись'))
}
function hot29(back){
 const {date,list}=slots29();
 const lines=['Маникюр с покрытием · 2 800 ₽','Мастер Елена'];
 page(43,'Горящие окошки','<p>Маникюр с покрытием · мастер Елена</p>'+segmented('time',date+' · выберите время',list,0),{back,hero:'<div>Скидка 20%<b>2 800 ₽ <s>3 500 ₽</s></b></div>'});
 const choose=i=>lines[2]=date+' в '+list[i]+' · требуется подтверждение';
 choose(0);choice28('time',choose);
 function valid(){
  const next=slots29();
  if(next.date===date&&next.list[0]===list[0])return true;
  const saved=[...app.querySelectorAll('input')].map(e=>e.value);
  hot29(back);
  app.querySelectorAll('input').forEach((e,i)=>e.value=saved[i]);
  q28('p').textContent='Время обновилось. Проверьте выбранное окно.';
  return false
 }
 form29(43,lines,'Запросить запись',valid);
 const field=el('time');
 const timer=setInterval(()=>{if(!field.isConnected||!valid())clearInterval(timer)},1000)
}
function spa29(back,school=false){
 app.className=school?'spa30 black31':'spa30';
 app.dataset.style='b';
 app.innerHTML=`<div class="ritual">
 <div class="scene"><img src="${school?image21(83):beauty(7)}" alt=""><div class="wordmark">${school?'ЧЁРНАЯ ПЯТНИЦА':'MUSE <span>SPA</span>'}</div></div>
 <div class="deadline" role="timer"><span>До конца акции</span><div class="digits">${['ч','мин','сек'].map(unit=>'<div><b>00</b><small>'+unit+'</small></div>').join('')}</div></div>
 <section>${back?'<button class="back">← Назад</button>':''}<div class="headline">${school?'<h1>−50%</h1><h2>на курсы программирования</h2>':'<h1>−20%</h1><h2>на первый визит в SPA</h2>'}</div>
 <p>${school?'Оставьте контакты до полуночи, чтобы закрепить скидку на обучение.':'Оставьте заявку до полуночи. Администратор позвонит и подберёт удобное время.'}</p>${demo}</section></div>`;
 if(back)q28('.back').onclick=back;
 form29(school?83:44,[school?'Чёрная пятница · скидка 50% на курсы программирования':'Первый SPA-ритуал · скидка 20%'],school?'Закрепить скидку':'Получить скидку',()=>!!promoTime28());
 const timer=q28('.deadline'),digits=timer.querySelectorAll('b');
 function refresh(){
  if(!timer.isConnected)return clearInterval(interval);
  const remaining=promoTime28();
  if(!remaining){
   timer.textContent='Акция завершена';q28('form').hidden=true;clearInterval(interval);return
  }
  remaining.split(' : ').forEach((value,i)=>digits[i].textContent=value)
 }
 const interval=setInterval(refresh,1000);refresh()
}
function calc29(){
 const extras=[['Снятие покрытия',400],['Гель-лак',1200],['Дизайн',500]];
 page(45,'Стоимость маникюра','<div class="totals">Маникюр · 1 500 ₽</div>'+extras.map(([name,v])=>'<label class="check">'+name+' · '+money(v)+'<input type="checkbox" checked></label>').join('')+'<h2 id="total29"></h2>'+button('Записаться'),{hero:'<div>Итого<b id="price"></b></div>'});
 function update(){
  const services=extras.filter((_,i)=>app.querySelectorAll('input')[i].checked);
  const total=money(services.reduce((a,b)=>a+b[1],1500));
  el('price').textContent=total;el('total29').textContent='Итого '+total;
  bind28(()=>dealerLead(45,['Маникюр',...services.map(x=>x[0]),total],()=>{calc29();app.querySelectorAll('input').forEach((x,i)=>x.checked=services.includes(extras[i]));app.oninput()},'Запросить запись'))
 }
 app.oninput=update;update()
}
function color29(back,state={photos:[],length:1,note:''}){
 const labels=['Ваши волосы сейчас','Желаемый результат'],lengths=['До плеч','До лопаток','Ниже лопаток'];
 page(46,'Оценка окрашивания','<p>Мастер сравнит фотографии и уточнит стоимость до визита.</p><div class="pair">'+labels.map(t=>'<label class="upload">'+ico21('photo')+t+'<input type="file" accept="image/jpeg,image/png,image/webp"></label>').join('')+'</div><button class="back" id="sample">Использовать примеры</button><div id="error" role="alert"></div>'+segmented('length','Длина волос',lengths,state.length)+text('Комментарий','note','Например, хочу сохранить длину')+button('Продолжить'),{back});
 const urls=[];
 function clear(){urls.splice(0).forEach(url=>URL.revokeObjectURL(url))}
 const fields=[...app.querySelectorAll('.upload')];
 function paint(){
  clear();
  fields.forEach((field,i)=>{
   field.querySelector('img')?.remove();
   if(!state.photos[i])return;
   const img=new Image(),file=state.photos[i];
   img.alt=labels[i];img.src=file.sample?beauty(i?1:24):URL.createObjectURL(file);
   if(!file.sample)urls.push(img.src);
   field.prepend(img)
  });
  el('sample').hidden=state.photos.filter(Boolean).length===2
 }
 fields.forEach((field,i)=>field.querySelector('input').onchange=e=>{
  const file=e.target.files[0];if(!file)return;
  if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>10485760||!file.size){el('error').textContent='Нужны JPG, PNG или WebP до 10 МБ';return}
  state.photos[i]=file;el('error').textContent='';paint()
 });
 el('sample').onclick=()=>{labels.forEach((_,i)=>state.photos[i]??={sample:true,name:i?'Пример.jpg':'Сейчас.jpg'});el('error').textContent='';paint()};
 choice28('length',i=>state.length=i);q28('textarea').value=state.note;paint();
 if(back)q28('.back').onclick=()=>{clear();back()};
 bind28(()=>{
  if(!state.photos[0]||!state.photos[1]){el('error').textContent='Добавьте обе фотографии или используйте примеры.';return}
  state.note=q28('textarea').value;clear();
  dealerLead(46,['Окрашивание · '+lengths[state.length],...labels.map((t,i)=>t+' · '+state.photos[i].name),state.note].filter(Boolean),()=>color29(back,state),'Запросить оценку')
 })
}
function quiz29(){
 const questions=[
 ['Какие у вас волосы?',['Прямые','Волнистые','Кудрявые'],[1,24,21]],
 ['Какого эффекта хотите?',['Гладкость','Увлажнение','Объём'],[1,12,21]],
 ['Волосы окрашены?',['Да','Нет'],[24,1]],
 ['Ваш бюджет',['До 3 000 ₽','До 5 000 ₽','Без ограничений'],[5,12,28]]
 ];
 const answers=[];
 function step(n){
  if(n===4){
   const [type,goal,tint,budget]=answers;
   const price=money([2500,3900,4900][budget]);
   const treatment=['Разглаживающий уход','Глубокое увлажнение','Прикорневой объём'][goal];
   const service=[['Экспресс','Интенсив','SPA'][budget],treatment,price].join(' · ');
   collection21[47].salonImage=beauty(questions[0][2][type]);
   const details=questions[0][1][type]+' волосы · '+(tint?'без окрашивания':'окрашенные');
   page(47,treatment,'<p>'+details+'</p><div class="summary">'+['Экспресс','Интенсив','SPA'][budget]+' · '+price+'</div>',{back:()=>step(3)});
   form29(47,[service,details,questions[3][1][budget]],'Запросить запись');return
  }
  const [title,names,images]=questions[n];
  page(47,title,'<p>Вопрос '+(n+1)+' из 4</p><div class="options29">'+names.map((name,i)=>'<button class="option" aria-pressed="'+(answers[n]===i)+'"><img alt="" src="'+beauty(images[i])+'"><span>'+name+' ↗</span></button>').join('')+'</div>',{back:n?()=>step(n-1):null});
  app.classList.add('quiz29');
  app.querySelectorAll('.option').forEach((b,i)=>b.onclick=()=>{answers[n]=i;step(n+1)})
 }
 step(0)
}
function spin29(school=false){
 const id=school?82:48;
 const prizes=school?prizes31:['Скидка 15%','Уход за руками','Дизайн двух ногтей','Скидка 500 ₽','Массаж головы','Подарок от студии'];
 page(id,'Колесо подарков','<p>'+(school?'Крутите колесо и получите бонус к обучению.':'Крутите колесо и получите бонус к первому визиту.')+'</p><div class="wheel29">'+wheel29(school?labels31:rewards29)+'</div>'+button('Крутить колесо'));
 bind28(()=>{
  const i=Math.floor(Math.random()*6),dial=q28('.dial29'),delay=matchMedia('(prefers-reduced-motion: reduce)').matches?0:3100;
  q28('.primary').disabled=true;
  dial.style.transition='transform '+delay+'ms cubic-bezier(.14,.66,.15,1)';
  dial.style.transform='rotate('+(2160-i*60)+'deg)';
  setTimeout(()=>{
   page(id,'Ваш подарок','<div class="summary">'+prizes[i]+'</div><p>Оставьте контакты, чтобы получить '+(school?'подарок от школы.':'бонус к первому визиту.')+'</p>');
   form29(id,[(school?'Онлайн-школа · ':'Первый визит · ')+prizes[i]],'Получить подарок')
  },delay)
 })
}
function swipe29(){
 const designs=[['Красный с рисунком',27],['Молочный с блёстками',11],['Нюдовый градиент',10],['Глянцевый чёрный',9],['Натуральный розовый',15]];
 let at=0;const likes=[];
 function save(){
  if(!likes.length){
   page(49,'Подборка пуста','<p>Нажмите на сердце, чтобы сохранить дизайн для мастера.</p>'+button('Посмотреть ещё раз'));
   bind28(swipe29);return
  }
  const names=likes.map(i=>designs[i][0]);
  collection21[49].salonImage=beauty(designs[likes[0]][1]);
  page(49,'Ваша подборка','<div class="nails29">'+likes.map(i=>'<img alt="'+designs[i][0]+'" src="'+beauty(designs[i][1])+'">').join('')+'</div><p>Мастер оценит стоимость и предложит время записи.</p>');
  form29(49,['Дизайны маникюра',...names],'Получить расчёт')
 }
 function draw(){
  if(at===designs.length)return save();
  const [name,pic]=designs[at];
  collection21[49].salonImage=beauty(pic);
  page(49,'Выберите дизайн','<p>'+name+' · '+(at+1)+' из 5</p><p>Смахните фото вправо, чтобы сохранить дизайн.</p><div class="pair"><button id="skip">× Пропустить</button>'+button('♥ Нравится')+'</div><button id="save29" '+(likes.length?'':'disabled')+'>Моя подборка · '+likes.length+'</button>');
  const img=q28('aside img');img.draggable=false;let x=null;
  function choose(ok){if(ok)likes.push(at);at++;draw()}
  el('skip').onclick=()=>choose(false);bind28(()=>choose(true));el('save29').onclick=save;
  img.onpointerdown=e=>{img.setPointerCapture(e.pointerId);x=e.clientX};
  img.onpointermove=e=>{if(x!==null)img.style.transform='translateX('+(e.clientX-x)+'px)'};
  img.onpointercancel=()=>{img.style.transform='';x=null};
  img.onpointerup=e=>{if(x===null)return;const d=e.clientX-x;img.onpointercancel();if(Math.abs(d)>40)choose(d>0)}
 }
 draw()
}
function menu29(){
 function route(i){
  if(i<4)return [book29,hot29,color29,spa29][i](menu29);
  page(50,'Вопрос администратору','<form>'+text('Ваш вопрос','question','Какие услуги можно совместить?')+button('Продолжить')+'</form>',{back:menu29});
  const field=q28('textarea');field.required=true;
  q28('form').onsubmit=e=>{e.preventDefault();dealerLead(50,['Студия MUSE',field.value],()=>{route(4);q28('textarea').value=field.value},'Отправить вопрос')}
 }
 smart(false,{brand:'MUSE<small>Студия красоты</small>',image:image21(50),role:'Администратор студии',menu:salonMenu,route})
}
