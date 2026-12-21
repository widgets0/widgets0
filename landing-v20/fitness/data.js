const fitnessIds=[72,73,74,75,76,77,78,79,80,81];
const fitPic=i=>'fitness/'+i+'.png';
const fitnessRows=[
 ['Запись на пробную тренировку','Предложите новичку выбрать занятие и время первого визита без звонка',9,0],
 ['Калькулятор абонемента','Покажите стоимость карты с учётом срока, времени посещения и занятий с тренером',1,5],
 ['Квиз по подбору тренировок','Помогите выбрать направление и получите заявку с целью и опытом клиента',2,2],
 ['Расписание с записью','Покажите свободные места и принимайте заявки прямо из расписания клуба',9,4],
 ['Подбор тренера','Познакомьте клиента с тренерами и предложите время персонального занятия',8,1],
 ['Гостевой визит','Пригласите клиента осмотреть клуб и попробовать тренажёры до покупки карты',5,3],
 ['Акция с таймером','Соберите заявки на годовую карту с дополнительным месяцем в подарок',5,5],
 ['Лист ожидания','Узнайте, кому предложить место, если другой участник отменит запись',9,2],
 ['Умная кнопка связи','Объедините расписание, расчёт стоимости и связь с администратором в одном меню',10,0],
 ['Рейтинг на Яндекс Картах','Дайте посетителям прочитать отзывы о клубе, залах и тренерах прямо на сайте',7,3]
];
fitnessIds.forEach((id,i)=>{
 const [name,benefit,type,pic]=fitnessRows[i];
 collection21[id]={name,title:name,benefit,type,sectors:[11],keys:'фитнес клуб студия спорт йога '+benefit,fitnessImage:fitPic(pic)}
});
audiences21[1].push(73,80);
audiences21[2].push(74,76);
audiences21[3].push(72,75,76,77,79,80);
audiences21[4].push(...fitnessIds.slice(0,-1));
audiences21[5].push(79);
audiences21[6].push(77,78);
function fitnessArt(id){
 const preview={
 72:'<strong>Первая тренировка</strong><em>Йога　·　09:00　↗</em>',
 73:'<small>Абонемент на 6 месяцев</small><strong>4 500 ₽ / мес.</strong><i></i>',
 74:'<strong>Что вам ближе?</strong><span>Сила　 Гибкость　 Ритм</span>',
 75:'<small>Занятия на завтра</small><span>09:00　Йога　　　 ＋</span><span>12:00　Силовая　 ＋</span>',
 76:'<strong>Михаил Орлов</strong><small>Силовые тренировки　 ↗</small>',
 77:'<small>ТЕМП　 /　 ГОСТЕВОЙ ВИЗИТ</small><strong>Один день в клубе</strong>',
 78:'<strong>Месяц в подарок</strong><em data-clock28>'+promoTime28()+'</em>',
 79:'<small>Сайкл　·　19:00　·　Мест нет</small><strong>Ждать место　↗</strong>',
 80:'<strong>Чем вам помочь?</strong><span>Расписание　 ↗</span><span>Стоимость карты　 ↗</span>',
 81:'<span class="rateBrand23">ТЕМП</span><span class="badge23" style="position:absolute;right:6%;bottom:8%;font-size:4cqw">'+ratingBadge23()+'</span>'
 }[id];
 return '<span class="cover cover21" aria-hidden="true"><span class="mini21 fitCard fit'+id+(id===81?' ratingCover23':'')+'"><img class="back21" loading="lazy" src="'+image21(id)+'" alt="">'+(id===81?preview:'<span class="fitFace">'+preview+'</span>')+'</span><span class="try19">Попробовать ↗</span></span>'
}
