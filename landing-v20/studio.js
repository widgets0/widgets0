const app=document.getElementById('app');
function lead(title,summary,action){
 app.innerHTML='<h1>'+title+'</h1><div class="result">'+summary+'</div><form><label>Имя<input required maxlength="45" value="Анна"></label><label>Телефон<input required type="tel" pattern="(\\+7|8)[0-9]{10}" title="Введите +7 и десять цифр" value="+79000002183"></label><button class="action">'+action+'</button></form>';
 app.querySelector('form').onsubmit=e=>{
  e.preventDefault();
  const who=[...app.querySelectorAll('input')].map(x=>x.value).join(' · ');
  app.innerHTML='<h1>Пример заявки в Telegram</h1><b></b><div class="result">'+summary+'</div><button class="action">Пройти заново</button>';
  app.querySelector('b').textContent=who;if(document.body.classList.contains('prize'))app.querySelector('.result').append(' · Промокод LUCKY'+summary.match(/\d+/)[0]);app.querySelector('button').onclick=()=>location.reload()
 }
}
function quiz18(){
 const questions=[
 ['Какой стиль вам ближе?',rooms18.map(r=>r[0])],
 ['Какая площадь у квартиры?',['35 м²','55 м²','75 м²','100 м²']],
 ['Какой бюджет заложили?',['До 1 млн ₽','1–2 млн ₽','2–3 млн ₽','Больше 3 млн ₽']],
 ['В каком состоянии квартира?',['Без отделки','Предчистовая отделка','Нужен косметический ремонт']],
 ['Когда хотите начать?',['В ближайший месяц','Через 2–3 месяца','Пока выбираю']]
 ];
 const answers=[];
 function step(n){
  if(n===questions.length){
   const [style,hint,advice]=rooms18[answers[0]];
   const [,area,budget,condition,start]=questions.map((q,i)=>q[1][answers[i]]);
   const cost=parseInt(area)*([28000,19000,11000][answers[3]]+[500,2000,1500,1000][answers[0]]);
   lead(style+' стиль',advice+'.<br><br>'+area+' · '+condition+'<br>Бюджет — '+budget+'<br>Старт — '+start+'<br><br><b>Ориентир по ремонту — '+cost.toLocaleString('ru')+' ₽</b><small>Пример по условным тарифам без мебели. Точную смету можно запросить после замера.</small>','Запросить смету');return
  }
  const [title,list]=questions[n];
  app.innerHTML='<nav>Шаг '+(n+1)+' из 5'+(n?'<button>← Назад</button>':'')+'</nav><progress value="'+(n+1)+'" max="5" style="width:100%;accent-color:#534b41;height:7px;margin-bottom:8px"></progress><h1>'+title+'</h1><div class="'+(n?'options':'choices')+'">'+(n?list.map(a=>'<button>'+a+'</button>').join(''):roomGrid18('button'))+'</div>';
  if(n)app.querySelector('nav button').onclick=()=>step(n-1);
  app.querySelectorAll('div button').forEach((btn,i)=>btn.onclick=()=>{answers[n]=i;step(n+1)})
 }
 step(0)
}
function scratch18(){
 document.body.classList.add('prize');
 const prize=['−15%','−10%','−20%'][Math.floor(Math.random()*3)];
 app.innerHTML='<h1>Ваш подарок</h1><p>Сотрите защитный слой пальцем или мышью</p><div id="scratch">'+prize+'<canvas width="600" height="270"></canvas></div><button class="action">Открыть приз</button>';
 const canvas=app.querySelector('canvas'),ctx=canvas.getContext('2d',{willReadFrequently:true});
 const gradient=ctx.createLinearGradient(0,0,600,270);
 ['#acaeb5','#ededf3','#a9afb8','#fff','#9296a2'].forEach((c,i)=>gradient.addColorStop(i/4,c));
 ctx.fillStyle=gradient;ctx.fillRect(0,0,600,270);ctx.fillStyle='#484a54';ctx.font='bold 34px Arial';ctx.textAlign='center';ctx.fillText('✦  Сотрите здесь  ✦',300,143);
 ctx.globalCompositeOperation='destination-out';ctx.lineCap='round';ctx.lineWidth=86;
 ctx.beginPath();ctx.moveTo(0,175);ctx.lineTo(122,100);ctx.lineTo(38,208);ctx.lineTo(191,121);ctx.stroke();
 function reveal(){
  canvas.remove();app.querySelector('p').textContent='Ваша скидка на первый заказ';
  const btn=app.querySelector('button');btn.textContent='Получить скидку';
  btn.onclick=()=>lead('Заберите подарок','Скидка '+prize+' на первый заказ','Получить промокод')
 }
 app.querySelector('button').onclick=reveal;
 function erase(e){
  if(!canvas.hasPointerCapture(e.pointerId))return;
  const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*600/r.width,y=(e.clientY-r.top)*270/r.height;
  if(e.type==='pointerdown'){ctx.beginPath();ctx.moveTo(x,y)}
  ctx.lineTo(x+.1,y);ctx.stroke();
  const pixels=ctx.getImageData(0,0,600,270).data;let clear=0;
  for(let k=3;k<pixels.length;k+=68)if(pixels[k]<60)clear++;
  if(clear>pixels.length/68*.42)reveal();
 }
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);erase(e)};
 canvas.onpointermove=erase
}
location.search.includes('quiz')?quiz18():scratch18()
