const fitnessReviews=['Алина\nНа первом занятии Анна показала, как пользоваться блоками для йоги. Было комфортно даже без опыта.','Егор\nХожу в зал до работы. В семь утра свободны и стойки, и дорожки.','Ольга\nЗаписалась в лист ожидания на сайкл, к вечеру появилось место.'];
if(fitnessIds.includes(start)){
 document.body.classList.add('fitness');
 const coaches=['Анна Белова','Михаил Орлов'];
 const activities=[
  ['Йога',0,60,4],['Силовая',1,50,1],['Сайкл',1,45,2],['Стретчинг',0,45,0]
 ];
 const timetable=dates.map((day,d)=>['09:00','12:00','19:00','20:00'].map((time,i)=>{
  const a=(i+d)%4,[name,trainer,duration,pic]=activities[a];
  const count=i===2?0:1+(i+d)%5;
  return {a,day,time,name,trainer,duration,pic,count,label:day+' · '+time+' · '+name}
 }));
 const picture=(id,n)=>collection21[id].fitnessImage=fitPic(n);
 function lead(id,lines,back,cta='Отправить заявку'){
  page(id,'Ваши контакты','<div class="summary"></div>',{back,compact:true});
  q28('.summary').textContent=lines.join('\n');
  form29(id,lines,cta)
 }
 function pick(name,values,index,change){
  const field=q28('[name='+name+']');field.selectedIndex=index;
  field.onchange=()=>change(field.selectedIndex);
 }
 function booking(id,slot,back,extra=[]){
  picture(id,slot.pic);
  const title=!slot.count?'Лист ожидания':id===72?'Пробная тренировка · 0 ₽':'Запись на занятие';
  lead(id,[title,slot.label,coaches[slot.trainer]+' · '+slot.duration+' мин',...extra],back,slot.count?'Запросить запись':'Встать в лист ожидания')
 }
 function trial(back,a=0,index=0){
  picture(72,0);
  page(72,'Первая тренировка', '<p>Попробуйте одно групповое занятие бесплатно.</p>'+select('Направление','activity',activities.map(v=>v[0]))+'<div id="times"></div><div class="summary"></div>'+button('Выбрать занятие'),{back});
  pick('activity',activities,a,i=>trial(back,i));
  const options=timetable.flat().filter(x=>x.a===a&&x.count);
  el('times').innerHTML=select('Свободное время','session',options.map(x=>x.day+' · '+x.time));
  function refresh(i){
   index=i;const s=options[i];q28('aside img').src=fitPic(s.trainer);
   q28('.summary').textContent=coaches[s.trainer]+' · '+s.duration+' минут'
  }
  pick('session',options,index,refresh);refresh(index);
  bind28(()=>booking(72,options[index],()=>trial(back,a,index)))
 }
 function cost(back,state={term:2,access:1,personal:0}){
  const terms=[1,3,6,12],access=['До 16:00','Весь день'];
  page(73,'Стоимость абонемента',segmented('term','Срок в месяцах',terms,state.term)+segmented('access','Доступ в клуб',access,state.access)+range('personal','С тренером в месяц',0,8,state.personal,1)+'<div class="bill"></div>'+button('Выбрать абонемент'),{back});
  let lines;
  function refresh(){
   const n=terms[state.term],price=[5500,5000,4500,3900][state.term]-(state.access?0:900);
   state.personal=+el('personal').value;el('personalVal').textContent=state.personal;
   const sum=price+state.personal*2000;
   lines=[n+' мес. · '+access[state.access]+' · '+money(price)+'/мес.','Персональных занятий в месяц · '+state.personal,money(sum)+' в месяц · всего '+money(sum*n)];
   q28('.bill').innerHTML=(state.personal?'<small>Карта '+money(price)+' + '+state.personal+' × 2 000 ₽ за занятия</small>':'<small>Без персональных занятий</small>')+'<b>'+money(sum)+' в месяц</b>За весь срок · '+money(sum*n)
  }
  for(const key of ['term','access'])choice28(key,i=>{state[key]=i;refresh()});
  app.oninput=refresh;refresh();bind28(()=>lead(73,lines,()=>cost(back,state),'Запросить абонемент'))
 }
 function quiz(){
  const questions=[
   ['Что хотите развить?',['Выносливость','Силу','Гибкость'],[2,1,4]],
   ['Как давно тренируетесь?',['Только начинаю','Возвращаюсь после перерыва','Тренируюсь регулярно'],[0,3,1]],
   ['Какой темп вам ближе?',['Спокойный','Активный'],[4,2]]
  ],answers=[];
  function step(n){
   if(n===questions.length){
    const a=answers[0]===2?(answers[2]?3:0):answers[0]===1?1:2;
    const slot=timetable.flat().find(x=>x.a===a&&x.count);
    picture(74,slot.pic);
    const reason=['Работа с дыханием и плавные переходы между позами.','Упражнения с отягощениями с акцентом на технику.','Интервалы на велотренажёре под музыку.','Динамическая растяжка и упражнения на подвижность.'][a];
    const preferences=answers.map((answer,i)=>questions[i][1][answer]);
    page(74,slot.name,'<p>'+reason+' '+(answers[2]?'Предпочтение — активный темп. ':'Предпочтение — спокойный темп. ')+(answers[1]===2?'Тренер предложит усложнения.':'Тренер покажет базовые варианты.')+'</p><div class="summary">Ближайшее занятие<br>'+slot.label+'</div>'+button('Хочу на занятие'),{back:()=>step(n-1)});
    bind28(()=>booking(74,slot,()=>step(n),preferences));return
   }
   const [title,options,photos]=questions[n];picture(74,photos[0]);
   page(74,title,'<p>Вопрос '+(n+1)+' из 3</p>'+options.map((label,i)=>'<button class="fitOption"><img src="'+fitPic(photos[i])+'" alt="">'+label+'<span>↗</span></button>').join(''),{back:n?()=>step(n-1):null});
   app.querySelectorAll('.fitOption').forEach((btn,i)=>btn.onclick=()=>{answers[n]=i;step(n+1)})
  }step(0)
 }
 function schedule(back,d=0){
  picture(75,timetable[d][0].pic);
  page(75,'Расписание',select('День','day',dates)+'<div class="slotsFit">'+timetable[d].map(x=>'<button><b>'+x.time+'</b><span>'+x.name+'<small>'+x.duration+' мин · '+coaches[x.trainer].split(' ')[0]+'</small></span><em>'+(x.count?'Мест · '+x.count:'Ждать место')+'</em></button>').join('')+'</div>',{back});
  pick('day',dates,d,i=>schedule(back,i));
  app.querySelectorAll('.slotsFit button').forEach((b,i)=>b.onclick=()=>booking(75,timetable[d][i],()=>schedule(back,d)))
 }
 function trainer(back,i=1,d=0,t=0){
  picture(76,i);
  const times=i?['10:00','16:00','18:00']:['11:00','14:00','17:00'];
  const labels=['Йога и растяжка','Сила и техника'];
  page(76,'Ваш тренер',segmented('coach','Направление',labels,i)+'<div class="coachFit"><b>'+coaches[i]+'</b><p>'+(i?'Поставит технику базовых упражнений и составит план для зала.':'Поможет освоить асаны и подобрать упражнения для гибкости.')+'</p></div>'+select('Дата','day',dates)+segmented('time','Время',times,t)+button('Занятие за 2 000 ₽'),{back});
  choice28('coach',j=>trainer(back,j,d,t));pick('day',dates,d,j=>d=j);choice28('time',j=>t=j);
  bind28(()=>lead(76,[coaches[i]+' · '+labels[i],dates[d]+' · '+times[t],'Персональное занятие · 60 мин · 2 000 ₽'],()=>trainer(back,i,d,t),'Запросить запись'))
 }
 function guest(d=0,t=0){
  const times=['10:00','15:00','18:30'];
  page(77,'Один день в клубе','<p>Осмотрите клуб с администратором и бесплатно попробуйте тренажёрный зал до закрытия в 22:00.</p>'+select('Дата визита','day',dates)+segmented('time','Начало экскурсии',times,t)+button('Оформить гостевой визит'));
  pick('day',dates,d,j=>d=j);choice28('time',j=>t=j);
  bind28(()=>lead(77,['Гостевой визит · 0 ₽',dates[d]+' · '+times[t],'Экскурсия и тренажёрный зал'],()=>guest(d,t),'Запросить визит'))
 }
 function promo(){
  document.body.classList.add('salon');
  app.className='spa30';app.dataset.style='b';
  app.innerHTML='<div class="ritual"><div class="scene"><img src="'+image21(78)+'" alt=""><div class="wordmark">ТЕМП</div></div><div class="deadline" role="timer"><span>До конца акции</span><div class="digits">'+['ч','мин','сек'].map(u=>'<div><b>00</b><small>'+u+'</small></div>').join('')+'</div></div><section><h1>Месяц в подарок</h1><p>Оставьте заявку до полуночи. Получите 13 месяцев доступа на весь день по цене 12 — за 46 800 ₽.</p>'+demo+'</section></div>';
  form29(78,['Карта на весь день · 12 + 1 месяц · 46 800 ₽'],'Получить предложение',()=>!!promoTime28());
  const timer=q28('.deadline'),digits=timer.querySelectorAll('b');
  function tick(){
   if(!timer.isConnected)return clearInterval(interval);
   const v=promoTime28();if(!v){timer.textContent='Акция завершена';q28('form').hidden=true;clearInterval(interval);return}
   v.split(' : ').forEach((n,i)=>digits[i].textContent=n)
  }
  const interval=setInterval(tick,1000);tick()
 }
 function waitlist(i=0){
  const full=timetable.flat().filter(x=>!x.count),s=full[i];
  picture(79,s.pic);
  page(79,'Лист ожидания','<p>Мест пока нет. Если кто-то отменит запись, администратор предложит вам место.</p>'+select('Занятие','session',full.map(x=>x.label)));
  pick('session',full,i,j=>{
   const fields=[...app.querySelectorAll('form input')].map(e=>e.value);
   waitlist(j);app.querySelectorAll('form input').forEach((e,n)=>e.value=fields[n])
  });
  form29(79,['Лист ожидания',s.label,coaches[s.trainer]],'Ждать место')
 }
 function menu(){
  smart(false,{role:'Администратор клуба',brand:'ТЕМП<small>Фитнес-клуб</small>',image:fitPic(3),menu:[['date','Пробная тренировка'],['stock','Расписание'],['calc','Цена абонемента'],['doc','Выбрать тренера'],['chat','Задать вопрос']],route:i=>{
   if(i<4)return [trial,schedule,cost,trainer][i](menu);
   page(80,'Вопрос клубу',text('Сообщение','question','Есть ли парковка?'),{back:menu});
   const field=q28('textarea'),lines=['Вопрос администратору'];field.required=true;
   form29(80,lines,'Задать вопрос',()=>{if(!field.value.trim()){field.value='';field.reportValidity();return false}lines.push(field.value.trim());return true})
  }})
  app.querySelectorAll('.profile img,#bubble img').forEach(img=>img.src=fitPic(0))
 }
 ;({72:trial,73:cost,74:quiz,75:schedule,76:trainer,77:guest,78:promo,79:waitlist,80:menu,81:()=>rating23(false,false,false,true)})[start]()
}
