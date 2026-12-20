const fields=[...document.querySelectorAll(".inputs input")];
const num=v=>v.toLocaleString("ru-RU",{maximumFractionDigits:2});
const money=v=>num(v)+" ₽";
const signed=v=>(v>0?"+":"")+money(v);
let extra=20;
function pills(id,fn){
 const buttons=document.querySelectorAll(id+" button");
 buttons.forEach(b=>b.onclick=()=>{
  buttons.forEach(el=>el.setAttribute('aria-pressed',el===b));
  fn(+b.dataset.tab);
 });
}
pills('#goals',n=>{extra=(n+1)*10;updateEconomy()});
function updateEconomy(){
 const target=$("#estimate"), detailed=$("#costs").open;
 const [visits,now,price,share,margin,fees]=fields.map(i=>i.valueAsNumber),goal=now+extra;
 if(!fields.every(i=>i.value!==""&&i.validity.valid)||goal>visits){
   target.textContent="Проверьте цифры и дополнительные настройки. Заявок с учётом цели должно быть не больше, чем посетителей. Проценты — от 0 до 100.";
   $("#assumption").textContent="";return;
 }
 $("#assumption").textContent="Доля оплаченных заказов — "+num(share)+" %. Конверсия сайта при таком сценарии меняется с "+num(now/visits*100)+" % до "+num(goal/visits*100)+" %.";
 const model=leads=>{const orders=leads*share/100;return [leads,orders,orders*price]};
 const a=model(now), b=model(goal), change=Math.round((b[2]-a[2])*100)/100;
  const rows=["Заявки","Заказы","Выручка"].map((label,i)=>{
    const f=i===2?money:num;
    return '<tr><th scope="row">'+label+'</th><td>'+f(a[i])+'</td><td>'+f(b[i])+'</td></tr>';
  }).join("");
  const diff=i=>{
    const d=Math.round((b[i]-a[i])*100)/100;
    return (d>0?"+":"")+num(d);
  };
  const net=Math.round((change*margin/100-fees)*100)/100;
  target.innerHTML=`<small>Изменение выручки за месяц</small><div class="gain">${signed(change)}</div>
  <div class="shifts"><span>Заявки <b>${diff(0)}</b></span><span>Заказы <b>${diff(1)}</b></span></div>
  <table><thead><tr><th></th><th>Сейчас</th><th>Цель</th></tr></thead><tbody>${rows}</tbody></table>
  ${detailed?'<p class="net">После переменных затрат и оплаты виджета <b>'+signed(net)+'</b></p>':''}`;
}
$(".inputs").oninput=updateEconomy;
$("#costs").ontoggle=updateEconomy;
$("#defaults").onclick=()=>{
  fields.forEach(i=>i.value=i.defaultValue);
  $("#costs").open=false;$("#goals button:nth-child(2)").click();
  updateEconomy();
};
updateEconomy();

const channels=$("#channels");
const routeSets=[
 [
  [2,'На сайте','Встройте расчёт на страницу с ценами.','web','<span class="win"><small>● ● ●　　　Уборка квартир</small><strong>Чистый дом.<br>Свободный вечер.</strong><span>Площадь квартиры　　 55 м²</span><i></i><b>3 850 ₽</b><em>Заказать уборку ↗</em></span>'],
  [3,'На странице услуги','Помогите выбрать услугу или формат.','siteQuiz','<span class="siteWin"><small>● ● ●　　　Страница услуги</small><b>Ремонт под ключ</b><span class="siteQuizCard"><small>Шаг 1 из 5</small><strong>Какой стиль вам ближе?</strong><span class="siteRooms"><img src="rooms/1600210492486-724fe5c67fb0.jpg" alt=""><img src="rooms/1600607687939-ce8a6c25118c.jpg" alt=""><img src="rooms/1600566753086-00f18fb6b3ea.jpg" alt=""><img src="rooms/1600607687920-4e2a09cf159d.jpg" alt=""></span></span></span>'],
  [16,'В карточке товара','Покажите акцию рядом с ценой.','siteCard','<span class="siteWin"><small>● ● ●　　　Карточка товара</small><span class="siteCardBody"><img src="top-soft-red.webp" alt=""><span><b>Топ «Софт»</b><small>Новая коллекция</small><strong>−20%</strong><em>Получить код ↗</em></span></span></span>']
 ],
 [
  [1,'В канале','Опубликуйте пост с кнопкой — виджет откроется прямо в Telegram.','tg','<span class="phoneMock"><small>9:41　　　　 ● ▰</small><b>‹　 Forma　 ·　 канал</b><span class="postBody"><span class="duo"><img src="top-soft-red.webp" alt=""><img src="top-impuls-goluboy.webp" alt=""></span><strong>Новая коллекция</strong>Найдите свой образ для тренировок.<small>♥ 128　　◉ 2,4 тыс.　10:15</small></span><em>Собрать подборку ↗</em></span>'],
  [2,'В боте','Добавьте кнопку с расчётом в Telegram-бот.','bot','<span class="phoneMock"><small>9:41　　　　 ● ▰</small><b>‹　 Чистый дом · бот</b><span class="botMsg">Здравствуйте! Рассчитайте стоимость уборки за минуту.<small>10:24</small></span><span class="botBtns"><em>Рассчитать уборку ↗</em><em>Задать вопрос</em></span></span>'],
  [1,'В переписке','Отправьте ссылку в чате — клиент откроет виджет в один тап.','chat','<span class="phoneMock"><small>9:41　　　　 ● ▰</small><b>‹　 Анна · консультант</b><span>Поможете подобрать топ?<small>12:01 ✓✓</small></span><span>Да! Отметьте модели, а я проверю ваш размер.<small>12:02</small></span><em>Подобрать товары ↗</em><small>　Сообщение　　　　 ◉</small></span>']
 ],
 [
  [16,'В сообществе','Опубликуйте пост с кнопкой в паблике.','vk','<span class="vkPost"><span class="vkHead"><i>F</i><span><b>Forma</b><small>сообщество · 10:15</small></span></span><span class="vkText">Новая коллекция уже здесь. Соберите образ и получите −20% на первый заказ.</span><span class="vkPhoto"><img src="top-soft-red.webp" alt=""></span><em>Получить промокод ↗</em><small class="vkStats">♥ 128　　◯ 14　　↗ 6</small></span>'],
  [17,'В историях','Добавьте стикер со ссылкой на виджет.','story','<span class="storyCard"><span class="storyBars"><i></i><i></i><i></i></span><small>Студия «Центр» · реклама</small><img src="travel/1517841905240-472988babdf9.jpg" alt=""><span class="storyText"><b>Пробная тренировка</b>Йога · 60 мин · бесплатно</span><em>Записаться ↗</em></span>'],
  [3,'В сообщениях','Отправьте квиз в диалоге с клиентом.','vkchat','<span class="phoneMock"><small>9:41　　　　 ● ▰</small><b>‹　 Forma · сообщение</b><span>Не знаете, какой курс выбрать?<small>12:01</small></span><span>Пройдите короткий тест — подберём программу.<small>12:02 ✓✓</small></span><em>Пройти квиз ↗</em></span>']
 ],
 [
  [9,'На упаковке','Предложите бонус к следующему заказу.','paper parcel10','<span class="tag">Бонус к заказу<img src="qr.png" alt=""></span>'],
  [7,'На визитке','Предложите скидку на первый визит.','paper card10','<span class="tag"><b>Luna</b>−15% на маникюр<img src="qr.png" alt=""></span>'],
  [3,'На стойке','Помогите гостю выбрать мастер-класс.','paper stand10','<span class="tag">Какую свечу<br>создать?<img src="qr.png" alt=""><small>Пройти тест</small></span>'],
  [13,'В меню','Разыграйте десерт или напиток к заказу.','paper menu10','<span class="tag">✦<br>Подарок<br>к заказу<img src="qr.png" alt=""><small>Крутите колесо</small></span>']
 ],
 [
  [3,'В рекламе','Откройте квиз прямо из объявления.','ad','<span class="feed"><span class="author">Мастерская свечей<small>Реклама　 ·　 сегодня</small></span><span class="creative">Создайте свою<br>первую свечу</span><em>Подобрать курс ↗</em><small>♡ 247　　 ◯ 18　　 ⤴ 35</small></span>'],
  [0,'В рассылке','Пригласите подписчиков на розыгрыш.','mail','<span class="letter"><small>‹　Входящие　　　　　 ☆</small><strong>Ваш подарок к старту</strong><span class="author">Школа свечеварения<small>Кому　 мне　⌄</small></span><span class="gift">✦</span><span>Анна, у нас для вас сюрприз. Крутите колесо и забирайте приз!</span><em>Забрать подарок ↗</em></span>'],
  [16,'В сообщении','Отправьте короткую ссылку в SMS или мессенджере.','sms','<span class="phoneMock"><small>9:41　　　　 ● ▰</small><b>‹　 Сообщения</b><span>Скидка −20% на первый заказ. Получите промокод по ссылке:<small>olly.ru/promo</small></span><em>Открыть форму ↗</em></span>']
 ]
];
const routes=document.querySelectorAll("[data-route]");
function setRoute(button){
  routes.forEach(el=>el.setAttribute('aria-pressed',el===button));
  const list=routeSets[+button.dataset.route];
  channels.dataset.count=list.length;
  channels.innerHTML=list.map(([id,title,copy,style,scene])=>
   '<div><button class="scene '+style+'" data-demo="'+id+'" aria-label="'+title+' — открыть демо">'+scene+'</button><h3>'+title+'</h3><p>'+copy+'</p></div>').join("");
}
setRoute(routes[0]);
let running=!matchMedia('(prefers-reduced-motion: reduce)').matches,elapsed=0;
const places=$("#places"), pause=$("#pause");
function control(){
 pause.textContent=running?"Пауза Ⅱ":"Продолжить ▷";
 pause.setAttribute("aria-label",running?"Остановить карусель":"Включить карусель");
}
control();
pause.onclick=()=>{running=!running;elapsed=0;control()};
function manual(button){setRoute(button);running=false;elapsed=0;control()}
routes.forEach(button=>button.onclick=()=>manual(button));
function next(delta){
 const all=[...routes],count=all.length;
 return all[(all.findIndex(x=>x.getAttribute('aria-pressed')==='true')+delta+count)%count];
}
let startX;
channels.addEventListener("touchstart",e=>startX=e.touches[0].clientX,{passive:true});
channels.addEventListener("touchend",e=>{const dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>55)manual(next(dx<0?1:-1))},{passive:true});
setInterval(()=>{
 const bounds=places.getBoundingClientRect();
 if(running&&!document.hidden&&!modal.open&&bounds.top<innerHeight&&bounds.bottom>0&&!channels.matches(':hover')&&!channels.contains(document.activeElement)){
 if(++elapsed>=80){elapsed=0;setRoute(next(1))}
 }
 places.style.setProperty("--progress",elapsed*1.25+"%");
},100);
