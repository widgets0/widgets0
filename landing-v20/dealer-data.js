const dealerIds=[34,35,36,37,38,39,40,41,54];
const cars28=[
 ['BMW M5',2,5500000,'Седан','Бензин',2019,64000],
 ['Ford Expedition',5,7200000,'Внедорожник','Бензин',2021,38000],
 ['Chevrolet Camaro',10,4200000,'Купе','Бензин',2020,31000],
 ['Fiat 500',11,1600000,'Хэтчбек','Бензин',2021,28000],
 ['Tesla Model 3',9,3900000,'Седан','Электро',2023,17000],
 ['Honda CR-V',14,3500000,'Кроссовер','Бензин',2018,74000],['Mercedes-AMG GT',3,9500000,'Купе','Бензин',2020,16000],['Porsche Panamera',1,8700000,'Лифтбек','Бензин',2021,27000]
];
const carImg28=i=>'cars/'+cars28[i][1]+'.jpg';
// Haval Varshavka (haval-varshavka.ru): условия и цены «от» для калькулятора автокредита.
const creditModels=[
 ['Jolion',1029000,'haval-jolion.png'],
 ['M6',1275000,'haval-m6.png'],
 ['New Jolion',1285000,'haval-new-jolion.png'],
 ['F7',1359000,'haval-f7.png'],
 ['New F7',1359000,'haval-new-f7.png'],
 ['F7x',1459000,'haval-f7x.png'],
 ['H3',1645000,'haval-h3.png'],
 ['H3 New',1894000,'haval-h3-new.png'],
 ['Dargo',2174000,'haval-dargo.png'],
 ['New F7x',2349000,'haval-new-f7x.png'],
 ['Dargo X',2450000,'haval-dargo-x.png'],
 ['H7',2459000,'haval-h7.png'],
 ['Dargo NEW',2694000,'haval-dargo-new.png'],
 ['H5',2582000,'haval-h5.png'],
 ['H9',2994000,'haval-h9.png']
];
const creditImg28=i=>'cars/'+creditModels[i][2];

const testDriveModels=[
 ['Tiggo 4 Pro'],
 ['Tiggo 7 Pro Max'],
 ['Tiggo 8 Pro Max'],
 ['Arrizo 8']
];
const testDrivePhoto28='cars/chery-tiggo7promax.jpg';

const quizModels=[
 {name:'EXEED LX',img:'cars/exeed-lx.jpg',type:'Компактный кроссовер'},
 {name:'EXEED TXL',img:'cars/exeed-txl.jpg',type:'Среднеразмерный кроссовер'},
 {name:'EXEED RX',img:'cars/exeed-rx.jpg',type:'Купе-кроссовер'},
 {name:'EXEED VX',img:'cars/exeed-vx.jpg',type:'Полноразмерный SUV'}
];
const quizPhoto28='cars/exeed-txl.jpg';

const offerModels=[
 ['T2','от 3 959 000 ₽'],
 ['Dashing','от 2 339 000 ₽'],
 ['X70 Plus','от 2 999 000 ₽'],
 ['X90 Plus','от 3 399 000 ₽']
];
const offerPhoto28='cars/jetour-t2-photo.jpg';

const promoPhoto28='cars/exeed-vx.jpg';

const swipeCars=[
 {name:'Geely Cityray',img:'cars/geely-cityray.jpg',price:2549990,body:'Кроссовер',motor:'Бензин',year:2026,km:0},
 {name:'Geely Coolray',img:'cars/geely-coolray.jpg',price:2624990,body:'Кроссовер',motor:'Бензин',year:2026,km:0},
 {name:'Geely Preface',img:'cars/geely-preface.jpg',price:3079990,body:'Седан',motor:'Бензин',year:2026,km:0},
 {name:'Geely Atlas',img:'cars/geely-atlas.jpg',price:3259990,body:'Кроссовер',motor:'Бензин',year:2026,km:0},
 {name:'Geely Okavango',img:'cars/geely-okavango.jpg',price:3514990,body:'7 мест',motor:'Бензин',year:2026,km:0},
 {name:'Geely Monjaro',img:'cars/geely-monjaro.jpg',price:4409990,body:'Флагманский кроссовер',motor:'Бензин',year:2026,km:0}
];

function dealerRatingCover28(){
 return '<span class="cover cover21" aria-hidden="true"><span class="mini21 ratingCover23"><img class="back21" loading="lazy" src="cars/geely-atlas.jpg" alt=""><span class="rateBrand23">Автосалон</span><span class="badge23">'+ratingBadge23()+'</span></span></span>'
}
function dealerMessengersCover28(){
 return '<span class="cover cover21" aria-hidden="true"><span class="mini21 dealerMsg28"><img class="back21" loading="lazy" src="cars/geely-preface.jpg" alt=""><span class="msgPane28"><b>Напишите нам</b><span class="msgRow28"><i class="mTg28">✈</i><i class="mWa28">✆</i><i class="mVk28">VK</i><i class="mPh28">☎</i></span><small>Ответим в течение 10 минут</small></span></span><span class="try19">Попробовать ↗</span></span>'
}
const dealerMenu=[['stock','Уточнить наличие'],['calc','Рассчитать кредит'],['photo','Оценить по Trade-in'],['date','Записаться на тест-драйв'],['chat','Задать вопрос']];
const dealerData=[
 ['Калькулятор автокредита','Рассчитайте платёж по HAVAL Finance: ставка от 4,9%, без первого взноса, срок от 12 до 84 месяцев',1,14],
 ['Оценка Trade-in по фото','Получите фотографии, год выпуска и пробег автомобиля до визита в салон',11,2],
 ['Запись на тест-драйв','Покупатель выбирает модель, день и время. Вам остаётся подтвердить визит',9,10],
 ['Персональное предложение','Подготовьте цену под выбранную комплектацию и способ покупки',5,3],
 ['Квиз по подбору автомобиля','Узнайте, какой автомобиль ищет клиент, сколько готов потратить и когда планирует покупку',2,5],
 ['Акционная форма с таймером','Покажите срок акции и получите имя и телефон покупателя прямо в форме',5,9],
 ['Подборка свайпами','Получите список понравившихся машин и предложите сравнить их в салоне',8,1],
 ['Умная кнопка связи','Объедините вопросы о наличии, кредит, Trade-in и тест-драйв в одном меню',10,2],
 ['Форма с таймером','Покажите новогоднее предложение с обратным отсчётом и получите заявку',5,9]
];
dealerIds.forEach((id,i)=>{
 const [name,benefit,type,pic]=dealerData[i];
 collection21[id]={name,title:name,benefit,type,carImage:'cars/'+pic+'.jpg',sectors:[15],keys:'автодилеры авто автосалон машина автомобиль '+benefit};
});
collection21[34].keys+=' haval хавейл автокредит';
collection21[34].carImage=creditImg28(0);
collection21[35].carImage='cars/geely-monjaro.jpg';
collection21[36].carImage=testDrivePhoto28;
collection21[36].keys+=' chery чери тигго тест-драйв';
collection21[38].carImage=quizPhoto28;
collection21[38].keys+=' exeed эксид подбор';
collection21[37].carImage=offerPhoto28;
collection21[37].keys+=' jetour джетур предложение';
collection21[39].carImage=promoPhoto28;
collection21[39].keys+=' exeed эксид акция';
collection21[40].carImage=swipeCars[0].img;
collection21[40].keys+=' geely джили подборка свайп';
collection21[41].carImage='cars/geely-monjaro.jpg';
collection21[41].keys+=' geely джили связь';
if(collection21[52]) collection21[52].carImage='cars/geely-preface.jpg';
collection21[54]={name:'Форма с таймером',title:'Форма с таймером',benefit:'Покажите новогоднее предложение с обратным отсчётом и получите заявку',type:5,carImage:'cars/haval-jolion.png',sectors:[15],keys:'автодилеры авто новогодняя акция таймер форма скидка haval хавал'};

audiences21[1].push(34,35,37);audiences21[2].push(38,40);audiences21[3].push(36);audiences21[4].push(...dealerIds);audiences21[6].push(39,54);
function loan28(price,deposit,months,rate){
 const r=rate/1200;
 return Math.round((price-deposit)*(r?r/(1-Math.pow(1+r,-months)):1/months))
}
function dealerArt(id){
 const face={
 34:'<span class="pane21"><span>Платёж в месяц · Jolion</span><b>'+loan28(creditModels[0][1],0,60,4.9).toLocaleString('ru-RU')+' ₽</b><i class="line21"></i></span>',
 35:'<b class="trade28">Оценить Trade-in</b><span class="glass21">'+ico21('photo')+' Добавить фото</span>',
 36:'<span class="drive28"><b>Тест-драйв</b><span class="slots21"><i>10:00</i><i>14:00</i><i>18:00</i></span></span>',
 37:'<span class="pane21"><b>Сколько стоит?</b>Получить свою цену ↗</span>',
 38:'<b>Подберите свой EXEED</b><span class="bodies28">'+quizModels.slice(0,3).map(m=>'<span><img src="'+m.img+'">'+m.name.replace('EXEED ','')+'</span>').join('')+'</span>',
 39:'<span class="offer28">EXEED VX<b>Зимний пакет<br>в подарок</b></span><span class="promoClock28" data-clock28>'+promoTime28()+'</span>',
 40:'<span class="like28">× <i>♥</i></span><b>В подборку?</b>',
 41:'<span class="menu21"><b>Чем вам помочь?</b>'+dealerMenu.map(([k,t])=>'<span>'+ico21(k)+t+'</span>').join('')+'</span><img class="avatar21" alt="" src="'+avatar21+'">',
 54:'<span class="offer28 nyBadge54"><small class="nyLights54" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></small>Новогоднее предложение<b>Выгода до конца дня</b></span><span class="promoClock28" data-clock28>'+promoTime28()+'</span>'
 }[id];
 return '<span class="cover cover21" aria-hidden="true"><span class="mini21 auto28 car'+id+'">'+(id===38?'':'<img class="back21" src="'+image21(id)+'">')+face+'</span><span class="try19">Попробовать ↗</span></span>'
}

// Local demo campaign ends at midnight, independent of when the dialog opens.
const deadline28=new Date().setHours(24,0,0,0);
function promoTime28(){
 const left=Math.ceil((deadline28-Date.now())/1000);
 if(left<=0)return '';
 return [Math.floor(left/3600),Math.floor(left/60)%60,left%60].map(n=>String(n).padStart(2,'0')).join(' : ')
}
setInterval(()=>{
 const time=promoTime28();
 document.querySelectorAll('[data-clock28]').forEach(node=>{
  node.textContent=time||'Акция завершена';
  if(!time&&node.closest('.countdown28')){
   node.previousElementSibling.hidden=true;
   node.closest('section').querySelector('form').hidden=true
  }
 })
},1000);
