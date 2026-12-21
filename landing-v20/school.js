if(start===62)location.replace("holiday/index.html");
else if(schoolIds.includes(start)){
 document.body.classList.add('salon','school');
 const actions={82:()=>spin29(true),83:()=>spa29(null,true),84:question31,55:()=>resource31(false),56:course31,57:english31,58:trial31,59:()=>resource31(true),60:smart31,61:()=>rating23(false,true)};
 actions[start]()
}
function trial31(back){book29(back,undefined,true)}
function question31(back,kind='Вопрос о курсе',last=''){
 const pay=kind==='Рассрочка';
 if(back)collection21[84].schoolImage=image21(60);
 page(84,pay?'Узнать о рассрочке':'Остались вопросы?',(pay?'':'<p>Спросите о занятиях, оплате или помощи преподавателя.</p>')+
 '<form>'+select('Направление','course',['Дизайн','Программирование','Маркетинг','Пока выбираю'])+(pay?'':text('Ваш вопрос','question','Например, можно ли учиться вечером?').replace('<textarea','<textarea required'))+button('Продолжить')+'</form>',{back});
 const form=q28('form');
 if(last){form.elements.course.value=last.course;if(!pay)form.elements.question.value=last.question}
 form.onsubmit=e=>{
  e.preventDefault();
  const data=Object.fromEntries(new FormData(form));
  if(!pay&&!data.question.trim()){form.elements.question.focus();return}
  dealerLead(84,[kind,data.course,data.question].filter(Boolean),()=>question31(back,kind,data),pay?'Узнать о рассрочке':'Отправить вопрос')
 }
}
function resource31(webinar,back){
 const id=webinar?59:55;
 const intro=webinar?'<b>'+eventLabel31+'</b><p>Бесплатный мастер-класс Анны Орловой. Разберём свет, позу и композицию портрета.</p><div class="webClock" role="timer"></div>':'<p>От референсов до публикации сайта. Заберите список полезных сервисов и задание для практики.</p>';
 const consent='<label class="check consent28"><input id="consent28" type="checkbox" required><span>Согласен на обработку персональных данных</span></label>';
 page(id,webinar?'Как снимать портреты':'25 инструментов дизайнера',intro+'<form>'+input('Имя','client','','placeholder="Анна" maxlength="60"')+input('Электронная почта','email','','type="email" placeholder="anna@example.com" maxlength="100"')+consent+button(webinar?'Зарегистрироваться':'Получить гайд')+'</form>',{back});
 if(!webinar)q28('aside').insertAdjacentHTML('beforeend',guide31);
 if(webinar){
  q28('aside').insertAdjacentHTML('beforeend','<div class="speaker31"><img src="school/4.jpg" alt=""><span>Спикер<b>Анна Орлова</b><small>Портретный фотограф · Демо</small></span></div>');
  const clock=q28('.webClock');
  function tick(){
   if(!clock.isConnected){clearInterval(interval);return}
   const sec=Math.max(0,Math.floor((eventDay31-Date.now())/1000));
   clock.textContent='До начала · '+Math.floor(sec/86400)+' д. '+[Math.floor(sec/3600)%24,Math.floor(sec/60)%60,sec%60].map(n=>String(n).padStart(2,'0')).join(' : ');
   if(!sec){clock.textContent='Регистрация завершена';q28('form').hidden=true}
  }
  const interval=setInterval(tick,1000);tick()
 }
 const form=q28('form');
 form.onsubmit=e=>{
  e.preventDefault();const {client,email}=Object.fromEntries(new FormData(form));
  if(!client.trim()){form.elements.client.focus();return}
  page(id,webinar?'Пример регистрации':'Гайд готов','<div class="summary"></div>'+(webinar?'':'<a class="download" href="data:text/plain;charset=utf-8;base64,Rk9STUEgICAvICAgMjUg0LjQvdGB0YLRgNGD0LzQtdC90YLQvtCyINC90LDRh9C40L3QsNGO0YnQtdCz0L4g0LTQuNC30LDQudC90LXRgNCwCgrQmNGB0YHQu9C10LTQvtCy0LDQvdC40LUg0Lgg0LjQtNC10LgKMDEuIFBpbnRlcmVzdCDigJQg0YHQvtCx0LXRgNC40YLQtSDQtNC+0YHQutGDINGBINC/0YDQuNC80LXRgNCw0LzQuCDQutC+0LzQv9C+0LfQuNGG0LjQuC4KMDIuIEJlaGFuY2Ug4oCUINGA0LDQt9Cx0LXRgNC40YLQtSwg0LrQsNC6INCw0LLRgtC+0YDRiyDQv9C+0LrQsNC30YvQstCw0Y7RgiDQv9GA0L7RhtC10YHRgSDRgNCw0LHQvtGC0YsuCjAzLiBNb2JiaW4g4oCUINGB0YDQsNCy0L3QuNGC0LUg0L7QtNC40L0g0Lgg0YLQvtGCINC20LUg0YHRhtC10L3QsNGA0LjQuSDQsiDRgNCw0LfQvdGL0YUg0L/RgNC40LvQvtC20LXQvdC40Y/RhS4KMDQuIEZpZ0phbSDigJQg0L3QsNGA0LjRgdGD0LnRgtC1INC/0YPRgtGMINC/0L7Qu9GM0LfQvtCy0LDRgtC10LvRjyDQtNC+INC30LDRj9Cy0LrQuC4KMDUuIE5vdGlvbiDigJQg0YHQvtCx0LXRgNC40YLQtSDRgtGA0LXQsdC+0LLQsNC90LjRjywg0YLQtdC60YHRgtGLINC4INGB0YHRi9C70LrQuCDQsiDQvtC00L3QvtC8INC80LXRgdGC0LUuCgrQptCy0LXRgiDQuCDRgtC40L/QvtCz0YDQsNGE0LjQutCwCjA2LiBDb29sb3JzIOKAlCDQv9C+0LTQsdC10YDQuNGC0LUg0L/QsNC70LjRgtGA0YMg0LjQtyDRgtGA0ZHRhSDQvtGB0L3QvtCy0L3Ri9GFINGG0LLQtdGC0L7Qsi4KMDcuIEFkb2JlIENvbG9yIOKAlCDQv9GA0L7QstC10YDRjNGC0LUg0YHQvtGH0LXRgtCw0L3QuNGPINCw0LrRhtC10L3RgtC90YvRhSDQvtGC0YLQtdC90LrQvtCyLgowOC4gV2ViQUlNIENvbnRyYXN0IENoZWNrZXIg4oCUINC+0YbQtdC90LjRgtC1INC60L7QvdGC0YDQsNGB0YIg0YLQtdC60YHRgtCwINC4INGE0L7QvdCwLgowOS4gR29vZ2xlIEZvbnRzIOKAlCDQvdCw0LnQtNC40YLQtSDRiNGA0LjRhNGC0Ysg0YEg0LrQuNGA0LjQu9C70LjRhtC10LkuCjEwLiBUeXBld29sZiDigJQg0L/QvtGB0LzQvtGC0YDQuNGC0LUg0L/RgNC40LzQtdGA0Ysg0YHQvtGH0LXRgtCw0L3QuNGPINGI0YDQuNGE0YLQvtCyLgoK0JzQsNC60LXRgtGLINC4INCz0YDQsNGE0LjQutCwCjExLiBGaWdtYSDigJQg0YHQvtCx0LXRgNC40YLQtSDQvNCw0LrQtdGCINC40Lcg0L/QvtCy0YLQvtGA0L3QviDQuNGB0L/QvtC70YzQt9GD0LXQvNGL0YUg0LrQvtC80L/QvtC90LXQvdGC0L7Qsi4KMTIuIFBlbnBvdCDigJQg0L/QvtC/0YDQvtCx0YPQudGC0LUg0YHQvtCx0YDQsNGC0Ywg0LDQtNCw0L/RgtC40LLQvdGD0Y4g0YHQtdGC0LrRgy4KMTMuIElua3NjYXBlIOKAlCDQvdCw0YDQuNGB0YPQudGC0LUg0LLQtdC60YLQvtGA0L3Rg9GOINC40LvQu9GO0YHRgtGA0LDRhtC40Y4uCjE0LiBLcml0YSDigJQg0YHQtNC10LvQsNC50YLQtSDRjdGB0LrQuNC30Ysg0LrQuNGB0YLRjNGOLgoxNS4gUGhvdG9wZWEg4oCUINC/0L7QtNCz0L7RgtC+0LLRjNGC0LUg0YTQvtGC0L7Qs9GA0LDRhNC40Lgg0LTQu9GPINC+0LHQu9C+0LbQutC4LgoK0JjQt9C+0LHRgNCw0LbQtdC90LjRjyDQuCDQuNC60L7QvdC60LgKMTYuIFVuc3BsYXNoIOKAlCDQv9C+0LTQsdC10YDQuNGC0LUg0YTQvtGC0L7Qs9GA0LDRhNC40Lgg0LIg0LXQtNC40L3QvtC8INGB0YLQuNC70LUuCjE3LiBQZXhlbHMg4oCUINC90LDQudC00LjRgtC1INC60L7RgNC+0YLQutC40LUg0LLQuNC00LXQviDQtNC70Y8g0YTQvtC90LAuCjE4LiBMdWNpZGUg4oCUINGB0L7QsdC10YDQuNGC0LUg0L3QsNCx0L7RgCDQuNC60L7QvdC+0Log0YEg0L7QtNC40L3QsNC60L7QstC+0Lkg0YLQvtC70YnQuNC90L7QuSDQu9C40L3QuNC5LgoxOS4gTWF0ZXJpYWwgU3ltYm9scyDigJQg0L/RgNC+0LLQtdGA0YzRgtC1INGH0LjRgtCw0LXQvNC+0YHRgtGMINC/0LjQutGC0L7Qs9GA0LDQvNC8INCyINGA0LDQt9C90YvRhSDRgNCw0LfQvNC10YDQsNGFLgoyMC4gU3F1b29zaCDigJQg0YHRgNCw0LLQvdC40YLQtSDQutCw0YfQtdGB0YLQstC+INC4INCy0LXRgSDQuNC30L7QsdGA0LDQttC10L3QuNC5INC/0LXRgNC10LQg0Y3QutGB0L/QvtGA0YLQvtC8LgoK0JTQstC40LbQtdC90LjQtSDQuCDQv9GD0LHQu9C40LrQsNGG0LjRjwoyMS4gUml2ZSDigJQg0L/QvtC/0YDQvtCx0YPQudGC0LUg0LDQvdC40LzQuNGA0L7QstCw0YLRjCDRgNC10LDQutGG0LjRjiDQutC90L7Qv9C60Lgg0L3QsCDQvdCw0LbQsNGC0LjQtS4KMjIuIExvdHRpZUZpbGVzIOKAlCDQv9C+0LTQs9C+0YLQvtCy0YzRgtC1INC90LXQsdC+0LvRjNGI0YPRjiDQsNC90LjQvNCw0YbQuNGOINC00LvRjyDQuNC90YLQtdGA0YTQtdC50YHQsC4KMjMuIEZyYW1lciDigJQg0L7Qv9GD0LHQu9C40LrRg9C50YLQtSDQv9GA0L7RgtC+0YLQuNC/INGB0YLRgNCw0L3QuNGG0YsuCjI0LiBDaHJvbWUgRGV2VG9vbHMg4oCUINC/0YDQvtCy0LXRgNGM0YLQtSDQvNCw0LrQtdGCINC90LAg0YDQsNC30L3Ri9GFINGI0LjRgNC40L3QsNGFINGN0LrRgNCw0L3QsC4KMjUuIExpZ2h0aG91c2Ug4oCUINC90LDQudC00LjRgtC1INCy0L7Qt9C80L7QttC90L7RgdGC0Lgg0YPRgdC60L7RgNC40YLRjCDQt9Cw0LPRgNGD0LfQutGDLgoK0J/RgNCw0LrRgtC40LrQsArQktGL0LHQtdGA0LjRgtC1INC+0LTQuNC9INGN0LrRgNCw0L0g0YHQsNC50YLQsC4g0KHRhNC+0YDQvNGD0LvQuNGA0YPQudGC0LUg0LfQsNC00LDRh9GDINC/0L7RgdC10YLQuNGC0LXQu9GPLCDRgdC+0LHQtdGA0LjRgtC1INGC0YDQuCDRgNC10YTQtdGA0LXQvdGB0LAsCtGB0L7Qt9C00LDQudGC0LUg0LzQsNC60LXRgiDQtNC70Y8g0YLQtdC70LXRhNC+0L3QsCDQuCDQutC+0LzQv9GM0Y7RgtC10YDQsC4g0J/QvtC60LDQttC40YLQtSDQtdCz0L4g0YfQtdC70L7QstC10LrRgywg0LrQvtGC0L7RgNGL0Lkg0L3QtSDQt9C90LDQutC+0LwK0YEg0L/RgNC+0LXQutGC0L7QvCwg0Lgg0L/QvtC/0YDQvtGB0LjRgtC1INC90LDQudGC0Lgg0L3Rg9C20L3QvtC1INC00LXQudGB0YLQstC40LUg0LHQtdC3INC/0L7QtNGB0LrQsNC30L7Qui4K" download="25 инструментов дизайнера.txt">Скачать гайд ↓</a>')+'<p>Демонстрация. Письмо не отправлено.</p><button id="restart">Начать заново</button>',{compact:true});
  q28('.summary').textContent=[webinar?'Как снимать портреты · '+eventLabel31:'25 инструментов дизайнера',client,email].join('\n');
  el('restart').onclick=()=>location.reload()
 }
}
function course31(back){
 const questions=[
 ['Что вам интереснее?',['Создавать интерфейсы','Писать код','Анализировать данные'],[3,1,15]],
 ['Какой у вас опыт?',['Начинаю с нуля','Знаю основы','Уже работаю'],[10,17,19]],
 ['Сколько времени в неделю?',['До 3 часов','4–7 часов','Больше 7 часов']],
 ['Ваша цель?',['Сменить профессию','Развить навыки','Сделать свой проект']],
 ['Когда хотите начать?',['На этой неделе','Через месяц','Пока изучаю варианты']]
 ];
 const answers=[];
 function step(n){
  if(n===questions.length){
   const [field,level,pace,goal]=answers;
   const name=['UX/UI-дизайн','Веб-разработка','Аналитика данных'][field];
   collection21[56].schoolImage=eduPic(questions[0][2][field]);
   const plan=[['С нуля','Базовый курс','Продвинутый курс'][level],['в своём ритме','вечерняя группа','интенсив'][pace],['портфолио для собеседования','практикум','индивидуальный проект'][goal]].join(' · ');
   page(56,name,'<p>'+plan+'</p><p>Оставьте контакты, чтобы получить план обучения.</p>',{back:()=>step(4)});
   form29(56,[name,plan,...answers.map((answer,i)=>questions[i][1][answer])],'Получить план');return
  }
  const [title,options,images]=questions[n];
  page(56,title,'<p>Вопрос '+(n+1)+' из 5</p><progress value="'+(n+1)+'" max="5"></progress><div class="'+(images?'options29':'choice31')+'">'+options.map((t,i)=>'<button class="option" aria-pressed="'+(answers[n]===i)+'">'+(images?'<img alt="" src="'+eduPic(images[i])+'">':'')+'<span>'+t+' ↗</span></button>').join('')+'</div>',{back:n?()=>step(n-1):back});
  if(images)app.classList.add('quiz29');else q28('aside img').src=eduPic(questions[0][2][answers[0]]);
  app.querySelectorAll('.option').forEach((btn,i)=>btn.onclick=()=>{answers[n]=i;step(n+1)})
 }
 step(0)
}
function english31(){
 const test=[
 ['She ___ my sister.',['am','is','are'],1],
 ['I have two ___.',['children','childs','child'],0],
 ['We ___ to London last year.',['go','have gone','went'],2],
 ['He has lived here ___ 2020.',['since','for','during'],0],
 ['If I had time, I ___ more.',['travel','would travel','will travel'],1],
 ['By the time I arrived, the train ___.',['leaves','has left','had left'],2]
 ];
 const answers=[];
 function step(n){
  if(n===test.length){
   const score=answers.filter((v,i)=>v===test[i][2]).length;
   const level=score<3?'Начальный':score<5?'Базовый':'Средний или выше';
   page(57,score+' из 6 верно','<h2>'+level+'</h2><p>Это ориентир по грамматике. Преподаватель уточнит уровень на бесплатном уроке.</p><details><summary>Посмотреть ответы</summary>'+test.map(([sentence,options,k],i)=>'<p>'+(answers[i]===k?'✓ ':'✕ ')+sentence.replace('___','<b>'+options[k]+'</b>')+'</p>').join('')+'</details>'+button('Запросить пробный урок')+'<button id="retry">Пройти ещё раз</button>');
   el('retry').onclick=english31;
   bind28(()=>dealerLead(57,['Английский · пробный урок',level+' · '+score+'/6'],()=>step(n),'Оставить заявку'));return
  }
  const [phrase,options]=test[n];
  page(57,phrase,'<p>Выберите пропущенное слово · '+(n+1)+' из 6</p><progress max="6" value="'+(n+1)+'"></progress><div class="choice31">'+options.map((a,i)=>'<button aria-pressed="'+(i===answers[n])+'">'+a+'</button>').join('')+'</div>',{back:n?()=>step(n-1):null});
  app.querySelectorAll('.choice31 button').forEach((b,i)=>b.onclick=()=>{answers[n]=i;step(n+1)})
 }
 step(0)
}
function smart31(){
 function route(i){
  if(i===0)return course31(smart31);
  if(i===1){
   page(60,'Программа курса',select('Выберите курс','course',['UX/UI-дизайн','Веб-разработка','Аналитика данных'])+button('Продолжить'),{back:smart31});
   bind28(()=>dealerLead(60,['Запрос программы · '+q28('select').value],()=>route(1),'Запросить программу'));return
  }
  if(i===2)return trial31(smart31);
  question31(smart31,i===3?'Рассрочка':'Вопрос о курсе')
 }
 smart(false,{brand:'FORMA<small>Онлайн-школа</small>',image:image21(60),role:'Консультант онлайн-школы',menu:menu31,route})
}
