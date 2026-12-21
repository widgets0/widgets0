const needs21=['Все','Рассчитать стоимость','Подобрать товар','Записать клиента','Получить контакты','Вернуть покупателя','Провести акцию'];
const audiences21=[[],
 [2,3,19,22,23,24,25,26,33],
 [1,3,8,14,15,20],
 [7,12,15,17,20,21],
 [0,1,2,3,4,7,9,10,11,14,15,16,17,18,19,20,21,22,23,24,25,26,33],
 [1,5,9,14,18,22],
 [0,4,5,6,7,9,11,16,18]];
const collection21={
 33:{name:'Калькулятор штор',title:'Рассчитайте шторы',benefit:'Получайте заявки с размерами, выбранной тканью и стоимостью пошива',img:'1582719478250-c89cae4dc85b',type:1,sectors:[1],keys:'портьеры текстиль шторы карниз пошив магазин'},
 19:{name:'Оценка по фото',title:'Сколько стоит химчистка?',benefit:'Получайте фото и описание до выезда мастера',img:'1555041469-a586c61ea9bc',type:11,sectors:[3,5,6,12],keys:'фотографии химчистка ремонт по фото обивка автосервис'},
 20:{name:'Умная кнопка связи',title:'Чем вам помочь?',benefit:'Дайте клиенту выбор между расчётом, замером и вопросом',img:'1586023492125-27b2c045efd7',type:10,sectors:[1,2,3,4,5,6,10,12,14],keys:'помощь вопрос консультация мультикнопка менеджер'},
 21:{name:'Вызов замерщика',title:'Запишитесь на замер',benefit:'Узнайте адрес, задачу и удобное время выезда',img:'1556911220-bff31c812dba',type:9,sectors:[5,12,14],keys:'мастер специалист выезд замер кухни окна шкаф'},
 22:{name:'Сохранение расчёта',title:'Сохраните расчёт кухни',benefit:'Помогите вернуться к смете, когда клиент будет готов',img:'1556912172-45b7abe8b7e1',type:5,sectors:[5,12,14],keys:'сохранить смета цена проект комплектация скачать'},
 23:{name:'Запрос коммерческого предложения',title:'Получите предложение на поставку',benefit:'Соберите спецификацию, объём и сроки в одной заявке',img:'1567538096630-e0c55bd6374c',type:11,sectors:[12,13,14],keys:'кп опт b2b excel закупка спецификация файл поставка офис'},
 24:{name:'Калькулятор кухни',title:'Рассчитайте кухню',benefit:'Покажите, как планировка и фасады меняют цену',img:'1556912172-45b7abe8b7e1',type:1,sectors:[5,12],keys:'кухня мебель гарнитур стоимость фасады'},
 25:{name:'Калькулятор ремонта',title:'Оцените ремонт квартиры',benefit:'Рассчитайте работы и материалы по площади',img:'1600607687939-ce8a6c25118c',type:1,sectors:[5,10,14],keys:'отделка смета квартира стройка квадратный метр'},
 26:{name:'Калькулятор окон',title:'Рассчитайте окна',benefit:'Дайте цену по размерам, профилю и монтажу',img:'1600210492493-0946911123ea',type:1,sectors:[5,14],keys:'пвх пластик остекление окно окна стеклопакет'}
};
const paths21={
 stock:'M3 7l9-4 9 4v10l-9 4-9-4Z M3 7l9 4 9-4 M12 11v10 M8 5l9 4',
 truck:'M3 17V5h11v12H9 M14 9h4l3 4v4h-1 M14 17h2 M9 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0 M20 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 photo:'M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 chat:'M21 11a9 8 0 0 1-9 8 12 12 0 0 1-4-.7L3 21l1.5-5.3A9 8 0 1 1 21 11Z M8 10h8M8 14h5',
 calc:'M5 2h14v20H5z M8 6h8v4H8z M9 14h.1M12 14h.1M15 14h.1M9 18h.1M12 18h.1M15 18h.1',
 date:'M3 5h18v16H3z M3 10h18M8 3v4M16 3v4M8 15l3 3 5-5',
 doc:'M5 3h9l5 5v13H5z M14 3v6h5 M9 13h6M9 17h4',
 save:'M12 3v13m-5-5 5 5 5-5M4 16v5h16v-5',
 ok:'M4 13l5 5L20 6',
 arrow:'M5 12h14m-6-6 6 6-6 6'
};
const ico21=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths21[k]+'"/></svg>';
const shopMenu26=[['stock','Уточнить наличие'],['truck','Узнать о доставке'],['chat','Задать вопрос']];
const shopPhoto26='1600607687920-4e2a09cf159d';
const menu21=[['calc','Рассчитать кухню',24],['date','Вызвать замерщика',21],['chat','Задать вопрос',20]];
const image21=id=>{
 const d=collection21[id]||{};
 if(d.fitnessImage||d.estateImage||d.schoolImage||d.salonImage||d.carImage) return d.fitnessImage||d.estateImage||d.schoolImage||d.salonImage||d.carImage;
 if(id===52){
  const p=new URLSearchParams(location.search);
  if(p.get('shop')) return 'rooms/1600607687920-4e2a09cf159d.jpg';
  if(p.get('clean')) return 'rooms/1600210492486-724fe5c67fb0.jpg';
  return 'cars/geely-preface.jpg';
 }
 if(id===12){
  const p=new URLSearchParams(location.search);
  if(p.get('shop')) return 'rooms/1600210492486-724fe5c67fb0.jpg';
  if(p.get('dealer')) return 'cars/geely-atlas.jpg';
  return 'rooms/1600607687939-ce8a6c25118c.jpg';
 }
 return (id===33?'travel/':'rooms/')+(d.img||'1600607687939-ce8a6c25118c')+'.jpg';
};
const avatar21='travel/1517841905240-472988babdf9.jpg';
function preview21(id,menu=menu21,photo=image21(id)){
 const data=collection21[id];
 let face='';
 if(id===19)face='<span class="photoTitle">Сколько стоит<br>химчистка?</span><span class="glass21">'+ico21('photo')+'Добавить фото</span>';
 if(id===20)face='<span class="menu21"><b>Чем вам помочь?</b>'+menu.map(([k,t])=>'<span>'+ico21(k)+t+'</span>').join('')+'</span><img class="avatar21" alt="" src="'+avatar21+'">';
 if(id===21)face='<span class="pane21"><b>Замер кухни</b><span>Выберите удобное время</span><span class="slots21"><i>10:00</i><i>14:00</i><i>18:00</i></span></span>';
 if(id===22)face='<span class="pane21"><span>Ваша кухня · 3,2 м</span><b>340 000 ₽</b><span class="pill21">'+ico21('save')+'Сохранить смету</span></span>';
 if(id===23)face='<span class="quote21"><b>Запросить<br>предложение</b><span>'+ico21('doc')+'Заказ.xlsx</span></span>';
 if(id===33)face='<span class="pane21"><span>Шторы · 200 × 250 см</span><b>15 000 ₽</b><i class="line21"></i></span>';
 if(id>=24&&id<=26)face='<span class="pane21"><span>'+['Угловая кухня · 3,2 м','Ремонт квартиры · 55 м²','Два окна · 140 × 150 см'][id-24]+'</span><b>'+['340 000','990 000','84 000'][id-24]+' ₽</b><i class="line21"></i></span>';
 return '<span class="cover cover21" aria-hidden="true"><span class="mini21 mini'+id+'"><img class="back21" loading="lazy" src="'+photo+'" alt="">'+face+'</span><span class="try19">Попробовать ↗</span></span>'
}
const cleanMenu23=[['calc','Рассчитать уборку'],['photo','Оценить по фото'],['chat','Задать вопрос']];
const clean23={
 2:{img:'1600210492486-724fe5c67fb0',name:'Калькулятор уборки',benefit:'Получайте заявки с площадью, услугами и предварительной ценой'},
 27:{img:'1600607687920-4e2a09cf159d',name:'Умная кнопка связи',benefit:'Предложите расчёт, оценку по фото или вопрос менеджеру',type:10},
 28:{img:'1556912172-45b7abe8b7e1',name:'Акция на первую уборку',benefit:'Предложите скидку новым клиентам и получите запрос на уборку',type:5},
 29:{img:'1494438639946-1ebd1d20bf85',name:'Заявка на уборку',benefit:'Узнайте вид уборки, желаемую дату и время выезда',type:9}
};
audiences21[1].push(27);audiences21[3].push(29);audiences21[4].push(27,28,29);audiences21[6].push(28);
function cleanCover23(id){
 const face={
  2:'<span class="pane21">Уборка с мытьём окон · 55 м²<b>5 350 ₽</b><i class="line21"></i></span>',
  27:'<span class="menu21"><b>Чем вам помочь?</b>'+cleanMenu23.map(([k,t])=>'<span>'+ico21(k)+t+'</span>').join('')+'</span><img class="avatar21" alt="" src="'+avatar21+'">',
  28:'<span class="deal23"><b>−15%</b>на первую уборку</span><span class="glass21">Получить скидку ↗</span>',
  29:'<span class="pane21"><b>Заказать уборку</b>Выберите удобное время<span class="slots21"><i>10:00</i><i>14:00</i><i>18:00</i></span></span>'
 }[id];
 return '<span class="cover cover21" aria-hidden="true"><span class="mini21 mini'+id+'"><img class="back21" alt="" src="rooms/'+clean23[id].img+'.jpg">'+face+'</span><span class="try19">Попробовать ↗</span></span>'
}
function ratingBadge23(){
 return '<svg viewBox="0 0 32 40" aria-hidden="true"><path fill="#fa3937" d="M16 40C13 30 1 27 1 16a15 15 0 1 1 30 0c0 11-12 14-15 24Z"/><circle fill="white" cx="16" cy="16" r="6"/></svg><span>Яндекс Карты<strong>4,8 <i aria-hidden="true">★</i> · 128 отзывов</strong></span>'
}
function ratingCover23(){
 return '<span class="cover cover21" aria-hidden="true"><span class="mini21 ratingCover23"><img class="back21" loading="lazy" src="rooms/1600607687939-ce8a6c25118c.jpg" alt=""><span class="rateBrand23">Чисто</span><span class="badge23">'+ratingBadge23()+'</span></span></span>'
}
function cleanMessengersCover23(){
 return '<span class="cover cover21" aria-hidden="true"><span class="mini21 dealerMsg28"><img class="back21" loading="lazy" src="rooms/1600210492486-724fe5c67fb0.jpg" alt=""><span class="msgPane28"><b>Напишите нам</b><span class="msgRow28"><i class="mTg28">✈</i><i class="mWa28">✆</i><i class="mVk28">VK</i><i class="mPh28">☎</i></span><small>Ответим в течение 10 минут</small></span></span><span class="try19">Попробовать ↗</span></span>'
}
function shopRatingCover25(){
 return '<span class="cover cover21" aria-hidden="true"><span class="mini21 ratingCover23"><img class="back21" loading="lazy" src="rooms/1600210492486-724fe5c67fb0.jpg" alt=""><span class="rateBrand23">LINO</span><span class="badge23">'+ratingBadge23()+'</span></span></span>'
}
function shopMessengersCover25(){
 return '<span class="cover cover21" aria-hidden="true"><span class="mini21 dealerMsg28"><img class="back21" loading="lazy" src="rooms/1600607687920-4e2a09cf159d.jpg" alt=""><span class="msgPane28"><b>Напишите нам</b><span class="msgRow28"><i class="mTg28">✈</i><i class="mWa28">✆</i><i class="mVk28">VK</i><i class="mPh28">☎</i></span><small>Ответим в течение 10 минут</small></span></span><span class="try19">Попробовать ↗</span></span>'
}
