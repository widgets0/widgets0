const start=Number(new URLSearchParams(location.search).get('id'));
const el=id=>document.getElementById(id);
const app=el('app');
const demo='<small>Демо · Данные остаются в браузере</small>';
const money=v=>Math.round(v).toLocaleString('ru-RU')+' ₽';
const num=v=>Number(v).toLocaleString('ru-RU');
const button=label=>'<button class="primary">'+label+ico21('arrow')+'</button>';
const input=(title,name,value='',attr='')=>'<label>'+title+'<input required name="'+name+'" value="'+value+'" '+attr+'></label>';
const select=(title,name,values)=>'<label>'+title+'<select name="'+name+'">'+values.map(x=>'<option>'+x+'</option>').join('')+'</select></label>';
const text=(title,name,placeholder)=>'<label>'+title+'<textarea name="'+name+'" placeholder="'+placeholder+'" maxlength="600" rows="2"></textarea></label>';
const dates=Array.from({length:6},(_,i)=>{const d=new Date();d.setDate(d.getDate()+i+1);return d.toLocaleDateString('ru-RU',{weekday:'short',day:'numeric',month:'long'})});
function page(id,title,content,{back,compact=false,hero=''}={}){
 app.oninput=null;
 app.className=(compact?'compact ':'')+'work'+id;
 app.innerHTML=`<aside><img alt="" src="${image21(id)}">${hero}</aside><section>${back?'<button class="back">← Назад</button>':''}<h1>${title}</h1>${content}${demo}</section>`;
 if(back)app.querySelector('.back').onclick=back;
 window.scrollTo(0,0);
}
function connect(id,details,back,action='Оставить заявку',file=false){
 page(id,file?'Сохраните смету':'Как с вами связаться?',`<div class="summary"></div>
 <form>${input('Имя','client','Анна','maxlength="50" pattern=".*\\S.*"')}${file?input('Электронная почта','contact','anna@example.com','type="email"'):input('Телефон или Telegram','contact','@anna_demo','maxlength="80" pattern=".*\\S.*"')}<label class="check consent28"><input id="consent28" type="checkbox" required><span>Согласен на обработку персональных данных</span></label>${button(file?'Подготовить смету':action)}</form>`,{back,compact:true});
 app.querySelector('.summary').textContent=details;
 app.querySelector('form').onsubmit=e=>{
  e.preventDefault();
  const data=Object.fromEntries(new FormData(e.target));
  const result=details+'\n'+data.client+' · '+data.contact;
  page(id,file?'Смета готова':'Пример заявки в Telegram','<div class="summary"></div>'+(file?'<a class="download" download="Смета-Olly.txt">'+ico21('save')+'Скачать смету</a><p>Это пример. Письмо не отправлено.</p>':'<p>Заявка демонстрационная. Отправка отключена.</p>')+'<button id="restart">Начать заново</button>',{compact:true});
  app.querySelector('.summary').textContent=result;
  if(file)app.querySelector('a').href='data:text/plain;charset=utf-8,'+encodeURIComponent('Предварительная смета · Olly\n'+details+'\nДемонстрационные тарифы');
  el('restart').onclick=()=>location.reload()
 }
}
function range(id,label,min,max,value,step=1,unit=''){
 return `<label><span>${label}<output id="${id}Val"></output></span><input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${value}" data-unit="${unit}"></label>`
}
function segmented(id,label,options,initial){
 return '<div><label>'+label+'</label><div class="row" role="group" aria-label="'+label+'" id="'+id+'">'+options.map((name,i)=>'<button aria-pressed="'+(initial===i)+'">'+name+'</button>').join('')+'</div></div>'
}
function calculators(id,back,state={}){
 const kitchen=id===24,flat=id===25;
 const title=collection21[id].title;
 const fields=kitchen?
  range('size','Длина кухни',1.5,7,state.size??3.2,.1,' м')+
  segmented('layout','Планировка',['Прямая','Угловая','П-образная'],state.layout??1)+
  segmented('finish','Материал фасадов',['ЛДСП','МДФ','Шпон'],state.finish??1)
  :flat?range('size','Площадь квартиры',20,180,state.size??55,1,' м²')+
  segmented('finish','Вид ремонта',['Косметический','Капитальный','Дизайнерский'],state.finish??1)+
  '<label class="check">Включить материалы<input id="extra" type="checkbox" '+(state.extra===false?'':'checked')+'></label>'
  :'<div class="pair">'+range('width','Ширина',60,250,state.width??140,5,' см')+range('height','Высота',60,230,state.height??150,5,' см')+'</div>'+
  range('size','Количество окон',1,12,state.size??2)+segmented('finish','Профиль',['Стандарт','Тёплый','Премиум'],state.finish??1)+
  '<label class="check">Включить монтаж<input id="extra" type="checkbox" '+(state.extra===false?'':'checked')+'></label>';
 page(id,title,fields+'<div class="totals"></div>'+button('Запросить точную смету')+'<button class="back" id="keep">Сохранить расчёт ↓</button>',{back,hero:'<div>Предварительно<b id="price"></b><small>Расчёт по примерным тарифам</small></div>'});
 let summary='';
 function update(){
  app.querySelectorAll('input[type=range]').forEach(x=>{state[x.id]=+x.value;el(x.id+'Val').textContent=num(x.value)+x.dataset.unit});
  app.querySelectorAll('.row').forEach(row=>state[row.id]=[...row.children].findIndex(x=>x.getAttribute('aria-pressed')==='true'));
  state.extra=el('extra')?.checked;
  const {size,finish,layout,width,height,extra}=state;
  const chosen=el('finish').children[finish].textContent;
  let rows,header;
  if(kitchen){
   header=el('layout').children[layout].textContent+' кухня · '+num(size)+' м · '+chosen;
   rows=[['Корпус и фасады',size*[65000,85000,110000][finish]],['Столешница',size*15000],['Сборка',[12000,20000,32000][layout]]]
  }else if(flat){
   header='Ремонт · '+size+' м² · '+chosen;
   rows=[['Работы',size*[5500,11000,19000][finish]],['Материалы',extra?size*[3000,7000,12500][finish]:0]]
  }else{
   header='Окна · '+width+' × '+height+' см · '+size+' шт. · '+chosen;
   rows=[['Изготовление',Math.round(width*height/10000*[13000,17000,21000][finish]*size)],['Монтаж',extra?size*6300:0]]
  }
  const total=money(rows.reduce((sum,[,v])=>sum+Math.round(v),0));
  const values=rows.map(([key,v])=>[key,v?money(v):'Не включены']);
  values.push(['Предварительно',total]);
  el('price').textContent=total;
  app.querySelector('.totals').innerHTML=values.map(([k,v])=>'<div>'+k+'<b>'+v+'</b></div>').join('');
  summary=header+'\n'+values.map(([k,v])=>k+' — '+v).join('\n')
 }
 app.oninput=update;
 app.querySelectorAll('.row button').forEach(btn=>btn.onclick=()=>{for(const other of btn.parentElement.children)other.setAttribute('aria-pressed',other===btn);update()});
 update();
 const proceed=save=>{connect(id,summary,()=>calculators(id,back,state),'Запросить смету',save)};
 app.querySelector('.primary').onclick=()=>proceed(false);el('keep').onclick=()=>proceed(true)
}
function saved(){
 const details='Угловая кухня · 3,2 м · МДФ\nКорпус и фасады — 272 000 ₽\nСтолешница — 48 000 ₽\nСборка — 20 000 ₽\nПредварительно — 340 000 ₽';
 page(22,collection21[22].title,'<p>Сохраните комплектацию и цены, чтобы сравнить варианты позже.</p><div class="summary">'+details+'</div>'+button('Сохранить смету')+'<button id="change">Изменить параметры</button>');
 el('change').onclick=()=>calculators(24,saved);
 app.querySelector('.primary').onclick=()=>connect(22,details,saved,'',true)
}
function detailsForm(id,back,old={},files=[]){
 const trade=id===35,photo=id===19||trade,quote=id===23,visit=id===21;
 const upload=`<div class="attachBox"><label class="upload">${ico21(photo?'photo':'doc')}${photo?'Добавить фотографии':'Прикрепить спецификацию'}<small>${photo?'JPG, PNG, WebP':'PDF, XLS, XLSX, CSV'} · до 3 файлов по 10 МБ</small><input type="file" id="attach" multiple accept="${photo?'.jpg,.jpeg,.png,.webp':'.pdf,.xls,.xlsx,.csv'}"></label><button type="button" class="back" id="sample">Использовать пример</button></div><div id="files"></div><div id="error" role="alert"></div>`;
 const schedule='<div class="pair">'+select('Желаемый день','Дата',dates)+select('Время','Время',['10:00','14:00','18:00'])+'</div>';
 const fields=trade?input('Ваш автомобиль','Автомобиль','Kia Sportage','maxlength="60"')+'<div class="pair">'+input('Год выпуска','Год','2020','type="number" min="1950" max="'+new Date().getFullYear()+'"')+input('Пробег, км','Пробег','64000','type="number" min="0" max="3000000"')+'</div>'+input('На какой автомобиль хотите обменять?','Хочу обменять на','Geely Monjaro','maxlength="60"')+upload:photo?upload+select('Что нужно почистить?','Предмет',['Диван','Кресло','Матрас','Ковёр'])+text('Комментарий мастеру','Комментарий','Например, пятно от кофе на велюре'):
 quote?upload+'<div class="pair">'+input('Объём поставки','Объём','50 кресел','maxlength="60"')+input('Город','Город','Казань','maxlength="70"')+'</div>'+select('Желаемый срок','Поставка',['В течение недели','В течение месяца','В следующем квартале']):
 visit?select('Что замерить?','Замер',['Кухня','Шкаф','Окна','Гардеробная'])+input('Адрес выезда','Адрес','Москва, ул. Садовая, 10','maxlength="130"')+schedule:
 text('Ваш вопрос','Вопрос','Например, можно ли заменить столешницу?').replace('<textarea','<textarea required');
 const copy=trade?'Пришлите фото автомобиля. Менеджер уточнит стоимость до визита в салон.':photo?'Мастер оценит объём работ по фото и уточнит стоимость до выезда.':quote?'Добавьте список товаров, чтобы поставщик рассчитал цену и срок доставки.':visit?'Специалист подтвердит дату и время выезда.':'Менеджер получит вопрос вместе с вашими контактами.';
 page(id,id===20?'Задайте вопрос':collection21[id].title,'<p>'+copy+'</p><form>'+fields+'<label class="check consent28"><input id="consent28" type="checkbox" required><span>Согласен на обработку персональных данных</span></label>'+button('Продолжить')+'</form>',{back,compact:true});
 const form=app.querySelector('form');
 for(const [k,v] of Object.entries(old))form.elements.namedItem(k).value=v;
 const urls=[];
 function clear(){urls.splice(0).forEach(url=>URL.revokeObjectURL(url))}
 function list(){
  clear();el('files').replaceChildren();
  el('sample').hidden=files.length>0;
  app.classList.toggle('attached',files.length>0);
  files.forEach((file,i)=>{
   const row=document.createElement('div');row.className='fileRow';
   if(photo){const img=new Image();img.src=file.example?(trade?'cars/geely-monjaro.jpg':image21(19)):URL.createObjectURL(file);if(!file.example)urls.push(img.src);img.alt='Открыть фото';const zoom=document.createElement('button');zoom.type='button';zoom.className='zoom';zoom.append(img);zoom.onclick=()=>openPhoto23(img.src);row.append(zoom)}
   const name=document.createElement('span');name.textContent=file.name;
   const remove=document.createElement('button');remove.type='button';remove.textContent='×';remove.setAttribute('aria-label','Удалить '+file.name);
   remove.onclick=()=>{files.splice(i,1);el('error').textContent='';list()};
   row.append(name,remove);el('files').append(row)
  })
 }
 if(photo||quote){
  list();
  el('sample').onclick=()=>{
   files.push({name:trade?'Geely-Monjaro.jpg':photo?'Диван.jpg':'Заказ.xlsx',example:true});
   el('error').textContent='';list()
  };
  el('attach').onchange=e=>{
   if(files[0]?.example)files=[];
   el('error').textContent='';
   for(const f of e.target.files){
    const allowed=photo?/\.(png|jpe?g|webp)$/i:/\.(pdf|xlsx?|csv)$/i;
    if(!allowed.test(f.name)||f.size>10485760||!f.size){el('error').textContent='Проверьте размер и формат файла.';continue}
    if(files.length===3){el('error').textContent='Можно приложить до трёх файлов.';break}
    files.push(f)
   }
   e.target.value='';list()
  }
 }
 form.onsubmit=e=>{
  e.preventDefault();
  if((photo||quote)&&!files.length){el('error').textContent=photo?'Добавьте хотя бы одно фото.':'Прикрепите файл со списком товаров.';return}
  const data=Object.fromEntries(new FormData(form));
  const lines=Object.entries(data).filter(([,v])=>v.trim()).map(([k,v])=>k+' — '+v.trim());
  if(files.length)lines.push('Вложения — '+files.map(f=>f.name+(f.example?' (пример)':'')).join(', '));
  clear();
  if(trade)return dealerLead(35,[start===41?'Trade-in для покупки Geely':'Trade-in',...lines],()=>detailsForm(id,back,data,files),'Запросить оценку');
  connect(id,lines.join('\n'),()=>detailsForm(id,back,data,files),visit?'Запросить замер':quote?'Запросить предложение':photo?'Запросить оценку':'Отправить вопрос')
 }
}
const shop26=start===20&&new URLSearchParams(location.search).has('shop');
function shopQuestion26(i,old=''){
 const topic=shopMenu26[i][1];
 const label=['В каком городе проверить наличие?','В какой город доставить?','Ваш вопрос'][i];
 page(20,topic,'<p>Стол Line · 32 000 ₽</p><form>'+input(label,'question','','maxlength="110"')+'<label class="check consent28"><input id="consent28" type="checkbox" required><span>Согласен на обработку персональных данных</span></label>'+button('Продолжить')+'</form>',{back:()=>smart(),compact:true});
 const form=app.querySelector('form');
 form.elements.question.value=old;
 form.onsubmit=e=>{
  e.preventDefault();
  const value=form.elements.question.value.trim();
  if(!value){form.elements.question.focus();return}
  connect(20,['Стол Line · 32 000 ₽',topic,value].join('\n'),()=>shopQuestion26(i,value),'Отправить вопрос')
 }
}
function smart(clean=false,dealer=null){
 app.oninput=null;
 app.className='smart';
 app.innerHTML='<img class="studio" src="'+(dealer?.image||image21(clean?27:20))+'" alt=""><div class="brand">'+(dealer?dealer.brand:shop26?'LINO<small>Стол Line · 32 000 ₽</small>':clean?'Чисто<small>Уборка квартир</small>':'FORMA<small>Мебель на заказ</small>')+'</div><div class="flyout"><section id="actions"><h1>Чем вам помочь?</h1><div class="profile"><img src="'+avatar21+'" alt=""><div><b>Анна</b><small>'+(dealer?(dealer.role||'Консультант автосалона'):shop26?'Консультант магазина LINO':clean?'Консультант по уборке':'Консультант мебельной студии')+'</small></div></div>'+(dealer?dealer.menu:shop26?shopMenu26:clean?cleanMenu23:menu21).map(([icon,name])=>'<button class="menu">'+ico21(icon)+name+ico21('arrow')+'</button>').join('')+demo+'</section><button id="bubble" aria-expanded="true" aria-controls="actions" aria-label="Меню связи"><img src="'+avatar21+'" alt=""></button></div>';
 el('bubble').onclick=()=>{
  el('actions').hidden=!el('actions').hidden;
  el('bubble').setAttribute('aria-expanded',!el('actions').hidden)
 };
 app.querySelectorAll('.menu').forEach((btn,i)=>btn.onclick=()=>dealer?dealer.route(i):shop26?shopQuestion26(i):clean?cleanRoute(i):i===0?calculators(24,smart):detailsForm(menu21[i][2],smart))
}
if(fitnessIds.includes(start)||estateIds.includes(start)||schoolIds.includes(start)||salonIds.includes(start)||dealerIds.includes(start)||clean23[start]||start===12||start===52){ /* clean.js */ }
else if(start===20){
 if(shop26)collection21[20].img=shopPhoto26;
 smart()
}
else if(start===22)saved();
else if(start===33)curtains();
else if(start>=24)calculators(start);
else detailsForm(start);
function curtains(state={width:200,height:250,fabric:1,finish:0}){
 const fabrics=['Тюль','Лён','Блэкаут'],finishes=['Шторная лента','Люверсы'];
 const dimensions=range('width','Ширина карниза',80,500,state.width,5,' см')+range('height','Высота штор',100,350,state.height,5,' см');
 page(33,'Рассчитайте шторы',dimensions+segmented('fabric','Ткань',fabrics,state.fabric)+segmented('finish','Способ пошива',finishes,state.finish)+'<div class="totals" aria-live="polite"></div>'+button('Запросить точный расчёт'),{hero:'<div>Предварительно<b id="price"></b><small>За пару штор со сборкой 1:2 · пример цен</small></div>'});
 let summary;
 function update(){
  for(const key of ['width','height']){
   state[key]=Number(el(key).value);
   el(key+'Val').textContent=state[key]+' см'
  }
  const {width,height,fabric,finish}=state;
  const metres=width*2/100,area=metres*height/100;
  const material=Math.round(area*[650,1200,1550][fabric]),sewing=Math.round(metres*[750,1050][finish]);
  const total=money(material+sewing);
  el('price').textContent=total;
  const rows=[['Ткань · '+num(area)+' м²',money(material)],['Пошив',money(sewing)],['Предварительно',total]];
  app.querySelector('.totals').innerHTML=rows.map(([k,v])=>'<div>'+k+'<b>'+v+'</b></div>').join('');
  summary=['Пара штор · карниз '+width+' см · высота '+height+' см',fabrics[fabric]+' · '+finishes[finish]+' · сборка 1:2',...rows.map(r=>r.join(' — '))].join('\n')
 }
 app.oninput=update;
 for(const key of ['fabric','finish']){
  const buttons=[...el(key).children];
  buttons.forEach((b,i)=>b.onclick=()=>{
   state[key]=i;
   buttons.forEach(x=>x.setAttribute('aria-pressed',x===b));update()
  })
 }
 update();
 app.querySelector('.primary').onclick=()=>connect(33,summary,()=>curtains(state),'Запросить расчёт')
}
