const id=Number(new URLSearchParams(location.search).get('id'))||1;
const item=store24[id],main=document.querySelector('main');
const get=s=>main.querySelector(s),all=s=>main.querySelectorAll(s);
const cash=n=>n.toLocaleString('ru-RU')+' ₽';
const sizes=['XS','S','M','L','XL'];
const product=i=>'Топ «'+products24[i][0]+'»';
const cta=t=>'<button class="primary">'+t+'</button>';
const email='<label>Электронная почта<input type="email" name="email" required maxlength="80" value="anna@example.com"></label>';
function screen(pic,title,body,note='Демо · Данные остаются в браузере'){
 main.innerHTML=`<aside><img src="${picture24(pic)}" alt="${product(pic)}" draggable="false"></aside>
 <section><div class="eyebrow">MIRA　/　ACTIVEWEAR</div><h1>${title}</h1>${body}<small>${note}</small></section>`;
}
function result(pic,title,details){
 screen(pic,title,'<div class="summary"></div>'+cta('Начать заново'),'Демо · Отправка и оплата отключены');
 get('.summary').textContent=details;get('.primary').onclick=()=>location.reload()
}
function options(values,initial,change){
 const row=get('.row');
 row.innerHTML=values.map((v,i)=>'<button type="button" aria-pressed="'+(initial===i)+'">'+v+'</button>').join('');
 [...row.children].forEach((btn,i)=>btn.onclick=()=>{
  for(const other of row.children)other.setAttribute('aria-pressed',other===btn);
  change(i)
 });
 change(initial)
}
function swipe(){
 let index=0,liked=[];
 function save(){
  if(!liked.length)return result(0,'Подборка пуста','Попробуйте ещё раз. Нажмите ♥ на моделях, которые хотите сохранить.');
  screen(liked[0],'Ваша подборка','<div class="tiles">'+liked.map(i=>'<img alt="'+product(i)+'" src="'+picture24(i)+'" title="'+product(i)+'">').join('')+'</div><form><label>Размер<select>'+sizes.map(s=>'<option>'+s+'</option>').join('')+'</select></label>'+email+cta('Получить подборку')+'</form>');
  get('form').onsubmit=e=>{e.preventDefault();result(liked[0],'Заявка на подборку',liked.map(product).join(', ')+'\nРазмер '+get('select').value+'\n'+get('input').value)}
 }
 function draw(){
  if(index===products24.length)return save();
  screen(index,'Что вам нравится?',`<p>Смахните вправо, чтобы сохранить, или влево, чтобы пропустить.</p>
  <div class="summary"><b>${product(index)} · ${cash(products24[index][2])}</b><br>Модель ${index+1} из ${products24.length}</div>
  <div class="pair"><button>×　Пропустить</button>${cta('♥　Нравится')}</div>
  <button class="back" ${liked.length?'':'disabled'}>Моя подборка · ${liked.length} →</button>`);
  const image=get('aside img');
  function choose(ok){
   if(ok)liked.push(index);
   index++;draw()
  }
  get('.pair button').onclick=()=>choose(false);get('.primary').onclick=()=>choose(true);get('.back').onclick=save;
  let x=null;
  image.onpointerdown=e=>{image.setPointerCapture(e.pointerId);x=e.clientX};
  image.onpointermove=e=>{if(x!==null)image.style.transform='translateX('+(e.clientX-x)+'px) rotate('+(e.clientX-x)/14+'deg)'};
  image.onpointercancel=()=>{x=null;image.style.transform=''};
  image.onpointerup=e=>{if(x===null)return;const d=e.clientX-x;image.onpointercancel();if(Math.abs(d)>45)choose(d>0)}
 }
 draw()
}
function size(){
 const slider=(label,min,max,val)=>`<label><span>${label}<output></output></span><input type="range" min="${min}" max="${max}" value="${val}"></label>`;
 screen(1,'Какой размер выбрать?','<p>Топ «Ангел» · эластичная посадка</p>'+slider('Обхват груди',76,104,90)+slider('Обхват талии',56,84,70)+'<div class="summary" aria-live="polite"></div>'+cta('Выбрать размер'),'Демо · Пример размерной сетки магазина');
 let chosen;
 function update(){
  const [chest,waist]=Array.from(all('input'),(el,i)=>{all('output')[i].textContent=el.value+' см';return +el.value});
  chosen=sizes[[80,86,92,98,104].findIndex(max=>Math.max(chest,waist+20)<=max)];
  get('.summary').textContent='Рекомендуем размер '+chosen;
  get('.primary').textContent='Выбрать '+chosen
 }
 all('input').forEach(el=>el.oninput=update);update();
 get('.primary').onclick=()=>result(1,'Размер выбран',product(1)+' · '+chosen+'\n'+cash(products24[1][2]))
}
function signup(promo){
 const pic=item.pic;
 screen(pic,promo?'−15% на первый заказ':'Сообщить о поступлении',promo?'<p>Оставьте почту, чтобы получить промокод на первую покупку.</p><form>'+email+cta('Получить промокод')+'</form>':
 '<p>Топ «Софт» · гранатовый</p><form><label>Какой размер вы ждёте?</label><div class="row" role="group" aria-label="Размер"></div>'+email+cta('Сообщить мне')+'</form>');
 let chosen;
 if(!promo)options(['XS','S','L'],1,i=>chosen=['XS','S','L'][i]);
 get('form').onsubmit=e=>{e.preventDefault();result(pic,promo?'Ваш промокод':'Запрос на уведомление',(promo?'MIRA15 · скидка 15% на первый заказ':product(pic)+' · размер '+chosen)+'\n'+get('input').value)}
}
function delivery(){
 const extras=[['Спортивные носки',800],['Повязка для волос',500]];
 const basket=new Set();
 screen(4,'До бесплатной доставки','<p>В корзине · топ «Спотлайт» за 4 700 ₽</p><div class="progress"><h2 aria-live="polite"></h2><progress max="5500"></progress>Бесплатно от 5 500 ₽</div>'+extras.map(([name,price])=>'<label class="check">'+name+' · '+cash(price)+'<input type="checkbox"></label>').join('')+cta(''));
 let total;
 function update(){
  total=4700+[...basket].reduce((sum,i)=>sum+extras[i][1],0);
  get('progress').value=total;
  get('h2').textContent=total>=5500?'Доставка бесплатно':'Осталось '+cash(5500-total);
  get('.primary').textContent='К корзине · '+cash(total)
 }
 all('input').forEach((el,i)=>el.onchange=()=>{if(el.checked)basket.add(i);else basket.delete(i);update()});update();
 get('.primary').onclick=()=>result(4,'Ваша корзина',[product(4),...[...basket].map(i=>extras[i][0]),'Товары на '+cash(total),total>=5500?'Доставка бесплатно':'Доставка рассчитывается отдельно'].join('\n'))
}
function demand(){
 let model,chosen;
 const models=[5,0,4],colors=['#624038','#97afc7','#419c80'];
 screen(5,'','<h2></h2><div class="colors">'+colors.map((c,i)=>'<button aria-label="'+product(models[i])+'" style="background:'+c+'"></button>').join('')+'</div><div class="row" role="group" aria-label="Размер"></div><div class="summary" aria-live="polite"></div>'+cta('В корзину'),'Демо · Число покупок условное');
 function pick(i){
  model=models[i];const [, ,price,n]=products24[model];
  get('img').src=picture24(model);get('img').alt=get('h1').textContent=product(model);
  get('h2').textContent=cash(price);
  get('.summary').textContent=n+' '+(n===21?'покупка':'покупки')+' за последние 7 дней';
  if(n===16)get('.summary').textContent='16 покупок за последние 7 дней';
  all('.colors button').forEach((el,j)=>el.setAttribute('aria-pressed',j===i))
 }
 all('.colors button').forEach((el,i)=>el.onclick=()=>pick(i));pick(0);
 options(sizes,2,i=>chosen=sizes[i]);
 get('.primary').onclick=()=>result(model,'Добавлено в корзину',product(model)+' · '+chosen+'\n'+cash(products24[model][2]))
}
({1:swipe,8:demand,16:()=>signup(true),30:size,31:()=>signup(false),32:delivery})[id]();
