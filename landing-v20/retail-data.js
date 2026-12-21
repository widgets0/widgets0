const retail25={
 16:{name:'Акционная форма с фото',copy:'Ведите покупателей из каталога прямо в подборку товаров со скидкой',brand:'MIRA',category:'Спортивные топы',face:'<b>До −40%</b>на летнюю коллекцию<span>Смотреть акцию ↗</span>'},
 18:{name:'Скретч-карта с подарком',copy:'Предложите стереть защитный слой и оставить почту для получения подарка',brand:'NÉA',category:'Уход за кожей',face:'<b>Ваш подарок</b><span>✦　Сотрите здесь　✦</span>'},
 1:{name:'Подборка свайпами',copy:'Соберите понравившиеся модели и получите запрос с размером покупателя',brand:'MIRA',category:'Спортивные топы',face:'<b>Что вам нравится?</b><span>× <em>♥</em></span>'},
 4:{name:'Акция с таймером',copy:'Закрепите срок акции над каталогом и выдайте промокод до её окончания',brand:'LINO',category:'Мебель для дома',face:'Скидка 15% на мебель<b>00 : 00 : 00</b>'},
 3:{name:'Квиз по подбору товара',copy:'Помогите покупателю выбрать товар и получите заявку с его предпочтениями',brand:'LUME',category:'Ароматические свечи',face:'<b>Ваш аромат</b><span>Подобрать за 3 шага ↗</span>'},
 20:{name:'Умная кнопка связи',copy:'Получайте вопрос о наличии или доставке вместе с названием товара',brand:'LINO',category:'Мебель для дома',face:'<b>Чем помочь?</b><span>Уточнить наличие　↗</span><span>Узнать о доставке　↗</span><span>Задать вопрос　　　↗</span>'}
};
const room25=['1555041469-a586c61ea9bc','1567538096630-e0c55bd6374c','1600607687920-4e2a09cf159d','1600210492486-724fe5c67fb0'];
function visual25(id,index=0){
 if(id===1||id===16)return picture24(index);
 if(id===18)return 'nea.svg';
 if(id===3)return 'lume-'+index+'.svg';
 return 'rooms/'+room25[index]+'.jpg'
}
function end25(){
 const end=new Date();end.setHours(24,0,0,0);return +end
}
function time25(end){
 const left=Math.max(0,Math.floor((end-Date.now())/1000));
 return [Math.floor(left/3600),Math.floor(left/60)%60,left%60].map(n=>String(n).padStart(2,'0')).join(' : ')
}
function retailCard(id){
 if(id===33)return `<article><button data-demo="33">${preview21(id)}<span class="caption"><strong>Калькулятор стоимости</strong><small>Покупатель узнаёт стоимость товара с учётом размеров, материалов и дополнительных опций</small></span></button></article>`;
 if(id===12)return `<article><button data-demo="12">${shopRatingCover25()}<span class="caption"><strong>Рейтинг на Яндекс Картах</strong><small>Покажите оценку и отзывы прямо на сайте</small></span></button></article>`;
 if(id===52)return `<article><button data-demo="52">${shopMessengersCover25()}<span class="caption"><strong>Мессенджеры</strong><small>Дайте клиенту выбрать удобный канал связи</small></span></button></article>`;
 const x=retail25[id];
 if(id===3){
  const pics=['../demo/widgets/assets/candle-tinder-1.jpg','travel/1611892440504-42a792e24d32.jpg','travel/1507525428034-b723cf961d3e.jpg'];
  return `<article><button data-demo="3"><span class="cover cover21"><span class="mini21 quizCover26" aria-hidden="true"><span>LUME　·　1 из 3</span><b>Какой аромат нравится?</b><span class="scents26">${pics.map((src,i)=>'<span><img src="'+src+'" alt="">'+['Сладкий','Древесный','Свежий'][i]+'</span>').join('')}</span></span><span class="try19">Попробовать ↗</span></span><span class="caption"><strong>${x.name}</strong><small>${x.copy}</small></span></button></article>`
 }
 if(id===20){
  const inner=preview21(20,shopMenu26,'rooms/'+shopPhoto26+'.jpg');
  return `<article><button data-demo="20">${inner}<span class="caption"><strong>${x.name}</strong><small>${x.copy}</small></span></button></article>`
 }
 return `<article><button data-demo="${id}"><span class="cover cover21"><span class="mini21 shop25 shop${id}" aria-hidden="true"><img src="${visual25(id,({16:3,4:3,20:2})[id]||0)}" alt=""><span class="label25">${x.face}</span></span><span class="try19">Попробовать ↗</span></span><span class="caption"><strong>${x.name}</strong><small>${x.copy}</small></span></button></article>`
}
