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
const mockups=[
 [2,'На сайте','Встройте расчёт на страницу с ценами.','web','<span class="win"><small>● ● ●　　　Уборка квартир</small><strong>Чистый дом.<br>Свободный вечер.</strong><span>Площадь квартиры　　 55 м²</span><i></i><b>3 850 ₽</b><em>Заказать уборку ↗</em></span>'],
 [1,'В соцсетях','Ведите из поста к подборке товаров.','tg','<span class="phoneMock"><small>9:41　　　　 ● ▰</small><b>‹　 Forma　 ·　 канал</b><span class="postBody"><span class="duo"><img src="top-soft-red.webp" alt=""><img src="top-impuls-goluboy.webp" alt=""></span><strong>Новая коллекция</strong>Найдите свой образ для тренировок.<small>♥ 128　　◉ 2,4 тыс.　10:15</small></span><em>Собрать подборку ↗</em></span>'],
 [9,'На упаковке','Предложите бонус к следующему заказу.','paper parcel10','<span class="tag">Бонус к заказу<img src="qr.png" alt=""></span>'],
 [3,'В рекламе','Откройте квиз прямо из объявления.','ad','<span class="feed"><span class="author">Мастерская свечей<small>Реклама　 ·　 сегодня</small></span><span class="creative">Создайте свою<br>первую свечу</span><em>Подобрать курс ↗</em><small>♡ 247　　 ◯ 18　　 ⤴ 35</small></span>'],
 [1,'В переписке','Отправьте подборку по ссылке в чате.','chat','<span class="phoneMock"><small>9:41　　　　 ● ▰</small><b>‹　 Анна · консультант</b><span>Поможете подобрать топ?<small>12:01 ✓✓</small></span><span>Да! Отметьте модели, а я проверю ваш размер.<small>12:02</small></span><em>Подобрать товары ↗</em><small>　Сообщение　　　　 ◉</small></span>'],
 [0,'В рассылке','Пригласите подписчиков на розыгрыш.','mail','<span class="letter"><small>‹　Входящие　　　　　 ☆</small><strong>Ваш подарок к старту</strong><span class="author">Школа свечеварения<small>Кому　 мне　⌄</small></span><span class="gift">✦</span><span>Анна, у нас для вас сюрприз. Крутите колесо и забирайте приз!</span><em>Забрать подарок ↗</em></span>'],
 [7,'На визитке','Предложите скидку на первый визит.','paper card10','<span class="tag"><b>Luna</b>−15% на маникюр<img src="qr.png" alt=""></span>'],
 [3,'На стойке','Помогите гостю выбрать мастер-класс.','paper stand10','<span class="tag">Какую свечу<br>создать?<img src="qr.png" alt=""><small>Пройти тест</small></span>'],
 [13,'В меню','Разыграйте десерт или напиток к заказу.','paper menu10','<span class="tag">✦<br>Подарок<br>к заказу<img src="qr.png" alt=""><small>Крутите колесо</small></span>']
];
const routes=document.querySelectorAll("[data-route]");
function setRoute(button){
  routes.forEach(el=>el.setAttribute('aria-pressed',el===button));
  const n=+button.dataset.route;
  channels.innerHTML=mockups.slice(n*3,n*3+3).map(([id,title,copy,style,scene])=>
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
 return routes[([...routes].findIndex(x=>x.getAttribute('aria-pressed')==='true')+delta+3)%3];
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
