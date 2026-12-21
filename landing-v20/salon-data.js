const salonIds=[42,43,44,45,46,47,48,49,50,51];
const beauty=n=>'beauty/'+n+'.jpg';
const salonMenu=[['date','Записаться на услугу'],['clock','Горящие окошки'],['photo','Оценить по фото'],['gift','Акции студии'],['chat','Задать вопрос']];
paths21.clock='M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 6v6l4 2';
paths21.gift='M3 9h18v4H3z M5 13v8h14v-8 M12 9v12 M12 9Q1 8 6 3Q9 1 12 9Q15 1 18 3Q23 8 12 9';
const salonData=[
 ['Онлайн-запись','Получайте запросы на конкретную услугу с выбором мастера, даты и времени',9,2],
 ['Горящие окошки','Предложите скидку на ближайшее свободное время и заполните окно в расписании мастера',9,11],
 ['Акция с таймером','Предложите скидку на первое посещение SPA и получите контакт для записи',5,7],
 ['Калькулятор стоимости','Клиент видит цену маникюра с покрытием и дизайном. Вы получаете список услуг',1,14],
 ['Оценка по фото','Получите фотографии волос и желаемого результата, чтобы оценить стоимость окрашивания',11,1],
 ['Подбор процедуры','Помогите подобрать уход и получите заявку с пожеланиями клиента',2,21],
 ['Колесо фортуны','Пригласите нового клиента за подарком и узнайте, какой бонус он выиграл',3,12],
 ['Подбор дизайна свайпами','Покажите работы мастеров и получите заявку с понравившимися дизайнами',8,27],
 ['Умная кнопка связи','Объедините запись, свободные окошки, оценку по фото и связь с администратором',10,17],
 ['Рейтинг на Яндекс Картах','Дайте клиентам прочитать отзывы о мастерах прямо на сайте салона',7,3]
];
salonIds.forEach((id,i)=>{
 const [name,benefit,type,pic]=salonData[i];
 collection21[id]={name,title:name,benefit,type,salonImage:beauty(pic),sectors:[4],keys:'салоны красоты запись маникюр волосы '+benefit}
});
audiences21[1].push(45,46);audiences21[2].push(47,49);audiences21[3].push(42,43,44,45,47,49,50,51);audiences21[4].push(...salonIds.slice(0,9));audiences21[6].push(43,44,48);
const rewards29=['−15%','Уход','Дизайн','500 ₽','Массаж','Подарок'];
function wheel29(){
 return '<span class="dial29">'+rewards29.map((name,i)=>'<i style="--angle:'+i*60+'deg">'+name+'</i>').join('')+'<b>✦</b></span>'
}
function slots29(){
 const now=new Date(),date=new Date(now);
 const times=['10:00','13:30','16:00','18:30','20:00'];
 let list=times.filter(t=>{const [h,m]=t.split(':');return new Date().setHours(h,m,0,0)>+now+1800000});
 if(!list.length){date.setDate(date.getDate()+1);list=times}
 return {date:date.toLocaleDateString('ru-RU',{day:'numeric',month:'long'}),list:list.slice(0,3)}
}
function salonArt(id){
 if(id===50)return preview21(20,salonMenu,image21(id));
 const face={
 42:'<span class="pane21"><b>Стрижка и укладка</b>Выберите время<span class="slots21"><i>10:00</i><i>14:00</i><i>18:00</i></span></span>',
 43:'<span class="pane21">Маникюр · '+slots29().date+'<b>2 800 ₽　<s>3 500 ₽</s></b><span class="slots21">'+slots29().list.map(t=>'<i>'+t+'</i>').join('')+'</span></span>',
 44:'<span class="offer29"><b>−20%</b>на первый визит в SPA</span><span class="promoClock28" data-clock28>'+promoTime28()+'</span>',
 45:'<span class="pane21">Маникюр с дизайном<b>3 600 ₽</b><i class="line21"></i></span>',
 46:'<span class="glass21">'+ico21('photo')+' Оценить окрашивание</span>',
 47:'<span class="pane21"><b>Какой уход<br>вам подходит?</b>Пройти квиз ↗</span>',
 48:wheel29()+'<span class="glass21">Крутить колесо ↗</span>',
 49:'<span class="like28">× <i>♥</i></span>',
 51:'<span class="rateBrand23">MUSE</span><span class="badge23">'+ratingBadge23()+'</span>'
 }[id];
 return '<span class="cover cover21" aria-hidden="true"><span class="mini21 salon29 s'+id+(id===51?' ratingCover23':'')+'"><img class="back21" loading="lazy" src="'+image21(id)+'" alt="">'+face+'</span><span class="try19">Попробовать ↗</span></span>'
}
