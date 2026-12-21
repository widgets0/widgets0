Object.assign(collection21,clean23);
const kinds=['Поддерживающая','Генеральная','После ремонта'];
function cleanRoute(i){
 const back=()=>smart(true);
 if(i===0)return calc23(back);
 if(i===1)return detailsForm(19,back);
 request23(27,back)
}
function calc23(back,s={size:55,kind:0,windows:true}){
 page(2,'Рассчитайте уборку',range('size','Площадь квартиры',20,150,s.size,1,' м²')+
 select('Вид уборки','kind',kinds)+
 '<label class="check">Мытьё окон<input type="checkbox" id="windows" '+(s.windows?'checked':'')+'></label><div class="totals"></div>'+button('Оставить заявку'),{back,hero:'<div>Предварительно<b id="price"></b><small>Расчёт по примерным тарифам</small></div>'});
 const kind=app.querySelector('select');
 kind.selectedIndex=s.kind;
 let summary;
 function update(){
  s.size=+el('size').value;s.kind=kind.selectedIndex;s.windows=el('windows').checked;
  el('sizeVal').textContent=s.size+' м²';
  const base=s.size*[70,120,160][s.kind],extra=s.windows?1500:0;
  const total=money(base+extra);
  el('price').textContent=total;
  app.querySelector('.totals').innerHTML='<div>Уборка<b>'+money(base)+'</b></div><div>Мытьё окон<b>'+(extra?money(extra):'Без окон')+'</b></div><div>Предварительно<b>'+total+'</b></div>';
  summary=kind.value+' · '+s.size+' м²'+(extra?' · мытьё окон':'')+'\nПредварительно — '+total
 }
 app.oninput=update;update();
 app.querySelector('.primary').onclick=()=>request23(2,()=>calc23(back,s),summary)
}
function request23(id,back,summary='',old={}){
 const promo=id===28,ask=id===27,calc=id===2;
 const title=ask?'Задайте вопрос':promo?'Скидка на первую уборку':calc?'Когда приехать?':'Заказать уборку';
 const hero=promo?'<div>Первый заказ<b>−15%</b><small>На уборку квартиры</small></div>':'';
 const fields=ask?text('Ваш вопрос','Вопрос','Например, можно ли убрать квартиру после ремонта?').replace('<textarea','<textarea required'):
 (calc?'':select('Вид уборки','Уборка',kinds))+'<div class="pair">'+select('Желаемый день','Дата',dates)+select('Время','Время',['10:00','14:00','18:00'])+'</div>';
 page(id,title,(promo?'<p>Оставьте заявку со скидкой 15%. Менеджер подтвердит время и стоимость.</p>':calc?'<div class="summary">'+summary+'</div>':ask?'':'<p>Менеджер свяжется с вами и подтвердит время выезда.</p>')+'<form>'+fields+'<label class="check consent28"><input id="consent28" type="checkbox" required><span>Согласен на обработку персональных данных</span></label>'+button('Продолжить')+'</form>',{back,hero,compact:true});
 const form=app.querySelector('form');
 if(id===29)form.elements.namedItem('Время').value='14:00';
 for(const [key,value] of Object.entries(old))form.elements.namedItem(key).value=value;
 form.onsubmit=e=>{
  e.preventDefault();
  const data=Object.fromEntries(new FormData(form));
  const result=[promo?'Первая уборка · скидка 15%':summary,...Object.entries(data).map(([k,v])=>k+' — '+v)].filter(Boolean).join('\n');
  connect(id,result,()=>request23(id,back,summary,data),ask?'Отправить вопрос':'Оставить заявку')
 }
}
function openPhoto23(src){
 const box=document.createElement('dialog');
 box.innerHTML='<img alt="Фотография для оценки"><button aria-label="Закрыть фото">×</button>';
 box.querySelector('img').src=src;box.onclick=()=>box.close();box.onclose=()=>box.remove();document.body.append(box);box.showModal()
}
function rating23(mode=false,school=false,estate=false,fitness=false){
 const salon=mode===true||mode==='salon';
 const dealer=mode==='dealer';
 const shop=mode==='shop';
 app.className='smart work12';
 app.innerHTML=`<img class="studio" src="${fitness?image21(81):estate?image21(71):school?image21(61):dealer?'cars/geely-atlas.jpg':shop?'rooms/1600210492486-724fe5c67fb0.jpg':salon?image21(51):'rooms/1600607687939-ce8a6c25118c.jpg'}"  alt="">
 <div class="brand">${fitness?'ТЕМП<small>Фитнес-клуб</small>':estate?'Парк<small>Офис продаж</small>':school?'FORMA<small>Онлайн-школа</small>':dealer?'GEELY<small>Автосалон · официальный дилер</small>':shop?'LINO<small>Магазин мебели</small>':salon?'MUSE<small>Студия красоты</small>':'Чисто<small>Уборка квартир</small>'}</div>
 <div class="reviewDock">
 <button class="badge23" aria-controls="reviews" aria-expanded="false">${ratingBadge23()}</button>
 <section id="reviews" aria-label="Отзывы клиентов" hidden>
 <div class="reviewHead"><h2>${fitness?'ТЕМП':estate?'ЖК «Парк»':school?'FORMA':dealer?'GEELY':shop?'LINO':salon?'MUSE':'Чисто'}</h2><button aria-label="Свернуть отзывы">×</button></div>
 <p>Яндекс Карты · 4,8 <i>★</i> · 128 отзывов</p>
 <div class="summary" aria-live="polite"></div>
 <div class="reviewNav"><button aria-label="Предыдущий отзыв">←</button><span></span><button aria-label="Следующий отзыв">→</button></div>
 <small>Демо · Рейтинг и отзывы вымышлены</small>
 </section></div>`;
 const badge=app.querySelector('.badge23'),panel=el('reviews');
 function toggle(open){
  panel.hidden=!open;
  badge.setAttribute('aria-expanded',String(open));
  if(!open)badge.focus({preventScroll:true})
 }
 badge.onclick=()=>toggle(panel.hidden);
 panel.querySelector('button').onclick=()=>toggle(false);
 app.onclick=e=>{if(!panel.hidden&&!e.target.closest('.reviewDock'))toggle(false)};
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!panel.hidden){e.preventDefault();toggle(false)}
 });
 const examples=fitness?fitnessReviews:estate?estateReviews:school?reviews31:dealer?['Алексей\nПриехал на тест-драйв Monjaro, всё показали и дали спокойно покататься.','Ирина\nОформили кредит быстро, условия объяснили до подписания.','Дмитрий\nАвтомобиль был в наличии, выдали в день обращения.']:shop?['Марина\nЗаказала диван, привезли в срок и аккуратно собрали.','Олег\nПомогли подобрать размер стола под комнату, всё подошло.','Елена\nКачество ткани как на фото, доставка без задержек.']:salon?['Мария\nПоказала Алине фото стрижки. Длина получилась именно такой, как я хотела.','Ольга\nВыбрала дизайн заранее. Мастер подобрала точный оттенок лака.','Дарья\nЗаписалась на укладку перед работой. Успели за сорок минут.']:['Анна\nПосле ремонта на рамах осталась краска. Всё отмыли за один выезд.','Илья\nЗаранее посчитали уборку с окнами. Сумма после уборки не изменилась.','Ольга\nОтправила фото пятна на диване и узнала цену ещё до приезда мастера.'];
 let n=0;
 function show(){app.querySelector('.summary').textContent=examples[n];app.querySelector('.reviewNav span').textContent=(n+1)+' из '+examples.length}
 app.querySelectorAll('.reviewNav button').forEach((b,i)=>b.onclick=()=>{n=(n+(i?1:2))%3;show()});show()
}
function messengers23(mode='clean'){
 const cfg={
  dealer:{img:'cars/geely-preface.jpg',brand:'GEELY<small>Автосалон · официальный дилер</small>',role:'Консультант автосалона'},
  shop:{img:'rooms/1600607687920-4e2a09cf159d.jpg',brand:'LINO<small>Магазин мебели</small>',role:'Консультант магазина'},
  clean:{img:'rooms/1600210492486-724fe5c67fb0.jpg',brand:'Чисто<small>Уборка квартир</small>',role:'Консультант по уборке'}
 }[mode]||{img:'rooms/1600210492486-724fe5c67fb0.jpg',brand:'Чисто<small>Уборка квартир</small>',role:'Консультант по уборке'};
 app.className='smart work52';
 app.innerHTML=`<img class="studio" src="${cfg.img}" alt="">
 <div class="brand">${cfg.brand}</div>
 <div class="flyout"><section id="actions"><h1>Напишите нам</h1><p>Ответим в течение 10 минут</p>
  <div class="profile"><img src="${avatar21}" alt=""><div><b>Анна</b><small>${cfg.role}</small></div></div>
  <button class="menu"><span style="width:20px;height:20px;border-radius:50%;background:#2aabee;display:inline-grid;place-items:center;color:#fff;font-size:11px;flex-shrink:0">✈</span>Telegram${ico21('arrow')}</button>
  <button class="menu"><span style="width:20px;height:20px;border-radius:50%;background:#25d366;display:inline-grid;place-items:center;color:#fff;font-size:11px;flex-shrink:0">✆</span>WhatsApp${ico21('arrow')}</button>
  <button class="menu"><span style="width:20px;height:20px;border-radius:50%;background:#2787f5;display:inline-grid;place-items:center;color:#fff;font-size:10px;font-weight:700;flex-shrink:0">VK</span>ВКонтакте${ico21('arrow')}</button>
  <button class="menu"><span style="width:20px;height:20px;border-radius:50%;background:#1a1a1c;display:inline-grid;place-items:center;color:#fff;font-size:11px;flex-shrink:0">☎</span>Позвонить${ico21('arrow')}</button>
  ${demo}
 </section><button id="bubble" aria-expanded="true" aria-controls="actions" aria-label="Меню связи"><img src="${avatar21}" alt=""></button></div>`;
 el('bubble').onclick=()=>{ el('actions').hidden=!el('actions').hidden; el('bubble').setAttribute('aria-expanded',!el('actions').hidden) };
 const labels=['Telegram','WhatsApp','ВКонтакте','Телефон'];
 app.querySelectorAll('.menu').forEach((btn,i)=>btn.onclick=()=>{
  dealerLead(52,[labels[i]+' · заявка из виджета мессенджеров'],()=>messengers23(mode),'Отправить')
 });
}
if(start===2)calc23();
if(start===27)smart(true);
if(start===28||start===29)request23(start);
if(start===12){
 const p=new URLSearchParams(location.search);
 rating23(p.get('dealer')?'dealer':p.get('shop')?'shop':false);
}
if(start===52){
 const p=new URLSearchParams(location.search);
 messengers23(p.get('dealer')?'dealer':p.get('shop')?'shop':'clean');
}
