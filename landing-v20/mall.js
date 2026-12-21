const id=Number(new URLSearchParams(location.search).get('id'));
const direct=[1,3,18].includes(id);
if(direct)document.body.classList.add('direct');
const retail=retail25[id],$=s=>document.querySelector(s),box=$('dialog'),main=$('main'),slot=$('#slot'),dock=$('#dock');
const cash=n=>n.toLocaleString('ru-RU')+' ₽';
const names={
 3:['Ваниль и мускус','Кедр и дым','Белый чай','Инжир и мёд','Хвоя и бергамот'],
 18:['Сыворотка Lumière','Крем Éclat','Масло Rosée'],
 4:['Диван Moss','Кресло Ivory','Стол Line','Диван Loft']
};
const list=id===1||id===16?products24.map(([name,,price])=>['Топ «'+name+'»',price]):
 names[id===20?4:id].map((name,i)=>[name,({3:[2100,2300,1900,2100,2400],4:[58000,19000,32000,74000],18:[2400,1900,2200],20:[58000,19000,32000,74000]})[id][i]]);
const photo=i=>`<img class="p${i}" draggable="false" alt="${list[i][0]}" src="${visual25(id,i)}">`;
const primary=t=>`<button class="primary">${t}</button>`;
const email='<label>Электронная почта<input type="email" required value="anna@example.com" maxlength="80"></label>';
let sale=false,selected=2,large=false;
$('header strong').textContent=retail.brand;
document.body.dataset.shop=id;
function price(i){if(id===3&&large)return cash(list[i][1]+900);return sale?'<s>'+cash(list[i][1])+'</s> '+cash(Math.round(list[i][1]*[.8,.7,.6,.6,.8,.7][i])):cash(list[i][1])}
function modal(title,body,hero='',cls=''){
 box.className=cls;
 if(direct)document.body.classList.add('direct');
 $('#content').innerHTML=hero+'<section><h2 id="title" tabindex="-1">'+title+'</h2>'+body+'</section>';
 if(!box.open)box.showModal();
 $('#title').focus({preventScroll:true});
 box.scrollTop=0
}
function showStore(){
 document.body.classList.remove('direct');
 box.close()
}
box.addEventListener('cancel',e=>{
 if(document.body.classList.contains('direct')){
  e.preventDefault();parent.postMessage({type:'widgets0:close'},'*')
 }
});
$('.close').onclick=()=>box.close();
box.onclick=e=>{const r=box.getBoundingClientRect();if(e.target===box&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))box.close()};
function finish(title,details){
 modal(title,'<div class="summary"></div><small>Демонстрация · Данные не отправлены</small>'+primary(direct?'Попробовать ещё раз':'Вернуться в магазин'));
 $('.summary').textContent=details;$('.primary').onclick=()=>direct?location.reload():box.close()
}
function grid(){
 large=false;
 main.innerHTML='<h1>'+(sale?'Распродажа · до −40%':retail.category)+'</h1><div class="goods">'+list.map(([name],i)=>`<button>${photo(i)}<strong>${name}</strong><span>${price(i)}</span></button>`).join('')+'</div>';
 main.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>detail(i))
}
function detail(i){
 selected=i;
 main.innerHTML=`<button class="back">← В каталог</button><div class="detail">${photo(i)}<div><p>${retail.category}${id===3?(large?' · 300 г':' · 150 г'):''}</p><h1>${list[i][0]}</h1><h2>${price(i)}</h2><button class="add">В корзину</button></div></div>`;
 $('.back').onclick=grid;$('.add').onclick=()=>finish('В корзине',list[i][0]+(id===3?(large?' · 300 г':' · 150 г'):'')+' · '+$('.detail h2').innerText)
}
function launch(text,fn){
 dock.innerHTML='<button>'+text+'</button>';dock.firstChild.onclick=fn
}
function promo(){
 modal('До −40%','<p>На топы из летней коллекции</p>'+primary('Смотреть товары со скидкой'),' <div class="portrait">'+photo(3)+'</div>','split');
 $('.primary').onclick=()=>{box.close();sale=true;grid();dock.replaceChildren()}
}
function scratch(){
 modal('Ваш подарок','<p>Сотрите защитный слой, чтобы узнать, что достанется вам.</p><div class="ticket"><b>Миниатюра сыворотки<br>к заказу</b><canvas width="600" height="210" aria-hidden="true"></canvas></div><div class="gift">'+primary('Показать без стирания')+'<form>'+email+primary('Получить код')+'</form><div class="giftCode" role="status"><b>Ваш код · GLOW</b><small>Демо · Письмо не отправлено</small></div></div>',photo(0),'beauty');
 const gift=$('.gift');
 gift.dataset.view='start';
 const canvas=$('canvas'),ctx=canvas.getContext('2d'),g=ctx.createLinearGradient(0,0,600,200);
 ['#b2afb0','#fcf8f3','#b7b4b1','#eee4dc'].forEach((c,i)=>g.addColorStop(i/3,c));
 ctx.fillStyle=g;ctx.fillRect(0,0,600,210);ctx.fillStyle='#414043';ctx.font='bold 31px Arial';ctx.textAlign='center';ctx.fillText('✦  Сотрите здесь  ✦',300,117);
 ctx.globalCompositeOperation='destination-out';ctx.lineCap='round';ctx.lineWidth=66;
 let last=null;
 function reveal(){
  if(!canvas.isConnected)return;
  canvas.remove();
  $('#content p').textContent='Куда прислать код на подарок?';
  gift.dataset.view='email';
  $('form').onsubmit=e=>{
   e.preventDefault();
   $('#content p').textContent='Покажите код при оформлении заказа.';
   gift.dataset.view='code'
  }
 }
 $('.gift > button').onclick=reveal;
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);last=null;rub(e)};
 canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId))rub(e)};
 function rub(e){
  const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*600/r.width,y=(e.clientY-r.top)*210/r.height;
  ctx.beginPath();ctx.moveTo(...(last||[x,y]));ctx.lineTo(x+.1,y);ctx.stroke();last=[x,y];
  const pixels=ctx.getImageData(0,0,600,210).data;
  let cleared=0;for(let i=3;i<pixels.length;i+=100)if(!pixels[i])cleared++;
  if(cleared>pixels.length/100*.24)reveal()
 }
}
function swipe(){
 let i=0;const likes=[];
 function done(){
  if(!likes.length)return finish('Подборка пуста','Отметьте сердцем модели, которые хотите сохранить.');
  modal('Ваша подборка','<div class="thumbs">'+likes.map(photo).join('')+'</div><form><label>Размер<select><option>XS</option><option>S</option><option selected>M</option><option>L</option><option>XL</option></select></label>'+email+primary('Получить подборку')+'</form>');
  $('form').onsubmit=e=>{e.preventDefault();finish('Пример заявки',likes.map(j=>list[j][0]).join(', ')+'\nРазмер '+$('select').value+'\n'+$('input').value)}
 }
 function draw(){
  if(i===list.length)return done();
  modal('Что вам нравится?',`<p>${list[i][0]} · ${price(i)}</p><small>Влево — пропустить, вправо — сохранить</small><div class="pair"><button>× Пропустить</button>${primary('♥ Нравится')}</div><button class="saved" ${likes.length?'':'disabled'}>Моя подборка · ${likes.length} →</button>`,'<div class="portrait">'+photo(i)+'</div>','split pick');
  const img=$('.portrait img');
  function choose(ok){if(ok)likes.push(i);i++;draw()}
  $('.pair button').onclick=()=>choose(false);$('.primary').onclick=()=>choose(true);$('.saved').onclick=done;
  let x=null;
  img.onpointerdown=e=>{x=e.clientX;img.setPointerCapture(e.pointerId)};
  img.onpointermove=e=>{if(x!==null)img.style.transform='translateX('+(e.clientX-x)+'px) rotate('+(e.clientX-x)/15+'deg)'};
  img.onpointercancel=()=>{img.style.transform='';x=null};
  img.onpointerup=e=>{if(x===null)return;const d=e.clientX-x;img.onpointercancel();if(Math.abs(d)>40)choose(d>0)}
 }
 draw()
}
function clock(){
 const end=end25();
 slot.className='bar25';slot.innerHTML='<span class="discount">−15%</span><span class="until">На мебель до полуночи</span><b></b><button>Получить код ↗</button>';
 function tick(){
  if(Date.now()>=end){slot.remove();clearInterval(timer);box.close();return}
  slot.querySelector('b').textContent=time25(end)
 }
 const timer=setInterval(tick,1000);tick();
 slot.querySelector('button').onclick=()=>{
  modal('Скидка 15% на мебель','<p>Промокод действует сегодня до 23:59 на весь каталог.</p><form>'+email+primary('Получить промокод')+'</form>');
  $('form').onsubmit=e=>{e.preventDefault();finish('Промокод LINO15','Скидка 15% до конца дня\n'+$('input').value)}
 }
}
function quiz(){
 const pictures=[
 ['../demo/widgets/assets/candle-tinder-1.jpg','travel/1611892440504-42a792e24d32.jpg','travel/1507525428034-b723cf961d3e.jpg'],
 ['travel/1566665797739-1674de7a421a.jpg','rooms/1600210492486-724fe5c67fb0.jpg'],
 ['../demo/widgets/assets/candle-tinder-5.jpg','../demo/widgets/assets/candle-tinder-3.jpg']
 ];
 const questions=[['Какой аромат нравится?','Тёплый и сладкий','Древесный','Свежий'],['Куда выбираете свечу?','В спальню','В гостиную'],['Какая насыщенность ближе?','Лёгкая','Выраженная']];
 const answers=[];
 function step(n){
  if(n===3){
   const [taste,room,power]=answers;
   large=!!room;
   const i=[[0,3],[1,4],[2,4]][taste][power];
   const size=room?'300 г':'150 г';
   const description=questions[1][room+1]+' · '+size+' · '+price(i);
   modal(list[i][0],`<p>${description}</p><form><p>Оставьте контакты, чтобы консультант подтвердил наличие и помог с заказом.</p>
   <label>Имя<input name="customer" required maxlength="60" placeholder="Анна" autocomplete="off"></label>
   <label>Телефон<input type="tel" inputmode="tel" name="phone" maxlength="24" required placeholder="+7 (___) ___-__-__" autocomplete="off"></label>
   ${primary('Уточнить наличие')}</form>
   <button class="back productLink">Открыть товар ↗</button><small>Демо · Данные остаются в браузере</small>`,
   '<div class="portrait">'+photo(i)+'</div>','split lead27');
   $('.productLink').onclick=()=>{showStore();detail(i)};
   const form=$('form'),{customer,phone}=form.elements;
   for(const field of [customer,phone])field.oninput=()=>field.setCustomValidity('');
   form.onsubmit=e=>{
    e.preventDefault();
    const digits=phone.value.replace(/\D/g,'');
    if(!customer.value.trim())customer.setCustomValidity('Введите имя');
    if(!/^[+0-9 ()-]+$/.test(phone.value)||digits.length<10||digits.length>15)phone.setCustomValidity('Проверьте номер телефона');
    if(!form.reportValidity())return;
    finish('Пример заявки',[list[i][0]+' · '+size+' · '+price(i),...answers.map((answer,n)=>questions[n][answer+1]),customer.value.trim()+' · '+phone.value.trim()].join('\n'))
   };
   return
  }
  const [title,...options]=questions[n];
  const optionsHtml=options.map((t,i)=>`<button class="answer" aria-pressed="${answers[n]===i}"><img src="${pictures[n][i]}" alt=""><span>${t}<i>↗</i></span></button>`).join('');
  modal(title,`<div class="answers">${optionsHtml}</div><div class="foot">${n?'<button class="back">← Назад</button>':''}<small>Выберите один вариант</small></div>`,
   `<div class="step"><b>LUME</b><span>Вопрос ${n+1} из 3</span></div><progress value="${n+1}" max="3"></progress>`,'quiz');
  box.querySelectorAll('.answer').forEach((b,i)=>b.onclick=()=>{answers[n]=i;step(n+1)});
  if(n)box.querySelector('.back').onclick=()=>step(n-1)
 }
 step(0)
}

if(id===16){grid();launch('Акция · до −40%',promo);promo()}
if(id===18)scratch();
if(id===1)swipe();
if(id===4){grid();clock()}
if(id===3){
 slot.className='inline25';
 slot.innerHTML='<span>Какой аромат вам подойдёт?</span><button>Пройти квиз →</button>';
 slot.querySelector('button').onclick=quiz;
 quiz()
}
