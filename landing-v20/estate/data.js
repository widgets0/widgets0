const estateIds=[63,15,64,65,66,67,68,69,70,71];
const homes=[
 ['Парк',2,56,11400000,'Северный','Сдан',7,'1600210492493-0946911123ea'],
 ['Берег',1,38,7900000,'Центр','2027',3,'1600607687939-ce8a6c25118c'],
 ['Роща',3,82,16800000,'Северный','2028',5,'1600566753086-00f18fb6b3ea'],
 ['Парк',1,42,8700000,'Северный','Сдан',6,'1600210492486-724fe5c67fb0'],
 ['Берег',2,64,13900000,'Центр','2027',8,'1600607687920-4e2a09cf159d'],
 ['Роща',2,51,9900000,'Северный','2028',4,'1556912172-45b7abe8b7e1']
].map(([name,rooms,size,price,area,ready,floor,image])=>({name,rooms,size,price,area,ready,floor,image:'rooms/'+image+'.jpg',title:'ЖК «'+name+'» · '+rooms+'-комн. · '+size+' м²'}));
const estateRows=[
 ['Калькулятор ипотеки','Узнайте бюджет, первый взнос и комфортный для покупателя платёж',1,'detail'],
 ['Подбор квартиры','Получите заявку с выбранной планировкой и пожеланиями покупателя',8,'front'],
 ['Запись на просмотр','Узнайте, какую квартиру хочет посмотреть клиент, когда и в каком формате',9,'garden'],
 ['Презентация ЖК','Предложите планировки и цены в PDF в обмен на контакт покупателя',5,'front'],
 ['Подборка свайпами','Узнайте, какие квартиры понравились клиенту, и предложите их посмотреть',8,homes[0].image],
 ['Оценка квартиры','Получите адрес, параметры и фотографии квартиры для оценки перед продажей',11,homes[2].image],
 ['Акция с таймером','Соберите заявки на квартиры с отделкой в подарок до конца акции',5,homes[1].image],
 ['Умная кнопка связи','Помогите выбрать квартиру, рассчитать ипотеку или договориться о показе',10,'detail'],
 ['Уведомление о снижении цены','Сохраните контакт покупателя, который ждёт снижения цены на конкретную квартиру',5,homes[0].image],
 ['Рейтинг на Яндекс Картах','Покажите отзывы об офисе продаж прямо на странице комплекса',7,'garden']
];
estateIds.forEach((id,i)=>{
 const [name,benefit,type,pic]=estateRows[i];
 collection21[id]={name,title:name,benefit,type,sectors:[10],keys:'недвижимость квартира агентство застройщик '+benefit,estateImage:pic.includes('/')?pic:'estate/'+pic+'.png'}
});
audiences21[1].push(63,67);audiences21[2].push(66,69);audiences21[3].push(64,69);
audiences21[4].push(63,64,65,66,67,68,69,70);audiences21[5].push(70);audiences21[6].push(68);
function floorPlan(n){
 const partition=['M62 0v42m0 12v26','M48 0v37m0 12v31M92 0v38H75m-12 0H48','M44 0v35m0 12v33M90 0v35m0 12v33M0 40h25m12 0h7'][n-1];
 return '<svg class="plan" viewBox="-4 -4 148 88" aria-label="Пример планировки"><path fill="#f3eee4" stroke="#483f35" stroke-width="4" d="M56 80H0V0H140V80H72"/><path fill="none" stroke="#483f35" stroke-width="2.6" d="'+partition+'M105 80V52H140"/><path stroke="white" stroke-width="5" d="M10 0h23m22 0h20m26 0h26"/><path fill="#d2c4ae" d="M111 58h22v10h-22zM8 7h27v20H8zM116 10h16v22h-16z"/></svg>'
}
const bellIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 17h16q-2-3-2-8a6 6 0 0 0-12 0q0 5-2 8ZM10 20q2 3 4 0"/></svg>';
function estateArt(id){
 const face={
 63:'<span class="pane21">Платёж в месяц<b>'+loan28(11400000,3400000,240,12).toLocaleString('ru-RU')+' ₽</b><i class="line21"></i></span>',
 15:'<span class="floorCard">'+floorPlan(2)+'<b>56 м² · 11,4 млн ₽</b></span>',
 64:'<span class="pane21">Просмотр квартиры<b>Лично　·　15:00</b></span>',
 65:'<span class="bookRE">Парк<small>Планировки и цены　↗ PDF</small></span>',
 66:'<span class="swipeRE">×　 ♥</span>',
 67:'<span class="pane21">Оценка по фото<b>＋　Добавить фото</b></span>',
 68:'<span class="offer28">ЖК «Парк»<b>Отделка<br>в подарок</b></span><span class="promoClock28" data-clock28>'+promoTime28()+'</span>',
 69:'<span class="pane21">Чем вам помочь?<b>Подобрать квартиру ↗</b>Записаться на показ ↗</span>',
 70:'<span class="bellRE">'+bellIcon+' Следить за ценой</span>',
 71:'<span class="rateBrand23">ЖК «Парк»</span><span class="badge23" style="position:absolute;right:6%;bottom:8%;font-size:4cqw">'+ratingBadge23()+'</span>'
 }[id];
 return '<span class="cover cover21" aria-hidden="true"><span class="mini21 estateCard '+(id===71?'ratingCover23':'')+'"><img class="back21" loading="lazy" src="'+image21(id)+'" alt="">'+face+'</span><span class="try19">Попробовать ↗</span></span>'
}
