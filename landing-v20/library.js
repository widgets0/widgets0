const rooms18=[
 ['Скандинавский','1600210492486-724fe5c67fb0','Светлое дерево, тёплый белый и мягкие ткани'],
 ['Современный','1600607687939-ce8a6c25118c','Прямые линии, встроенная мебель и акцентный свет'],
 ['Лофт','1600566753086-00f18fb6b3ea','Открытая планировка, кирпич и детали из металла'],
 ['Минимализм','1600607687920-4e2a09cf159d','Лаконичные формы и скрытые системы хранения']
];
function roomGrid18(tag='span'){
 return rooms18.map(([label,photo])=>`<${tag}><img src="rooms/${photo}.jpg" alt=""><b>${label}</b></${tag}>`).join('')
}
function initLibrary(){
 sectors.push('Туризм','Недвижимость','Фитнес');
 types.push('Подборщики','Запись');
 const add=(id,name,type,g,s,keys,path)=>{
  items.push({id,name,type,g,s,keys,industries:s.map(i=>sectors[i]),path:'../landing-v20/'+path})
 };
 Object.assign(items.find(x=>x.id===3),{name:'Квиз по интерьеру',s:[5,2],industries:['Ремонт','Образование'],keys:'интерьер ремонт дизайн квиз тест свечи школа',g:'124',path:'../landing-v20/studio.html?quiz'});
 items.find(x=>x.id===10).name='Форма с GIF';
 items.find(x=>x.id===8).name='Счётчик покупок';
 add(14,'Подбор туров свайпами',8,'24',[9],'отели отдых путешествие туроператор тиндер свайпы','experience.html?tour');
 add(16,'Акционная форма с фото',5,'45',[1],'промокод скидка одежда магазин акция','experience.html?promo');
 add(17,'Онлайн-запись',9,'4',[11,4],'тренировка йога пробное расписание календарь','experience.html?booking');
 add(18,'Скретч-карта с подарком',3,'345',[1,4,8],'стереть подарок скидка приз купон','studio.html?scratch');
 add(52,'Мессенджеры',5,'4',[1,3,4,5,7],'мессенджеры telegram whatsapp вконтакте vk чат связь консультация кнопки','experience.html?messengers');
 add(53,'Видеовиджет',5,'24',[1,2,4,5,9],'видео видеовиджет ролик презентация история отзыв продукт','experience.html?video');
 items.find(x=>x.id===10).keys+=' остались вопросы гифка';
 for(const id of [8,12])items.find(x=>x.id===id).path='../landing-v20/proof.html?id='+id;
 sectors.push('Мебель','Оптовые продажи','Строительство','Автодилеры');
 types.push('Связь','Заявки с файлами');
 for(const [key,entry] of Object.entries(collection21)){
  add(+key,entry.name,entry.type,'4',entry.sectors,entry.keys,entry.path||'workshop.html?id='+key)
 }
 for(const id of [27,28,29]){
  const item=clean23[id];
  add(id,item.name,item.type,id===28?'45':'4',[3],'клининг уборка '+item.name,'workshop.html?id='+id)
 }
 for(const id of [30,31,32])add(id,store24[id].name,id===30?8:5,id===30?'2':id===31?'4':'5',[1],'магазин одежда '+store24[id].copy,'store.html?id='+id);
 const order=[0,2,30,31,32,27,28,29,3,19,14,17,18,20,16,24,25,26,33,...dealerIds,...salonIds,...schoolIds,...estateIds,...fitnessIds,21,22,23,4,52,53,10,1,11,5,6,7,12,8,9];
 items.sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id));
}
function art18(id,school=false){
 if(fitnessIds.includes(id))return fitnessArt(id);
 if(estateIds.includes(id))return estateArt(id);
 if(schoolIds.includes(id))return schoolArt(id);
 if(salonIds.includes(id))return salonArt(id);
 if(dealerIds.includes(id))return dealerArt(id);
 if(store24[id])return storeCard24(id);
 if(clean23[id])return cleanCover23(id);
 if(collection21[id])return preview21(id);
 if(id===8||id===12)return '<span class="cover proofCover" aria-hidden="true">'+proof20(id)+'<span class="try19">Попробовать ↗</span></span>';
 const img=(path,cls='')=>`<img loading="lazy" class="${cls}" alt="" src="${path}">`;
 const product=img('top-impuls-goluboy.webp');
 const photos=tours17.slice(0,3).reverse().map(t=>img('travel/'+t[3]+'.jpg')).join('');
 const calendar=week19().map(d=>'<i>'+d.label+'<b>'+d.day+'</b></i>').join('');
 const designs={
  0:'<span class="disk19">'+(school?['Урок','Чек-лист','МК','−15%','Гайд','−2000 ₽']:['−10%','Доставка','−15%','Подарок','−20%','Бонус']).map((x,i)=>'<i style="--n:'+i+'">'+x+'</i>').join('')+'</span><span class="spinCopy19"><b>'+(school?'Твой подарок<br>от школы ждёт!':'Ваш подарок<br>к заказу')+'</b><em>Крутить!</em></span>', 
  2:'<span class="paper18"><b>Калькулятор уборки</b><span>Площадь квартиры <b class="area19">55 м²</b></span><i></i><span>✓　Мытьё окон</span><strong>5 350 ₽</strong><em>Получить расчёт</em></span>',
  3:'<span class="paper18"><span class="steps19">Шаг 1 из 5</span><b>Какой стиль вам ближе?</b><span class="rooms18">'+roomGrid18()+'</span></span>',
  4:img('../covers/4.webp')+'<span class="clock18"><i>03</i><i>23</i><i>59</i><i>59</i></span>',
  10:'<span><b>Остались вопросы?</b><em>Связаться</em></span>'+img('../demo/widgets/assets/cat-wig.gif'),
  14:'<span class="deck18">'+photos+'<b>Анталья · Лагуна</b><span>★★★★★<br>7 ночей · от 146 000 ₽</span></span><strong>×　 ♥</strong>',
  15:'<span class="paper18"><b>Подберите квартиру</b><span>2 комнаты　·　до 12 млн ₽</span>'+plan17+'<strong>56 м²　·　11,4 млн ₽</strong></span>',
  16:img('top-soft-red.webp')+'<span>Новая коллекция<strong>−20%</strong>на первый заказ<em>Получить код</em></span>',
  17:'<span class="paper18"><b>Пробная тренировка</b><span class="coach19">'+img('travel/1517841905240-472988babdf9.jpg')+'Анна · Йога · 60 мин · Бесплатно</span><span class="days18">'+calendar+'</span><span>11:00　 15:00　 <b>19:00</b></span><em>Запросить запись</em></span>',
  1:'<span class="deck18">'+img('top-spotlight-green.webp')+img('top-soft-red.webp')+product+'<b>Топ «Импульс»</b></span><strong>×　 ♥</strong>',
  18:'<span class="scratch18"><b>Ваш подарок</b><span>−15%</span>Сотрите защитный слой<em>Открыть приз</em></span>',
  11:img('../demo/widgets/assets/candle-tinder-2.jpg')+'<span><b>Заберите подарок<br>до конца дня</b><em>Получить бонус</em></span>',
  5:'<span class="site18"><b>−20% на курсы　 01:24:09　 →</b>'+img('../demo/widgets/assets/candle-tinder-2.jpg')+'<strong>Мастерская<br>свечей</strong></span>',
  6:'<span class="phone18"><i></i><b>Акция　−20%</b><strong>Только сегодня</strong><em>Участвовать в акции</em></span>',
  7:'<span class="paper18">✦　♥　✧<b>Идеальный маникюр!</b>Ловите стразы и получите скидку<em>Начать игру →</em></span>',
  9:img('../demo/assets/bike-game/cyclist3.png')+img('../demo/assets/bike-game/bonus-cut.png')+'<b>+1</b><i></i>',
  52:'<span class="msg18"><small>Обычно отвечаем за 10 минут</small><b>Куда вам удобнее написать?</b><span class="msgBtns"><i style="--c:#2aabee">✈</i><i style="--c:#25d366">✆</i><i style="--c:#0077ff">VK</i></span><em>Написать нам</em></span>',
  53:'<span class="video18"><img src="video-poster.jpg" alt=""><i>▶</i><span>Уборка за 60 секунд</span><b>Смотреть ↗</b></span>'
 };
 return '<span class="cover art18 a18-'+id+'" aria-hidden="true">'+designs[id]+'<span class="try19">Попробовать ↗</span></span>'
}

function week19(){
 return Array.from({length:5},(_,i)=>{
 const d=new Date();d.setDate(d.getDate()+1+i);
 return {label:d.toLocaleDateString('ru-RU',{weekday:'short'}),day:d.getDate(),date:d.toLocaleDateString('ru-RU',{weekday:'short',day:'numeric',month:'long'})}
 })
}
