if(dealerIds.includes(start)){
 document.body.classList.add('dealer');
 const actions={34:credit28,35:()=>detailsForm(35),36:drive28,37:offer28,38:quiz28,39:promo28,40:swipe28,41:smart28,54:promoNewYear54};
 const scene=()=>{
  const img=q28('aside img');
  if(img)img.parentNode.style.setProperty('--scene','url("'+img.src+'")')
 };
 new MutationObserver(scene).observe(app,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});
 actions[start]();scene()
}
function q28(selector){return app.querySelector(selector)}
function bind28(callback){q28('.primary').onclick=callback}
function model28(id,model){
 const image=carImg28(model);
 collection21[id].carImage=image;
 const img=q28('aside>img');
 if(img){img.src=image;img.alt=cars28[model][0]}
}
function chooseModel28(id,s,fn=()=>{}){
 const picker=q28('[name=model]');
 picker.selectedIndex=s.model;
 picker.onchange=()=>{s.model=picker.selectedIndex;model28(id,s.model);fn()};
 model28(id,s.model)
}
function models28(){return select('Модель','model',cars28.map(c=>c[0]))}
function choice28(key,fn){
 const buttons=[...el(key).children];
 buttons.forEach((b,i)=>b.onclick=()=>{
  buttons.forEach(x=>x.setAttribute('aria-pressed',x===b));fn(i)
 })
}
function dealerLead(id,lines,back,action='Оставить заявку'){
 page(id,'Как с вами связаться?','<div class="summary"></div><form>'+input('Имя','client','Анна','maxlength="50"')+input('Телефон','phone','+7 000 000-00-00','type="tel" maxlength="24"')+'<label class="check consent28"><input id="consent28" name="consent" type="checkbox" required><span>Согласен на обработку персональных данных</span></label>'+button(action)+'</form>',{back,compact:true});
 q28('.summary').textContent=lines.join('\n');
 bindLead28(id,lines)
}
function bindLead28(id,lines,guard=()=>true){
 const form=q28('form'),{client,phone}=form.elements;
 form.oninput=e=>e.target.setCustomValidity('');
 form.onsubmit=e=>{
  e.preventDefault();
  if(((id===39||id===54)&&!promoTime28())||!guard())return;
  if(!client.value.trim())client.setCustomValidity('Введите имя');
  if(!/^[+0-9 ()-]+$/.test(phone.value)||!/^\d{10,15}$/.test(phone.value.replace(/\D/g,'')))phone.setCustomValidity('Проверьте номер');
  if(!form.reportValidity())return;
  page(id,'Пример заявки в Telegram','<div class="summary"></div><p>Демонстрация. Заявка не отправлена.</p><button id="restart">Начать заново</button>',{compact:true});
  q28('.summary').textContent=[client.value.trim()+' · '+phone.value.trim(),...lines].join('\n');
  el('restart').onclick=()=>location.reload()
 }
}
function credit28(back,s={}){
 const options=[12,24,36,48,60,72,84];
 const rate=4.9;
 s={model:0,deposit:0,term:4,...s};
 const price=()=>creditModels[s.model][1];
 page(34,'Автокредит на Haval',select('Модель','model',creditModels.map(c=>c[0]))+
 '<div class="totals" id="price28"><span>Цена автомобиля</span><b id="priceVal"></b></div>'+
 range('deposit','Первый взнос',0,price()-100000,s.deposit,50000,' ₽')+
 segmented('term','Срок в месяцах',options,s.term)+
 '<div class="totals"><span>Ставка</span><b>от 4,9%</b></div>'+
 '<div class="totals" id="pay28"><span>Платёж в месяц</span><b id="monthLine"></b></div>'+
 button('Запросить условия'),{back,hero:'<div>Платёж в месяц<b id="month"></b><small>Демо · HAVAL Finance · не оферта</small></div>'});
 const picker=q28('[name=model]');
 let lines;
 function update(){
  const p=price();
  el('deposit').max=p-100000;
  if(+el('deposit').value>p-100000)el('deposit').value=Math.max(0,p-100000);
  s.deposit=+el('deposit').value;
  el('depositVal').textContent=num(s.deposit)+' ₽';
  el('priceVal').textContent=money(p);
  const months=options[s.term],amount=money(loan28(p,s.deposit,months,rate));
  el('month').textContent=amount;
  el('monthLine').textContent=amount;
  lines=['Haval '+creditModels[s.model][0]+' · '+money(p),'Первый взнос '+money(s.deposit)+' · '+months+' мес.','Ставка от 4,9% · '+amount+' в месяц']
 }
 picker.selectedIndex=s.model;
 picker.onchange=()=>{
  s.model=picker.selectedIndex;
  collection21[34].carImage=creditImg28(s.model);
  const img=q28('aside>img');
  if(img){img.src=creditImg28(s.model);img.alt='Haval '+creditModels[s.model][0]}
  update()
 };
 collection21[34].carImage=creditImg28(s.model);
 const img0=q28('aside>img');
 if(img0){img0.src=creditImg28(s.model);img0.alt='Haval '+creditModels[s.model][0]}
 choice28('term',i=>{s.term=i;update()});
 app.oninput=update;update();
 bind28(()=>dealerLead(34,lines,()=>credit28(back,s),'Запросить условия'))
}
function drive28(back,s={}){
 const times=['10:00','14:00','18:00'];
 s={model:1,day:0,time:1,...s};
 const days=Array.from({length:14},(_,i)=>{
  const d=new Date();d.setDate(d.getDate()+1+i);
  return [d.toLocaleDateString('ru-RU',{weekday:'short'}),d.getDate(),d.toLocaleDateString('ru-RU',{day:'numeric',month:'long'})]
 });
 const calendar=days.map(([day,n,date],i)=>`<button aria-label="${date}" aria-pressed="${s.day===i}">${day}<b>${n}</b></button>`).join('');
 page(36,'Запись на тест-драйв CHERY',select('Модель','model',testDriveModels.map(c=>c[0]))+'<div><label id="date28"></label><div id="calendar">'+calendar+'</div></div>'+segmented('time','Желаемое время',times,s.time)+'<p>Консультант подтвердит время визита.</p>'+button('Продолжить'),{back});
 const picker=q28('[name=model]');
 const img=q28('aside>img');
 if(img){img.src=testDrivePhoto28;img.alt='CHERY '+testDriveModels[s.model][0]}
 picker.selectedIndex=s.model;
 picker.onchange=()=>{s.model=picker.selectedIndex;if(img)img.alt='CHERY '+testDriveModels[s.model][0]};
 function date(i){s.day=i;el('date28').textContent='Желаемая дата · '+days[i][2]}
 date(s.day);choice28('calendar',date);choice28('time',i=>s.time=i);
 bind28(()=>dealerLead(36,['Тест-драйв CHERY · '+testDriveModels[s.model][0],days[s.day][2]+' в '+times[s.time]],()=>drive28(back,s),'Запросить тест-драйв'))
}
function offer28(s={}){
 s={model:0,pay:0,when:0,...s};
 const pay=['Кредит','Наличными','Trade-in','Лизинг'],when=['В ближайшие дни','В течение месяца','Просто присматриваюсь'];
 page(37,'Персональное предложение на JETOUR',
  '<p>Выберите модель и условия — менеджер подготовит цену с учётом акций и вашего способа покупки.</p>'+
  select('Модель','model',offerModels.map(m=>m[0]+' — '+m[1]))+
  segmented('pay','Способ покупки',pay,s.pay)+
  select('Когда планируете покупку?','when',when)+
  button('Получить предложение'),
  {hero:'<div>JETOUR<b id="offerHero28">'+offerModels[s.model][0]+'</b><small>Демо · предложение подготовит менеджер</small></div>'});
 const img=q28('aside>img');
 if(img){img.src=offerPhoto28;img.alt='JETOUR '+offerModels[s.model][0]}
 const picker=q28('[name=model]'); picker.selectedIndex=s.model;
 const whenP=q28('[name=when]'); whenP.selectedIndex=s.when;
 function sync(){
  s.model=picker.selectedIndex; s.when=whenP.selectedIndex;
  el('offerHero28').textContent=offerModels[s.model][0];
  if(img)img.alt='JETOUR '+offerModels[s.model][0];
  collection21[37].carImage=offerPhoto28;
 }
 picker.onchange=sync; whenP.onchange=sync;
 choice28('pay',i=>s.pay=i);
 sync();
 bind28(()=>dealerLead(37,['Персональное предложение JETOUR','Модель: '+offerModels[s.model][0]+' ('+offerModels[s.model][1]+')','Способ покупки: '+pay[s.pay],'Срок: '+when[s.when]],()=>offer28(s),'Получить предложение'))
}
function promo28(){
 const fields=input('Имя','client','','placeholder="Анна" maxlength="50" autocomplete="off"')+
  input('Телефон','phone','','type="tel" placeholder="+7 (___) ___-__-__" maxlength="24" autocomplete="off"')+
  '<label class="check consent28"><input id="consent28" name="consent" type="checkbox" required><span>Согласен на обработку персональных данных</span></label>';
 const countdown='<div class="countdown28"><span>До конца акции осталось</span><strong role="timer" data-clock28>'+promoTime28()+'</strong></div>';
 page(39,'Зимний пакет в подарок',countdown+'<p>При покупке EXEED VX из наличия — зимние шины и сигнализация в подарок. Предложение демонстрационное.</p>'+
  '<form>'+fields+button('Оставить заявку')+'</form>',
  {hero:'<div>EXEED VX<b>6 500 000 ₽</b><small>Демо · предложение ограничено по времени</small></div>'});
 const img=q28('aside img'); if(img){img.src=promoPhoto28;img.alt='EXEED VX'}
 bindLead28(39,['EXEED VX · 6 500 000 ₽','Акция · зимний пакет в подарок'])
}
function promoNewYear54(){
 const fields=input('Имя','client','','placeholder="Анна" maxlength="50" autocomplete="off"')+
  input('Телефон','phone','','type="tel" placeholder="+7 (___) ___-__-__" maxlength="24" autocomplete="off"')+
  '<label class="check consent28"><input id="consent28" name="consent" type="checkbox" required><span>Согласен на обработку персональных данных</span></label>';
 const garland='<div class="garland54" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>';
 const snow='<div class="snow54" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>';
 const countdown='<div class="countdown28 newyear54"><span>До конца новогоднего предложения</span><strong role="timer" data-clock28>'+promoTime28()+'</strong></div>';
 page(54,'Форма с таймером',garland+countdown+'<p>Новогоднее предложение: выгода на автомобили из наличия и подарок при покупке. Уточните условия у менеджера. Предложение демонстрационное.</p>'+
  '<form>'+fields+button('Забронировать выгоду')+'</form>',
  {hero:snow+'<div>Новогодняя выгода<b>до конца дня</b><small>Демо · предложение ограничено по времени</small></div>'});
 const img=q28('aside img'); if(img){img.src='cars/haval-jolion.png';img.alt='Новогоднее предложение автосалона'}
 bindLead28(54,['Новогодняя акция · автосалон','Форма с таймером','Заявка на новогоднее предложение'])
}
function quiz28(){
 const questions=[
  ['Какая модель EXEED вам ближе?',quizModels.map(m=>m.name),quizModels.map(m=>m.img)],
  ['Какой бюджет планируете?',['До 4 млн ₽','4–5,5 млн ₽','5,5–7 млн ₽','От 7 млн ₽']],
  ['Как планируете покупку?',['В кредит','Наличными','Trade-in','Лизинг']],
  ['Когда планируете покупку?',['В ближайшие дни','В течение месяца','Просто присматриваюсь']]
 ];
 const answers=[];
 function intro(){
  collection21[38].carImage=quizPhoto28;
  page(38,'Подберите EXEED за 1 минуту',
   '<p>Ответьте на 4 вопроса — менеджер подберёт модель, комплектацию и условия покупки.</p>'+
   '<ul class="quizIntro28">'+
    '<li>Подбор модели под ваш бюджет и задачи</li>'+
    '<li>Актуальные комплектации и наличие</li>'+
    '<li>Варианты покупки: кредит, Trade-in, лизинг</li>'+
   '</ul>'+
   button('Начать подбор'),
   {hero:'<div>EXEED<b>Подбор автомобиля</b><small>Демо · Ответы помогут менеджеру подготовить предложение</small></div>'});
  const img=q28('aside>img');
  if(img){img.src=quizPhoto28;img.alt='EXEED'}
  bind28(()=>step(0))
 }
 function step(n){
  const [title,options,images]=questions[n];
  const icons=n===2?['calc','stock','truck','chat']:['date','date','chat'];
  const blocks=options.map((v,i)=>`<button class="option" aria-pressed="${answers[n]===i}">${images?'<img alt="" src="'+images[i]+'">':ico21(icons[i]||'date')}<span>${v} ↗</span></button>`).join('');
  page(38,title,`<progress value="${n+1}" max="4"></progress><p>Вопрос ${n+1} из 4</p><div class="${images?'pictures':'answers28'}">${blocks}</div>`,{back:()=>n?step(n-1):intro()});
  if(images){
   app.classList.add('photoQuiz');
  }else{
   const picked=answers[0]!=null?answers[0]:1;
   const img=q28('aside>img');
   if(img){img.src=quizModels[picked].img;img.alt=quizModels[picked].name}
  }
  app.querySelectorAll('.option').forEach((btn,i)=>btn.onclick=()=>{
   answers[n]=i;
   if(images){collection21[38].carImage=quizModels[i].img}
   if(n<questions.length-1)return step(n+1);
   const model=quizModels[answers[0]||0].name;
   dealerLead(38,['Запрос на подбор EXEED','Модель: '+model,...questions.slice(1).map((q,j)=>q[0].replace('?','')+': '+q[1][answers[j+1]])],()=>step(questions.length-1),'Запросить подборку')
  })
 }
 intro()
}
function swipe28(){
 const list=swipeCars;
 let i=0;
 const liked=[];
 function save(){
  if(!liked.length){
   page(40,'Подборка пуста','<p>Нажмите на сердце, чтобы сохранить автомобиль.</p>'+button('Начать заново'));bind28(swipe28);return
  }
  collection21[40].carImage=list[liked[0]].img;
  dealerLead(40,['Подборка Geely для сравнения',...liked.map(j=>list[j].name+' · '+money(list[j].price))],()=>{i=0;liked.length=0;draw()},'Получить подборку')
 }
 function draw(){
  if(i>=list.length)return save();
  const car=list[i];
  collection21[40].carImage=car.img;
  page(40,car.name,`<p>${car.body} · ${car.year} · ${car.km?num(car.km)+' км · ':''}${car.motor}</p><h2>${money(car.price)}</h2><p>${i+1} из ${list.length} · Смахните фото вправо, чтобы сохранить модель.</p><div class="pair"><button id="skip">× Пропустить</button>${button('♥ Нравится')}</div><button id="save28" ${liked.length?'':'disabled'}>Моя подборка · ${liked.length}</button>`);
  const img=q28('aside img');
  if(img)img.src=car.img;
  function choose(ok){if(ok)liked.push(i);i++;draw()}
  el('skip').onclick=()=>choose(false);bind28(()=>choose(true));el('save28').onclick=save;
  let x=null;
  if(img){
   img.draggable=false;
   img.onpointerdown=e=>{img.setPointerCapture(e.pointerId);x=e.clientX};
   img.onpointermove=e=>{if(x!==null)img.style.transform='translateX('+(e.clientX-x)+'px)'};
   img.onpointercancel=()=>{img.style.transform='';x=null};
   img.onpointerup=e=>{if(x===null)return;const d=e.clientX-x;img.onpointercancel();if(Math.abs(d)>40)choose(d>0)}
  }
 }
 draw()
}
function smart28(){
 function route(i){
  if(i===1)return credit28(smart28);
  if(i===2)return detailsForm(35,smart28,{'Автомобиль':'Kia Sportage','Хочу обменять на':'Geely Monjaro'});
  if(i===3)return drive28(smart28,{model:0,day:0,time:1});
  if(i===0)return dealerLead(41,['Geely Monjaro · уточнить наличие'],smart28,'Уточнить наличие');
  page(41,'Вопрос о Geely Monjaro','<form>'+text('Ваш вопрос','question','Какая комплектация в наличии?')+button('Продолжить')+'</form>',{back:smart28});
  const field=q28('textarea');field.required=true;
  q28('form').onsubmit=e=>{e.preventDefault();dealerLead(41,['Geely Monjaro',field.value],()=>{route(4);q28('textarea').value=field.value},'Отправить вопрос')}
 }
 smart(false,{brand:'GEELY<small>Monjaro · от 4 409 990 ₽</small>',image:'cars/geely-monjaro.jpg',menu:dealerMenu,route})
}
