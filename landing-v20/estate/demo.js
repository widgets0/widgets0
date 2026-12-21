const estateReviews=['Елена\nНа показе сравнили две планировки и проверили, куда выходят окна.','Артём\nПопросил провести просмотр онлайн. Менеджер показал двор и подъезд по видеосвязи.','Ирина\nПосле встречи прислали планы с размерами комнат, смогли расставить мебель.'];
if(estateIds.includes(start)){
 document.body.classList.add('estate');
 const homeLabel=f=>f.title+' · '+money(f.price);
 const contact=(id,lines,back,cta)=>{
  dealerLead(id,lines,back,cta);
  for(const field of app.querySelectorAll('input')){field.placeholder=field.value;field.value=''}
 };
 const brand='<div class="estateBrand">Парк<small>Жилой комплекс</small></div>';
 const pair=(a,b)=>'<div class="pair">'+a+b+'</div>';
 function mortgage(back,s={price:11400000,deposit:3400000,rate:12,term:2}){
  const years=[5,10,20,30];
  page(63,'Ипотечный калькулятор',range('price','Стоимость',3000000,40000000,s.price,100000,' ₽')+range('deposit','Первый взнос',0,s.price-100000,s.deposit,100000,' ₽')+segmented('term','Срок в годах',years,s.term)+range('rate','Ставка в год',0,35,s.rate,.1,' %')+'<div class="summary" id="amount"></div>'+button('Запросить условия'),{back,hero:brand});
  function update(){
   el('deposit').max=+el('price').value-100000;
   for(const k of ['price','deposit','rate']){
    s[k]=+el(k).value;el(k+'Val').textContent=num(s[k])+el(k).dataset.unit
   }
   const amount=money(loan28(s.price,s.deposit,years[s.term]*12,s.rate));
   el('amount').innerHTML='<b>≈ '+amount+' в месяц</b><small>Без учёта страховок и комиссий</small>';
  }
  app.oninput=update;choice28('term',i=>{s.term=i;update()});update();
  bind28(()=>contact(63,['Ипотека · '+money(s.price),'Взнос '+money(s.deposit)+' · срок '+years[s.term]+' лет',num(s.rate)+'% · '+q28('#amount b').textContent],()=>mortgage(back,s),'Запросить условия'))
 }
 function search(back,s={rooms:2,limit:12,area:'Любой',ready:'Любой',size:35}){
  page(15,'Подберите квартиру',segmented('rooms','Комнат',[1,2,3],s.rooms-1)+range('limit','Бюджет до',7,20,s.limit,.1,' млн ₽')+pair(select('Район','area',['Любой','Центр','Северный']),select('Срок сдачи','ready',['Любой','Сдан','2027','2028']))+range('size','Площадь от',30,85,s.size,1,' м²')+'<div id="results"></div>',{back});
  for(const k of ['area','ready'])q28('[name='+k+']').value=s[k];
  function update(){
   for(const k of ['area','ready'])s[k]=q28('[name='+k+']').value;
   for(const k of ['size','limit']){s[k]=+el(k).value;el(k+'Val').textContent=num(s[k])+el(k).dataset.unit}
   const found=homes.filter(f=>f.rooms===s.rooms&&f.price<=s.limit*1e6&&f.size>=s.size&&['area','ready'].every(k=>s[k]==='Любой'||s[k]===f[k]));
   let i=0;
   function show(){
    const f=found[i];
    q28('aside img').src=f?.image||image21(15);
    if(!f){el('results').innerHTML='<p>Совпадений нет. Измените условия или запросите похожие варианты.</p>'+button('Запросить подбор');return}
    el('results').innerHTML='<div class="result">'+floorPlan(f.rooms)+'<div><b>'+f.name+' · '+f.size+' м² · '+money(f.price)+'</b><br>'+f.area+' · '+f.floor+' этаж · '+f.ready+'</div></div>'+pair('<button id="nextFlat" '+(found.length===1?'disabled':'')+'>'+(found.length===1?'1 вариант':(i+1)+' из '+found.length+' →')+'</button>',button('Выбрать'));
    el('nextFlat').onclick=()=>{i=(i+1)%found.length;show();bind()}
   }
   function bind(){bind28(()=>{
    const f=found[i];collection21[15].estateImage=f?.image||'estate/front.png';
    contact(15,[f?homeLabel(f)+' · '+f.floor+' этаж':'Запрос похожих квартир',s.rooms+' комн. · от '+s.size+' м² · до '+num(s.limit)+' млн ₽','Район · '+s.area+' / Срок сдачи · '+s.ready],()=>search(back,s),'Запросить подбор')
   })}
   show();bind()
  }
  app.oninput=update;choice28('rooms',i=>{s.rooms=i+1;update()});update()
 }
 function visit(back,s={flat:0,date:0,time:1,format:0}){
  const times=['11:00','15:00','18:00'],modes=['Лично','Онлайн'];
  page(64,'Запись на просмотр',select('Квартира','flat',homes.map(f=>f.title))+segmented('format','Формат',modes,s.format)+select('Желаемая дата','date',dates)+segmented('time','Время · МСК',times,s.time)+button('Оставить заявку'),{back});
  for(const k of ['time','format'])choice28(k,i=>s[k]=i);
  for(const k of ['date','flat']){
   const pick=q28('[name='+k+']');pick.selectedIndex=s[k];
   pick.onchange=()=>{s[k]=pick.selectedIndex;q28('aside img').src=s.flat===0?'estate/garden.png':homes[s.flat].image};pick.onchange()
  }
  bind28(()=>{const f=homes[s.flat];collection21[64].estateImage=q28('aside img').src;contact(64,['Просмотр · '+homeLabel(f),modes[s.format]+' · '+dates[s.date]+' · '+times[s.time]+' МСК','Время требует подтверждения'],()=>visit(back,s),'Запросить просмотр')})
 }
 function brochure(back){
  page(65,'Презентация ЖК «Парк»','<p>Посмотрите двор, сравните две планировки и цены. PDF · 3 страницы.</p><form>'+input('Имя','client','','pattern=".*\\S.*" maxlength="50"')+input('Электронная почта','email','','type="email" placeholder="name@example.com"')+'<label class="check consent28"><input id="consent28" type="checkbox" required><span>Согласен на обработку персональных данных</span></label>'+button('Получить презентацию')+'</form>',{back,hero:brand});
  q28('form').onsubmit=e=>{
   e.preventDefault();const {client,email}=e.target.elements;
   page(65,'Презентация готова','<div class="summary"></div><p>Демо · Письмо не отправлено. Скачайте материал здесь.</p><a class="primary" download="Парк.pdf" href="estate/park.pdf">Скачать PDF ↓</a>',{back:()=>brochure(back)});
   q28('.summary').textContent='ЖК «Парк» · Запрос презентации\n'+client.value+' · '+email.value
  }
 }
 function swipe(){
  let pos=0;const liked=[];
  function save(){
   if(!liked.length){page(66,'Подборка пуста','<p>Смахните вправо, чтобы сохранить квартиру.</p>'+button('Начать заново'));bind28(swipe);return}
   collection21[66].estateImage=liked[0].image;
   contact(66,['Моя подборка',...liked.map(homeLabel)],()=>{pos--;if(liked.at(-1)===homes[pos])liked.pop();draw()},'Получить подборку')
  }
  function draw(){
   if(pos===homes.length)return save();
   const f=homes[pos];collection21[66].estateImage=f.image;
   page(66,f.title,'<p>'+f.area+' район · '+f.floor+' этаж · '+f.ready+'</p><h2>'+money(f.price)+'</h2><p>'+(pos+1)+' из '+homes.length+' · Смахните фото вправо, чтобы сохранить квартиру, или влево, чтобы пропустить.</p>'+pair('<button id="skip">Пропустить</button>',button('♥ В избранное'))+'<button id="save28" '+(!liked.length?'disabled':'')+'>Моя подборка · '+liked.length+'</button>');
   const img=q28('aside img');img.draggable=false;
   function choose(ok){if(ok)liked.push(f);pos++;draw()}
   el('skip').onclick=()=>choose(false);bind28(()=>choose(true));el('save28').onclick=save;
   let x=null;
   img.onpointerdown=e=>{img.setPointerCapture(e.pointerId);x=e.clientX};
   img.onpointermove=e=>{if(x!==null)img.style.transform='translateX('+(e.clientX-x)+'px)'};
   img.onpointercancel=()=>{x=null;img.style.transform=''};
   img.onpointerup=e=>{if(x===null)return;const d=e.clientX-x;img.onpointercancel();if(Math.abs(d)>42)choose(d>0)}
  }draw()
 }
 function appraisal(s={address:'',size:'',rooms:'2',finish:'Хорошее',files:[]}){
  page(67,'Оценка квартиры','<form>'+input('Город, улица и дом','address','','placeholder="Москва, ул. Лесная, 12" pattern=".*\\S.*" maxlength="100"')+pair(input('Площадь, м²','size','','type="number" min="5" max="2000" step="0.1"'),select('Комнат','rooms',['Студия','1','2','3','4','5+']))+select('Состояние','finish',['Без отделки','Нужен ремонт','Хорошее','После ремонта'])+'<label class="uploadRE">＋ Добавить до 5 фото<input type="file" multiple accept="image/jpeg,image/png,image/webp"></label><div id="photosRE"></div>'+'<label class="check consent28"><input id="consent28" type="checkbox" required><span>Согласен на обработку персональных данных</span></label>'+button('Запросить оценку')+'</form>');
  const form=q28('form'),file=q28('[type=file]'),fields=['address','rooms','finish','size'];
  for(const k of fields)form.elements[k].value=s[k];
  const urls=[];
  function clear(){urls.splice(0).forEach(u=>URL.revokeObjectURL(u))}
  function paint(){
   clear();el('photosRE').replaceChildren();
   s.files.forEach((f,i)=>{
    const b=document.createElement('button');b.type='button';b.title='Удалить '+f.name;
    const url=URL.createObjectURL(f);urls.push(url);b.innerHTML='<img src="'+url+'" alt="">×';
    b.onclick=()=>{s.files.splice(i,1);paint()};el('photosRE').append(b)
   })
  }
  file.onchange=()=>{s.files.push(...[...file.files].filter(f=>['image/png','image/jpeg','image/webp'].includes(f.type)).slice(0,5-s.files.length));file.value='';paint()};paint();
  form.onsubmit=e=>{
   e.preventDefault();clear();for(const k of fields)s[k]=form.elements[k].value;
   contact(67,['Оценка перед продажей · '+s.address,s.size+' м² · Комнат — '+s.rooms+' · '+s.finish,'Фотографий · '+s.files.length],()=>appraisal(s),'Запросить оценку')
  }
 }
 function offer(){
  document.body.classList.add('salon');
  app.className='spa30';app.dataset.style='b';
  app.innerHTML='<div class="ritual"><div class="scene"><img src="'+image21(68)+'" alt=""><div class="wordmark">ЖК «Парк»</div></div><div class="deadline" role="timer"><span>До конца акции</span><div class="digits">'+['ч','мин','сек'].map(u=>'<div><b>00</b><small>'+u+'</small></div>').join('')+'</div></div><section><h1>Отделка в подарок</h1><p>Оставьте заявку до полуночи. Покажем квартиры с готовой отделкой в ЖК «Парк», которые участвуют в акции.</p>'+demo+'</section></div>';
  form29(68,['ЖК «Парк» · Отделка в подарок'],'Получить предложение',()=>!!promoTime28());
  const timer=q28('.deadline'),digits=timer.querySelectorAll('b');
  function tick(){
   if(!timer.isConnected)return clearInterval(interval);
   const t=promoTime28();if(!t){timer.textContent='Акция завершена';q28('form').hidden=true;clearInterval(interval);return}
   t.split(' : ').forEach((v,i)=>digits[i].textContent=v)
  }
  const interval=setInterval(tick,1000);tick()
 }
 function menu(){
  smart(false,{role:'Менеджер отдела продаж',brand:'Парк<small>Жилой комплекс</small>',image:image21(69),menu:[['stock','Подобрать квартиру'],['calc','Рассчитать ипотеку'],['date','Записаться на просмотр'],['doc','Получить презентацию'],['chat','Задать вопрос']],route:i=>{
   if(i<4)return [search,mortgage,visit,brochure][i](menu);
   page(69,'Ваш вопрос',text('Сообщение','question','Какие квартиры есть с террасой?'),{back:menu});
   const field=q28('textarea');field.required=true;
   const lines=['ЖК «Парк»'];form29(69,lines,'Задать вопрос',()=>{if(!field.value.trim()){field.value='';field.reportValidity();return false}lines.push(field.value.trim());return true})
  }})
 }
 function alertPrice(){
  const f=homes[0];collection21[70].estateImage=f.image;
  page(70,f.title,'<p>'+f.area+' район · '+f.floor+' этаж</p><h2>'+money(f.price)+'</h2><button class="primary" id="bell">'+bellIcon+' Следить за ценой</button><div id="notice" hidden><p>На какую почту сообщить, если квартира подешевеет?</p><form>'+input('Электронная почта','email','','type="email" placeholder="name@example.com"')+'<label class="check consent28"><input id="consent28" type="checkbox" required><span>Согласен на обработку персональных данных</span></label>'+button('Сообщить о снижении')+'</form></div>');
  el('bell').onclick=()=>{el('notice').hidden=false;el('bell').hidden=true;q28('input').focus()};
  q28('form').onsubmit=e=>{
   e.preventDefault();const email=q28('input').value;
   page(70,'Пример подписки','<div class="summary"></div><p>Демо · Отслеживание цены и уведомления не включены.</p>',{back:alertPrice});
   q28('.summary').textContent=homeLabel(f)+'\nСнижение цены · '+email
  }
 }
 ;({63:mortgage,15:search,64:visit,65:brochure,66:swipe,67:appraisal,68:offer,69:menu,70:alertPrice,71:()=>rating23(false,false,true)})[start]()
}
