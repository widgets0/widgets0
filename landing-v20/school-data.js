const schoolIds=[82,83,84,55,56,57,58,59,60,61];
const eduPic=i=>'school/'+i+'.jpg';
const labels31=['−15%','Модуль','Курс','5 000 ₽','Разбор','Гайд'];
const prizes31=['Скидка 15% на обучение','Первый модуль бесплатно','Мини-курс по рекламе','Скидка 5 000 ₽ на курс','Разбор проекта с экспертом','Гайд по продвижению'];
const menu31=[['stock','Подобрать курс'],['doc','Получить программу'],['date','Записаться на урок'],['calc','Узнать о рассрочке'],['chat','Задать вопрос']];
const reviews31=['Анна\nНа разборе показали, где терялись заявки в моём проекте. Исправила страницу вместе с куратором.','Кирилл\nСмотрел уроки вечером. Удобно, что записи встреч оставались в кабинете.','Ольга\nПришла без опыта в дизайне. За время обучения собрала первый проект для портфолио.'];
const schools31=[
 ['Колесо фортуны','Предложите бонус к обучению и узнайте, какой подарок выиграл будущий ученик',3,11],
 ['Акция с таймером','Принимайте заявки на обучение со скидкой до конца распродажи',5,14],
 ['Форма с GIF','Получайте вопросы о программе, стоимости и формате занятий вместе с контактом ученика',10,0],
 ['Бесплатный материал','Предложите полезный гайд за электронную почту и узнайте, кому интересен курс',5,3],
 ['Подбор курса','Узнайте цели и опыт ученика, чтобы предложить подходящую программу',2,19],
 ['Тест на уровень знаний','Предложите пробный урок с учётом результата короткого теста по английскому',2,9],
 ['Запись на пробный урок','Родители выбирают курс, преподавателя и удобное время занятия',9,18],
 ['Регистрация на вебинар','Покажите тему, спикера и время встречи. Соберите регистрации прямо на сайте',5,8],
 ['Умная кнопка связи','Объедините подбор курса, запись на урок и вопросы об оплате в одном меню',10,12],
 ['Рейтинг на Яндекс Картах','Покажите отзывы учеников рядом с программой курса',7,13]
];
schoolIds.forEach((id,i)=>{
 const [name,benefit,type,pic]=schools31[i];
 collection21[id]={name,title:name,benefit,type,schoolImage:id===84?'../demo/widgets/assets/cat-wig.gif':eduPic(pic),sectors:[2],keys:'онлайн школа обучение курсы '+benefit}
});
audiences21[2].push(56,57);audiences21[3].push(57,58,59,60);audiences21[4].push(...schoolIds.slice(0,9));audiences21[6].push(82,83,55,59);
schoolIds.splice(2,0,62);
collection21[62]={
 name:'Новогодняя форма с таймером',title:'Новогодняя форма с таймером',
 benefit:'Собирайте заявки на курсы со скидкой до конца декабря',
 type:5,schoolImage:'holiday/a.png',path:'holiday/index.html',sectors:[2],
 keys:'новый год новогодняя акция скидка таймер онлайн школа обучение курсы'
};
audiences21[4].push(62);
audiences21[6].push(62);
const eventDay31=new Date(Date.now()+4*86400000);
eventDay31.setUTCHours(16,0,0,0);
const eventLabel31=eventDay31.toLocaleDateString('ru-RU',{day:'numeric',month:'long',timeZone:'Europe/Moscow'})+' · 19:00 МСК';
const guide31='<span class="book31"><span>FORMA　 /　 ГАЙД</span><strong>25<br>инструментов<br>дизайнера</strong><i>✳</i></span>';
const originalSchoolWidgets={82:0,84:10};
function schoolArt(id){
 if(id in originalSchoolWidgets)return art18(originalSchoolWidgets[id],true);
 if(id===60)return preview21(20,menu31,image21(id));
 const face={
 62:'<span class="festiveTitle">Новогодняя распродажа<b>−50%</b>на все курсы школы</span><span class="festiveTag">До 31 декабря</span>',
 83:'<span class="blackTitle">Чёрная пятница<b>−50%</b></span><span class="promoClock28" data-clock28>'+promoTime28()+'</span>',
 55:guide31+'<span class="glass21">Скачать гайд ↓</span>',
 56:'<span class="pane21"><b>Какая профессия<br>вам подходит?</b>Пройти квиз ↗</span>',
 57:'<span class="pane21"><b>What’s your level?</b>6 вопросов по английскому</span>',
 58:'<span class="pane21"><b>Пробный урок</b><span class="slots21"><i>10:00</i><i>14:00</i><i>18:00</i></span></span>',
 59:'<span class="webTitle">Бесплатный вебинар<b>Как снимать<br>портреты</b></span><span class="glass21">'+eventLabel31+'</span>',
 61:'<span class="rateBrand23">FORMA</span><span class="badge23" style="position:absolute;right:6%;bottom:8%;font-size:4cqw">'+ratingBadge23()+'</span>'
 }[id];
 return '<span class="cover cover21" aria-hidden="true"><span class="mini21 salon29 edu31 e'+id+(id===61?' ratingCover23':'')+'"><img class="back21" loading="lazy" src="'+image21(id)+'" alt="">'+face+'</span><span class="try19">Попробовать ↗</span></span>'
}
