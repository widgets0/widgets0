const products24=[
 ['Импульс','impuls-goluboy',4900,21],['Ангел','angel-white',5600,18],['Софт','soft-red',4200,27],['Эстела','estela-malina',4500,14],['Спотлайт','spotlight-green',4700,24],['Тонус','tonus-coffee',5300,16]
];
const picture24=i=>'../demo/widgets/assets/fvsport-tinder/top-'+products24[i][1]+'.jpg';
const store24={
 1:{name:'Подборка свайпами',copy:'Узнайте, какие модели понравились покупателю, и предложите их в нужном размере',pic:0,face:'<b>Что вам нравится?</b><span class="swipes24">× <em>♥</em></span>'},
 30:{name:'Подбор размера',copy:'Помогите выбрать размер по меркам прямо в карточке товара',pic:1,face:'<b>Ваш размер</b><span class="sizes24">XS　S　<em>M</em>　L</span>'},
 31:{name:'Уведомление о поступлении',copy:'Соберите контакты тех, кто ждёт конкретную модель и размер',pic:2,face:'<b>Нет размера S?</b><span>Сообщить о поступлении ↗</span>'},
 16:{name:'Скидка на первый заказ',copy:'Предложите промокод в обмен на электронную почту покупателя',pic:3,face:'<b>−15%</b>на первый заказ<span>Получить код ↗</span>'},
 32:{name:'До бесплатной доставки',copy:'Покажите, сколько осталось до бесплатной доставки, и предложите дополнить корзину',pic:4,face:'Бесплатная доставка<b>Осталось 800 ₽</b><i class="line21"></i>'},
 8:{name:'Счётчик покупок',copy:'Покажите спрос на выбранную модель рядом с кнопкой покупки',pic:5,face:'<b>16 покупок</b>за последние 7 дней'}
};
function storeCard24(id){
 const x=store24[id];
 return `<span class="cover cover21" aria-hidden="true"><span class="mini21 retail24 r${id}"><img loading="lazy" src="${picture24(x.pic)}" alt=""><span class="pane21">${x.face}</span></span><span class="try19">Попробовать ↗</span></span>`
}
if(typeof audiences21!=='undefined'){
 audiences21[2].push(30);audiences21[4].push(31);audiences21[5].push(31,32);audiences21[6].push(32)
}
