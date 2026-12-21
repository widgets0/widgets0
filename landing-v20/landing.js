const $ = (q) => document.querySelector(q);
const logo = document.createElementNS("http://www.w3.org/2000/svg", "svg");
logo.setAttribute("viewBox", "0 0 30 30");
logo.setAttribute("width", 26);
logo.innerHTML = [
  [5, 5],
  [15, 5],
  [25, 5],
  [5, 15],
  [15, 15],
  [25, 15],
  [10, 25],
  [20, 25],
]
  .map(
    ([x, y]) =>
      '<circle cx="' + x + '" cy="' + y + '" r="4.3" fill="currentColor"/>',
  )
  .join("");
$(".brand").prepend(logo);
const menu = $(".menu");
function toggle(on) {
  menu.setAttribute("aria-expanded", on);
  $("#nav").classList.toggle("open", on);
  menu.textContent = on ? "×" : "☰";
}
menu.onclick = () => toggle(!$("#nav").classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!e.target.closest(".menu")) toggle(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") toggle(false);
});
// Catalog and local favorites
initLibrary();
let tab = 0,
  expanded = false,
  onlySaved = false,
  bookmarks = [];
try {
  bookmarks = JSON.parse(localStorage.olly || "[]");
} catch {}
const mark =
  '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M6 3H18V21L12 17L6 21Z"/></svg>';
$("#saved").innerHTML = mark;
const extra19=$("#extra19");
$(".tabs").innerHTML=needs21.map((label,i)=>'<button data-type="'+i+'">'+label+'</button>').join('');
function filters19(open){
 extra19.hidden=!open;
 $("#options19").setAttribute("aria-expanded",open);
 $("#options19").textContent="Поиск и фильтры "+(open?"−":"＋");
}
$("#options19").onclick=()=>filters19(extra19.hidden);
for (const [el, list] of [
  ["#goal", ["Все типы", ...types.slice(1)]],
  ["#sector", sectors],
])
  list.forEach((v, i) => $(el).add(new Option(v, i)));

const normalize = (str) => str.toLowerCase().replaceAll("ё", "е");
const findItem = (n) => items.find((x) => x.id == n);
const search = $(".search input");
const more = $("#more");
const benefits = [
 "Предложите приз за контакт",
 "Сохраните товары, которые выбрал покупатель",
 "Получайте заявки с предварительной ценой",
 "Узнайте стиль и бюджет ремонта",
 "Напомните о сроке скидки и соберите заявки",
 "Покажите акцию на любой странице",
 "Предложите скидку посетителям с телефона",
 "Пригласите на первый маникюр со скидкой",
 "Покажите, сколько раз товар купили за неделю",
 "Дайте бонус к следующему заказу",
 "Помогите задать вопрос до покупки",
 "Соберите контакты в обмен на подарок",
 "Покажите оценку и отзывы рядом с адресом",null,
 "Получайте запросы с отелями и датами",
 "Подберите квартиру и согласуйте просмотр",
 "Предложите промокод на первый заказ",
 "Узнайте удобные день и время занятия",
 "Предложите стереть слой и забрать приз",
];
benefits[52]="Дайте клиенту выбрать удобный мессенджер";
benefits[53]="Покажите продукт в коротком видео и соберите заявки";
for(const [id,entry] of Object.entries(collection21))benefits[id]=entry.benefit;
for(const [id,item] of Object.entries(clean23))benefits[id]=item.benefit;
for(const [id,item] of Object.entries(store24))benefits[id]=item.copy;
const narrow19=matchMedia("(max-width:640px)");
narrow19.addEventListener("change",()=>render());
function render() {
  const q = normalize(search.value.trim()),
    g = +$("#goal").value,
    s = +$("#sector").value;
  const list = items.filter(
    (x) =>
      (!onlySaved || bookmarks.includes(x.id)) &&
      (!tab || audiences21[tab].includes(x.id)) &&
      (!g || x.type===g) &&
      (!s || x.s.includes(s)) &&
      q
        .split(/\s+/)
        .every((word) =>
          normalize(
            [
              x.name,
              x.how,
              x.tag,
              benefits[x.id],
              x.use,
              x.keys,
              types[x.type],
              ...x.industries,
              ...needs21.filter((_,i)=>i&&audiences21[i].includes(x.id)),
              ...[...x.g].map((n) => goals[n]),
              x.g.includes("4") ? "получить контакты оставить заявку" : "",
              x.g.includes("5") ? "акция скидки" : "",
            ].join(" "),
          ).includes(word),
        ),
  );
  document
    .querySelectorAll("[data-type]")
    .forEach((b) => b.setAttribute("aria-pressed", +b.dataset.type === tab));
  $("#saved").setAttribute("aria-pressed", onlySaved);
  const filtered = q || tab || onlySaved || g || s;
  $(".summary").innerHTML = filtered
    ? "<span>" +
      (onlySaved ? "Избранное" : "Найдено") +
      " · " +
      list.length +
      '</span><button id="clear">Сбросить ×</button>'
    : "";
  const limit = narrow19.matches ? 6 : 9;
  $(".grid").innerHTML =
    list
      .slice(0, expanded || filtered ? list.length : limit)
      .map(
        (x) =>
          `<article><button data-demo="${x.id}">${art18(x.id)}<span class="caption"><strong>${x.name}</strong><small>${benefits[x.id]}</small></span></button><button class="save" data-save="${x.id}" aria-pressed="${bookmarks.includes(x.id)}" aria-label="Избранное — ${x.name}">${mark}</button></article>`,
      )
      .join("") ||
    "<p>" +
      (onlySaved && !bookmarks.length
        ? "Нажмите на закладку под обложкой, чтобы сохранить виджет."
        : "Попробуйте другую задачу или отрасль.") +
      "</p>";
  more.hidden = !!filtered || list.length <= limit;
  more.textContent = expanded
    ? "Свернуть ↑"
    : "Показать ещё " + (items.length-limit) + " виджетов ↓";
}
search.oninput = $("#goal").onchange = $("#sector").onchange = render;
more.onclick = () => {
  expanded = !expanded;
  if(!expanded)filters19(false);
  render();
  if (!expanded) $("#library").scrollIntoView();
};
$("#saved").onclick = () => {
  onlySaved = !onlySaved;
  render();
};
render();
const modal = $("dialog");
let current;
function openDemo(id, candles=false, library=false) {
  const sector=examples17[Number(id)-100];
  current = sector ? {id:Number(id),name:sector.name+" · "+sector.tool,path:"../landing-v20/demo.html?i="+(Number(id)-100)} : +id===13 ? {id:13,name:"Колесо подарков для кафе",path:"../landing-v20/cafe.html?preview=1"} : findItem(id);
  const dealerTab=library&&document.querySelector('#choice22:not([hidden]) [data-industry="2"][aria-pressed=true]');
  const shopTab=library&&document.querySelector('#choice22:not([hidden]) [data-industry="1"][aria-pressed=true]');
  const cleanTab=library&&document.querySelector('#choice22:not([hidden]) [data-industry="0"][aria-pressed=true]');
  const cleaning=library&&(clean23[id]||(+id===12&&cleanTab));
  const store=library&&store24[id];
  if(store)current={...current,path:'../landing-v20/store.html?id='+id,name:store.name};
  if(cleaning)current={...current,path:'../landing-v20/workshop.html?id='+id,name:clean23[id]?.name||current.name};
  if(cleanTab&&+id===52)current={...current,path:'../landing-v20/workshop.html?id=52&clean=1',name:findItem(id).name};
  if(dealerTab&&(+id===12||+id===52))current={...current,path:'../landing-v20/workshop.html?id='+id+'&dealer=1',name:findItem(id).name};
  if(shopTab&&(+id===12||+id===52))current={...current,path:'../landing-v20/workshop.html?id='+id+'&shop=1',name:findItem(id).name};
  const retail=library&&retail25[id]&&shopTab;
  if(retail)current={...current,path:+id===20?'../landing-v20/workshop.html?id=20&shop=1':'../landing-v20/retail.html?id='+id,name:retail25[id].name};
  const original=originalSchoolWidgets[id];
  if(original!==undefined)current={...current,path:findItem(original).path.replace('widgets/','../landing-v20/legacy/')};
  modal.toggleAttribute('data-retail',!!retail);
  $("#quizMode").hidden=+id!==3||!!retail;
  $("#quizMode").selectedIndex=candles?1:0;
  if(candles)current={...current,name:"Квиз про свечи",path:"widgets/quees.html"};
  if(current.path.startsWith('widgets/'))current={...current,path:'../landing-v20/legacy/'+current.path.slice(8)};
  if(library&&[0,2,10].includes(+id))current.path=current.path.replace("legacy/","showcase/");
  modal.dataset.library=library;
  $("#choose").textContent=library?"Хочу такой виджет ↗":"Обсудить виджет ↗";
  modal.toggleAttribute('data-workshop',original===undefined&&!!collection21[current.id]||!!cleaning||!!store||!!retail);
  modal.dataset.widget=original??current.id;
  $("#modalName").textContent = current.name;
  $("#demo").innerHTML =
    '<iframe title="' +
    current.name +
    '" src="../demo/' +
    current.path +
    ([0, 6].includes(original??current.id) ? "?preview=1" : "") +
    '"></iframe>';
  if (!modal.open) modal.showModal();
}
$("#quizMode").onchange=()=>openDemo(3,$("#quizMode").selectedIndex===1,true);
$("#again").onclick = () => openDemo(current.id,$("#quizMode").selectedIndex===1,modal.dataset.library==="true");
$("#close").onclick = () => modal.close();
$("#choose").onclick = () => {
  choose((fitnessIds.includes(+current.id)?'Фитнес · ':estateIds.includes(+current.id)?'Недвижимость · ':dealerIds.includes(+current.id)?'Автодилеры · ':salonIds.includes(+current.id)?'Салоны · ':schoolIds.includes(+current.id)?'Онлайн-школы · ':'')+current.name);
  modal.close();
};
modal.onclose = () => $("#demo").replaceChildren();
window.addEventListener("message", (e) => {
  if (
    e.source === $("#demo iframe")?.contentWindow &&
    e.data?.type === "widgets0:close"
  )
    modal.close();
});
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if ("type" in b.dataset) {
    tab = Number(b.dataset.type);
    render();
  }
  if ("demo" in b.dataset) openDemo(b.dataset.demo,false,!!b.closest("#library"));
  if ("save" in b.dataset) {
    const id = +b.dataset.save;
    bookmarks = bookmarks.includes(id)
      ? bookmarks.filter((n) => n !== id)
      : [...bookmarks, id];
    try {
      localStorage.olly = JSON.stringify(bookmarks);
    } catch {}
    b.setAttribute("aria-pressed", bookmarks.includes(id));
    if (onlySaved) render();
  }
  if (b.id === "clear") {
    onlySaved = false;
    search.value = "";
    tab = 0;
    $("#goal").value = $("#sector").value = 0;
    render();
    if(!extra19.hidden)search.focus();
  }
});
const form=$("#contact form"),statusNote=form.querySelector("small"),defaultNote="Отправка на am@olly-work.ru.";
function choose(value){
 $("#choice").value=value;
 $("#selection span").textContent=value;
 $("#selection").hidden=!value;
 if(!form.dataset.busy){statusNote.textContent=defaultNote;statusNote.classList.remove("done","error")}
}
$("#selection button").onclick=()=>choose("");
form.onsubmit=async e=>{
 e.preventDefault();
 if(form.dataset.busy)return;
 const data=Object.fromEntries(new FormData(form)),button=form.querySelector("button.primary");
 form.dataset.busy="1";button.disabled=true;
 statusNote.classList.remove("done","error");
 statusNote.textContent="Отправляем заявку… Это может занять до минуты.";
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),110000);
 try{
  const res=await fetch("https://formsubmit.co/ajax/am@olly-work.ru",{
   method:"POST",
   headers:{"Content-Type":"application/json","Accept":"application/json"},
   body:JSON.stringify({task:data.task,contact:data.contact,widget:data.widget||"не выбран",_subject:"Заявка с лендинга Olly",_template:"table",_captcha:"false"}),
   signal:controller.signal
  });
  const result=await res.json();
  if(result&&(String(result.success)==="true"||/activation/i.test(result.message||""))){
   form.reset();choose("");
   statusNote.textContent="Заявка отправлена на am@olly-work.ru. Ответим по указанному контакту.";
   statusNote.classList.add("done");
  }else throw new Error(result&&result.message||"send failed");
 }catch(err){
  const body="Задача: "+(data.task||"")+"\nКонтакт: "+(data.contact||"")+(data.widget?"\nВиджет: "+data.widget:"");
  const link=document.createElement("a");
  link.className="fallback";
  link.href="mailto:am@olly-work.ru?subject="+encodeURIComponent("Заявка с лендинга Olly")+"&body="+encodeURIComponent(body);
  link.textContent="Открыть письмо на am@olly-work.ru";
  statusNote.classList.remove("done");
  statusNote.classList.add("error");
  statusNote.textContent="Не удалось отправить автоматически. ";
  statusNote.append(link);
 }finally{
  clearTimeout(timer);delete form.dataset.busy;button.disabled=false;
 }
};
const film=$("#problemMedia video");
if(film&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 let manual=false;
 film.addEventListener("pointerdown",()=>{manual=true},{once:true});
 const observer=new IntersectionObserver(([entry])=>{
  if(entry.isIntersecting){if(!manual)film.play().catch(()=>{})}
  else if(!film.paused)film.pause();
 },{threshold:.35});
 observer.observe(film);
}

const previews17=[
 ()=>'<div class="calc17"><b>Площадь квартиры <output>55 м²</output></b><div><i></i></div>✓ Мытьё 3 окон<strong>≈ 5 350 ₽</strong></div>',
 ()=>'<img class="pic17" src="top-soft-red.webp" alt=""><div>Новая коллекция<strong>−20% на первый заказ</strong><em>Получить промокод</em></div>',
 ()=>wheel17+'<div>Ваш подарок<strong>−15% на маникюр</strong></div>',
 ()=>plan17+'<div>2 комнаты · до 12 млн ₽<strong>ЖК «Роща»</strong>56 м² · 11,4 млн ₽</div>',
 ()=>'<div class="deck17">'+tours17.slice(0,2).reverse().map(t=>'<img alt="" src="travel/'+t[3]+'.jpg">').join('')+'</div><div>♥ В подборке<strong>Анталья и Хургада</strong>2 отеля · 7 ночей</div>',
 ()=>'<img class="pic17" src="../demo/widgets/assets/candle-tinder-3.jpg" alt=""><div>Вы делали свечи?<em>✓ Нет, я новичок</em><strong>«Первые свечи»</strong></div>',
 ()=>'<div class="ride17"><img src="../demo/assets/bike-game/cyclist3.png" alt="">'+[1,2,3].map(i=>'<img style="--i:'+i+'" src="../demo/assets/bike-game/bonus-cut.png" alt="">').join('')+'</div><strong>+120 баллов</strong>',
 ()=>'<div>Йога · '+day17(date17(2))+'<div class="slots17"><span>11:00</span><span>15:00</span><span>19:00</span></div><strong>Пробное занятие</strong></div>'
];
const tab17=$('.industries');
tab17.innerHTML=examples17.map(({name},i)=>`<button data-index="${i}">${name}</button>`).join('');
const story17=$('#story');
const observer17=new IntersectionObserver(entries=>{
 if(entries.at(-1).isIntersecting)story17.classList.add('run17')
},{threshold:.45});
function showCase(n){
 const {name,accent,cta,tool,title,body,gain,question,person,details,info,when,time,offset}=examples17[n];
 tab17.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===n));
 observer17.disconnect();
 story17.classList.remove('run17');
 story17.style.setProperty('--soft14',accent);
 story17.innerHTML=`<div class="description14"><h3>${title}</h3><p>${body}</p>
 <div class="payoff14"><small>Что получаете вы</small>${gain}</div>
 <div class="launch"><button class="primary" data-demo="${100+n}">${cta} ↗</button><a href="#contact" id="adapt">Хочу для своего сайта ↗</a></div></div>
 <div class="thread"><small>Пример заявки · ${name}</small>
 <div class="bubble">${question}</div>
 <button class="sample17 demo${n}" data-demo="${100+n}" aria-label="Открыть демо — ${tool}"><small>${tool} ↗</small><div class="inside17">${previews17[n]()}</div></button>
 <div class="incoming"><small>Заявка в Telegram</small><strong>${person} · +7 (•••) •••-21-83</strong>
 <div>${details}</div><div>${info}</div><div class="visit">${when}${time||offset?' · '+day17(date17(offset||2)):''}${time?' · '+time:''}</div></div></div>`;
 $('#adapt').onclick=()=>choose(name+' · '+tool);
 observer17.observe(story17.querySelector('.sample17'));
}
tab17.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>showCase(i));
showCase(0);
if(location.hash==='#examples')document.fonts.ready.then(()=>$('#examples').scrollIntoView());
// Allocate enough layout space for each demo, including after a step changes.
const stage18=$('#demo');
let frameSize18;
function fit18(){
 const frame=stage18.querySelector('iframe');
 if(!frame||!frameSize18||!stage18.clientHeight)return;
 const [w,h]=frameSize18;
 const scale=Math.min(1,stage18.clientWidth/w,stage18.clientHeight/h);
 frame.style.height=h+'px';
 frame.style.width=w+'px';
 frame.style.setProperty('--fit',scale)
}
window.addEventListener('message',e=>{
 if(e.source!==stage18.querySelector('iframe')?.contentWindow||e.data?.type!=='olly-size')return;
 const {w,h}=e.data;
 if(!Number.isFinite(w)||!Number.isFinite(h)||!w||!h)return;
 frameSize18=[w,h];fit18()
});
new ResizeObserver(()=>{
 const f=stage18.querySelector('iframe');
 if(!f)return;
 f.removeAttribute('style');
 f.contentWindow.postMessage({type:'measure-olly'},'*')
}).observe(stage18);
const end18=Date.now()+96*3600000;
function tick18(){
 const left=Math.max(0,Math.floor((end18-Date.now())/1000));
 const digits=[Math.floor(left/86400),Math.floor(left/3600)%24,Math.floor(left/60)%60,left%60];
 document.querySelectorAll('.clock18 i').forEach((el,i)=>el.textContent=String(digits[i]).padStart(2,'0'))
}
tick18();
setInterval(tick18,1000);
// Preview uses the same base tariff and window option as the calculator.
const gallery19=$('#library');
let frame19;
gallery19.addEventListener('pointerover',e=>{
 const card=e.target.closest('.a18-2');
 if(!card||card.contains(e.relatedTarget)||!matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches)return;
 const start=performance.now();
 function paint(area){
  card.querySelector('.area19').textContent=area+' м²';
  card.querySelector('strong').textContent=(area*70+1500).toLocaleString('ru-RU')+' ₽';
  card.style.setProperty('--pct',(area-20)/1.3+'%');
 }
 function tick(t){
  const progress=Math.min(1,(t-start)/2100);
  paint(55+Math.round(42*Math.sin(Math.PI*progress)**2));
  if(progress<1&&card.isConnected)frame19=requestAnimationFrame(tick)
 }
 cancelAnimationFrame(frame19);frame19=requestAnimationFrame(tick);
 card.addEventListener('pointerleave',()=>{cancelAnimationFrame(frame19);paint(55)},{once:true})
});
